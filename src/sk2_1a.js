// 필살기 대개편 (sk2) 1번 몫 ①: 바쿠고 · 후지토라 · 곤 · 시노부 · 고죠 · 쿠라피카 · 아이젠 · 키르아 · 나미 · 이시다 · 오리히메 · 게토 · 켄파치
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-1.json. 맨 앞의 붓(DS.sk2w)은 1번 몫의 다섯 파일이 함께 쓴다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
var Q = DS.sk2w = {};
// 엔진에서 제 조각을 부른다: 그 자리에 k + '_go' 조각이 뜬다 (틀의 덫 알림을 빌린다)
Q.say = function (sim, u, sid, at, k, ids) { sim.emit({ t: 'sk2TrapGo', tid: '-', x: at.x, y: at.y, id: u ? u.id : null, k: k, sk: sid, ids: ids || [] }); };
Q.by = function (sim, st) { var u = sim.byId[st.by]; return u && !u.dead ? u : null; };
var say = Q.say, by = Q.by, sub = K.sub;

// ───────── 바쿠고 · 표식 폭발: 땀방울을 뿌려 두고 이어 터뜨린다 ─────────
K.hero('icarus', { arch: 'mark', c: ['#ff9a2e', '#7a2410', '#fff0b0'],
  base: { name: '하우저 임팩트', tg: 'enemy', rng: [2, 7], fx: 'dive', ic: 'dive', wx: [{ k: 'self', hp: 0.15 }], beats: [0.62, 0.86, 1.0, 1.14],
    eff: [{ t: 'dmg', m: 2.5, vs: 'mark', vx: 1.5 }, { t: 'dmg', m: 1, hitShare: 0.13, b: 1, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.13, b: 2, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.13, b: 3, to: 'foe', at: 'tgt', r: 1 }],
    desc: '땀방울을 흩뿌리며 날아 2~7칸 밖의 적에게 돌며 떨어진다. 250% (표식이 있으면 1.5배). 이어 방울이 세 번 터져 둘레 1칸 적까지 모두 35%. 내 체력 15%를 잃는다.' },
  aw: { name: '클러스터 임팩트', tg: 'enemy', rng: [2, 7], fx: 'dive', ic: 'dive', wx: [{ k: 'self', hp: 0.15 }], beats: [0.6, 0.72, 0.84, 0.96, 1.08, 1.6],
    eff: [{ t: 'dmg', m: 1, hitShare: 0.1, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.1, b: 1, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.1, b: 2, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.1, b: 3, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 1, hitShare: 0.1, b: 4, to: 'foe', at: 'tgt', r: 1 },
      { t: 'dmg', m: 2.8, b: 5, vs: 'mark', vx: 1.5 }, { t: 'status', s: 'burn', dur: 6, p: 3, b: 5, to: 'foe', at: 'tgt', r: 1 }],
    desc: '땀방울 구슬이 적을 에워싸고 한 바퀴 돌며 다섯 번 터진다. 둘레 1칸 적까지 모두 45%. 이어 한가운데로 떨어져 280% (표식이면 1.5배), 화상 6초. 내 체력 15%를 잃는다.' } });

// ───────── 후지토라 · 낙하: 무게로 눌러앉히고 큰 운석 하나 ─────────
K.hero('nelson', { arch: 'fall', c: ['#a67cff', '#241542', '#ffcf8a'],
  base: { name: '운석 떨구기', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'volley', beats: [0.4, 0.95, 1.7],
    eff: [{ t: 'dmg', m: 0.32 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'dmg', m: 0.32, b: 1 }, { t: 'dmg', m: 1.72, b: 2 }],
    desc: '악! 땅의 무게를 늘려 2칸 반경의 적을 두 번 눌러앉힌다는 것이다. 못 피하는 자리에 큰 운석이 떨어진다는 것이다. 모두 235%, 8초 둔화.' },
  aw: { name: '중력의 칼', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'volley', beats: [0.4, 0.9, 1.6, 2.35],
    eff: [{ t: 'dmg', m: 0.32 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'wPullTo', r: 2, n: 1, b: 1 }, { t: 'dmg', m: 0.32, b: 1 }, { t: 'dmg', m: 1.2, b: 2 }, { t: 'dmg', m: 1.15, b: 3 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 3 }],
    desc: '악! 무게로 적을 가운데로 1칸 모으고 운석을 떨군다는 것이다. 무게를 뒤집어 떠오른 돌까지 한 번 더 내리박는다는 것이다. 2칸 반경에 모두 285%, 둔화와 표식.' } });

// ───────── 곤 · 끌어모으기: 낚싯대로 낚아 와 바위 주먹 ─────────
K.hero('wusong', { arch: 'gather', c: ['#ffd24a', '#2f6a34', '#fffbe0'],
  base: { name: '쟈쟈켄', tg: 'enemy', rng: [1, 5], fx: 'fist', fist: true, beats: [0.5, 0.95, 1.15, 1.6],
    eff: [{ t: 'dmg', m: 0.4 }, { t: 'pull', n: 5 }, { t: 'dmg', m: 0.65, b: 1 }, { t: 'dmg', m: 0.65, b: 2 }, { t: 'dmg', m: 2.2, b: 3 }, { t: 'gauge', v: -40, b: 3 }],
    desc: '낚싯대로 5칸 안의 적 하나를 낚아 코앞에 세운다. 가위, 보, 그리고 모아 둔 바위. 모두 380%, 게이지를 40 깎는다. 우두머리는 끌려오지 않는다.' },
  aw: { name: '쟈쟈켄 바위', tg: 'enemy', rng: [1, 6], fx: 'fist', fist: true, beats: [0.5, 1.55],
    eff: [{ t: 'dmg', m: 0.3, to: 'foe', at: 'tgt', r: 1 }, { t: 'pull', n: 5, to: 'foe', at: 'tgt', r: 1 }, { t: 'dmg', m: 3.7, b: 1 }, { t: 'wHold', dur: 1, b: 0 }, { t: 'gauge', v: -50, b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '낚싯줄을 한 바퀴 돌려 6칸 안의 적과 그 곁의 적까지 함께 낚아 온다. 저마다 30%. 숨을 고르고 금빛 바위 주먹 하나에 모두 건다. 370%, 게이지를 50 깎고 2칸 날린다.' } });

// ───────── 시노부 · 연쇄: 나비가 아군의 상처와 적의 목덜미를 번갈아 옮겨 다닌다 ─────────
//   v.path = [[x, y, 편, 때]…]: 화면이 이 길을 따라 나비를 그린다
function flit(sim, u, st, m) {      // m = { at, seen, pal } 나비 한 마리의 다음 한 걸음
  var pals = K.near(sim, m.at, 4, u, false).filter(function (v) { return !st.fed[v.id]; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || (a.id < b.id ? -1 : 1); }),
    foes = K.near(sim, m.at, 4, u, true).filter(function (v) { return !st.hush[v.id]; }).sort(function (a, b) { return K.dist(m.at, a) - K.dist(m.at, b) || (a.id < b.id ? -1 : 1); }), v = m.pal ? pals[0] || foes[0] : foes[0] || pals[0], ally;
  if (!v) return; ally = v.side === u.side; m.pal = !ally; m.at = { x: v.x, y: v.y };
  if (ally) { st.fed[v.id] = 1; sub(sim, u, st.sid, v, { r: 0, aid: st.e.aid }); } else { st.hush[v.id] = 1; sub(sim, u, st.sid, v, { r: 0, eff: st.e.eff }); }
  m.path.push([v.x, v.y, ally ? 1 : 0, sim.t]);
}
K.state('hu_moth', { every: 0.3, k: 'hu_moth', tick: function (sim, u, st) {
  if (!st.ms) { st.fed = {}; st.hush = {}; st.ms = []; for (var i = 0; i < (st.e.n || 1); i++) st.ms.push({ at: { x: u.x, y: u.y }, pal: i !== 1, path: [[u.x, u.y, 1, sim.t]] }); }
  if (st.n++ < st.e.hops) st.ms.forEach(function (m) { flit(sim, u, st, m); });
} });
K.hero('huatuo', { arch: 'chain', c: ['#b48cff', '#3a2466', '#ffe6ff'],
  base: { name: '나비의 춤', tg: 'self', area: 'r3', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.35],
    eff: [{ t: 'heal', m: 0.4 }, { t: 'wState', s: 'hu_moth', dur: 2.3, to: 'self', n: 1, hops: 6, aid: [{ t: 'heal', m: 1.1 }, { t: 'gauge', v: -20 }], eff: [{ t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 10 }] }],
    desc: '둘레 3칸 아군을 마공의 40%만큼 회복한다. 나비 한 마리가 아군과 적을 번갈아 여섯 번 옮겨 다닌다. 다친 아군은 110% 더 낫고 (아군 게이지 −20), 적은 졸아 게이지 −60, 둔화.' },
  aw: { name: '나비 저택의 약', tg: 'self', area: 'r3', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.35, 2.1],
    eff: [{ t: 'heal', m: 0.4 }, { t: 'wState', s: 'hu_moth', dur: 2.1, to: 'self', n: 3, hops: 4, aid: [{ t: 'heal', m: 1.1 }], eff: [{ t: 'gauge', v: -80 }, { t: 'status', s: 'slow', dur: 12 }] }, { t: 'heal', m: 0.5, b: 1 }, { t: 'buff', s: 'def', p: 25, dur: 12, b: 1 }],
    desc: '나비 셋이 저마다 네 번씩 옮겨 다닌다. 들른 아군은 마공의 110%만큼 낫고, 적은 게이지 −80, 둔화. 끝에 큰 나비가 되어 둘레 3칸 아군을 두 번에 모두 90% 더 회복하고 방어 +25% (12초).' } });

// ───────── 고죠 · 끌어모으기: 푸른 구슬과 붉은 구슬이 합쳐 보랏빛으로 지운다 ─────────
K.hero('merlin', { arch: 'gather', c: ['#a45cff', '#1a1040', '#e8f4ff'],
  base: { name: '허식 자', tg: 'enemy', rng: [1, 7], fx: 'thunder', ic: 'bolt', beats: [0.55, 1.35],
    eff: [{ t: 'dmg', m: 1, hitShare: 0.1, type: 'magic', stat: 'mix', to: 'foe', at: 'tgt', r: 2 }, { t: 'wPullTo', r: 2, n: 2 }, { t: 'dmg', m: 2.75, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 1, hitShare: 0.1, type: 'magic', stat: 'mix', b: 1, to: 'foe', at: 'tgt', r: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '푸른 구슬이 겨눈 적의 둘레 2칸 적을 한 점으로 끌어모은다. 붉은 구슬이 부딪쳐 보랏빛이 되어 지나간다. 겨눈 적에게 모두 마법 290%, 곁의 적은 20%쯤. 게이지를 40 깎는다.' },
  aw: { name: '무량공처', tg: 'enemy', rng: [1, 7], fx: 'thunder', ic: 'bolt', beats: [0.45, 0.95, 1.9],
    eff: [{ t: 'dmg', m: 1, hitShare: 0.25, type: 'magic', stat: 'mix', to: 'foe', at: 'tgt', r: 2 }, { t: 'wHold', dur: 1.5, to: 'foe', at: 'tgt', r: 2 }, { t: 'wPullTo', r: 2, n: 2, b: 1 }, { t: 'dmg', m: 3.3, type: 'magic', stat: 'mix', b: 2 }, { t: 'dmg', m: 1, hitShare: 0.3, type: 'magic', stat: 'mix', b: 2, to: 'foe', at: 'tgt', r: 1 }, { t: 'gauge', v: -50, b: 2 }],
    desc: '별하늘이 펼쳐져 겨눈 적의 둘레 2칸이 1.5초 멈춘다. 그 고요 속에 적을 한 점으로 모으고 보랏빛으로 지운다. 겨눈 적에게 모두 마법 370%, 곁의 적은 45%쯤. 게이지를 50 깎는다.' } });

// ───────── 쿠라피카 · 표식: 약속을 어기고 움직이면 사슬이 조인다 ─────────
//   움직이거나 기술을 쓰면 한 번씩 조인다 (세 번까지). 다 지키면 남은 몫이 끝에 한꺼번에 온다
function yank(sim, u, v, st, m, all) {
  var L = all ? sim.units.filter(function (o) { var q = K.has(o, 'fa_oath'); return !o.dead && q && q.by === st.by; }) : [v];
  L.forEach(function (o) { var q = K.has(o, 'fa_oath'); if (!q) return; q.n++; q.pull = sim.t; say(sim, u, st.sid, o, 'fa_yank', sub(sim, u, st.sid, o, { r: 0, eff: [{ t: 'dmg', m: m, type: 'magic' }, { t: 'gauge', v: -8 }] })); });
}
K.state('fa_oath', { every: 0.1, k: 'fa_lock', tick: function (sim, v, st) {
  var u = by(sim, st), key = v.x + ',' + v.y; if (!u) return; if (st.at == null) { st.at = key; st.cd = v.cds || 0; return; }
  var cast = !!(v.cast || v.casting) && !st.was; st.was = !!(v.cast || v.casting);
  if ((st.at !== key || cast) && st.n < 3 && !(st.pull > sim.t - 0.5)) yank(sim, u, v, st, st.e.m, st.e.all); st.at = key;
}, end: function (sim, v, st, why) { var u = by(sim, st), left = 3 - st.n; if (why !== 'time' || !u || left <= 0) return; say(sim, u, st.sid, v, 'fa_yank', sub(sim, u, st.sid, v, { r: 0, eff: [{ t: 'dmg', m: st.e.m * left * 0.9 + (st.e.m2 || 0), type: 'magic' }] })); } });
K.hero('faust', { arch: 'mark', c: ['#ff4a5c', '#2a2f3c', '#dfe6f2'],
  base: { name: '절대 시간', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'dark', ic: 'plague', wx: [{ k: 'self', cur: 0.2 }], beats: [0.6],
    eff: [{ t: 'dmg', m: 0.7, type: 'magic' }, { t: 'status', s: 'poison', dur: 10, p: 5 }, { t: 'wState', s: 'fa_oath', dur: 5, half: 0, m: 0.4 }, { t: 'buff', s: 'atk', p: 30, dur: 12, to: 'self' }],
    desc: '2칸 반경 적의 가슴에 사슬 못을 박는다. 70%와 중독. 5초 안에 움직이거나 기술을 쓰면 사슬이 조여 40%씩, 세 번까지. 남은 몫은 끝에 한꺼번에 온다. 내 공격 +30% (12초). 지금 체력의 20%를 낸다.' },
  aw: { name: '심판의 사슬', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'dark', ic: 'plague', wx: [{ k: 'self', cur: 0.2 }], beats: [0.55, 1.0],
    eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, { t: 'status', s: 'poison', dur: 12, p: 6 }, { t: 'dmg', m: 0.4, type: 'magic', b: 1 }, { t: 'gauge', v: -30, b: 1 }, { t: 'wState', s: 'fa_oath', dur: 5, half: 0, m: 0.48, all: 1, b: 1 }, { t: 'buff', s: 'atk', p: 40, dur: 14, to: 'self', b: 1 }],
    desc: '못을 박고 큰 자물쇠를 채운다. 95%, 강한 중독, 게이지 −30. 사슬이 서로 이어져 하나가 움직이면 묶인 적이 함께 45%씩, 세 번까지. 남은 몫은 끝에 온다. 내 공격 +40% (14초). 지금 체력의 20%를 낸다.' } });

// ───────── 아이젠 · 속임수: 적 하나에게 제 모습을 씌운다. 다른 적들이 그를 친다 ─────────
K.state('no_mask', { L: 0, every: 0.45, k: 'no_mask', tick: function (sim, v, st) {
  var u = by(sim, st), L; if (!u || st.n >= 4) return;
  L = K.near(sim, v, 2, u, true).filter(function (o) { return o !== v && o.role !== 'boss'; }).sort(function (a, b) { return K.dist(v, a) - K.dist(v, b) || (a.id < b.id ? -1 : 1); }); if (!L.length) return;
  var o = L[st.n++ % L.length], cap = Math.max(u.mag || 0, u.atk || 0) * st.e.cap;      // 속은 적의 힘으로 한 번씩 (내 세기의 몫까지만)
  K.deal(sim, u, v, Math.min(cap, Math.max(cap * 0.7, Math.max(o.atk || 0, o.mag || 0))), 'magic'); st.log = [o.x, o.y, sim.t]; say(sim, u, st.sid, v, 'no_cut', [v.id]);
} });
K.hero('nostradamus', { arch: 'trick', c: ['#8f6ad8', '#120e20', '#e6dcff'],
  base: { name: '경화수월', tg: 'enemy', rng: [1, 6], fx: 'dark', ic: 'meteor', beats: [0.5, 2.5],
    eff: [{ t: 'dmg', m: 0.5, type: 'magic' }, { t: 'wState', s: 'no_mask', dur: 1.95, half: 0, cap: 0.62 }, { t: 'dmg', m: 1.55, type: 'magic', b: 1, to: 'foe', at: 'tgt', r: 2 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 1, to: 'foe', at: 'tgt', r: 2 }, { t: 'gauge', v: -30, b: 1, to: 'foe', at: 'tgt', r: 2 }],
    desc: '6칸 안의 적 하나에게 내 모습을 씌운다. 50%. 2초 동안 곁의 적들이 그를 나로 알고 벤다 (네 번까지). 물거울이 깨지며 둘레 2칸에 155%, 표식(+25%), 게이지 −30.' },
  aw: { name: '흑관', tg: 'enemy', rng: [1, 6], fx: 'dark', ic: 'meteor', beats: [0.45, 2.7],
    eff: [{ t: 'dmg', m: 0.6, type: 'magic' }, { t: 'wPullTo', r: 2, n: 1 }, { t: 'wState', s: 'no_mask', dur: 1.95, half: 0, cap: 0.7 }, { t: 'dmg', m: 2.1, type: 'magic', b: 1, to: 'foe', at: 'tgt', r: 2 }, { t: 'status', s: 'mark', dur: 14, p: 30, b: 1, to: 'foe', at: 'tgt', r: 2 }, { t: 'gauge', v: -40, b: 1, to: 'foe', at: 'tgt', r: 2 }, { t: 'buff', s: 'def', p: -25, dur: 12, b: 1, to: 'foe', at: 'tgt', r: 2 }],
    desc: '적 하나에게 내 모습을 씌워 곁의 적들이 몰려와 베게 한다. 뭉친 적을 검은 관이 통째로 가둔다. 겨눈 적 60%, 둘레 2칸에 210%, 표식(+30%), 게이지 −40, 방어 −25% (12초).' } });

// ───────── 키르아 · 난무: 한 적의 앞뒤좌우를 번개로 옮겨 다닌다 ─────────
K.hero('hannibal', { arch: 'flurry', c: ['#7fd4ff', '#1c3a7a', '#f4fdff'],
  base: { name: '신속', tg: 'enemy', rng: [1, 6], fx: 'thrust', ic: 'hunt', beats: [0.24, 0.42, 0.6, 0.78, 1.15],
    eff: [{ t: 'dmg', m: 0.48 }, { t: 'dmg', m: 0.48, b: 1 }, { t: 'dmg', m: 0.48, b: 2 }, { t: 'dmg', m: 0.48, b: 3 }, { t: 'wBehind', b: 4 }, { t: 'dmg', m: 1.05, b: 4 }, { t: 'wHold', dur: 2.5, b: 4 }],
    desc: '번개가 되어 적 하나의 왼쪽, 오른쪽, 앞, 뒤를 옮겨 다니며 네 번 친다. 마지막은 등 뒤에서 살며시. 모두 270%. 맞은 적은 2.5초 동안 움직이지 못한다.' },
  aw: { name: '질풍신뢰', tg: 'enemy', rng: [1, 6], fx: 'thrust', ic: 'hunt', beats: [0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92, 1.04, 1.5],
    eff: [0, 1, 2, 3, 4, 5, 6, 7].map(function (b) { return { t: 'dmg', m: 0.38, b: b }; }).concat([{ t: 'wBehind', b: 8 }, { t: 'dmg', m: 1.05, b: 8 }, { t: 'wHold', dur: 2.5, b: 8 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self', b: 8 }, { t: 'wDodge', n: 1, dur: 10, to: 'self', b: 8 }]),
    desc: '여덟 자리를 번개로 옮겨 다니며 치고, 남은 잔상이 한꺼번에 모여 벼락이 된다. 모두 345%, 2.5초 동안 묶는다. 내 공격 +20% (10초). 그동안 처음 받는 공격 한 번은 저절로 피한다.' } });

// ───────── 나미 · 설치: 먹구름에게 비, 바람, 번개를 차례로 시킨다 ─────────
K.pet('zh_cloud', { name: '먹구름', size: 1.15, base: 'm_griffin', sprite: 'sk2_zh_cloud', still: 1, idle: 1, bare: 1, c: ['#6a7fb0', '#28304e', '#ffb03a'] });
K.pet('zh_storm', { name: '큰 먹구름', size: 1.3, base: 'm_griffin', sprite: 'sk2_zh_storm', still: 1, idle: 1, bare: 1, c: ['#6a7fb0', '#1c2340', '#ffb03a'] });
K.state('zh_sky', { every: 1.9, k: 'zh_sky', tick: function (sim, u, st) {
  var m = K.pets(sim, u, st.e.pet)[0], E = st.e.acts[st.n++], ids; if (!m || !E) return;
  ids = sub(sim, u, st.sid, m, { r: st.e.r, eff: E.eff, push: E.push }); m._zh = { a: E.a, t: sim.t }; say(sim, u, st.sid, m, 'zh_' + E.a, ids);
} });
var RAIN = [{ t: 'dmg', m: 2, hitShare: 0.16, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }], WIND = [{ t: 'dmg', m: 2, hitShare: 0.16, type: 'magic', stat: 'atk' }];
K.hero('zhenghe', { arch: 'turret', c: ['#6a9be8', '#28304e', '#ffb03a'],
  base: { name: '구름 한 점', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'water', ic: 'wave', beats: [0.5],
    eff: [{ t: 'dmg', m: 2, hitShare: 0.16, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'wPet', pet: 'zh_cloud', n: 1, dur: 7, at: 'aim', cap: 1, ka: 0.1, kh: 0.8 }, { t: 'wState', s: 'zh_sky', dur: 7, to: 'self', pet: 'zh_cloud', r: 2, acts: [{ a: 'wind', eff: WIND, push: 1 }, { a: 'bolt', eff: [{ t: 'dmg', m: 2, hitShare: 0.5, type: 'magic', stat: 'atk' }] }, { a: 'bolt', eff: [{ t: 'dmg', m: 2, hitShare: 0.5, type: 'magic', stat: 'atk' }] }] },
      { t: 'wGold', v: 6 }, { t: 'buff', s: 'atk', p: 15, dur: 10, to: 'ally', r: 1 }],
    desc: '악! 6칸 안에 먹구름을 7초 띄운다는 것이다. 비로 적시고, 바람으로 1칸 밀고, 번개를 두 번 떨군다는 것이다. 2칸 반경에 모두 160%. 내 곁 아군 공격 +15% (10초). 구름 밑 아군 수만큼 골드 (최대 3명).' },
  aw: { name: '쿠 드 버스트', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'water', ic: 'wave', beats: [0.5],
    eff: [{ t: 'dmg', m: 2, hitShare: 0.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }, { t: 'wPet', pet: 'zh_storm', n: 1, dur: 9, at: 'aim', cap: 1, ka: 0.1, kh: 1 }, { t: 'wState', s: 'zh_sky', dur: 9, to: 'self', pet: 'zh_storm', r: 3, acts: [{ a: 'wind', eff: WIND, push: 2 }, { a: 'fork', eff: [{ t: 'dmg', m: 2, hitShare: 0.4, type: 'magic', stat: 'atk' }] }, { a: 'fork', eff: [{ t: 'dmg', m: 2, hitShare: 0.4, type: 'magic', stat: 'atk' }] }, { a: 'fork', eff: [{ t: 'dmg', m: 2, hitShare: 0.38, type: 'magic', stat: 'atk' }] }] },
      { t: 'wGold', v: 10 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 1 }],
    desc: '악! 하늘을 덮는 큰 구름을 9초 띄운다는 것이다. 비, 2칸 미는 바람, 가지를 뻗는 번개 세 번. 구름 둘레 3칸에 모두 215%라는 것이다. 내 곁 아군 공격 +25% (12초). 구름 밑 아군 수만큼 골드 (최대 3명).' } });

// ───────── 이시다 · 연사: 적이 적을수록 화살이 한 사람에게 몰린다 ─────────
K.state('wt_volley', { every: 0.085, k: 'wt_volley', tick: function (sim, u, st) {
  if (!st.log) st.log = []; if (st.n >= st.e.n) return;
  var L = K.near(sim, u, 8, u, true).sort(function (a, b) { return b.mhp - a.mhp || (a.id < b.id ? -1 : 1); }).slice(0, 3), v = L[st.n % Math.max(1, L.length)]; if (!v) return;
  st.n++; sub(sim, u, st.sid, v, { r: 0, eff: [{ t: 'dmg', m: st.e.m, hitShare: st.e.sh }] }); st.log.push([v.id, v.x, v.y, sim.t]);
} });
K.hero('williamtell', { arch: 'barrage', c: ['#6fc4ff', '#1d3f86', '#f2fbff'],
  base: { name: '빛의 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.5],
    eff: [{ t: 'dmg', m: 3.2, hitShare: 0.18 }, { t: 'wState', s: 'wt_volley', dur: 1.5, to: 'self', n: 12, m: 3.2, sh: 0.07 }, { t: 'wMore', when: 'byAlly', m: 0.9, say: '정확히' }],
    desc: '빛의 활을 켜 겨눈 적에게 60%, 이어 화살 열두 발을 쏟는다. 한 발에 25%. 적이 하나면 모두 그에게, 둘이나 셋이면 나누어 꽂힌다. 모두 350%. 겨눈 적이 아군 곁에 서 있으면 90% 더.' },
  aw: { name: '은령호작', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.45, 2.1],
    eff: [{ t: 'dmg', m: 4, hitShare: 0.12 }, { t: 'wHold', dur: 1 }, { t: 'wState', s: 'wt_volley', dur: 1.6, to: 'self', n: 14, m: 4, sh: 0.045 }, { t: 'dmg', m: 4, hitShare: 0.27, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 1 }, { t: 'wMore', when: 'byAlly', m: 1.1, say: '정확히', b: 1 }],
    desc: '땅에 빛의 별을 그려 겨눈 적을 1초 가둔다. 화살 열네 발을 나누어 꽂고, 굵은 화살 하나로 매듭짓는다. 모두 440%, 표식(+25%). 겨눈 적이 아군 곁에 서 있으면 110% 더.' } });

// ───────── 오리히메 · 시간: 지금을 기억해 두고, 4초 뒤 그때로 되감는다 (살아 있는 이만) ─────────
K.state('hi_page', { every: 9, k: 'hi_page', pre: function (sim, v, dmg, src, o, st) { if (!st.hp) st.hp = v.hp; return dmg; }, end: function (sim, v, st, why) {
  var u = by(sim, st), lost = (st.hp || 0) - v.hp; if (why === 'dead' || v.dead || !u) return;
  if (lost > 0) sim.heal(v, Math.round(Math.min(lost * st.e.p, v.mhp * st.e.cap)), false, u); say(sim, u, st.sid, v, 'hi_back', []);
} });
K.hero('hippocrates', { arch: 'time', c: ['#ffb347', '#7a3a10', '#fff4d0'],
  base: { name: '쌍천귀순', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5],
    eff: [{ t: 'heal', m: 0.47 }, { t: 'wPurify', b0: 2.5, per: 8 }, { t: 'cleanse' }, { t: 'wState', s: 'hi_page', dur: 4, p: 0.4, cap: 0.12 }],
    desc: '모든 아군의 나쁜 상태를 없던 일로 돌리고, 걷은 수마다 체력을 8%씩 채운다. 그리고 지금을 기억해 둔다. 4초 뒤, 그동안 잃은 체력의 40%를 되감는다 (최대 체력의 12%까지).' },
  aw: { name: '순순육화', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.6],
    eff: [{ t: 'heal', m: 0.58 }, { t: 'wPurify', b0: 3.5, per: 11 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 15, dur: 12 }, { t: 'wState', s: 'hi_page', dur: 6, p: 0.55, cap: 0.2 }],
    desc: '빛 여섯이 싸움터를 덮는다. 모든 아군의 나쁜 상태를 걷고, 걷은 수마다 체력 11%. 방어 +15% (12초). 6초 뒤, 그동안 잃은 체력의 55%를 되감는다 (최대 체력의 20%까지).' } });

// ───────── 게토 · 군단: 삼킨 저주를 풀어놓고, 쓰러진 적도 삼켜 부린다 ─────────
var GC = ['#8a5cc8', '#1c1230', '#ffd84a'], POP = { r: 1, eff: [{ t: 'dmg', m: 0.3, type: 'magic' }], k: 'gt_pop' }, POPX = { r: 1, eff: [{ t: 'dmg', m: 0.6, type: 'magic' }], k: 'gt_swirl', dur: 0.8 };
K.pet('gt_centi', { name: '눈 지네', size: 1.4, base: 'm_sword', sprite: 'sk2_gt_centi', c: GC, end: POP });
K.pet('gt_lamp', { name: '등불 물고기', base: 'm_griffin', sprite: 'sk2_gt_lamp', c: GC, hp: 0.8, end: POP });
K.pet('gt_centi2', { name: '눈 지네', size: 1.5, base: 'm_sword', sprite: 'sk2_gt_centi', c: GC, end: POPX });
K.pet('gt_lamp2', { name: '등불 물고기', base: 'm_griffin', sprite: 'sk2_gt_lamp', c: GC, hp: 0.8, end: POPX });
K.state('gt_leash', { every: 0.4, tick: function (sim, u) { K.pets(sim, u).forEach(function (m) { if (/^gt_/.test(m.pet) && !m.wiPop) m.wiPop = { r: 1, p: 0.06 }; }); } });      // 사라질 때 곁의 아군도 조금 다친다 (약점 그대로)
K.hero('frankenstein', { arch: 'legion', c: GC,
  base: { name: '저주령 조종', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'dark', ic: 'bolt', beats: [0.7],
    eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'wPet', pet: 'gt_centi', n: 1, dur: 11, at: 'aim', cap: 2, k: 0.6, ka: 1.1, kh: 0.8 }, { t: 'wReap', pet: 'gt_lamp', dur: 11, max: 1, r: 5, k: 0.6, ka: 0.5, kh: 0.7 }, { t: 'wState', s: 'gt_leash', dur: 24, to: 'self' }],
    desc: '소매에서 눈 많은 지네가 쏟아져 나와 둘레 1칸을 덮친다. 140%. 지네는 11초 동안 싸운다. 그사이 5칸 안에서 처음 쓰러지는 적은 삼켰다가 등불 물고기로 풀어놓는다.' },
  aw: { name: '우즈마키', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'dark', ic: 'bolt', beats: [0.7],
    eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'wPet', pet: 'gt_centi2', n: 1, dur: 13, at: 'aim', cap: 2, k: 0.65, ka: 0.85, kh: 0.9 }, { t: 'wPet', pet: 'gt_lamp2', n: 1, dur: 13, at: 'aim', cap: 3, k: 0.65, ka: 0.8, kh: 0.8 }, { t: 'wReap', pet: 'gt_lamp2', dur: 13, max: 2, r: 6, k: 0.65, ka: 0.5, kh: 0.8 }, { t: 'wState', s: 'gt_leash', dur: 28, to: 'self' }],
    desc: '지네와 등불 물고기가 함께 쏟아져 둘레 1칸에 140%. 13초 동안 싸우고, 쓰러진 적 둘까지 물고기가 된다. 사라질 때 소용돌이로 말려 들어가 둘레 1칸을 60%로 터뜨린다.' } });

// ───────── 켄파치 · 반격: 가장 센 적 앞에서 일부러 맞고, 맞은 만큼 크게 벤다 ─────────
K.state('dq_duel', { L: 0, every: 9, k: 'dq_duel', pre: function (sim, u, dmg, src, o, st) { return dmg * 0.7; }, took: function (sim, u, dmg, src, o, st) { st.v += dmg / Math.max(1, u.mhp); st.n++; },
  end: function (sim, u, st, why) {
    if (why === 'dead' || u.dead) return; var k = Math.min(1, st.v / 0.25), L = K.near(sim, u, st.e.r, u, true).sort(function (a, b) { return (b.role === 'boss') - (a.role === 'boss') || b.mhp - a.mhp || K.dist(u, a) - K.dist(u, b) || (a.id < b.id ? -1 : 1); }), v = L[0], ids; if (!v) return;
    ids = sub(sim, u, st.sid, u, { r: st.e.r, eff: [{ t: 'dmg', m: st.e.m }, { t: 'knock', n: 1 }] }); sub(sim, u, st.sid, v, { r: 0, eff: [{ t: 'dmg', m: st.e.top * (0.55 + 0.45 * k) }] });
    say(sim, u, st.sid, v, st.e.big ? 'dq_cleave2' : 'dq_cleave', ids);
  } });
K.hero('donquixote', { arch: 'counter', c: ['#ffd23a', '#5a3a08', '#fffbd6'],
  base: { name: '그냥 벤다', tg: 'dir', len: 7, dash: true, fx: 'charge', ic: 'charge', wx: [{ k: 'busy', v: 2 }], beats: [0.35],
    eff: [{ t: 'dmg', m: 1.75 }, { t: 'taunt', dur: 3 }, { t: 'wState', s: 'dq_duel', dur: 2.1, to: 'self', r: 3, m: 1.5, top: 1.3 }],
    desc: '직선 7칸을 달려 175%. 2초 동안 일부러 맞고 (피해 −30%) 둘레 3칸을 150%로 벤다. 가장 센 적은 맞은 만큼 70~130% 더.' },
  aw: { name: '노자라시', tg: 'dir', len: 8, dash: true, fx: 'charge', ic: 'charge', wx: [{ k: 'busy', v: 2 }], beats: [0.4],
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'taunt', dur: 3.4 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self' }, { t: 'wState', s: 'dq_duel', dur: 2.6, to: 'self', r: 4, m: 1.95, top: 1.7, big: 1 }],
    desc: '직선 8칸을 달려 190%. 2.5초 맞을수록 칼이 큰다. 피해 −30%. 둘레 4칸 195%, 가장 센 적은 90~170% 더. 공격+20%.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  // 먹구름: 통통한 잿빛 구름. 아래는 짙은 남색, 귤빛 테두리. 얼굴은 없다
  [['sk2_zh_cloud', 1], ['sk2_zh_storm', 1.32]].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: '#ffb03a', draw: function (g, pose, step) {
      var k = q[1], b = step === 1 ? 1 : step === 2 ? -1 : 0, die = pose === 'die'; g.save(); g.translate(32, 30); g.scale(k * (die ? 0.7 : 1), k * (die ? 0.4 : 1)); g.translate(-32, -30);
      P(g, B([7, 34 + b, 12, 26, 20, 25 - b, 23, 15, 34, 12 + b, 42, 18, 51, 20 - b, 57, 29, 57, 37, 48, 42, 34, 43, 18, 42]), '#8d9ac0', 5, 2.4);
      P(g, B([9, 37, 20, 34, 34, 36, 48, 34, 56, 37, 49, 43, 34, 45, 18, 43]), '#2c3560', 2, 0.6);
      P(g, B([26, 20, 34, 16, 41, 21, 36, 26, 28, 25]), '#c3cce4', 1, 0.8, 0); P(g, B([13, 30, 19, 27.6, 24, 31, 18, 34]), '#b3bfdd', 0.6, 0.5, 0);
      if (q[1] > 1.1) { line(g, [24, 41, 21, 47, 25, 47, 22, 54], '#ffb03a', 1.6); line(g, [43, 41, 40, 47, 44, 47, 41, 53], '#ffe08a', 1.4); }
      g.restore();
    } });
  });
  // 눈 지네: 검보라 마디마다 노란 눈 하나, 파도치는 다리
  A.add('sk2_gt_centi', { g: 'pet', rim: '#b48cff', draw: function (g, pose, step) {
    var i, die = pose === 'die', w = step === 1 ? 0.9 : step === 2 ? -0.9 : 0, up = pose === 'atk' ? 6 : pose === 'cast' ? -8 : 0, M = [];
    for (i = 0; i < 8; i++) { var t = i / 7; M.push(die ? [10 + i * 6, 57 + (i % 2), 4] : [9 + i * 4.6 + 6 * Math.sin(t * 5 + w), 57 - 38 * t * t + (i > 5 ? up * 0.4 : 0), 7 + 2 * t]); }
    M.forEach(function (m, i) { [-1, 1].forEach(function (s) { line(g, [m[0], m[1], m[0] + s * 7, m[1] + 3 + 2 * Math.sin(i * 1.7 + w * 3), m[0] + s * 9.6, m[1] + 6.4], '#3a2270', 2); }); });
    M.forEach(function (m, i) { P(g, el(m[0], m[1], m[2], m[2] * 0.86), i % 2 ? '#6b4aa6' : '#8a63cc', 1.8, 0.9); if (i < 7) { dot(g, m[0], m[1] - 0.6, 2.9, '#ffe05a'); dot(g, m[0] + 0.6, m[1] - 0.4, 1.4, '#1a0e28'); } });
    var h = M[7]; P(g, V([h[0] + 3, h[1] - 5, h[0] + 12, h[1] - 3 + up * 0.5, h[0] + 6, h[1] + 1]), '#c8324a', 0.8, 0.4); P(g, V([h[0] + 3, h[1] + 4, h[0] + 12, h[1] + 3 + up * 0.3, h[0] + 6, h[1] - 1]), '#c8324a', 0.8, 0.4);
    A.curve(g, h[0], h[1] - 6, h[0] + 3, h[1] - 15, h[0] + 10, h[1] - 14, '#8a5cc8', 1.3); dot(g, h[0] + 2, h[1] - 2, 3.6, '#ffe05a'); dot(g, h[0] + 3.2, h[1] - 1.8, 1.7, '#1a0e28');
  } });
  // 등불 물고기: 배가 불룩한 잿빛 물고기, 이마 끝에서 연두 등불이 깜빡인다
  A.add('sk2_gt_lamp', { g: 'pet', rim: '#c8ff8a', glow: function (g) { A.halo(g, 50, 18, 13, '#c8ff6a', 0.5); }, draw: function (g, pose, step) {
    var b = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, atk = pose === 'atk', die = pose === 'die'; g.save(); if (die) { g.translate(32, 50); g.rotate(2.8); g.translate(-32, -36); }
    P(g, V([13, 36, 2, 26 + b, 5, 37, 2, 48 - b]), '#4a4664', 1.4, 0.6); P(g, V([26, 24, 34, 13 + b, 38, 25]), '#4a4664', 1.2, 0.6);
    P(g, B([11, 36, 20, 25, 34, 22, 47, 28, 52, 37, 46, 47, 32, 52, 18, 47]), '#7f7c9e', 4.4, 2); P(g, B([18, 44, 32, 45, 46, 43, 38, 50, 28, 51]), '#c9c4dc', 1, 0.6, 0);
    P(g, atk ? V([38, 34, 56, 30, 54, 46, 38, 44]) : V([39, 38, 53, 37, 52, 42, 40, 42]), '#1a1026', 0, 0, 0); for (var i = 0; i < 4; i++) { P(g, V([40.4 + i * 3.4, atk ? 34 : 38, 43 + i * 3.4, atk ? 33.4 : 38, 41.8 + i * 3.4, atk ? 38 : 40.6]), '#f4f0e0', 0, 0, 0); }
    dot(g, 39, 30.4, 3.2, '#f7f4e2'); dot(g, 40, 30.8, 1.5, '#1a1026'); A.curve(g, 40, 24, 42, 10 + b, 50, 17 + b, '#5b5678', 1.7); dot(g, 50.4, 18.4 + b, 4, '#c8ff6a'); dot(g, 49.6, 17.4 + b, 1.7, '#ffffff'); g.restore();
  } });
})();

if (!X || !U) return;
// ═════════ 함께 쓰는 붓 ═════════
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, max(0, r), max(0, r2 == null ? r : r2), 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, max(0.1, r), max(0.1, r2), 0, 0, 6.2832); g.moveTo(x + max(0.1, r - w), y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); try { fn(); } finally { g.restore(); } }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function env(el, dur, a, b) { return u01(el / a) * u01((dur - el) / b); }
function bolt(g, x0, y0, x1, y1, w, c, sd, n) {      // 꺾인 번개 한 줄
  var P = [], i, m = n || 6, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1; for (i = 0; i <= m; i++) { var t = i / m, o = i && i < m ? (hs(i, sd) - 0.5) * L * 0.26 : 0; P.push([x0 + dx * t - dy / L * o, y0 + dy * t + dx / L * o]); }
  g.fillStyle = c[0]; band(g, P, function (v) { return w * (1.1 - 0.5 * v); }); g.fillStyle = c[1]; band(g, P, function (v) { return w * 0.42 * (1.1 - 0.5 * v); });
}
// 끝 장면의 그림판은 시전하는 동안 한 번에 하나씩 미리 굽는다 (마지막 타에 한꺼번에 구우면 화면이 멈칫한다)
var WARM = {};
function warm(id, L, L2) { WARM['w_' + id] = L; WARM['w_' + id + '_x'] = L2 || L; }
function heat(c) { if (K.G && K.G.warm) K.G.warm(c, WARM[c.id]); }      // 굽는 차례는 공용 손 K.G.warm 이 맡는다
function open(c) { heat(c); if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; c.T = c.S.beats || [0]; c.Z = c.T[c.T.length - 1]; return c; }
function tgt(c) { var id = c.ids && c.ids[0], p; if (id == null && c.V && c.V.vu) for (var k in c.V.vu) { var w = c.V.vu[k]; if (w && w.u && !w.u.dead && Math.abs(w.x - c.cx) < 0.6 && Math.abs(w.y - c.cy) < 0.6 && w.u.side !== c.u.side) { id = w.u.id; break; } } p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function on(q, o) { o.x = o.x == null ? q.x : o.x; o.y = o.y == null ? q.y : o.y; o.tid = q.id; o.lx = q.x; o.ly = q.y; return o; }      // 맞는 이를 따라가는 조각
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); return c; }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 6); return c; }
function both(fn) { fn(false); fn(true); }
// 한 번 구워 두는 그림판 (세 배로 또렷하게). fn 은 보통 붓을 받아 (0,0)~(w,h) 에 그린다. 화면이 없는 검사에서는 null
var BAKED = (K.G && K.G.store ? K.G.store() : {});      // 공용 창고: 오래 안 쓴 것은 버린다
function bake(key, w, h, fn) {
  var c = BAKED[key]; if (c !== undefined) return c; if (typeof document === 'undefined') return (BAKED[key] = null);
  c = document.createElement('canvas'); c.width = Math.ceil(w * 3); c.height = Math.ceil(h * 3); var q = c.getContext('2d'); q.scale(3, 3); q.lineJoin = 'round'; q.lineCap = 'round'; fn(q); c.bw = w; c.bh = h; return (BAKED[key] = c);
}
function stamp(g, c, x, y, w, h) { if (!c || w === 0 || h === 0) return; g.imageSmoothingEnabled = true; g.drawImage(c, x, y, w || c.bw, h || c.bh); }
function grad(g, x0, y0, x1, y1, S) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < S.length; i += 2) q.addColorStop(S[i], S[i + 1]); return q; }
// 타오르는 혀 한 줄기 (40×120, 밑동 가운데가 (20,116)). cols = [바깥, 몸, 속]. 네 벌을 구워 두고 번갈아 찍는다
function tongueArt(cols, n) {
  return bake('tongue' + cols.join('') + n, 40, 120, function (q) { var L, j, k, s, soft; q.globalCompositeOperation = 'lighter';
    for (L = 0; L < 3; L++) for (soft = 0; soft < 4; soft++) { var w = [15, 10, 5][L] * (1 - soft * 0.11), h = [112, 86, 52][L] * (1 - soft * 0.05), A = [], B2 = [];
      for (j = 0; j <= 12; j++) { k = j / 12; s = sin(k * 5 + n * 1.9 + L * 0.5) * k * 6.5 + sin(k * 11 + n * 2.7) * k * 2.2; var r = w * Math.pow(1 - k, 0.75) * (0.62 + 0.9 * k * (1 - k) * 2) * (1 + 0.16 * sin(k * 14 + n * 3)); A.push([20 + s - r, 116 - h * k]); B2.push([20 + s + r, 116 - h * k]); }
      q.fillStyle = grad(q, 0, 116, 0, 116 - h, [0, cols[L] + '00', 0.1, cols[L] + '70', 0.3, cols[L] + '7c', 0.72, cols[L] + '50', 1, cols[L] + '08']); q.beginPath(); q.moveTo(A[0][0], A[0][1]); A.forEach(function (v) { q.lineTo(v[0], v[1]); }); B2.reverse().forEach(function (v) { q.lineTo(v[0], v[1]); }); q.closePath(); q.fill(); } });
}
// (x, y) 밑동에 폭 w, 높이 h 로 불 혀를 세운다 (더하는 겹). i 는 그 자리의 씨앗
function tongue(g, x, y, w, h, t, i, cols, a) {
  if (!(a > 0.01) || h < 1) return; w = min(w, h * 0.7); var z = t * 9 + i * 1.7, n = Math.floor(z), q = z - n, k, A; g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (k = 0; k < 2; k++) { var c = tongueArt(cols, (n + k) % 4); if (!c) break; g.globalAlpha = A * min(1, a) * (k ? q : 1 - q); g.save(); g.translate(x, y); if ((i + n + k) % 2) g.scale(-1, 1); stamp(g, c, -w / 2, -h, w, h * 1.035); g.restore(); }
  g.restore();
}
function stOf(V, p, name) { var w = V.vu && V.vu[p.tid], u = w && w.u; if (u && u.sk2S && u.sk2S[name]) p.st0 = u.sk2S[name]; return p.st0 || null; }      // 엔진의 상태를 읽는다 (끝난 뒤에도 마지막 것을 기억한다)
function now(V, p) { var w = V.vu && V.vu[p.tid]; return p.dur ? p.t : 0; }
var F = U.follow; Q.b = { poly: poly, col: col, box: box, ball: ball, ring: ring, at: at, star: star, band: band, env: env, bolt: bolt, open: open, tgt: tgt, on: on, bang: bang, chips: chips, both: both, stOf: stOf, bake: bake, stamp: stamp, grad: grad, tongue: tongue, prop: prop, line2: line2, warm: warm, tail: tail };
// 겨눈 줄의 끝: 쓰는 이에서 맞은 적 가운데 가장 먼 이의 조금 바깥까지 (픽셀). 맞은 이가 없으면 기술의 길이. 기술이 남긴 자국은 이 끝이나 줄 위에 둔다
function tail(c, more) { var d = 0, z = c.a0 == null ? c.ang : c.a0, x0 = c.o ? c.o[0] : c.ux, y0 = c.o ? c.o[1] : c.uy; c.hits(function (x, y) { d = max(d, (x - x0) * cos(z) + (y - y0) * sin(z)); }, 10); return (d > 0.5 ? d : c.S.len || 4) * 16 + (more == null ? 22 : more); }
// 그림판 하나를 밑변 가운데에 맞춰 세운다 (zx · zy 크기, a 진하기, r 기울기). 아래는 테두리 있는 굵은 선
function prop(g, c, x, y, zx, zy, a, r) { if (!c || !(a > 0) || !zx || !zy) return; g.save(); g.globalAlpha *= min(1, a); g.translate(x, y); if (r) g.rotate(r); g.scale(zx, zy); g.imageSmoothingEnabled = true; g.drawImage(c, -c.bw / 2, -c.bh, c.bw, c.bh); g.restore(); }
function line2(q, P, w, dk, c, hi) { [[dk, w + 3], [c, w], [hi, w * 0.3]].forEach(function (L, n) { if (!L[0]) return; q.strokeStyle = L[0]; q.lineWidth = L[1]; q.beginPath(); for (var i = 0; i < P.length; i += 2) q.lineTo(P[i] - (n > 1 ? w * 0.22 : 0), P[i + 1]); q.stroke(); }); }

// ───────── 바쿠고 ─────────
var IC = { o: '#ff8a24', d: '#c22e10', y: '#ffd24a', w: '#fff6d0', k: '#3a2418', sm: '#6b5a52' };
// 8.9.36 바쿠고를 다시 그렸다. 납작한 톱니 폭발(boomFl)을 거두고 겹겹이 부푸는 불덩이로.
// 불덩이: 흰 심 → 노랑 → 주황 덩이들이 부풀고, 가장자리부터 검붉게 식어 연기가 된다. f 0~1, n 은 덩이 수
function icFire(g, B, x, y, r, f, sd, n) { var i, k = B.out(f * 1.6), hot = 1 - u01(f / 0.6), sm = u01((f - 0.22) / 0.3) * (1 - u01((f - 0.72) / 0.28)), an, rr, lr;
  if (f < 0.5) for (i = 0; i < n; i++) { an = i / n * PI * 2 + sd; rr = r * (0.5 + 0.5 * k) * (0.75 + 0.5 * hs(i, sd * 3 + 1)); B.soft(g, x + cos(an) * rr, y + sin(an) * rr * 0.8, r * (0.42 + 0.26 * k), '#8a1e0c', 0.8 * (1 - f / 0.5), 0.9); }
  if (hot > 0) { for (i = 0; i < n; i++) { an = i / n * PI * 2 + sd + 0.5; rr = r * (0.3 + 0.4 * k) * (0.6 + 0.6 * hs(i, sd + 5)); B.glow(g, x + cos(an) * rr, y + sin(an) * rr * 0.8 - r * 0.3 * f, r * (0.5 + 0.2 * k), i % 2 ? IC.o : IC.d, hot * 0.85, 0.9); }
    B.glow(g, x, y - r * 0.2 * f, r * (0.7 + 0.3 * k), IC.y, hot * 0.85); B.glow(g, x, y - r * 0.2 * f, r * 0.42, IC.w, hot * hot * 0.9); }
  if (sm > 0) for (i = 0; i < n; i++) { an = i / n * PI * 2 + sd + 1.1; rr = r * (0.45 + 0.6 * k) * (0.7 + 0.5 * hs(i, sd + 9)); lr = r * (0.36 + 0.34 * f) * (0.8 + 0.4 * hs(i, sd + 2)); B.soft(g, x + cos(an) * rr, y + sin(an) * rr * 0.75 - r * 0.7 * f, lr, i % 2 ? '#2a1e1a' : '#4a3a34', 0.7 * sm, 0.95); } }
// 갈지자로 날아오르는 불꽃 자취, 적의 둘레에 맺혔다가 차례로 터지는 땀방울, 불꽃 소용돌이가 되어 떨어지는 몸
X.kind('ic_sweat', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G; if (!B) return;
  var el = f * p.dur, q = F(V, p), x = q[0], y = q[1], i, j, n = p.big ? 10 : 9, hit = p.hit, P = [], ox = p.ux * 16 + 8, oy = p.uy * 16 + 2, a = env(el, p.dur, 0.06, 0.25), t = V.calmN ? 0 : time;
  if (el < hit + 0.3) { var k = u01(el / (hit * 0.62)), m = 14, fa = u01((hit + 0.3 - el) * 3.5); for (i = 0; i <= m * k; i++) { var tt = i / m; P.push([ox + (x - ox) * tt + (i % 2 ? 1 : -1) * 8 * (i ? 1 : 0), oy + (y - 74 - oy) * out(tt)]); }
    for (i = 0; i < P.length; i++) { var age = u01((k * m - i) / m * 1.6 + (el - hit * 0.62 > 0 ? (el - hit * 0.62) * 3 : 0)); B.soft(g, P[i][0] + 3 * sin(i * 1.7), P[i][1] - 6 * age, 5 + 10 * age, '#3a2c28', 0.6 * fa * a, 1); if (age < 1) B.glow(g, P[i][0], P[i][1], 11 * (1 - age) + 3, i % 2 ? IC.o : IC.d, (1 - age * 0.7) * fa * a); }
    if (P.length > 1) { g.globalAlpha = a * fa * 0.9; g.fillStyle = IC.y; band(g, P.slice(-5), function (v) { return 0.3 + 1.4 * v; }); g.globalAlpha = 1; var hd = P[P.length - 1]; if (k < 1) { B.orb(g, hd[0], hd[1], 5, IC.o, a * fa); if (!V.lite) B.sparks(g, hd[0], hd[1], (el * 6) % 1, Math.floor(el * 6), IC.y, { n: 6, r: 18, up: 0.2, len: 6 }); } } }
  for (i = 0; i < n; i++) { var z = i / n * PI * 2 - PI / 2, R = p.big ? 27 : 13 + 9 * hs(i, 3), sp = p.big ? (V.calmN ? 0 : el * 1.6) : 0, bx = x + cos(z + sp) * R, by = y - 8 + sin(z + sp) * R * 0.62, pop = p.at[Math.floor(i * p.at.length / n)], ap = u01((el - 0.12 - i * 0.03) * 9), b = el - pop; if (ap <= 0) continue;
    if (b < 0) { var near = u01(1 + b / 0.18); B.glow(g, bx, by, 7 + 5 * near, IC.o, (0.5 + 0.4 * near) * a * ap); g.globalAlpha = a * ap; ball(g, IC.d, bx, by + 0.6, 3.2, 3.8); ball(g, near > 0.5 && Math.floor(t * 24) % 2 ? IC.w : IC.o, bx, by + 0.6, 2.3, 2.9); ball(g, IC.w, bx - 0.8, by - 0.6, 0.9); g.globalAlpha = 1; }
    else if (b < 0.42) { icFire(g, B, bx, by, p.big ? 12 : 11, b / 0.42, i + 1, V.lite ? 3 : 4); if (b < 0.2) B.ring(g, bx, by, 4 + 18 * b / 0.2, IC.y, (1 - b / 0.2) * 0.8, { w: 1.4, sq: 0.8 }); } }
  var dv = el - hit + 0.26; if (dv > 0 && dv < 0.3) { var h = 92 * (1 - u01(dv / 0.26) * u01(dv / 0.26)), cy = y - 8 - h, S2 = p.big ? 1.3 : 1, ro = V.calmN ? 1 : el * 34; B.streak(g, x + 5, cy - 58 * S2, x, cy, 7 * S2, IC.d, a * 0.7); B.streak(g, x - 3, cy - 40 * S2, x, cy, 4 * S2, IC.o, a * 0.9);
    for (j = 0; j < 3; j++) { var aa = ro + j * 2.094, P2 = [], s2; for (s2 = 0; s2 <= 5; s2++) { var rr2 = (4 + s2 * 4.4) * S2, a3 = aa - s2 * 0.42; P2.push([x + cos(a3) * rr2, cy + sin(a3) * rr2 * 0.7]); } g.globalAlpha = a * 0.9; g.fillStyle = IC.d; band(g, P2, function (v) { return 3.2 * (1 - v) * S2 + 0.3; }); g.fillStyle = j % 2 ? IC.y : IC.o; band(g, P2, function (v) { return 1.9 * (1 - v) * S2 + 0.2; }); }
    g.globalAlpha = 1; B.orb(g, x, cy, 7 * S2, IC.y, a); B.shadow(g, x, y, 10 + 8 * (1 - h / 92), 0.4 * a); }
  g.globalAlpha = 1;
} });
// 8.9.48 에 큰 폭발을 다시 그렸다: 결이 있는 불구름이 버섯처럼 치솟아 식어 가고, 땅은 움푹 패어 녹은 불이 고인 채 오래 탄다
// 구름 한 덩이에 불빛을 입힌다. m: 0 흰 불 · 1 주황 불 · 2 검댕
Q.b.puff = function (n, m) { return icPuff(n, m); };
function icPuff(n, m) { var c = Q.b.cloud && Q.b.cloud(n); return c && bake('ic_puff' + n + m, 64, 56, function (q) { stamp(q, c, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 56, [[0, '#fff8c0', 0.5, '#ffc83a', 1, '#f0641c'], [0, '#ffb04a', 0.45, '#e85a1c', 1, '#6a1408'], [0, '#8a7068', 0.55, '#4a3632', 1, '#241614']][m]); q.fillRect(0, 0, 64, 56); q.globalCompositeOperation = 'destination-in'; stamp(q, c, 0, 0); if (m === 1) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = grad(q, 0, 30, 0, 56, [0, '#ffd04a00', 1, '#ffd04aa0']); q.fillRect(0, 0, 64, 56); } }); }
X.kind('ic_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, q, S2 = p.sz / 32, k, rise, fade = 1 - u01((el - p.dur + 0.9) / 0.9), t = V.calmN ? 0 : time; if (!B) return; k = B.out(u01(el / 0.35)); rise = B.out(u01(el / 1.1));
  if (el < 0.1) B.glow(g, x, y - 10, 64 * S2, '#ffffff', 0.7 * (1 - el / 0.1)); B.glow(g, x, y - 44 * S2 * rise, 96 * S2, IC.o, 0.75 * (1 - u01(el / 1.3)));
  var A = [], n = V.lite ? 7 : 12; for (i = 0; i < 6; i++) A.push([x + (hs(i, 2) - 0.5) * 20 * S2, y + 2 - i * 13 * S2 * rise, (17 - i * 0.8) * S2 * k, i, el * 0.9, 1 - u01((el - 0.75) / 0.55)]); for (i = 0; i < n; i++) { var z = i / n * PI * 2, w = 34 * S2 * k; A.push([x + cos(z) * w, y - 62 * S2 * rise - 8 * S2 + sin(z) * 13 * S2 * k, (20 + 6 * hs(i, 4)) * S2 * k, i + 3, el - 0.1 * hs(i, 6)]); } A.push([x, y - 78 * S2 * rise, 30 * S2 * k, 1, el]);
  A.forEach(function (c) { var h = c[4], m = h < 0.22 ? 0 : h < 0.75 ? 1 : 2, nx = h < 0.22 ? h / 0.22 : h < 0.75 ? (h - 0.22) / 0.53 : 1, R = c[2] * (1 + 0.28 * el), s2 = icPuff(c[3] & 3, m), s3 = m < 2 && icPuff(c[3] & 3, m + 1); if (!s2 || R < 1 || c[5] === 0) return; var fd = fade * (c[5] == null ? 1 : c[5]); g.globalAlpha = fd * 0.96; stamp(g, s2, c[0] - R, c[1] - R * 0.9 - 9 * el, R * 2, R * 1.75); if (s3 && nx > 0.15) { g.globalAlpha = fd * nx * 0.96; stamp(g, s3, c[0] - R, c[1] - R * 0.9 - 9 * el, R * 2, R * 1.75); } }); g.globalAlpha = 1;
  if (el < 1.2) for (i = 0; i < 7; i++) B.glow(g, x + (hs(i, 7) - 0.5) * 60 * S2, y - 62 * S2 * rise * hs(i, 8) - 8, 15 * S2, i % 2 ? IC.y : IC.o, (1 - u01(el / 1.2)) * (0.5 + 0.4 * sin(t * 20 + i * 2)));
  [0, 0.1].forEach(function (d, j) { var h = (el - d) / 0.55; if (h > 0 && h < 1) B.ring(g, x, y + 5, (14 + 92 * B.out(h)) * S2, j ? IC.y : IC.w, 1 - h, { w: 8 * (1 - h) + 0.5, sq: 0.58 }); });
  if (!V.lite && el < 1) { B.sparks(g, x, y - 6, el, 6, '#fff0a0', { n: 30, r: 96 * S2, up: 1, len: 14, w: 1.8 }); B.debris(g, x, y + 2, el, 9, '#5a4038', { n: 16, r: 72 * S2, h: 60, s: 4.4, dark: '#1c100c' }); } } });
// 불구덩이 (210×136): 겹겹이 내려앉은 검은 흙, 가운데 고인 불
function icPit() { return bake('ic_pit', 210, 136, function (q) { var i, k; function R(r, sd, c, dy) { q.fillStyle = c; q.beginPath(); for (i = 0; i < 40; i++) { var z = i / 40 * PI * 2, m = r * (0.9 + 0.2 * hs(i, sd)); q.lineTo(105 + cos(z) * m, 68 + sin(z) * m * 0.62 + dy); } q.fill(); } for (k = 0; k < 20; k++) { var z = k / 20 * PI * 2 + hs(k, 3) * 0.3, l = 66 + 34 * hs(k, 5); q.fillStyle = '#1c0e0890'; q.beginPath(); q.moveTo(105 + cos(z - 0.09) * 50, 68 + sin(z - 0.09) * 31); q.lineTo(105 + cos(z) * l, 68 + sin(z) * l * 0.62); q.lineTo(105 + cos(z + 0.09) * 50, 68 + sin(z + 0.09) * 31); q.fill(); } R(72, 3, '#1c0e08', 0); R(66, 4, '#5a3a28', -1); R(61, 5, '#2c1810', 2); R(50, 6, '#180c08', 5); q.strokeStyle = '#a87850'; q.lineWidth = 1.4; q.beginPath(); for (i = 22; i <= 38; i++) { var z2 = i / 40 * PI * 2, m = 66 * (0.9 + 0.2 * hs(i, 4)); q.lineTo(105 + cos(z2) * m, 67 + sin(z2) * m * 0.62); } q.stroke(); R(36, 7, '#a82c0c', 7); R(30, 8, '#f0701c', 7.6); R(21, 9, '#ffc040', 8); R(11, 10, '#fff2b0', 8); for (k = 0; k < 11; k++) { var z3 = k * 2.4, r = 14 + 18 * hs(k, 6); q.fillStyle = '#2c1008'; q.beginPath(); q.ellipse(105 + cos(z3) * r, 75 + sin(z3) * r * 0.6, 3 + 4 * hs(k, 7), 1.6 + 2 * hs(k, 8), hs(k, 9), 0, 7); q.fill(); } }); }
X.kind('ic_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k, i, S2 = p.sz / 32, t = V.calmN ? 0 : time, hot = 1 - u01(el / (p.dur - 0.4)), W2; if (!B) return; k = B.out(u01(el / 0.18)); y += 6; W2 = 68 * S2 * k; B.soft(g, x, y, 88 * S2, '#0c0604', 0.7 * a, 0.62); g.globalAlpha = a; stamp(g, icPit(), x - W2, y - W2 * 0.648, W2 * 2, W2 * 1.295); g.globalAlpha = 1; B.soft(g, x, y + 4, 27 * S2 * k, '#180806', 0.95 * a * u01((0.5 - hot) * 2), 0.6); B.glow(g, x, y + 4, 66 * S2, IC.o, (0.3 + 0.45 * hot + 0.06 * sin(t * 7)) * a, 0.62);
  for (i = 0; i < (V.lite ? 4 : 9); i++) { var z = i * 2.4 + 0.4, r = (i ? 24 + 32 * hs(i, 3) : 0) * S2, h = (22 + 16 * hs(i, 5)) * S2 * (0.35 + 0.65 * hot); tongue(g, x + cos(z) * r, y + 5 + sin(z) * r * 0.6, h * 0.55, h, t, i, ['#e8340c', '#ff8a2a', '#fff0b0'], a); } for (i = 0; i < 4; i++) { var v = (t * 0.3 + i / 4) % 1; B.soft(g, x + (hs(i, 7) - 0.5) * 60 * S2, y - 10 - 60 * v, 12 + 16 * v, '#2a1e1c', 0.3 * a * sin(PI * v)); } B.embers(g, x, y, 110 * S2, 70, t, 7, IC.y, V.lite ? 5 : 16, a);
  for (i = 0; i < 6; i++) { var b = el - (0.9 + i * 0.3 + 0.1 * hs(i, 11)); if (b > 0 && b < 0.4) { var px = x + (hs(i, 13) - 0.5) * 120 * S2, py = y + (hs(i, 15) - 0.5) * 66 * S2; icFire(g, B, px, py - 4, 11, b / 0.4, i + 7, 4); B.ring(g, px, py, 3 + 20 * b / 0.4, IC.y, 1 - b / 0.4, { w: 2, sq: 0.6 }); } } } });
// 마지막 폭발 뒤: 시합장 바닥의 돌판이 모두 들려 기울고, 틈마다 작은 폭발이 꽃처럼 터진다. 각성은 굵은 폭연 기둥 셋이 버섯처럼 솟아 속에서 불이 번쩍인다
function f1IcSlab(n) { return bake('f1ic_slab' + n, 76, 70, function (q) { var k = '#1e1210', i, P = n ? [4, 60, 16, 8, 66, 4, 73, 52, 50, 68] : [3, 52, 10, 10, 58, 3, 73, 20, 66, 66]; q.lineJoin = 'round'; q.strokeStyle = k; q.lineWidth = 6; col(q, k, P); q.stroke(); q.save(); q.beginPath(); for (i = 0; i < P.length; i += 2) q.lineTo(P[i], P[i + 1]); q.closePath(); q.clip(); q.fillStyle = grad(q, 0, 4, 20, 68, [0, '#e8dccc', 0.6, '#b4a490', 1, '#6e5e50']); q.fillRect(0, 0, 76, 70); q.strokeStyle = '#8a7864'; q.lineWidth = 2; for (i = 1; i < 3; i++) { q.beginPath(); q.moveTo(0, i * 24); q.lineTo(76, i * 24 - 7); q.moveTo(i * 26, 0); q.lineTo(i * 26 - 6, 70); q.stroke(); } q.fillStyle = 'rgba(30,14,8,0.6)'; q.beginPath(); q.ellipse(n ? 44 : 26, 58, 30, 16, 0.3, 0, 7); q.fill(); q.restore(); col(q, '#5a4838', [P[0], P[1], P[8], P[9], P[8] - 3, P[9] + 2, P[0] + 1, P[1] + 7]); if (K.G.fade) K.G.fade(q.canvas, 8, 0, 3); }); }
function f1IcPuff(n, dk) { return bake('f1ic_puff' + n + (dk ? 'd' : ''), 70, 62, function (q) { var i, k, C = [['#1e1210', 0, 1.14], ['#54403a', 0, 1.04], ['#7c6258', -2, 0.92], ['#b08c78', -5, 0.56]]; for (k = dk ? 0 : 1; k < (dk ? 1 : 4); k++) { q.fillStyle = C[k][0]; for (i = 0; i < 8; i++) { var z = i / 7 * 2 * PI + n, r = (i === 7 ? 17 : 13 + 4 * hs(i, n)) * C[k][2], R = i === 7 ? 0 : 16; q.beginPath(); q.arc(35 + cos(z) * R * 1.2 + C[k][1] * 0.5, 32 + sin(z) * R * 0.8 + C[k][1], r, 0, 7); q.fill(); } } }); }
X.kind('f1ic_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y, 132, '#1e0c06', 0.5 * a, 0.55); if (big) [[-62, -34, 0.8], [62, -34, 0.8], [0, -44, 1]].forEach(function (P, n) { e = V.calmN ? 1 : out(u01((el - 0.05 - n * 0.09) / 0.55)); if (e <= 0) return; var X0 = x + P[0], Y0 = y + P[1], H = 104 * P[2] * e; B.soft(g, X0, Y0, 40 * P[2], '#120604', 0.7 * a, 0.4); for (var dk = 1; dk >= 0; dk--) for (i = 0; i < 9; i++) { u = i / 8; z = (u > 0.72 ? 1.05 + 0.35 * (1 - Math.abs(u - 0.9) * 3) : 0.56 + 0.16 * sin(i * 2)) * P[2]; j = V.calmN ? 0 : 3 * sin(t * 2 + i * 1.7 + n); g.globalAlpha = a; if (u > 0.72) { stamp(g, f1IcPuff(i % 3, dk), X0 - 24 * P[2] - 35 * z + j, Y0 - H * u - 31 * z, 70 * z, 62 * z); stamp(g, f1IcPuff((i + 1) % 3, dk), X0 + 24 * P[2] - 35 * z + j, Y0 - H * u - 31 * z, 70 * z, 62 * z); } stamp(g, f1IcPuff(i % 3, dk), X0 - 35 * z + j, Y0 - H * u - 31 * z, 70 * z, 62 * z); g.globalAlpha = 1; } var fk = V.calmN ? 0.5 : max(0, sin(t * 7 + n * 2)) * (1 - u01((el - 2) / 2.4)); B.glow(g, X0, Y0 - H * 0.86, 46 * P[2], '#ff8a1a', 0.9 * fk * a); B.glow(g, X0, Y0 - H * 0.3, 30 * P[2], '#ffb83a', 0.7 * fk * a); });
  var n = big ? 9 : 10; for (i = 0; i < n; i++) { u = i / n * 2 * PI + 0.3; A.push([x + cos(u) * 100, y + sin(u) * 53, i, cos(u), sin(u)]); } A.sort(function (c, d) { return c[1] - d[1]; });  A.forEach(function (q) { i = q[2]; if (big && q[4] < -0.5) return; e = V.calmN ? 1 : B.back(u01((el - 0.03 * i) / 0.22)); if (e <= 0) return; z = (q[4] > 0.2 ? 0.5 : 0.82) * (0.86 + 0.26 * hs(i, 3)); B.soft(g, q[0], q[1], 36 * z, '#120604', 0.8 * a, 0.4); PR(g, f1IcSlab(i % 2), q[0], q[1] + 7, z * (q[3] < 0 ? -1 : 1), z * e, a, q[3] * 0.34); u = (t * 0.7 + hs(i, 6)) % 1; if (!V.calmN && u < 0.34 && !(V.lite && i % 2)) { var h = u / 0.34, X1 = q[0] - q[3] * 20, Y1 = q[1] - 4; B.hit(g, X1, Y1, 30 * (0.7 + 0.5 * hs(i, 7)), h, '#ffb02a', i); B.glow(g, X1, Y1, 30, '#ff7a1a', (1 - h) * a); } }); if (!V.lite) B.embers(g, x, y, 220, 130, t * 1.4, 5, '#ffb02a', 18, a); } });
Q.b.warm('icarus', [function () { f1IcSlab(0); }, function () { f1IcSlab(1); }], [function () { f1IcSlab(0); }, function () { f1IcSlab(1); }, function () { f1IcPuff(0, 1); f1IcPuff(1, 1); f1IcPuff(2, 1); }, function () { f1IcPuff(0, 0); }, function () { f1IcPuff(1, 0); }, function () { f1IcPuff(2, 0); }]);
both(function (big) { K.reg('icarus', big, { motion: big ? '땀방울 구슬을 두르고 가운데로 떨어지기' : '땀방울을 뿌리고 돌며 떨어지기',
  cast: function (c) { open(c).dim(c.Z + 0.6).castPose(IC.o).sfx('boom'); if (K.G) K.G.buzz(c, [20, 30, 20]); var q = tgt(c), hit = big ? c.Z : c.T[0]; c.ring(q.x, q.y + 0.3, 26, IC.o, { dur: 0.45, inv: true }); c.burst(c.ux, c.uy, [IC.o, IC.y, IC.w], 8, { spd: 70, up: 20, life: 0.4 }); c.fx('ic_sweat', on(q, { ux: c.o[0], uy: c.o[1], big: big, hit: hit, at: big ? c.T.slice(0, 5) : c.T.slice(1), dur: c.Z + 0.45 })); },
  beat: function (c, i, L) { var q = tgt(c), dive = big ? L : !i; if (dive) { bang(c, big, 'boom', q.x, q.y, IC.y, [IC.o, IC.y, IC.d], -PI / 2, 3); c.fx('ic_blast', { x: q.x, y: q.y, sz: big ? 42 : 31, sd: 1.3, dur: 2.5 }); c.fx('ic_scorch', { x: q.x, y: q.y, sz: big ? 42 : 31, dur: 4.4 }); [0.45, 0.67, 0.89].forEach(function (d, j) { c.at(d, function (c2) { if (!c2.calm) c2.sfx('emberPop'); }); }); if (L || !big) c.fx('f1ic_ring', { x: q.x, y: q.y, big: big, dur: 4.5 }); c.boom('quakeHit').flash(IC.y, 0.07); c.wash('#8a2c08', 0.3, 0.9); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } else { c.sfx('emberPop').shake(0.15).stop(0.02).light(q.x, q.y, 30, IC.y, 0.5, 0.2); if (K.G) K.G.buzz(c, 22); } } }); });

// ───────── 후지토라 ─────────
var NE = { v: '#aa78ff', d: '#502d98', k: '#190f2b', p: '#ecdeff', r: '#674264', r2: '#c5806b', f: '#ff8432', fy: '#ffe584' };
// 8.9.48 에 다시 그렸다 (조각 이름과 칸은 그대로): 무게에 눌려 꺼지는 보랏빛 땅, 하늘 밖에서 꼬리를 끌고 떨어지는 불타는 바위, 녹은 구덩이와 오래 남는 연기. 각성은 박힌 바위를 거꾸로 띄웠다가 다시 내리박는다
var NEF = ['#d8280c', '#ff6a14', '#ffb040'], NEV = ['#4a18b8', '#8a48f8', '#c09aff'];
// 불타는 바위 (120×120): 울퉁불퉁한 겉, 움푹 팬 자리, 달아오른 앞쪽(왼쪽 아래)과 갈라진 틈. sd 로 모양이 다르다
function neStone(sd) { return bake('ne_stone' + sd, 120, 120, function (q) { var i, k, P = [], n = 18, gr; for (i = 0; i < n; i++) { var z = i / n * PI * 2, r = 47 + 9 * (hs(i, sd + 2) - 0.5) + 4 * sin(z * 3 + sd); P.push([60 + cos(z) * r, 60 + sin(z) * r * 0.95]); }
  function shape(m) { q.beginPath(); for (i = 0; i <= n; i++) { var A = P[i % n], C = P[(i + 1) % n], mx = (A[0] + C[0]) / 2, my = (A[1] + C[1]) / 2; mx = 60 + (mx - 60) * m; my = 60 + (my - 60) * m; if (!i) q.moveTo(mx, my); else q.quadraticCurveTo(60 + (A[0] - 60) * m, 60 + (A[1] - 60) * m, mx, my); } q.closePath(); }
  shape(1.05); q.fillStyle = '#120a10'; q.fill(); shape(1); gr = q.createRadialGradient(44, 36, 4, 60, 62, 60); gr.addColorStop(0, '#b89a90'); gr.addColorStop(0.3, '#7c6168'); gr.addColorStop(0.65, '#463442'); gr.addColorStop(1, '#1c1220'); q.fillStyle = gr; q.fill(); q.save(); shape(1); q.clip();
  for (i = 0; i < 26; i++) { var x = 12 + 96 * hs(i, sd + 5), y = 12 + 96 * hs(i, sd + 6), w = 7 + 13 * hs(i, sd + 7), an = hs(i, sd + 8) * 3; q.save(); q.translate(x, y); q.rotate(an); q.fillStyle = i % 2 ? '#ffe8d018' : '#0a041024'; q.beginPath(); q.moveTo(-w, -w * 0.3); q.lineTo(w * 0.2, -w * 0.7); q.lineTo(w, 0.2 * w); q.lineTo(-w * 0.2, w * 0.7); q.fill(); q.restore(); }
  for (i = 0; i < 9; i++) { x = 24 + 72 * hs(i, sd + 11); y = 22 + 72 * hs(i, sd + 12); w = 4 + 8 * hs(i, sd + 13); q.fillStyle = '#1a101cd0'; q.beginPath(); q.ellipse(x, y, w, w * 0.78, 0.4, 0, 7); q.fill(); q.strokeStyle = '#d8b8a870'; q.lineWidth = 1.3; q.beginPath(); q.ellipse(x + 0.8, y + 1.1, w, w * 0.78, 0.4, 0.2, 2.4); q.stroke(); }
  gr = q.createRadialGradient(22, 104, 4, 30, 96, 74); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.2, '#ffb040e0'); gr.addColorStop(0.5, '#f04a14a0'); gr.addColorStop(1, '#c0200000'); q.globalCompositeOperation = 'lighter'; q.fillStyle = gr; q.fillRect(0, 0, 120, 120);
  q.lineCap = 'round'; for (i = 0; i < 9; i++) { x = 18 + 40 * hs(i, sd + 21); y = 100 - 40 * hs(i, sd + 22); z = -0.9 + (hs(i, sd + 23) - 0.5) * 2; q.beginPath(); q.moveTo(x, y); for (k = 0; k < 5; k++) { z += (hs(i * 6 + k, sd + 24) - 0.5) * 1.5; x += cos(z) * 11; y += sin(z) * 11; q.lineTo(x, y); } q.strokeStyle = '#ff4a1280'; q.lineWidth = 5; q.stroke(); q.strokeStyle = '#ff9a30'; q.lineWidth = 2.2; q.stroke(); q.strokeStyle = '#fff0b8'; q.lineWidth = 0.9; q.stroke(); } q.restore(); }); }
function neRock(g, x, y, r, rot, sd, a) { g.save(); g.translate(x, y); g.rotate(rot); if (a != null) g.globalAlpha *= a; stamp(g, neStone(sd || 0), -r * 1.15, -r * 1.15, r * 2.3, r * 2.3); g.restore(); }
// 눌린 땅: 누를 때마다 둥근 땅이 한 단씩 꺼지고 금이 간다. 하늘에서 무게의 줄기가 내리꽂힌다
X.kind('ne_press', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = p.t, a = env(el, p.dur, 0.12, 0.4), t = V.calmN ? 0 : time, i, j, k, top = V.cam ? V.cam.y : y - 260, dn = 0; if (!B) return; y += 6;
  for (i = 0; i < 2; i++) dn += B.out(u01((el - p.at[i]) / 0.14)) * 0.5; k = B.out(el / 0.3);
  g.save(); g.globalAlpha *= a; B.soft(g, x, y, 82 * k, '#0c0620', 0.72, 0.62); B.glow(g, x, y, 76 * k, NE.v, 0.3 + 0.1 * sin(t * 6), 0.6);
  for (j = 0; j < 3; j++) { var R = (58 - j * 15) * k, sk = dn * (j + 1) * 3.4; g.fillStyle = '#0a0614'; g.globalAlpha = a * 0.5 * dn; g.beginPath(); g.ellipse(x, y + sk, R, R * 0.58, 0, 0, 7); g.fill(); g.globalAlpha = a; B.ring(g, x, y + sk, R, j ? '#8a5ae8' : NE.v, 0.85 - j * 0.15, { w: 2.2 - j * 0.4, sq: 0.58 }); }
  if (dn > 0) { g.save(); g.lineCap = 'round'; for (i = 0; i < 12; i++) { var z = i / 12 * PI * 2 + 0.2, px = x + cos(z) * 20, py = y + sin(z) * 11, L2 = 9 + 8 * hs(i, 4); g.beginPath(); g.moveTo(px, py); for (j = 0; j < 4; j++) { z += (hs(i * 4 + j, 3) - 0.5) * 0.7; px += cos(z) * L2 * dn; py += sin(z) * L2 * 0.58 * dn; g.lineTo(px, py); } g.strokeStyle = '#0a0612'; g.globalAlpha = a * dn; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#b98aff'; g.globalAlpha = a * dn * 0.55; g.lineWidth = 0.8; g.stroke(); } g.restore(); }
  for (j = 0; j < 2; j++) { var b = el - p.at[j] + 0.1; if (b < 0 || b > 0.45) continue; var v = u01(b / 0.1), o = 1 - u01((b - 0.1) / 0.35), N = V.lite ? 5 : 11; g.globalAlpha = a; B.glow(g, x, y, 70, '#d8c0ff', o * 0.7 * v, 0.6); for (i = 0; i < N; i++) { var xx = x + (i / (N - 1) - 0.5) * 104, yy = y + (hs(i, j + 2) - 0.5) * 40, y0 = top + (yy - top) * v * (0.25 + 0.5 * u01(b / 0.3)); B.streak(g, xx, y0 - 20, xx, top + (yy - top) * v, 3 + 2.4 * hs(i, 7), i % 3 ? '#8a4cff' : '#b48cff', o * 0.8); } B.ring(g, x, y, 14 + 62 * B.out(u01((b - 0.1) / 0.3)), '#e0ccff', o * v, { w: 4 * o + 0.5, sq: 0.58 }); }
  var s = u01((el - p.at[1]) / (p.at[2] - p.at[1])); g.globalAlpha = a; if (el < p.at[2] + 0.1) B.soft(g, x, y, 20 + 46 * s, '#000000', 0.75 * s, 0.56); g.restore(); } });
// 바위: 화면 밖 하늘에서 불꼬리를 끌고 떨어진다 (stage 0) → 박혀 있다가 거꾸로 떠올라 다시 내리꽂힌다 (1) → 땅에 파묻힌다 (2)
X.kind('ne_rock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = p.t, fly = !p.stage, t = V.calmN ? 0 : time, R = p.big ? 42 : 46, i, q, X0, Y0, an, rot; if (!B) return; y += 2;
  function chunks(h, o) { for (i = 0; i < (V.lite ? 5 : 10); i++) { var z = i * 2.4 + 0.3, r = 34 + 30 * hs(i, 3), bx = x + cos(z) * r, by = y + 6 + sin(z) * r * 0.5 - h * (26 + 52 * hs(i, 5)) + (h > 0.9 ? 2.5 * sin(t * 4 + i) : 0), s = 4 + 6 * hs(i, 6); B.glow(g, bx, by, s * 2.2, NE.v, 0.45 * o * h); neRock(g, bx, by, s, i + el * 1.4, 1, o); } }
  if (fly) { if (p.big) chunks(B.out(u01((el - 0.55) / 0.5)) * 0.8, 1); q = u01(1 - (p.hit - el) / 0.66); if (!q) return; var e = q * q * (0.55 + 0.45 * q), fx = 178 * (V.calmN ? 0.3 : 1); X0 = x + fx * (1 - e); Y0 = y - 16 - 330 * (1 - e); an = Math.atan2(-330, fx); rot = -0.5 + q * 1.5;
    g.save(); g.translate(X0, Y0); g.rotate(an + PI / 2); for (i = 0; i < 9; i++) { var o2 = (i - 4) * R * 0.24; tongue(g, o2, R * 0.55 - Math.abs(o2) * 0.5, R * 1.05, R * (4.4 - Math.abs(i - 4) * 0.55) * (0.6 + 0.4 * q), t, i, NEF, 0.9); } g.restore();
    B.glow(g, X0, Y0, R * 2.1, '#ff5a1c', 0.75); neRock(g, X0, Y0, R, rot, 0, 1); B.glow(g, X0 - R * 0.45, Y0 + R * 0.6, R * 1.1, '#ffd070', 0.85);
    if (!V.lite) for (i = 0; i < 12; i++) { var v = (el * 3 + i / 12) % 1; B.streak(g, X0 + cos(an) * (R + 120 * v + 20) + (hs(i, 4) - 0.5) * 60, Y0 + sin(an) * (R + 120 * v + 20) + (hs(i, 5) - 0.5) * 40, X0 + cos(an) * (R + 110 * v) + (hs(i, 4) - 0.5) * 54, Y0 + sin(an) * (R + 110 * v) + (hs(i, 5) - 0.5) * 36, 1.5, '#ffc060', 1 - v); } return; }
  if (p.stage === 2 || !p.big) { var gone = u01((el - 0.1) / 0.5); if (p.stage === 2 || el > 0) { g.save(); g.globalAlpha *= 1 - gone; neRock(g, x, y - 12 + 16 * gone, R * (1 - 0.25 * gone), 1, 0, 1); g.restore(); } return; }
  q = u01(el / p.again); var d = u01((q - 0.74) / 0.26), h = B.back(u01((q - 0.16) / 0.42)) * (1 - d * d * d), yy = y - 12 - 118 * h; rot = 1 + 1.2 * h;
  chunks(u01((q - 0.1) / 0.4) * (1 - d), 1); B.soft(g, x, y + 6, 52 - 18 * h, '#000000', 0.6, 0.5); if (d > 0) { for (i = 0; i < 7; i++) tongue(g, x + (i - 3) * 13, yy + 6, 44, 90 + 120 * d, t, i, NEV, 0.85 * d); }
  B.glow(g, x, yy, R * 2, NE.v, 0.35 + 0.4 * h); for (i = 0; i < 3; i++) { var v2 = (t * 0.9 + i / 3) % 1; if (h > 0.3 && !d) B.ring(g, x, y + 6 - (y - yy) * v2, 30 + 12 * sin(PI * v2), '#c8a0ff', sin(PI * v2) * 0.8, { w: 2.4, sq: 0.34 }); } neRock(g, x, yy, R, rot, 0, 1); B.glow(g, x - 14, yy + 20, 34, h > 0.3 ? '#b080ff' : '#ff9a40', 0.6); } });
// 떨어진 자리: 녹은 돌이 고인 구덩이와 둘레로 밀려난 흙. 천천히 식는다
function neHole() { return bake('ne_hole', 180, 116, function (q) { var i, k, z, gr; q.translate(90, 60); q.scale(1, 0.6); gr = q.createRadialGradient(0, 0, 20, 0, 0, 88); gr.addColorStop(0, '#0a0506'); gr.addColorStop(0.55, '#140a0aee'); gr.addColorStop(0.8, '#1a0e0c90'); gr.addColorStop(1, '#1a0e0c00'); q.fillStyle = gr; q.fillRect(-90, -96, 180, 192);
  for (i = 0; i < 22; i++) { z = i / 22 * PI * 2 + hs(i, 2) * 0.2; var r = 52 + 7 * hs(i, 3), s = 9 + 7 * hs(i, 4); q.save(); q.translate(cos(z) * r, sin(z) * r); q.rotate(z); q.fillStyle = '#1e1412'; q.beginPath(); q.moveTo(-s * 0.7, -s * 0.9); q.lineTo(s * 0.9, -s * 0.6); q.lineTo(s * 1.1, s * 0.5); q.lineTo(-s * 0.6, s * 0.9); q.fill(); q.fillStyle = sin(z) < 0 ? '#5c453c' : '#8a6c5a'; q.beginPath(); q.moveTo(-s * 0.3, -s * 0.7); q.lineTo(s * 0.8, -s * 0.5); q.lineTo(s * 0.9, s * 0.3); q.lineTo(-s * 0.2, s * 0.6); q.fill(); q.fillStyle = '#b8967c'; q.beginPath(); q.moveTo(s * 0.3, -s * 0.5); q.lineTo(s * 0.8, -s * 0.4); q.lineTo(s * 0.85, s * 0.2); q.lineTo(s * 0.4, s * 0.1); q.fill(); q.restore(); }
  gr = q.createRadialGradient(0, 4, 4, 0, 4, 46); gr.addColorStop(0, '#281210'); gr.addColorStop(1, '#0c0506'); q.fillStyle = gr; q.beginPath(); q.arc(0, 2, 46, 0, 7); q.fill(); }); }
function neLava() { return bake('ne_lava', 180, 116, function (q) { var i, k, z, x, y; q.translate(90, 60); q.scale(1, 0.6); q.globalCompositeOperation = 'lighter'; q.lineCap = 'round'; q.lineJoin = 'round'; var gr = q.createRadialGradient(0, 2, 2, 0, 2, 44); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.3, '#ffae3c'); gr.addColorStop(0.7, '#f0501490'); gr.addColorStop(1, '#a0180000'); q.fillStyle = gr; q.beginPath(); q.arc(0, 2, 44, 0, 7); q.fill();
  for (i = 0; i < 13; i++) { z = i / 13 * PI * 2 + hs(i, 6) * 0.3; x = cos(z) * 26; y = sin(z) * 26; q.beginPath(); q.moveTo(x, y); for (k = 0; k < 5; k++) { z += (hs(i * 5 + k, 7) - 0.5) * 0.9; var l = 8 + 7 * hs(i, 8); x += cos(z) * l; y += sin(z) * l; q.lineTo(x, y); } q.strokeStyle = '#ff3a1060'; q.lineWidth = 7; q.stroke(); q.strokeStyle = '#ff8a28'; q.lineWidth = 2.4; q.stroke(); q.strokeStyle = '#ffe8a0'; q.lineWidth = 0.9; q.stroke(); } }); }
X.kind('ne_hole', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / (p.dur - 0.9)), k, s = p.fin ? 1.2 : 1, t = V.calmN ? 0 : time, i; if (!B) return; k = B.out(el / 0.16) * s; y += 6;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y, 96 * k, '#080405', 0.6, 0.6); stamp(g, neHole(), x - 90 * k, y - 60 * k, 180 * k, 116 * k); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * (hot * (0.85 + 0.15 * sin(t * 5))); stamp(g, neLava(), x - 90 * k, y - 60 * k, 180 * k, 116 * k); g.restore(); B.glow(g, x, y, 84 * k, '#ff5a1c', 0.5 * hot, 0.6);
  for (i = 0; i < (V.lite ? 3 : 6); i++) tongue(g, x + (i - 2.5) * 13 * s, y + 4 + 6 * sin(i * 2), 17, (14 + 20 * hs(i, 3)) * u01(el * 5) * hot, t, i, NEF, 0.9); if (!V.lite) B.embers(g, x, y + 4, 96 * s, 90, t, 7, '#ffa040', 14, hot); g.restore(); } });
// 부딪힌 순간: 불길이 위로 터지고 돌덩이가 포물선으로 튀어 오른다. 흙먼지가 고리로 밀려나고 검은 연기가 오래 오른다. 마지막(fin)에는 무게의 보랏빛 기둥이 더해진다
X.kind('ne_crush', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.fin ? 1.25 : 1, i, z, t = V.calmN ? 0 : time, q, tall = u01(el / 0.1) * (1 - u01((el - 0.16) / 0.66)), N = V.lite ? 7 : 12, viol = p.fin && p.again2; if (!B) return;
  if (el < 0.15) B.glow(g, x, y - 10, 104 * S2, '#ffffff', (1 - el / 0.15) * 0.7); B.glow(g, x, y - 20, 104 * S2, '#ff5a1c', 0.75 * (1 - u01(el / 0.8)), 1.2);
  for (i = 0; i < N; i++) { z = (i + 0.5) / N - 0.5; tongue(g, x + z * 110 * S2, y + 2 + 17 * cos(z * 3.1) - (i % 2) * 9, 34 * S2, (150 * (1 - Math.abs(z) * 1.5) + 40 * hs(i, 3)) * S2 * tall, t, i, viol && i % 2 ? NEV : NEF, 0.52); }
  if (viol && el < 0.7) { B.pillar(g, x, y + 12, 34 * (1 - u01(el / 0.7) * 0.6), 330, NE.v, (1 - u01(el / 0.7)) * 0.9); }
  q = u01(el / 0.8); B.ring(g, x, y + 6, (16 + 108 * B.out(q)) * S2, '#ffe0a0', (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.6, sq: 0.5 }); if (p.fin) B.ring(g, x, y + 6, (10 + 76 * B.out(q)) * S2, NE.v, 1 - q, { w: 4, sq: 0.5 });
  for (i = 0; i < (V.lite ? 7 : 14); i++) { z = i / 14 * PI * 2; q = u01(el / 1); var r = (34 + 64 * B.out(q)) * S2; B.soft(g, x + cos(z) * r, y + 8 + sin(z) * r * 0.46 - 8 * q, 15 + 12 * q, i % 2 ? '#8a7260' : '#c0a68c', 0.62 * (1 - q)); }
  for (i = 0; i < (V.lite ? 7 : 15); i++) { z = i * 2.4; q = el / 1.05; if (q > 1) break; r = 26 * u01(q * 8) + (34 + 70 * hs(i, 4)) * S2 * q; var h = (70 + 90 * hs(i, 5)) * S2 * 4 * q * (1 - q), s = 4 + 7 * hs(i, 6); B.streak(g, x + cos(z) * r * 0.86, y + sin(z) * r * 0.42 - h * 0.9 + 4, x + cos(z) * r, y + sin(z) * r * 0.5 - h, 2.4, '#ff9a3a', 0.8 * (1 - q)); neRock(g, x + cos(z) * r, y + sin(z) * r * 0.5 - h, s, i + el * 9, 1, 1 - u01((q - 0.85) / 0.15)); }
  for (i = 0; i < (V.lite ? 5 : 11); i++) { q = u01((el - 0.25 - 0.6 * hs(i, 7)) / (p.dur - 1)); if (q <= 0 || q >= 1) continue; B.soft(g, x + (hs(i, 8) - 0.5) * 50 + 14 * q * sin(i), y - 10 - 150 * B.out(q) * (0.5 + 0.5 * hs(i, 9)), 14 + 26 * q, i % 3 ? '#2c2224' : '#54464a', 0.5 * sin(PI * Math.pow(q, 0.55))); } } });
// 마지막 타 뒤: 별에서 떨어진 바위들이 땅에 박혀 식어 가고, 뜯긴 땅덩이가 무게를 잃고 떠 있다. 각성은 아주 큰 운석이 등 뒤에 박히고 별똥이 계속 쏟아진다
function f1NeRock(n) { return bake('f1ne_rock' + n, 84, 88, function (q) { var i, a, r, P = [], k = '#180a10'; for (i = 0; i < 12; i++) { a = i / 12 * 2 * PI; r = 34 + 6 * hs(i, n + 2); P.push(42 + cos(a) * r, 42 + sin(a) * r); } q.save(); q.translate(42, 42); q.scale(1.07, 1.07); q.translate(-42, -42); col(q, k, P); q.restore(); q.save(); q.beginPath(); for (i = 0; i < 24; i += 2) q.lineTo(P[i], P[i + 1]); q.closePath(); q.clip(); q.fillStyle = grad(q, 10, 0, 74, 84, [0, '#b8848c', 0.4, '#6e4650', 1, '#2c1820']); q.fillRect(0, 0, 84, 88); for (i = 0; i < 7; i++) { a = 14 + 54 * hs(i, n); r = 12 + 56 * hs(i, n + 4); z = 5 + 7 * hs(i, 6); ball(q, '#341c26', a, r, z); ball(q, '#8e6068', a + 1.6, r + 2, z * 0.72); } q.lineCap = 'round'; [['#ff5a1a', 5], ['#ffd06a', 2]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; [[8, 50, 26, 58, 34, 74, 50, 86], [26, 58, 46, 54, 60, 66, 78, 62], [46, 54, 52, 36]].forEach(function (l) { q.beginPath(); for (var j = 0; j < l.length; j += 2) q.lineTo(l[j], l[j + 1]); q.stroke(); }); }); q.restore(); var z; }); }
function f1NeIsle(n) { return bake('f1ne_isle' + n, 64, 50, function (q) { var k = '#1c1008', i; col(q, k, [1, 13, 63, 12, 52, 26, 44, 32, 36, 49, 27, 36, 14, 30]); col(q, '#8a5a38', [5, 14, 59, 14, 50, 25, 42, 30, 36, 44, 29, 34, 15, 28]); col(q, '#5a3620', [34, 18, 59, 14, 50, 25, 42, 30, 36, 44]); ball(q, k, 32, 12, 31, 9); ball(q, '#4a9a48', 32, 11, 29, 7); ball(q, '#8ad06a', 30, 9, 24, 4); for (i = 0; i < 5; i++) col(q, '#3a7a38', [8 + i * 11, 12, 11 + i * 11, 2 + 4 * hs(i, n), 14 + i * 11, 12]); }); }
X.kind('f1ne_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y - 20, 130, '#14061c', 0.4 * a, 0.7); var R = big ? [[0, -44, 1.04, 0], [-76, -24, 0.58, 1], [78, -20, 0.62, 2], [-92, 40, 0.42, 2], [94, 42, 0.44, 1]] : [[-50, -38, 0.72, 0], [42, -42, 0.62, 1], [94, -8, 0.56, 2], [-94, 22, 0.48, 2], [70, 50, 0.4, 0]];
  for (i = 0; i < (big ? 6 : 4); i++) { u = i / (big ? 6 : 4) * 2 * PI + 0.7 + t * 0.12; e = V.calmN ? 1 : out(u01((el - 0.3) / 0.8)); z = 0.44 + 0.24 * hs(i, 3); j = y - (58 + 52 * hs(i, 5)) * e + 4 * sin(t * 1.6 + i); B.soft(g, x + cos(u) * 92, y + sin(u) * 30, 17 * z, '#0a040e', 0.4 * a, 0.4); PR(g, f1NeIsle(i % 2), x + cos(u) * 92, j + 20, z, z, a * u01(el * 3), 0.16 * sin(t * 0.9 + i)); B.glow(g, x + cos(u) * 92, j + 14, 22 * z, NE.v, 0.5 * a); }
  if (big) for (i = 0; i < (V.lite ? 4 : 9); i++) { u = (t * 0.75 + hs(i, 2)) % 1; e = x - 40 + 210 * (hs(i, 4) - 0.3) - 90 * u; j = y - 190 + 150 * u; B.streak(g, e, j, e + 24, j - 40, 4.6, '#ff9a4a', a * sin(PI * u)); B.glow(g, e, j, 12, '#ffe0a0', a * sin(PI * u)); }
  R.forEach(function (r, n) { u = V.calmN ? 1 : u01((el - n * 0.1) / 0.16); if (u <= 0) return; var h = (1 - u) * 150, hot = 1 - u01((el - 1.2) / 3) * 0.6; z = r[2]; B.soft(g, x + r[0], y + r[1], 46 * z, '#0c0406', 0.8 * a, 0.4); B.glow(g, x + r[0], y + r[1] - 30 * z - h, 62 * z, '#ff6a1a', 0.65 * hot * a); if (h) B.streak(g, x + r[0] + h * 0.5, y + r[1] - 40 * z - h, x + r[0] + h * 0.5 + 40, y + r[1] - 100 - h, 16 * z, '#ffb04a', a); PR(g, f1NeRock(r[3]), x + r[0] + h * 0.5, y + r[1] + 12 * z - h, z, z, a); g.globalAlpha = a * u; for (i = 0; i < 7; i++) { j = x + r[0] + (i - 3) * 13 * z; col(g, '#1c0e0a', [j - 9 * z, y + r[1] + 10 * z, j + (i - 3) * 3 * z, y + r[1] - (9 + 7 * hs(i, n)) * z, j + 9 * z, y + r[1] + 10 * z]); col(g, '#7a4c34', [j - 6 * z, y + r[1] + 9 * z, j + (i - 3) * 3 * z, y + r[1] - (5 + 7 * hs(i, n)) * z, j + 6 * z, y + r[1] + 9 * z]); } g.globalAlpha = 1; for (i = 0; i < (V.lite ? 1 : 3); i++) { u = (t * 0.5 + i / 3 + n * 0.2) % 1; B.soft(g, x + r[0] + 8 * sin(u * 6 + n), y + r[1] - 60 * z - 50 * u, (7 + 12 * u) * z + 2, '#3a2c34', 0.5 * a * (1 - u), 1); } }); } });
Q.b.warm('nelson', [function () { f1NeRock(0); }, function () { f1NeRock(1); }, function () { f1NeRock(2); }, function () { f1NeIsle(0); }, function () { f1NeIsle(1); }]);
both(function (big) { K.reg('nelson', big, { motion: big ? '무게를 뒤집어 운석을 두 번 내리박기' : '무게로 누르고 운석 떨어뜨리기',
  cast: function (c) {
    open(c).dim(c.Z + 0.4).castPose(NE.v).sfx('dark'); if (K.G) K.G.buzz(c, 16);
    c.press = c.fx('ne_press', { x: c.cx, y: c.cy, at: c.T, big: big, dur: c.Z + 0.52 });
    c.rock = c.fx('ne_rock', { x: c.cx, y: c.cy, hit: c.T[2], again: c.Z - c.T[2], big: big, dur: c.Z + 0.4 });
    c.at(c.T[2] - 0.62, function () { if (!c.neCut) c.sfx('fallWhistle'); });
  },
  cancel: function (c) { c.neCut = true; if (c.press) c.press.t = c.press.dur; if (c.rock) c.rock.t = c.rock.dur; if (c.crush) c.crush.t = c.crush.dur; },
  beat: function (c, i, L) {
    var x = c.cx, y = c.cy, p = c.rock;
    if (i < 2) { c.boom('quakeHit').shake(0.18); if (K.G) K.G.buzz(c, [30, 30, 40]); c.ring(x, y + 0.2, 44, NE.v, { dur: 0.35, w: 3, inv: 1 }); return; }
    if (p) { p.stage = L ? 2 : 1; p.t = 0; p.dur = L ? 0.65 : p.again + 0.4; }
    bang(c, L, 'meteorHit', x, y, NE.f, [NE.r2, NE.r, NE.f], -PI / 2, 3); if (K.G) K.G.buzz(c, L ? [90, 40, 160] : [60, 40, 100]);
    if (c.hole) c.hole.dur = c.hole.t; c.hole = c.fx('ne_hole', { x: x, y: y, fin: L && big, dur: L ? 4.6 : 3.2 });
    if (L) c.fx('f1ne_world', { x: x, y: y, big: big, dur: 4.6 });
    c.crush = c.fx('ne_crush', { x: x, y: y, fin: L, again2: big, dur: 2.6 }); c.wash(big && L ? '#3a1478' : '#8a2408', 0.36, 1.1); if (!c.calm) c.at(0.25, function (c2) { c2.shake(0.22); });
    if (L) c.sfx('press');
  } }); });

// ───────── 곤 ─────────
var WU = { g: '#ffd24a', d: '#a4660e', w: '#fffbe0', wood: '#8a5a2c', wood2: '#4a2e14', line: '#f4f7ff', red: '#ff4a3a', green: '#4fae4a' };
// 활처럼 휜 낚싯대와 팽팽한 줄. 찌가 포물선으로 날아가 걸리고, 번쩍 당기면 적이 날아온다
X.kind('wu_rod', { L: 1, draw: function (g, p, f, time, V) {
  var el = f * p.dur, q = F(V, p), x0 = p.ux * 16 + 8, y0 = p.uy * 16 + 2, s = p.s, fly = u01(el / p.hook), pull = u01((el - p.hook) / 0.28), a = env(el, p.dur, 0.05, 0.2), i, R = [], bend = el < p.hook ? -0.5 + 1.1 * fly : 1.5 * (1 - 0.7 * pull); for (i = 0; i <= 8; i++) { var t = i / 8, an = (el < p.hook ? -2.3 + 1.5 * out(fly * 1.4) : -0.75 - 1.35 * pull) + bend * t * t * 0.9; R.push([x0 + s * (5 + cos(an) * 46 * t), y0 - 8 + sin(an) * 46 * t]); }
  g.globalAlpha = a; g.fillStyle = WU.wood2; band(g, R, function (v) { return 3.2 * (1 - 0.7 * v); }); g.fillStyle = WU.wood; band(g, R, function (v) { return 2 * (1 - 0.7 * v); }); g.fillStyle = WU.red; ball(g, WU.red, R[2][0], R[2][1], 2.6);
  var T = R[8], tx = q[0], ty = q[1] - 12, bx = el < p.hook ? T[0] + (tx - T[0]) * fly : tx, by = el < p.hook ? T[1] + (ty - T[1]) * fly - 44 * sin(PI * fly) : ty, L = []; for (i = 0; i <= 12; i++) { var v = i / 12, sag = el < p.hook ? -20 * sin(PI * v) * fly : 3 * sin(PI * v) * sin(el * 60) * (1 - pull); L.push([T[0] + (bx - T[0]) * v, T[1] + (by - T[1]) * v + sag]); } g.fillStyle = WU.line; band(g, L, function () { return 0.7; });
  if (p.big && el > p.hook) { g.globalAlpha = a; g.fillStyle = WU.line; [0, 1, 2].forEach(function (k) { ring(g, tx, ty + 6 + k * 4, 26 - 13 * pull, 9 - 4 * pull, 1.2); }); } g.globalAlpha = a; ball(g, WU.w, bx, by, 3.4); ball(g, WU.red, bx, by - 1.2, 3, 2.2); if (K.G) { K.G.glow(g, bx, by, 7, WU.w, 0.6 * a); if (el > p.hook && el < p.hook + 0.25) K.G.hit(g, bx, by, 18, (el - p.hook) / 0.25, WU.w, 2); } g.globalAlpha = 1;
} });
// ── 8.9.30 곤의 잔손질 (붓은 sk2_gfx.js 의 K.G): 끌려온 자국과 흙먼지, 빛으로 모이는 주먹, 가위 · 보 · 바위의 글씨, 바위가 맞은 자리의 빛기둥과 오래 남는 구덩이 ──
// 흙먼지 한 무더기: 부풀어 오르며 천천히 떠올랐다가 옅어진다 (q 0~1 = 나이)
function wuDust(g, x, y, q, seed, a, big) {
  if (!(a > 0.01)) return; var n = big ? 8 : 4, k = 1 - Math.pow(1 - q, 3), i;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * PI * 2, d = (big ? 30 : 12) * k * (0.45 + 0.55 * hs(i, seed + 1)), r = (big ? 11 : 6) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q - r * 0.3;
    ball(g, '#a8946e', cx, cy + r * 0.22, r * 1.06, r * 0.9); ball(g, '#d2c09a', cx, cy, r, r * 0.84); ball(g, '#efe4c6', cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48); }
  g.restore();
}
// 낚여 끌려온 길: 땅에 남는 두 줄과 줄줄이 이는 흙먼지
X.kind('wu_drag', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, k = u01(el / 0.26), a = 1 - u01((el - p.dur + 0.9) / 0.9), i, n = V.lite ? 4 : 7, dx = (p.tx - p.x) * 16, dy = (p.ty - p.y) * 16, v, q;
  y += 6; g.save(); g.strokeStyle = '#2a2014'; g.lineWidth = 1.5; g.lineCap = 'round'; g.globalAlpha *= a * 0.55;
  for (i = -1; i <= 1; i += 2) { g.beginPath(); g.moveTo(x, y + i * 2.5); g.lineTo(x + dx * k, y + dy * k + i * 2.5); g.stroke(); }
  g.restore();
  for (i = 0; i < n; i++) { v = i / (n - 1); if (v > k) continue; q = u01((el - v * 0.26) / (p.dur - 0.3)); wuDust(g, x + dx * v, y + dy * v, q, 7 + i, 0.8 * a * (1 - Math.pow(q, 2.2)), false); }
} });
// 주먹에 모이는 기운: 발밑이 어두워지며 금이 가고, 빛가루가 오르고, 빛줄이 주먹으로 빨려 든다. 각성은 금빛 기둥이 선다
X.kind('wu_charge', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return;
  var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.08), k = G.io(f), x = q[0] + p.s * 9, y = q[1] - 9, t = G.t(V, time), R = (p.big ? 13 : 8) * k + 3, i, v, z, r;
  g.save(); g.globalAlpha *= a;
  G.soft(g, q[0], q[1] + 8, 30 + (p.big ? 26 : 10) * k, '#0c0a04', 0.5 * k, 0.5);
  G.crack(g, q[0], q[1] + 5, 10 + (p.big ? 26 : 14) * k, 3, 0.8 * k, p.big ? WU.g : null);
  if (p.big) G.pillar(g, q[0], q[1] + 9, 11 + 8 * k, 46 + 64 * k, WU.g, (0.3 + 0.3 * k) * (0.85 + 0.15 * sin(t * 18)));
  G.embers(g, q[0], q[1] + 8, 40, 46 + 34 * k, t * 1.6, 5, WU.g, V.lite ? 5 : p.big ? 12 : 7, k);
  for (i = 0; i < (V.lite ? 5 : 11); i++) { v = (t * 1.7 + hs(i, 7)) % 1; z = i * 2.4; r = R + 46 * (1 - v); G.streak(g, x + cos(z) * (r + 9), y + sin(z) * (r + 9), x + cos(z) * r, y + sin(z) * r, 1, i % 3 ? WU.g : WU.w, 0.9 * sin(PI * v)); }
  if (!V.lite) for (i = 0; i < 6; i++) { z = hs(i, 2) * PI * 2; r = 12 + 22 * hs(i, 3); at(g, q[0] + cos(z) * r, q[1] + 10 + sin(z) * r * 0.4 - k * (10 + 22 * hs(i, 5)) + sin(t * 3 + i) * 1.2, i + t * (i % 2 ? 1.2 : -1), 1, function () { g.globalAlpha = a * 0.9 * k; col(g, '#2a2420', [-2.3, 1.6, 0.2, -2.3, 2.4, 1.3]); col(g, '#8a7c6c', [-1.6, 1, 0.2, -1.7, 0.9, 0.8]); }); }
  g.globalAlpha = a;
  v = (t * 1.5) % 1; G.ring(g, q[0], q[1] + 8, 44 * (1 - v) + 6, WU.g, 0.55 * k * v, { w: 1.3 });
  G.orb(g, x, y, R, WU.g, 1); G.flare(g, x, y, R * 1.9, WU.w, 0.5 + 0.4 * k, t * 3);
  g.restore();
} });
// 가위(엇갈린 두 손가락 자국) · 보(펼친 손바닥이 미는 바람) · 바위(금빛 바위 주먹)
X.kind('wu_hand', { L: 1, draw: function (g, p, f, time, V) {
  var G = K.G, q = F(V, p), a = 1 - u01((f - 0.4) * 1.7), u = out(f * 4), i, x = q[0], y = q[1] - 8; if (!G) return;
  if (p.m === 0) { G.slash(g, x - p.s * 6, y, p.s > 0 ? -0.42 : PI + 0.42, 27, f, WU.g, { arc: 1.5, w: 0.26, dir: p.s }); G.slash(g, x - p.s * 6, y, p.s > 0 ? 0.42 : PI - 0.42, 27, f, WU.w, { arc: 1.5, w: 0.2, dir: -p.s }); G.hit(g, x, y, 15, f, WU.g, 3); return; }
  if (p.m === 1) {
    g.save(); g.translate(x + p.s * 5, y); g.rotate(PI / 2); G.ring(g, 0, 0, 9 + 24 * u, WU.w, a, { w: 2.4 * (1 - f) + 0.6, sq: 0.5 }); G.ring(g, 0, -p.s * 9 * u, 6 + 15 * u, WU.g, a * 0.7, { w: 1.4, sq: 0.5 }); g.restore();
    G.lines(g, x, y, 12 + 18 * u, 24 + 36 * u, 10, 4, WU.w, 0.55 * a, 0.8); G.glow(g, x, y, 22, WU.g, 0.7 * a);
    g.globalAlpha = a; at(g, x - p.s * (12 - 12 * u), y, 0, [p.s, 1], function () { [[WU.d, 1.12], [WU.g, 1], [WU.w, 0.7]].forEach(function (C) { g.fillStyle = C[0]; var k = C[1] * (0.7 + 0.3 * u); for (i = 0; i < 4; i++) { g.save(); g.rotate((i - 1.5) * 0.24); g.beginPath(); g.ellipse(13 * k, 0, (i === 1 || i === 2 ? 12 : 10.5) * k, 3.1 * k, 0, 0, 6.2832); g.fill(); g.restore(); } g.save(); g.rotate(1.25); g.beginPath(); g.ellipse(7 * k, 2 * k, 8 * k, 3.2 * k, 0, 0, 6.2832); g.fill(); g.restore(); g.beginPath(); g.ellipse(-1 * k, 0, 9 * k, 10.5 * k, 0, 0, 6.2832); g.fill(); }); });
    g.globalAlpha = 1; return;
  }
  var R = p.sz * 0.82 * u, hop = 14 * f * p.s;
  G.glow(g, x + hop, y, R * 2.3, WU.g, 0.75 * a); G.lines(g, x + hop, y, R * 1.05, R * (1.6 + 0.6 * u), 14, 6, WU.g, 0.45 * a, 0.9);
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null;      // 구워 둔 금빛 주먹 (진심 펀치와 같은 그림판). 아직 안 읽혔으면 아래의 손 그림으로 대신한다
  g.globalAlpha = a; at(g, x, y, 0, [p.s, 1], function () { var P = [], n = 9; hop = 14 * f; if (im) { var iw = R * 2.7, ih = iw * 117 / 157; g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, hop - iw * 0.56, -ih / 2, iw, ih); return; } for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.2, r = 0.86 + 0.2 * hs(i, 4); P.push([hop + cos(z) * R * r, sin(z) * R * r * 0.92]); } g.fillStyle = WU.wood2; poly(g, [].concat.apply([], P.map(function (q) { return [hop + (q[0] - hop) * 1.12, q[1] * 1.12]; }))); for (i = 0; i < n; i++) { var A = P[i], B = P[(i + 1) % n]; g.fillStyle = ['#c98a1c', '#ffd24a', '#f0b030', '#fff0a8'][i % 4]; poly(g, [hop - R * 0.12, -R * 0.12, A[0], A[1], B[0], B[1]]); } col(g, WU.w, [hop - R * 0.34, -R * 0.36, hop + R * 0.12, -R * 0.44, hop + R * 0.2, -R * 0.06, hop - R * 0.18, R * 0.06]); g.strokeStyle = WU.d; g.lineWidth = 1.6; g.beginPath(); g.moveTo(hop + R * 0.2, -R * 0.06); g.lineTo(hop + R * 0.5, R * 0.3); g.moveTo(hop - R * 0.18, R * 0.06); g.lineTo(hop - R * 0.3, R * 0.56); g.stroke(); });
  g.globalAlpha = 1; if (f < 0.4) G.flare(g, x + hop * p.s, y, R * 1.6, WU.w, 1 - f / 0.4, 0.4);
} });
// 바위가 맞은 순간: 섬광과 퍼지는 고리, 불티와 돌 조각. 각성은 화면 위 끝을 넘는 금빛 기둥이 선다
X.kind('wu_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var big = p.big, el = f * p.dur, h = u01(el / 0.55), fade;
  if (big) { fade = 1 - u01((el - 0.2) / (p.dur - 0.2)); G.pillar(g, x, y + 2, 62 * (0.5 + 0.5 * G.out(el * 5)) * (0.45 + 0.55 * fade), y - V.cam.y + 40, '#ff9a2a', fade * 0.55); G.pillar(g, x, y + 2, 40 * (0.5 + 0.5 * G.out(el * 5)) * (0.5 + 0.5 * fade), y - V.cam.y + 40, WU.g, fade * (0.9 + 0.1 * sin(G.t(V, time) * 30))); G.embers(g, x, y, 44, y - V.cam.y, G.t(V, time) * 2.4, 9, WU.w, V.lite ? 6 : 14, fade); }
  if (h < 1) { G.hit(g, x, y - 8, big ? 46 : 34, h, WU.g, 3); G.ring(g, x, y + 2, 14 + (big ? 92 : 60) * G.out(h), WU.w, (1 - h) * (1 - h), { w: 3.4 * (1 - h) + 0.6 });
    if (!V.lite) { G.sparks(g, x, y - 6, h, 5, WU.g, { n: 14, r: big ? 58 : 40, up: 0.6, len: 9 }); G.debris(g, x, y + 2, h, 8, '#8a7456', { n: 10, r: big ? 52 : 36, h: big ? 36 : 24, s: 3 }); } }
} });
// 맞은 자리: 그을린 구덩이와 빛이 새는 금, 떠오르는 빛가루, 천천히 걷히는 흙먼지
X.kind('wu_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 1.3), big = p.big, q = u01(el / (p.dur - 0.2)), i;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, big ? 46 : 32, '#0c0a04', 0.62, 0.55); G.crack(g, x, y - 4, (big ? 42 : 28) * G.out(el * 6), 9, 0.9, hot > 0 ? WU.g : null);
  if (hot > 0) { G.pool(g, x, y - 4, big ? 40 : 28, WU.g, 0.7 * hot); G.embers(g, x, y, big ? 50 : 34, 40, G.t(V, time) * 1.4, 4, WU.g, V.lite ? 4 : big ? 10 : 6, hot); }
  g.restore();
  wuDust(g, x + p.s * 4, y - 2, q, 61, 0.9 * (1 - Math.pow(q, 2.4)), true);
  if (big && !V.lite) for (i = 0; i < 3; i++) wuDust(g, x + p.s * (22 + i * 20), y - 2 + (i % 2 ? 5 : -5), u01(q * 1.1 - i * 0.05), 31 + i, 0.75 * (1 - Math.pow(q, 2.2)), false);
} });
both(function (big) { K.reg('wusong', big, { motion: big ? '줄에 감아 둘을 낚고 바위 주먹' : '낚싯대로 낚아채고 가위 보 바위',
  cast: function (c) { open(c).dim(c.Z - 0.45).castPose(WU.g).pose('back', c.T[0], 4).sfx('swoosh'); var q = tgt(c), s = q.x < c.o[0] - 0.1 ? -1 : 1, T = c.T, Z = c.Z; c.q = q; c.wu = [];
    c.wu.push(c.fx('wu_rod', on(q, { ux: c.o[0], uy: c.o[1], s: s, hook: T[0], big: big, dur: T[0] + 0.55 })));
    c.wu.push(c.fx('me_glyph', { x: c.ux + s * 1.5, y: c.uy, txt: ['가위', '보', '바위'], T: big ? [T[0] + 0.32, T[0] + 0.68, Z] : [T[1], T[2], Z], cols: [WU.g, '#9fe08a', '#ff9a2a'], sz: 11, gap: 25, last: 1.35, up: 46, dur: Z + 1.3 }));
    c.ring(q.x, q.y + 0.3, 26, WU.w, { dur: T[0], w: 1, inv: 1 }); K.G.buzz(c, 20);
    c.at(T[0] + 0.3, function () { if (c.wuCut) return; c.sfx('charge'); c.wu.push(c.fx('wu_charge', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, big: big, dur: Z - T[0] - 0.28 }))); if (big) K.G.buzz(c, [12, 80, 12, 80, 12, 80, 12]); }); },
  cancel: function (c) { c.wuCut = true; (c.wu || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) { var G = K.G, q = tgt(c), s = q.x < c.ux - 0.1 ? -1 : 1, cols = [WU.g, WU.w, WU.green];
    if (!i) { c.fx('wu_drag', { x: q.x, y: q.y, tx: c.ux + s, ty: c.uy, dur: 1.7 }); c.boom('hook').shake(0.2).stop(0.04).light(q.x, q.y, 30, WU.w, 0.6, 0.25).burst(q.x, q.y - 0.4, [WU.w, '#9fd8ff'], 8, { spd: 60, up: 50, life: 0.5 }); G.buzz(c, 24); return; }
    if (!L) { c.fx('wu_hand', on(q, { m: i - 1, s: s, dur: 0.4 })); c.boom(i === 1 ? 'slash' : 'punch').shake(0.17).stop(0.03).light(q.x, q.y, 30, WU.g, 0.6, 0.25); chips(c, cols, 4); G.buzz(c, 24); if (!c.calm) c.lunge(s, 0); return; }
    if (!c.calm) c.lunge(s, 0);
    c.fx('wu_burst', { x: q.x, y: q.y, big: big, dur: big ? 1.1 : 0.55 }); if (big) c.wu.push(c.fx('p3_trace', { x: q.x, y: q.y, key: 'p3_burst', zx: 1.22, z: 1.22, em: '#ffd05a', rc: '#ffe08a', dc: '#a8824a', sr: 100, dur: 4 }), c.fx('w3_prop', { x: q.x, y: q.y, key: 'p3_stonefist', way: 'rise', z: 0.92, dy: 13, gy: 70, gl: '#ffae2a', gr: 140, hot: 0.1, em: '#ffe08a', d: 0.12, dur: 3.8 })); else c.wu.push(c.fx('p3_trace', { x: q.x, y: q.y, key: 'p3_burst', em: '#ffd05a', rc: '#ffe08a', dc: '#a8824a', dur: 3.5 }), c.fx('w3_prop', { x: q.x, y: q.y, key: 'p3_heave', way: 'rise', z: 0.96, dy: 11, gy: 40, gl: '#ffae2a', gr: 118, hot: 0.12, dur: 3.3 }), c.fx('w3_prop', { x: q.x - s * 3.1, y: q.y + 0.5, key: 'p3_rod', way: 'fall', flip: s < 0, z: 0.72, dy: 2, d: 0.45, sway: 0.03, dur: 2.9 })); c.fx('wu_hand', on(q, { m: 2, s: s, sz: big ? 48 : 34, dur: 0.6 }));
    bang(c, big, 'punch', q.x, q.y, WU.w, cols, s > 0 ? 0 : PI, 1.6); c.boom('quakeHit').flash(WU.w, 0.1).wash(WU.g, 0.08, 0.6); G.buzz(c, [80, 40, 150]);
    [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c.wuCut) c2.shake((big ? 0.26 : 0.18) - 0.05 * j); }); }); } }); });

// ───────── 시노부 ─────────
var HU = { v: '#bc84ff', d: '#261644', w: '#fffadf', p: '#ffb8ed', g: '#7effdc', wing: [] };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 맥이 비치는 유리빛 날개, 송이송이 늘어진 등꽃 그늘, 끝에는 화면을 덮는 큰 나비가 비늘 가루를 뿌리고 꽃밭이 오래 남는다
// 한쪽 날개 (60×76, 몸통이 왼쪽 (2,38)). 접을 때도 더듬이와 몸통은 그대로 남는다.
function huWing(k) {
  var C = [['#3a1478', '#8a4af0', '#d8a8ff', '#7cf0ff'], ['#0c3a6a', '#1c9ad8', '#9af4ff', '#d8ffe8'], ['#7a1450', '#f04a9a', '#ffc0e0', '#ffe8a0'], ['#34106a', '#9a4af4', '#ffb0f0', '#8af4e8']][k];
  return bake('hu_wing' + k, 60, 76, function (q) { var i, j; function top(m) { q.beginPath(); q.moveTo(1, 38 - m * 0.3); q.bezierCurveTo(6, 16 + m, 26, 1 + m, 48 - m, 2 + m); q.bezierCurveTo(60 - m, 4 + m, 59 - m, 16, 52 - m, 27); q.bezierCurveTo(44, 37 - m, 20, 41 - m, 1, 39); } function bot(m) { q.beginPath(); q.moveTo(1, 39); q.bezierCurveTo(18, 38 + m, 42, 40 + m, 45 - m, 50); q.bezierCurveTo(46 - m, 58, 38 - m, 60, 35 - m, 62); q.bezierCurveTo(34 - m, 68, 30, 75 - m, 25, 75 - m); q.bezierCurveTo(16, 74 - m, 4 + m * 0.5, 56, 1, 40); }
    [bot, top].forEach(function (sh, n) { sh(0); q.fillStyle = '#150826'; q.fill(); q.save(); sh(2.4); q.clip(); var gr = q.createRadialGradient(4, 38, 2, 4, 38, n ? 62 : 46); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.2, C[2]); gr.addColorStop(0.6, C[1]); gr.addColorStop(1, C[0]); q.fillStyle = gr; q.fillRect(0, 0, 60, 76); q.globalAlpha = 0.55; q.fillStyle = C[3]; for (i = 0; i < 5; i++) { var z = n ? -1.25 + i * 0.3 : 0.3 + i * 0.28, r0 = n ? 26 : 18; q.beginPath(); q.ellipse(3 + cos(z) * (r0 + 8), 38 + sin(z) * (r0 + 8), 9, 2.8, z, 0, 7); q.fill(); } q.globalAlpha = 1; q.strokeStyle = '#150826'; q.lineWidth = 1.5; for (i = 0; i < 6; i++) { z = n ? -1.4 + i * 0.27 : 0.14 + i * 0.27; q.beginPath(); q.moveTo(2, 38); q.quadraticCurveTo(2 + cos(z + 0.15) * 26, 38 + sin(z + 0.15) * 26, 2 + cos(z) * 66, 38 + sin(z) * 66); q.stroke(); } q.restore(); });
    [[50, 8, 2.2], [54, 14, 1.8], [51, 21, 1.6], [44, 5, 1.8], [41, 54, 1.8], [31, 66, 2], [25, 71, 1.5]].forEach(function (c) { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(c[0], c[1], c[2], 0, 7); q.fill(); }); q.fillStyle = '#150826'; q.beginPath(); q.arc(36, 15, 6, 0, 7); q.fill(); q.fillStyle = C[3]; q.beginPath(); q.arc(36, 15, 4.6, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(34.6, 13.4, 1.8, 0, 7); q.fill(); q.fillStyle = '#ffffff60'; q.beginPath(); q.ellipse(22, 14, 12, 2.4, -0.7, 0, 7); q.fill(); });
}
function huFly(g,x,y,k,s,w,r) {
  var cv=huWing(k), d, B=K.G;
  if (B) B.glow(g,x,y,20*s,[HU.v,'#4ad8ff',HU.p,'#c87aff'][k],0.5);
  g.save(); g.translate(x,y); g.rotate(r); g.scale(s,s);
  for (d=-1;d<=1;d+=2) { g.save(); g.scale(d,1); g.strokeStyle='#150826'; g.lineWidth=k===3?0.45:0.9; g.lineCap='round'; g.beginPath(); g.moveTo(0.3,-4); g.quadraticCurveTo(1.6,-9,4.4,-10.6); g.stroke(); ball(g,HU.w,4.5,-10.7,k===3?0.45:0.8); g.scale(w,1); g.rotate((w-1)*0.22); stamp(g,cv,0,-13,21,26.6); g.restore(); }
  ball(g,'#150826',0,1,1.7,6); ball(g,'#8a6ab8',-0.3,0,0.8,4.6); ball(g,'#150826',0,-4.6,1.9); if (k!==3) { ball(g,HU.g,-0.6,-5,0.6); ball(g,HU.g,0.7,-5,0.6); }
  g.restore();
}
// 등꽃이 열린 자리마다 약가루가 나비로 바뀐다. 아군에게는 같은 꽃송이, 적에게는 조는 초승달이 남는다.
function huFlower(g,x,y,s) { stamp(g, bake('hu_flower', 30, 48, function (q) { var i, j; q.strokeStyle = '#1c5a4a'; q.lineWidth = 2; q.beginPath(); q.moveTo(15, 0); q.quadraticCurveTo(17, 20, 15, 46); q.stroke(); q.fillStyle = '#123a30'; q.beginPath(); q.ellipse(8, 4, 8, 3.4, 0.4, 0, 7); q.ellipse(22, 4, 8, 3.4, -0.4, 0, 7); q.fill(); q.fillStyle = '#4ac890'; q.beginPath(); q.ellipse(8, 3.6, 6.6, 2.4, 0.4, 0, 7); q.ellipse(22, 3.6, 6.6, 2.4, -0.4, 0, 7); q.fill(); for (i = 0; i < 9; i++) { var n = max(1, 4 - Math.floor(i / 2.4)), yy = 8 + i * 4.3; for (j = 0; j < n; j++) { var x0 = 15 + (j - (n - 1) / 2) * 6.2, r = 4.3 - i * 0.26; q.fillStyle = '#341468'; q.beginPath(); q.ellipse(x0, yy, r + 0.9, r * 0.86 + 0.9, 0, 0, 7); q.fill(); q.fillStyle = grad(q, 0, yy - r, 0, yy + r, i < 3 ? [0, '#ffffff', 0.4, '#e8c8ff', 1, '#a86af4'] : [0, '#f0d8ff', 0.45, '#b47af8', 1, '#6a34c8']); q.beginPath(); q.ellipse(x0, yy, r, r * 0.86, 0, 0, 7); q.fill(); q.fillStyle = '#fff4b0'; q.beginPath(); q.arc(x0, yy + 0.6, 0.9, 0, 7); q.fill(); } } }), x - 7.5 * s, y - 1 * s, 15 * s, 24 * s); }
X.kind('hu_bud',{L: 1,ink: true, draw: function(g,p,f,time,V,x,y) {
  var q=out(f), i, a=u01((1-f)*4), dx,dy;
  g.save(); g.globalAlpha=a;
  for (i=0;i<(p.big ? 3 : 1);i++) {
    dx=x+(i===1 ? -23 : i===2 ? 23 : 0)*q; dy=y-(i ? 19 : 31)*q;
    huFlower(g,dx,dy-9,1.65*q);
    if (!V.calmN) { g.fillStyle=HU.w; star(g,dx,dy+13*f,5*q); }
    huFly(g,dx,dy+6,i,.91*out(f*1.2),.28+.71*f,0);
  }
  g.restore();
} });
// 실제로 옮긴 때와 칸을 읽는다. 마지막 날갯짓 전에는 셋이 쓰는 이에게 돌아온다.
X.kind('hu_moth',{L: 1, ink: true, draw: function(g,p,f,time,V) {
  var w=V.vu[p.tid], st=w && K.has(w.u,'hu_moth'); if (!st || w.u.dead || (p.state && p.state!==st)) return;
  p.state=st;
  var big=st.e.n>1, el=V.gclk-(st.until-st.e.dur), calm=V.calmN, lite=calm||V.lite||V.fxK<1;
  var home=F(V,p), back=big ? u01((el-1.42)/.33) : 0, fade=u01((st.e.dur-el)*4)*(1-back*back*back*back);
  if (fade<=0) return;
  g.save();
  for (var k=0;k<st.e.n;k++) {
    var L=st.ms && st.ms[k].path, n=L ? L.length : 0, side=k===1 ? -1 : k===2 ? 1 : 0, shade=[HU.v,HU.g,HU.p][k];
    var x=home[0]+side*23, y=home[1]-(k ? 14 : 25), tilt=0, i,j;
    for (i=max(1,n-3);i<n;i++) {
      var A=L[i-1], B=L[i], age=V.gclk-B[3], q=X.ease(u01(age/.2)), a=fade*u01((.72-age)*2);
      var bx=B[0]*16+8, by=B[1]*16-11, ax=A[0]*16+8+(i===1 ? side*23 : 0), ay=A[1]*16-(i===1 && !k ? 21 : 11);
      var bend=(side || (i%2 ? 1 : -1))*(calm ? 2 : 11), high=calm ? 3 : 10+k*3;
      if(a>0) {
        g.beginPath();
        for (j=0;j<=10;j++) {
          var t=q*j/10, arc=4*t*(1-t), xx=ax+(bx-ax)*t+bend*arc, yy=ay+(by-ay)*t-high*arc;
          g.lineTo(xx,yy);
          if (!lite && j%2) { g.globalAlpha=a; box(g,j%3 ? shade : HU.w,xx+3*sin(j),yy+4*cos(j)+age*14,1.5,1.5); }
        }
        g.globalAlpha=a*.72; g.strokeStyle=shade; g.lineWidth=2.7; g.stroke();
        g.strokeStyle=HU.w; g.lineWidth=.85; g.stroke();
        g.globalAlpha=a;
        if (B[2]) huFlower(g,bx+5,by+2,out(age*8));
        else {
          g.save(); g.translate(bx-6,by+3+7*q);
          col(g,'#402661',[-4,-5,0,-2,5,-4,4,1,0,4,-4,1]);
          col(g,HU.v,[-4,-5,0,-1,5,-4,3,0,0,2,-3,0]); box(g,HU.w,3,-4,2,2); g.restore();
        }
      }
      if (i===n-1) {
        x=ax+(bx-ax)*q+4*q*(1-q)*bend; y=ay+(by-ay)*q-4*q*(1-q)*high;
        tilt=calm ? 0 : u01(Math.abs(bx-ax)/24)*(bx<ax ? -.42 : .42)*sin(PI*q);
      }
    }
    g.globalAlpha=fade;
    if (back) {
      var cx=home[0], cy=max(V.cam.y+39,home[1]-35), t2=back*back;
      if (!lite) {
        for (j=0;j<9;j++) {
          var r=max(0,t2-j*.04);
          box(g,j%2 ? HU.w : shade,x+(cx-x)*r,y+(cy-y)*r,1.6,1.6);
        }
      }
      x+=(cx-x)*t2; y+=(cy-y)*t2;
    }
    huFly(g,x,y,k,(big ? 1.04 : 1.31)*(1-back*.42),calm ? .91 : .72+.28*cos(el*20+k*1.6),tilt);
  }
  g.restore();
} });
X.kind('hu_queen',{L: 0, ink: true, draw: function(g,p,f,time,V,x,y) { var B=K.G, el=f*p.dur, calm=V.calmN, q=B&&B.back(u01(el/.45)), a=1-u01((el-p.dur+.8)/.8), t=calm?0:el, i, flap=calm ? 1 : .8+.2*cos(t*6)-.45*u01((.3-el)/.3), fly=u01((el-2)/.9), cy=y-62-5*sin(t*2)-(calm?0:190*fly*fly); if (!B) return; a*=1-fly*fly; if (a<=0) return;      // 2초 뒤에는 위로 날아가 아래의 부대를 가리지 않는다
  B.glow(g,x,cy,170,'#9a5aff',.5*a); B.glow(g,x,cy,90,'#ffb0f0',.45*a); for (i=0;i<12;i++) { var z=i*PI/6+t*.25; B.streak(g,x+cos(z)*30,cy+sin(z)*30,x+cos(z)*150,cy+sin(z)*120,13,i%2?'#b88aff':'#8af4e0',.3*a); } g.globalAlpha=a; huFly(g,x,cy,3,5.4*q,flap,.04*sin(t*3)); g.globalAlpha=1; if (el<.7) B.ring(g,x,cy,20+130*B.out(el/.7),'#ffe0ff',1-el/.7,{w:7*(1-el/.7)+.4,sq:.9}); for (i=0;i<(V.lite||calm?12:44);i++) { var v=(t*.45+hs(i,3))%1, px=x+(hs(i,5)-.5)*190+9*sin(t*2+i), py=cy-30+50*hs(i,9)+110*v; B.glow(g,px,py,6+4*hs(i,6),i%3?'#e0b0ff':'#8affe0',a*sin(PI*v)*.9); if (i%4===0) B.flare(g,px,py,10*sin(PI*v),HU.w,a*sin(PI*v),i); } } });
// 등꽃 그늘: 위에서 꽃송이 줄이 흔들리며 늘어지고, 바닥에는 달빛 어린 꽃잎 이불이 깔린다
function huCarpet() { return bake('hu_carpet', 220, 142, function (q) { var i, A = []; for (i = 0; i < 300; i++) { var r = Math.sqrt((i + 0.5) / 300); if (hs(i, 2) < (r - 0.72) * 3) continue; A.push([110 + cos(i * 2.399) * r * 102, 71 + sin(i * 2.399) * r * 63, i]); } A.forEach(function (e) { var k = e[2], z = hs(k, 3) * 6.28, s = 3.4 + 2.6 * hs(k, 4); q.save(); q.translate(e[0], e[1]); q.scale(1, 0.66); q.rotate(z); q.fillStyle = '#2a0e5090'; q.beginPath(); q.ellipse(0.8, 1.2, s + 0.6, s * 0.6 + 0.6, 0, 0, 7); q.fill(); q.fillStyle = ['#b47af8', '#8a4ae8', '#e8c8ff', '#ffb0e8', '#6a34c8'][k % 5]; q.beginPath(); q.moveTo(-s, 0); q.quadraticCurveTo(-s * 0.2, -s * 0.8, s, 0); q.quadraticCurveTo(-s * 0.2, s * 0.8, -s, 0); q.fill(); q.fillStyle = '#ffffff70'; q.beginPath(); q.ellipse(-s * 0.1, -s * 0.16, s * 0.5, s * 0.1, 0, 0, 7); q.fill(); q.restore(); }); }); }
X.kind('hu_glade', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.3, 1.1), t = V.calmN ? 0 : time, k, i, j; if (!B) return; k = B.back(u01(el / 0.55)); B.soft(g, x, y + 6, 108, '#0e0620', 0.72 * a, 0.62); B.glow(g, x, y + 6, 104, HU.v, (0.4 + 0.06 * sin(t * 3)) * a, 0.62); var W2 = 86 * k; g.globalAlpha = a * 0.96; stamp(g, huCarpet(), x - W2, y + 6 - W2 * 0.645, W2 * 2, W2 * 1.29); g.globalAlpha = 1; B.ring(g, x, y + 6, W2 * 0.98, '#e0b8ff', 0.55 * a, { w: 1.4, sq: 0.63 }); for (i = 0; i < 2; i++) { var q = (el * 0.45 + i / 2) % 1; B.ring(g, x, y + 6, 8 + 84 * q, i ? HU.p : HU.g, (1 - q) * 0.6 * a, { w: 2, sq: 0.62 }); }
  if (!V.lite && Q.b.cloud) for (i = 0; i < 10; i++) B.soft(g, x + (i - 4.5) * 24, y - 150, 26, '#1c4a3a', 0.9 * a, 0.5); for (i = 0; i < 9; i++) { var X0 = x + (i - 4) * 24 + 7 * hs(i, 6), n = 2 + (i * 7) % 3, dn = B.out(u01((el - i * 0.03) / 0.6)), sw = 0.07 * sin(t * 1.3 + i * 0.7); at(g, X0, y - 148, sw, 1, function () { g.globalAlpha = a; for (j = 0; j < n; j++) huFlower(g, (j % 2 ? 2 : -2), (j * 24 - 60 * (1 - dn)), 1.7 - j * 0.3); }); } g.globalAlpha = 1; for (i = 0; i < 14; i++) { var fa = i / 14 * PI * 2 + 0.3, fk = B.out(u01((el - 0.1 - i * 0.04) / 0.4)); if (fk > 0) at(g, x + cos(fa) * 80, y + 8 + sin(fa) * 49, 0.05 * sin(t * 2 + i), [1, -1], function () { g.globalAlpha = a; huFlower(g, 0, 0, (0.9 + 0.35 * hs(i, 3)) * fk); }); } g.globalAlpha = 1; B.embers(g, x, y + 14, 190, 110, t * 0.7, 11, HU.p, V.lite ? 5 : 16, 0.9 * a); B.embers(g, x, y + 14, 150, 90, t * 0.5 + 3, 13, HU.g, V.lite ? 3 : 9, 0.9 * a); } });
// 8.9.36 끝까지 흩날리다 내려앉는 등꽃잎 (유닛 위). 내려앉은 잎은 잠깐 남았다 스러진다
X.kind('hu_fall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.3, 0.7), i, n = V.lite ? 10 : 22; for (i = 0; i < n; i++) { var t0 = hs(i, 3) * (p.dur - 1.4), b = el - t0, fall = 1.1 + 0.5 * hs(i, 5); if (b <= 0) continue; var v = u01(b / fall), px = x + (hs(i, 7) - 0.5) * 112 + 9 * sin(v * 5 + i) * (1 - v), gy = y + 4 + (hs(i, 9) - 0.5) * 50, py = gy - 64 * (1 - v), rest = b - fall, al = rest > 0 ? 1 - u01(rest / 0.8) : 1; if (al <= 0) continue;
    g.save(); g.translate(px, py); g.rotate(rest > 0 ? i : v * 6 + i); g.scale(1, rest > 0 ? 0.55 : 0.6 + 0.4 * Math.abs(sin(v * 9 + i))); g.globalAlpha = a * al; g.fillStyle = HU.d; g.fillRect(-2.4, -1.5, 4.8, 3); g.fillStyle = i % 3 === 0 ? HU.p : i % 3 === 1 ? HU.v : '#dd81ff'; g.fillRect(-1.8, -0.9, 3.6, 1.8); g.fillStyle = HU.w; g.fillRect(-1.8, -0.9, 1.2, 0.8); g.restore(); }
  g.globalAlpha = 1; } });
both(function (big) { K.reg('huatuo', big, { motion: big ? '나비 셋을 풀고 큰 나비로 모으기' : '나비를 놓아 상처와 적을 오가기',
  cast: function (c) {
    open(c).dim(c.Z+.4).castPose(HU.v).sfx('chant').light(c.ux,c.uy,32,HU.v,.5,.4); c.fx('hu_glade',{x: c.ux,y: c.uy,dur: c.Z+4.9}); c.fx('hu_fall',{x: c.ux,y: c.uy,dur: c.Z+4.6}); if (K.G) K.G.buzz(c,14);
    c.bud=c.fx('hu_bud',{x: c.ux,y: c.uy,big: big,dur: c.T[0]+.06});
  },
  cancel: function(c) {
    if (c.bud) c.bud.t=c.bud.dur;
  },
  beat: function(c,i) {
    c.sfx('heal'); if (K.G) K.G.buzz(c,i ? [30,30,50] : 18);
    c.hits(function(x,y) { c.burst(x,y-.3,[HU.v,HU.p,HU.g],c.calm ? 1 : 4,{spd: 20,up: 30,life: .7,grav: -8}); },6);
    if (i) {
      c.sfx('swoosh').ring(c.ux,c.uy,56,HU.p,{dur: .6,w: 2}).light(c.ux,c.uy,44,HU.v,.6,.5);
      c.wash('#3a1470',.26,.9).fx('hu_queen',{x: c.ux,y: c.uy,dur: 3});
    }
  } }); });

// ───────── 고죠 ─────────
// 8.9.30 다시 그렸다 (붓은 sk2_gfx.js 의 K.G, 그릴 때 찾는다): 범위를 먼저 깔고, 푸른 구슬이 빨아들이고, 붉은 구슬이 손끝에서 밀려 나와 부딪치고,
//   보랏빛이 화면 끝까지 땅을 지우며 지나간다. 지나간 길은 패인 채 남아 천천히 식는다. 박자마다 글씨 한 자 (창 · 혁 · 자 / 무 · 량 · 공 · 처)
var ME = { b: '#3f9bff', bl: '#bfeaff', bd: '#0b2a6e', r: '#ff3b4a', rl: '#ffc0a8', rd: '#6e0b22', v: '#a44dff', vl: '#ecd2ff', vd: '#2c0a66', k: '#06040f', w: '#ffffff' };
var MEP = { b: [ME.b, ME.bl, ME.bd], r: [ME.r, ME.rl, ME.rd], v: [ME.v, ME.vl, ME.vd] }, ME_AFT = 2.3;      // ME_AFT = 보랏빛이 지나간 뒤 길이 남는 시간 (초)
// 구슬 하나: 어두운 바탕 · 바깥 번짐 · 휘감는 팔 · 몸 · 흰 심. hole 이면 가운데가 검게 뚫린다 (보랏빛)
function meBall(g, x, y, r, P, spin, hole, lite) {
  var G = K.G, i, j, z, R, n = lite ? 2 : 3, pass, A; if (!(r > 0.5)) return;
  G.soft(g, x, y, r * 2, ME.k, 0.5); G.glow(g, x, y, r * 3.1, P[0], 0.45);
  g.save(); g.translate(x, y); g.scale(1, 0.88); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; A = g.globalAlpha;
  for (j = 0; j < n; j++) for (pass = 0; pass < 2; pass++) {
    g.beginPath(); for (i = 0; i <= 9; i++) { z = spin + j * 6.2832 / n + i * 0.2; R = r * (1.85 - i * 0.1); g[i ? 'lineTo' : 'moveTo'](cos(z) * R, sin(z) * R); }
    g.strokeStyle = pass ? ME.w : P[0]; g.globalAlpha = A * (pass ? 0.75 : 0.5); g.lineWidth = r * (pass ? 0.07 : 0.24); g.stroke();
  }
  g.restore();
  G.glow(g, x, y, r * 1.55, P[0], 1); G.glow(g, x, y, r * 1.05, P[1], 1);
  if (hole) { ball(g, ME.k, x, y, r * 0.6); G.ring(g, x, y, r * 0.63, P[1], 1, { w: max(0.8, r * 0.1), sq: 1 }); G.flare(g, x, y, r * 0.55, ME.w, 0.9, spin * 0.25); }
  else { G.glow(g, x, y, r * 0.66, ME.w, 1); G.flare(g, x, y, r * 1.3, P[1], 0.7, spin * 0.25); }
}
// 보랏빛 연기 한 무더기: 부풀어 오르며 천천히 떠올랐다가 옅어진다 (q 0~1 = 나이)
function meDust(g, x, y, q, seed, a, big) {
  if (!(a > 0.01)) return; var n = big ? 7 : 4, k = 1 - Math.pow(1 - q, 3), i;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * PI * 2, d = (big ? 26 : 13) * k * (0.45 + 0.55 * hs(i, seed + 1)), r = (big ? 10 : 6.5) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 16 * hs(i, seed + 3)) * q - r * 0.3;
    ball(g, '#241c3a', cx, cy + r * 0.22, r * 1.06, r * 0.9); ball(g, '#574a7c', cx, cy, r, r * 0.84); ball(g, '#9c8fc4', cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48); }
  g.restore();
}
// 바닥: 범위를 먼저 어둡게 깔고 빛의 테가 조여든다 → 빨려드는 물결과 금 → 보랏빛이 지나간 자리는 패인 길로 남아 천천히 식는다
X.kind('me_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, gy = y + 4, t = G.t(V, time), b = el - p.hit, m = el - p.meet, lite = V.lite, big = p.big, i, v, z, A;
  g.save(); g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  if (b < 0.5) {
    var k = G.out(el / 0.32), da = b < 0 ? 1 : 1 - b / 0.5, pull = u01((el - p.b0) / 0.25) * da;
    if (!big) G.soft(g, x, gy, 64 * k, ME.k, 0.66 * da, 0.62);
    G.ring(g, x, gy, 42 + 34 * (1 - k), m < 0 ? ME.b : ME.v, 0.6 * da * k, { w: 1.5 });
    if (pull > 0) {
      g.save(); g.translate(x, gy); g.scale(1, 0.5); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (i = 0; i < (lite ? 5 : 10); i++) { v = (t * 0.9 + hs(i, 3)) % 1; z = i * 0.785 + v * 2.6; g.globalAlpha = A * pull * 0.6 * sin(PI * v); g.strokeStyle = m < 0 ? (i % 2 ? ME.b : ME.bl) : (i % 2 ? ME.v : ME.vl); g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 60 * (1 - v) + 5, z, z + 0.95); g.stroke(); }
      g.restore();
    }
    if (el > p.tp) G.crack(g, x, gy - 4, 14 + 30 * G.out((el - p.tp) / 0.5), 7, 0.85 * da, m < 0 ? ME.b : ME.v);
  }
  if (b >= 0) {
    var go = Math.pow(u01(b / 0.34), 1.6), L = 330 * go, aft = p.dur - p.hit, fade = 1 - u01((b - aft + 1.3) / 1.3), hot = 1 - u01(b / 1.2), w = big ? 16 : 12.5, ca = cos(p.a), sa = sin(p.a);
    G.soft(g, x, gy, 34, ME.k, 0.7 * fade, 0.6);
    frame(g, x, gy, p.a, function () {
      for (i = 0; i < 3; i++) { var ww = w * [1.6, 1.22, 0.86][i]; g.globalAlpha = A * fade * [0.3, 0.55, 0.92][i]; g.fillStyle = i === 2 ? '#07040f' : '#1b0d36'; g.beginPath(); g.moveTo(0, -ww); g.lineTo(L, -ww * 0.92); g.lineTo(L + ww, 0); g.lineTo(L, ww * 0.92); g.lineTo(0, ww); g.quadraticCurveTo(-ww * 1.2, 0, 0, -ww); g.fill(); }
      g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      if (hot > 0) { g.globalAlpha = A * hot * 0.55; g.fillStyle = ME.v; g.fillRect(0, -w * 0.55, L, w * 1.1); g.globalAlpha = A * hot * hot * 0.9; g.fillStyle = ME.w; g.fillRect(0, -w * 0.14, L, w * 0.28); }
      for (i = -1; i <= 1; i += 2) [[ME.v, 3.2, 0.28 + 0.5 * hot], [ME.vl, 1.1, 0.22 + 0.78 * hot]].forEach(function (S) { g.globalAlpha = A * fade * S[2] * (0.85 + 0.15 * sin(t * 7 + i)); g.strokeStyle = S[0]; g.lineWidth = S[1]; g.beginPath(); g.moveTo(-w * 0.2, i * w * 0.88); g.lineTo(L, i * w * 0.8); g.stroke(); });
    });
    g.globalAlpha = A;
    G.crack(g, x, gy - 4, 40, 7, 0.8 * fade, ME.v);
    for (i = 0; i < (lite ? 2 : 4); i++) { var d = 16 + i * 38; if (d < L) G.embers(g, x + ca * d, gy + sa * d, 22, 34, t * 1.3, 3 + i, i % 2 ? ME.vl : ME.v, 3, fade * 0.9); }
    for (i = 0; i < (lite ? 3 : 5); i++) { var dd = 18 + i * 30, tt = b - dd / 1000, side = i % 2 ? 1 : -1, dq; if (tt < 0 || dd > L) continue; dq = u01(tt / (aft - 0.4)); meDust(g, x + ca * dd - sa * w * 1.5 * side, gy - 2 + sa * dd + ca * w * 1.5 * side, dq, 21 + i, 0.6 * (1 - Math.pow(dq, 2.2)), false); }
    v = u01(b / (aft - 0.2)); meDust(g, x - ca * 8, gy + 4, v, 61, 0.62 * (1 - Math.pow(v, 2.4)), false);
  }
  g.restore();
} });
// 구슬 셋: 푸른 구슬은 겨눈 자리에서 빨아들이고, 붉은 구슬은 손끝에서 밀어내며 날아가 부딪친다. 합쳐진 보랏빛은 번개를 두르고 부풀었다가 쏘아진다
X.kind('me_void', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, ox = p.ux * 16 + 8 + p.s * 7, oy = p.uy * 16 - 15, lite = V.lite || V.calmN, t = V.calmN ? 0.4 : el, b = el - p.hit, m = el - p.meet, big = p.big, R = big ? 20 : 16, i, z, r, v, ca = cos(p.a), sa = sin(p.a);
  y -= 10;
  g.save();
  if (m < 0) {
    var kb = G.back((el - p.b0) / 0.3), pl = el - p.tp, rr = (big ? 12 : 10) * kb * (1 + (pl > 0 && pl < 0.25 ? 0.35 * sin(PI * pl / 0.25) : 0)), rs = el - p.rs;
    if (el > p.b0 - 0.2 && rs < 0) G.flare(g, ox, oy, 7 + 2 * sin(t * 20), ME.bl, 0.9 * u01((el - p.b0 + 0.2) / 0.15), t * 2);      // 손끝의 푸른 빛
    if (el > p.b0) {
      for (i = 0; i < (lite ? 6 : 14); i++) { v = (t * 1.5 + hs(i, 7)) % 1; z = i * 2.4 + v * 2.3; r = rr + 56 * (1 - v) * (1 - v); G.streak(g, x + cos(z - 0.32) * (r + 11), y + sin(z - 0.32) * (r + 11) * 0.8, x + cos(z) * r, y + sin(z) * r * 0.8, 1.1, i % 3 ? ME.b : ME.bl, 0.9 * sin(PI * v) * u01(kb)); }
      if (pl > 0 && !lite) for (i = 0; i < 7; i++) {      // 끌려 떠오르는 잔돌
        v = u01(pl / 0.5 - hs(i, 3) * 0.3); if (v <= 0 || v >= 1) continue; z = i * 0.9 + 0.4;
        at(g, x + cos(z) * 44 * (1 - v * v), y + 14 + sin(z) * 18 * (1 - v * v) - 16 * v, v * 5 + i, 1, function () { g.globalAlpha = 1 - v * v; col(g, '#171222', [-2.6, 1.8, 0.2, -2.6, 2.7, 1.5]); col(g, '#8d84a6', [-1.7, 1.1, 0.2, -1.8, 1, 0.8]); });
      }
      g.globalAlpha = 1;
      meBall(g, x, y, rr, MEP.b, t * 5, false, lite);
      if (pl > 0 && pl < 0.3) G.ring(g, x, y, 54 * (1 - G.out(pl / 0.3)) + rr, ME.bl, 1 - pl / 0.3, { w: 2.2, sq: 0.8 });
    }
    if (rs > 0) {
      var u = Math.pow(u01((el - p.fly) / (p.meet - p.fly)), 2.4), ub = max(0, u - 0.28), r2 = (big ? 10 : 8.5) * G.back(rs / 0.25), rx = ox + (x - ox) * u, ry = oy + (y - oy) * u - 16 * sin(PI * u);
      for (i = 0; i < (lite ? 4 : 9); i++) { v = (t * 1.8 + hs(i, 5)) % 1; z = i * 2.4 + 0.7; r = r2 + 4 + 20 * v; G.streak(g, rx + cos(z) * r2 * 0.8, ry + sin(z) * r2 * 0.8, rx + cos(z) * r, ry + sin(z) * r, 1, i % 3 ? ME.r : ME.rl, 0.85 * (1 - v)); }
      v = (t * 2.2) % 1; G.ring(g, rx, ry, r2 * (1 + 1.5 * v), ME.r, 0.6 * (1 - v), { w: 1.4, sq: 1 });
      if (u > 0.02) G.streak(g, ox + (x - ox) * ub, oy + (y - oy) * ub - 16 * sin(PI * ub), rx, ry, r2 * 0.5, ME.r, 0.7);
      meBall(g, rx, ry, r2, MEP.r, -t * 5, false, lite);
      if (u > 0.4 && !lite) G.bolt(g, rx, ry, x, y, ME.vl, (u - 0.4) * 1.7, Math.floor(t * 20), { jit: 5, w: 1.1, fork: 1 });      // 가까워질수록 둘 사이에 튀는 빛
    }
  } else if (b < 0) {
    v = m / (p.hit - p.meet); r = R * G.back(v * 1.25);
    if (m < 0.16) { G.glow(g, x, y, 44 * (1 - m / 0.16) + 18, ME.w, 0.9 * (1 - m / 0.16)); G.flare(g, x, y, 66 * (1 - m / 0.16), ME.w, 1 - m / 0.16, 0.3); }
    for (i = 0; i < 2; i++) { z = t * 15 + i * PI; var q = R * 2.2 * (1 - v) + 2; if (v < 0.9) G.streak(g, x + cos(z - 0.9) * q * 1.05, y + sin(z - 0.9) * q * 0.9, x + cos(z) * q, y + sin(z) * q * 0.86, 2.2 * (1 - v) + 0.6, i ? ME.r : ME.b, 1 - v); }      // 남은 푸른 빛과 붉은 빛이 감겨 든다
    G.ring(g, x, y, r + 50 * (1 - v), ME.vl, 0.7 * v, { w: 1.6, sq: 0.9 });
    G.lines(g, x, y, r * 1.2 + 30 * (1 - v), r * 1.6 + 64 * (1 - v), lite ? 8 : 14, 3, ME.v, 0.3 * v, 0.9);
    meBall(g, x, y, r, MEP.v, t * 7, true, lite);
    if (!V.calmN) for (i = 0; i < (lite ? 2 : 4); i++) { z = hs(i, Math.floor(t * 16) + 2) * 6.2832; G.bolt(g, x + cos(z) * r * 0.7, y + sin(z) * r * 0.7, x + cos(z) * (r + 22 + 16 * hs(i, 4)), y + sin(z) * (r + 16 + 12 * hs(i, 4)) * 0.8 + 8, i % 2 ? ME.v : ME.vl, 0.55 + 0.45 * v, i + Math.floor(t * 16) * 3, { jit: 4, segs: 5, w: 1, fork: 1 }); }
  } else {
    var go = Math.pow(u01(b / 0.34), 1.6), D = 330 * go, fade = 1 - u01(b / 0.8), hx = x + ca * D, hy = y + sa * D, Rf = R * (1 + 0.5 * go), d;
    if (fade > 0) {
      G.beam(g, x, y, hx, hy, Rf * 0.62 * (0.3 + 0.7 * fade), ME.v, fade, t);
      for (i = -1; i <= 1; i += 2) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= fade * 0.85; g.strokeStyle = i < 0 ? ME.b : ME.r; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - sa * i * Rf * 1.1, y + ca * i * Rf * 1.1); g.lineTo(hx - sa * i * Rf * 1.1, hy + ca * i * Rf * 1.1); g.stroke(); g.restore(); }      // 양옆에 남는 푸른 줄과 붉은 줄
    }
    if (b < 0.5) G.hit(g, x, y, 36, b / 0.5, ME.vl, 5);
    if (!lite && b < 0.75) for (i = 0; i < 3; i++) { d = 26 + i * 44; if (d < D) G.sparks(g, x + ca * d, y + sa * d, u01((b - d / 1000) / 0.6), 9 + i, i % 2 ? ME.vl : ME.v, { n: 8, r: 30, up: 0.5, len: 8 }); }
    if (go < 1) meBall(g, hx, hy, Rf, MEP.v, t * 7, true, lite);
  }
  g.restore();
} });
// 박자마다 찍히는 글씨 한 자. 화면 밖으로 나갈 자리는 화면 안으로 당긴다
X.kind('me_glyph', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, n = p.T.length, k = V.k || 2, sz = p.sz, gap = p.gap || sz * 1.2, half = gap * (n - 1) / 2 + sz * 0.7, i;
  var cx = max(V.cam.x + 6 / k + half, min(V.cam.x + V.W / k - 6 / k - half, x)), cy = max(V.cam.y + 96 / k + sz, y - p.up), gone = 1 - u01((el - p.dur + 0.6) / 0.6);
  for (i = 0; i < n; i++) {
    var age = el - p.T[i]; if (age < 0) continue;
    var z = V.calmN ? 1 : u01(age * 7), s = sz * (i === n - 1 ? p.last : 1) * (1 + (1 - z) * 0.9), px = cx + (i - (n - 1) / 2) * gap, c0 = p.cols[i];
    g.save(); g.translate(px, cy); g.globalAlpha *= gone * u01(age * 12);
    G.soft(g, 0, 0, s * 0.95, ME.k, 0.8); G.glow(g, 0, 0, s * (1 + 0.5 * (1 - z)), c0, age < 0.3 ? 0.95 : 0.5);
    g.rotate((i % 2 ? 0.05 : -0.06) * (1 + (1 - z) * 2));
    g.font = '900 ' + s.toFixed(1) + 'px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = ME.k; g.lineWidth = s * 0.24; g.strokeText(p.txt[i], 0, 0); g.strokeStyle = c0; g.lineWidth = s * 0.1; g.strokeText(p.txt[i], 0, 0);
    g.fillStyle = ME.w; g.fillText(p.txt[i], 0, 0);
    g.restore();
    if (age < 0.3) { G.ring(g, px, cy, s * (0.5 + 0.9 * G.out(age / 0.3)), c0, gone * (1 - age / 0.3), { w: 1.8, sq: 1 }); if (!V.lite) G.sparks(g, px, cy, age / 0.3, i + 13, c0, { n: 6, r: 16, up: 0.5, len: 5 }); }
  }
} });
// 끌려오는 적: 선 자리에서 가운데로 푸른 줄이 당겨지고 발밑에 먼지가 인다 (한 조각이 모두 그린다)
X.kind('me_tug', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, k; if (!G) return; k = G.out(f);
  for (i = 0; i < p.pts.length; i++) { var px = x + p.pts[i][0] * 16, py = y + p.pts[i][1] * 16 - 4; G.streak(g, px, py, px + (x - px) * k, py + (y - 10 - py) * k, 2.2, ME.b, 1 - f); G.puff(g, px, py + 10, f, i + 3, '#9fb6d8', 0.45, { n: 4, r: 10, s: 5, rise: 3, flat: 1 }); if (f < 0.5) G.flare(g, px, py, 9 * (1 - f * 2) + 3, ME.bl, 1 - f * 2, 0.4); }
} });
// 보랏빛에 맞은 적마다 터지는 빛
X.kind('me_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i; if (!G) return;
  for (i = 0; i < p.pts.length; i++) { var px = x + p.pts[i][0] * 16, py = y + p.pts[i][1] * 16 - 4; G.hit(g, px, py, 17, f, i % 2 ? ME.vl : ME.v, i + 2); if (!V.lite) G.sparks(g, px, py, f, i + 31, ME.vl, { n: 6, r: 22, up: 0.6, len: 6 }); }
} });
// 각성의 별하늘: 구워 둔 밤하늘 한 장 (가장자리는 풀린다). 펼쳐지며 쏟아지던 별빛이 첫 박자에 멎고, 끝내기에 유리처럼 깨진다
var meArt = (K.G && K.G.store ? K.G.store() : {});      // 공용 창고
function meDome() {
  if (meArt.dome) return meArt.dome; var c = document.createElement('canvas'), q, gr, i; c.width = c.height = 256; q = c.getContext('2d');
  q.fillStyle = '#050310'; q.fillRect(0, 0, 256, 256);
  [[84, 96, 86, '70,44,170'], [176, 150, 92, '22,74,176'], [146, 80, 60, '150,60,200']].forEach(function (N) { gr = q.createRadialGradient(N[0], N[1], 0, N[0], N[1], N[2]); gr.addColorStop(0, 'rgba(' + N[3] + ',0.42)'); gr.addColorStop(1, 'rgba(' + N[3] + ',0)'); q.fillStyle = gr; q.fillRect(0, 0, 256, 256); });
  for (i = 0; i < 170; i++) { var z = hs(i, 3) * 6.2832, r = Math.sqrt(hs(i, 5)) * 116, s = hs(i, 7) < 0.14 ? 2 : 1; q.fillStyle = i % 5 === 0 ? '#bfe0ff' : i % 7 === 0 ? '#e6c8ff' : '#ffffff'; q.globalAlpha = 0.4 + 0.6 * hs(i, 9); q.fillRect(128 + cos(z) * r, 128 + sin(z) * r, s, s); }
  q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in';
  gr = q.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,0.97)'); gr.addColorStop(0.7, 'rgba(0,0,0,0.95)'); gr.addColorStop(0.88, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, 256, 256);
  return (meArt.dome = c);
}
X.kind('me_sky', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, e = el - p.fin, h = el - p.hold, t = V.calmN ? 0.3 : min(el, p.hold), RX = 100, RY = 72, sq = RY / RX, i, z, rr, a = u01(el / 0.1) * (e < 0 ? 1 : 1 - u01(e / 0.55)), kk = G.back(el / 0.42) * (e > 0 ? 1 + 0.1 * G.out(e / 0.55) : 1);
  y += 2;
  if (a > 0) {
    g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true;
    g.drawImage(meDome(), x - RX * kk, y - RY * kk, RX * 2 * kk, RY * 2 * kk);
    G.ring(g, x, y, RX * kk * 0.9, ME.v, 0.55, { w: 1.6, sq: sq });
    for (i = 0; i < 2; i++) {      // 가운데를 도는 빛의 테 두 줄 (멎으면 그대로 선다)
      rr = (i ? 74 : 56) * kk; g.save(); g.translate(x, y); g.rotate(i ? -0.3 : 0.26); G.ring(g, 0, 0, rr, i ? ME.bl : ME.vl, 0.4, { w: 1.1, sq: 0.36 });
      for (z = 0; z < (V.lite ? 4 : 9); z++) { var an = z * 0.698 + t * (i ? -1.6 : 2.1); G.glow(g, cos(an) * rr, sin(an) * rr * 0.36, 2.8, ME.w, 0.9); }
      g.restore();
    }
    if (h < 0.25) for (i = 0; i < (V.lite ? 12 : 26); i++) { z = i * 2.4 + 0.3; rr = h < 0 ? (el * 2.6 + hs(i, 3)) % 1 : (p.hold * 2.6 + hs(i, 3)) % 1; G.streak(g, x + cos(z) * RX * kk * rr * 0.72, y + sin(z) * RY * kk * rr * 0.72, x + cos(z) * RX * kk * (rr * 0.72 + 0.2), y + sin(z) * RY * kk * (rr * 0.72 + 0.2), 0.8, i % 3 ? ME.bl : ME.vl, 0.8 * sin(PI * rr) * (h < 0 ? 1 : 1 - h / 0.25)); }      // 쏟아지다 멎는 별빛
    for (i = 0; i < (V.lite ? 5 : 11); i++) { z = i * 2.4; rr = Math.sqrt(hs(i, 7)) * 0.84; G.flare(g, x + cos(z) * RX * kk * rr, y + sin(z) * RY * kk * rr, 3 + 3 * hs(i, 2), i % 2 ? ME.bl : ME.vl, 0.45 + 0.4 * sin(t * 5 + i), 0.2); }
    if (h > 0 && h < 0.35) G.ring(g, x, y, RX * G.out(h / 0.35), ME.w, 1 - h / 0.35, { w: 2.6, sq: sq });
    g.restore();
  }
  if (e > 0 && e < 0.8) { G.debris(g, x, y, e / 0.8, 6, '#4a35a8', { n: V.lite ? 8 : 16, r: 100, h: 30, s: 4.4, dark: '#0a0620' }); G.ring(g, x, y, RX * (0.9 + 0.5 * G.out(e / 0.6)), ME.vl, 1 - e / 0.8, { w: 2, sq: sq }); }
} });
// 멎은 적의 머리 위로 끝없이 쏟아지는 빛줄 (적을 따라간다. 한 조각이 모두 그린다)
X.kind('me_hold', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = env(el, p.dur, 0.1, 0.3), t = G.t(V, time), i, j, w, px, py, v;
  for (i = 0; i < p.who.length; i++) {
    w = V.vu && V.vu[p.who[i]]; if (!w || !w.u || w.u.dead) continue; px = w.x * 16 + 8; py = w.y * 16 - 2;
    g.save(); g.globalCompositeOperation = 'lighter';
    for (j = 0; j < (V.lite ? 3 : 6); j++) { var lx = px + (j - 2.5) * 2.6; v = (t * (1.3 + hs(j, i)) + hs(j, i + 3)) % 1; g.globalAlpha = a * 0.16; g.fillStyle = ME.bl; g.fillRect(lx, py - 56, 0.8, 52); g.globalAlpha = a * 0.9 * sin(PI * v); g.fillStyle = j % 2 ? ME.w : ME.bl; g.fillRect(lx - 0.2, py - 56 + 46 * v, 1.2, 7); }
    g.restore();
    g.save(); g.globalAlpha *= a; G.ring(g, px, py - 5, 7 + 0.6 * sin(t * 6 + i), ME.w, 0.8, { w: 1, sq: 0.36 }); G.glow(g, px, py - 5, 9, ME.bl, 0.5); g.restore();
  }
} });
both(function (big) { K.reg('merlin', big, { motion: big ? '별하늘로 멈추고 보랏빛으로 지우기' : '푸른 구슬과 붉은 구슬을 합치기',
  cast: function (c) {
    open(c).dim(c.Z - 0.4).castPose(ME.b).pose('rise', 0.5, 4).sfx('charge'); var T = c.T, Z = c.Z, G = K.G;
    var P = big ? { b0: T[0] + 0.12, tp: T[1], rs: T[1] + 0.1, fly: Z - 0.74, meet: Z - 0.42 } : { b0: 0.1, tp: T[0], rs: T[0] + 0.1, fly: Z - 0.62, meet: Z - 0.36 };
    c.me = [];
    if (big) { c.me.push(c.fx('me_sky', { x: c.cx, y: c.cy, hold: T[0], fin: Z, dur: Z + 0.85 })); c.wash(ME.k, 0.1, 1.2); }
    c.me.push(c.fx('me_field', { x: c.cx, y: c.cy, a: c.a0, b0: P.b0, tp: P.tp, meet: P.meet, hit: Z, big: big, dur: Z + ME_AFT }));
    c.me.push(c.fx('me_void', { x: c.cx, y: c.cy, ux: c.ux, uy: c.uy, s: c.s, a: c.a0, b0: P.b0, tp: P.tp, rs: P.rs, fly: P.fly, meet: P.meet, hit: Z, big: big, dur: Z + 0.95 }));
    c.me.push(c.fx('me_glyph', big ? { x: c.cx, y: c.cy, txt: '무량공처', T: [0.1, T[0], T[1], Z], cols: [ME.bl, ME.bl, ME.b, ME.v], sz: 15, last: 1.25, up: 84, dur: Z + 1.5 } : { x: c.cx, y: c.cy, txt: '창혁자', T: [T[0], P.rs + 0.06, Z], cols: [ME.b, ME.r, ME.v], sz: 15, last: 1.3, up: 58, dur: Z + 1.4 }));
    c.light(c.cx, c.cy, 40, ME.b, 0.5, 0.5); G.buzz(c, [20, 40, 20]);
    c.at(P.rs, function (c2) { if (c.meCut) return; c2.sfx('blink').light(c.ux, c.uy, 26, ME.r, 0.6, 0.3); G.buzz(c2, 20); });
    c.at(P.meet, function (c2) { if (c.meCut) return; c2.boom('holy').flash(ME.w, 0.06).shake(0.2).light(c.cx, c.cy, 44, ME.v, 0.8, 0.4); G.buzz(c2, [12, 60, 12, 60, 12]); });
  },
  cancel: function (c) { c.meCut = true; (c.me || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) {
    var G = K.G, pts = []; c.hits(function (x, y) { pts.push([x - c.cx, y - c.cy]); }, 8);
    if (!L) {
      if (big && !i) { c.boom('starFall').shake(0.16).stop(0.05).flash(ME.bl, 0.06); G.buzz(c, 30); if (c.ids && c.ids.length) c.fx('me_hold', { x: c.cx, y: c.cy, who: c.ids.slice(0, 8), dur: 1.5 }); return; }
      c.boom('wind').shake(0.2).stop(0.04).light(c.cx, c.cy, 40, ME.b, 0.7, 0.3); G.buzz(c, 24);
      if (pts.length) c.fx('me_tug', { x: c.cx, y: c.cy, pts: pts, dur: 0.42 });
      return;
    }
    if (big) c.me.push(c.fx('p3_trace', { x: c.cx, y: c.cy, key: 'p3_stars', rc: '#c8a8ff', keep: 0.5, sr: 90, dur: 4 }), c.fx('p3_me_cosmos', { x: c.cx, y: c.cy, c: c, d: 0.06, dur: 3.9 }));
    if (!big) { var ml = Math.hypot(c.cx - c.ux, c.cy - c.uy) * 16; c.me.push(c.fx('p3_trace', { x: c.ux + cos(c.a0) * 0.8, y: c.uy + sin(c.a0) * 0.8, key: 'p3_wipe', a: c.a0, zx: Math.min(1.25, (ml + 76) / 190), cool: 2.6, keep: 0.25, dur: 3.5 }), c.fx('p3_me_ball', { x: c.ux, y: c.uy, a: c.a0, len: Math.min(230, ml + 80), c: c, dur: 3.3 }), c.fx('w3_prop', { x: c.cx, y: c.cy, key: 'p3_void', way: 'bloom', z: 0.74, dy: 66, gy: 1, gl: '#8a3aff', gr: 100, spin: -1.1, hot: 0.14, em: '#d8a8ff', d: 0.12, dur: 2.4 })); }      // 그림은 sk2_3e 의 p3_ 조각
    if (pts.length) c.fx('me_pop', { x: c.cx, y: c.cy, pts: pts, dur: 0.5 });
    bang(c, big, 'boom', c.cx, c.cy, ME.vl, [ME.v, ME.b, ME.r], c.a0, 0.8); c.sfx('thunder').flash(ME.w, 0.1).wash(ME.v, 0.1, 0.7); G.buzz(c, [80, 40, 150]);
    [0.18, 0.4, 0.7].forEach(function (t, j) { c.at(t, function (c2) { if (!c.meCut) c2.shake(0.24 - 0.06 * j); }); });
  } }); });

// ───────── 쿠라피카 ─────────
var FA = { s: '#cfd8e8', d: '#3a4254', w: '#f7fbff', r: '#ff3648', rd: '#7a0f20', g: '#d9b04a' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 번쩍이는 사슬 고리를 하나하나 엮고, 끝에는 붉은 서약의 원이 새겨지며 사슬이 사방에서 팽팽히 당겨진다
function faLink(edge) { return bake('fa_link' + (edge ? 1 : 0), 40, 26, function (q) { if (edge) { q.fillStyle = '#12161f'; q.beginPath(); q.ellipse(20, 13, 19, 5, 0, 0, 7); q.fill(); q.fillStyle = grad(q, 0, 9, 0, 17, [0, '#ffffff', 0.45, '#b8c4d8', 1, '#4a5468']); q.beginPath(); q.ellipse(20, 13, 17.4, 3.5, 0, 0, 7); q.fill(); return; } [['#12161f', 8.4], ['#5a667c', 6], ['#c8d4e6', 4], ['#ffffff', 1.5]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.ellipse(20, 13 - (k > 1 ? 0.7 : 0), 14.6, 8, 0, k > 2 ? 3.3 : 0, k > 2 ? 5.4 : 7); q.stroke(); }); }); }
function links(g, P, w, n) { var o = [], i, k; for (i = 0; i < n; i++) { var t = i / (n - 1) * (P.length - 1); k = min(P.length - 2, Math.floor(t)); var u = t - k; o.push([P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u]); } for (k = 0; k < 2; k++) for (i = k; i < n - 1; i += 2) { var A = o[i], B2 = o[i + 1], dx = B2[0] - A[0], dy = B2[1] - A[1], l = Math.sqrt(dx * dx + dy * dy) * 1.5 + 1; at(g, (A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2, Math.atan2(dy, dx), 1, function () { stamp(g, faLink(k), -l / 2, -w * 1.25, l, w * 2.5); }); } }
function faLock(red) { return bake('fa_lock' + red, 90, 120, function (q) { var C = red === 2 ? ['#4a0810', '#ffb0a0', '#f03a48', '#a8142c', '#5a0818'] : red ? ['#4a1808', '#ffd8b0', '#f0804a', '#b8441c', '#6a200c'] : ['#4a2c04', '#fff6b8', '#f8c440', '#c8841c', '#7a4808']; q.fillStyle = C[0]; rr2(q, 5, 46, 80, 70, 12); q.fill(); q.fillStyle = grad(q, 8, 46, 82, 116, [0, C[1], 0.3, C[2], 0.7, C[3], 1, C[4]]); rr2(q, 8, 49, 74, 64, 10); q.fill(); q.strokeStyle = C[4]; q.lineWidth = 2; rr2(q, 15, 56, 60, 50, 6); q.stroke(); q.strokeStyle = C[1]; q.lineWidth = 1; rr2(q, 16.4, 57.4, 60, 50, 6); q.stroke(); q.fillStyle = C[0]; q.beginPath(); q.arc(45, 76, 11, 0, 7); q.fill(); q.fillStyle = '#12060a'; q.beginPath(); q.arc(45, 75, 6, 0, 7); q.fill(); q.beginPath(); q.moveTo(42, 76); q.lineTo(48, 76); q.lineTo(51, 96); q.lineTo(39, 96); q.fill(); [[17, 58], [73, 58], [17, 104], [73, 104]].forEach(function (c) { q.fillStyle = C[0]; q.beginPath(); q.arc(c[0], c[1], 3.4, 0, 7); q.fill(); q.fillStyle = C[1]; q.beginPath(); q.arc(c[0] - 0.5, c[1] - 0.6, 2, 0, 7); q.fill(); }); q.fillStyle = '#ffffffa0'; q.beginPath(); q.ellipse(24, 54, 13, 2.4, 0, 0, 7); q.fill(); function rr2(q, x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); } }); }
function faShack() { return bake('fa_shack', 70, 66, function (q) { [['#12161f', 17], ['#5a667c', 13], ['#c8d4e6', 8.6], ['#ffffff', 2.6]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.lineCap = 'butt'; var o = k > 2 ? -3 : k > 1 ? -1 : 0; q.beginPath(); q.moveTo(12 + o, 66); q.lineTo(12 + o, 34); q.arc(35, 34, 23 - o * 0.4, PI, k > 2 ? PI * 1.5 : 0); if (k < 3) q.lineTo(58 + o, 66); q.stroke(); }); }); }
function lock(g, s, c, o) { stamp(g, faShack(), -s * 0.78, -s * 1.62 - s * 0.62 * o, s * 1.56, s * 1.5); stamp(g, faLock(c === FA.g ? 0 : c === FA.r ? 2 : 1), -s * 1.0, -s * 1.5, s * 2, s * 2.67); }
// 서약의 원: 붉은 글자 없는 무늬가 바닥에 새겨지고, 사방의 못에서 나온 사슬이 가운데로 팽팽히 당겨진 채 오래 남는다
X.kind('fa_seal', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.15, 1), t = V.calmN ? 0 : time, k, i, R = p.big ? 84 : 70, n = p.big ? 8 : 6; if (!B) return; k = B.out(u01(el / 0.4)); y += 6; B.soft(g, x, y, R * 1.45, '#12020a', 0.78 * a, 0.62); B.glow(g, x, y, R * 1.15, FA.r, (0.4 + 0.1 * sin(t * 4)) * a, 0.62); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate(t * 0.12); g.globalCompositeOperation = 'lighter'; [['#a80c24', 4, 0.8], ['#ff5a6a', 1.6, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; [1, 0.9, 0.5].forEach(function (m) { g.beginPath(); g.arc(0, 0, R * m * k, 0, PI * 2 * k); g.stroke(); }); for (i = 0; i < 2; i++) { g.beginPath(); for (var j = 0; j <= 4; j++) { var z = j * PI / 2 + i * PI / 4; g.lineTo(cos(z) * R * 0.9 * k, sin(z) * R * 0.9 * k); } g.stroke(); } for (i = 0; i < 24; i++) { z = i * PI / 12; g.beginPath(); g.moveTo(cos(z) * R * 0.92 * k, sin(z) * R * 0.92 * k); g.lineTo(cos(z) * R * (i % 3 ? 0.97 : 1.07) * k, sin(z) * R * (i % 3 ? 0.97 : 1.07) * k); g.stroke(); } }); g.restore(); for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.26, q = B.out(u01((el - 0.05 - i * 0.03) / 0.25)), px = x + cos(z) * R * 1.02, py = y + sin(z) * R * 0.63; g.globalAlpha = a; links(g, [[px, py - 3], [px + (x - px) * 0.5 * q, py + (y - py) * 0.5 * q + 4 * (1 - q)], [px + (x + cos(z) * 20 - px) * q, py + (y + sin(z) * 12 - py) * q]], 3.3, 11); B.soft(g, px, py + 1, 10, '#000000', 0.6 * a, 0.5); [['#12161f', 4.2, 21], ['#c8d4e6', 2.9, 19], ['#ffffff', 1, 18]].forEach(function (C, k2) { g.globalAlpha = a; g.fillStyle = C[0]; poly(g, [px - C[1] - (k2 > 1 ? -1 : 0), py - C[2], px + C[1] - (k2 > 1 ? 2.6 : 0), py - C[2], px + 0.6, py + 2]); }); ball(g, '#12161f', px, py - 20, 6, 3); ball(g, FA.r, px, py - 20.6, 4.6, 2.2); } g.globalAlpha = 1; B.embers(g, x, y, R * 2, 80, t, 5, '#ff6a7a', V.lite ? 5 : 16, a); } });
// 8.9.32 잔손질 (붓은 K.G): 사슬이 기어가는 길의 붉은 빛, 못이 박히는 불티, 자물쇠의 빛, 붉게 번지는 눈빛, 큰 자물쇠가 잠기는 고리와 먼지
X.kind('fa_crawl', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.05, 0.3), i, k, B = K.G; if (B) { g.save(); g.globalAlpha *= a; B.soft(g, x, y + 4, 26, '#0a0408', 0.45, 0.5); for (i = 0; i < p.to.length; i++) { var Tq = p.to[i], hq = out(el / p.go), hx = x + (Tq[0] * 16 + 8 - x) * hq, hy = y + 4 + (Tq[1] * 16 + 10 - y - 4) * hq; B.glow(g, hx, hy, 12, FA.r, 0.7); for (k = 1; k < 4; k++) B.glow(g, x + (hx - x) * k / 4, y + 4 + (hy - y - 4) * k / 4, 9, FA.r, 0.32); var gv = (el * 2.2 + i * 0.3) % 1; B.flare(g, x + (hx - x) * gv, y + 3 + (hy - y - 4) * gv, 5, FA.w, 0.85 * sin(PI * gv), i + el * 3); if (!V.lite && el < p.go) B.sparks(g, hx, hy, (el * 5) % 1, Math.floor(el * 5) + i, FA.g, { n: 3, r: 10, up: 0.4, len: 4 }); if (el > p.go && el < p.go + 0.35) { var nq = (el - p.go) / 0.35; B.flare(g, hx, hy - 10, 12 * (1 - nq) + 3, FA.w, 1 - nq, i); B.ring(g, hx, hy, 4 + 18 * nq, FA.r, 1 - nq, { w: 1.6 }); if (!V.lite) B.sparks(g, hx, hy - 8, nq, i + 2, FA.g, { n: 6, r: 18, up: 0.7, len: 5 }); } } g.restore(); } for (i = 0; i < p.to.length; i++) { var T = p.to[i], P = [], q = out(el / p.go), m = 10; for (k = 0; k <= m; k++) { var t = k / m * q; P.push([x + (T[0] * 16 + 8 - x) * t + 7 * sin(t * 9 + i * 2) * (1 - t), y + 4 + (T[1] * 16 + 10 - y - 4) * t + 5 * cos(t * 8 + i) * (1 - t)]); } g.globalAlpha = a; links(g, P, 4, 12); } g.globalAlpha = 1; } });
X.kind('fa_lock', { L: 1, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'fa_oath'), q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.2) * (1 - 0.4 * u01(el - 1.4)), n = st ? st.n : 0, hot = st && st.pull != null && V.vu[p.tid] ? 1 : 0, dim = 1 - 0.6 * u01((el - 0.9) * 2), t = V.calmN ? 0 : time, x = q[0], y = q[1] - 11, i; if (K.G) K.G.glow(g, x, y, 12 + 4 * n, n ? FA.r : FA.g, (0.35 + 0.15 * n) * a * (0.8 + 0.2 * sin(t * 6))); for (i = -1; i <= 1; i += 2) { g.globalAlpha = a * (hot ? 0.9 : dim); links(g, [[x + i * 12, y + 15], [x + i * 9, y + 2], [x, y - 1]], 2.6, 6); } g.globalAlpha = a; at(g, x, y + (n ? 0.8 * sin(t * 30) : 0), 0, 1, function () { lock(g, 5, n > 1 ? FA.r : n ? '#e86a4a' : FA.g, 0); }); g.globalAlpha = 1; } });
X.kind('fa_yank_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var a = 1 - f, u = out(f * 4), i; if (K.G) { K.G.hit(g, x, y - 7, 16, f, FA.r, 3); if (!V.lite) K.G.sparks(g, x, y - 7, f, 4, FA.s, { n: 7, r: 20, up: 0.5, len: 5 }); } for (i = 0; i < 4; i++) { var z = i * PI / 2 + 0.6; g.globalAlpha = a; links(g, [[x + cos(z) * 34 * (1.5 - 0.7 * u), y - 6 + sin(z) * 24 * (1.5 - 0.7 * u)], [x + cos(z) * 5, y - 6 + sin(z) * 4]], 3.4, 6); } g.fillStyle = FA.r; for (i = 0; i < 7; i++) at(g, x, y - 7, i * 0.9 + 0.2, 1, function () { g.globalAlpha = a; lens(g, 3, 9 + 17 * u, 2); g.fill(); }); g.globalAlpha = 1; } });
// 8.9.36 붉은 눈 한 쌍(fa_eyes)은 거뒀다. 서약의 기운: 발밑에서 붉은 빛이 오르고 사슬 한 줄이 몸을 한 바퀴 감돌다 풀려 나간다 (얼굴은 그리지 않는다)
X.kind('fa_aura', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.3), t = V.calmN ? 0 : time, i, P = [], n = 14, turn = el * 5; if (!B) return;
  B.soft(g, q[0], q[1] + 5, 24, '#14040a', 0.5 * a, 0.5); B.glow(g, q[0], q[1] - 8, 30 + 4 * sin(t * 8), FA.r, 0.42 * a); B.pool(g, q[0], q[1] + 4, 22, FA.r, 0.55 * a);
  if (!V.lite) for (i = 0; i < 7; i++) { var v = (t * 0.9 + i / 7) % 1, px = q[0] + (hs(i, 3) - 0.5) * 26; B.streak(g, px + sin(v * 6 + i) * 2, q[1] + 4 - 26 * v, px + sin(v * 6 + i + 0.5) * 2, q[1] - 8 - 34 * v, 0.9, FA.r, a * (1 - v) * 0.7); }
  for (i = 0; i <= n; i++) { var an = turn + i / n * 4.4, r = 15 + 2 * sin(an * 2), up = 12 * (i / n); P.push([q[0] + cos(an) * r, q[1] - 2 - up + sin(an) * r * 0.42]); }
  g.save(); g.globalAlpha *= a; links(g, P, 2.4, 13); g.restore(); B.flare(g, P[n][0], P[n][1], 5 + 2 * sin(t * 12), FA.w, a * 0.9, turn); g.globalAlpha = 1; } });
X.kind('fa_big', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), a = env(el, p.dur, 0.06, 0.35), b = el - p.hit, B = K.G; if (B) { B.shadow(g, x, y + 4, 26 * q, 0.35 * a); B.glow(g, x, y - 30 - 90 * (1 - q * q), 40, FA.g, 0.4 * a); } g.globalAlpha = a * (1 - 0.78 * u01((b - 0.35) / 0.35)); at(g, x, y - 52 - 130 * (1 - q * q), 0, 1, function () { lock(g, 30, FA.g, b < 0 ? 1 : 1 - u01(b * 9)); }); g.globalAlpha = 1; if (b > 0 && B) { var h = u01(b / 0.7); g.save(); g.globalAlpha = a; B.ring(g, x, y + 4, 44, FA.r, 0.8, { w: 2 }); g.restore(); if (b < 0.7) { B.ring(g, x, y + 4, 12 + 60 * B.out(h), FA.w, (1 - h) * (1 - h), { w: 3.4 * (1 - h) + 0.6 }); B.hit(g, x, y - 26, 26, h, FA.g, 4); if (!V.lite) B.sparks(g, x, y - 26, h, 6, FA.g, { n: 14, r: 46, up: 0.7, len: 8 }); } var tq = u01(b / 0.35), tr = 50 - 12 * B.out(tq), CP = [], ci; for (ci = 0; ci <= 28; ci++) CP.push([x + cos(ci / 28 * PI * 2) * tr, y + 5 + sin(ci / 28 * PI * 2) * tr * 0.55]); g.save(); g.globalAlpha = a; links(g, CP, 2.6, 30); g.restore(); B.glow(g, x, y + 5, tr, FA.r, 0.22 * a * (1 - 0.5 * tq), 0.55);      /* 8.9.36 먼지 대신: 묶음을 조여드는 사슬 고리 */ } g.globalAlpha = 1; } });
// 못이 박힌 뒤: 하늘에서 내려온 굵은 사슬이 둘레에 팽팽히 걸려 우리가 된다. 각성은 그 뒤에 커다란 심판의 저울이 서고, 접시가 천천히 기운다
function f1FaLink(n) { return bake('f1fa_link' + n, 24, 38, function (q) { [['#1a2030', 10], ['#8a98b4', 6.4], ['#f0f6ff', 1.8]].forEach(function (c, i) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); if (n) { q.moveTo(12 - (i > 1 ? 1.4 : 0), 7); q.lineTo(12 - (i > 1 ? 1.4 : 0), 31); } else q.ellipse(12 - (i > 1 ? 1.4 : 0), 19, 6.6, 13.4, 0, 0, 7); q.stroke(); }); }); }
function f1FaPost() { return bake('f1fa_post', 60, 150, function (q) { var k = '#1a1620'; box(q, k, 24, 14, 12, 124); q.fillStyle = grad(q, 26, 0, 34, 0, [0, '#fff0b0', 0.5, '#d9a63a', 1, '#7a5212']); q.fillRect(26, 16, 8, 120); [[132, 27, 8], [140, 30, 9]].forEach(function (b) { ball(q, k, 30, b[0], b[1], b[2]); ball(q, '#d9a63a', 30, b[0] - 1, b[1] - 2.6, b[2] - 2.6); ball(q, '#fff0b0', 26, b[0] - 3, b[1] * 0.5, 2); }); ball(q, k, 30, 12, 11); ball(q, '#ff3648', 30, 12, 8.4); ball(q, '#ffd0d4', 27, 9, 2.6); ball(q, k, 30, 70, 9, 6); ball(q, '#ffe08a', 30, 69, 6.8, 4); }); }
function f1FaPan() { return bake('f1fa_pan', 60, 66, function (q) { var k = '#1a1620'; q.strokeStyle = k; q.lineWidth = 3.4; [[6, 44], [54, 44], [30, 48]].forEach(function (p) { q.strokeStyle = k; q.lineWidth = 3.4; q.beginPath(); q.moveTo(30, 2); q.lineTo(p[0], p[1]); q.stroke(); q.strokeStyle = '#ffe08a'; q.lineWidth = 1.3; q.stroke(); }); q.fillStyle = k; q.beginPath(); q.moveTo(1, 42); q.quadraticCurveTo(30, 82, 59, 42); q.fill(); q.fillStyle = grad(q, 0, 44, 0, 64, [0, '#ffe08a', 0.5, '#d9a63a', 1, '#7a5212']); q.beginPath(); q.moveTo(4, 45); q.quadraticCurveTo(30, 77, 56, 45); q.fill(); ball(q, k, 30, 43, 29, 6); ball(q, '#8a5c16', 30, 43, 26.4, 4); }); }
X.kind('f1fa_court', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y, 130, '#12060c', 0.5 * a, 0.56); function chain(x0, y0, x1, y1, z, gr, w) { var d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.ceil(d / (21 * z)), r = Math.atan2(y1 - y0, x1 - x0) - PI / 2, m; for (m = 0; m < n * gr; m++) { var v = (m + 0.5) / n, o = w * sin(PI * v); g.save(); g.globalAlpha = a * (y0 < y - 120 ? u01(v * 5) : 1); g.translate(x0 + (x1 - x0) * v + o, y0 + (y1 - y0) * v); g.rotate(r); g.scale(z, z); stamp(g, f1FaLink(m % 2), -12, -19, 24, 38); g.restore(); } }
  if (big) { e = V.calmN ? 1 : B.back(u01((el - 0.1) / 0.35)); var tl = V.calmN ? 0.2 : 0.3 * B.io(u01((el - 0.7) / 1.1)) + 0.04 * sin(t * 2.4), py = y - 34, hy = py - 84 * e, bx = 56 * cos(tl), by = 56 * sin(tl); B.glow(g, x, hy, 92, '#ffd06a', 0.55 * a); B.soft(g, x, py, 40, '#0c0408', 0.8 * a, 0.4); PR(g, f1FaPost(), x, py + 8, 0.66, 0.66 * e, a); g.globalAlpha = a; g.lineCap = 'round'; [['#1a1620', 9], ['#d9a63a', 5.6], ['#fff0b0', 1.6]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.moveTo(x - bx, hy - by + 6); g.quadraticCurveTo(x, hy - 7, x + bx, hy + by + 6); g.stroke(); }); g.globalAlpha = 1; [-1, 1].forEach(function (s) { PR(g, f1FaPan(), x + s * bx, hy + s * by + 6 + 56, 0.84, 0.84, a, 0.05 * sin(t * 2 + s)); }); B.orb(g, x + bx, hy + by + 38, 7, '#ff3648', a); }
  [[-94, -20], [-58, -50], [58, -50], [94, -20], [-92, 40], [92, 40]].forEach(function (P, n) { e = V.calmN ? 1 : u01((el - n * 0.06) / 0.25); var X0 = x + P[0], Y0 = y + P[1]; if (n < 4) chain(X0 * 1.0 + P[0] * 0.24, y - 176, X0, Y0, 0.66, e, 5 * sin(t * 2 + n)); g.globalAlpha = a; ball(g, '#12060c', X0, Y0 + 2, 13, 6); g.strokeStyle = '#8a98b4'; g.lineWidth = 3; g.beginPath(); g.ellipse(X0, Y0 + 1, 9, 4, 0, 0, 7); g.stroke(); g.globalAlpha = 1; B.glow(g, X0, Y0, 20, '#ff3648', (0.5 + 0.3 * sin(t * 4 + n)) * a, 0.6); });
  e = V.calmN ? 1 : u01((el - 0.3) / 0.4); chain(x - 92, y + 42, x + 92, y + 42, 0.6, e, 0); chain(x - 94, y - 18, x - 92, y + 40, 0.5, e, -4); chain(x + 94, y - 18, x + 92, y + 40, 0.5, e, 4); } });
Q.b.warm('faust', [function () { f1FaLink(0); }, function () { f1FaLink(1); }], [function () { f1FaLink(0); }, function () { f1FaLink(1); }, function () { f1FaPost(); }, function () { f1FaPan(); }]);
both(function (big) { K.reg('faust', big, { motion: big ? '사슬을 이어 큰 자물쇠를 채우기' : '가슴에 사슬 못을 박기',
  cast: function (c) { open(c).dim(c.Z + 0.4).castPose(FA.r).sfx('dark').light(c.ux, c.uy, 34, FA.r, 0.6, 0.4); if (K.G) K.G.buzz(c, 16); c.ring(c.cx, c.cy + 0.3, 40, FA.r, { dur: 0.5, inv: true }); c.fx('fa_aura', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z + 0.5 })); var T = []; c.near(c.cx, c.cy, 2, function (x, y) { T.push([x, y]); }, 5); if (!T.length) T.push([c.cx, c.cy]); c.fx('fa_crawl', { x: c.ux, y: c.uy, to: T, go: c.T[0], dur: c.Z + 0.45 }); if (big) c.fx('fa_big', { x: c.cx, y: c.cy, hit: c.T[1], dur: c.T[1] + 2.4 }); },
  beat: function (c, i, L) { c.boom(L && big ? 'press' : 'hook').shake(L ? 0.3 : 0.16).stop(L ? 0.06 : 0.04).light(c.cx, c.cy, 40, FA.r, 0.6, 0.3); if (K.G) K.G.buzz(c, L ? [70, 40, 130] : 24); chips(c, [FA.s, FA.r, FA.w], 4); if (L) { c.fx('f1fa_court', { x: c.cx, y: c.cy, big: big, dur: 4.5 }); c.fx('fa_seal', { x: c.cx, y: c.cy, big: big, dur: 4.4 }); c.wash('#6a0c1c', 0.3, 0.9).flash(FA.w, 0.06); if (big) c.boom('quakeHit'); } } }); });

// ───────── 아이젠 ─────────
var NO = { k: '#0c0a16', d: '#241c3a', v: '#8f6ad8', p: '#dfd4ff', w: '#fbfaff', r: '#d8344e', m: '#9fc4e8' };
// 8.9.36 아이젠을 다시 그렸다. 물거울 속의 뒷모습(cloak)은 거뒀다: 거울에는 물에 뜬 달과 스치는 칼빛만 비치고, 시간이 갈수록 금이 간다.
function noCrack(g, x, y, n, k, seed, c) { var i, j; g.fillStyle = c || NO.w; for (i = 0; i < n; i++) { var an = i * 2.4 + hs(i, seed) * 0.8, P = [[x, y]], px = x, py = y, len = (14 + 18 * hs(i, seed + 1)) * k; for (j = 1; j <= 4; j++) { an += (hs(i * 5 + j, seed + 2) - 0.5) * 0.9; px += cos(an) * len / 4; py += sin(an) * len / 4 * 1.25; P.push([px, py]); } band(g, P, function (q) { return 0.42 * (1 - q) + 0.1; }); } }
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 은테를 두른 커다란 물거울에 달이 비치고 금이 번지다 산산이 깨진다. 각성은 검은 관이 높이 솟아 닫히며 붉은 빛을 쏟는다. 거울 조각과 검은 파편이 오래 남는다
function noShard(k) { return bake('no_shard' + k, 50, 60, function (q) { var P = [[[4, 50], [22, 2], [46, 38], [26, 56]], [[6, 12], [40, 4], [44, 50], [14, 42]], [[3, 34], [30, 3], [47, 54]]][k % 3], i; function p2(m) { q.beginPath(); P.forEach(function (c) { q.lineTo(25 + (c[0] - 25) * m, 30 + (c[1] - 30) * m); }); q.closePath(); } p2(1.04); q.fillStyle = k > 2 ? '#3c0814' : '#16204a'; q.fill(); p2(0.94); q.fillStyle = k > 2 ? grad(q, 0, 0, 50, 60, [0, '#5a4a70', 0.5, '#1c1428', 1, '#060408']) : grad(q, 0, 0, 50, 60, [0, '#ffffff', 0.3, '#c8dcff', 0.6, '#7a9ae0', 1, '#dfe8ff']); q.fill(); q.save(); q.clip(); q.fillStyle = k > 2 ? '#d8344e70' : '#ffffffb0'; q.beginPath(); q.moveTo(0, 40); q.lineTo(40, 0); q.lineTo(50, 0); q.lineTo(0, 52); q.fill(); q.restore(); }); }
X.kind('no_mask', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.15), t = V.calmN ? 0 : el, i, x = q[0], y = q[1], B = K.G, pr = u01(el / p.dur), k, cy, RX = 46, RY = 62; if (!B) return; k = B.back(u01(el / 0.35)); RX *= k; RY *= k; cy = y - 36; if (RX < 2) return; B.soft(g, x, y + 12, 84, '#060414', 0.7 * a, 0.5); B.glow(g, x, cy, 104, '#6a8af0', 0.55 * a); for (i = 0; i < 3; i++) { var v = (t * 0.8 + i / 3) % 1; B.ring(g, x, y + 16, 18 + 64 * v, NO.m, a * (1 - v), { w: 2.6, sq: 0.45 }); }
  g.save(); g.beginPath(); g.ellipse(x, cy, RX, RY, 0, 0, 7); g.clip(); g.globalAlpha = a * 0.86; g.fillStyle = grad(g, 0, cy - RY, 0, cy + RY, [0, '#0c1440', 0.5, '#2a4a9a', 1, '#8ab4f0']); g.fillRect(x - RX, cy - RY, RX * 2, RY * 2); B.glow(g, x + 12, cy - 26, 44, '#ffffff', 0.6 * a); g.globalAlpha = a; ball(g, '#f8faff', x + 12, cy - 26, 15); ball(g, '#d0dcf4', x + 16, cy - 30, 3.4); ball(g, '#d0dcf4', x + 7, cy - 21, 2.6); for (i = 0; i < 7; i++) { g.globalAlpha = a * (0.5 - i * 0.05); ball(g, '#dfe8ff', x + 12 + 3 * sin(t * 3 + i * 1.3), cy + 18 + i * 5, 13 - Math.abs(i - 2) * 2.2, 1.1); } for (i = 0; i < 3; i++) { var sv = (t * 0.9 + i * 0.37) % 1; if (sv < 0.35) { var u = sv / 0.35, sx = x - 60 + 120 * u, d = i % 2 ? -1 : 1; B.streak(g, sx - 26, cy - d * 46, sx + 20, cy + d * 40, 4, '#ffffff', a * sin(PI * u)); } } g.globalAlpha = a * u01(pr * 3); g.save(); g.translate(x - 6, cy + 14); g.scale(1.9, 1.9); g.globalAlpha *= 0.85; noCrack(g, 0, 0, Math.floor(2 + pr * 9), 0.5 + 0.8 * pr, 7); g.restore(); if (pr > 0.5) { g.save(); g.translate(x + 16, cy - 32); g.scale(1.8, 1.8); noCrack(g, 0, 0, Math.floor((pr - 0.5) * 12), 0.9, 19); g.restore(); } g.restore();
  g.globalAlpha = a; [['#1c1836', 8], ['#8a94b8', 5.6], ['#ffffff', 2]].forEach(function (C, n) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(x, cy - (n > 1 ? 0.8 : 0), RX + 2, RY + 2, 0, 0, 7); g.stroke(); }); for (i = 0; i < 12; i++) { var z = i * PI / 6; ball(g, '#1c1836', x + cos(z) * (RX + 3), cy + sin(z) * (RY + 3), 4.6); ball(g, i % 3 ? '#c8d0ea' : '#b48aff', x + cos(z) * (RX + 3), cy + sin(z) * (RY + 3), 3); } g.globalAlpha = 1; for (i = 0; i < 5; i++) { var sq = (t * 0.9 + hs(i, 2)) % 1, sa = hs(i, 3) * PI * 2; B.flare(g, x + cos(sa) * RX, cy + sin(sa) * RY, 20 * sin(PI * sq), '#ffffff', a * sin(PI * sq), i); } } });
X.kind('no_cut_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, s = ((p.x * 7 + Math.floor(time * 2.2)) % 4) * 0.8 - 1.2, c = cos(s) * 64, k = sin(s) * 64; if (!B) return; B.streak(g, x - c, y - 8 - k, x + c, y - 8 + k, 9 * (1 - f), '#b48aff', 1 - f); B.streak(g, x - c, y - 8 - k, x + c, y - 8 + k, 3 * (1 - f), '#ffffff', 1 - f); B.hit(g, x, y - 8, 28, f, NO.v, 3); } });
X.kind('no_glass', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i, b = f * p.dur; if (!B) return; B.hit(g, x, y - 24, 78, b / 0.45, '#a8c4ff', 3); [0, 0.1, 0.22].forEach(function (d, j) { var h = (b - d) / 0.6; if (h > 0 && h < 1) B.ring(g, x, y + 6, 16 + 112 * B.out(h), j % 2 ? NO.v : '#ffffff', 1 - h, { w: 8 * (1 - h) + 0.5, sq: 0.6 }); }); for (i = 0; i < (V.lite ? 12 : 34); i++) { var z = i * 2.4, v = 60 + 150 * hs(i, 3), r = 10 + 40 * hs(i, 5), X0 = x + cos(z) * (r + v * b), Y0 = y - 30 + sin(z) * (r + v * b) * 0.8 + 130 * b * b, s = 7 + 13 * hs(i, 7); at(g, X0, Y0, b * 8 * (hs(i, 9) - 0.5) + i, [0.3 + 0.7 * Math.abs(cos(b * 7 + i)), 1], function () { g.globalAlpha = 1 - u01((f - 0.5) * 2); stamp(g, noShard(i % 3), -s, -s * 1.2, s * 2, s * 2.4); }); if (i % 4 === 0) B.flare(g, X0, Y0, 18, '#ffffff', 1 - f, b * 9 + i); } g.globalAlpha = 1; } });
// 검은 관: 여섯 판이 하나씩 서서 닫히고, 틈으로 붉은 빛줄이 샌다
X.kind('no_coffin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, b = el - p.hit, H = 138, R = 60, t = V.calmN ? 0 : el; if (!B) return; B.soft(g, x, y + 20, 120, '#040208', 0.8 * (b < 0 ? u01(el * 3) : 1 - u01(b * 1.2)), 0.45); if (b < 0.12) { B.glow(g, x, y - 40, 130, '#6a3ad0', 0.55 * u01(el * 3)); for (i = 0; i < 6; i++) { var k = X.ease(u01((el - i * p.hit / 7.5) / 0.22)), w = R / 3, x0 = x - R + i * w; if (k <= 0) continue; g.globalAlpha = 0.96; g.fillStyle = '#020104'; g.fillRect(x0, y + 26 - H * k, w, H * k); g.fillStyle = grad(g, x0, 0, x0 + w, 0, [0, '#4a3a70', 0.3, '#1c1430', 1, '#060410']); g.fillRect(x0 + 1, y + 27 - H * k, w - 2, H * k - 2); g.fillStyle = '#b48aff'; g.fillRect(x0 + 1, y + 26 - H * k, w - 2, 2); g.globalAlpha = 0.5 + 0.3 * sin(t * 12 + i); g.fillStyle = '#ff4a64'; g.fillRect(x0 - 0.7, y + 30 - H * k, 1.5, H * k - 6); g.save(); g.beginPath(); g.rect(x0, y + 26 - H * k, w, H * k); g.clip(); g.globalAlpha = 0.7; g.strokeStyle = '#8a5ae0'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0 + w / 2, y + 36 - H * k); g.lineTo(x0 + w / 2, y + 18); g.stroke(); for (var j = 0; j < 3; j++) { var yy = y + 44 - H * k + j * 36; g.beginPath(); g.moveTo(x0 + w / 2, yy - 7); g.lineTo(x0 + w - 4, yy); g.lineTo(x0 + w / 2, yy + 7); g.lineTo(x0 + 4, yy); g.closePath(); g.stroke(); } g.restore(); } if (el > p.hit * 0.86) { g.globalAlpha = 0.97; g.fillStyle = '#020104'; poly(g, [x - R - 2, y + 27 - H, x - R + 16, y + 8 - H, x + R + 16, y + 8 - H, x + R + 2, y + 27 - H]); g.fillStyle = '#3a2c5c'; poly(g, [x - R + 2, y + 25 - H, x - R + 17, y + 10 - H, x + R + 12, y + 10 - H, x + R, y + 25 - H]); } } g.globalAlpha = 1;
  if (b > -0.06) { var h = u01((b + 0.06) / 0.6); for (i = 0; i < 18; i++) { var z = i * 0.349 + 0.1; B.streak(g, x + cos(z) * 20, y - 30 + sin(z) * 24, x + cos(z) * (90 + 90 * h), y - 30 + sin(z) * (90 + 70 * h), 14, i % 3 ? NO.r : '#ffffff', 1 - h); } B.hit(g, x, y - 20, 96, h, NO.r, 5); [0, 0.15].forEach(function (d, j) { var h2 = u01((h - d) / (1 - d)); if (h2 > 0) B.ring(g, x, y + 8, 20 + 130 * B.out(h2), j ? '#b48aff' : '#ffffff', 1 - h2, { w: 9 * (1 - h2) + 0.5, sq: 0.6 }); }); } if (b > 0) for (i = 0; i < (V.lite ? 12 : 34); i++) { var v = u01(b * 1.4 - hs(i, 6) * 0.15), s = 6 + 12 * hs(i, 4); if (v <= 0 || v >= 1) continue; at(g, x + (hs(i, 2) - 0.5) * (R * 2 + 150 * v), y + 20 - H * hs(i, 3) - 50 * v + 90 * v * v, v * 7 + i, 1, function () { g.globalAlpha = 1 - v; stamp(g, noShard(3 + i % 3), -s, -s * 1.2, s * 2, s * 2.4); }); } g.globalAlpha = 1; } });
// 깨진 뒤 (바닥): 달빛 고인 거울 바닥에 조각들이 꽂혀 반짝인다. 각성은 검은 바닥에 붉은 금이 가고 검은 파편이 꽂혀 떠오른다
X.kind('no_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), t = V.calmN ? 0 : time, i, R, A = [], C = p.big ? ['#d8344e', '#08040c', '#2a1420'] : ['#8ab4ff', '#0c1438', '#2a4a9a']; if (!B) return; R = 88 * B.out(u01(el / 0.4)); y += 6; B.soft(g, x, y, R * 1.4, '#060414', 0.75 * a, 0.62); B.glow(g, x, y, R * 1.2, C[0], (0.5 + 0.06 * sin(t * 3)) * a * (p.big ? 1 : 1 - 0.6 * u01((el - 0.9) / 0.9)), 0.62); var a3 = p.big ? a : a * (1 - u01((el - 0.9) / 0.9)); if (a3 > 0) [[C[0], 2.4], [C[1], 0], [C[2], -10]].forEach(function (c, n) { g.globalAlpha = a3 * (n ? 0.94 : 1); g.fillStyle = c[0]; g.beginPath(); for (i = 0; i <= 22; i++) { var z = i / 22 * PI * 2, m = max(0, R + c[1]) * (0.84 + 0.22 * hs(i % 22, 5)); g.lineTo(x + cos(z) * m, y + sin(z) * m * 0.6); } g.fill(); }); if (!p.big) { for (i = 0; i < 7; i++) { g.globalAlpha = a3 * 0.4; ball(g, '#cfe0ff', x + 3 * sin(t * 2 + i), y - 20 + i * 6.4, 24 - Math.abs(i - 3) * 5, 1.5); } } g.globalAlpha = a; g.save(); g.translate(x, y); g.scale(2.6, 1.56); g.globalAlpha = a3 * 0.7; noCrack(g, 0, 0, 11, 1, 9, p.big ? '#ff4a60' : '#dfeaff'); g.restore(); for (i = 0; i < (V.lite ? 8 : 19); i++) { var z2 = i * 2.4, r2 = R * (0.5 + 0.5 * hs(i, 6)); A.push([x + cos(z2) * r2, y + sin(z2) * r2 * 0.6, i]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (c) { var i = c[2], s = 8 + 9 * hs(i, 7), fl = p.big && i % 3 === 0 ? 20 + 10 * sin(t * 1.5 + i) : 0, dn = u01((el - 0.15 - i * 0.02) / 0.2); if (dn <= 0) return; B.soft(g, c[0], c[1] + 2, s, '#000000', 0.5 * a, 0.45); g.save(); if (!fl) { g.beginPath(); g.rect(c[0] - 60, c[1] - 200, 120, 201.5); g.clip(); } at(g, c[0], c[1] - s * 0.6 - fl - 60 * (1 - dn * dn), (hs(i, 8) - 0.5) * 1.1, 1, function () { g.globalAlpha = a; stamp(g, noShard(p.big ? 3 + i % 3 : i % 3), -s, -s * 1.2, s * 2, s * 2.4); }); g.restore(); var tw = (t * 0.6 + hs(i, 9)) % 1; if (tw < 0.3) B.flare(g, c[0], c[1] - s - fl, 20 * sin(PI * tw / 0.3), p.big ? '#ff9aa8' : '#ffffff', a * sin(PI * tw / 0.3), i); }); B.embers(g, x, y, R * 2, 90, t, 7, C[0], V.lite ? 5 : 15, a); } });
both(function (big) { K.reg('nostradamus', big, { motion: big ? '헛것을 씌우고 검은 관에 가두기' : '제 모습을 씌우고 물거울 깨기',
  cast: function (c) { open(c).dim(0.4).castPose(NO.v).pose('sink', 0.4, 2).sfx('blink'); if (K.G) K.G.buzz(c, 16); var q = tgt(c); c.q = q; c.ring(q.x, q.y + 0.2, 30, NO.m, { dur: 0.5, w: 2, inv: 1 }); if (big) c.at(c.Z - 0.85, function () { var z = tgt({ ids: [q.id], pos: function (i) { return c.pos(i); }, cx: q.x, cy: q.y }); c.sfx('press'); c.fx('no_coffin', { x: z.x, y: z.y, hit: 0.85, dur: 1.5 }); if (K.G) K.G.buzz(c, [12, 100, 12, 100, 12, 100, 12]); }); },
  beat: function (c, i, L) { var q = tgt(c); if (!i) { c.boom('holy').shake(0.14).stop(0.05).flash(NO.p, 0.05).light(q.x, q.y, 36, NO.m, 0.6, 0.4); if (K.G) K.G.buzz(c, [20, 30, 20]); return; } c.fx('no_after', { x: q.x, y: q.y, big: big, dur: 4.4 }); c.wash(big ? '#4a0814' : '#1c2c7a', 0.3, 0.9); bang(c, true, big ? 'dark' : 'iceBreak', q.x, q.y, big ? NO.r : NO.p, [NO.p, NO.v, big ? NO.r : NO.m], -PI / 2, 3); c.boom('quakeHit'); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); if (!big) c.fx('no_glass', { x: q.x, y: q.y, dur: 1.2 }); else c.wash(NO.k, 0.1, 0.8); } }); });

// ───────── 키르아 ─────────
// 8.9.30 다시 그렸다 (붓은 sk2_gfx.js 의 K.G): 발밑에 전기가 기어 다니는 자리를 먼저 깔고, 박자마다 번개의 길과 할퀸 자국, 자리에 남는 잔상.
//   잔상이 모여든 뒤 화면 위 끝에서 벼락이 떨어지고, 그을린 자리와 묶인 적을 감은 전기가 오래 남는다
var HA = { b: '#58c0ff', d: '#1f4fa8', w: '#f6feff', y: '#fff6a0', k: '#060a18' };
function dart(g, s) { g.beginPath(); g.moveTo(-3, -17); g.quadraticCurveTo(4, -20, 6, -15); g.lineTo(9, -7); g.lineTo(16, -10); g.lineTo(10, -2); g.lineTo(6, 6); g.lineTo(1, 0); g.lineTo(-7, 7); g.lineTo(-10, 5); g.lineTo(-3, -4); g.closePath(); g.fill(); ball(g, g.fillStyle, 4, -21, 5); }      // 달려드는 작은 몸의 그림자
function haNodes(p, x, y, pull) { var N = p.big ? 8 : 5, R = p.big ? 46 : 39, ord = p.big ? [0, 3, 6, 1, 4, 7, 2, 5] : [0, 2, 4, 1, 3], L = [], i, z; for (i = 0; i < N; i++) { z = ord[i] / N * PI * 2 - PI / 2; L.push([x + cos(z) * R * (1 - pull), y + sin(z) * R * 0.66 * (1 - pull), z]); } return L; }
// 자리: 어두워진 바닥과 전기가 기어 다니는 테
X.kind('ha_field', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.15, 0.3), x = q[0], y = q[1] + 6, R = p.big ? 50 : 42, sd = V.calmN ? 3 : Math.floor(el * 16), i, z;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 1.45 * G.out(el * 4), HA.k, 0.6, 0.66); G.ring(g, x, y, R * (1.5 - 0.5 * G.out(el * 3)), HA.b, 0.4, { w: 1.2, sq: 0.66 });
  for (i = 0; i < (V.lite ? 3 : 6); i++) { z = hs(i, sd) * PI * 2; G.bolt(g, x + cos(z) * R, y + sin(z) * R * 0.66, x + cos(z + 0.5) * R * (0.8 + 0.3 * hs(i, sd + 2)), y + sin(z + 0.5) * R * 0.66 * (0.8 + 0.3 * hs(i, sd + 2)), i % 2 ? HA.b : HA.w, 0.7, i + sd, { jit: 3, segs: 4, w: 0.8, fork: 0 }); }
  g.restore();
} });
X.kind('ha_star', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return;
  var q = F(V, p), el = f * p.dur, n = p.at.length - 1, N = p.big ? 8 : 5, i, x = q[0], y = q[1] - 4, a = 1 - u01((el - p.dur + 0.22) * 4.5), fin = el - p.at[n], pull = X.ease(u01((fin + 0.16) / 0.16)), L = haNodes(p, x, y, pull), sd = V.calmN ? 3 : Math.floor(el * 22), hot, fr, al, s;
  g.save(); g.globalAlpha *= a;
  if (fin < 0.1) for (i = 1; i <= N; i++) {      // 번개의 길: 방금 지난 줄은 굵고 밝게, 지난 줄은 가늘게 남는다
    var T0 = i < n ? p.at[i] - 0.05 : p.at[n - 1] + 0.05 * (i - n + 1); if (el < T0) break; var A = L[i - 1], B = L[i % N]; hot = 1 - u01((el - T0) / 0.16);
    G.bolt(g, A[0], A[1], B[0], B[1], HA.b, 0.4 + 0.6 * hot, i + (hot > 0 ? sd : 3), { jit: 5, segs: 6, w: 1 + 1.5 * hot, fork: hot > 0 ? 2 : 0 });
    if (hot > 0) G.streak(g, A[0], A[1], B[0], B[1], 2.6 * hot, HA.w, hot);
    G.flare(g, A[0], A[1], 5 + 6 * hot, HA.y, 0.55 + 0.45 * hot, 0.4);
  }
  for (i = 0; i < n; i++) {      // 자리마다 남는 잔상과, 그 자리에서 할퀸 자국
    if (el < p.at[i] - 0.05 || fin > 0.02) break; fr = el - p.at[i]; al = fr < 0.12 ? 1 : p.big ? max(0.42, 1 - fr * 1.3) : i < n - 1 && el > p.at[i + 1] + 0.03 ? max(0, 0.5 - (el - p.at[i + 1]) * 1.4) : 0.65; if (!(al > 0)) continue;
    s = cos(L[i][2]) > 0 ? -1 : 1; G.glow(g, L[i][0], L[i][1] - 6, 17, HA.b, 0.55 * al);
    at(g, L[i][0], L[i][1] + 4, 0, [s * 0.85, 0.85], function () { g.globalAlpha = a * al; g.fillStyle = HA.k; dart(g); g.save(); g.scale(0.86, 0.88); g.fillStyle = HA.d; dart(g); g.restore(); g.save(); g.scale(0.68, 0.72); g.translate(1, -2); g.fillStyle = fr < 0.12 ? HA.w : HA.b; dart(g); g.restore(); });
    g.globalAlpha = a;
    if (fr >= 0 && fr < 0.22) { G.slash(g, x, y, L[i][2] + PI + (i % 2 ? 0.5 : -0.5), 15, fr / 0.22, i % 2 ? HA.w : HA.b, { arc: 1.9, w: 0.34, dir: i % 2 ? 1 : -1 }); G.hit(g, x, y, 11, fr / 0.22, HA.b, i + 2); if (!V.lite) G.sparks(g, x, y, fr / 0.22, i + 5, HA.y, { n: 5, r: 18, up: 0.4, len: 5 }); }
  }
  if (fin > -0.2 && fin < 0) { G.ring(g, x, y, 10 + 60 * (-fin / 0.2), HA.w, 0.7 * (1 + fin / 0.2), { w: 1.6, sq: 0.8 }); G.glow(g, x, y, 14 + 10 * pull, HA.w, 0.8 * pull); }      // 잔상이 모여든다
  g.restore();
} });
// 벼락: 화면 위 끝에서 떨어진다. 줄기는 떨리며 몇 번 번쩍이고, 맞은 자리에서 빛과 불티가 터진다
X.kind('ha_strike', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = F(V, p), el = f * p.dur, x = q[0], y = q[1] + 2, top = V.cam.y - 12, big = p.big, a = 1 - u01((el - 0.12) / (p.dur - 0.12)), sd = V.calmN ? 3 : Math.floor(el * 24), fl = V.calmN ? 1 : 0.7 + 0.3 * (sd % 2), h = u01(el / 0.5), i;
  G.pillar(g, x, y + 6, (big ? 30 : 20) * (0.4 + 0.6 * a), y - top, HA.b, a * 0.65 * fl);
  G.bolt(g, x + 14, top, x, y, HA.b, a * fl, sd, { jit: 11, segs: 10, w: (big ? 4.6 : 3.2) * (0.5 + 0.5 * a), fork: 3 });
  if (!V.lite) for (i = -1; i <= 1; i += 2) G.bolt(g, x + i * (big ? 30 : 20), top, x + i * 3, y, i < 0 ? HA.w : HA.y, a * 0.7 * fl, sd + 5 + i, { jit: 9, segs: 9, w: big ? 2 : 1.3, fork: 1 });
  if (h < 1) { G.hit(g, x, y - 6, big ? 46 : 34, h, HA.w, 4); G.ring(g, x, y + 4, 12 + (big ? 84 : 58) * G.out(h), HA.b, (1 - h) * (1 - h), { w: 3.2 * (1 - h) + 0.6 }); if (!V.lite) { G.sparks(g, x, y - 4, h, 6, HA.y, { n: 14, r: big ? 56 : 40, up: 0.7, len: 9 }); G.debris(g, x, y + 4, h, 8, '#4a5a78', { n: 8, r: big ? 44 : 32, h: 24, s: 2.6 }); } }
} });
// 그을린 자리: 검게 탄 바닥과 푸른 빛이 새는 금, 떠오르는 빛가루. 천천히 식는다
X.kind('ha_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), hot = 1 - u01(el / 1.4), R = p.big ? 40 : 30;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 2.7, HA.k, 1, 0.6); G.soft(g, x, y, R * 1.9, HA.k, 1, 0.6); G.crack(g, x, y - 4, R * G.out(el * 6), 5, 0.95, HA.b); if (hot < 1) G.crack(g, x, y - 4, R * G.out(el * 6), 5, 0.9 * (1 - hot), null);
  if (hot > 0) { G.pool(g, x, y - 4, R, HA.b, 0.7 * hot); G.embers(g, x, y, R * 1.3, 38, G.t(V, time) * 1.4, 4, HA.w, V.lite ? 4 : 9, hot); }
  G.puff(g, x, y - 2, u01(el / (p.dur - 0.2)), 9, '#c6d0e4', 0.8, { n: 8, r: R * 1.2, s: 11, rise: 18 });
  g.restore();
} });
// 묶인 적: 몸을 감고 튀는 전기 (적을 따라간다)
X.kind('ha_bind', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.5), x = q[0], y = q[1], sd = V.calmN ? 3 : Math.floor(el * 14), i, z, r;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < 2; i++) { g.save(); g.translate(x, y - 3 + i * 6); g.rotate(i ? 0.25 : -0.2); G.ring(g, 0, 0, 10 + sin(el * 9 + i) * 0.8, i ? HA.w : HA.b, 0.7, { w: 1, sq: 0.34 }); g.restore(); }
  for (i = 0; i < (V.lite ? 2 : 3); i++) { z = hs(i, sd) * PI * 2; r = 9 + 6 * hs(i, sd + 1); G.bolt(g, x + cos(z) * r, y - 2 + sin(z) * r, x + cos(z + 1.7) * r, y - 2 + sin(z + 1.7) * r, i ? HA.b : HA.y, 0.85, sd + i, { jit: 3, segs: 4, w: 0.9, fork: 1 }); }
  g.restore();
} });
both(function (big) { K.reg('hannibal', big, { motion: big ? '여덟 잔상을 모아 벼락 치기' : '앞뒤좌우로 번개처럼 옮겨 치기',
  cast: function (c) { open(c).dim(c.Z - 0.4).castPose(HA.b).sfx('zap'); var q = tgt(c), T = c.T, Z = c.Z; c.ha = [];
    c.ha.push(c.fx('ha_field', on(q, { big: big, dur: Z + 0.35 })));
    c.ha.push(c.fx('ha_star', on(q, { at: T, big: big, dur: Z + 0.42 })));
    c.ha.push(c.fx('me_glyph', big ? { x: q.x, y: q.y, txt: '질풍신뢰', T: [T[1], T[3], T[5], Z], cols: [HA.b, HA.b, HA.w, HA.y], sz: 14, last: 1.3, up: 66, dur: Z + 1.4 } : { x: q.x, y: q.y, txt: '신속', T: [T[0], Z], cols: [HA.b, HA.y], sz: 15, last: 1.3, up: 60, dur: Z + 1.3 }));
    c.burst(c.o[0], c.o[1], [HA.b, HA.w], 6, { spd: 60, up: 16, life: 0.3 }).light(c.o[0], c.o[1], 26, HA.b, 0.6, 0.25); K.G.buzz(c, 20); },
  cancel: function (c) { c.haCut = true; (c.ha || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) { var q = tgt(c), G = K.G;
    if (!L) { c.sfx(i % 2 ? 'zap' : 'slash').shake(0.12).stop(0.02).light(q.x, q.y, 26, HA.b, 0.55, 0.15).burst(q.x, q.y - 0.3, [HA.b, HA.w, HA.y], 3, { spd: 70, up: 24, life: 0.3 }); G.buzz(c, 18); if (i === c.T.length - 2) c.at(0.08, function (c2) { if (!c.haCut) { c2.sfx('charge'); G.buzz(c2, [10, 50, 10, 50, 10]); } }); return; }
    if (big) c.ha.push(c.fx('p3_trace', { x: q.x, y: q.y, key: 'p3_dash', zx: 1.16, z: 1.16, cool: 2.6, keep: 0.3, rc: '#bfe8ff', dur: 4 }), c.fx('p3_ha_drums', { x: q.x, y: q.y, c: c, d: 0.05, dur: 3.8 }));
    if (!big) c.ha.push(c.fx('p3_trace', { x: q.x, y: q.y, key: 'p3_dash', cool: 2.2, keep: 0.2, rc: '#bfe8ff', dur: 3.5 }), c.fx('w3_prop', { x: q.x - 3.1, y: q.y, key: 'p3_yoyo', way: 'fall', z: 0.76, dy: 9, gy: 36, tilt: 0.13, gl: '#3aa8ff', gr: 84, hot: 0.18, d: 0.06, dur: 3.24 }), c.fx('w3_prop', { x: q.x + 3.1, y: q.y, key: 'p3_yoyo', way: 'fall', flip: 1, z: 0.76, dy: 9, gy: 36, tilt: -0.13, gl: '#3aa8ff', gr: 84, hot: 0.18, d: 0.12, dur: 3.2 }), c.fx('p3_zap', { x: q.x, y: q.y, c: '#5ac4ff', r: 62, h: 44, dur: 3 }));
    c.fx('ha_strike', on(q, { big: big, dur: big ? 0.8 : 0.62 })); c.fx('ha_scorch', { x: q.x, y: q.y, big: big, dur: 2.3 }); c.fx('ha_bind', on(q, { dur: 2.4 }));
    bang(c, big, 'thunder', q.x, q.y, HA.w, [HA.b, HA.w, HA.y], -PI / 2, 3); c.boom('quakeHit').flash(HA.w, 0.1).wash(HA.b, 0.08, 0.6); G.buzz(c, [80, 40, 150]);
    [0.12, 0.26].forEach(function (t) { c.at(t, function (c2) { if (!c.haCut) c2.flash(HA.w, 0.05).sfx('zap'); }); });      // 벼락이 두 번 더 번쩍인다
    [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c.haCut) c2.shake(0.22 - 0.05 * j); }); }); } }); });

// ───────── 나미 ─────────
var ZH = { r: '#8fd0ff', d: '#2f5fa8', y: '#ffb03a', yl: '#fff0b0', w: '#f4fbff', g: '#ffd84a' };
function cloudAt(p) { return [p.x * 16 + 8, p.y * 16 + 8]; }
// 8.9.32 잔손질 (붓은 K.G): 구름 아래의 그늘과 속 번개의 빛, 빗줄기의 물보라와 젖은 땅, 떨어지는 번개 기둥과 터짐, 부드러운 무지개
X.kind('zh_sky', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var st = stOf(V, p, 'zh_sky'), el = f * p.dur, k, w = null, i; if (!st) return; for (k in V.vu) if (V.vu[k] && V.vu[k].u && V.vu[k].u.pet === st.e.pet && V.vu[k].u.owner === p.tid && !V.vu[k].u.dead) w = V.vu[k]; if (w) { w.alpha = min(w.alpha, 0.02); p.cx = w.x; p.cy = w.y; p.last = el; } if (p.cx == null) return;
  var big = /storm/.test(st.e.pet), a = u01(el * 3) * u01(1 - (el - p.last) * 3), t = V.calmN ? 0 : time, x = p.cx * 16 + 8, y = p.cy * 16 - (big ? 52 : 44), s = big ? 1.5 : 1, act = w && w.u._zh, puff = act && act.a === 'wind' ? 1 : 0; if (K.G) { K.G.soft(g, x, y + (big ? 58 : 50), 40 * s, '#0a1020', 0.5 * a, 0.45); if (!V.calmN && hs(Math.floor(t * 5), 3) > 0.72) K.G.glow(g, x, y + 4, 34 * s, '#ffe08a', 0.6 * a); K.G.soft(g, x, y + 10 * s, 26 * s, '#1a2244', 0.5 * a, 0.5); } else { g.globalAlpha = a * 0.28; ball(g, '#101830', x, y + (big ? 58 : 50), 30 * s, 13 * s); }
  var fl2 = !V.calmN && hs(Math.floor(t * 5), 3) > 0.66; if (K.G) { K.G.soft(g, x, y, 74 * s, '#0a1230', 0.6 * a, 0.7); if (fl2) K.G.glow(g, x, y + 4, 90 * s, '#ffd86a', 0.9 * a); } at(g, x, y + 2 * sin(t * 1.8), 0, [s * (1 + 0.06 * puff + 0.03 * sin(t * 2.6)), s * (1 + 0.12 * puff)], function () { [[-34, 5, 15], [34, 5, 15], [-20, -7, 20], [21, -8, 20], [0, -14, 23], [-12, 8, 18], [13, 8, 18], [0, 4, 21]].forEach(function (b, n) { var c = zhPuff(n & 3); g.globalAlpha = a; stamp(g, c, b[0] - b[2], b[1] - b[2] * 0.9, b[2] * 2, b[2] * 1.75); }); g.globalAlpha = 1; if (K.G && fl2) for (i = 0; i < 3; i++) K.G.bolt(g, -22 + i * 22, 10, -26 + i * 26 + 6 * sin(t * 30), 36, '#ffe08a', a, i + Math.floor(t * 12), { jit: 5, w: 0.9, fork: 1 }); }); g.globalAlpha = 1;
} });
// 8.9.48 에 다시 그렸다: 먹구름은 결이 있는 뭉게구름으로, 장대비와 깊은 웅덩이, 하늘을 쪼개는 굵은 번개, 끝에는 커다란 무지개
function zhPuff(n) { var c = Q.b.cloud && Q.b.cloud(n); return c && bake('zh_puff' + n, 64, 56, function (q) { stamp(q, c, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 56, [0, '#c8d4f0', 0.45, '#6a7cae', 1, '#26305c']); q.fillRect(0, 0, 64, 56); q.globalCompositeOperation = 'destination-in'; stamp(q, c, 0, 0); }); }
X.kind('zh_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.2, 0.4), i, n = V.lite ? 30 : p.big ? 110 : 76, R = p.big ? 104 : 78, t = V.calmN ? 0.2 : el; if (!B) return; B.soft(g, x, y + 4, R * 1.5, '#061428', 0.6 * a, 0.62); B.glow(g, x, y + 4, R * 1.1, ZH.r, 0.35 * a, 0.6); g.lineCap = 'round'; for (i = 0; i < n; i++) { var v = (t * 2.6 + hs(i, 3)) % 1, Y1 = y + 4 + (hs(i, 7) - 0.5) * R * 1.1, X0 = x + (hs(i, 5) * 2 - 1) * R - 20 * v, Y0 = Y1 - 120 * (1 - v); if (Y0 < y - (p.big ? 34 : 44)) continue; g.globalAlpha = a * 0.75; g.strokeStyle = i % 3 ? '#8fd0ff' : '#ffffff'; g.lineWidth = 1 + 0.9 * hs(i, 8); g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + 3, Y0 - 20); g.stroke(); if (v > 0.86) { g.beginPath(); g.ellipse(X0, Y1, (v - 0.86) * 80, (v - 0.86) * 34, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1; } });
X.kind('zh_puddle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.4) / 1.4), i, k, R = p.big ? 96 : 70, t = V.calmN ? 0 : time, N = p.big ? 9 : 7; if (!B) return; y += 6; for (k = 0; k < N; k++) { var z0 = k * 2.4 + 0.5, r0 = R * Math.sqrt((k + 0.3) / N), cx = x + cos(z0) * r0, cy = y + sin(z0) * r0 * 0.6, w = (15 + 15 * hs(k, 5)) * B.out(u01((el - k * 0.1) / 1.4)); if (w < 1) continue; [['#c8e4f4', 1.5], ['#12305c', 0], ['#2c66b0', -2.6], ['#5aa4e4', -9]].forEach(function (C, n) { g.globalAlpha = a * (n > 2 ? 0.7 : 0.95); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 36; i++) { var z = i / 36 * PI * 2, m = max(0, w + C[1]) * (0.84 + 0.12 * sin(z * 3 + k) + 0.06 * sin(z * 5 + k * 2)); g.lineTo(cx + cos(z) * m, cy + sin(z) * m * 0.5); } g.fill(); }); g.globalAlpha = a * 0.75; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx - w * 0.3, cy - w * 0.17, w * 0.26, 1.3, 0, 0, 7); g.fill(); var rq = (t * 0.7 + hs(k, 7)) % 1; B.ring(g, cx, cy, w * (0.15 + 0.7 * rq), '#ffffff', (1 - rq) * 0.8 * a, { w: 1.5, sq: 0.45, core: false }); } g.globalAlpha = 1; } });
X.kind('zh_wind_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i, u = out(f * 1.4); if (!B) return; for (i = 0; i < 7; i++) { var z = i * PI / 3.5 + 0.3 + f * 2, P = [], k; for (k = 0; k <= 16; k++) { var t = k / 16, r = (16 + 92 * u) * (0.35 + 0.65 * t), w = z + t * 1.5; P.push([x + cos(w) * r, y + sin(w) * r * 0.62]); } [['#2f5fa8', 9], [ZH.r, 6.4], ['#ffffff', 2.4]].forEach(function (C) { g.globalAlpha = (1 - f) * 0.9; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * sin(PI * v); }); }); } g.globalAlpha = 1; B.ring(g, x, y + 4, 12 + 110 * u, '#ffffff', 1 - f, { w: 6 * (1 - f) + 0.5, sq: 0.6 }); B.drift(g, x, y + 10, 200, 90, f * 3, 4, ['#8fe06a', '#4fae5a', '#d8f0a0'], V.lite ? 6 : 20, 1 - f, { s: 2.8, fall: 0.2, sway: 16 }); } });
X.kind('zh_bolt_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, a = 1 - u01((f - 0.3) * 1.5), sd = V.calmN ? 4 : Math.floor(f * 12) + 3, i; if (!B) return; B.pillar(g, x + 3, y + 6, 16 * a, 190, '#ffd24a', a); for (i = 0; i < 3; i++) B.bolt(g, x - 6 + i * 6, y - 64, x + 4, y + 6, i ? '#ffb83a' : '#ffe890', a, sd + i * 4, { jit: 11, segs: 9, w: i ? 1.2 : 2.6, fork: 1 }); for (i = 0; i < 6; i++) { var z = i * 1.05; B.bolt(g, x + 4, y + 5, x + 4 + cos(z) * 64 * out(f * 4), y + 5 + sin(z) * 38 * out(f * 4), '#ffe08a', a, sd + i, { jit: 6, w: 1.9, fork: 1 }); } B.hit(g, x + 4, y + 2, 50, f * 1.6, '#ffd24a', 3); B.ring(g, x + 4, y + 6, 10 + 74 * B.out(f), '#fff6d0', 1 - f, { w: 6 * (1 - f) + 0.5, sq: 0.58 }); if (!V.lite) B.sparks(g, x + 4, y + 2, f, 5, '#fff0b0', { n: 20, r: 74, up: 0.8, len: 11 }); } });
X.kind('zh_fork_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, a = 1 - u01((f - 0.35) * 1.6), sd = V.calmN ? 4 : Math.floor(f * 12) + 3, i; if (!B) return; for (i = 0; i < 5; i++) { var z = i * 1.256 + 0.4, X1 = x + cos(z) * 72, Y1 = y + 5 + sin(z) * 42; B.pillar(g, X1, Y1, 12 * a, 200, '#ffd24a', a * 0.5); B.bolt(g, x + (i - 2) * 26, y - 40, X1, Y1, '#ffe08a', a, sd + i * 3, { jit: 12, segs: 9, w: 2, fork: 1 }); B.bolt(g, x + (i - 2) * 26, y - 40, X1, Y1, '#ffa82a', a * 0.8, sd + i * 5 + 1, { jit: 16, segs: 8, w: 1, fork: 0 }); B.bolt(g, X1, Y1, x + cos(z + 1.256) * 72, y + 5 + sin(z + 1.256) * 42, ZH.r, a, sd + i, { jit: 7, w: 1.2, fork: 0 }); B.hit(g, X1, Y1, 24, f * 1.8, '#ffd24a', i); } B.ring(g, x, y + 6, 16 + 116 * B.out(f), '#fff6d0', 1 - f, { w: 9 * (1 - f) + 0.5, sq: 0.6 }); } });
X.kind('zh_bow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.4, 0.7) * (p.k || 1), gr = X.ease(u01(el / 0.7)), R = 124, C = ['#ff5a5a', '#ffa03a', '#ffe04a', '#5ad06a', '#4aa8ff', '#9a6aff'], i; if (!B) return; B.glow(g, x, y - 20, 150, '#fff4c0', 0.35 * a); g.lineCap = 'butt'; for (i = 0; i < 6; i++) { g.globalAlpha = a * 0.66; g.strokeStyle = C[i]; g.lineWidth = 7.4; g.beginPath(); g.arc(x, y + 12, R - i * 7, PI, PI + PI * gr); g.stroke(); } g.globalAlpha = a * 0.7; g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y + 12, R + 2, PI * 1.06, PI + min(PI * gr, PI * 0.5)); g.stroke(); g.globalAlpha = 1; B.embers(g, x, y + 10, 230, 120, time * 0.6, 5, '#fff6d0', V.lite ? 5 : 15, a); } });
both(function (big) { K.reg('zhenghe', big, { motion: big ? '큰 구름으로 비바람과 번개 부르기' : '먹구름을 띄워 비와 번개 시키기',
  cast: function (c) { open(c).dim(1.1).castPose(ZH.r).pose('spin', 0.4, 2).sfx('wind'); if (K.G) K.G.buzz(c, 16); c.ring(c.cx, c.cy + 0.3, big ? 56 : 40, ZH.r, { dur: 0.5, inv: true }); for (var i = 0; i < 6; i++) (function (i) { c.at(i * 0.06, function () { c.fx('orb', { x: c.ux, y: c.uy - 0.8, x1: c.cx, y1: c.cy - 1.6, h: 16 + i * 5, head: i % 2 ? 'ember' : 'ice', s: 3, dur: 0.38 }); }); })(i); },
  beat: function (c) { c.boom('water').shake(0.2).stop(0.03).light(c.cx, c.cy, 40, ZH.r, 0.5, 0.4); if (K.G) K.G.buzz(c, [30, 30, 50]); c.fx('zh_rain', { x: c.cx, y: c.cy, big: big, dur: big ? 2 : 1.8 }); c.fx('zh_puddle', { x: c.cx, y: c.cy, big: big, dur: (big ? 9 : 7) + 1.6 }); c.at(big ? 1.3 : 1.2, function () { c.fx('zh_bow', { x: c.cx, y: c.cy, k: 0.42, dur: big ? 3.5 : 6 }); }); c.at(big ? 4.2 : 6.6, function () { c.fx('zh_bow', { x: c.cx, y: c.cy, dur: big ? 2 : 2.2 }); }); c.burst(c.ux, c.uy - 0.5, [ZH.g, ZH.y], 8, { spd: 40, up: 60, life: 0.7, grav: 140 }).sfx('coinLand'); } }); });

// ───────── 이시다 ─────────
var WT = { k: '#111a49', d: '#254cb5', b: '#399bff', p: '#64efff', w: '#f4ffff', y: '#ffda79' };
// 8.9.48: 점으로 찍은 활과 화살을 거두고 빛으로 벼린 활로 다시 그렸다. 조각 이름과 칸, 박자는 그대로다
// 빛의 활 (90×190, 줌통이 (62,95) 오른쪽으로 불룩): 깊은 남빛 몸에 밝은 날 세 겹, 바깥으로 돋은 얼음 같은 깃날
function wtBowArt(big) { return bake('wt_bow' + (big ? 1 : 0), 90, 190, function (q) { var s, i, k; function arc(c, w, dx) { q.strokeStyle = c; q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.moveTo(8, 6); q.bezierCurveTo(44 + dx, 26, 70 + dx, 62, 62 + dx, 95); q.bezierCurveTo(70 + dx, 128, 44 + dx, 164, 8, 184); q.stroke(); }
  for (s = -1; s <= 1; s += 2) for (i = 0; i < (big ? 8 : 5); i++) { k = (i + 1) / (big ? 9 : 6); var y = 95 + s * (14 + 66 * k), x = 66 - 34 * k * k, l = (big ? 30 : 20) * sin(PI * (0.25 + 0.6 * k)); q.fillStyle = '#12307a'; q.beginPath(); q.moveTo(x - 3, y - 6); q.lineTo(x + l + 1, y + s * l * 0.55); q.lineTo(x - 5, y + 7); q.fill(); q.fillStyle = grad(q, x, 0, x + l, 0, [0, '#2a7af0', 0.6, '#8fe4ff', 1, '#ffffff']); q.beginPath(); q.moveTo(x - 2, y - 4.4); q.lineTo(x + l - 2, y + s * l * 0.52); q.lineTo(x - 3, y + 5); q.fill(); }
  arc('#0c1c56', 13, 0); arc('#1f55c8', 10, 0); arc('#48b0ff', 6, 1); arc('#c8f6ff', 2.6, 2.4); arc('#ffffff', 1, 3); [95].forEach(function (y) { q.fillStyle = '#0c1c56'; q.fillRect(54, y - 13, 17, 26); q.fillStyle = grad(q, 55, 0, 70, 0, [0, '#8a5a14', 0.4, '#ffe08a', 1, '#c88a24']); q.fillRect(55.4, y - 11.6, 14.2, 23.2); q.fillStyle = '#0c1c56'; for (i = 0; i < 5; i++) q.fillRect(55.4, y - 9 + i * 4.4, 14.2, 1.1); }); }); }
// 빛의 화살 (110×24, 촉이 오른쪽)
function wtArrow(g, len, r) { var im = bake('wt_arrow', 110, 24, function (q) { q.fillStyle = '#12307a'; q.beginPath(); q.moveTo(0, 12); q.lineTo(20, 9.4); q.lineTo(84, 9.6); q.lineTo(80, 2); q.lineTo(109, 12); q.lineTo(80, 22); q.lineTo(84, 14.4); q.lineTo(20, 14.6); q.fill(); q.fillStyle = grad(q, 0, 0, 110, 0, [0, '#2a7af000', 0.3, '#3fa0ff', 0.75, '#a8f0ff', 1, '#ffffff']); q.beginPath(); q.moveTo(0, 12); q.lineTo(20, 10.6); q.lineTo(86, 10.8); q.lineTo(83.4, 4.4); q.lineTo(106, 12); q.lineTo(83.4, 19.6); q.lineTo(86, 13.2); q.lineTo(20, 13.4); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(20, 12); q.lineTo(106, 12); q.lineTo(85, 8); q.lineTo(88, 11.4); q.fill(); [-1, 1].forEach(function (s) { q.fillStyle = '#5fc4ff'; q.beginPath(); q.moveTo(8, 12); q.lineTo(2, 12 + s * 8); q.lineTo(20, 12 + s * 8); q.lineTo(27, 12); q.fill(); q.fillStyle = '#e4fbff'; q.beginPath(); q.moveTo(10, 12); q.lineTo(6, 12 + s * 5); q.lineTo(18, 12 + s * 5); q.lineTo(24, 12); q.fill(); }); }); if (K.G) K.G.streak(g, -len * 1.5, 0, 0, 0, r * 1.7, WT.b, 0.7); stamp(g, im, -len, -len * 0.045 * r - 1, len * 1.02, len * 0.09 * r + 2); }
function wtGlint(g, x, y, r, c) { if (K.G && r > 0.5) K.G.flare(g, x, y, r * 2.2, c, g.globalAlpha, 0); }
X.kind('wt_bow', { L: 1, ink: true, draw: function (g, p, f, time, V) { var S = p.seq, B = K.G; if (S.cancel || !B) return; var o = F(V, p), q = F(V, S), dx = q[0] - o[0], dy = q[1] - o[1], D = Math.sqrt(dx * dx + dy * dy), el = f * p.dur, a = env(el, p.dur, 0.13, 0.3), big = p.big, calm = V.calmN, fin = big && el > p.last - 0.47, b = el - (fin ? p.last : p.hit), pull = calm ? 0.6 : u01((b + 0.44) * 3.4) * u01(-b * 9), rap = !calm && !fin && b > 0.05 ? 0.5 + 0.5 * sin(el * 74) : 0, op = B.back(u01(el / 0.26)), H = (big ? 92 : 72) * (fin ? 1.18 : 1), t = calm ? 0 : el;
  frame(g, o[0], o[1] - 7, Math.atan2(dy, dx), function () { var w = H * 90 / 190, back = -4 - 20 * pull - 5 * rap, bx = 16 - w * 62 / 90; B.glow(g, 14, 0, H * 0.8, WT.b, 0.5 * a); g.globalAlpha = a; g.save(); g.scale(op, op); g.save(); g.globalCompositeOperation = 'lighter'; [['#3a9aff', 3.4, 0.5], ['#ffffff', 1, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); g.moveTo(bx + w * 0.09, -H * 0.47); g.lineTo(back, 0); g.lineTo(bx + w * 0.09, H * 0.47); g.stroke(); }); g.restore(); g.globalAlpha = a; g.save(); g.scale(1 + 0.05 * pull, 1 - 0.07 * pull - 0.02 * rap); stamp(g, wtBowArt(big), bx, -H / 2, w, H); g.restore(); g.restore();
    if (fin && b < 0) { for (var i = 0; i < 9; i++) { var v = 1 - ((t * 2.4 + i / 9) % 1), z = i * 2.4; B.streak(g, 20 + cos(z) * 80 * v, sin(z) * 80 * v, 20 + cos(z) * 66 * v, sin(z) * 66 * v, 2, WT.p, 1 - v); } B.orb(g, 20, 0, 7 + 9 * pull, WT.b, a); }
    if (b < 0 && (!S.first || fin) && !S.done) { var len = fin ? 84 : 58, fl = calm ? 0 : u01(1 + b * 6); fl *= fl; g.save(); g.globalAlpha = a * u01((b + 0.47) * 8); g.translate((back + len) * (1 - fl) + D * fl, 0); wtArrow(g, len, fin ? 4.6 : 3); g.restore(); }
    if (rap) B.flare(g, 24, 0, 10 + 16 * rap, WT.p, a * 0.9, t * 9); }); } });
// 연사: 화살마다 휘어 날아가 꽂히고, 맞은 자리에서 빛살이 십자로 튄다
X.kind('wt_volley', { L: 1, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'wt_volley'), q = F(V, p), i, j, B = K.G, lean = V.lite || V.calmN; if (!st || !st.log || !V.sim || !B) return;
  for (i = 0; i < st.log.length; i++) { var lg = st.log[i], b = (V.sim.t - lg[3]) / (lean ? 0.24 : 0.42); if (b < 0 || b >= 1) continue; var v = V.vu[lg[0]], x = (v ? v.x : lg[1]) * 16 + 8 + (hs(i, 5) - 0.5) * 9, y = (v ? v.y : lg[2]) * 16 - 3 + (hs(i, 6) - 0.5) * 9, dx = x - q[0], dy = y - q[1] + 7, D = Math.sqrt(dx * dx + dy * dy) || 1, bend = (i % 2 ? 1 : -1) * (16 + hs(i, 3) * 34), P = [], n = lean ? 6 : 12; for (j = 0; j <= n; j++) { var t = 1 - (1 - j / n) * (1 - b) * 0.9, k = bend * sin(t * PI) / D; P.push([x - (1 - t) * dx - dy * k, y - (1 - t) * dy + dx * k]); }
    g.save(); g.globalCompositeOperation = 'lighter'; [['#1f5ce0', 5.5, 0.35], ['#4ab4ff', 2.8, 0.9], ['#f4ffff', 1.1, 1]].forEach(function (C) { g.globalAlpha = (1 - b * b) * C[2]; g.fillStyle = C[0]; band(g, P, function (u) { return C[1] * u; }); }); g.restore(); B.ring(g, x, y, 4 + 17 * b, WT.p, (1 - b) * 0.8, { w: 1.8, sq: 0.9 }); B.flare(g, x, y, 17 * (1 - b) + 2, WT.b, (1 - b) * 0.8, hs(i, 4)); if (!lean) B.sparks(g, x, y, b, i, WT.p, { n: 5, r: 26, up: 0.3, len: 7 }); } g.globalAlpha = 1; } });
// 땅에 그리는 빛의 별: 다섯 꼭짓점에 빛 화살이 꽂혀 서고 선이 이어지며 안의 적을 가둔다
X.kind('wt_star', { L: 0, ink: true, draw: function (g, p, f, time, V) { if (p.seq.cancel || !K.G) return; var B = K.G, q = F(V, p.seq), el = f * p.dur, i, x = q[0], y = q[1] + 6, a = env(el, p.dur, 0.09, 0.9), t = V.calmN ? 0 : time, R = 54, P = []; B.soft(g, x, y, 84, '#050c2a', 0.6 * a, 0.64); B.glow(g, x, y, 70, WT.b, (0.4 + 0.12 * sin(t * 6)) * a, 0.62);
  for (i = 0; i < 5; i++) { var z = i * PI * 0.8 - PI / 2; P.push([x + cos(z) * R, y + sin(z) * R * 0.64]); } g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 5; i++) { var k = V.calmN ? 1 : u01(el * 11 - i), A = P[i], C = P[(i + 1) % 5]; if (!k) break; [['#1f5ce0', 9, 0.35], ['#4ab4ff', 3.6, 0.9], ['#f4ffff', 1.2, 1]].forEach(function (S2) { g.globalAlpha = a * S2[2]; g.strokeStyle = S2[0]; g.lineWidth = S2[1]; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k); g.stroke(); }); } g.restore(); B.ring(g, x, y, R * u01(el * 5), WT.p, 0.8 * a, { w: 1.8, sq: 0.64 });
  for (i = 0; i < 5; i++) { var e = u01(el * 11 - i); if (!e) continue; var h = 120 * (1 - e * e); B.pillar(g, P[i][0], P[i][1], 6, 60 + 14 * sin(t * 7 + i), WT.b, 0.7 * a); g.save(); g.globalAlpha = a; g.translate(P[i][0], P[i][1] + 1 - h); g.rotate(PI / 2); wtArrow(g, 36, 3); g.restore(); } } });
// 굵은 한 발: 과녁을 꿰뚫고 화면 끝까지 빛길을 낸다. 꿰뚫린 자리에서 네 갈래 빛이 하늘과 땅으로 길게 선다
function wtLast(g, p, f, time, V) { var B = K.G, el = f * p.dur, q = F(V, p), dx = q[0] - p.ux, dy = q[1] - 7 - p.uy, an = Math.atan2(dy, dx), D = Math.sqrt(dx * dx + dy * dy), a = 1 - u01(el / p.dur), k = B && B.out(el / 0.12), i, x = q[0], y = q[1] - 7; if (!B) return; if (!p.rain) frame(g, x, y, an, function () { var w = 15 * (1 - u01(el / 0.55)); if (w > 0.3) { B.streak(g, -D, 0, 220 * k, 0, w * 1.3, WT.b, 0.9); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = '#ffffff'; lens(g, -D, 230 * k, w * 0.5); g.fill(); g.restore(); } if (el < 0.3) { g.save(); g.globalAlpha = 1 - el / 0.3; g.translate(40 + 180 * k, 0); wtArrow(g, 92, 5); g.restore(); } for (i = 0; i < 4; i++) { var e = u01((el - i * 0.05) / 0.45); if (e <= 0 || e >= 1) continue; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i % 2 ? WT.b : '#eafcff'; g.globalAlpha = 1 - e; g.lineWidth = 5 * (1 - e) + 0.5; g.beginPath(); g.ellipse(10 + i * 26, 0, 7 + 7 * e, 16 + 44 * e, 0, 0, 7); g.stroke(); g.restore(); } });
  if (el < 0.12) B.glow(g, x, y, 84, '#ffffff', 1 - el / 0.12); B.glow(g, x, y, 90, WT.b, 0.7 * a * a); g.save(); g.globalCompositeOperation = 'lighter'; var l1 = 250 * B.out(el / 0.2), w1 = 13 * (1 - u01(el / 0.95)); [[WT.b, 1.9, 0.5], [WT.p, 1, 0.9], ['#ffffff', 0.45, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; at(g, x, y, 0, 1, function () { lens(g, -l1 * 0.42, l1 * 0.42, w1 * C[1] * 0.7); g.fill(); g.rotate(-PI / 2); lens(g, -l1 * 0.35, l1, w1 * C[1]); g.fill(); }); }); g.restore();
  B.ring(g, x, y + 12, 14 + 100 * B.out(el / 0.7), WT.p, (1 - u01(el / 0.7)), { w: 6 * (1 - u01(el / 0.7)) + 0.4, sq: 0.5 }); B.hit(g, x, y, 36, u01(el / 0.5), WT.b, 3); if (!V.lite) B.sparks(g, x, y, u01(el / p.dur), 5, WT.p, { n: 30, r: 110, up: 0.7, len: 13, w: 1.8 }); }
X.kind('wt_last', { L: 1, ink: true, draw: wtLast }); X.kind('wt_burst', { L: 1, ink: true, draw: wtLast });
// 여운 (바닥): 꽂혀 남은 빛 화살들이 숲처럼 서서 하나씩 빛가루로 풀린다
X.kind('wt_rest', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 0.8) / 0.8), t = V.calmN ? 0 : time, n = V.lite ? 7 : p.big ? 16 : 12, i; if (!B) return; y += 6; B.soft(g, x, y, 70, '#050c2a', 0.6 * a, 0.62); B.glow(g, x, y, 62, WT.b, 0.5 * a * (1 - 0.6 * f), 0.62); B.ring(g, x, y, 50 * B.out(el / 0.3), WT.b, 0.6 * a * (1 - f), { w: 1.8, sq: 0.62 });
  for (i = 0; i < n; i++) { var z = i * 2.4, r = 8 + 46 * Math.sqrt((i + 0.5) / n), soft = 1 - 0.7 * u01((el - 1.5) / 0.7), e = u01((el - 0.018 * i) / 0.12), px = x + cos(z) * r, py = y + sin(z) * r * 0.6, die = u01((el - (1.2 + (p.dur - 2) * hs(i, 3))) / 0.6), an = PI / 2 + (hs(i, 4) - 0.5) * 0.7, h = 160 * (1 - e * e); if (!e) continue; B.soft(g, px, py, 7, '#02061a', 0.6 * a * (1 - die), 0.4); g.save(); g.globalAlpha = a * (1 - die) * soft; g.translate(px - cos(an) * h, py - sin(an) * h); g.rotate(an); wtArrow(g, 30 + 10 * hs(i, 5), 2.6); g.restore(); if (die > 0 && die < 1 && !V.lite) B.sparks(g, px, py - 14, die, i, WT.p, { n: 7, r: 18, grav: -20, up: 1, len: 4 }); }
  if (!V.lite) B.embers(g, x, y + 4, 110, 100, t, 6, WT.p, 14, a * (1 - f * 0.5)); } });
// 마지막 화살 뒤에 서는 세상. 기본: 다섯 꼭짓점에 은빛 통이 꽂히고 빛의 장막이 선다. 각성: 밤하늘에 거대한 빛의 활이 걸려 별비를 쏟는다
function wtTube() { return bake('f1wt_tube', 26, 64, function (q) { q.fillStyle = '#0a1a3a'; q.beginPath(); q.moveTo(5, 4); q.quadraticCurveTo(13, -2, 21, 4); q.lineTo(20, 52); q.lineTo(13, 63); q.lineTo(6, 52); q.fill(); q.fillStyle = grad(q, 6, 0, 20, 0, [0, '#8aa4cc', 0.35, '#ffffff', 0.6, '#b8cce8', 1, '#4a6494']); q.beginPath(); q.moveTo(7, 5); q.quadraticCurveTo(13, 1, 19, 5); q.lineTo(18, 51); q.lineTo(13, 60); q.lineTo(8, 51); q.fill(); q.fillStyle = '#0a1a3a'; q.fillRect(5, 15, 16, 3); q.fillRect(5, 36, 16, 3); q.fillStyle = '#5ad0ff'; q.fillRect(11, 20, 4, 14); q.fillStyle = '#ffffff'; q.fillRect(12, 21, 1.6, 12); }); }
function wtBow() { return bake('f1wt_sky', 280, 150, function (q) { var i, k, P = [], u; q.translate(140, 140); q.globalCompositeOperation = 'lighter'; for (i = 0; i <= 40; i++) { u = i / 20 - 1; P.push([u * 126, -98 + 92 * Math.pow(Math.abs(u), 2.2) - 16 * Math.exp(-u * u * 60)]); } [['rgba(40,110,255,0.22)', 26], ['rgba(70,160,255,0.5)', 14], ['#8adcff', 7], ['#ffffff', 2.6]].forEach(function (C) { q.strokeStyle = q.fillStyle = C[0]; for (k = 1; k < 41; k++) { q.lineWidth = C[1] * (1.1 - 0.75 * Math.abs(k / 20 - 1)); q.beginPath(); q.moveTo(P[k - 1][0], P[k - 1][1]); q.lineTo(P[k][0], P[k][1]); q.stroke(); } }); for (k = -3; k <= 3; k++) { if (!k) continue; u = k / 4; q.fillStyle = '#7ad0ff'; q.beginPath(); q.moveTo(u * 126 - 7, -94 + 92 * Math.pow(Math.abs(u), 2.2)); q.lineTo(u * 138, -122 + 84 * Math.pow(Math.abs(u), 2)); q.lineTo(u * 126 + 7, -92 + 92 * Math.pow(Math.abs(u), 2.2)); q.fill(); } q.strokeStyle = '#d8f4ff'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(P[0][0], P[0][1]); q.lineTo(0, 2); q.lineTo(P[40][0], P[40][1]); q.stroke(); }); }
X.kind('f1wt_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0 : el, big = p.big, R = big ? 104 : 92, k = V.calmN ? 1 : out(u01(el / 0.4)), P = [], i, e, h, u; if (!B) return; y += 6;
  B.soft(g, x, y, R * 1.4, '#04102e', 0.62 * a, 0.6); for (i = 0; i < 5; i++) { e = -PI / 2 + i * PI * 0.4; P.push([x + cos(e) * R * k, y + sin(e) * R * 0.56 * k]); }
  B.ring(g, x, y, R * k, WT.b, 0.9 * a, { w: 3, sq: 0.56 }); B.ring(g, x, y, R * 0.84 * k, '#ffffff', 0.5 * a, { w: 1, sq: 0.56 }); for (i = 0; i < 5; i++) { e = P[(i + 2) % 5]; B.streak(g, P[i][0], P[i][1], e[0], e[1], 2.4, WT.b, 0.9 * a); B.streak(g, e[0], e[1], P[i][0], P[i][1], 2.4, '#bfeaff', 0.7 * a); }
  if (big) { B.glow(g, x, y - 80, 130, '#2a7aff', 0.5 * a, 0.7); prop(g, wtBow(), x, y - 26 - 8 * (1 - k), k * 0.7, k * 0.72, a * (0.9 + 0.1 * sin(t * 4))); u = (t * 0.7) % 1; B.streak(g, x, y - 30 - 110 * u, x, y - 80 - 110 * u, 5, '#ffffff', a * (1 - u)); for (i = 0; i < (V.lite ? 7 : 16); i++) { u = (t * 0.9 + hs(i, 2)) % 1; e = x + (hs(i, 3) - 0.5) * 210; h = y + (hs(i, 4) - 0.5) * 90; B.streak(g, e + 14 * (1 - u), h - 190 * (1 - u), e + 14 * (1 - u) + 3, h - 190 * (1 - u) - 34, 2.6, i % 3 ? '#8adcff' : '#ffffff', a * u01(u * 4)); if (u > 0.86) B.flare(g, e, h, 13, '#dff6ff', (1 - u) * 7 * a); } }      // 별비
  P.map(function (q, i) { return [q[0], q[1], i]; }).sort(function (c, d) { return c[1] - d[1]; }).forEach(function (q) { i = q[2]; e = V.calmN ? 1 : u01((el - 0.05 - i * 0.07) / 0.16); if (e <= 0) return; h = (big ? 96 : 138) * out(u01((el - 0.2 - i * 0.07) / 0.35)); B.pillar(g, q[0], q[1], big ? 20 : 26, h, '#4ab0ff', a * (0.75 + 0.2 * sin(t * 5 + i))); B.glow(g, q[0], q[1], 26, WT.b, 0.8 * a, 0.5); prop(g, wtTube(), q[0], q[1] + 7 - 110 * (1 - e) * (1 - e), 0.84, 0.84, a); });
  if (!V.lite) B.embers(g, x, y, 210, 130, t, 7, '#8adcff', 16, a); } });
both(function (big) { K.reg('williamtell', big, { motion: big ? '빛의 별에 가두고 굵은 한 발' : '빛의 활로 화살을 한 점에 모으기',
  cast: function (c) { open(c).dim(c.Z + 0.4).castPose(WT.b).sfx('charge'); var q = tgt(c); c.wt = on(q, {});
    c.fx('wt_bow', on({ id: c.u.id, x: c.ux, y: c.uy }, { seq: c.wt, big: big, hit: c.T[0], last: c.Z, dur: big ? c.Z + 0.25 : 2 }));
    if (big) c.fx('wt_star', { x: q.x, y: q.y, seq: c.wt, dur: c.T[0] + 1.13 }); },
  cancel: function (c) { if (c.wt) c.wt.cancel = true; },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 var q = tgt(c); c.boom('arrow').shake(0.16);
    if (i) { c.wt.done = true; bang(c, true, 'thunder', q.x, q.y, WT.w, [WT.b, WT.w, WT.p], c.ang, 1); c.fx('wt_last', on(q, { ux: c.ux * 16 + 8, uy: c.uy * 16 - 3, dur: 1.1 })); c.fx('wt_rest', { x: q.x, y: q.y, big: 1, dur: 4.4 }); c.fx('f1wt_world', { x: q.x, y: q.y, big: 1, dur: 4.4 }); c.wash('#0c2c8a', 0.36, 1.1); c.boom('quakeHit').stop(0.06); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); }
    else { c.wt.first = true; c.burst(q.x, q.y - 0.3, [WT.b, WT.w], 6, { spd: 60, up: 20, life: 0.35 }); c.light(q.x, q.y, 40, WT.p, 0.7, 1.2); for (var k = 1; k < 7; k++) c.at(k * 0.17, function () { if (!c.wt.cancel) c.sfx('arrow').shake(0.08); }); if (!big) c.at(1.1, function (c2) { if (c.wt.cancel) return; c2.fx('wt_burst', on(q, { ux: c.ux * 16 + 8, uy: c.uy * 16 - 3, rain: 1, dur: 1 })); c2.fx('wt_rest', { x: q.x, y: q.y, dur: 4.2 }); c2.fx('f1wt_world', { x: q.x, y: q.y, dur: 4.2 }); c2.wash('#0c2c8a', 0.3, 0.9).boom('quakeHit').shake(0.3).stop(0.05); if (K.G) K.G.buzz(c, [70, 40, 130]); }); }
  } }); });

// ───────── 오리히메 ─────────
var HI = { a: '#ffb347', d: '#b8641a', w: '#fff8e0', p: '#ffdf9a', b: '#7fd0ff' };
// 8.9.48 에 다시 그렸다: 꽃잎 날개를 단 빛 요정들이 귤빛 막을 펼치고, 그 아래 땅에서 커다란 시계가 거꾸로 돈다. 흩어졌던 빛가루가 아군에게 되돌아와 붙는다
function hiFairy(c2) { return bake('hi_fairy' + (c2 ? 1 : 0), 64, 52, function (q) { var s, i, A = c2 ? ['#123a6a', '#3f9fe0', '#a8e4ff', '#ffffff'] : ['#6a2c04', '#f08a1c', '#ffcf6a', '#fff8e0']; q.translate(32, 27); for (s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) { q.save(); q.scale(s, 1); q.rotate([-0.75, -0.15, 0.5][i]); [[A[0], 1.12], [A[1], 1], [A[2], 0.72], [A[3], 0.36]].forEach(function (C) { var l = [28, 24, 16][i] * C[1], w = [7.4, 6, 4.6][i] * C[1]; q.fillStyle = C[0]; q.beginPath(); q.moveTo(2, 0); q.quadraticCurveTo(l * 0.5, -w * 1.5, l, 0); q.quadraticCurveTo(l * 0.5, w, 2, 0); q.fill(); }); q.restore(); } q.fillStyle = A[0]; q.beginPath(); q.ellipse(0, 1, 5.4, 9, 0, 0, 7); q.fill(); q.fillStyle = A[2]; q.beginPath(); q.ellipse(0, 1, 4.2, 7.8, 0, 0, 7); q.fill(); q.fillStyle = A[3]; q.beginPath(); q.ellipse(-0.8, -1, 2, 4.6, 0, 0, 7); q.fill(); }); }
// 땅에 깔리는 시계 (200×200): 눈금 예순, 굵은 눈금 열둘, 꽃잎 여섯 무늬
function hiDial() { return bake('hi_dial', 200, 200, function (q) { var i, gr; q.translate(100, 100); gr = q.createRadialGradient(0, 0, 20, 0, 0, 98); gr.addColorStop(0, '#ffb34738'); gr.addColorStop(0.75, '#ff9a2c50'); gr.addColorStop(0.96, '#ff8a1c30'); gr.addColorStop(1, '#ff8a1c00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 98, 0, 7); q.fill(); q.globalCompositeOperation = 'lighter'; [[92, 4.4, '#ff9a2c90'], [92, 1.8, '#fff0c0'], [80, 1, '#ffc060'], [50, 1.4, '#ffb04a'], [22, 1.2, '#ffe0a0']].forEach(function (R) { q.strokeStyle = R[2]; q.lineWidth = R[1]; q.beginPath(); q.arc(0, 0, R[0], 0, 7); q.stroke(); }); for (i = 0; i < 60; i++) { q.save(); q.rotate(i * PI / 30); q.fillStyle = i % 5 ? '#ffc870' : '#fff8e0'; q.fillRect(i % 5 ? 84 : 78, i % 5 ? -0.5 : -1.5, i % 5 ? 7 : 13, i % 5 ? 1 : 3); q.restore(); } for (i = 0; i < 6; i++) { q.save(); q.rotate(i * PI / 3 - PI / 2); q.strokeStyle = '#ffd080'; q.lineWidth = 1.5; q.fillStyle = '#ffb04a30'; q.beginPath(); q.moveTo(22, 0); q.quadraticCurveTo(38, -15, 72, 0); q.quadraticCurveTo(38, 15, 22, 0); q.fill(); q.stroke(); q.restore(); } }); }
X.kind('hi_clock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.25, 1), t = V.calmN ? 0 : el, R = (p.big ? 104 : 74) * (B ? B.back(u01(el / 0.45)) : 1), i, rush = 1 + 3 * (1 - u01((el - p.hit) / 1.2)) * (el > p.hit ? 1 : 0), ph = p.ph = V.calmN ? 1 : (p.ph || 0) + (p.lt != null ? max(0, el - p.lt) : 0) * rush; p.lt = el; if (!B) return; y += 6; B.soft(g, x, y, R * 1.25, '#2a1002', 0.55 * a, 0.64); B.glow(g, x, y, R * 1.1, HI.a, (0.35 + 0.08 * sin(t * 4)) * a, 0.62);
  at(g, x, y, 0, [1, 0.62], function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.save(); g.rotate(-ph * 0.16); stamp(g, hiDial(), -R, -R, R * 2, R * 2); g.restore(); [[-ph * 2.6, R * 0.8, 3.4], [-ph * 0.5 + 1, R * 0.52, 5]].forEach(function (H) { g.save(); g.rotate(H[0]); g.fillStyle = '#ff9a2c'; g.globalAlpha = a * 0.5; lens(g, -12, H[1] + 4, H[2] * 1.9); g.fill(); g.globalAlpha = a; g.fillStyle = '#fff4d0'; lens(g, -10, H[1], H[2] * 0.8); g.fill(); for (i = 1; i < 6; i++) { g.globalAlpha = a * 0.25 * (1 - i / 6) * min(1, rush - 0.4); g.rotate(0.07); g.fillStyle = HI.a; lens(g, 4, H[1], H[2]); g.fill(); } g.restore(); }); });
  for (i = 0; i < (V.lite ? 8 : 20); i++) { var v = 1 - ((t * 0.5 * Math.sqrt(rush) + hs(i, 2)) % 1), z = hs(i, 3) * 7 + v * 1.6, r = R * (0.12 + 1.05 * v); B.glow(g, x + cos(z) * r, y + sin(z) * r * 0.62 - 30 * v * hs(i, 4), 3.6 + 3 * hs(i, 5), i % 3 ? HI.a : HI.w, a * sin(PI * v)); } } });
// 되감기는 중: 몸을 감싼 귤빛 막과 거꾸로 도는 바늘 (아군마다)
X.kind('hi_page', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, B = K.G, a = env(el, p.dur, 0.3, 0.25), x = q[0], y = q[1] - 6, t = V.calmN ? 0.5 : el, i, R = 14; if (!B) return; B.glow(g, x, y, R * 1.5, HI.a, 0.18 * a); B.ring(g, x, y, R, HI.a, 0.55 * a, { w: 1.6, sq: 1.1 }); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.8 - i * 0.24); g.strokeStyle = '#ffe4a8'; g.lineWidth = 1.7 - i * 0.4; g.beginPath(); g.ellipse(x, y, R, R * 1.1, 0, -t * 4 + i * 0.5, -t * 4 + i * 0.5 + 0.9); g.stroke(); } g.restore(); for (i = 0; i < 4; i++) { var v = (t * 0.7 + i / 4) % 1; B.glow(g, x + (i % 2 ? 1 : -1) * 11 * cos(v * 5 + i), y + 12 - 24 * v, 2.6, i % 2 ? HI.w : HI.a, a * sin(PI * v)); } } });
X.kind('hi_back_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var i, B = K.G, k, a = 1 - u01((f - 0.6) / 0.4); if (!B) return; k = B.out(f * 1.5); for (i = 0; i < (V.lite ? 9 : 20); i++) { var z = i * 2.4 - f * 6, r = 54 * (1 - k) * (0.5 + 0.5 * hs(i, 2)); B.streak(g, x + cos(z - 0.2) * (r + 9), y - 6 + sin(z - 0.2) * (r + 9) * 0.8, x + cos(z) * r, y - 6 + sin(z) * r * 0.8, 2, i % 3 ? HI.a : HI.w, a); } at(g, x, y - 6, -f * 9, 1, function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; var s = 70 * (1 - 0.5 * f); stamp(g, hiDial(), -s / 2, -s / 2, s, s); }); B.pillar(g, x, y + 8, 9, 60 * sin(PI * f), HI.a, a); B.flare(g, x, y - 6, 30 * sin(PI * f), HI.p, 1, 0.3); } });
// 막: 기본은 둥근 귤빛 덮개, 각성은 여섯 요정이 꼭짓점마다 서서 잇는 커다란 육각 막
X.kind('hi_veil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.2, 0.5) * (1 - 0.5 * u01(el - 1)), i, t = V.calmN ? 0 : el, R = (p.big ? 96 : 62) * (B ? B.back(u01(el / 0.4)) : 1), P = [], hitk = u01((el - p.hit) / 0.6); if (!B) return; for (i = 0; i < 6; i++) P.push([x + cos(i * PI / 3 + PI / 6) * R, y - 6 + sin(i * PI / 3 + PI / 6) * R * 0.66]);
  if (p.big) { g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); P.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0], v[1]); }); g.closePath(); g.globalAlpha = a * 0.16; g.fillStyle = HI.a; g.fill(); [['#ff8a1c', 9, 0.3], ['#ffb040', 3.6, 0.85], ['#fff8e0', 1.2, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.stroke(); }); g.globalAlpha = a * 0.3; g.lineWidth = 1; g.strokeStyle = '#ffd890'; g.beginPath(); P.forEach(function (v) { g.moveTo(x, y - 6); g.lineTo(v[0], v[1]); }); g.stroke(); g.restore(); P.forEach(function (v, k) { B.pillar(g, v[0], v[1] + 6, 7, 110 * u01(el * 4 - k * 0.3) * (1 - 0.6 * u01((el - p.hit) / 0.9)), k % 2 ? HI.b : HI.a, 0.7 * a); }); }
  else { var H = R * 1.15, gr; g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createRadialGradient(x - R * 0.3, y - H * 0.5, 4, x, y - 6, R * 1.15); gr.addColorStop(0, '#fff0c850'); gr.addColorStop(0.6, '#ffae3c20'); gr.addColorStop(0.9, '#ff9a2c70'); gr.addColorStop(1, '#ffe0a0b0'); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.ellipse(x, y + 4, R, H, 0, PI, 0); g.ellipse(x, y + 4, R, R * 0.6, 0, 0, PI); g.fill(); g.strokeStyle = '#fff4d0'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y + 4, R, H, 0, PI, 0); g.stroke(); g.globalAlpha = a * 0.8; g.lineWidth = 4; g.strokeStyle = '#ffffff70'; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, y + 4, R * 0.84, H * 0.84, 0, PI * 1.12, PI * 1.36); g.stroke(); g.restore(); B.ring(g, x, y + 4, R, HI.a, 0.9 * a, { w: 2.4, sq: 0.6 }); P = [[x - R * 1.02, y - 4], [x + R * 1.02, y - 4]]; }
  P.forEach(function (v, k) { var s = p.big ? 30 : 34, fx = v[0], fy = v[1] - 6 + 3 * sin(t * 5 + k); B.glow(g, fx, fy, 18, k % 2 ? HI.b : HI.a, 0.8 * a); at(g, fx, fy, 0.12 * sin(t * 4 + k), [0.72 + 0.28 * Math.abs(cos(t * 13 + k)), 1], function () { g.globalAlpha = a; stamp(g, hiFairy(p.big && k % 2), -s / 2, -s * 0.42, s, s * 0.81); }); if (!V.lite) for (i = 1; i < 4; i++) B.glow(g, fx + 7 * sin(t * 5 + k - i * 0.5), fy + i * 7, 3.4 - i * 0.6, HI.w, 0.6 * a); });
  if (hitk > 0 && hitk < 1) { B.ring(g, x, y + 5, R * (1.5 - 1.3 * B.out(hitk)), '#fff0c0', hitk < 0.9 ? 0.9 : 0, { w: 4, sq: 0.62 }); B.ring(g, x, y + 5, R * (1.8 - 1.5 * B.out(hitk)), HI.a, 0.7 * (1 - hitk), { w: 2, sq: 0.62 }); B.pillar(g, x, y + 8, 26 * (1 - hitk), 250, HI.a, (1 - hitk) * 0.8); } } });
// 기억해 둔 시간의 꽃밭: 여섯 잎 꽃이 거꾸로 꽃봉오리로 돌아갔다 다시 핀다. 등 뒤에는 바늘이 거꾸로 도는 시계. 각성은 시계가 커지고 여섯 빛의 꽃 방패가 둘레에 선다
function f1HiClock() { return bake('f1hi_clock', 130, 130, function (q) { var i, a; q.translate(65, 65); ball(q, '#3a1c06', 0, 0, 63); q.fillStyle = grad(q, 0, -60, 0, 60, [0, '#fff0b8', 0.5, '#f0a83a', 1, '#a85a14']); q.beginPath(); q.arc(0, 0, 60, 0, 7); q.fill(); ball(q, '#3a1c06', 0, 0, 50); q.fillStyle = grad(q, 0, -48, 0, 48, [0, '#fffaf0', 1, '#ffe0a8']); q.beginPath(); q.arc(0, 0, 47.4, 0, 7); q.fill(); for (i = 0; i < 6; i++) { a = i * PI / 3; q.save(); q.rotate(a); q.fillStyle = 'rgba(255,150,60,0.28)'; q.beginPath(); q.moveTo(0, -6); q.quadraticCurveTo(14, -24, 0, -42); q.quadraticCurveTo(-14, -24, 0, -6); q.fill(); q.restore(); } for (i = 0; i < 60; i++) { a = i * PI / 30; q.save(); q.rotate(a); q.fillStyle = '#5a2c0a'; q.fillRect(i % 5 ? -0.5 : -1.7, -46, i % 5 ? 1 : 3.4, i % 5 ? 3 : 8); q.restore(); } for (i = 0; i < 12; i++) ball(q, i % 2 ? '#ffffff' : '#ff6a3a', cos(i * PI / 6) * 55, sin(i * PI / 6) * 55, 2.4); }); }
function f1HiBloom(n) { return bake('f1hi_bloom' + n, 60, 78, function (q) { var i, a, C = ['#ff9a3a', '#ffd84a', '#ff7a8a', '#8ad8ff', '#a8e87a', '#c8a0ff'][n], k = '#4a2208'; Q.b.line2(q, [30, 77, 30, 34], 3.6, k, '#5aa84a', null); [[20, 62, -0.5], [40, 56, 0.5]].forEach(function (l) { q.save(); q.translate(l[0], l[1]); q.rotate(l[2]); ball(q, k, 0, 0, 10.6, 5.2); ball(q, '#7ad05a', 0, 0, 8.6, 3.4); q.restore(); }); q.translate(30, 29); for (i = 0; i < 6; i++) { a = i * PI / 3 + PI / 6; q.save(); q.rotate(a); q.fillStyle = k; q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(-15, -12, -11, -28, 0, -28.6); q.bezierCurveTo(11, -28, 15, -12, 0, 0); q.fill(); q.fillStyle = grad(q, 0, 0, 0, -26, [0, '#fff8e0', 0.5, C, 1, '#ffffff']); q.beginPath(); q.moveTo(0, -2); q.bezierCurveTo(-12, -12, -9, -25, 0, -26); q.bezierCurveTo(9, -25, 12, -12, 0, -2); q.fill(); q.restore(); } ball(q, k, 0, 0, 7); ball(q, '#fff0a8', 0, 0, 5); }); }
X.kind('f1hi_garden', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y, 130, '#2a1204', 0.4 * a, 0.55); z = big ? 0.9 : 0.72; e = V.calmN ? 1 : B.back(u01(el / 0.4)); var cy = y - 42 - 56 * z * e; B.glow(g, x, cy, 110 * z, '#ffb84a', 0.55 * a); g.globalAlpha = a; stamp(g, f1HiClock(), x - 65 * z * e, cy - 65 * z * e, 130 * z * e, 130 * z * e); g.globalAlpha = 1;
  [[-t * 4.4, 40, 3.4], [-t * 0.6 - 1, 27, 5]].forEach(function (h) { var hx = x + sin(h[0]) * h[1] * z * e, hy = cy - cos(h[0]) * h[1] * z * e; g.globalAlpha = a; g.lineCap = 'round'; g.strokeStyle = '#3a1c06'; g.lineWidth = h[2] * z + 2; g.beginPath(); g.moveTo(x, cy); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = '#ff6a3a'; g.lineWidth = h[2] * z; g.stroke(); g.globalAlpha = 1; }); g.globalAlpha = a; ball(g, '#3a1c06', x, cy, 6 * z); ball(g, '#ffe08a', x, cy, 4 * z); g.globalAlpha = 1;
  for (i = 0; i < 3; i++) { u = (t * 0.5 + i / 3) % 1; B.ring(g, x, cy, (66 + 30 * (1 - u)) * z, '#ffd08a', a * u * 0.7, { w: 1.6, sq: 1 }); }      // 안으로 감겨 드는 고리
  var n = V.lite ? 8 : big ? 16 : 12; for (i = 0; i < n; i++) { u = i / n * 2 * PI + 0.25; A.push([x + cos(u) * 100, y + sin(u) * 54, i]); } A.sort(function (c, d) { return c[1] - d[1]; }); A.forEach(function (q) { i = q[2]; e = V.calmN ? 1 : B.back(u01((el - 0.15 - i * 0.03) / 0.3)); u = V.calmN ? 1 : 0.72 + 0.28 * sin(t * 1.7 + i * 1.1); if (e > 0) PR(g, f1HiBloom(i % 6), q[0], q[1] + 4, 0.56 * e * u, 0.56 * e, a, 0.06 * sin(t * 2 + i)); });
  if (big) for (i = 0; i < 6; i++) { u = -t * 0.5 + i * PI / 3; var X0 = x + cos(u) * 74, Y0 = y - 6 + sin(u) * 40, c = ['#ff9a3a', '#ffd84a', '#ff7a8a', '#8ad8ff', '#a8e87a', '#c8a0ff'][i]; B.glow(g, X0, Y0, 26, c, 0.7 * a); B.streak(g, X0, Y0, x + cos(u + 0.5) * 74, y - 6 + sin(u + 0.5) * 40, 3, c, 0.6 * a); B.flare(g, X0, Y0, 15, c, 0.9 * a); } } });
both(function (big) { K.reg('hippocrates', big, { motion: big ? '여섯 빛으로 싸움터를 되감기' : '귤빛 막에 지금을 기억하기',
  cast: function (c) { open(c).dim(c.Z + 0.4).castPose(HI.a).sfx('holy').light(c.ux, c.uy, 36, HI.a, 0.5, 0.5); c.fx('hi_clock', { x: c.ux, y: c.uy, big: big, hit: c.Z, dur: c.Z + 4.6 }); c.fx('hi_veil', { x: c.ux, y: c.uy, big: big, hit: c.Z, dur: big ? 2.6 : 2.2 }); },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 c.fx('f1hi_garden', { x: c.ux, y: c.uy, big: big, dur: 4.6 }); c.boom('heal').ring(c.ux, c.uy, big ? 84 : 50, HI.p, { dur: 0.6, w: 2, inv: 1 }); c.who(true, function (x, y, i) { c.at(i * 0.05, function () { c.burst(x, y - 0.4, [HI.a, HI.w], 5, { spd: 22, up: 34, life: 0.7, grav: -6 }); c.light(x, y, 26, HI.a, 0.5, 0.6); }); }, 6); c.flash(HI.w, 0.05); c.wash('#8a4a0a', 0.24, 1); } }); });

// ───────── 게토 ─────────
var GT = { k: '#150c26', d: '#33205a', v: '#8a5cc8', y: '#ffd84a', p: '#e6d4ff', r: '#c8324a' };
// 8.9.48 에 다시 그렸다: 소매의 어둠에서 마디마다 눈이 번뜩이는 큰 지네가 솟구쳐 덮치고, 검은 늪이 번져 수많은 눈을 떴다 감는다. 각성은 모든 저주가 커다란 소용돌이로 말려든다
// 왕관처럼 솟는 물: 뒤쪽 벽과 앞쪽 벽을 이어진 한 장으로 그린다. cols = [바깥 선, 아래, 위]
Q.b.crown = function (g, x, y, R, H, n, cols, a, front) { var i, m = 64, T = [], B3 = []; for (i = 0; i <= m; i++) { var z = (front ? 0 : PI) + PI * i / m, pk = Math.pow(Math.abs(cos(z * n / 2 + 0.6)), 2.4), h = H * (0.3 + 0.7 * pk * (0.75 + 0.25 * sin(z * 5 + 1))), ou = 1 + 0.2 * pk * u01(H / 60); B3.push([x + cos(z) * R, y + sin(z) * R * 0.6]); T.push([x + cos(z) * R * ou, y + sin(z) * R * 0.6 * ou - h]); } [[2, cols[0], a * 0.9], [0, grad(g, 0, y - H, 0, y + R * 0.6, [0, cols[2], 0.55, cols[1], 1, cols[1] + '30']), a * 0.86]].forEach(function (C) { g.globalAlpha = C[2]; g.fillStyle = C[1]; g.beginPath(); T.forEach(function (c) { g.lineTo(c[0], c[1] - C[0]); }); B3.slice().reverse().forEach(function (c) { g.lineTo(c[0], c[1] + 2); }); g.fill(); }); g.globalAlpha = a * 0.5; g.strokeStyle = '#ffffff'; g.lineWidth = 1; for (i = 2; i < m; i += 3) { g.beginPath(); g.moveTo(T[i][0], T[i][1] + 3); g.lineTo(B3[i][0] * 0.6 + T[i][0] * 0.4, B3[i][1] * 0.6 + T[i][1] * 0.4); g.stroke(); } g.globalAlpha = a; for (i = 0; i <= m; i++) if (i && i < m && T[i][1] - B3[i][1] < T[i - 1][1] - B3[i - 1][1] && T[i][1] - B3[i][1] <= T[i + 1][1] - B3[i + 1][1]) { ball(g, cols[0], T[i][0], T[i][1] - 9, 3.4); ball(g, cols[2], T[i][0] - 0.5, T[i][1] - 9.6, 2.4); } g.globalAlpha = 1; };
function gtSeg(head) { return bake('gt_seg' + (head ? 1 : 0), 70, 60, function (q) { var i, s; q.lineCap = 'round'; if (!head) for (s = -1; s < 2; s += 2) [['#0a0614', 5], ['#8a5cc8', 2.4]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(33, 30 + s * 15); q.quadraticCurveTo(24, 30 + s * 27, 12, 30 + s * 27); q.stroke(); }); if (head) for (s = -1; s < 2; s += 2) { q.fillStyle = '#0a0614'; q.beginPath(); q.moveTo(46, 30 + s * 12); q.quadraticCurveTo(70, 30 + s * 20, 68, 30 + s * 3); q.quadraticCurveTo(60, 30 + s * 12, 48, 30 + s * 5); q.fill(); q.fillStyle = grad(q, 46, 0, 68, 0, [0, '#3a2468', 0.6, '#8a5cc8', 1, '#d8c8ff']); q.beginPath(); q.moveTo(48, 30 + s * 11); q.quadraticCurveTo(66, 30 + s * 18, 66, 30 + s * 5); q.quadraticCurveTo(58, 30 + s * 10, 49, 30 + s * 6); q.fill(); [['#0a0614', 3.4], ['#a87ae8', 1.5]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(42, 30 + s * 13); q.quadraticCurveTo(50, 30 + s * 28, 66, 30 + s * 27); q.stroke(); }); } q.fillStyle = '#0a0614'; q.beginPath(); q.ellipse(33, 30, head ? 21 : 18, 20, 0, 0, 7); q.fill(); var gr = q.createRadialGradient(28, 20, 2, 33, 30, 21); gr.addColorStop(0, '#b894f0'); gr.addColorStop(0.4, '#5a3a98'); gr.addColorStop(1, '#1c1038'); q.fillStyle = gr; q.beginPath(); q.ellipse(33, 30, head ? 19.4 : 16.4, 18.4, 0, 0, 7); q.fill(); q.strokeStyle = '#0a061490'; q.lineWidth = 1.6; for (i = -1; i < 2; i++) { q.beginPath(); q.ellipse(33 + i * 6 - 3, 30, 5, 17, 0, -1.3, 1.3); q.stroke(); } q.fillStyle = '#0a0614'; q.beginPath(); q.ellipse(35, 30, 11, 8.6, 0, 0, 7); q.fill(); var g2 = q.createRadialGradient(35, 30, 1, 35, 30, 9); g2.addColorStop(0, '#fffbd0'); g2.addColorStop(0.5, '#ffd84a'); g2.addColorStop(1, '#d07a1c'); q.fillStyle = g2; q.beginPath(); q.ellipse(35, 30, 9.2, 7, 0, 0, 7); q.fill(); q.fillStyle = '#12060a'; q.beginPath(); q.ellipse(36.4, 30, 3.8, 4.2, 0, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(32, 27, 1.8, 0, 7); q.fill(); }); }
function gtSleeve() { return bake('gt_sleeveart', 90, 120, function (q) { q.fillStyle = '#05030c'; q.beginPath(); q.moveTo(0, 30); q.quadraticCurveTo(34, 2, 70, 4); q.quadraticCurveTo(92, 50, 66, 118); q.quadraticCurveTo(30, 92, 0, 66); q.fill(); q.fillStyle = grad(q, 0, 0, 30, 110, [0, '#8a6ac8', 0.4, '#3a2468', 1, '#150c26']); q.beginPath(); q.moveTo(2, 33); q.quadraticCurveTo(34, 6, 66, 7); q.quadraticCurveTo(86, 50, 63, 112); q.quadraticCurveTo(30, 88, 2, 63); q.fill(); q.strokeStyle = '#c8a8f060'; q.lineWidth = 2; [[20, 30], [34, 50], [44, 74]].forEach(function (c) { q.beginPath(); q.moveTo(c[0] - 16, c[1] + 4); q.quadraticCurveTo(c[0] + 6, c[1] - 6, c[0] + 22, c[1] - 14); q.stroke(); }); q.fillStyle = '#d8a83a'; q.beginPath(); q.ellipse(67, 60, 19, 54, 0.06, 0, 7); q.fill(); q.fillStyle = '#1c0e38'; q.beginPath(); q.ellipse(67, 60, 16, 50, 0.06, 0, 7); q.fill(); q.fillStyle = '#020104'; q.beginPath(); q.ellipse(68, 61, 12, 43, 0.06, 0, 7); q.fill(); }); }
X.kind('gt_sleeve', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, X1 = p.tx * 16 + 8, Y1 = p.ty * 16 + 2, a = env(el, p.dur, 0.1, 0.25), q = X.ease(u01((el - 0.16) / (p.hit - 0.16))), i, s = X1 < x ? -1 : 1, op = B && B.back(u01(el * 4)), t = V.calmN ? 0 : el, n = p.big ? 22 : 18, P = [], SZ = p.big ? 1.15 : 1; if (!B) return; B.soft(g, x + s * 26, y - 20, 66, '#05030c', 0.8 * a, 0.9); B.glow(g, x + s * 30, y - 20, 54 + 5 * sin(t * 9), GT.v, 0.6 * a); B.shadow(g, X1, Y1 + 6, 40 * q, 0.6 * a * q); at(g, x + s * 4, y - 24, s * -0.2, [s * op, op], function () { g.globalAlpha = a; stamp(g, gtSleeve(), -20, -42, 60, 80); });
  function pos(v) { return [x + s * 34 + (X1 - x - s * 34) * v + 9 * sin(v * 9 + t * 11) * (1 - v), y - 22 + (Y1 - y + 16) * v - 92 * sin(PI * v) + 9 * cos(v * 8 + t * 9) * (1 - v * 0.6)]; } for (i = n - 1; i >= 0; i--) { var v = q * 1.3 - i / n * 0.95; if (v <= 0) continue; v = min(1, v); var c = pos(v), c2 = pos(min(1, v + 0.03)), an = v >= 0.97 ? PI / 2 * 0.9 * 1 : Math.atan2(c2[1] - c[1], c2[0] - c[0]), sc = SZ * (i ? 0.66 - 0.014 * i : 0.94); if (i % 4 === 0) B.glow(g, c[0], c[1], 20, GT.v, 0.5 * a); at(g, c[0], c[1], an, [sc, (cos(an) < 0 ? -1 : 1) * sc], function () { g.globalAlpha = a; g.rotate(0.12 * sin(t * 24 + i * 1.4)); stamp(g, gtSeg(!i), -33, -30, 70, 60); }); if (!i) B.glow(g, c[0], c[1], 26, GT.y, 0.6 * a); }
  if (p.big) for (i = 0; i < 6; i++) { v = u01(q * 1.25 - i * 0.1); if (v <= 0 || v >= 1) continue; c = pos(v); var yy = c[1] - 26 - i * 9 + 8 * sin(t * 12 + i); for (var j = 3; j >= 0; j--) { B.soft(g, c[0] - s * j * 8, yy + 3 * sin(t * 14 - j), 11 - j * 2, '#1c1038', 0.8 * a, 0.9); } ball(g, '#0a0614', c[0], yy, 8.6, 7); ball(g, '#8a7ab8', c[0], yy, 7, 5.6); ball(g, '#c8ff6a', c[0] + s * 2, yy - 1, 3); ball(g, '#12200a', c[0] + s * 3, yy - 1, 1.3); } g.globalAlpha = 1; } });
X.kind('gt_pop', { L: 1, draw: function (g, p, f, time, V, x, y) { var i; for (i = 0; i < 9; i++) { var z = i * 0.7, r = 26 * out(f * 2); g.globalAlpha = 1 - f; ball(g, i % 2 ? GT.d : GT.v, x + cos(z) * r, y - 4 + sin(z) * r * 0.66 - 8 * f, 7 * (1 - f) + 1); } g.globalAlpha = 1; } });
// 우즈마키: 남은 저주가 커다란 소용돌이로 말려 한 점이 되었다가 터진다
X.kind('gt_swirl', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i, j, k = f < 0.5 ? 1 - X.ease(f * 2) : 0, b = (f - 0.5) * 2; if (!B) return; y -= 10; if (f < 0.55) { B.soft(g, x, y, 130 * (0.3 + 0.7 * k), '#05030c', 0.8, 0.7); for (j = 0; j < 7; j++) { var P = []; for (i = 0; i <= 22; i++) { var t = i / 22, r = (6 + 112 * t) * (0.12 + 0.88 * k), z = j * 0.898 + t * 3.6 + f * 12; P.push([x + cos(z) * r, y + sin(z) * r * 0.66]); } [['#05030c', 15], [j % 2 ? '#5a3a98' : '#33205a', 11], ['#a87ae8', 3.4]].forEach(function (C) { g.globalAlpha = 0.95; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * v * (1.1 - v * 0.5) * (0.35 + 0.65 * k) + 0.6; }); }); for (i = 6; i <= 20; i += 5) { B.glow(g, P[i][0], P[i][1], 9, GT.y, 0.8); ball(g, GT.y, P[i][0], P[i][1], 3.4, 2.4); ball(g, '#12060a', P[i][0], P[i][1], 1, 2.2); } } B.orb(g, x, y, 10 + 12 * (1 - k), '#8a4af0', 1); } else { B.hit(g, x, y, 90, b, '#a86aff', 4); B.ring(g, x, y + 10, 20 + 130 * out(b), '#e6d4ff', 1 - b, { w: 9 * (1 - b) + 0.5, sq: 0.62 }); B.ring(g, x, y + 10, 12 + 90 * out(b), '#8a4af0', 1 - b, { w: 6 * (1 - b) + 0.5, sq: 0.62 }); } g.globalAlpha = 1; } });
// 덮친 자리 (바닥): 검은 늪이 번지고, 그 속에서 노란 눈들이 떴다가 하나씩 감긴다. 둘레로 검은 손 같은 물결이 기어 나온다
X.kind('gt_mire', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k, i, S2 = p.big ? 1.22 : 1, t = V.calmN ? 0 : time, R = 70 * S2; if (!B) return; k = B.back(u01(el / 0.4)); y += 6; B.soft(g, x, y, R * 1.5, '#05030c', 0.75 * a, 0.62); B.glow(g, x, y, R * 1.25, '#7a3af0', (0.45 + 0.07 * sin(t * 3)) * a, 0.62); [['#8a5cf0', 3, 1.0], ['#1c1038', 0, 0.99], ['#0a0614', -5, 0.95]].forEach(function (C, n) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 90; i++) { var z = i / 90 * PI * 2, m = R * k * (0.8 + 0.13 * sin(z * 7 + t * 0.8) * sin(z * 3 + 1) + 0.16 * Math.pow(Math.abs(sin(z * 5.5 + 0.6)), 6)) + C[1]; g.lineTo(x + cos(z) * m, y + sin(z) * m * 0.62); } g.fill(); }); for (i = 0; i < 3; i++) { g.globalAlpha = a * 0.5; g.strokeStyle = '#6a4ab8'; g.lineWidth = 1.6; g.beginPath(); for (var j = 0; j <= 40; j++) { var v = j / 40, z2 = i * 2.09 + v * 4 - t * 0.7, r = R * 0.72 * v * k; g.lineTo(x + cos(z2) * r, y + sin(z2) * r * 0.6); } g.stroke(); }
  for (i = 0; i < (p.big ? 4 : 3); i++) { var ea = i * 2.4 + 0.4, er = R * (0.2 + 0.52 * Math.sqrt(hs(i, 9))), ex = x + cos(ea) * er, ey = y + sin(ea) * er * 0.6, op = u01((el - 0.25 - i * 0.07) / 0.15) * (1 - u01((el - (p.dur - 1.5) - i * 0.05) / 0.2)), bl = (t * 0.6 + hs(i, 11)) % 1 < 0.06 ? 0.1 : 1, w = 5 + 3 * hs(i, 6), eh = w * 0.7 * op * bl; if (op <= 0) continue; B.glow(g, ex, ey, w * 2, GT.y, 0.55 * op * a); g.globalAlpha = a; ball(g, '#3a2468', ex, ey, w + 2, eh + 2); ball(g, '#05030c', ex, ey, w + 0.8, eh + 0.8); ball(g, '#d88a1c', ex, ey, w, eh); ball(g, '#ffe07a', ex, ey - eh * 0.1, w * 0.78, eh * 0.74); var px = 2.2 * sin(t * 1.1 + i); ball(g, '#12060a', ex + px, ey, w * 0.34, eh * 0.56); ball(g, '#ffffff', ex - w * 0.3, ey - eh * 0.4, w * 0.15, eh * 0.2); } g.globalAlpha = 1; for (i = 0; i < (V.lite ? 4 : 11); i++) { v = (t * 0.35 + hs(i, 13)) % 1; B.soft(g, x + (hs(i, 15) - 0.5) * R * 1.7 + 6 * sin(v * 6 + i), y - 64 * v, 9 + 8 * v, '#2a1650', 0.6 * sin(PI * v) * a, 1); } B.embers(g, x, y, R * 2, 80, t, 4, '#a86aff', V.lite ? 5 : 16, a); } });
// 덮치는 순간 (유닛 위): 검은 물이 왕관처럼 솟고 방울이 포물선으로 떨어진다
X.kind('gt_splat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, S2 = p.big ? 1.25 : 1; if (!B) return; B.hit(g, x, y - 4, 52 * S2, el / 0.4, '#a86aff', 3); [0, 0.1].forEach(function (d, j) { var h = (el - d) / 0.55; if (h > 0 && h < 1) B.ring(g, x, y + 5, (16 + 92 * B.out(h)) * S2, j ? '#8a4af0' : '#e6d4ff', 1 - h, { w: 7 * (1 - h) + 0.5, sq: 0.6 }); }); if (el < 0.8) { var hh = sin(PI * u01(el / 0.8)) * 84 * S2, rr0 = (34 + 30 * u01(el / 0.8)) * S2; [false, true].forEach(function (fr) { Q.b.crown(g, x, y + 6, rr0, hh * (fr ? 0.7 : 1), 11, ['#05030c', '#1c1038', '#8a5ce0'], 1 - u01((el - 0.55) / 0.25), fr); }); } for (i = 0; i < (V.lite ? 10 : 26); i++) { var an = i * 2.4, sp = (40 + 74 * hs(i, 5)) * S2, q = u01(el / (0.6 + 0.3 * hs(i, 7))), px = x + cos(an) * sp * q, py = y - 6 + sin(an) * sp * q * 0.6 - 70 * sin(PI * q) * (0.4 + hs(i, 9)) + 8 * q, r = (3.4 + 3.6 * hs(i, 11)) * (1 - q * 0.6); if (q >= 1) continue; g.globalAlpha = 1 - q * q; ball(g, '#05030c', px, py, r + 1); ball(g, i % 3 ? '#33205a' : '#7a4ad0', px, py, r); ball(g, '#e6d4ff', px - r * 0.3, py - r * 0.35, r * 0.3); } g.globalAlpha = 1; } });
// 그림자가 퍼진 뒤: 바닥 없는 깊은 물속. 키 큰 물풀이 흔들리고 등불 물고기가 불을 흔들며 돈다. 각성은 눈 많은 지네의 마디가 물 밖으로 둥글게 휘어 나온다
function f1GtKelp(n) { return bake('f1gt_kelp' + n, 52, 120, function (q) { var i, P = [], u, k = '#0c0820'; for (i = 0; i <= 20; i++) { u = i / 20; P.push([26 + sin(u * 7 + n * 2) * 8 * u, 119 - 112 * u]); } for (i = 2; i < 20; i += 2) { var s = i % 4 ? 1 : -1, L = 17 * (1.1 - i / 24); q.save(); q.translate(P[i][0], P[i][1]); q.rotate(s > 0 ? -0.5 : PI + 0.5); [[k, 2], [i % 3 ? '#4a3a9a' : '#2a8a8a', 0]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); q.moveTo(-c[1], 0); q.quadraticCurveTo(L * 0.5, -7 - c[1], L + c[1], 0); q.quadraticCurveTo(L * 0.5, 5 + c[1], -c[1], 0); q.fill(); }); q.restore(); } q.fillStyle = k; band(q, P, function (v) { return 5.6 * (1 - 0.7 * v); }); q.fillStyle = '#6a5ac8'; band(q, P, function (v) { return 3.2 * (1 - 0.7 * v); }); }); }
function f1GtFish() { return bake('f1gt_fish', 86, 66, function (q) { var k = '#0c0820', i; q.strokeStyle = k; q.lineWidth = 4.4; q.beginPath(); q.moveTo(42, 20); q.quadraticCurveTo(54, -4, 76, 10); q.stroke(); q.strokeStyle = '#7a6ad8'; q.lineWidth = 1.8; q.stroke(); ball(q, k, 77, 13, 7.6); ball(q, '#c8fff0', 77, 13, 5.4); col(q, k, [18, 40, 0, 22, 4, 42, 0, 62]); col(q, '#4a3a9a', [17, 41, 4, 28, 7, 42, 4, 56]); ball(q, k, 42, 42, 31, 23); q.fillStyle = grad(q, 0, 20, 0, 64, [0, '#8a7ae8', 0.5, '#4a3a9a', 1, '#1e1650']); q.beginPath(); q.ellipse(42, 42, 28.4, 20.4, 0, 0, 7); q.fill(); q.fillStyle = k; q.beginPath(); q.moveTo(72, 38); q.quadraticCurveTo(48, 44, 50, 54); q.quadraticCurveTo(60, 62, 70, 54); q.fill(); for (i = 0; i < 3; i++) { col(q, '#f4f0ff', [55 + i * 5, 45 - i * 1.8, 56.6 + i * 5, 48 - i * 1.6, 58 + i * 5, 44 - i * 1.8]); } ball(q, k, 50, 32, 7.4); ball(q, '#ffe07a', 50, 32, 5.6); ball(q, k, 52, 32, 2.4); }); }
function f1GtSeg() { return bake('f1gt_seg', 64, 54, function (q) { var k = '#0c0820', s; [-1, 1].forEach(function (s) { q.strokeStyle = k; q.lineWidth = 7; q.lineCap = 'round'; q.beginPath(); q.moveTo(32 + s * 16, 30); q.quadraticCurveTo(32 + s * 30, 30, 32 + s * 28, 48); q.stroke(); q.strokeStyle = '#c85a8a'; q.lineWidth = 3.6; q.stroke(); }); ball(q, k, 32, 27, 23, 20); q.fillStyle = grad(q, 0, 8, 0, 46, [0, '#a890ff', 0.5, '#5a3ab0', 1, '#22124e']); q.beginPath(); q.ellipse(32, 27, 20.4, 17.4, 0, 0, 7); q.fill(); ball(q, k, 32, 26, 10.4, 9); ball(q, '#ffe07a', 32, 26, 8.2, 6.8); ball(q, k, 32.6, 26, 3.6, 3.8); ball(q, '#ffffff', 30, 23.4, 1.9); }); }
X.kind('f1gt_deep', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y - 16, 150, '#0a0620', 0.5 * a, 0.72); var n = V.lite ? 8 : 12; for (i = 0; i < n; i++) { u = i / n * 2 * PI + 0.3; A.push([x + cos(u) * 100, y + sin(u) * 53, i, cos(u), sin(u)]); } A.sort(function (c, d) { return c[1] - d[1]; });  A.forEach(function (q) { i = q[2]; e = V.calmN ? 1 : B.back(u01((el - 0.03 * i) / 0.4)); if (e <= 0) return; z = (q[4] > 0.2 ? 0.44 : 0.86) * (0.84 + 0.3 * hs(i, 3)); B.soft(g, q[0], q[1], 20 * z, '#06030e', 0.7 * a, 0.4); g.save(); g.translate(q[0], q[1] + 5); g.transform(1, 0, 0.13 * sin(t * 1.5 + i), 1, 0, 0); PR(g, f1GtKelp(i % 2), 0, 0, z, z * e, a); g.restore(); });
  if (big) for (i = 0; i < 11; i++) { u = i / 10; e = V.calmN ? 1 : u01((el - 0.15 - i * 0.05) / 0.2); if (e <= 0) continue; var w = PI * u, X0 = x - cos(w) * 76, Y0 = y - 22 - sin(w) * (82 + 4 * sin(t * 2)) * (0.4 + 0.6 * e), rr = Math.atan2(-cos(w) * 82, sin(w) * 76); g.save(); g.globalAlpha = a; g.translate(X0, Y0 + 2 * sin(t * 4 + i)); g.rotate(rr + PI / 2 + PI / 2); g.scale(0.56, 0.56); stamp(g, f1GtSeg(), -32, -27, 64, 54); g.restore(); if (V.calmN || sin(t * 3 + i * 1.3) > 0) B.glow(g, X0, Y0, 13, '#ffe07a', 0.5 * a); }
  n = big ? 4 : 3; for (i = 0; i < n; i++) { u = t * 0.5 + i / n * 2 * PI; var fx = x + cos(u) * 84, fy = y - 50 + sin(u) * 17 - (i % 2) * 20, dir = -sin(u) < 0 ? -1 : 1; e = V.calmN ? 1 : u01((el - 0.25 - i * 0.12) / 0.35); z = 0.56 + 0.14 * sin(u); B.glow(g, fx + dir * 34 * z, fy - 20 * z, 44, '#8affe0', 0.85 * e * a); g.save(); g.globalAlpha = a * e; g.translate(fx, fy); g.scale(dir * z, z); stamp(g, f1GtFish(), -43, -33, 86, 66); g.restore(); }
  for (i = 0; i < (V.lite ? 5 : 14); i++) { u = (t * 0.4 + hs(i, 4)) % 1; g.globalAlpha = a * sin(PI * u) * 0.9; g.strokeStyle = '#b8a8ff'; g.lineWidth = 1.2; g.beginPath(); g.arc(x + (hs(i, 5) - 0.5) * 210 + 4 * sin(t * 3 + i), y + 50 - 160 * u, 2 + 3.4 * hs(i, 6), 0, 7); g.stroke(); } g.globalAlpha = 1; } });
Q.b.warm('frankenstein', [function () { f1GtKelp(0); }, function () { f1GtKelp(1); }, function () { f1GtFish(); }], [function () { f1GtKelp(0); }, function () { f1GtKelp(1); }, function () { f1GtFish(); }, function () { f1GtSeg(); }]);
both(function (big) { K.reg('frankenstein', big, { motion: big ? '저주를 풀고 소용돌이로 거두기' : '소매에서 눈 지네를 쏟아 내기',
  cast: function (c) { open(c).dim(c.Z + 0.4).castPose(GT.v).sfx('curse'); c.fx('gt_sleeve', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, hit: c.Z, big: big, dur: c.Z + 0.4 }); },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 bang(c, big, 'slam', c.cx, c.cy, GT.v, [GT.d, GT.v, GT.y], -PI / 2, 3); c.fx('f1gt_deep', { x: c.cx, y: c.cy, big: big, dur: 4.5 }); c.fx('gt_mire', { x: c.cx, y: c.cy, big: big, dur: 4.5 }); c.wash('#2a1060', 0.3, 0.9); c.fx('gt_splat', { x: c.cx, y: c.cy, big: big, dur: 0.9 }); c.boom('quakeHit').stop(0.06); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.15); }); } }); });

// ───────── 켄파치 ─────────
var DQ = { y: '#ffd23a', o: '#d8860c', w: '#fffbd6', k: '#171310', s: '#cfd2d8', sd: '#6a6e78' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 이가 빠진 무쇠 칼이 맞을수록 자라고, 금빛 기운이 불기둥으로 솟는다. 끝에는 땅이 길게 쪼개져 금빛 용암 같은 틈이 오래 탄다
function dqSword() { return bake('dq_sword', 220, 54, function (q) { var i, T = [[62, 7], [84, 12], [104, 6], [122, 10], [146, 14], [166, 7], [184, 10]]; function b(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(40, 12 + m); q.lineTo(186, 7 + m); q.quadraticCurveTo(208, 12 + m, 219 - m * 1.6, 27); q.quadraticCurveTo(206, 38 - m, 194, 44 - m); for (i = T.length - 1; i >= 0; i--) { q.lineTo(T[i][0] + T[i][1] * 0.5, 44 - m); q.lineTo(T[i][0], 44 - m - T[i][1]); q.lineTo(T[i][0] - T[i][1] * 0.6, 43 - m); } q.lineTo(40, 42 - m); q.fill(); } b(0, '#120e0c'); b(2.2, grad(q, 0, 9, 0, 44, [0, '#5a5e68', 0.4, '#8a909c', 0.46, '#e8ecf4', 0.6, '#ffffff', 1, '#a0a8b8'])); q.fillStyle = '#ffffffa0'; q.beginPath(); q.moveTo(48, 27); q.lineTo(208, 25); q.lineTo(208, 26.4); q.lineTo(48, 29); q.fill(); q.strokeStyle = '#3a3e48'; q.lineWidth = 1.3; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(54 + i * 16, 13 + 5 * hs(i, 3)); q.lineTo(64 + i * 16, 16 + 6 * hs(i, 4)); q.stroke(); } q.fillStyle = '#120e0c'; q.beginPath(); q.ellipse(39, 27, 7, 21, 0, 0, 7); q.fill(); q.fillStyle = grad(q, 0, 8, 0, 46, [0, '#fff0a8', 0.5, '#d89a2c', 1, '#6a4208']); q.beginPath(); q.ellipse(39, 27, 4.8, 18.6, 0, 0, 7); q.fill(); q.fillStyle = '#120e0c'; q.fillRect(0, 19, 36, 16); q.fillStyle = '#e8dcc0'; q.fillRect(2, 21, 33, 12); q.strokeStyle = '#8a7a5c'; q.lineWidth = 2; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(3 + i * 5.6, 21); q.lineTo(8 + i * 5.6, 33); q.stroke(); } }); }
function chipSword(g, L2, w) { var k = L2 / 176, h = max(54 * k, w * 2.1); if (K.G) K.G.streak(g, 0, 0, L2 * 1.02, 0, 3, DQ.y, 0.6); stamp(g, dqSword(), -40 * k, -h / 2, 220 * k, h); }
// 두 팔을 벌리고 선 뒤로 노란 기운이 맞을 때마다 한 겹씩 산처럼 솟는다. 칼도 함께 자란다
// 8.9.32 잔손질 (붓은 K.G): 기운은 타오르는 금빛 불꽃으로, 발밑의 금은 맞을수록 넓어지고, 큰 베기에는 칼바람과 갈라진 땅, 오래 남는 먼지
// 8.9.36 켄파치를 다시 그렸다. 납작한 세모 불꽃 대신 솟는 금빛 기운: 빛 기둥 둘과 일렁이며 오르는 혀
function dqAura(g, B, x, y, pg, t, lite, a) { var i, n = lite ? 8 : 15, H = 74 + 34 * pg, W2 = 34 + 11 * pg; B.glow(g, x, y - H * 0.4, H, '#ffa01a', 0.35 * a, 1.1); B.pillar(g, x, y, W2 * 0.5, H * 1.4, DQ.o, 0.3 * a); for (i = 0; i < n; i++) { var u = (i + 0.5) / n * 2 - 1, h = H * (1 - 0.45 * u * u) * (0.75 + 0.4 * hs(i, 5)); if (Math.abs(u) < 0.25) h *= 0.8; tongue(g, x + u * W2, y + 2 + 13 * (1 - u * u), 20 + 2.4 * pg, h, t, i, ['#b8500a', '#e8940c', '#ffdc5a'], 0.3 * a); } }
X.kind('dq_duel', { L: 0, ink: true, draw: function (g, p, f, time, V) { var B = K.G, st = stOf(V, p, 'dq_duel'), q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.18), t = V.calmN ? 0 : time, big = st && st.e.big, x = q[0], y = q[1] + 6, tier = 1 + min(4, st ? st.n : 0) * 0.5 + el * 0.55, i; p.g = p.g == null ? tier : p.g + (tier - p.g) * 0.12; if (!B) return; B.soft(g, x, y, 62 + 12 * p.g, '#1a1004', 0.7 * a, 0.5); g.save(); g.translate(x, y); g.scale(1, 0.6); for (i = 0; i < 9; i++) { var z = i * 0.698 + 0.2, l = (30 + 15 * p.g) * (0.7 + 0.5 * hs(i, 3)); [['#0e0a06', 5], ['#ffb02a', 2]].forEach(function (C) { g.save(); g.rotate(z); g.globalAlpha = a; g.fillStyle = C[0]; poly(g, [8, -C[1], l * 0.6, -C[1] * 0.4 + 3, l, 0, l * 0.55, C[1] * 0.6, 8, C[1]]); g.restore(); }); } g.restore(); dqAura(g, B, x, y, p.g, t, V.lite, a); B.embers(g, x, y, 110, 90 + 24 * p.g, t * 1.5, 7, DQ.y, V.lite ? 5 : 15, a); g.globalAlpha = a; var da = V.dqA || 0, ds = cos(da) < -0.1 ? -1 : 1, dz = sin(da) > 0.7 ? 0.95 : -1; at(g, x + 11 * ds, y - 14, (dz - 0.06 * sin(t * 20)) * ds, [ds, 1], function () { chipSword(g, (big ? 50 : 52) + (big ? 21 : 11) * p.g, 8); }); g.globalAlpha = 1; B.flare(g, x + ds * (11 + cos(1) * (52 + 18 * p.g)), y - 14 + (dz < 0 ? -1 : 1) * sin(1) * (52 + 18 * p.g), 20 + 8 * sin(t * 9), '#ffffff', a, t); } });
function cleave(g, f, x, y, L2, w, V) { var B = K.G, q = u01(f / 0.22), h = u01((f - 0.1) / 0.65); if (!B) return; L2 *= 1.35; var da = V.dqA || 0, x0 = x, y0 = y; x = 0; y = 0; frame(g, x0, y0, da, function () { if (cos(da) < -0.1) g.scale(1, -1); if (f > 0.1 && f < 0.8) { B.slash(g, x - 10, y + 2, -0.5, L2, h, '#ffb82a', { arc: 3, w: 0.42, sq: 0.8 }); B.slash(g, x - 10, y + 2, -0.5, L2 * 0.82, h, '#ffffff', { arc: 2.7, w: 0.22, sq: 0.8 }); } if (f > 0.2) { var k = u01((f - 0.2) / 0.6); B.hit(g, x + L2 * 0.5, y + 4, L2 * 0.75, k, DQ.y, 3); B.ring(g, x + L2 * 0.3, y + 7, 16 + L2 * 1.1 * B.out(k), '#ffffff', 1 - k, { w: 8 * (1 - k) + 0.5, sq: 0.58 }); } if (f < 0.55) at(g, x - 10, y + 6, -2.1 + 2.15 * q * q, 1, function () { g.globalAlpha = 1 - u01((f - 0.35) * 5); chipSword(g, L2, w * 1.4); }); g.globalAlpha = 1; }); g.globalAlpha = 1; }
X.kind('dq_cleave_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { cleave(g, f, x, y, 62, 12, V); } });
X.kind('dq_cleave2_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { cleave(g, f, x, y, 98, 25, V); } });
// 크게 가른 자리 (바닥): 칼이 지나간 쪽으로 땅이 길게 갈라져 벌어지고, 양옆의 돌판이 들리며 틈에서 금빛이 새다가 식는다
X.kind('dq_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k, i, L2 = p.len * 1.15, hot = 1 - u01(el / 3.8), P = [], n = 26, t = V.calmN ? 0 : time, big = p.len > 150 ? 1.35 : 1, A = []; if (!B) return; k = B.out(u01(el / 0.16)); y += 8; var ca = cos(p.a || 0), sa = sin(p.a || 0); function M(d, o) { return [x + ca * (d - 40) - sa * o, y + sa * (d - 40) * 0.8 + ca * o]; } for (i = 0; i <= n; i++) P.push(M(L2 * k * i / n, i && i < n ? (hs(i, 41) - 0.5) * 10 : 0)); for (i = 0; i < 5; i++) B.soft(g, M(L2 * (i + 0.5) / 5, 0)[0], M(L2 * (i + 0.5) / 5, 0)[1], 52 * big, '#140c02', 0.6 * a, 0.6); function W2(m) { return function (q) { return m * big * Math.pow(sin(PI * min(1, 0.01 + q * 0.98)), 0.6) * (0.75 + 0.5 * hs(Math.round(q * n), 43)); }; } [['#dcb878', 25], ['#7a5a30', 21.5], ['#2c1c0c', 17], ['#0c0804', 11.5]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; band(g, P, W2(C[1])); }); g.save(); g.globalCompositeOperation = 'lighter'; [['#d8600c', 10.5], ['#ffc42a', 6], ['#fffbd6', 2.4]].forEach(function (C) { g.globalAlpha = a * (0.35 + 0.65 * hot); g.fillStyle = C[0]; band(g, P, W2(C[1])); }); g.restore(); for (i = 1; i < n; i++) { var mp = M(L2 * k * i / n + (hs(i, 44) - 0.5) * 12, (i % 2 ? 1 : -1) * (17 + 14 * hs(i, 45)) * big * Math.pow(sin(PI * i / n), 0.6)); A.push([mp[0], mp[1], i]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (c) { var i = c[2], s = (4 + 8 * hs(i, 47)) * big, up = (5 + 21 * hs(i, 49) * hs(i, 50)) * k * big, ln = (hs(i, 48) - 0.5) * 9; g.globalAlpha = a; g.fillStyle = '#140e06'; poly(g, [c[0] - s - 1.5, c[1] + 4, c[0] - s * 0.7 + ln, c[1] - up * 0.7 - 1.5, c[0] + s * 0.5 + ln, c[1] - up - 1.5, c[0] + s + 1.5, c[1] + 4]); g.fillStyle = grad(g, 0, c[1] - up, 0, c[1] + 4, [0, '#f4d8a0', 0.35, '#b08a50', 1, '#54381a']); poly(g, [c[0] - s, c[1] + 2.6, c[0] - s * 0.6 + ln, c[1] - up * 0.7, c[0] + s * 0.4 + ln, c[1] - up, c[0] + s, c[1] + 2.6]); }); for (i = 0; i < (V.lite ? 6 : 14); i++) { var v = (i + 0.5) / 14; tongue(g, M(L2 * k * v, 0)[0], M(L2 * k * v, 0)[1] + 4, 22 * big, (26 + 26 * hs(i, 51)) * big * (0.4 + 0.6 * hot) * sin(PI * v), t, i, ['#d8700c', '#ffc42a', '#fffbd6'], a); } g.globalAlpha = 1; B.embers(g, M(L2 * 0.5, 0)[0], M(L2 * 0.5, 0)[1] + 8, L2 * (0.4 + 0.7 * Math.abs(ca)), 90, t * 1.2, 9, DQ.y, V.lite ? 5 : 17, a); } });
// 가른 순간 (유닛 위): 금빛 섬광과 겹고리, 튀는 불티와 돌
X.kind('dq_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.3 : 1; if (!B) return; B.hit(g, x, y - 4, 72 * S2, el / 0.45, DQ.y, 3); B.pillar(g, x, y + 6, 40 * S2 * (1 - u01(el / 0.5)), 250, DQ.y, 1 - u01(el / 0.5)); [0, 0.1, 0.22].forEach(function (d, j) { var h = (el - d) / 0.65; if (h > 0 && h < 1) B.ring(g, x, y + 6, (16 + 106 * B.out(h)) * S2, j % 2 ? DQ.y : '#ffffff', 1 - h, { w: 9 * (1 - h) + 0.5, sq: 0.6 }); }); if (!V.lite && el < 1) { B.sparks(g, x, y - 8, el, 5, '#fff0a8', { n: 32, r: 110 * S2, up: 0.9, len: 14 }); B.debris(g, x, y + 2, el, 8, '#9a7a4c', { n: 20, r: 90 * S2, h: 66, s: 4.8, dark: '#1c140a' }); } } });
// 마지막 한 칼 뒤: 누런 기운이 기둥처럼 타오르고 하얀 성벽이 조각나 널린다. 각성은 이 빠진 큰 칼이 등 뒤의 하늘을 가르며 박혀 있고, 방울이 매달려 흔들린다
function f1DqWall(n) { return bake('f1dq_wall' + n, 76, 92, function (q) { var k = '#171310', i, j, P = n ? [4, 91, 6, 34, 20, 24, 30, 40, 46, 30, 58, 52, 72, 60, 72, 91] : [4, 91, 4, 12, 18, 6, 28, 22, 40, 14, 52, 38, 64, 44, 70, 91]; q.lineJoin = 'round'; q.strokeStyle = k; q.lineWidth = 5; col(q, k, P); q.stroke(); q.save(); q.beginPath(); for (i = 0; i < P.length; i += 2) q.lineTo(P[i], P[i + 1]); q.closePath(); q.clip(); q.fillStyle = grad(q, 0, 6, 0, 92, [0, '#fffcf0', 0.6, '#dcd2bc', 1, '#948870']); q.fillRect(0, 0, 76, 92); q.fillStyle = '#a89c84'; for (i = 0; i < 7; i++) { q.fillRect(0, 12 + i * 13, 76, 1.8); for (j = 0; j < 4; j++) q.fillRect(8 + j * 22 + (i % 2) * 11, 12 + i * 13, 1.8, 13); } q.restore(); if (K.G.fade) K.G.fade(q.canvas, 14, 0, 3); }); }
function f1DqCut() { return bake('f1dq_cut', 56, 178, function (q) { var k = '#171310', i, P = [14, 52], Q2 = [17, 54]; for (i = 0; i < 11; i++) { P.push(i % 2 ? 9 - i * 0.2 : 15, 60 + i * 10.4); Q2.push(i % 2 ? 12 - i * 0.2 : 18, 60 + i * 10.4); } P.push(28, 177, 44, 150, 44, 52); Q2.push(28, 171, 41, 148, 41, 54); col(q, k, P); q.fillStyle = grad(q, 10, 0, 42, 0, [0, '#ffffff', 0.35, '#cfd2d8', 0.5, '#8a8e9a', 1, '#3e424c']); poly(q, Q2); box(q, k, 4, 42, 48, 13); q.fillStyle = grad(q, 0, 44, 0, 53, [0, '#ffe08a', 1, '#a8760c']); q.fillRect(6.6, 44.4, 42.8, 8); box(q, k, 21, 1, 15, 42); for (i = 0; i < 6; i++) { box(q, i % 2 ? '#dcd2bc' : '#8a7c64', 23.4, 3 + i * 6.6, 10.2, 5); } if (K.G.fade) K.G.fade(q.canvas, 6, 0, 3); }); }
X.kind('f1dq_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  B.soft(g, x, y, 130, '#1c1204', 0.5 * a, 0.55); var fl = 1 - 0.5 * u01((el - 2) / 2); if (big) { var ox = x, oy = y, pa = p.a || 0; x += cos(pa) * 92; y += 34 + sin(pa) * (sin(pa) < 0 ? 82 : 70); e = V.calmN ? 1 : u01((el - 0.05) / 0.16); B.glow(g, x, y - 90, 112, '#ffd23a', 0.75 * a * e); PR(g, f1DqCut(), x, y - 30 - 130 * (1 - e), 0.72, 0.72, a, 0.1 + (V.calmN ? 0 : 0.05 * sin(el * 34) * Math.exp(-el * 4))); [-26, 28].forEach(function (d, n) { var sw = 0.36 * sin(t * 4.4 + n * 1.4), X0 = x + 13 + d, Y0 = y - 112; if (e < 1) return; g.save(); g.globalAlpha = a; g.translate(X0, Y0); g.rotate(sw); g.strokeStyle = '#171310'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 24); g.stroke(); ball(g, '#171310', 0, 33, 11); ball(g, '#e8b03a', 0, 33, 8.8); ball(g, '#fff0b0', -3, 30, 3); box(g, '#171310', -8, 34, 16, 2.4); ball(g, '#171310', 0, 39, 2.6); g.restore(); if (Math.abs(sw) > 0.34 && !V.calmN) B.ring(g, X0, Y0 + 33, 17, '#ffe08a', 0.7 * a, { w: 1.4, sq: 1 }); }); g.globalAlpha = a * e; for (i = 0; i < 7; i++) { j = x + (i - 3) * 12; col(g, '#171310', [j - 9, y - 22, j + (i - 3) * 3, y - 42 - 8 * hs(i, 2), j + 9, y - 22]); col(g, '#c8b48a', [j - 6, y - 23, j + (i - 3) * 3, y - 38 - 8 * hs(i, 2), j + 6, y - 23]); } g.globalAlpha = 1; x = ox; y = oy; }
  for (i = 0; i < (big ? 9 : 10); i++) { u = i / (big ? 9 : 10) * 2 * PI + 0.34; A.push([x + cos(u) * 102, y + sin(u) * 52, i, cos(u), sin(u)]); } A.sort(function (c, d) { return c[1] - d[1]; }); A.forEach(function (q) { i = q[2]; e = V.calmN ? 1 : B.back(u01((el - 0.025 * i) / 0.25)); if (e <= 0) return; z = (q[4] > 0.2 ? 0.44 : 0.78) * (0.86 + 0.26 * hs(i, 3)); B.soft(g, q[0], q[1], 32 * z, '#0e0802', 0.75 * a, 0.4); if (i % 2 === 0) { B.pillar(g, q[0], q[1], 24 * z, 150 * z * fl * (0.9 + 0.1 * sin(t * 13 + i)), '#ffc81a', 0.75 * a); for (j = 0; j < 2; j++) B.fire(g, q[0] + (j ? 7 : -7) * z, q[1] + 3, 24 * z, 74 * z * fl, t * 2 + j, i + j * 3, 0.8 * a, ['#d8860c', '#ffd23a', '#fffbd6']); } else PR(g, f1DqWall(i % 4 > 1 ? 1 : 0), q[0], q[1] + 6, z, z * e, a, q[3] * 0.24); }); if (!V.lite) B.embers(g, x, y, 220, 130, t * 1.5, 4, '#ffd23a', 18, a); } });
Q.b.warm('donquixote', [function () { f1DqWall(0); }, function () { f1DqWall(1); }], [function () { f1DqWall(0); }, function () { f1DqWall(1); }, function () { f1DqCut(); }]);
// 맞는 동안 누런 기운이 점점 높이 피어오른다 (마지막 한 칼의 조짐)
X.kind('f1dq_omen', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.9), t = V.calmN ? 0.5 : el, big = p.big, i, j, e, u, z, A = [], PR = Q.b.prop; if (!B) return; y += 6;
  var q = F(V, p), k = V.calmN ? 0.7 : B.io(f); x = q[0]; y = q[1] + 6; a = env(el, p.dur, 0.3, 0.12); B.soft(g, x, y - 26, 60, '#1c1204', 0.6 * a * k, 0.4); B.glow(g, x, y - 70 * k, 90 * k + 20, '#ffd23a', 0.55 * a * k); for (i = 0; i < (V.lite ? 3 : 6); i++) { u = (i - 2.5) * 17; B.fire(g, x + u, y - 14 + 3 * (i % 2), 15, (22 + 58 * k) * (0.7 + 0.5 * hs(i, 2)), t * 1.8 + i, i, a * (0.35 + 0.5 * k), ['#d8860c', '#ffd23a', '#fffbd6']); } if (!V.lite) B.embers(g, x, y - 10, 120, 110, t * 1.6, 3, '#ffd23a', 12, a * k); } });
both(function (big) { K.reg('donquixote', big, { motion: big ? '맞을수록 자란 칼로 크게 가르기' : '일부러 맞고 이 빠진 칼로 베기',
  cast: function (c) { open(c); c.V.dqA = c.a0; c.dim(0.4).castPose(DQ.y).sfx('shout').light(c.ux, c.uy, 36, DQ.y, 0.5, 0.4).streak(5, c.a0, DQ.y, 0.3, 0.3); if (K.G) K.G.buzz(c, [20, 30, 20]); },
  beat: function (c) { c.fx('f1dq_omen', { x: c.ux, y: c.uy, big: big, lx: c.ux, ly: c.uy, tid: c.u.id, dur: (big ? 2.6 : 2.1) + 0.12 }); c.boom('slash').shake(0.26).stop(0.05); if (K.G) K.G.buzz(c, [40, 30, 60]); chips(c, [DQ.y, DQ.w, DQ.s], 5); c.hits(function (x, y, i) { c.fx('uf_scar', { x: x - 0.6, y: y + 0.3, a: c.a0, len: 26, w: 1.6, c: DQ.y, c2: DQ.w, grow: 0.1, dur: 1.1 }); }, 5); var T = big ? 2.6 : 2.1; c.at(T - 0.5, function (c2) { c2.sfx('charge'); if (K.G) K.G.buzz(c2, [10, 50, 10, 50, 10]); }); c.at(T + 0.1, function () { var z = c.u && !c.u.dead && c.pos(c.u.id); if (!z) return; c.boom('slam').boom('quakeHit').shake(big ? 0.45 : 0.32).stop(0.08).flash(DQ.w, big ? 0.09 : 0.07).light(z[0], z[1], 44, DQ.y, 0.8, 0.5); c.fx('dq_after', { x: z[0], y: z[1], a: c.a0, big: big, dur: 1 }); c.fx('f1dq_world', { x: z[0], y: z[1], a: c.a0, big: big, dur: 4.5 }); c.fx('dq_rift', { x: z[0], y: z[1], a: c.a0, len: big ? 180 : 118, dur: 4.5 }); c.wash('#8a5a0c', 0.3, 0.9); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c3) { c3.shake(0.16); }); }); } }); });
})();
