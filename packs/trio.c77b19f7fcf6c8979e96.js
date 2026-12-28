






































var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var SK = DS.SKILLS, own = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
var CFG = DS.TRIO_CFG = {
  charge: 110,         // 싸우는 동안 시간만으로 가득 차는 초
  hit: 0.15,           // 세 사람이 한 번 때릴 때
  hurt: 16,            // 세 사람이 체력의 100%만큼 맞을 때
  start: 15,           // 시나리오 · 갱도 · 물결에 처음 들어설 때 (넘겨받은 값이 없으면)
  pk: [0.45, 0.54, 0.45, 0.52],       // 몫의 세기: 1 · 2단계는 필살기(u_*), 3 · 4단계는 윗길 필살기(ux_*)의 이만큼
  fk: [0.9, 0.9, 0.9, 0.9],                // 끝수 세기 (조율용)
  tier: [3, 4, 4, 5],              // 연출 예산 (skfx.js BUDGET)
  pre: [0.15, 0.35, 1.0, 1.1],     // 첫 몫까지 (3 · 4단계는 띠가 지나가는 동안)
  finPre: [0.3, 0.45, 0.6, 1.05],  // 모으는 빛 → 끝수
  gapMin: 0.45, gapPad: 0.18,
  near: 9,             // 셋의 가운데에서 이 칸 안에 적이 있어야 쓴다
  soloK: 0.33,         // 2.29.0 혼자 삼합 (11단): 쓰는 동안 주는 피해 (11단의 공격이 셋의 합보다 커서 눌러 둔다 — 10단 셋의 삼합기보다 조금 세게)
  soloG: 1.6,          // 혼자 삼합: 게이지가 차는 빠르기 (때리고 맞는 몸이 하나뿐이라)
  off: false
};
DS.TRIO = DS.TRIO || {};
var CLS = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
DS.TRIO_CLS = CLS;

var VAR = DS.TRIO_VAR = {
  inf:  { wall: ['u_bastion', 'ux_bastion', '방패벽'], ram: ['u_ram', 'ux_ram', '성문 박치기'], whirl: ['u_riposte', 'ux_riposte', '반격 회오리'] },
  cav:  { rush: ['u_goldrush', 'ux_goldrush', '돌격'], trample: ['u_stampede', 'ux_stampede', '말발굽'], debt: ['u_debt', 'ux_debt', '빚 받기'] },
  fly:  { stoop: ['u_stoop', 'ux_stoop', '낙하'], gale: ['u_gale', 'ux_gale', '돌개바람'], canopy: ['u_canopy', 'ux_canopy', '날개 그늘'] },
  mar:  { landing: ['u_landing', 'ux_landing', '상륙'], warcry: ['u_warcry', 'ux_warcry', '기합'], anchor: ['u_moor', 'ux_moor', '닻 끌기'] },
  pike: { bar: ['u_crossbar', 'ux_crossbar', '빗장 꿰기'], feast: ['u_feast', 'ux_feast', '연회의 끝'], gate: ['u_gatekeep', 'ux_gatekeep', '문지기'] },
  arc:  { snipe: ['u_oneshot', 'ux_oneshot', '한 대'], volley: ['u_deluge', 'ux_deluge', '화살 폭우'], three: ['u_three', 'ux_three', '갈래 화살'] },
  cle:  { flurry: ['u_flurry', 'ux_flurry', '백렬권'], stance: ['u_stance', 'ux_stance', '부동심'], palm: ['u_palm', 'ux_palm', '파산장'] },
  mon:  { lamp: ['u_lampdance', 'ux_lampdance', '등잔불 춤'], lantern: ['u_lantern', 'ux_lantern', '감빛 등잔'], dawn: ['u_sunrise', 'ux_sunrise', '해돋이'] },
  mag:  { meteor: ['u_skyfire', 'ux_skyfire', '별 떨구기'], bolt: ['u_spellbook', 'ux_spellbook', '적어 둔 주문'], frost: ['u_icejail', 'ux_icejail', '서리 감옥'] },
  sha:  { legion: ['u_newmoon', 'ux_newmoon', '그믐 군단'], veil: ['u_violet', 'ux_violet', '자줏빛 장막'], supper: ['u_supper', 'ux_supper', '망자의 저녁'] }
};
var WORD = { inf: '방패', cav: '말굽', fly: '날개', mar: '물결', pike: '창', arc: '활', cle: '주먹', mon: '등불', mag: '별', sha: '그림자' };      // 없는 짝의 이름에 쓰는 낱말
var PAL = DS.TRIO_PAL = {      // [바탕, 밝음, 그늘]
  inf: ['#5b8fd6', '#cfe3ff', '#24406e'], cav: ['#e8bb45', '#fff6d0', '#8a5a14'], fly: ['#62b0ee', '#dff4ff', '#2a5a86'], mar: ['#2f86a6', '#9fe8ec', '#14405a'], pike: ['#4c9a8a', '#b6f0a0', '#1e4a40'],
  arc: ['#5fae5a', '#d8ff9a', '#2a5a26'], cle: ['#f2d48a', '#fffaf0', '#a8742a'], mon: ['#f09a4a', '#fff0a0', '#8a3a14'], mag: ['#8d6be0', '#e6d6ff', '#3a2a6e'], sha: ['#9a6ad0', '#b6ff5a', '#2b1a3a']
};

var SHAPES = DS.TRIO_SHAPES = ['nova', 'pillar', 'rain', 'cross', 'line', 'wall', 'spiral', 'wave', 'crack', 'sky', 'orbit', 'mirror', 'chase', 'bloom', 'eclipse', 'gate', 'tide', 'forge'];
var TIMES = DS.TRIO_TIMES = ['one', 'many', 'chain', 'delay', 'pull', 'field', 'wave', 'implode', 'sweep', 'echo'];
var MECHS = DS.TRIO_MECHS = ['burst', 'pull', 'knock', 'swap', 'zone', 'reflect', 'clone', 'timeslow', 'steal', 'revive', 'execute', 'shieldwall', 'summon', 'mark', 'detonate', 'root', 'taunt', 'haste', 'drain', 'purge', 'burn', 'chain'];
var AREAS = ['dia', 'ring', 'cross', 'line', 'wall', 'multi', 'all'];
var ATS = ['foe', 'boss', 'self', 'team', 'pick'];
var FORMS = DS.TRIO_FORMS = ['stay', 'wedge', 'line', 'surround', 'scatter', 'stack'];
var CUTS = DS.TRIO_CUTS = ['row', 'stack', 'diag', 'tri', 'mirror', 'burst'];
var SNDS = DS.TRIO_SNDS = ['phase', 'ult', 'bossIn', 'star', 'warn', 'swoosh', 'buff', 'ultReady'];
var PARTS = ['spark', 'ember', 'leaf', 'feather', 'foam', 'dust', 'rune', 'petal', 'ash', 'snow', 'gold', 'ink'];
var TEFF = { pullc: 1, knockc: 1, exec: 1, steal: 1, guard: 1, swap: 1, clone: 1, revive: 1, detonate: 1 };
var EFF_OK = { dmg: 1, heal: 1, buff: 1, status: 1, gauge: 1, knock: 1, pull: 1, taunt: 1, cleanse: 1, chain: 1, hazard: 1, summon: 1, aura: 1, mend: 1, ward: 1 };

var PAS = DS.TRIO_PAS = {      // 2.12.2: 초등학생도 읽게 — 먼저 쉬운 말, 수치는 괄호
  dmg: ['더 세게 때려요 (+{v}%)'], dr: ['덜 아파요 (받는 피해 −{v}%)'], spd: ['더 자주 움직여요 (+{v}%)'], crit: ['치명타가 더 자주 터져요 (+{v}%)'], rng: ['더 멀리 닿아요 (+{v}칸)'],
  vs: ['{s} 적을 더 세게 때려요 (+{v}%)'], exec: ['체력이 30%도 안 남은 적을 더 세게 때려요 (+{v}%)'], boss: ['보스를 더 세게 때려요 (+{v}%)'], open: ['싸움이 시작되고 {d}초 동안 더 세게 때려요 (+{v}%)'],
  heal: ['회복을 더 많이 받아요 (+{v}%)'], hit: ['그냥 때려도 {v}% 확률로 {s}'], drain: ['때린 피해의 {v}%만큼 체력이 차요'], thorns: ['가까이서 때린 적에게 받은 피해의 {v}%를 돌려줘요'],
  guard: ['싸울 때마다 한 번, 쓰러질 만큼 맞아도 체력 1로 버텨요'], near: ['동료가 바로 곁에 있으면 덜 아파요 (받는 피해 −{v}%)'], regen: ['싸우는 동안 5초마다 체력이 {v}%씩 차요'],
  shd: ['싸움이 시작되면 보호막이 생겨요 (최대 체력의 {v}%)'], gain: ['삼합 게이지가 더 빨리 차요 (+{v}%)'], killg: ['적을 쓰러뜨리면 삼합 게이지가 차요 (+{v})'], kin: ['데려온 병사와 불러낸 것이 더 세게 때려요 (+{v}%)'],
  purge: ['{v}초마다 나쁜 상태를 하나 없애요']
};
var ST_NAME = { slow: '느려진', mark: '표식 붙은', burn: '불붙은', wet: '물에 젖은', poison: '독에 걸린', low: '체력이 절반도 안 남은', curse: '약해진' };
var ST_HIT = { slow: '적을 느리게 해요', mark: '적에게 표식을 붙여요', burn: '적에게 불을 붙여요', wet: '적을 물에 젖게 해요', poison: '적을 독에 걸리게 해요' };
DS.TRIO_TXT = {
  skill: '삼합기', pas: '삼합 효과', dex: '삼합 도감', stage: '{n}단계', btn: '삼합기',
  ready: '삼합기를 쓸 수 있어요', aim: '삼합기: 칠 곳을 눌러요. 빈 곳을 두 번 누르면 그만둬요',
  why: { none: '삼합이 없어요. 병과가 모두 다른 세 사람이 나가야 해요', charge: '삼합 게이지가 아직 덜 찼어요', down: '세 사람이 모두 서 있어야 써요', down1: '11단이 서 있어야 써요', peace: '싸움 중에만 쓸 수 있어요', nofoe: '가까이에 적이 없어요', run: '삼합기를 쓰는 중이에요', end: '싸움이 끝났어요' }
};
DS.trioBase = function (c) {
  var C = c && DS.CLASSES[c]; if (!C) return null;
  if (!C.master) return CLS.indexOf(c) >= 0 ? c : null;
  if (DS.RISE_BASE && own(DS.RISE_BASE, c)) return DS.RISE_BASE[c];
  var F = DS.FAMILY && DS.FAMILY[C.fam]; return F ? F.members[0] : null;
};
DS.trioKey = function (a, b, c) {
  var L = (Array.isArray(a) ? a : [a, b, c]).map(DS.trioBase);
  if (L.length !== 3 || L.some(function (x) { return !x; }) || L[0] === L[1] || L[1] === L[2] || L[0] === L[2]) return null;
  return L.slice().sort().join('+');
};
DS.trioStage = function (avg) { var a = Math.floor(+avg || 1); return a >= 10 ? 4 : a >= 7 ? 3 : a >= 4 ? 2 : 1; };
DS.trioKeys = function () { var out = []; for (var i = 0; i < CLS.length; i++) for (var j = i + 1; j < CLS.length; j++) for (var k = j + 1; k < CLS.length; k++) out.push([CLS[i], CLS[j], CLS[k]].sort().join('+')); return out.sort(); };
DS.trioAdd = function (key, e) {
  if (!e) return false; DS.TRIO[key] = e; e.key = key; delete FB[key]; return true;
};
function s4(v, st) { return Array.isArray(v) && v.length === 4 ? v[Math.max(0, Math.min(3, st - 1))] : v; }      // 단계 글 (외침)
function n4(v, st) { return Array.isArray(v) && v.length === 4 && typeof v[0] === 'number' ? v[Math.max(0, Math.min(3, st - 1))] : v; }
function at4(o, st) {      // 효과 하나의 n4 칸을 단계 값으로 (얕게 — 배열 칸만)
  var r = {}, k; for (k in o) r[k] = n4(o[k], st); return r;
}
DS.trioN4 = n4;

var FB = {};
function fallback(key) {
  if (FB[key]) return FB[key];
  var cs = key.split('+'), w = cs.map(function (c) { return WORD[c]; }).join('·');
  var e = { key: key, fb: 1, name: cs.map(function (c) { return WORD[c].charAt(0); }).join(''), names: [w + ' 합공', w + ' 연환', w + ' 대합공', w + ' 극의'], fl: '서로 다른 세 집이 처음 맞춘 호흡.',
    order: cs.slice(), ph: {}, shout: ['셋이 간다', '셋이 하나다', '물러서지 마라', '이것이 삼합이다'], open: { form: 'stay', cut: 'row', snd: 'phase' },
    fin: { at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'burst', eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'all' }], fx: { shape: 'nova', parts: 'spark' } },
    ride: [{ txt: '맞은 적을 둔화시킨다', eff: [{ t: 'status', s: 'slow', dur: 8 }] }, { txt: '맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -40 }] }, { txt: '셋에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.0, dur: 12, to: 'ally', r: 3 }] }],
    pas: { mods: [{ to: 'all', k: 'dmg', v: [3, 5, 7, 9] }] } };
  cs.forEach(function (c) { e.ph[c] = Object.keys(VAR[c])[0]; });
  return (FB[key] = e);
}
DS.trioEntry = function (key) { return key ? (own(DS.TRIO, key) ? DS.TRIO[key] : fallback(key)) : null; };
DS.trioName = function (key, st) { var e = DS.trioEntry(key); return e ? e.names[Math.max(0, Math.min(3, (st || 1) - 1))] : ''; };
DS.trioClsName = function (c) { return (DS.CLASSES[c] || {}).name || c; };


function scaleEff(e, k) {
  var r = JSON.parse(JSON.stringify(e));
  if ((r.t === 'dmg' || r.t === 'chain' || r.t === 'heal' || r.t === 'aura' || r.t === 'mend' || r.t === 'ward' || (r.t === 'buff' && r.s === 'shd')) && r.m) r.m = +(r.m * k).toFixed(3);
  return r;
}
DS.trioPhaseSk = function (c, v, st) {
  var row = VAR[c] && VAR[c][v]; if (!row) return null;
  st = Math.max(1, Math.min(4, st || 1));
  var id = 'tp_' + c + '_' + v + '_' + st; if (SK[id]) return id;
  var base = st <= 2 ? row[0] : row[1]; if (!SK[base]) base = row[0];
  var B = SK[base]; if (!B) return null;
  var S = JSON.parse(JSON.stringify(B)), k = CFG.pk[st - 1];
  delete S.ult; delete S.cast; delete S.cd; delete S.bult; delete S.ai; S.mp = 0; S.tick = 0; S.trio = 1; S.tb = base; S.tp = [c, v, st];
  S.eff = (B.eff || []).map(function (e) { return scaleEff(e, k); });
  if (B.zone) { S.zone = JSON.parse(JSON.stringify(B.zone)); if (S.zone.eff) S.zone.eff = S.zone.eff.map(function (e) { return scaleEff(e, k); }); if (S.zone.end) S.zone.end = S.zone.end.map(function (e) { return scaleEff(e, k); }); }
  S.desc = row[2];
  SK[id] = S;
  var F = DS.SKFX && DS.SKFX[base];
  if (F && DS.skfx && DS.skfx.reg) { var G = {}, q; for (q in F) G[q] = F[q]; G.tier = CFG.tier[st - 1]; DS.skfx.reg(id, G); }
  return id;
};
function finSk(key) {
  var id = 'tf_' + key.replace(/\+/g, '_');
  if (!SK[id]) SK[id] = { name: '삼합기', mp: 0, tick: 0, tg: 'self', side: 'enemy', fx: 'holy', trio: 1, eff: [{ t: 'dmg', m: 1 }], desc: '' };
  return id;
}
function phaseDur(S) { var B = S.beats || [0], d = (S.fall ? (S.fall.delay == null ? 0.8 : S.fall.delay) : 0) + B[B.length - 1]; return d; }


function pasLines(e, st) {
  return ((e.pas && e.pas.mods) || []).map(function (m) {
    var P = PAS[m.k]; if (!P) return '';
    var v = n4(m.v, st), who = m.to === 'all' || !m.to ? '셋 모두' : m.to === 'kin' ? '데려온 병사' : DS.trioClsName(m.to);
    if (m.k === 'rng' && !(v > 0)) return '';
    var t = P[0].replace('{v}', v).replace('{d}', m.dur || 10).replace('{s}', m.k === 'hit' ? (ST_HIT[m.s] || m.s) : (ST_NAME[m.s] || m.s || ''));
    return m.k === 'kin' || m.to === 'kin' ? t : who + ': ' + t;
  }).filter(Boolean);
}

function jong(w) { var c = String(w || '').replace(/[^가-힣0-9]+$/, ''), ch = c.charCodeAt(c.length - 1); if (ch >= 0xac00 && ch <= 0xd7a3) return (ch - 0xac00) % 28 > 0; return /[013678]$/.test(c); }
function jo(w, a, b) { return w + (jong(w) ? a : b); }      // 받침이면 a (이 · 을 · 은 · 으로), 아니면 b
function pct(x) { return Math.round(Math.abs(x) * 100); }
function statOf(x, by) { var ty = x.type || (by && DS.CLASSES[by] && DS.CLASSES[by].dtype) || 'phys'; return x.stat === 'mix' ? '공격과 마공' : x.stat === 'atk' ? '공격' : ty === 'phys' ? '공격' : '마공'; }      // engine calc 와 같은 셈
var HZ = { fire: '불길', frost: '얼음', poison: '독 웅덩이', dark: '어둠' };
function effTxt(x, st, by, F) {
  var v = function (q) { return n4(x[q], st); }, cn = function (c) { return DS.trioClsName(c && c !== 'all' ? c : by); };
  var par = function (a, d) { return a || d ? ' (' + [a, d ? d + '초' : ''].filter(Boolean).join(', ') + ')' : ''; };
  var foe = !x.to || x.to === 'foe', who = x.to === 'self' ? cn(x.by) : '우리 편';
  switch (x.t) {
    case 'dmg': {
      var t = (F && F.ride ? '한 번 더 때려요' : '적에게 피해를 줘요') + par(statOf(x, x.by && x.by !== 'all' ? x.by : by) + '의 ' + (+v('m')).toFixed(1).replace(/\.0$/, '') + '배' + (x.by === 'all' ? ', 셋이 한 번씩' : ''));
      if (x.vs) t += '. ' + (ST_NAME[x.vs] || x.vs) + ' 적에게는 ' + (x.vx || 1.5) + '배';
      if (x.drain) t += '. 준 피해의 ' + pct(v('drain')) + '%만큼 체력이 차요';
      if (x.share) t += '. 준 피해의 ' + pct(v('share')) + '%로 다친 동료를 고쳐요';
      return t; }
    case 'chain': return '번개처럼 옆의 적 ' + v('n') + '명에게 차례로 옮겨 가요';
    case 'detonate': return '적에게 걸린 불 · 독 · 젖음 · 표식 · 느려짐을 터뜨려요. 하나마다 피해가 더 들어가요';
    case 'exec': return '체력이 ' + pct(v('p')) + '%도 안 남은 적은 바로 쓰러뜨려요 (보스는 빼고)';
    case 'buff': {
      var p = v('p'), nm = { atk: '공격', def: '방어', quick: '빠르기', spd: '빠르기' }[x.s] || x.s;
      if (x.s === 'shd') return who + '에게 보호막을 씌워요' + par('', v('dur'));
      if (x.s === 'ctr') return jo(who, '이', '가') + ' 가까이서 맞으면 되받아쳐요' + par('공격의 ' + Math.abs(p) + '%', v('dur'));
      if (foe) return '적의 ' + jo(nm, '이', '가') + ' 떨어져요' + par('−' + Math.abs(p) + '%', v('dur'));
      if (x.s === 'quick') return jo(who, '이', '가') + ' 더 빨리 움직여요' + par('+' + p + '%', v('dur'));
      return who + '의 ' + jo(nm, '이', '가') + ' 올라가요' + par('+' + p + '%', v('dur')); }
    case 'status': {
      var d = v('dur');
      if (x.s === 'slow') return '적을 느리게 만들어요' + par('', d);
      if (x.s === 'burn') return '적에게 불을 붙여요. 불붙은 적은 계속 조금씩 다쳐요' + par('', d);
      if (x.s === 'poison') return '적을 독에 걸리게 해요. 계속 조금씩 다쳐요' + par('', d);
      if (x.s === 'wet') return '적을 물에 젖게 해요' + par('', d);
      if (x.s === 'mark') return '적에게 표식을 붙여요. 표식 붙은 적은 누구에게 맞아도 ' + (v('p') || 20) + '% 더 아파요' + par('', d);
      return '적에게 「' + x.s + '」' + par('', d); }
    case 'gauge': { var g = v('v'); if (x.to === 'ally') return '우리 편 행동 게이지를 채워 줘요 (+' + g + ')'; if (x.to === 'self') return cn(x.by) + '의 행동 게이지가 차요 (+' + g + ')'; return '적의 행동 게이지를 깎아요 (−' + Math.abs(g) + ')'; }
    case 'steal': return '적의 행동 게이지를 빼앗아 셋이 나눠 가져요 (' + v('v') + '씩)';
    case 'knock': return '적을 ' + (v('n') || 1) + '칸 밀어내요';
    case 'knockc': return '가운데에서 바깥으로 적을 ' + (v('n') || 1) + '칸 밀어내요';
    case 'pull': case 'pullc': return '적을 가운데로 ' + (v('n') || 1) + '칸 끌어와요';
    case 'taunt': return '근처 적이 ' + cn(x.by) + '만 노려요' + par('', v('dur'));
    case 'swap': return jo(cn(x.by), '이', '가') + ' 가장 센 적과 자리를 바꿔요';
    case 'guard': return '셋이 ' + v('dur') + '초 동안 쓰러지지 않아요 (체력 1로 버텨요)';
    case 'clone': return '셋이 저마다 그림자 병사를 ' + (v('n') || 1) + '명씩 불러요' + par('', v('dur'));
    case 'summon': { var M = DS.MERCS && DS.MERCS[x.type]; return (M ? M.name : '병사') + ' ' + (v('n') || 1) + '명을 불러내요' + par('', v('dur')); }
    case 'revive': return '체력이 ' + pct(v('p')) + '%도 안 남은 우리 편을 크게 고치고 나쁜 상태를 없애요';
    case 'heal': return '둘레의 우리 편 체력을 고쳐요 (마공의 ' + v('m') + '배)';
    case 'aura': return '둘레 ' + (v('r') || 3) + '칸 안의 우리 편 체력을 고쳐요';
    case 'mend': return '가장 많이 다친 동료 한 명을 고쳐요';
    case 'ward': return '가장 많이 다친 동료 한 명에게 보호막을 씌워요';
    case 'cleanse': return '우리 편의 나쁜 상태를 없애요';
    case 'hazard': { var hz = HZ[x.k] || '위험한 땅'; return '땅에 ' + jo(hz, '을', '를') + ' ' + v('dur') + '초 동안 남겨요. 그 위의 적은 계속 다쳐요' + (x.s === 'slow' ? ' (느려져요)' : x.s === 'burn' ? ' (불붙어요)' : ''); }
  }
  return '';
}
var AT_TXT = { foe: '적이 모인 곳', boss: '보스 쪽', self: '자기 둘레', team: '우리 셋 둘레', pick: '내가 누른 곳' };
var AREA_TXT = { dia: '둥글게', ring: '고리 모양으로', cross: '십자 모양으로', line: '한 줄로 길게', wall: '벽처럼 가로로' };
function finWhere(f, st) {
  var a = f.area || 'dia', r = n4(f.r, st);
  if (a === 'multi') return '가장 센 적 ' + (n4(f.n, st) || 3) + '명을 노려요';
  if (a === 'all') return '근처의 적을 모두 노려요';
  return (AT_TXT[f.at] || '적이 모인 곳') + '에 ' + (AREA_TXT[a] || '') + ' 써요' + (a === 'dia' || a === 'ring' ? ' (' + r + '칸)' : '');
}
function finHow(f, st) {
  var t = f.time || { k: 'one' }, n = n4(t.n, st);
  switch (t.k) {
    case 'many': return (n || 4) + '번 나눠서 때려요';
    case 'chain': return '적에서 적으로 ' + (n || 5) + '번 튕겨요';
    case 'delay': return '표시를 남기고 잠깐 뒤에 터져요';
    case 'pull': return '적을 끌어모은 다음 때려요';
    case 'field': return '그 자리에 ' + (t.dur || 5) + '초 동안 남아서 계속 효과를 줘요';
    case 'wave': return '가운데에서 바깥으로 퍼져 나가요';
    case 'implode': return '바깥에서 가운데로 조여 와요';
    case 'sweep': return '한쪽 끝에서 끝까지 쓸고 지나가요';
    case 'echo': return '한 번 치고, 잠깐 뒤에 한 번 더 울려요';
  }
  return '한 번에 크게 쳐요';
}
DS.trioPlain = function (key, st) {
  var e = DS.trioEntry(key); if (!e) return null; st = Math.max(1, Math.min(4, st || 1));
  var f = e.fin || {}, by = f.by && f.by !== 'all' ? f.by : (e.order || key.split('+'))[2], seen = {}, L = function (list) { return (list || []).map(function (x) { return effTxt(x, st, by, f); }).filter(function (t) { if (!t || seen[t]) return false; seen[t] = 1; return true; }); };
  var fin = [finWhere(f, st) + '. ' + finHow(f, st) + '.'].concat(L(f.eff));
  if (f.pulse && f.pulse.length) { var pl = L(f.pulse); if (pl.length) fin.push('머무는 동안 계속: ' + pl.join(', ')); }
  var LR = function (list) { return (list || []).map(function (x) { return effTxt(x, st, by, { ride: 1 }); }).filter(Boolean); };
  var ride = (e.ride || []).map(function (r, i) { var t = LR(r.eff); if (r.pulse) { var q = (r.pulse || []).map(function (x) { return effTxt(x, st, by); }).filter(Boolean); if (q.length) t.push('머무는 동안 계속: ' + q.join(', ')); } return { st: i + 2, on: st >= i + 2, txt: t.join('. ') || r.txt }; });
  return { by: f.by === 'all' ? '셋이 함께' : DS.trioClsName(by), fin: fin, ride: ride };
};
DS.trioPasLines = function (key, st) { var e = DS.trioEntry(key); return e ? pasLines(e, st) : []; };
function rideOf(e, st) { var out = []; (e.ride || []).forEach(function (r, i) { if (r && st >= i + 2) out.push(r); }); return out; }
DS.trioInfo = function (key, st) {
  var e = DS.trioEntry(key); if (!e) return null; st = Math.max(1, Math.min(4, st || 1));
  var cs = e.order || key.split('+');
  return { key: key, e: e, st: st, fb: !!e.fb, title: e.name, name: e.names[st - 1], shout: s4(e.shout, st) || '', fl: e.fl || '',
    phases: cs.map(function (c) { var v = (e.ph || {})[c] || Object.keys(VAR[c])[0], row = VAR[c][v]; return { cls: c, v: v, name: row ? row[2] : v, cn: DS.trioClsName(c) }; }),
    pas: pasLines(e, st), ride: rideOf(e, st).map(function (r) { return r.txt; }),
    next: st < 4 ? { st: st + 1, name: e.names[st], ride: (e.ride || [])[st - 1] ? e.ride[st - 1].txt : '', pas: pasLines(e, st + 1), need: [4, 7, 10][st - 1] } : null };
};


var BAD_GLYPH = ['\ud018', '\ub3d5', '\uc11c\ud23d', '\ub9f7', '\ub08d', '\ud508'];      // 글꼴에 없는 글자 (tools/fontcheck.py) — 이 파일이 그 글자를 지니지 않게 코드로 적는다
function txtBad(t) {
  if (typeof t !== 'string') return '글이 아니다';
  if (/위력/.test(t)) return '「위력」';
  if (/[–—]/.test(t)) return '긴 줄표';
  for (var i = 0; i < BAD_GLYPH.length; i++) if (t.indexOf(BAD_GLYPH[i]) >= 0) return '글꼴에 없는 글자 「' + BAD_GLYPH[i] + '」';
  return '';
}
function len(t) { return Array.from(String(t || '')).length; }
function pasSig(e) { return ((e.pas && e.pas.mods) || []).map(function (m) { return m.k + (m.s ? ':' + m.s : '') + '@' + (m.to || 'all'); }).sort().join(','); }
function finSig(e) { var f = e.fin || {}; return [(f.fx || {}).shape, (f.time || {}).k, f.mech].join('/'); }
DS.trioSig = function (key) { var e = DS.trioEntry(key); return e ? { fin: finSig(e), pas: pasSig(e) } : null; };
DS.trioCheck = function (keys) {
  var P = [], seenFin = {}, seenPas = {}, words = {};
  keys = keys || Object.keys(DS.TRIO);
  keys.forEach(function (key) {
    var e = DS.TRIO[key], bad = function (m) { P.push(key + ': ' + m); }, tx = function (where, t, max) { var w = txtBad(t); if (w) bad(where + ' ' + w); else if (max && len(t) > max) bad(where + ' 「' + t + '」 ' + max + '자를 넘는다'); };
    if (!e) { bad('없다'); return; }
    var cs = key.split('+');
    if (DS.trioKey(cs) !== key) { bad('열쇠가 맞지 않다 (병과 셋을 영문 순으로)'); return; }
    if (!e.name || len(e.name) < 2 || len(e.name) > 6) bad('name 은 2~6자'); else tx('name', e.name);
    if (!Array.isArray(e.names) || e.names.length !== 4) bad('names 는 넷');
    else {
      e.names.forEach(function (n, i) { if (!n || len(n) < 2) bad('names[' + i + '] 이 비었다'); else tx('names[' + i + ']', n, 12); });
      if (e.names.some(function (n, i) { return e.names.indexOf(n) !== i; })) bad('names 가 겹친다');
      var ws = {}; e.names.concat([e.name]).join(' ').split(/[\s·]+/).forEach(function (w) { if (len(w) >= 2) ws[w] = 1; });
      for (var w in ws) (words[w] || (words[w] = [])).push(key);
    }
    if (e.fl) tx('fl', e.fl, 40); else bad('fl 이 없다');
    if (!Array.isArray(e.order) || e.order.length !== 3 || e.order.slice().sort().join('+') !== key) bad('order 는 세 병과의 순열');
    cs.forEach(function (c) { var v = e.ph && e.ph[c]; if (!v || !VAR[c][v]) bad('ph.' + c + ' 「' + v + '」 은 없는 몸짓 (' + Object.keys(VAR[c]).join(' · ') + ')'); });
    if (e.say) for (var sc in e.say) { if (cs.indexOf(sc) < 0) bad('say.' + sc + ' 는 이 짝의 병과가 아니다'); else tx('say.' + sc, e.say[sc], 16); }
    if (!Array.isArray(e.shout) || e.shout.length !== 4) bad('shout 는 넷'); else e.shout.forEach(function (t, i) { tx('shout[' + i + ']', t, 18); });
    var o = e.open || {};
    if (o.form && FORMS.indexOf(o.form) < 0) bad('open.form 「' + o.form + '」'); if (o.cut && CUTS.indexOf(o.cut) < 0) bad('open.cut 「' + o.cut + '」'); if (o.snd && SNDS.indexOf(o.snd) < 0) bad('open.snd 「' + o.snd + '」');
    var f = e.fin;
    if (!f) bad('fin 이 없다');
    else {
      if (f.by && f.by !== 'all' && cs.indexOf(f.by) < 0) bad('fin.by 「' + f.by + '」');
      if (f.at && ATS.indexOf(f.at) < 0) bad('fin.at 「' + f.at + '」');
      if (AREAS.indexOf(f.area || 'dia') < 0) bad('fin.area 「' + f.area + '」');
      if (!f.time || TIMES.indexOf(f.time.k) < 0) bad('fin.time.k (' + TIMES.join(' · ') + ')');
      if (MECHS.indexOf(f.mech) < 0) bad('fin.mech 「' + f.mech + '」 (' + MECHS.join(' · ') + ')');
      if (!f.fx || SHAPES.indexOf(f.fx.shape) < 0) bad('fin.fx.shape (' + SHAPES.join(' · ') + ')');
      if (f.fx && f.fx.parts && PARTS.indexOf(f.fx.parts) < 0) bad('fin.fx.parts 「' + f.fx.parts + '」');
      if (f.fx && f.fx.motif) f.fx.motif.forEach(function (m) { if (CLS.indexOf(m) < 0) bad('fin.fx.motif 「' + m + '」'); });
      var chk = function (L, where) { (L || []).forEach(function (x, i) { if (!x || (!EFF_OK[x.t] && !TEFF[x.t])) bad(where + '[' + i + '] 모르는 효과 「' + (x && x.t) + '」'); else if (x.by && x.by !== 'all' && cs.indexOf(x.by) < 0) bad(where + '[' + i + '].by'); for (var q in x) if (Array.isArray(x[q]) && x[q].length !== 4 && typeof x[q][0] === 'number') bad(where + '[' + i + '].' + q + ' 는 넷(n4)'); }); };
      if (!f.eff || !f.eff.length) bad('fin.eff 가 비었다'); chk(f.eff, 'fin.eff'); chk(f.pulse, 'fin.pulse');
      if (f.time && f.time.k === 'field' && !(f.pulse && f.pulse.length)) bad('field 박자에는 pulse 가 있어야 한다');
      var allE = (f.eff || []).concat(f.pulse || []), hasT = function (t) { return allE.some(function (x) { return x.t === t; }); }, NEED = { clone: 'clone', swap: 'swap', steal: 'steal', revive: 'revive', execute: 'exec', detonate: 'detonate', summon: 'summon', taunt: 'taunt', chain: 'chain' };
      if (NEED[f.mech] && !hasT(NEED[f.mech])) bad('fin.mech 「' + f.mech + '」 인데 효과 「' + NEED[f.mech] + '」 가 없다');
      if (f.mech === 'zone' && (f.time || {}).k !== 'field') bad('fin.mech 「zone」 은 time.k = field');
      if (f.mech === 'pull' && (f.time || {}).k !== 'pull' && !hasT('pullc') && !hasT('pull')) bad('fin.mech 「pull」 인데 끌어오는 효과가 없다');
      var fs = finSig(e); if (seenFin[fs]) bad('끝수 꼴(꼴/박자/수 ' + fs + ')이 ' + seenFin[fs] + ' 와 같다'); else seenFin[fs] = key;
    }
    if (!Array.isArray(e.ride) || e.ride.length !== 3) bad('ride 는 셋 (2 · 3 · 4단계)'); else e.ride.forEach(function (r, i) { if (!r || !r.txt) bad('ride[' + i + '].txt'); else tx('ride[' + i + '].txt', r.txt, 40); if (r) { chk(r.eff, 'ride[' + i + '].eff'); chk(r.pulse, 'ride[' + i + '].pulse'); } if (r && !(r.eff && r.eff.length) && !(r.pulse && r.pulse.length)) bad('ride[' + i + '] 효과가 없다'); });
    if (!e.pas || !e.pas.mods || !e.pas.mods.length) bad('pas.mods 가 없다');
    else {
      e.pas.mods.forEach(function (m, i) { if (!PAS[m.k]) bad('pas.mods[' + i + '].k 「' + m.k + '」'); if (m.to && m.to !== 'all' && m.to !== 'kin' && cs.indexOf(m.to) < 0) bad('pas.mods[' + i + '].to 「' + m.to + '」'); if (!Array.isArray(m.v) || m.v.length !== 4) bad('pas.mods[' + i + '].v 는 넷'); if ((m.k === 'vs' || m.k === 'hit') && !m.s) bad('pas.mods[' + i + '].s 가 없다'); });
      var ps = pasSig(e); if (seenPas[ps]) bad('삼합 효과 꼴 「' + ps + '」 이 ' + seenPas[ps] + ' 와 같다'); else seenPas[ps] = key;
      if (e.pas.fl) tx('pas.fl', e.pas.fl, 40);
    }
  });
  var ALLOW = 2, COMMON = { '삼합': 1 };
  var nm = {}; keys.forEach(function (key) { var e = DS.TRIO[key]; if (!e) return; [e.name].concat(e.names || []).forEach(function (n, i) { if (!n) return; var q = n.replace(/\s+/g, ''); if (!i || q.length >= 3) { var o = nm[q] || (nm[q] = []); if (o.indexOf(key) < 0) o.push(key); } }); });
  for (var q in nm) if (nm[q].length > 1) P.push('이름 「' + q + '」 이 여러 짝에 있다: ' + nm[q].join(' '));      // 짝 이름 · 단계 이름은 짝마다 제 것
  for (var w in words) if (!COMMON[w] && words[w].length > ALLOW) P.push('낱말 「' + w + '」 을 ' + words[w].length + '짝이 쓴다 (' + ALLOW + '짝까지): ' + words[w].join(' '));
  return P;
};

DS.trioTable = function () {
  var keys = Object.keys(DS.TRIO).sort(), rows = [], used = { shape: {}, time: {}, mech: {}, pas: {}, form: {}, cut: {} };
  keys.forEach(function (k) {
    var e = DS.TRIO[k], f = e.fin || {}, sh = (f.fx || {}).shape, tm = (f.time || {}).k, o = e.open || {};
    [['shape', sh], ['time', tm], ['mech', f.mech], ['form', o.form], ['cut', o.cut]].forEach(function (p) { used[p[0]][p[1]] = (used[p[0]][p[1]] || 0) + 1; });
    ((e.pas && e.pas.mods) || []).forEach(function (m) { used.pas[m.k] = (used.pas[m.k] || 0) + 1; });
    rows.push([k, e.name, sh, tm, f.mech, f.area || 'dia', f.at || 'foe', pasSig(e), o.form || '-', o.cut || '-'].join(' | '));
  });
  var unused = function (L, u) { return L.filter(function (x) { return !u[x]; }).join(' · ') || '(없음)'; };
  return ['key | name | shape | time | mech | area | at | passive | form | cut'].concat(rows).concat([
    'unused shape: ' + unused(SHAPES, used.shape), 'unused time: ' + unused(TIMES, used.time), 'unused mech: ' + unused(MECHS, used.mech),
    'unused passive k: ' + unused(Object.keys(PAS), used.pas), 'unused form: ' + unused(FORMS, used.form), 'unused cut: ' + unused(CUTS, used.cut),
    'used counts: ' + JSON.stringify(used)]).join('\n');
};


DS.trioFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  if (s.trio == null) return s;
  if (!Array.isArray(s.trio)) { delete s.trio; return s; }
  var out = [];
  s.trio.forEach(function (k) { if (typeof k !== 'string' || k.length > 20) return; var p = k.split('+'); if (p.length !== 3 || DS.trioKey(p) !== k || out.indexOf(k) >= 0) return; out.push(k); });
  if (out.length) s.trio = out.sort().slice(0, 120); else delete s.trio;
  return s;
};
DS.trioSeen = function (s, key) { return !!(s && Array.isArray(s.trio) && s.trio.indexOf(key) >= 0); };
DS.trioMark = function (s, key) {
  if (!s || !key || DS.trioKey(key.split('+')) !== key || DS.trioSeen(s, key)) return false;
  if (!Array.isArray(s.trio)) s.trio = [];
  s.trio.push(key); s.trio.sort(); return true;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) DS.trioFix(r); return r; };

function soloAsc(u) { var C = u && DS.CLASSES[u.cls], k = u && (u.tk || (C && C.asc)), A = k && DS.ASC ? DS.ASC[k] : null; return A && (u.tier || 0) >= 11 && DS.trioKey(A.cs) ? A : null; }
DS.trioSoloOf = soloAsc;
DS.trioSoloSave = function (s) {
  return s && s.chars && DS.partyIds ? soloInParty(s,DS.partyIds(s)) : null;
};
function soloInParty(s, ids) {
  if (!DS.ascOf) return null;
  var i;
  for (i = 0; i < ids.length; i++) {
    var ch = s.chars[ids[i]], w = ch && (ids[i] === +s.hero ? ch.ps : DS.bearer ? DS.bearer(s, ch, 1) : null), A = w ? DS.ascOf(w) : null, key = A ? DS.trioKey(A.cs) : null;
    if (key) return { key: key, st: 4, avg: 11, tiers: [11], cls: A.cs.map(DS.trioBase), ids: [ids[i]], solo: ids[i], A: A };
  }
  return null;
}

DS.trioOfSave = function (s) {
  if (!s || !s.chars || !DS.partyIds) return null;
  return DS.trioOfParty(s,DS.partyIds(s));
};

DS.trioOfParty = function (s, ids) {
  var cls = [], ts = [];
  var so = soloInParty(s,ids); if (so) return so;
  if (ids.length !== 3) return null;
  ids.forEach(function (id) { var ch = s.chars[id], b = ch && (id === +s.hero ? ch.ps : DS.bearer ? DS.bearer(s, ch, 1) : null), L = b && DS.pL ? DS.pL(b) : ch ? ch.L : 1; cls.push(ch ? ch.cls : ''); ts.push(DS.tierOfL(L || 1)); });
  var key = DS.trioKey(cls); if (!key) return null;
  var avg = (ts[0] + ts[1] + ts[2]) / 3;
  return { key: key, st: DS.trioStage(avg), avg: avg, tiers: ts, cls: cls.map(DS.trioBase), ids: ids };
};


var P = DS.Sim && DS.Sim.prototype; if (!P) return;
function dist(a, b) { return DS.fpDist ? DS.fpDist(a, b) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function md(x, y, v) { var bw = v.fw || 1, bh = v.fh || 1; return Math.max(0, v.x - x, x - (v.x + bw - 1)) + Math.max(0, v.y - y, y - (v.y + bh - 1)); }

DS.trioArm = function (sim, s, o) {
  if (!sim) return null;
  o = o || {};
  var old = sim.tri;
  if (CFG.off || sim.mode === 'town' || sim.units.some(function (u) { return u.arena; })) { if (old) sim.trioOff(); return null; }
  var us = [];
  if (s && s.chars && DS.partyIds) DS.partyIds(s).forEach(function (id) { var u = sim.byId['c' + id]; if (u && u.side === 'ally' && u.role === 'cmd') us.push(u); });
  else us = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.shade; });
  var solo = null, sa = null; us.some(function (u) { var A = soloAsc(u); if (A) { solo = u; sa = A; return true; } return false; });
  var key = solo ? DS.trioKey(sa.cs) : us.length === 3 ? DS.trioKey(us.map(function (u) { return u.cls; })) : null;
  if (!key) { if (old) sim.trioOff(); return null; }
  var ids = solo ? [solo.id, solo.id, solo.id] : us.map(function (u) { return u.id; }), cl3 = solo ? sa.cs.map(DS.trioBase) : us.map(function (u) { return DS.trioBase(u.cls); });
  var keep = old && old.key === key && (old.solo || null) === (solo ? solo.id : null), cg = o.carry && o.carry.key === key && isFinite(+o.carry.g) ? +o.carry.g : null;
  var g = Math.max(0, Math.min(100, keep ? old.g : cg != null ? cg : o.g != null ? +o.g || 0 : sim.mode === 'zone' ? 0 : CFG.start));
  if (old && !keep) sim.trioOff();
  if (keep && old.run) { sim.tri = old; old.ids = ids; sim.trioSync(true); return old; }
  var T = sim.tri = { key: key, e: DS.trioEntry(key), ids: ids, cls: cl3, solo: solo ? solo.id : null, st: 0, g: g, rdy: false, run: null, n: 0, acc: 0, c0: false, cbT: -1e9, fight: 0, rgT: 0, pgT: 0, sig: '' };
  T.rdy = g >= 100;
  sim.trioSync(true);
  return T;
};
P.trioOff = function () {
  var self = this; this.units.forEach(function (u) { if (u.trP) { delete u.trP; delete u.trK; } });
  if (this.tri && this.tri.run) this.emit({ t: 'trioEnd', cancel: true });
  this.tri = null; this.emit({ t: 'trioSet', key: null });
};
P.trioMem = function (c) { var T = this.tri; if (!T) return null; var i = T.cls.indexOf(c); return i >= 0 ? this.byId[T.ids[i]] || null : null; };
P.trioUnits = function () { var T = this.tri, self = this, out = []; if (T) T.ids.forEach(function (id) { var u = self.byId[id]; if (u && out.indexOf(u) < 0) out.push(u); }); return out; };      // 혼자 삼합이면 한 사람
P.trioNeed = function () { return this.tri && this.tri.solo ? 1 : 3; };

P.trioSync = function (force) {
  var T = this.tri; if (!T) return;
  var us = this.trioUnits(); if (us.length !== this.trioNeed()) return;
  var avg = us.reduce(function (a, u) { return a + u.tier; }, 0) / us.length, st = DS.trioStage(avg);
  if (st !== T.st) { T.st = st; T.avg = avg; force = true; this.emit({ t: 'trioSet', key: T.key, st: st, ids: T.ids.slice() }); }
  var sig = T.key + '|' + st + '|' + this._ver;
  if (force || sig !== T.sig) { T.sig = sig; this.trioPas(); }
  if (this.combat && !T.c0) { T.c0 = true; T.cbT = this.t; T.fight++; T.rgT = this.t; T.pgT = this.t; this.trioFightStart(); }
  else if (!this.combat && T.c0) T.c0 = false;
  if (this.combat) {
    var M = T.mods || {}, self = this;
    if (M.regen && this.t - T.rgT >= 5) { T.rgT = this.t; us.forEach(function (u) { var v = M.regen[u.id]; if (v && !u.dead) self.heal(u, u.mhp * v / 100); }); }
    if (M.purge) us.forEach(function (u) { var v = M.purge[u.id]; if (!v || u.dead) return; if (self.t - (u._trPg || T.cbT) >= v) { u._trPg = self.t; var k; for (k in u.st) { delete u.st[k]; self.emit({ t: 'statusEnd', id: u.id, s: k }); break; } } });
  }
};
P.trioPas = function () {
  var T = this.tri, e = T.e, st = T.st, self = this, mods = (e.pas && e.pas.mods) || [], M = {};
  this.units.forEach(function (u) { if (u.trP) { delete u.trP; delete u.trK; } });
  var us = this.trioUnits();
  function grab(u) { if (!u.trP) u.trP = { d: 1, r: 1, s: 1, c: 0, g: 0, hr: 1, vs: null }; u.trK = T.key; return u.trP; }
  mods.forEach(function (m) {
    var v = +n4(m.v, st) || 0; if (!v) return;
    var who = m.to === 'kin' || m.k === 'kin' ? self.units.filter(function (x) { return !x.dead && x.side === 'ally' && x.role !== 'cmd' && T.ids.indexOf(x.owner) >= 0; }) : us.filter(function (u) { return T.solo || !m.to || m.to === 'all' || DS.trioBase(u.cls) === m.to; });      // 혼자 삼합: 세 몫의 효과를 한 몸이 다 받는다
    if (m.k === 'gain') { if (who.length) M.gain = (M.gain || 0) + v; return; }      // 게이지는 하나: 사람 수만큼 겹치지 않는다
    who.forEach(function (u) {
      var p = grab(u);
      switch (m.k) {
        case 'dmg': case 'kin': p.d *= 1 + v / 100; break;
        case 'dr': p.r *= 1 - v / 100; break;
        case 'spd': p.s *= 1 + v / 100; break;
        case 'crit': p.c += v / 100; break;
        case 'rng': p.g += Math.round(v); break;
        case 'heal': p.hr *= 1 + v / 100; break;
        case 'vs': case 'exec': case 'boss': (p.vs || (p.vs = [])).push({ s: m.k === 'vs' ? m.s : m.k === 'exec' ? 'low30' : 'boss', p: v / 100 }); break;
        case 'open': p.op = { p: v / 100, dur: m.dur || 10 }; break;
        case 'hit': p.hit = { s: m.s, p: v / 100, dur: m.dur || 6 }; break;
        case 'drain': p.dn = v / 100; break;
        case 'thorns': p.th = v / 100; break;
        case 'guard': p.gd = 1; break;
        case 'near': p.nr = v / 100; break;
        case 'regen': case 'shd': case 'purge': (M[m.k] || (M[m.k] = {}))[u.id] = v; break;
        case 'killg': (M.killg || (M.killg = {}))[u.id] = v; break;
      }
    });
  });
  T.mods = M; T.gk = (1 + (M.gain || 0) / 100) * (T.solo ? CFG.soloG : 1);
};
P.trioFightStart = function () {
  var T = this.tri, M = T.mods || {}, self = this;
  if (M.shd) this.trioUnits().forEach(function (u) { var v = M.shd[u.id]; if (!v || u.dead) return; var a = Math.round(u.mhp * v / 100), ob = u.buffs.shd; u.buffs.shd = { p: Math.max(a, ob ? ob.p : 0), t: 20, mx: a }; self.emit({ t: 'buff', id: u.id, s: 'shd', p: a }); });
};

P.trioMul = function (u, v) {
  var m = 1, a = u.trP, b = v.trP, T = this.tri;
  if (T && T.solo && T.run && u.id === T.solo && v.side !== u.side) m *= CFG.soloK;
  if (a) {
    m *= a.d;
    if (a.vs) for (var i = 0; i < a.vs.length; i++) { var q = a.vs[i], s = q.s; if (s === 'boss' ? v.role === 'boss' : s === 'low30' ? v.hp < v.mhp * 0.3 : DS.vsHit(v, s)) m *= 1 + q.p; }
    if (a.op && T && this.t - T.cbT < a.op.dur) m *= 1 + a.op.p;
  }
  if (b) {
    m *= b.r;
    if (b.nr && T) { var us = this.trioUnits(); for (var j = 0; j < us.length; j++) if (us[j] !== v && !us[j].dead && dist(us[j], v) <= 1) { m *= 1 - b.nr; break; } }
  }
  return m;
};

P.trioHit = function (u, v, dmg) {
  var a = u.trP; if (!a) return;
  if (a.hit && !v.dead && this.rand() < a.hit.p) this.addStatus(v, a.hit.s, a.hit.dur, a.hit.s === 'mark' ? 15 : a.hit.s === 'burn' || a.hit.s === 'poison' ? 2 : 0, u.id);
  if (a.dn && !u.dead) this.leech(u, dmg * a.dn);
};

var h0 = P.hurt;
P.hurt = function (v, dmg, src, o) {
  var T = this.tri;
  if (T && !v.dead && !this.result) {
    var vm = T.ids.indexOf(v.id) >= 0, sm = src && T.ids.indexOf(src.id) >= 0;
    if (vm && dmg >= v.hp && v.hp > 1 && ((v._trGT || 0) > this.t || (v.trP && v.trP.gd && v._trGd !== T.fight))) {      // 버팀: 끝수의 guard (때까지) · 삼합 효과 guard (싸움마다 한 번)
      if (!((v._trGT || 0) > this.t)) v._trGd = T.fight;
      dmg = v.hp - 1; this.emit({ t: 'trioGuard', id: v.id });
    }
    if (!T.run && T.g < 100) {
      if (!(o && o.repeat) && sm && v.side !== src.side) T.g += CFG.hit * (T.gk || 1);
      if (vm && dmg > 0 && src && src.side !== v.side) T.g += dmg / (v.mhp || 1) * CFG.hurt * (T.gk || 1);
      if (T.g >= 100) { T.g = 100; if (!T.rdy) { T.rdy = true; this.emit({ t: 'trioReady', key: T.key }); } }
    }
  }
  var r = h0.call(this, v, dmg, src, o);
  if (T && this.tri === T && src && !this.result) {
    if (v.dead && v.side !== src.side && T.mods && T.mods.killg && T.mods.killg[src.id] && !T.run && T.g < 100) { T.g = Math.min(100, T.g + T.mods.killg[src.id]); if (T.g >= 100 && !T.rdy) { T.rdy = true; this.emit({ t: 'trioReady', key: T.key }); } }
    if (v.trP && v.trP.th && !v.dead && !(o && o.refl) && !src.dead && src.side !== v.side && dist(v, src) <= 1) this.hurt(src, Math.max(1, Math.round(dmg * v.trP.th)), v, { type: 'reflect', refl: true });
  }
  return r;
};
P.trioFoes = function () { return this.units.filter(function (v) { return !v.dead && !v.veil && v.side === 'enemy'; }); };
function centroid(us) { var x = 0, y = 0, n = 0; us.forEach(function (u) { if (!u.dead) { x += u.x; y += u.y; n++; } }); return n ? { x: Math.round(x / n), y: Math.round(y / n) } : null; }

P.trioWhy = function () {
  var T = this.tri; if (!T) return 'none';
  if (this.result) return 'end';
  if (T.run) return 'run';
  if (T.g < 100) return 'charge';
  var us = this.trioUnits(); if (us.length !== this.trioNeed() || us.some(function (u) { return u.dead || u.veil; })) return T.solo ? 'down1' : 'down';
  if (!this.combat) return 'peace';
  var c = centroid(us), n = CFG.near;
  if (!c || !this.trioFoes().some(function (f) { return f.aggro && md(c.x, c.y, f) <= n; })) return 'nofoe';
  return '';
};
P.trioPick = function () { var e = this.tri && this.tri.e; return !!(e && e.fin && e.fin.at === 'pick'); };

P.trioCluster = function (ref) {
  var fs = this.trioFoes().filter(function (f) { return f.aggro; }), best = null, bs = -1, self = this;
  if (ref) fs = fs.filter(function (f) { return md(ref.x, ref.y, f) <= CFG.near + 3; });
  fs.forEach(function (f) { var s = 0; fs.forEach(function (g) { if (dist(f, g) <= 2) s += g.role === 'boss' ? 2 : 1; }); s -= (ref ? md(ref.x, ref.y, f) * 0.05 : 0); if (s > bs) { bs = s; best = f; } });
  if (!best) return null;
  var t = DS.fpNear ? DS.fpNear(best, ref ? ref.x : best.x, ref ? ref.y : best.y) : best;
  return { x: t.x, y: t.y, u: best };
};

P.trioFire = function (o) {
  var w = this.trioWhy(); if (w) return w;
  var T = this.tri, e = T.e, st = T.st, us = this.trioUnits();
  if (e.fin.at === 'pick' && !(o && o.x != null && this.inb(o.x, o.y))) return 'aim';

  var focus = o && o.focus != null ? o.focus : null;
  if (focus != null && !DS.trioLock(this, focus, centroid(us))) return 'aim';
  T.g = 0; T.rdy = false; T.n++;
  T.run = { t: 0, i: 0, next: CFG.pre[st - 1], phase: 0, beats: null, fin: false, end: 0, pick: o && o.x != null ? { x: o.x | 0, y: o.y | 0 } : null };
  if (focus != null) T.run.focus = focus;
  var op = e.open || {};
  this.emit({ t: 'trio', key: T.key, st: st, name: e.names[st - 1], title: e.name, shout: s4(e.shout, st), ids: T.ids.slice(), order: (e.order || T.cls).slice(), cut: op.cut || 'row', snd: op.snd || 'phase', n: T.n, solo: T.solo || null });
  if (op.form && op.form !== 'stay') this.trioForm(op.form);
  return true;
};

P.trioForm = function (form) {
  var us = this.trioUnits().filter(function (u) { return !u.dead; }), c = centroid(us), cl = this.trioCluster(c), self = this;
  if (!cl || !c) return;
  var dx = cl.x - c.x, dy = cl.y - c.y, L = Math.max(1, Math.abs(dx) + Math.abs(dy)), ux = Math.round(dx / L * 2) || 0, uy = Math.round(dy / L * 2) || 0, px = -uy, py = ux;
  var spots;
  if (form === 'wedge') spots = [[cl.x - ux, cl.y - uy], [cl.x - ux * 2 + px, cl.y - uy * 2 + py], [cl.x - ux * 2 - px, cl.y - uy * 2 - py]];
  else if (form === 'line') spots = [[cl.x - ux * 2, cl.y - uy * 2], [cl.x - ux * 2 + px, cl.y - uy * 2 + py], [cl.x - ux * 2 - px, cl.y - uy * 2 - py]];
  else if (form === 'surround') spots = [[cl.x - ux, cl.y - uy], [cl.x + px, cl.y + py], [cl.x - px, cl.y - py]];
  else if (form === 'scatter') spots = [[c.x + px * 2, c.y + py * 2], [c.x - px * 2, c.y - py * 2], [c.x - ux, c.y - uy]];
  else if (form === 'stack') spots = [[c.x, c.y], [c.x - ux / 2 | 0, c.y - uy / 2 | 0], [c.x - ux, c.y - uy]];
  else return;
  us.forEach(function (u, i) { var sp = spots[i % spots.length], p = self.freeNear(sp[0], sp[1], u.mt, 2); if (p && (p.x !== u.x || p.y !== u.y) && !self.occ[p.y * self.w + p.x]) { self.moveTo(u, p.x, p.y); self.emit({ t: 'leap', id: u.id, x: u.x, y: u.y, dash: 1 }); } });
  this.emit({ t: 'trioForm', form: form, ids: us.map(function (u) { return u.id; }) });
};

P.trioAim = function (u, S) {
  var self = this, fs = this.trioFoes().filter(function (f) { return f.aggro || md(u.x, u.y, f) <= CFG.near; }), r0 = S.rng ? S.rng[0] : 0, r1 = S.rng ? S.rng[1] : 1, e0 = S.eff[0] || {};
  if (!fs.length) return null;
  function jump(x, y, want) {
    var p = self.freeNear(x, y, u.mt, 3); if (!p) return false;
    if (want != null && md(p.x, p.y, want) > Math.max(1, r1)) { var q = self.freeNear(want.x, want.y, u.mt, Math.max(1, r1)); if (q) p = q; }
    if (p.x === u.x && p.y === u.y) return false;
    self.moveTo(u, p.x, p.y); self.emit({ t: 'leap', id: u.id, x: u.x, y: u.y, dash: 1 }); return true;
  }
  function cnt(tiles) { return self.victims(u, S, tiles).filter(function (v) { return v.side !== 'neutral'; }).reduce(function (a, v) { return a + (v.role === 'boss' ? 2 : 1); }, 0); }
  var cl = this.trioCluster(u);
  if (S.tg === 'self' || S.tg === 'multi' || S.tg === 'ally' || e0.t === 'summon') {
    if (S.tg === 'self' && S.side === 'enemy' && S.area && cnt(this.areaTiles(u, S, u.x, u.y)) < 1 && cl) jump(cl.x, cl.y);
    return { t: null };
  }
  if (S.tg === 'enemy') {
    var best = null, bs = -1e9;
    fs.forEach(function (v) { var sc = (v.role === 'boss' ? 1e6 : 0) + v.hp - dist(u, v) * 5; if (sc > bs) { bs = sc; best = v; } });
    if (!best) return null;
    var d = dist(u, best);
    if (!S.leap && (d > r1 || d < r0)) jump(best.x, best.y, best);
    return { t: best };
  }
  if (S.tg === 'tile') {
    if (!cl) return null;
    if (md(u.x, u.y, cl.u) > r1 + 1) jump(cl.x, cl.y, cl.u);
    return { t: { x: cl.x, y: cl.y } };
  }
  if (S.tg === 'dir') {
    var pickDir = function () { var b = null, bn = 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (dd) { var t = { x: u.x + dd[0], y: u.y + dd[1] }, n = cnt(self.areaTiles(u, S, t.x, t.y)); if (n > bn) { bn = n; b = t; } }); return b; };
    var b = pickDir(); if (!b && cl) { jump(cl.x, cl.y); b = pickDir(); }
    return { t: b || (cl ? { x: cl.x, y: cl.y } : { x: u.x + 1, y: u.y }) };
  }
  return { t: null };
};

P.trioTiles = function (f, st, cx, cy, by) {
  var r = Math.max(0, Math.round(+n4(f.r, st) || 2)), self = this, out = [], i, k, a = f.area || 'dia';
  if (a === 'dia') return this.diamond(cx, cy, r);
  if (a === 'ring') return this.diamond(cx, cy, r).filter(function (t) { return Math.abs(t[0] - cx) + Math.abs(t[1] - cy) >= Math.max(1, r - 1); });
  if (a === 'cross') { out.push([cx, cy]); for (i = 1; i <= r + 1; i++) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (self.inb(cx + d[0] * i, cy + d[1] * i)) out.push([cx + d[0] * i, cy + d[1] * i]); }); return out; }
  var dx = by ? cx - by.x : 1, dy = by ? cy - by.y : 0, sx = 0, sy = 0;
  if (Math.abs(dx) >= Math.abs(dy)) sx = dx >= 0 ? 1 : -1; else sy = dy > 0 ? 1 : -1;
  if (a === 'line') { var x0 = cx - sx * (r + 2), y0 = cy - sy * (r + 2);      // 맡은 이 쪽에서 가운데를 꿰뚫는 줄 (맡은 이와 줄이 어긋나도 과녁은 맞는다)
    for (i = 1; i <= r * 2 + 2; i++) if (this.inb(x0 + sx * i, y0 + sy * i)) out.push([x0 + sx * i, y0 + sy * i]); return out; }
  if (a === 'wall') { for (k = 0; k < 2; k++) for (i = -r; i <= r; i++) { var x = cx + (sy ? i : 0) + sx * k, y = cy + (sx ? i : 0) + sy * k; if (this.inb(x, y)) out.push([x, y]); } return out; }
  return out;
};
P.trioVict = function (tiles, f, st, c) {
  var self = this, a = f.area || 'dia', fs = this.trioFoes();
  if (a === 'multi') { var n = Math.max(1, Math.round(+n4(f.n, st) || 3)); return fs.filter(function (v) { return v.aggro; }).sort(function (p, q) { return (q.role === 'boss') - (p.role === 'boss') || q.hp - p.hp; }).slice(0, n); }
  if (a === 'all') return fs.filter(function (v) { return v.aggro && c && md(c.x, c.y, v) <= CFG.near + 2; });
  var set = {}; tiles.forEach(function (t) { set[t[0] + ',' + t[1]] = 1; });
  return fs.filter(function (v) { var W = v.fw || 1, H = v.fh || 1; for (var y = v.y; y < v.y + H; y++) for (var x = v.x; x < v.x + W; x++) if (set[x + ',' + y]) return true; return false; });
};
P.trioStep = function (dt) {
  var T = this.tri, R = T.run, e = T.e, st = T.st, self = this;
  if (this.result) { this.emit({ t: 'trioEnd', cancel: true }); T.run = null; return; }
  R.t += dt;
  var guard = 0;
  while (R && R.t + 1e-6 >= R.next && guard++ < 40) {
    var us = this.trioUnits();
    if (us.every(function (u) { return u.dead; })) { this.emit({ t: 'trioEnd', cancel: true }); T.run = null; return; }
    if (R.phase < 3) {
      var c = (e.order || T.cls)[R.phase], u = this.trioMem(c), v = (e.ph || {})[c] || Object.keys(VAR[c])[0], id = DS.trioPhaseSk(c, v, st), S = SK[id];
      R.phase++;
      if (!u || u.dead || u.veil || !S) { this.emit({ t: 'trioPhase', i: R.phase - 1, id: u ? u.id : null, cls: c, skip: 1 }); R.next += 0.1; continue; }
      var tg = this.trioAim(u, S);
      this.emit({ t: 'trioPhase', i: R.phase - 1, id: u.id, cls: c, v: v, sk: id, st: st, say: (e.say || {})[c] || '' });
      if (tg) { u.busy = 0; u.casting = null; this.cast(u, id, tg.t, true); }
      R.next += Math.max(CFG.gapMin, phaseDur(S) + CFG.gapPad) * (st >= 3 ? 1 : 0.85);
      if (R.phase === 3) R.next += 0.05;
      continue;
    }
    if (!R.fin) {      // 모으는 빛 · 끝수 자리
      R.fin = true;
      var f = e.fin, by = f.by && f.by !== 'all' ? this.trioMem(f.by) : null; if (!by || by.dead) by = this.trioBest();
      var cen = centroid(us), cc;
      if (f.at === 'pick' && R.pick) cc = R.pick;
      else if (f.at === 'self' && by) cc = { x: by.x, y: by.y };
      else if (f.at === 'team') cc = cen;
      else if (f.at === 'boss') { var bo = this.trioFoes().filter(function (x) { return x.role === 'boss' && x.aggro; })[0]; cc = bo ? (DS.fpNear ? DS.fpNear(bo, cen.x, cen.y) : bo) : this.trioCluster(cen); }
      else {
        var lock = R.focus != null && DS.trioLock(this, R.focus, cen);
        if (!lock) delete R.focus;
        cc = lock || this.trioCluster(cen);
        if (cc && f.area === 'ring' && DS.trioScope(this)) cc = DS.trioRim(this, cc, by, !!lock);
      }
      if (!cc) cc = cen || { x: by.x, y: by.y };
      R.cx = cc.x; R.cy = cc.y; R.by = by ? by.id : null;
      R.tiles = this.trioTiles(f, st, cc.x, cc.y, by);
      this.emit({ t: 'trioFinPre', key: T.key, st: st, x: cc.x, y: cc.y, tiles: R.tiles, ids: T.ids.slice(), by: R.by, dur: CFG.finPre[st - 1], name: e.names[st - 1], shout: s4(e.shout, st), shape: f.fx.shape, area: f.area || 'dia' });
      R.next += CFG.finPre[st - 1];
      continue;
    }
    if (!R.beats) { this.trioFinStart(); R.next = R.t; continue; }
    var B = R.beats[0];
    if (!B) { this.emit({ t: 'trioEnd', key: T.key }); T.run = null; return; }
    if (R.t + 1e-6 < R.bt0 + B.at) { R.next = R.bt0 + B.at; continue; }
    R.beats.shift(); this.trioBeat(B);
    R.next = R.beats.length ? R.bt0 + R.beats[0].at : R.t + 0.3;
    if (!R.beats.length) R.beats.push(null);
  }
};
P.trioBest = function () { var b = null; this.trioUnits().forEach(function (u) { if (!u.dead && (!b || Math.max(u.atk, u.mag) > Math.max(b.atk, b.mag))) b = u; }); return b; };
function effsOf(e, st) {      // 끝수 + 그 단계까지의 덧 (단계 값으로)
  var f = e.fin, L = (f.eff || []).map(function (x) { return at4(x, st); }), Pl = (f.pulse || []).map(function (x) { return at4(x, st); });
  rideOf(e, st).forEach(function (r) { (r.eff || []).forEach(function (x) { L.push(at4(x, st)); }); (r.pulse || []).forEach(function (x) { Pl.push(at4(x, st)); }); });
  var k = CFG.fk[st - 1]; if (k !== 1) L.concat(Pl).forEach(function (x) { if ((x.t === 'dmg' || x.t === 'chain') && x.m) x.m *= k; });
  return { eff: L, pulse: Pl };
}
DS.trioEffs = function (key, st) { var e = DS.trioEntry(key); return e ? effsOf(e, st) : null; };
function isDmg(x) { return x.t === 'dmg' || x.t === 'chain' || x.t === 'detonate'; }
function split(L, k) { return L.filter(isDmg).map(function (x) { var y = {}, q; for (q in x) y[q] = x[q]; if (y.m) y.m *= k; return y; }); }
P.trioFinStart = function () {
  var T = this.tri, R = T.run, e = T.e, st = T.st, f = e.fin, tm = f.time || { k: 'one' }, E = effsOf(e, st), L = E.eff, rest = L.filter(function (x) { return !isDmg(x); }), B = [], i, n, g;
  R.bt0 = R.t;
  switch (tm.k) {
    case 'many': n = Math.round(+n4(tm.n, st)) || 4; g = tm.gap || 0.22; for (i = 0; i < n; i++) B.push({ at: i * g, eff: split(L, 1 / n).concat(i === n - 1 ? rest : []) }); break;
    case 'chain': n = Math.round(+n4(tm.n, st)) || 5; g = tm.gap || 0.18; for (i = 0; i < n; i++) B.push({ at: i * g, eff: split(L, i ? Math.pow(0.82, i) : 1).concat(rest.filter(function (x) { return x.to !== 'ally' && x.to !== 'self'; })), hop: i }); B[B.length - 1].eff = B[B.length - 1].eff.concat(rest.filter(function (x) { return x.to === 'ally' || x.to === 'self'; })); B[B.length - 1].allyOnly = true; break;
    case 'delay': this.emit({ t: 'trioMark', key: T.key, tiles: R.tiles, x: R.cx, y: R.cy, dur: tm.delay || 1.2 }); B.push({ at: tm.delay || 1.2, eff: L }); break;
    case 'pull': B.push({ at: 0, eff: [{ t: 'pullc', n: tm.n || 2 }], pre: 1 }); B.push({ at: tm.gap || 0.45, eff: L }); break;
    case 'field': B.push({ at: 0, eff: L }); n = Math.max(1, Math.round((tm.dur || 5) / (tm.gap || 1))); for (i = 1; i <= n; i++) B.push({ at: i * (tm.gap || 1), eff: E.pulse, pulse: i }); break;
    case 'wave': case 'implode': case 'sweep':
      var r = Math.max(1, Math.round(+n4(f.r, st) || 2)), rings = [], by = this.byId[R.by], ox = tm.k === 'sweep' && by ? by.x : R.cx, oy = tm.k === 'sweep' && by ? by.y : R.cy;
      R.tiles.forEach(function (t) { var d = Math.abs(t[0] - ox) + Math.abs(t[1] - oy), k = tm.k === 'sweep' ? Math.min(3, Math.floor(d / Math.max(1, Math.ceil((r * 2 + 2) / 4)))) : Math.min(r, d); (rings[k] || (rings[k] = [])).push(t); });
      rings = rings.filter(Boolean); if (tm.k === 'implode') rings.reverse();
      g = tm.gap || 0.16; var dm = L.filter(isDmg); rings.forEach(function (tl, j) { var lastR = j === rings.length - 1; B.push({ at: j * g, eff: split(dm, 1), tiles: tl, ring: j, rest: lastR ? rest : null }); });      // 피해는 고리마다 그 고리만 · 나머지 효과는 마지막 고리에서 모두에게 한 번
      if (!rings.length) B.push({ at: 0, eff: L });      // 칸 없는 넓이(multi · all): 한 번에
      else if (tm.k === 'implode') B.unshift({ at: 0, eff: [{ t: 'pullc', n: 1 }], pre: 1 });
      break;
    case 'echo': B.push({ at: 0, eff: L }); B.push({ at: tm.delay || 1.4, eff: split(L, tm.k2 || 0.5), echo: 1 }); break;
    default: B.push({ at: 0, eff: L });
  }
  R.beats = B; R.nb = B.length; R.hit = [];
  this.emit({ t: 'trioFin', key: T.key, st: st, x: R.cx, y: R.cy, tiles: R.tiles, ids: T.ids.slice(), by: R.by, name: e.names[st - 1], shout: s4(e.shout, st), shape: f.fx.shape, time: tm.k, mech: f.mech, beats: B.length, ride: rideOf(e, st).length });
};
P.trioBeat = function (B) {
  var T = this.tri, R = T.run, e = T.e, st = T.st, f = e.fin, self = this, cen = { x: R.cx, y: R.cy };
  var tiles = B.tiles || R.tiles, vs;
  vs = this.trioVict(tiles, f, st, cen);
  var vAll = B.rest ? this.trioVict(R.tiles, f, st, cen) : null; if (vAll) vAll = vs.concat(vAll.filter(function (v) { return vs.indexOf(v) < 0; }));
  if (B.hop != null) {      // 튕김: 한 박자에 하나씩, 앞의 것에서 가까운 아직 안 맞은 적
    var last = R.hit.length ? this.byId[R.hit[R.hit.length - 1]] : null, pool = this.trioVict(R.tiles, f, st, cen).concat(this.trioFoes().filter(function (v) { return v.aggro && last && dist(v, last) <= 3; }));
    pool = pool.filter(function (v, i) { return pool.indexOf(v) === i && R.hit.indexOf(v.id) < 0 && !v.dead; });
    var ref = last && !last.dead ? last : cen, nx = null, nd = 1e9; pool.forEach(function (v) { var d = md(ref.x, ref.y, v) - (v.role === 'boss' && !R.hit.length ? 10 : 0); if (d < nd) { nd = d; nx = v; } });
    if (!R.hit.length && R.focus != null && pool.indexOf(this.byId[R.focus]) >= 0) nx = this.byId[R.focus];
    if (!nx && R.hit.length) { var b0 = this.byId[R.hit[0]]; if (b0 && !b0.dead && B.hop % 2 === 0) nx = b0; }
    vs = nx ? [nx] : []; if (nx) R.hit.push(nx.id);
    if (B.allyOnly && !vs.length) vs = [];
  }
  var by = this.byId[R.by]; if (!by || by.dead) by = this.trioBest();
  this.emit({ t: 'trioBeat', key: T.key, i: R.nb - R.beats.length - 1, n: R.nb, tiles: tiles, ids: vs.map(function (v) { return v.id; }), x: R.cx, y: R.cy, by: by ? by.id : null, shape: f.fx.shape, pulse: B.pulse || 0, echo: B.echo || 0, ring: B.ring, pre: B.pre || 0, last: !R.beats.length });
  if (!by) return;
  this.trioApply(B.eff, vs, tiles, by, cen);
  if (B.rest && B.rest.length) this.trioApply(B.rest, vAll, R.tiles, by, cen);
};
P.trioApply = function (L, vs, tiles, by, cen) {
  var self = this, fid = finSk(this.tri.key), us = this.trioUnits().filter(function (u) { return !u.dead; });
  L.forEach(function (x) {
    if (self.result) return;
    var cs = x.by === 'all' ? us : [x.by ? self.trioMem(x.by) : by].map(function (u) { return u && !u.dead ? u : by; });
    cs.forEach(function (u) {
      if (!u || u.dead) return;
      var live = vs.filter(function (v) { return !v.dead; });
      if (TEFF[x.t]) { self.trioEff(x, u, live, tiles, cen); return; }
      if (!live.length && !x.to && x.t !== 'hazard' && x.t !== 'summon') return;
      var y = {}, q; for (q in x) if (q !== 'by') y[q] = x[q];
      self.resolve(u, fid, tiles, null, { eff: [y], vs: live });
    });
  });
};

P.trioEff = function (x, u, vs, tiles, cen) {
  var self = this, us = this.trioUnits().filter(function (m) { return !m.dead; });
  function step(v, tx, ty, away) {
    if (v.dead || v.role === 'boss' || (v.fw || 1) > 1 || (v.fh || 1) > 1) return false;
    var dx = tx - v.x, dy = ty - v.y; if (away) { dx = -dx; dy = -dy; } if (!dx && !dy) return false;
    var sx = 0, sy = 0; if (Math.abs(dx) >= Math.abs(dy)) sx = dx > 0 ? 1 : -1; else sy = dy > 0 ? 1 : -1;
    var nx = v.x + sx, ny = v.y + sy;
    if (!self.pass(v.mt, nx, ny) || self.occ[ny * self.w + nx]) { if (sx && dy) { sx = 0; sy = dy > 0 ? 1 : -1; } else if (sy && dx) { sy = 0; sx = dx > 0 ? 1 : -1; } else return false; nx = v.x + sx; ny = v.y + sy; if (!self.pass(v.mt, nx, ny) || self.occ[ny * self.w + nx]) return false; }
    self.moveTo(v, nx, ny); return true;
  }
  switch (x.t) {
    case 'pullc': case 'knockc':

      var stop = self.tri.e.fin.area === 'ring' && DS.trioScope(self) ? Math.max(1, n4(self.tri.e.fin.r, self.tri.st) - 1) : 0;
      vs.forEach(function (v) { var m = 0; for (var i = 0; i < (x.n || 1); i++) { if (x.t === 'pullc' && md(cen.x, cen.y, v) <= stop) break; if (step(v, cen.x, cen.y, x.t === 'knockc')) m++; } if (m) self.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: x.t === 'pullc' ? 1 : 0 }); });
      break;
    case 'exec':      // 체력 p 아래의 적(보스는 빼고)은 쓰러뜨린다. 보스와 나머지는 m 배 피해
      vs.forEach(function (v) { if (v.dead) return; if (v.role !== 'boss' && !v.obj && v.hp <= v.mhp * (x.p || 0.2)) { self.emit({ t: 'trioExec', id: v.id }); self.hurt(v, v.hp, u, { type: u.dtype }); } else if (x.m) self.hurt(v, self.calc(u, v, x.m, x.type, x.stat), u, { type: x.type || u.dtype }); });
      break;
    case 'steal': {      // 적의 게이지를 빼앗아 셋에게 나눈다
      var got = 0; vs.forEach(function (v) { var k = v.role === 'boss' ? 0.5 : 1, take = Math.min(v.gauge, (x.v || 30) * k); v.gauge -= take; got += take; });
      var each = Math.min(100, got / Math.max(1, us.length)); us.forEach(function (m) { m.gauge = Math.min(100, m.gauge + each); }); if (got) self.emit({ t: 'trioSteal', v: Math.round(got), ids: us.map(function (m) { return m.id; }) });
      break; }
    case 'guard': us.forEach(function (m) { m._trGT = self.t + (x.dur || 6); self.emit({ t: 'buff', id: m.id, s: 'guard', p: 1 }); }); break;
    case 'swap': {      // 맡은 이가 가장 센 (보스가 아닌) 적과 자리를 바꾼다
      var tg = vs.filter(function (v) { return v.role !== 'boss' && (v.fw || 1) === 1 && (v.fh || 1) === 1; }).sort(function (a, b) { return b.atk - a.atk; })[0];
      if (!tg || (u.fw || 1) > 1) break;
      var ax = u.x, ay = u.y, bx = tg.x, by2 = tg.y; self.unplace(u); self.unplace(tg); u.x = bx; u.y = by2; tg.x = ax; tg.y = ay; self.place(u); self.place(tg);
      self.emit({ t: 'blink', id: u.id, x: u.x, y: u.y }); self.emit({ t: 'blink', id: tg.id, x: tg.x, y: tg.y }); self.emit({ t: 'trioSwap', a: u.id, b: tg.id });
      break; }
    case 'clone':      // 셋이 저마다 제 병과의 그림자 병사를 부른다 (dur 초)
      us.forEach(function (m) {
        var c = DS.trioBase(m.cls), C = DS.CLASSES[c], mt = C && C.merc && DS.MERCS[C.merc] ? C.merc : 'm_sword';
        self.resolve(m, finSk(self.tri.key), null, null, { eff: [{ t: 'summon', type: mt, n: x.n || 1, dur: x.dur || 12, k: x.k || 0.5 }], vs: [] });
      });
      break;
    case 'revive':      // 체력이 p 아래인 우리 편(셋과 따르는 이)을 크게 고치고 상태 이상을 걷는다
      self.units.forEach(function (m) { if (m.dead || m.side !== 'ally' || m.role === 'shade' || m.hp > m.mhp * (x.p || 0.4)) return; m.st = {}; self.heal(m, (u.mag * (x.m || 2) + 10) + m.mhp * (x.f || 0.15)); self.emit({ t: 'mend', id: u.id, tid: m.id }); });
      break;
    case 'detonate':      // 걸린 상태(화상 · 중독 · 젖음 · 표식 · 둔화)마다 m 배 피해, 그 상태를 거둔다
      vs.forEach(function (v) { if (v.dead) return; var n = 0, k; for (k in v.st) if (k === 'burn' || k === 'poison' || k === 'wet' || k === 'mark' || k === 'slow') { n++; delete v.st[k]; self.emit({ t: 'statusEnd', id: v.id, s: k }); } if (n) { self.emit({ t: 'weak', id: v.id, k: 'detonate' }); self.hurt(v, self.calc(u, v, (x.m || 0.6) * n, x.type, x.stat), u, { type: x.type || u.dtype }); } });
      break;
  }
};

P.trioTick = function (dt) {
  var T = this.tri; if (!T) return;
  T.acc += dt; if (T.acc >= 0.25) { T.acc -= 0.25; this.trioSync(); }
  if (T.run) { this.trioStep(dt); return; }
  if (this.combat && T.g < 100) {
    T.g = Math.min(100, T.g + dt * 100 / CFG.charge * (T.gk || 1));
    if (T.g >= 100 && !T.rdy) { T.rdy = true; this.emit({ t: 'trioReady', key: T.key }); }
  }
};



DS.trioHelp = function () {
  return ['삼합', 0, [
    '<b>삼합</b>은 함께 나간 세 사람(맹주와 가주 둘)의 병과로 정해져요. 세 병과가 모두 달라야 해요. 병과 셋을 고르는 방법은 모두 120가지이고, 저마다 <b>삼합기</b>와 <b>삼합 효과</b>가 달라요.',
    '<b>삼합 효과</b>는 그 셋이 함께 나가 있으면 늘 붙는 작은 힘이에요. 출전을 바꾸면 새 셋의 것으로 바뀌어요. 부대 탭 출전 줄의 「삼합」을 누르면 무슨 힘인지 보여요.',
    '<b>삼합기</b>는 오른쪽 아래 둥근 단추예요. 싸우는 동안 게이지가 차고, 셋이 때리거나 맞으면 더 빨리 차요. 다 차면 단추가 빛나요. <b>꼭 눌러야만 써요.</b> 자동 전투에서도 저절로 나가지 않아요. 칠 곳을 고르는 삼합기는 한 번 더 눌러 곳을 정해요.',
    '세 사람이 모두 서 있고 싸움 중일 때만 쓸 수 있어요. 쓰면 셋이 차례로 기술을 쓰고, 마지막에 큰 마무리를 쳐요. 쓰는 동안은 1배속으로 보여 줘요. 다 찬 게이지는 줄지 않고 다음 싸움까지 남아요.',
    '<b>단계</b>는 세 사람 단의 평균으로 정해져요. 1~3단은 1단계, 4~6단은 2단계, 7~9단은 3단계, 10단은 4단계예요. 단계가 오르면 이름이 바뀌고, 더 세지고, 효과가 하나씩 더 붙어요.',
    '<b>11단</b>은 하나가 되기 전 세 병과의 삼합기를 <b>혼자</b> 써요. 11단이 나가면 삼합은 그 11단의 것이 되고, 세 몫의 삼합 효과도 한 몸이 다 받아요.',
    '처음 함께 나간 셋은 <b>삼합 도감</b>에 남아요. 무술대회와 온라인 대전에는 삼합이 없어요.',
    '세 집이 맞으면 기합도 세 배라고 해병이 말했다. 셈은 틀렸다.']];
};
DS.trioChipHtml = function (s) {
  var t = DS.trioOfSave(s); if (!t) return '';
  var I = DS.trioInfo(t.key, t.st), esc = (DS.ui && DS.ui.esc) || String;
  return '<button class="trchip st' + t.st + (I.fb ? ' fb' : '') + '" data-trio="1" aria-label="' + esc('삼합 ' + I.title + ', ' + t.st + '단계, 자세히') + '"><i class="trd">' + t.cls.map(function (c) { return '<u style="background:' + PAL[c][0] + '"></u>'; }).join('') + '</i><small>삼합</small><b>' + esc(I.title) + '</b><em class="num">' + t.st + '단계</em></button>';
};
if (typeof document === 'undefined') return;
var X = DS.skfx, TT = DS.TRIO_TXT;
function G() { return DS.G; }
function U() { return DS.ui || {}; }
function esc(t) { return U().esc ? U().esc(t) : String(t); }
function A(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function calm() { try { return !!(U().calm && U().calm()); } catch (x) { return false; } }
function toast(t, ms) { if (U().toast) U().toast(t, ms || 2000); }
var PC = { spark: ['#ffffff', '#fff0a0', '#dff4ff'], ember: ['#ff9a3c', '#ffd75e', '#d9442b'], leaf: ['#9ccc3c', '#d8ff9a', '#4c9a8a'], feather: ['#dff4ff', '#ffffff', '#9fd0ff'], foam: ['#9fe8ec', '#ffffff', '#2f86a6'],
  dust: ['#d8c39a', '#a8754a', '#fff6d0'], rune: ['#e6d6ff', '#8d6be0', '#ffffff'], petal: ['#ffd0e0', '#fff0a0', '#ffffff'], ash: ['#cfc6b8', '#8a867d', '#3a3640'], snow: ['#ffffff', '#dff4ff', '#bfe0ff'], gold: ['#ffe27a', '#fff6d0', '#e8bb45'], ink: ['#9a6ad0', '#b6ff5a', '#2b1a3a'] };

var MOT = {
  inf: function (c, x, y, k) { c.fx('shield', { x: x, y: y - 0.1, s: k >= 3 ? 2 : 1, c: PAL.inf[0], c2: PAL.inf[1], rise: 1, tower: k >= 2, pop: 0.2, dur: 0.6 }); },
  cav: function (c, x, y, k, i) { c.fx('cav_coin', { x: x, y: y - 0.3, s: 2 + (k >> 1), h: 6, dur: 0.6, sd: i }); },
  fly: function (c, x, y, k) { c.fx('fly_feather', { x: x, y: y - 0.2, n: 3 + k, c: PAL.fly[1], c2: PAL.fly[0], dur: 0.9 }); },
  mar: function (c, x, y) { c.fx('mar_anchor', { x: x, y: y - 0.2, fall: 40, s: 1, dur: 0.6 }); },
  pike: function (c, x, y, k) { c.fx('pike_spear', { x: x, y: y, m: 'plant', len: 14 + k * 3, n: 1 + (k >> 1), lean: 2, dur: 0.7 }); },
  arc: function (c, x, y, k) { c.fx('arc_rain', { x: x, y: y, n: 3 + k, dur: 0.6 }); },
  cle: function (c, x, y, k) { c.fx('cle_palm', { x: x, y: y - 0.2, s: 2 + (k >> 1), grow: 1, c: PAL.cle[0], dur: 0.45 }); },
  mon: function (c, x, y) { c.fx('mon_lamp', { x: x, y: y, hgt: 10, up: 8, s: 1, dur: 0.8 }); },
  mag: function (c, x, y, k, i) { c.fx('rune', { x: x, y: y - 0.3, ri: i || 0, s: 2 + (k >> 1), up: 10, c: PAL.mag[1], dur: 0.7 }); c.fx('star', { x: x, y: y - 0.5, s: 3 + k, c: PAL.mag[1], dur: 0.4 }); },
  sha: function (c, x, y) { c.fx('sha_skull', { x: x, y: y, hgt: 10, up: 6, s: 1, jaw: 1, dur: 0.8 }); }
};
DS.TRIO_MOT = MOT;
function ctxOf(V, sim, e, uid, tier) {
  var u = uid ? sim.byId[uid] : null, v = u ? V.vu[u.id] : null, fid = 'tf_' + e.key.replace(/\+/g, '_'), S = SK[fid] || { name: '', tg: 'self', eff: [] };
  if (!X || !X.Ctx) return null;
  var c = new X.Ctx(V, { sk: fid, id: uid, tiles: e.tiles && e.tiles.length ? e.tiles : [[e.x, e.y]], from: u ? [u.x, u.y] : [e.x, e.y] }, S, u, v, tier);
  c.on = c.on || V.onScreen(e.x, e.y);
  return c;
}
function kit(e, sim) { var T = sim.tri, en = T ? T.e : DS.trioEntry(e.key), f = en.fin || {}, fx = f.fx || {}, ord = en.order || e.key.split('+'); return { en: en, P: ord.map(function (c) { return PAL[c]; }), ord: ord, mot: fx.motif || ord, pc: PC[fx.parts] || PC.spark, sky: fx.sky || PAL[ord[0]][0], st: e.st || (T && T.st) || 1 }; }
function posOf(V, sim, id) { var w = V.vu[id]; if (w) return [w.x, w.y]; var u = sim.byId[id]; return u ? [u.x, u.y] : null; }

var SH = {
  nova: { start: function (c, e, K) { for (var i = 0; i < 3; i++) c.ring(e.x, e.y, 14 + i * 10, K.P[i][0], { d: i * 0.08, dur: 0.5, w: 2 }); }, hit: function (c, e, K) { c.fx('shock', { x: e.x, y: e.y, r0: 4, r: 28 + K.st * 6, w: 2, c: K.P[0][1], dust: K.pc[0], dur: 0.45 }); } },
  pillar: { start: function (c, e, K) { c.fx('column', { x: e.x, y: e.y, w: 8 + K.st * 2, h: 90, c: K.P[0][0], c2: '#ffffff', a: 0.8, dur: 0.9 }); }, hit: function (c, e, K) { c.ring(e.x, e.y, 20, K.P[1][1], { dur: 0.4 }); } },
  rain: { start: function () {}, hit: function (c, e, K) { c.each(function (x, y, i) { if (i % 2 === 0) c.fx('drop', { x: x, y: y, h: 90, sx: 12, head: 'star', s: 3, c: K.P[i % 3][1], dur: 0.35 }); }, 10); } },
  cross: { start: function (c, e, K) { var r = 3 + K.st; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d, i) { c.fx('beam', { x0: e.x, y0: e.y, x1: e.x + d[0] * r, y1: e.y + d[1] * r, w: 3 + K.st, c: K.P[i % 3][0], c2: '#ffffff', dur: 0.5, d: i * 0.05 }); }); },
    hit: function (c, e, K) { c.fx('column', { x: e.x, y: e.y, w: 6 + K.st * 2, h: 70, c: K.P[(e.i || 0) % 3][0], c2: '#ffffff', a: 0.7, dur: 0.35 }); c.ring(e.x, e.y, 18 + (e.i || 0) * 4, K.P[1][1], { dur: 0.3 }); } },
  line: { start: function (c, e, K) { var T = e.tiles || [], a = T[0], b = T[T.length - 1]; if (a && b) c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 4 + K.st, c: K.P[1][0], c2: '#ffffff', dur: 0.6 }); },
    hit: function (c, e, K) { c.each(function (x, y, i) { if (i % 2 === 0) c.fx('column', { x: x, y: y, w: 5 + K.st, h: 50, c: K.P[i % 3][0], c2: '#ffffff', a: 0.7, dur: 0.3, d: i * 0.03 }); }, 10); } },
  wall: { start: function (c, e, K) { c.each(function (x, y, i) { var m = K.mot[i % K.mot.length]; if (MOT[m]) MOT[m](c, x, y, K.st, i); }, 12); }, hit: function (c, e, K) { c.each(function (x, y, i) { c.line(x + 1.2, y - 3, x, y, K.P[2][1], { dur: 0.18, w: 1 }); if (i % 3 === 0) c.burst(x, y, K.pc, 3, { spd: 20, life: 0.25 }); }, 10); } },
  spiral: { start: function (c, e, K) { for (var i = 0; i < 6; i++) { var a = i / 6 * 6.2832; c.fx('orb', { x: e.x + Math.cos(a) * 3, y: e.y + Math.sin(a) * 2, x1: e.x, y1: e.y, h: 3, head: 'star', s: 3, c: K.P[i % 3][1], dur: 0.5, d: i * 0.06 }); } c.fx('sigil', { x: e.x, y: e.y, r: 22 + K.st * 4, sides: 0, c: K.P[0][0], c2: K.P[1][1], spin: 2, dur: 5.5 }); },
    hit: function (c, e, K) { c.ring(e.x, e.y, 22 + K.st * 3, K.P[e.pulse % 3][0], { dur: 0.5, inv: true }); c.fx('stain', { x: e.x, y: e.y, r: 18, c: K.P[0][2], a: 0.25, dur: 0.9 }); } },
  wave: { start: function () {}, hit: function (c, e, K) { c.each(function (x, y, i) { c.burst(x, y, K.pc, 2, { spd: 24, up: 10, life: 0.3 }); }, 12); c.ring(e.x, e.y, 10 + (e.ring || 0) * 14, K.P[(e.ring || 0) % 3][1], { dur: 0.3, w: 2 }); } },
  crack: { start: function (c, e, K) { c.fx('crack', { x: e.x, y: e.y, r: 20 + K.st * 5, n: 6, c: K.P[1][0], dur: 1.6 }); c.shake(0.3); },
    hit: function (c, e, K) { c.each(function (x, y, i) { if (i % 2 === 0) c.fx('spike', { x: x, y: y, h: 10 + K.st * 2, w: 4, c: [K.P[i % 3][1], K.P[i % 3][0], K.P[i % 3][2]], up: 0.2, dur: 0.6 }); }, 10); } },
  sky: { start: function (c, e, K) { c.fx('drop', { x: e.x, y: e.y, h: 160, sx: 30, head: 'meteor', s: 8 + K.st * 2, dur: 0.25 }); },
    hit: function (c, e, K) { c.fx('shock', { x: e.x, y: e.y, r0: 6, r: 36 + K.st * 6, w: 3, c: K.P[0][1], dust: '#d8c39a', dur: 0.6 }); c.fx('crack', { x: e.x, y: e.y, r: 22 + K.st * 4, n: 7, c: '#ffb36b', dur: 1.4 }); c.shake(0.45); c.flash('#fff0d0', 0.1); } },
  orbit: { start: function (c, e, K) { for (var i = 0; i < 3; i++) { var a = i / 3 * 6.2832; c.fx('orb', { x: e.x + Math.cos(a) * 3, y: e.y + Math.sin(a) * 2.2, x1: e.x + Math.cos(a + 2.1) * 3, y1: e.y + Math.sin(a + 2.1) * 2.2, h: 6, head: 'star', s: 4, c: K.P[i][0], dur: 0.6, d: i * 0.05 }); } },
    hit: function (c, e, K) { c.ring(e.x, e.y, 30 - (e.ring || 0) * 8, K.P[(e.ring || 0) % 3][1], { dur: 0.3, inv: true, w: 2 }); } },
  mirror: { start: function (c, e, K) { var self = c; [[-1, 0], [1, 0], [0, -1]].forEach(function (d) { self.ghost(d[0] * 1.5, d[1] * 1.2, K.P[0][1], 0.6, 0.5); }); },
    hit: function (c, e, K) { c.hits(function (x, y, i) { c.shape({ k: 'slash', x: x, y: y, a: (e.i % 2 ? 0.7 : -0.7), s: e.i % 2 ? 1 : -1, dur: 0.2, c: K.P[(e.i + i) % 3][1], big: true }); }, 6); } },
  chase: { start: function () {}, hit: function (c, e, K, V, sim) { var R = K.last; c.hits(function (x, y) { if (R) c.fx('beam', { x0: R[0], y0: R[1], x1: x, y1: y, w: 3, c: K.P[(e.i || 0) % 3][0], c2: '#ffffff', dur: 0.25 }); c.ghost(0, 0, K.P[0][1], 0.3, 0.4); K.last = [x, y]; }, 1); } },
  bloom: { start: function (c, e, K) { c.fx('sigil', { x: e.x, y: e.y, r: 26 + K.st * 4, sides: 5, skip: 2, c: K.P[0][0], c2: K.P[2][1], spin: 1, dur: 1.4 }); for (var i = 0; i < 8; i++) { var a = i / 8 * 6.2832; c.fx('star', { x: e.x + Math.cos(a) * 1.6, y: e.y + Math.sin(a) * 1.1, s: 4, c: K.pc[i % K.pc.length], dur: 0.7, d: 0.1 + i * 0.04 }); } },
    hit: function (c, e, K) { c.fx('dome', { x: e.x, y: e.y, r: 24 + K.st * 4, c: K.P[0][1], c2: '#ffffff', a: 0.5, dur: 0.9 }); } },
  eclipse: { start: function (c, e, K) { c.fx('sha_moon', { x: e.x, y: e.y, hgt: 50, r: 10 + K.st, full: true, dur: 1.4 }); c.dim(1.0); }, hit: function (c, e, K) { c.ring(e.x, e.y, 26, K.P[2][0], { dur: 0.5, inv: true }); } },
  gate: { start: function (c, e, K) { c.fx('gate', { x: e.x, y: e.y, c: K.P[0][1], c2: K.P[1][0], dur: 0.9 }); },
    hit: function (c, e, K, V, sim) { var us = (sim.tri && sim.tri.ids) || []; c.hits(function (x, y, i) { var to = posOf(V, sim, us[i % Math.max(1, us.length)]); if (to) c.fx('cav_coin', { x: x, y: y - 0.3, x1: to[0], y1: to[1] - 0.3, s: 2, h: 8, dur: 0.6, d: i * 0.04 }); }, 8); } },
  tide: { start: function (c, e, K, V, sim) { var us = (sim.tri && sim.tri.ids) || [], self = c; us.forEach(function (id, i) { var p = posOf(V, sim, id); if (p) self.fx('mar_wave', { x: p[0], y: p[1], x1: e.x, y1: e.y, h: 10, w: 6, dur: 0.6, d: i * 0.08 }); }); },
    hit: function (c, e, K) { c.burst(e.x, e.y, K.pc, 12, { spd: 40, up: 30, grav: 120, life: 0.5 }); c.ring(e.x, e.y, 26, K.P[0][1], { dur: 0.4, w: 2 }); } },
  forge: { start: function (c, e, K) { c.fx('sigil', { x: e.x, y: e.y, r: 20, sides: 4, c: K.P[0][0], c2: '#ffb36b', dur: 1.0 }); }, hit: function (c, e, K) { c.spray(e.x, e.y, ['#ffd75e', '#ff9a3c', '#ffffff'], 14, -1.57, 1.2, { spd: 60, life: 0.5 }); c.ring(e.x, e.y, 16, '#ffd75e', { dur: 0.3 }); } }
};
DS.TRIO_SH = SH;

function sprOf(u) { try { var sp = DS.unitSprite(u), cv = DS.spriteCanvas(sp[0], sp[1], { hd: 1 }), c2 = document.createElement('canvas'), W = 64; c2.width = W; c2.height = W; var g = c2.getContext('2d'); g.imageSmoothingEnabled = false; var hh = W * cv.height / cv.width; g.drawImage(cv, 0, 0, cv.width, cv.height, 0, W - hh, W, hh); return c2; } catch (x) { return null; } }
function cut(e, sim) {
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.getElementById('triocut'); if (!el) { el = document.createElement('div'); el.id = 'triocut'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  var ord = e.order || [], top = document.getElementById('top');
  var solo = e.solo && soloAsc(sim.byId[e.solo]);
  var label = solo ? '11단 ' + solo.t + ' · 혼자 삼합' : TT.skill + ' · ' + e.title + ' · ' + e.st + '단계';
  el.className = (solo ? 'solo' : 'tc-' + (e.cut || 'row')) + ' st' + e.st;
  el.innerHTML = '<div class="tcb"><span class="tcp">' + ord.map(function (c, i) { return '<i class="tcf" style="--c:' + PAL[c][0] + ';--i:' + i + '"></i>'; }).join('') + '</span><span class="tct"><small>' + esc(label) + '</small><b>' + esc(e.name) + '</b><em>' + esc(e.shout || '') + '</em></span></div>';
  var fs = el.querySelectorAll('.tcf'), us = sim.tri ? sim.tri.cls : [];
  ord.forEach(function (c, i) { var u = sim.trioMem(c), cv = u ? sprOf(u) : null; if (cv && fs[i]) fs[i].appendChild(cv); });
  if (top) { var tr = top.getBoundingClientRect(), sr = sg.getBoundingClientRect(); el.style.top = Math.max(4, Math.round(tr.bottom - sr.top + 4)) + 'px'; }
  el.classList.remove('on'); void el.offsetWidth; if (calm()) el.classList.add('calm'); el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 1150);
}
function plate(e) {
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.getElementById('trioplate'); if (!el) { el = document.createElement('div'); el.id = 'trioplate'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  var K = DS.trioEntry(e.key), ord = (K && K.order) || [];
  el.style.setProperty('--c1', PAL[ord[0]] ? PAL[ord[0]][0] : '#f6cf57'); el.style.setProperty('--c2', PAL[ord[1]] ? PAL[ord[1]][0] : '#f6cf57'); el.style.setProperty('--c3', PAL[ord[2]] ? PAL[ord[2]][0] : '#f6cf57');
  el.innerHTML = '<i class="tpr"></i><div class="tpb"><small>' + esc(TT.skill + ' · 극') + '</small><b>' + esc(e.name) + '</b><em>' + esc(e.shout || '') + '</em></div>';
  el.classList.remove('on'); void el.offsetWidth; if (calm()) el.classList.add('calm'); el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 1700);
}

DS.ascUltShow = function (u, id) {
  var g = G(), V = g && g.view, sim = g && g.sim, S = SK[id]; if (!V || !sim || !u || !S || !S.zk) return false;
  var cs = S.zk.split('+').map(function (c) { return DS.trioBase(c); }), P = cs.map(function (c) { return PAL[c] || PAL.inf; }), cine = !(g.save && g.save.opt && g.save.opt.cine === 'off');
  while (P.length < 3) P.push(PAL.inf);
  if (cine && V.spotSet) V.spotSet({ id: u.id, dur: 2.4, want: 1.3 });
  if (!X || !X.Ctx) return true;
  var c = new X.Ctx(V, { sk: id, id: u.id, tiles: [[u.x, u.y]], from: [u.x, u.y] }, S, u, V.vu[u.id], 6); c.on = c.on || V.onScreen(u.x, u.y); c.mine = true;
  c.dim(2.6); c.wash(P[0][0], 0.15, 2.8); c.flash('#ffffff', 0.12); c.shake(0.4); c.light(u.x, u.y, 58, '#fff6d0', 0.95, 1.8); c.streak(18, -0.5, P[1][1], 0.8, 0.35);
  for (var i = 0; i < 3; i++) { c.ring(u.x, u.y, 16 + i * 12, P[i][0], { d: i * 0.1, dur: 0.7, w: 3 }); c.burst(u.x, u.y, [P[i][0], P[i][1], '#ffffff'], 14, { spd: 46, up: 26, life: 0.9 }); }
  cs.forEach(function (k, i) { var a = i / 3 * 6.2832 - 1.57; if (MOT[k]) MOT[k](c, u.x + Math.cos(a) * 1.6, u.y + Math.sin(a) * 1.1, 4, i); });
  setTimeout(function () { if (!V.vu[u.id]) return; c.shake(0.6); c.flash(P[2][1], 0.15); for (var j = 0; j < 3; j++) c.ring(u.x, u.y, 30 + j * 16, P[j][1], { d: j * 0.08, dur: 0.6, w: 2, inv: true }); if (!calm() && V.hitStop) V.hitStop(0.13); }, 520);
  A('bossIn'); return true;
};

var UI = DS.trioUI = { aim: false, n: 0 };
function why(sim) { return sim && sim.trioWhy ? sim.trioWhy() : 'none'; }
UI.btn = function () {
  var g = G(), sg = document.getElementById('s-game'); if (!sg) return null;
  var b = document.getElementById('trioBtn');
  if (!b) {
    b = document.createElement('button'); b.id = 'trioBtn'; b.className = 'trb off'; b.type = 'button';
    b.innerHTML = '<i class="trg" aria-hidden="true"></i><span class="trc" aria-hidden="true"><u></u><u></u><u></u></span><b>' + esc(TT.btn) + '</b><small class="num">0%</small><em class="trn" aria-hidden="true"></em>';      // 2.15.1: 고리 위에 지금 단계의 삼합기 이름
    b.addEventListener('click', function (ev) { ev.stopPropagation(); if (DS.Audio && DS.Audio.unlock) DS.Audio.unlock(); UI.press(); });
    b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    DS.trioDrag(b, UI, function () { var s2 = g.sim, T = s2 && s2.tri; if (T) { var I = DS.trioInfo(T.key, T.st); toast(I.name + ': ' + I.phases.map(function (p) { return p.cn; }).join(' → ') + ' → 마무리. ' + (DS.trioPlain(T.key, T.st).fin[0] || ''), 3600); } });
    sg.appendChild(b);
  }
  return b;
};
UI.press = function () {
  var g = G(), sim = g && g.sim; if (!sim) return false;
  if (UI.aim) { UI.aimOff(); A('cancel'); return false; }
  var w = why(sim);
  if (w) { var b = document.getElementById('trioBtn'); A('deny'); if (U().deny && b) U().deny(b, w === 'charge' ? Math.floor(sim.tri.g) + '%' : '안 됨', TT.why[w] || ''); else toast(TT.why[w] || '', 1800); return false; }
  if (sim.trioPick()) { UI.aim = true; UI.aimMiss = 0; toast(TT.aim, 2600); A('tap'); var b2 = document.getElementById('trioBtn'); if (b2) b2.classList.add('aim'); return 'aim'; }
  return UI.fire(null);
};
UI.fire = function (o) {
  var g = G(), sim = g && g.sim; if (!sim) return false;
  var r = sim.trioFire(o); if (r !== true) { A('deny'); toast(TT.why[r] || '', 1600); return false; }
  A('ok'); if (U().haptic) U().haptic(12); UI.aimOff();
  return true;
};
UI.aimOff = function () { UI.aim = false; var b = document.getElementById('trioBtn'); if (b) b.classList.remove('aim'); var g = G(); if (g && g.view && g.view.aim && g.view.aim.trio) g.view.aim = null; };

UI.tap = function (t) {
  if (!UI.aim) return false;
  var g = G(), sim = g && g.sim; if (!sim || !t || !sim.inb(t.x, t.y)) { UI.aimOff(); return true; }
  var w = why(sim); if (w) { UI.aimOff(); toast(TT.why[w] || '', 1600); return true; }
  var near = sim.trioFoes().some(function (f) { return Math.abs(f.x - t.x) + Math.abs(f.y - t.y) <= 4; });
  if (!near) { A('cancel'); if (++UI.aimMiss >= 2) { UI.aimOff(); return true; } toast(TT.aim, 1600); return true; }
  UI.fire({ x: t.x, y: t.y }); return true;
};
UI.upd = function () {
  var g = G(), sim = g && g.sim, b = document.getElementById('trioBtn'), T = sim && sim.tri;
  if (UI.dragTick) UI.dragTick();
  if (!T || !g.view) { if (b) b.hidden = true; if (UI.aim) UI.aimOff(); return; }
  if (!b) b = UI.btn(); if (!b) return;
  b.hidden = false;
  g.trioCarry = { key: T.key, g: T.g };
  var p = Math.floor(T.g), w = why(sim), st = T.run ? 'run' : w === '' ? 'on' : T.g >= 100 ? 'full' : 'off';
  if (p !== UI.p) { UI.p = p; b.style.setProperty('--p', p + '%'); var sm = b.querySelector('small'); if (sm) sm.textContent = T.run ? '' : p >= 100 ? '가득' : p + '%'; }
  if (T.key + T.st !== UI.k) { UI.k = T.key + T.st; var us = b.querySelectorAll('.trc u'); (T.e.order || T.cls).forEach(function (c, i) { if (us[i]) us[i].style.background = PAL[c][0]; }); b.setAttribute('aria-label', TT.btn + ' ' + T.e.names[T.st - 1]); b.dataset.st = T.st; var nm = b.querySelector('.trn'); if (nm) nm.textContent = T.e.names[T.st - 1] || ''; }
  if (st !== UI.s) { UI.s = st; b.classList.toggle('ready', st === 'on'); b.classList.toggle('full', st === 'full'); b.classList.toggle('off', st === 'off'); b.classList.toggle('run', st === 'run'); }
};
UI.off = function () { var b = document.getElementById('trioBtn'); if (b) b.hidden = true; UI.aimOff(); ['triocut', 'trioplate'].forEach(function (k) { var el = document.getElementById(k); if (el) el.classList.remove('on'); }); };

UI.ev = function (e, sim) {
  var g = G(), V = g && g.view; if (!sim || !V) return;
  var T = sim.tri, K, c, st = e.st || (T && T.st) || 1, tier = CFG.tier[st - 1];
  try {
  switch (e.t) {
    case 'trioSet':
      if (e.key && g.save && DS.trioMark(g.save, e.key)) { UI.fresh = e.key; if (U().persist) U().persist(); }
      UI.k = null; UI.upd(); break;
    case 'trioReady': {
      var b = document.getElementById('trioBtn'); if (b) { b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }
      A('ultReady'); if (!calm()) V.flashA = Math.max(V.flashA || 0, 0.04);
      var hu = T && sim.trioUnits()[0]; if (hu && !hu.dead) V.float(hu.x, hu.y, TT.btn + '!', '#f6cf57', { dy: -22, life: 1.4, call: true });
      if (g.save && g.save.seen && !g.save.seen.trio && DS.coach && b) { g.save.seen.trio = 1; setTimeout(function () { if (document.body.contains(b)) DS.coach(b, TT.ready, { long: '단추를 누르면 나가요. 자동 전투에서도 직접 눌러요.' + DS.trioDragHelp(T.e.fin), ms: 5200 }); }, 500); }
      break; }
    case 'trio':
      K = kit(e, sim); A(e.snd || 'phase');
      if (V.spotSet && !(g.save && g.save.opt && g.save.opt.cine === 'off')) V.spotSet({ ids: e.ids.slice(), hold: true, want: [1, 1.05, 1.12, 1.2][st - 1] });      // 2.12.1: 세 사람 쪽으로 다가가 1배속으로 (끝날 때까지)
      if (st >= 3) cut(e, sim);
      else { var u0 = sim.byId[e.ids[0]]; if (u0) V.float(u0.x, u0.y, TT.skill + ' 「' + e.name + '」', '#f6cf57', { dy: -26, life: 1.6, call: true, big: st >= 2 }); }
      if (st >= 2 && !calm()) V.skWash = { c: K.sky, a: st >= 4 ? 0.12 : 0.08, t: 0, dur: st >= 4 ? 2.6 : 1.6 };
      e.ids.forEach(function (id, i) { var w = V.vu[id]; if (w && V.onScreen(w.x, w.y)) { V.rings.push({ x: w.x, y: w.y, t: -i * 0.08, dur: 0.5, c: K.P[i] ? K.P[i][0] : '#f6cf57', r: 10 + st * 3, rise: true }); V.burst(w.x, w.y, [K.P[i] ? K.P[i][1] : '#fff', '#ffffff'], 4 + st * 2, { up: 24, grav: -20, life: 0.6 }); } });
      break;
    case 'trioPhase':
      if (e.skip || !e.id) break;
      K = kit(e, sim); var w2 = V.vu[e.id]; if (!w2) break;
      if (e.say && V.bark) V.bark(e.id, e.say, 1.6);
      var pc = PAL[e.cls] || PAL.inf;
      V.rings.push({ x: w2.x, y: w2.y, t: 0, dur: 0.45, c: pc[0], r: 9 + st * 3 }); if (st >= 2) V.burst(w2.x, w2.y, [pc[0], pc[1], '#ffffff'], 6 + st * 3, { spd: 26 + st * 6, up: 12, life: 0.5 });
      if (st >= 3 && !calm()) V.shake = Math.max(V.shake || 0, 0.08 * st);
      break;
    case 'trioFinPre':
      if (V.spotMove) V.spotMove(e.x, e.y, [1.05, 1.1, 1.18, 1.28][st - 1]);      // 끝수가 떨어질 곳으로
      K = kit(e, sim); c = ctxOf(V, sim, e, e.by, tier); if (!c) break;
      e.ids.forEach(function (id, i) { var p = posOf(V, sim, id); if (p) c.fx('beam', { x0: p[0], y0: p[1], x1: e.x, y1: e.y, w: 1 + (st >> 1), c: K.P[i] ? K.P[i][0] : '#ffffff', c2: '#ffffff', dur: e.dur + 0.1, d: i * 0.06 }); });
      c.fx('sigil', { x: e.x, y: e.y, r: 16 + st * 5, sides: st >= 3 ? 6 : 3, skip: st >= 3 ? 2 : 1, c: K.P[0][0], c2: K.P[1][1], spin: 2, dur: e.dur + 0.4 });
      c.light(e.x, e.y, 20 + st * 6, K.P[2][1], 0.5, e.dur + 0.3);
      if (st >= 4) {

        if (!(T && T.solo)) {
          plate(e);
          if (DS.cutin && g.sim === sim) DS.cutin('trio4', { e: e, sim: sim });
        }
        c.dim(e.dur + 0.6); c.shake(0.2); A('bossIn');
      }
      else if (st >= 3) c.streak(4, -0.6, K.P[0][1], 0.5, 0.25);
      break;
    case 'trioFin':
      K = kit(e, sim); c = ctxOf(V, sim, e, e.by, tier); if (!c) break; UI.K = K; UI.c = c; K.last = posOf(V, sim, e.by);
      var S0 = SH[e.shape] || SH.nova; S0.start(c, e, K, V, sim);
      K.mot.forEach(function (m, i) { if (MOT[m]) MOT[m](c, e.x + (i - 1) * 0.9, e.y - (i === 1 ? 0.4 : 0), st, i); });
      if (e.shout) { var bu = sim.byId[e.by]; if (bu && V.bark) V.bark(e.by, e.shout, 1.8); }
      if (st >= 2) c.wash(K.sky, 0.08, 1.2);
      if (st >= 3) { c.streak(8, -0.4, K.P[1][1], 0.6, 0.3); c.flash(K.P[0][1], 0.06); }
      if (st >= 4) { c.shake(0.45); c.flash('#ffffff', 0.1); c.light(e.x, e.y, 44, '#fff6d0', 0.85, 1.2); if (!calm() && V.hitStop) V.hitStop(0.09); }
      A(st >= 3 ? 'phase' : 'ult');
      break;
    case 'trioBeat':
      if (UI.mk) { delete V.tele[UI.mk]; UI.mk = null; }
      if (e.pre) break;
      K = UI.K || kit(e, sim); c = ctxOf(V, sim, e, e.by, tier); if (!c) break; c.ids = e.ids;
      var S1 = SH[e.shape] || SH.nova; S1.hit(c, e, K, V, sim);
      c.hits(function (x, y, i) { c.burst(x, y, K.pc, 4 + st, { spd: 30, life: 0.35 }); c.light(x, y, 10 + st * 2, K.P[i % 3][1], 0.4, 0.3); }, 8);
      if (e.last && st >= 3) c.shake(0.15 + st * 0.05);
      if (e.echo) V.float(e.x, e.y, '+', '#f6cf57', { dy: -10, life: 0.8 });
      break;
    case 'trioMark':
      K = kit(e, sim); c = ctxOf(V, sim, e, null, tier); if (!c) break;
      c.fx('shadow', { x: e.x, y: e.y, r: 18 + st * 3, dur: e.dur });
      c.fx('sigil', { x: e.x, y: e.y, r: 18 + st * 4, sides: 4, c: K.P[0][0], c2: '#ff9a3c', dur: e.dur + 0.2 });
      UI.mk = 'tr' + (UI.n++); V.tele[UI.mk] = { tiles: e.tiles, dur: e.dur, t: 0, side: 'ally' };
      A('warn'); break;
    case 'trioGuard': { var gw = V.vu[e.id]; if (gw) V.float(gw.x, gw.y, '버텼다', '#cfe3ff', { dy: -16, life: 1.2 }); break; }
    case 'trioExec': { var xw = V.vu[e.id]; if (xw) { V.float(xw.x, xw.y, '끝', '#ff8a9a', { dy: -16, life: 1.2, big: true }); V.burst(xw.x, xw.y, ['#ff3a4a', '#ffffff'], 10, { spd: 40, life: 0.4 }); } break; }
    case 'trioSteal': e.ids.forEach(function (id) { var sw = V.vu[id]; if (sw) V.rings.push({ x: sw.x, y: sw.y, t: 0, dur: 0.4, c: '#ffe27a', r: 10, rise: true }); }); break;
    case 'trioSwap': [e.a, e.b].forEach(function (id) { var ww = V.vu[id]; if (ww) V.rings.push({ x: ww.x, y: ww.y, t: 0, dur: 0.4, c: '#fff6d0', r: 12 }); }); break;
    case 'trioEnd': if (V.spotEnd) V.spotEnd(0.5); UI.K = null; UI.c = null; if (UI.mk) { delete V.tele[UI.mk]; UI.mk = null; } break;
  }
  } catch (x) { if (DS.loopErr) DS.loopErr(x, 'trio:' + e.t); }
};

var TRH = false;      // 3.0.0: 「?」 쓰는 법
DS.trioOpen = function (parent) {
  var sh = U().sheet; if (!sh) return null;
  TRH = false;
  var o = sh('삼합', function () {
    var s = G().save, t = DS.trioOfSave(s), F = U().FOLD || {};
    if (!t) return '<p class="hint">' + esc(TT.why.none) + '</p><p class="trdx"><button class="btn" data-triodex="1">' + esc(TT.dex) + '</button></p>';
    var I = DS.trioInfo(t.key, t.st), e = I.e, PL = DS.trioPlain(t.key, t.st), li = function (x) { return '<li>' + esc(x) + '</li>'; };

    var seenId = {}, faces = t.ids.filter(function (id) { if (seenId[id]) return false; seenId[id] = 1; return true; }).map(function (id, i) { var ch = s.chars[id]; return '<i class="tr3f" style="--c:' + PAL[t.solo ? t.cls[1] : t.cls[i]][0] + '">' + (ch && U().charSpr ? U().charSpr(ch, 2) : '') + '</i>'; }).join('');
    var pips = ''; for (var k = 1; k <= 4; k++) pips += '<u class="' + (k <= t.st ? 'on' : '') + '"></u>';
    var h = '<div class="tr3hd' + (t.solo ? ' solo' : '') + '"><span class="tr3fs">' + faces + '</span><p><b>' + esc(I.title) + '</b><small>' + esc(t.cls.map(DS.trioClsName).join(' · ')) + '</small>' +
      '<span class="tr3st"><span class="tr3pp" aria-hidden="true">' + pips + '</span><em>' + t.st + '단계</em><i>' + esc(t.solo ? '11단 ' + t.A.t + ' 혼자' : '평균 ' + (Math.floor(t.avg * 10) / 10) + '단') + '</i></span></p>' +
      '<button class="mgq' + (TRH ? ' on' : '') + '" data-trhelp="1" aria-expanded="' + TRH + '" aria-label="쓰는 법">?</button></div>';
    h += '<p class="trfl">「' + esc(I.fl) + '」</p>';
    if (TRH) h += '<div class="mghelp tr3help"><p><b>쓰는 법</b>: 게이지가 다 차면 오른쪽 아래 둥근 단추가 빛나요. <b>눌러야</b> 나가요. 자동 전투에서도 저절로 나가지 않아요.' + (e.fin && e.fin.at === 'pick' ? ' 단추를 누른 다음, 칠 곳을 한 번 더 눌러요.' : '') + DS.trioDragHelp(e.fin) + '</p>' +
      '<p>' + (t.solo ? '11단이 나가 있으면 삼합 효과 세 몫을 혼자 다 받아요.' : '삼합 효과는 이 셋이 함께 나가 있으면 늘 붙어요.') + '</p><p>세 사람의 평균 단이 오르면 단계가 올라요. 단계마다 이름이 바뀌고 효과가 더 붙어요.</p></div>';
    h += '<h4>' + esc(TT.pas) + ' <i class="own">' + (t.solo ? '혼자 다 받아요' : '함께 나가면 늘') + '</i></h4><ul class="tr3pas">' + I.pas.map(li).join('') + '</ul>';
    h += '<h4>' + esc(TT.skill) + ' 「' + esc(I.name) + '」</h4>' +
      '<ol class="tr3seq">' + I.phases.map(function (p) { return '<li style="--c:' + PAL[p.cls][0] + '"><small>' + esc(p.cn) + '</small><b>' + esc(p.name) + '</b></li>'; }).join('') + '<li class="fin"><small>' + esc(PL.by) + '</small><b>마무리</b></li></ol>' +
      '<ul class="tr3fin"><li class="hd">' + esc(PL.fin[0]) + '</li>' + PL.fin.slice(1).map(li).join('') +
      PL.ride.filter(function (r) { return r.on; }).map(function (r) { return '<li class="ride"><i>' + r.st + '단계부터</i>' + esc(r.txt) + '</li>'; }).join('') + '</ul>' +
      '<p class="trsm tr3sh">외치는 말: 「' + esc(I.shout) + '」</p>';
    if (I.next) { var nr = PL.ride.filter(function (r) { return r.st === I.next.st; })[0], on = !!F.trnext;
      h += '<button class="pfold' + (on ? ' on' : '') + '" data-pfold="trnext" aria-expanded="' + on + '"><b>다음 단계</b><small>세 사람 평균 ' + I.next.need + '단이면 「' + esc(I.next.name) + '」</small><i aria-hidden="true">' + (on ? '▾' : '▸') + '</i></button>';
      if (on) h += '<ul class="tr3fin tr3nx">' + (nr ? '<li class="ride"><i>새로 붙어요</i>' + esc(nr.txt) + '</li>' : '') + '<li>' + esc(TT.pas) + '도 조금 세져요: ' + esc(I.next.pas.join(' / ')) + '</li></ul>'; }
    else h += '<p class="trsm">가장 높은 단계예요.</p>';
    if (I.fb) h += '<p class="trsm">이 셋은 아직 제 이름이 없어요. 처음 맞춘 호흡으로 싸워요.</p>';
    return h + '<p class="trdx"><button class="btn" data-triodex="1">' + esc(TT.dex) + ' (' + ((s.trio || []).length) + ' / 120)</button></p>';
  }, 'sub trio');
  o.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-trhelp]')) { TRH = !TRH; A('tap'); o.draw(); return; }
    if (ev.target.closest('[data-triodex]')) { A('tap'); DS.trioDex(); }
  });
  return o;
};
DS.trioDex = function () {
  var sh = U().sheet; if (!sh) return null;
  var s = G().save, keys = DS.trioKeys(), cur = DS.trioOfSave(s);
  var o = sh(TT.dex, function () {
    var n = 0, rows = keys.map(function (k) {
      var seen = DS.trioSeen(s, k), cs = k.split('+'); if (seen) n++;
      return '<li class="trx' + (seen ? ' on' : '') + (cur && cur.key === k ? ' cur' : '') + '"><button data-combo="' + k + '"><span aria-hidden="true">' +
        cs.map(function (c) { return DS.houseCrest(c, 19); }).join('') + '</span><b>' + esc(seen ? DS.trioEntry(k).name : '???') + '</b><small>' + esc(cs.map(DS.trioClsName).join(' · ')) + '</small></button></li>';
    });
    return '<p class="dexhd"><b class="num">' + n + '</b> / ' + keys.length + ' <small>병과를 둘까지 고를 수 있어요. 함께 출전한 셋은 단계별 기술도 볼 수 있어요.</small></p><ul class="trxl">' + rows.join('') + '</ul>';
  }, 'sub trio');
  DS.dexBrowse(o, 'trio', keys, function (k, st) {
    var cs = k.split('+').map(DS.trioClsName).join(' · ');
    if (!DS.trioSeen(s, k)) return '<li class="dexsel no" role="status"><b>' + esc(cs) + '</b><p>이 세 병과를 함께 내보내면 삼합의 이름과 기술이 여기에 남아요.</p></li>';
    st = st || (cur && cur.key === k ? cur.st : 1);
    var t = DS.trioInfo(k, st), plain = DS.trioPlain(k, st);
    return '<li class="dexsel on"><b>' + esc(t.title) + '</b><small>' + esc(cs) + '</small><div class="dxstage">' +
      [1,2,3,4].map(function (i) { return '<button data-stage="' + i + '" aria-pressed="' + (i === st) + '">' + i + '단계</button>'; }).join('') +
      '</div><div role="status"><small>평균 ' + [1,4,7,10][st - 1] + '단부터</small><p>' + esc(t.pas.join(' · ')) + '</p><b>' + esc(t.name) + '</b><p>' +
      esc(plain.fin.concat(plain.ride.filter(function (r) { return r.on; }).map(function (r) { return r.txt; })).join(' ')) + '</p></div></li>';
  });
  return o;
};
})();


(function(){
'use strict';
var DS=globalThis.DS;
var shapes={dia:'마름모',ring:'고리',line:'일직선',wall:'두 줄',cross:'십자'};
function mode(f) {
  if(!f || !shapes[f.area])return '';
  return f.at==='pick'?'pick':f.at==='foe'?'foe':'';
}
DS.trioScope=function(s){
  return s && s.tri && s.duet && s.mode==='scn' && !s.expRound ? mode(s.tri.e.fin) : '';
};
function center(s){
  var x=0,y=0,n=0;
  s.trioUnits().forEach(function(u){if(!u.dead){x+=u.x;y+=u.y;n++;}});
  return n?{x:Math.round(x/n),y:Math.round(y/n)}:null;
}
function present(s,v){
  return v && v.side==='enemy' && !v.dead && !v.gone && !v.veil && !(v._invT>s.t);
}
function ready(s,v){return present(s,v) && v.aggro;}
function dist(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}

DS.trioLock=function(s,id,cen){
  if(DS.trioScope(s)!=='foe' || !cen)return null;
  var v=s.byId[id];
  if(!ready(s,v))return null;
  var at=DS.fpNear(v,cen.x,cen.y);
  if(dist(at,cen)>DS.TRIO_CFG.near+3)return null;
  return {x:at.x,y:at.y,u:v};
};


DS.trioRim=function(s,c,by,manual){
  var T=s.tri,f=T.e.fin,st=T.st,inner=Math.max(1,DS.trioN4(f.r,st)-1);
  var v=c.u,best=c,high=-1;
  if(!ready(s,v))return c;
  function weigh(x,y,original){
    if(!s.inb(x,y))return false;
    var tiles=s.trioTiles(f,st,x,y,by);
    var hit=s.trioVict(tiles,f,st,{x:x,y:y}).filter(function(u){return ready(s,u);});
    if(original && hit.length && (!manual || hit.indexOf(v)>=0))return true;
    if(hit.indexOf(v)<0)return false;
    var score=hit.length*100+tiles.length;
    if(score>high){high=score;best={x:x,y:y};}
    return false;
  }
  if(weigh(c.x,c.y,true))return c;
  for(var i=-inner;i<=inner;i++){
    var j=inner-Math.abs(i);
    weigh(c.x+i,c.y+j,false);
    if(j)weigh(c.x+i,c.y-j,false);
  }
  return best;
};

DS.trioSight=function(s,t,held){
  var kind=DS.trioScope(s);
  if(!kind || !t || !s.inb(t.x,t.y) || s.trioWhy())return null;
  var T=s.tri,f=T.e.fin,by=f.by!=='all' && s.trioMem(f.by),cen=center(s),c=t,mark=null;
  if(!by || by.dead)by=s.trioBest();
  if(kind==='foe'){
    if(held!=null)c=DS.trioLock(s,held,cen);
    else {
      var limit=1.22;
      c=null;
      s.trioFoes().forEach(function(v){
        var p=DS.fpNear(v,t.x,t.y),dx=p.x+.5-(t.fx==null?t.x+.5:t.fx),dy=p.y+.5-(t.fy==null?t.y+.5:t.fy);
        var d=dx*dx+dy*dy;
        if(d>=limit)return;
        var lock=DS.trioLock(s,v.id,cen);
        if(lock){limit=d;c=lock;}
      });
    }
    if(!c)return null;
    mark=c.u;
    if(f.area==='ring')c=DS.trioRim(s,c,by,true);
  }
  var tiles=s.trioTiles(f,T.st,c.x,c.y,by);

  var hits=s.trioVict(tiles,f,T.st,c).filter(function(v){return present(s,v);});
  if(!hits.length || (mark && hits.indexOf(mark)<0))return null;
  return {x:c.x,y:c.y,shape:shapes[f.area],tiles:tiles,hits:hits,mark:mark,order:mark?{focus:mark.id}:{x:c.x,y:c.y}};
};

if(typeof document==='undefined')return;
DS.trioDragHelp=function(f){
  return mode(f)==='foe'?' 본편에서는 단추를 적에게 끌어 놓으면 마무리 때 그 적을 따라가요.':
    mode(f)==='pick'?' 본편에서는 단추를 칠 곳까지 한 번에 끌어도 돼요.':'';
};

DS.trioDrag=function(button,ui,read){
  var g=DS.G,hand=null,timer=0,skip=false,layer,canvas,note;
  var gold='#ffd373',mint='#6af5df';
  function valid(h){
    return g.sim===h.s && g.view===h.view && h.s.tri===h.tri && !h.s.trioWhy() &&
      !button.hidden && !g.ending && !g.aim && !ui.aim && !document.querySelector('.ov:not(.ghost)');
  }
  function cancel(){
    clearTimeout(timer);
    if(hand)skip=true;
    hand=null;
    if(layer)layer.remove();
    button.classList.remove('tr-aiming');
  }
  function draw(h,q){
    var V=h.view,r=V.cv.getBoundingClientRect(),z=16*V.k;
    if(!layer){
      layer=document.createElement('div');layer.className='tr-sight';layer.setAttribute('aria-hidden','true');
      canvas=document.createElement('canvas');note=document.createElement('div');
      layer.appendChild(canvas);layer.appendChild(note);
    }
    if(!layer.isConnected)button.parentNode.appendChild(layer);
    var d=Math.min(2,window.devicePixelRatio||1);
    if(canvas.width!==Math.round(r.width*d)||canvas.height!==Math.round(r.height*d)){
      canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);
    }
    var ctx=canvas.getContext('2d');
    ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);
    var y=h.y-r.top,low=document.getElementById('bot').getBoundingClientRect().top-r.top;
    var top=document.getElementById('top').getBoundingClientRect().bottom-r.top;
    note.style.top=Math.round(y<(low+top)/2?low-61:top+10)+'px';
    note.classList.toggle('below',y<(low+top)/2);
    if(!q){
      note.textContent=DS.trioScope(h.s)==='foe'?'적 위에 놓기 · 표시 없으면 취소':'공격할 칸에 놓기 · 표시 없으면 취소';
      return;
    }
    var title=q.mark?q.mark.name:'지점 지정';
    var info=title+' · '+q.shape+' · 지금 '+q.hits.length+'명';
    if(note.textContent!==info)note.textContent=info;
    var color=q.mark?gold:mint;
    ctx.lineJoin='round';
    q.tiles.forEach(function(t){
      var p=V.screenOf(t[0],t[1]),x=p.x-z/2+1,y=p.y-z/2+1;
      ctx.fillStyle=q.mark?'rgba(255,180,37,.28)':'rgba(21,224,203,.28)';
      ctx.fillRect(x,y,z-2,z-2);
      ctx.strokeStyle='#151626ac';ctx.lineWidth=3;ctx.strokeRect(x,y,z-2,z-2);
      ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.strokeRect(x,y,z-2,z-2);
    });
    q.hits.forEach(function(v){
      var p=V.screenOf(v.x+((v.fw||1)-1)/2,v.y-.62),a=v===q.mark?8:5;
      ctx.beginPath();ctx.moveTo(p.x-a,p.y-7);ctx.lineTo(p.x,p.y-4);ctx.lineTo(p.x+a,p.y-7);ctx.lineTo(p.x,p.y+2);ctx.closePath();
      ctx.strokeStyle='#141423';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=v===q.mark?'#fff6bc':color;ctx.fill();
    });
    var b=button.getBoundingClientRect(),c=V.screenOf(q.x,q.y);
    ctx.beginPath();ctx.moveTo(b.left+b.width/2-r.left,b.top+b.height/2-r.top);ctx.lineTo(c.x,c.y);
    ctx.strokeStyle=color;ctx.setLineDash([5,6]);ctx.lineWidth=1.8;ctx.stroke();ctx.setLineDash([]);
    ctx.beginPath();ctx.arc(c.x,c.y,z*.55,0,Math.PI*2);ctx.strokeStyle='#111427';ctx.lineWidth=4;ctx.stroke();
    ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
  }
  function aim(h,held){
    var el=document.elementFromPoint(h.x,h.y);
    if(el!==h.view.cv)return null;
    var t=h.view.tileAt(h.x,h.y);
    return DS.trioSight(h.s,t,held);
  }
  function move(h,e){
    h.x=e.clientX;h.y=e.clientY;
    var q=aim(h);
    h.id=q && q.mark && q.mark.id;
    h.pt=q && q.order;
    draw(h,q);
  }
  button.addEventListener('click',function(e){
    if(skip && e.detail!==0){e.preventDefault();e.stopImmediatePropagation();}
    skip=false;
  },true);
  button.addEventListener('pointerdown',function(e){
    if(e.button!==0 || !e.isPrimary)return;
    cancel();skip=false;
    var s=g.sim,can=DS.trioScope(s) && !s.trioWhy() && !g.aim && !ui.aim;
    var h=hand={pointer:e.pointerId,x:e.clientX,y:e.clientY,view:g.view,s:s,tri:s&&s.tri,can:can};
    if(can)button.setPointerCapture(e.pointerId);
    timer=setTimeout(function(){
      if(h!==hand || h.drag || s!==g.sim)return;
      h.read=true;skip=true;read();
    },480);
  });
  button.addEventListener('pointermove',function(e){
    var h=hand;
    if(!h || h.pointer!==e.pointerId || !h.can || h.read)return;
    if(!h.drag){
      if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<12)return;
      clearTimeout(timer);skip=true;h.drag=true;button.classList.add('tr-aiming');
    }
    if(!valid(h))return cancel();
    move(h,e);
  });
  button.addEventListener('pointerup',function(e){
    var h=hand;
    if(!h || h.pointer!==e.pointerId)return;
    clearTimeout(timer);hand=null;
    if(!h.drag)return;
    var q=null;
    if(valid(h)){
      if(Math.hypot(e.clientX-h.x,e.clientY-h.y)>4)move(h,e);
      if(h.pt)q=aim(h,h.id);
    }
    cancel();
    if(!q)return;
    if(DS.Audio && DS.Audio.unlock)DS.Audio.unlock();
    ui.fire(q.order);
  });
  ['pointercancel','lostpointercapture','pointerleave'].forEach(function(type){
    button.addEventListener(type,function(e){
      if(hand && e.pointerId===hand.pointer && (type!=='pointerleave'||!hand.can))cancel();
    });
  });
  window.addEventListener('blur',cancel);
  window.addEventListener('resize',cancel);
  document.addEventListener('visibilitychange',cancel);
  ui.dragTick=function(){
    var kind=DS.trioScope(g.sim);
    if(button.dataset.direct!==kind)button.dataset.direct=kind;
    if(!hand)return;
    if(!g.sim || hand.s!==g.sim || hand.tri!==g.sim.tri || (hand.drag&&!valid(hand)))return cancel();
    if(hand.drag)draw(hand,hand.pt&&aim(hand,hand.id));
  };
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;


A('arc+inf+pike', {
  name: '창벽', names: ['창벽', '창벽 일제 사격', '천 자루 창벽', '불락 창궁진'],
  fl: '보병이 막고 창병이 발을 걸면 궁병이 쏜다.',
  order: ['inf', 'pike', 'arc'], ph: { inf: 'wall', pike: 'gate', arc: 'volley' },
  say: { inf: '앞은 내가 선다', pike: '빗장 건다. 교대 없다', arc: '실망시키지 마라' },
  shout: ['창을 세워라', '쏴라, 창 너머로', '천 자루를 세워라', '이 벽은 무너지지 않는다'],
  open: { form: 'line', cut: 'row', snd: 'buff' },
  fin: { by: 'arc', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 4, by: 'inf' }, { t: 'taunt', to: 'foe', r: 4, dur: 5, by: 'inf' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['inf', 'pike', 'arc'] } },
  ride: [{ txt: '창끝이 발을 묶는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8 }] },
         { txt: '벽에 부딪친 적을 한 칸 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'pike' }] },
         { txt: '벽 뒤의 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'all', k: 'near', v: [4, 6, 8, 10] }, { to: 'arc', k: 'rng', v: [0, 0, 1, 1] }], fl: '셋이 붙어 서면 단단하고, 활은 3단계부터 한 칸 더 닿는다.' }
});


A('cav+fly+mar', {
  name: '강습대', names: ['상륙 작전', '해공 합동 작전', '삼면 포위 작전', '귀신 잡는 작전'],
  fl: '하늘이 보고, 바다가 열고, 땅이 꿰뚫는다.',
  order: ['fly', 'mar', 'cav'], ph: { fly: 'stoop', mar: 'landing', cav: 'rush' },
  say: { fly: '내가 더 높이 봤어', mar: '악! 상륙한다는 것이다!', cav: '길 났다. 외상은 나중에' },
  shout: ['악! 작전 개시!', '악! 합동이다! 기합!', '악! 포위 완료라는 것이다!', '귀신도 잡는다는 것이다!'],
  open: { form: 'scatter', cut: 'diag', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'fly', 'cav'] } },
  ride: [{ txt: '젖은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -35 }] },
         { txt: '말굽이 한 번 더 짓밟는다 (젖은 적에게 1.3배)', eff: [{ t: 'dmg', m: 0.8, by: 'cav', vs: 'wet', vx: 1.3 }] },
         { txt: '우리 편의 행동 게이지가 찬다', eff: [{ t: 'gauge', v: 50, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'all', k: 'spd', v: [3, 4, 6, 8] }, { to: 'mar', k: 'killg', v: [3, 4, 5, 6] }], fl: '악! 셋이 빠르다는 것이다! 해병이 잡으면 게이지가 찬다!' }
});


A('cle+mag+mon', {
  name: '심지', names: ['불씨 한 주먹', '심지에 붙은 불', '타오르는 마음', '해를 삼킨 주먹'],
  fl: '쓰고, 붙이고, 친다. 그 순서만 지키면 된다.',
  order: ['mag', 'mon', 'cle'], ph: { mag: 'meteor', mon: 'lamp', cle: 'palm' },
  say: { mag: '책에 나와요, 이 장면', mon: '마음을 불태우십시오', cle: '일단 한 대 맞고요' },
  shout: ['불을 붙여라', '심지를 돋워라', '마음을 태워라', '해가 뜬다. 주먹으로'],
  open: { form: 'stack', cut: 'stack', snd: 'star' },
  fin: { by: 'cle', at: 'boss', area: 'line', r: [2, 2, 3, 3], time: { k: 'echo', delay: 1.3, k2: 0.5 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'cle', type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'line', parts: 'ember', motif: ['cle', 'mon', 'mag'] } },
  ride: [{ txt: '불에 탄 적에게 법사의 불씨가 한 번 더 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'mag', type: 'magic', vs: 'burn', vx: 1.4 }] },
         { txt: '승려 둘레 3칸의 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 1.2, by: 'cle' }] },
         { txt: '우리 편의 상태 이상을 털고 공격 +25%', eff: [{ t: 'cleanse', to: 'ally', r: 4, by: 'mon' }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }, { to: 'all', k: 'vs', s: 'burn', v: [3, 5, 7, 9] }], fl: '신관의 평타가 불을 붙이고, 셋은 탄 적을 더 아프게 친다.' }
});


A('mag+mar+sha', {
  name: '물귀신', names: ['발목 잡기', '물귀신 줄다리기', '심연으로 끌어내기', '해병은 물귀신도 잡는다'],
  fl: '한번 잡은 발목은 놓지 않는다. 물에서도, 무덤에서도.',
  order: ['sha', 'mag', 'mar'], ph: { sha: 'veil', mag: 'frost', mar: 'anchor' },
  say: { sha: '무덤보다 여기가 낫군', mag: '얼려 두면 안 상해요', mar: '악! 닻 내린다는 것이다!' },
  shout: ['악! 발목 잡았다!', '악! 당겨라! 기합!', '악! 심연까지 간다!', '악! 물귀신도 기합이다!'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'wet', dur: 10 }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'sha', type: 'magic' }, { t: 'status', s: 'slow', dur: 3 }],
    fx: { shape: 'spiral', parts: 'ink', motif: ['sha', 'mar', 'mag'] } },
  ride: [{ txt: '늪 안의 적을 박자마다 한 칸씩 끌어당긴다', pulse: [{ t: 'pullc', n: 1 }] },
         { txt: '늪이 빨아들인 생기로 우리 편을 고친다', pulse: [{ t: 'dmg', m: 0.15, by: 'sha', type: 'magic', share: 0.6 }] },
         { txt: '젖은 적이 곧바로 얼어 터진다', eff: [{ t: 'detonate', m: 0.7, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 12] }, { to: 'mar', k: 'hit', s: 'wet', v: [10, 12, 15, 18] }], fl: '악! 부른 것들도 기합이 든다! 해병의 평타는 적을 적신다!' }
});


A('cav+fly+inf', {
  name: '강철', names: ['강철 진격', '강철 삼단 돌파', '강철 폭풍 진군', '강철의 세 집 총돌격'],
  fl: '보병이 열고, 비병이 보고, 기병이 꿰뚫는다.',
  order: ['inf', 'fly', 'cav'], ph: { inf: 'ram', fly: 'gale', cav: 'trample' },
  say: { inf: '앞은 내가 선다', fly: '높은 데서 길을 봤어', cav: '장부에 달아 둬' },
  shout: ['밀어붙여라', '셋이 한 줄로!', '강철은 멈추지 않는다', '세 집의 이름으로, 돌격!'],
  open: { form: 'wedge', cut: 'burst', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.2 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'cav' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'chase', parts: 'gold', motif: ['cav', 'inf', 'fly'] } },
  ride: [{ txt: '튕길 때마다 맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30 }] },
         { txt: '튕길 때마다 보병이 둘레 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }] },
         { txt: '끝나면 우리 편 공격 +30%', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 12, to: 'ally', r: 6, by: 'inf' }] }],
  pas: { mods: [{ to: 'cav', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'inf', k: 'thorns', v: [8, 10, 12, 15] }], fl: '기병은 첫 돌격이 매섭고, 보병을 때린 적은 되맞는다.' }
});


A('arc+mar+pike', {
  name: '그물', names: ['그물 펴기', '그물 걷기', '바람 그물 진법', '천라지망'],
  fl: '바람이 길을 내고, 물이 막고, 창이 닫는다.',
  order: ['pike', 'mar', 'arc'], ph: { pike: 'bar', mar: 'anchor', arc: 'three' },
  say: { pike: '교대하러 왔다', mar: '악! 그물 던진다는 것이다!', arc: '한 대면 된다' },
  shout: ['악! 그물이다!', '악! 걷어 올려라!', '악! 빠져나갈 데 없다!', '악! 하늘도 땅도 그물이다!'],
  open: { form: 'stay', cut: 'mirror', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }, { t: 'status', s: 'mark', dur: 10, p: 20 }],
    fx: { shape: 'orbit', parts: 'leaf', motif: ['pike', 'mar', 'arc'] } },
  ride: [{ txt: '그물에 걸린 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -40 }] },
         { txt: '창끝이 다시 꿰뚫는다 (둔화된 적에게 1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'slow', vx: 1.4 }] },
         { txt: '표식이 짙어진다 (받는 피해 +35%)', eff: [{ t: 'status', s: 'mark', dur: 12, p: 35 }] }],
  pas: { mods: [{ to: 'pike', k: 'hit', s: 'slow', v: [10, 12, 15, 18] }, { to: 'all', k: 'exec', v: [6, 8, 10, 12] }], fl: '창병의 평타가 발을 묶고, 셋은 쓰러져 가는 적을 놓치지 않는다.' }
});


A('cle+mon+sha', {
  name: '윤회', names: ['한 번 더', '돌아오는 숨', '윤회의 수레바퀴', '삼도천 되돌리기'],
  fl: '죽음을 아는 셋이 죽음을 한 번 미룬다.',
  order: ['sha', 'cle', 'mon'], ph: { sha: 'supper', cle: 'stance', mon: 'dawn' },
  say: { sha: '저녁은 아직이다', cle: '일단 버티고요', mon: '아직 꺼지지 않았습니다' },
  shout: ['아직이다', '숨을 돌려라', '바퀴는 다시 돈다', '저승 문은 닫혔다'],
  open: { form: 'stack', cut: 'tri', snd: 'star' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.35, 0.4, 0.45, 0.5], m: [1.6, 2.0, 2.4, 2.8], by: 'mon' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'sha', type: 'magic', share: 0.5 }, { t: 'heal', m: [0.8, 1.0, 1.2, 1.4], to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'bloom', parts: 'petal', motif: ['mon', 'cle', 'sha'] } },
  ride: [{ txt: '셋이 6초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 6 }] },
         { txt: '맞은 적의 공격 −25% (12초)', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'sha' }] },
         { txt: '우리 편에게 보호막과 신속', eff: [{ t: 'buff', s: 'shd', m: 1.2, dur: 14, to: 'ally', r: 4, by: 'mon' }, { t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'guard', v: [1, 1, 1, 1] }, { to: 'all', k: 'heal', v: [4, 6, 8, 10] }], fl: '신관은 싸움마다 한 번 쓰러지지 않고, 셋은 더 잘 낫는다.' }
});


A('arc+fly+mag', {
  name: '별사냥', names: ['하늘 사냥', '별똥 사냥', '은하 몰이', '하늘째 떨어뜨리기'],
  fl: '띄우고, 맞히고, 떨어뜨린다.',
  order: ['fly', 'arc', 'mag'], ph: { fly: 'gale', arc: 'snipe', mag: 'meteor' },
  say: { fly: '띄워 놓을게', arc: '숨을 멈추고', mag: '계산 끝났어요' },
  shout: ['떨어져라', '별이 쏟아진다', '하늘이 무너진다', '하늘째로 떨어뜨린다'],
  open: { form: 'stay', cut: 'diag', snd: 'star' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.2 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.6, 2.0, 2.4, 2.8], by: 'mag', type: 'magic', vs: 'mark', vx: 1.3 }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], by: 'mag' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mag', 'arc', 'fly'] } },
  ride: [{ txt: '떨어진 자리에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, by: 'mag' }] },
         { txt: '맞은 적에게 표식이 남는다', eff: [{ t: 'status', s: 'mark', dur: 12, p: 25, by: 'arc' }] },
         { txt: '살아남은 약한 적은 궁병이 마저 쏜다 (1.5배)', eff: [{ t: 'dmg', m: 0.8, by: 'arc', vs: 'low', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'boss', v: [4, 6, 8, 10] }], fl: '비병의 평타가 더 자주 치명타, 법사는 보스에게 더 아프다.' }
});


A('cav+mon+pike', {
  name: '기사단', names: ['등불 기병대', '성화 돌파', '빛의 창기병단', '새벽 성전 기사단'],
  fl: '등불이 앞장서면 말도 창도 길을 잃지 않는다.',
  order: ['mon', 'pike', 'cav'], ph: { mon: 'lantern', pike: 'bar', cav: 'debt' },
  say: { mon: '등불을 드십시오', pike: '문은 내가 연다', cav: '빚은 갚는다' },
  shout: ['등불을 들어라', '빛을 따라 달려라', '창끝에 해를 걸어라', '새벽이 말을 타고 온다'],
  open: { form: 'line', cut: 'row', snd: 'ult' },
  fin: { by: 'cav', at: 'boss', area: 'cross', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: 30, to: 'ally', r: 6, by: 'mon' }],
    fx: { shape: 'cross', parts: 'ember', motif: ['cav', 'mon', 'pike'] } },
  ride: [{ txt: '맞은 적에게 화상', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '가장 다친 우리 편에게 보호막', eff: [{ t: 'ward', r: 6, m: 1.6, by: 'mon' }] },
         { txt: '창이 문을 닫는다 (둔화와 게이지 깎기)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -30, by: 'pike' }] }],
  pas: { mods: [{ to: 'all', k: 'purge', v: [12, 10, 8, 6] }, { to: 'pike', k: 'spd', v: [3, 5, 7, 9] }], fl: '등불이 셋의 몸에 붙은 것을 때마다 털고, 창병은 발이 빠르다.' }
});


A('cle+inf+sha', {
  name: '불사진', names: ['죽어도 앞줄', '해골 방패진', '불사 전열', '무덤에서 온 성벽'],
  fl: '살아서도 앞줄, 죽어서도 앞줄.',
  order: ['sha', 'inf', 'cle'], ph: { sha: 'legion', inf: 'whirl', cle: 'flurry' },
  say: { sha: '어른들 일어나십시오', inf: '방패 뒤로 붙어라', cle: '한 대 맞고 열 대요' },
  shout: ['앞줄을 채워라', '쓰러지면 다시 선다', '전열은 죽지 않는다', '무덤이 성벽이 된다'],
  open: { form: 'stack', cut: 'burst', snd: 'bossIn' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [1, 2, 2, 2], time: { k: 'wave', gap: 0.18 }, mech: 'clone',
    eff: [{ t: 'clone', n: 1, dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55] }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cle' }, { t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }],
    fx: { shape: 'crack', parts: 'ash', motif: ['sha', 'inf', 'cle'] } },
  ride: [{ txt: '우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '붙어서 때린 적을 60%로 되친다', eff: [{ t: 'buff', s: 'ctr', p: 60, dur: 12, to: 'ally', r: 3, by: 'cle' }] },
         { txt: '그림자 병사가 하나씩 더 일어난다', eff: [{ t: 'clone', n: 1, dur: 16, k: 0.55 }] }],
  pas: { mods: [{ to: 'inf', k: 'shd', v: [6, 8, 10, 12] }, { to: 'cle', k: 'heal', v: [6, 8, 10, 12] }], fl: '보병은 싸움이 붙으면 보호막을 두르고, 승려는 더 잘 낫는다.' }
});


A('cle+inf+mar', {
  name: '훈련소', names: ['얼차려', '선착순 집합', '지옥 주간', '인간 병기 수료식'],
  fl: '악! 셋이 한 번에 기합 들어간다는 것이다!',
  order: ['mar', 'inf', 'cle'], ph: { mar: 'warcry', inf: 'wall', cle: 'palm' },
  say: { mar: '악! 집합이라는 것이다!', inf: '줄 맞춰라', cle: '이게 수련이에요' },
  shout: ['악! 정신 차려라!', '악! 선착순이다!', '악! 지옥은 지금부터다!', '악! 오늘부로 수료다!'],
  open: { form: 'line', cut: 'stack', snd: 'buff' },
  fin: { by: 'cle', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'many', n: 5, gap: 0.16 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cle' }, { t: 'swap', by: 'mar' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['mar', 'inf', 'cle'] } },
  ride: [{ txt: '맞은 적은 해병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'mar' }] },
         { txt: '우리 편 상태 이상을 털고 게이지 +40', eff: [{ t: 'cleanse', to: 'ally', r: 6, by: 'mar' }, { t: 'gauge', v: 40, to: 'ally', r: 6, by: 'mar' }] },
         { txt: '수료식이다! 우리 편 공격 +30%', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 15, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'all', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'mar', k: 'dr', v: [4, 6, 8, 10] }], fl: '악! 기합으로 버틴다! 셋은 조금씩 낫고 해병은 덜 아프다!' }
});


A('cav+pike+sha', {
  name: '연회', names: ['초대장', '빗장 건 연회장', '붉은 혼례', '청구서는 망자에게'],
  fl: '문은 안에서 잠그고, 계산은 나가면서 한다.',
  order: ['pike', 'sha', 'cav'], ph: { pike: 'feast', sha: 'supper', cav: 'debt' },
  say: { pike: '문은 안에서 걸었다', sha: '식탁에 빈자리는 없다', cav: '빚은 꼭 갚는다' },
  shout: ['자리에 앉으시죠', '문은 잠겼습니다', '건배는 피로 하지', '계산은 끝났다'],
  open: { form: 'surround', cut: 'mirror', snd: 'warn' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'echo', delay: 1.3, k2: 0.6 }, mech: 'steal',
    eff: [{ t: 'steal', v: [25, 30, 35, 40], by: 'cav' }, { t: 'dmg', m: [1.0, 1.2, 1.5, 1.8], by: 'sha', type: 'magic', share: 0.4 }],
    fx: { shape: 'gate', parts: 'gold', motif: ['pike', 'sha', 'cav'] } },
  ride: [{ txt: '손님의 공격 −20% (12초)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'pike' }] },
         { txt: '체력이 절반 아래인 손님에게 기병이 1.5배로 받아 낸다', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'low', vx: 1.5 }] },
         { txt: '준 피해로 우리 편을 더 고친다', eff: [{ t: 'dmg', m: 0.5, by: 'sha', type: 'magic', share: 0.8 }] }],
  pas: { mods: [{ to: 'all', k: 'gain', v: [5, 8, 11, 14] }, { to: 'sha', k: 'drain', v: [3, 4, 5, 6] }], fl: '삼합 게이지가 빨리 차고, 사교는 준 피해만큼 조금 낫는다.' }
});
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;


A('arc+cav+inf', {
  name: '모루', names: ['모루 치기', '망치와 모루', '불똥 튀는 대장간', '세상을 벼리는 망치'],
  fl: '보병이 모루, 궁병이 못, 기병이 망치다.',
  order: ['inf', 'arc', 'cav'], ph: { inf: 'wall', arc: 'snipe', cav: 'trample' },
  say: { inf: '앞은 내가 선다. 모루다', arc: '못은 내가 박는다', cav: '망칫값은 장부에' },
  shout: ['쇠를 올려라', '망치를 내려라', '쇠는 달았을 때 친다', '세상을 새로 벼린다'],
  open: { form: 'line', cut: 'stack', snd: 'ult' },
  fin: { by: 'cav', at: 'boss', area: 'multi', n: [1, 2, 2, 3], time: { k: 'many', n: 3, gap: 0.3 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'cav' }, { t: 'taunt', to: 'foe', r: 4, dur: [4, 5, 6, 7], by: 'inf' }],
    fx: { shape: 'forge', parts: 'spark', motif: ['inf', 'cav', 'arc'] } },
  ride: [{ txt: '궁병의 못이 박힌다 (표식, 받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '망치질마다 쇠가 달아오른다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'cav' }] },
         { txt: '마지막 망치에 갑옷이 갈라진다 (방어 −30%)', eff: [{ t: 'buff', s: 'def', p: -30, dur: 12, by: 'cav' }] }],
  pas: { mods: [{ to: 'inf', k: 'dr', v: [2, 3, 4, 5] }, { to: 'cav', k: 'vs', s: 'mark', v: [4, 6, 8, 10] }], fl: '보병은 덜 아프고, 기병은 못 박힌(표식) 적을 더 세게 친다.' }
});


A('arc+cav+mag', {
  name: '기마궁', names: ['말 위의 한 발', '뒤돌아 쏘기', '주문 새긴 기마 사법', '금화를 쏘며 달린다'],
  fl: '쏘고, 빠지고, 돌아보며 또 쏜다. 화살촉은 금이다.',
  order: ['mag', 'arc', 'cav'], ph: { mag: 'bolt', arc: 'three', cav: 'rush' },
  say: { mag: '화살에 주문 적었어요', arc: '실망시키지 마라, 말아', cav: '촉값은 외상이다' },
  shout: ['쏘고 빠져라', '돌아보며 쏴라', '달리는 주문이다', '금화 비를 맞아라'],
  open: { form: 'scatter', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 10, to: 'self', by: 'arc' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'cav' }],
    fx: { shape: 'line', parts: 'gold', motif: ['cav', 'arc', 'mag'] } },
  ride: [{ txt: '맞은 적을 한 칸 밀어 거리를 둔다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '주문이 터져 맞은 적이 언다 (둔화, 게이지 −30)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '언 적에게 법사의 주문이 한 번 더 (1.5배)', eff: [{ t: 'dmg', m: 0.7, by: 'mag', type: 'magic', stat: 'mix', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'arc', k: 'spd', v: [2, 3, 4, 5] }, { to: 'mag', k: 'rng', v: [0, 0, 1, 1] }], fl: '궁병은 손이 빠르고, 법사는 3단계부터 한 칸 더 닿는다.' }
});


A('arc+cav+sha', {
  name: '저승사냥', names: ['밤사냥', '망령 사냥개', '저승사자 기마대', '저승 나팔이 울린다'],
  fl: '나팔이 울리면 망자도 말에 오른다.',
  order: ['sha', 'arc', 'cav'], ph: { sha: 'legion', arc: 'volley', cav: 'debt' },
  say: { sha: '무덤보다 사냥터가 낫군', arc: '몰아라. 실망시키지 마라', cav: '목숨값을 받으러 왔다' },
  shout: ['사냥이다', '사냥개를 풀어라', '나팔을 불어라', '저승이 말을 탄다'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'echo', delay: 1.4, k2: 0.55 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'summon', type: 'm_lancer', n: 1, dur: [10, 12, 14, 16], k: [0.35, 0.4, 0.45, 0.5], by: 'sha' }],
    fx: { shape: 'chase', parts: 'ink', motif: ['sha', 'cav', 'arc'] } },
  ride: [{ txt: '나팔 소리에 발이 굳는다 (둔화, 게이지 −20)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }, { t: 'gauge', v: -20, by: 'sha' }] },
         { txt: '망령 기병이 하나 더 달려 나온다', eff: [{ t: 'summon', type: 'm_lancer', n: 1, dur: 14, k: 0.45, by: 'sha' }] },
         { txt: '지친 사냥감은 궁병이 끝낸다 (체력 15% 아래)', eff: [{ t: 'exec', p: 0.15, by: 'arc' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [4, 6, 8, 10] }, { to: 'arc', k: 'exec', v: [4, 6, 8, 10] }], fl: '부른 것들이 더 세게 물고, 궁병은 지친 사냥감을 놓치지 않는다.' }
});


A('arc+cle+mag', {
  name: '급소', names: ['급소 한 점', '책에 나온 급소', '백팔 혈 짚기', '하늘도 급소가 있다'],
  fl: '법사가 찾고 승려가 짚으면 궁병이 쏜다.',
  order: ['mag', 'cle', 'arc'], ph: { mag: 'bolt', cle: 'palm', arc: 'snipe' },
  say: { mag: '여기요. 책에 나와요', cle: '일단 한 대 짚고요', arc: '숨 멈춰. 실망시키지 마라' },
  shout: ['거기다', '그 점을 꿰라', '백팔 혈이 다 보인다', '하늘에도 급소는 있다'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'arc', at: 'pick', area: 'cross', r: [1, 1, 2, 2], time: { k: 'delay', delay: 1.0 }, mech: 'mark',
    eff: [{ t: 'status', s: 'mark', dur: 12, p: [20, 25, 30, 35], by: 'arc' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc' }],
    fx: { shape: 'cross', parts: 'rune', motif: ['arc', 'cle', 'mag'] } },
  ride: [{ txt: '급소를 맞은 적은 게이지를 잃는다 (−40)', eff: [{ t: 'gauge', v: -40, by: 'arc' }] },
         { txt: '승려가 짚은 자리를 한 번 더 친다 (표식 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', type: 'magic', stat: 'mix', vs: 'mark', vx: 1.4 }] },
         { txt: '혈이 막힌 적은 굳는다 (둔화, 방어 −25%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'cle' }, { t: 'buff', s: 'def', p: -25, dur: 12, by: 'cle' }] }],
  pas: { mods: [{ to: 'arc', k: 'crit', v: [4, 6, 8, 10] }, { to: 'cle', k: 'boss', v: [3, 5, 7, 9] }], fl: '궁병은 치명타가 잦고, 승려는 보스의 급소를 안다.' }
});


A('arc+cle+mar', {
  name: '악바리', names: ['악으로 버티기', '맞고 되받기', '악바리 반사진', '때린 놈이 더 아프다'],
  fl: '악! 맞는 것도 훈련이라는 것이다!',
  order: ['mar', 'cle', 'arc'], ph: { mar: 'anchor', cle: 'stance', arc: 'three' },
  say: { mar: '악! 다 붙으라는 것이다!', cle: '일단 한 대 맞고요', arc: '맞은 만큼 되쏜다' },
  shout: ['악! 버텨라!', '악! 되받아라!', '악! 악바리라는 것이다!', '악! 때린 놈이 운다는 것이다!'],
  open: { form: 'stack', cut: 'burst', snd: 'warn' },
  fin: { by: 'mar', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'arc' }, { t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'mar' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 12, to: 'ally', r: 3, by: 'cle' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['mar', 'cle', 'arc'] } },
  ride: [{ txt: '악! 셋의 방어 +20%라는 것이다!', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 3, by: 'mar' }] },
         { txt: '승려가 맞은 만큼 둘레를 고친다', eff: [{ t: 'aura', r: 3, m: 1.0, by: 'cle' }] },
         { txt: '악! 8초 동안 셋 다 안 쓰러진다는 것이다!', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'mar', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cle', k: 'dr', v: [2, 3, 4, 5] }], fl: '악! 해병을 때리면 되맞는다! 승려는 덜 아프다!' }
});


A('arc+cle+mon', {
  name: '해쏘기', names: ['해 떨구기', '해가 셋', '해 아홉을 쏘다', '열 번째 해만 남긴다'],
  fl: '하늘에 해가 너무 많다. 퀸이 정리한다.',
  order: ['mon', 'cle', 'arc'], ph: { mon: 'lamp', cle: 'flurry', arc: 'volley' },
  say: { mon: '해를 띄웁니다', cle: '떨어지면 받을게요', arc: '하나씩. 실망시키지 마라' },
  shout: ['해가 기운다', '쏴서 떨궈라', '아홉 해가 떨어진다', '하늘엔 해 하나면 족하다'],
  open: { form: 'stay', cut: 'row', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 5, gap: 0.2 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'arc' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'rain', parts: 'ember', sky: '#ffb36b', motif: ['mon', 'arc', 'cle'] } },
  ride: [{ txt: '떨어진 해가 땅을 태운다 (불길)', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] },
         { txt: '승려가 불붙은 적을 받아친다 (화상 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'burn', vx: 1.4 }] },
         { txt: '남은 해 하나가 셋을 비춘다 (공격 +25%)', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'cle', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '궁병의 화살이 불을 붙이고, 승려는 탄 적을 더 세게 친다.' }
});


A('arc+fly+inf', {
  name: '별방패', names: ['별방패 던지기', '세 번 튕기는 별방패', '하늘길 별방패 곡예', '별방패의 귀환'],
  fl: '던지고, 띄우고, 꺾는다. 방패는 꼭 주인에게 돌아온다.',
  order: ['inf', 'fly', 'arc'], ph: { inf: 'ram', fly: 'gale', arc: 'three' },
  say: { inf: '앞은 내가 선다. 받아라', fly: '높이 띄운다', arc: '꺾어 준다. 실망시키지 마라' },
  shout: ['던져라', '튕겨라', '하늘에서 꺾어라', '방패는 돌아온다'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.18 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'inf' }, { t: 'buff', s: 'shd', m: [0.9, 1.1, 1.3, 1.5], stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }],
    fx: { shape: 'orbit', parts: 'feather', motif: ['inf', 'fly', 'arc'] } },
  ride: [{ txt: '튕길 때마다 맞은 적이 비틀거린다 (게이지 −25)', eff: [{ t: 'gauge', v: -25, by: 'inf' }] },
         { txt: '날개 바람이 맞은 적을 한 칸 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'fly' }] },
         { txt: '돌아온 방패가 셋의 방어 +30%', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'inf', k: 'shd', v: [5, 7, 9, 11] }, { to: 'arc', k: 'near', v: [4, 6, 8, 10] }], fl: '보병은 싸움이 붙으면 보호막을 두르고, 궁병은 동료 곁에서 덜 아프다.' }
});


A('arc+fly+sha', {
  name: '까마귀', names: ['검은 깃', '까마귀 떼', '낮을 가린 날개', '만 마리 까마귀의 밤'],
  fl: '까마귀는 늘 지친 쪽부터 안다.',
  order: ['fly', 'sha', 'arc'], ph: { fly: 'canopy', sha: 'veil', arc: 'volley' },
  say: { fly: '하늘을 덮을게', sha: '무덤보다 둥지가 낫군', arc: '남은 건 내가 쏜다' },
  shout: ['까악', '까마귀가 돈다', '낮이 저문다', '만 마리가 내려앉는다'],
  open: { form: 'scatter', cut: 'tri', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'arc' }, { t: 'exec', p: [0.12, 0.14, 0.17, 0.2], by: 'sha' }],
    fx: { shape: 'eclipse', parts: 'feather', sky: '#2b1a3a', motif: ['sha', 'fly', 'arc'] } },
  ride: [{ txt: '까마귀가 눈을 노려 게이지를 깎는다 (−35)', eff: [{ t: 'gauge', v: -35, by: 'fly' }] },
         { txt: '중독된 적을 부리로 한 번 더 찍는다 (1.5배)', eff: [{ t: 'dmg', m: 0.5, by: 'fly', vs: 'poison', vx: 1.5 }] },
         { txt: '배부른 까마귀가 셋의 게이지를 물어 온다 (+30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'poison', v: [6, 8, 10, 12] }, { to: 'all', k: 'vs', s: 'poison', v: [2, 3, 4, 5] }], fl: '비병의 평타가 독을 옮기고, 셋은 중독된 적을 더 세게 친다.' }
});


A('arc+mar+mon', {
  name: '등대', names: ['등대 불빛', '등대지기의 저격', '수평선을 쓰는 불빛', '먼바다 끝까지 비춘다'],
  fl: '불을 켜면 수평선까지 다 표적이다.',
  order: ['mon', 'mar', 'arc'], ph: { mon: 'lantern', mar: 'warcry', arc: 'snipe' },
  say: { mon: '불을 밝힙니다', mar: '악! 표적 발견이라는 것이다!', arc: '불빛 끝. 실망시키지 마라' },
  shout: ['악! 불 켜라!', '악! 비춰라! 쏴라!', '악! 수평선까지 쓴다!', '악! 먼바다도 보인다는 것이다!'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.13 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mon', type: 'holy' }, { t: 'status', s: 'mark', dur: 12, p: [20, 22, 25, 30], by: 'arc' }],
    fx: { shape: 'pillar', parts: 'spark', sky: '#fff0a0', motif: ['mon', 'mar', 'arc'] } },
  ride: [{ txt: '악! 불빛에 눈이 부셔 게이지 −30이라는 것이다!', eff: [{ t: 'gauge', v: -30, by: 'mon' }] },
         { txt: '악! 해병이 불빛 따라 표적을 끌고 온다! (한 칸)', eff: [{ t: 'pull', n: 1, by: 'mar' }] },
         { txt: '등대가 셋을 비춘다 (상태 이상 털기, 방어 +25%)', eff: [{ t: 'cleanse', to: 'ally', r: 6, by: 'mon' }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'rng', v: [0, 0, 1, 1] }, { to: 'all', k: 'vs', s: 'mark', v: [3, 4, 6, 8] }], fl: '악! 셋은 표식 있는 적을 더 친다! 궁병은 3단계부터 멀리 본다!' }
});


A('arc+mon+sha', {
  name: '도깨비불', names: ['도깨비불', '홀리는 넋불', '도깨비 불놀이', '백귀 야행 불꽃놀이'],
  fl: '등불에 넋을 담으면 도깨비불이 된다. 쏘면 터진다.',
  order: ['mon', 'sha', 'arc'], ph: { mon: 'lamp', sha: 'veil', arc: 'three' },
  say: { mon: '등불에 넋을 담습니다', sha: '무덤보다 불놀이가 낫군', arc: '쏘면 터진다' },
  shout: ['불이 붙었다', '홀려라', '도깨비가 논다', '백귀가 행차한다'],
  open: { form: 'scatter', cut: 'burst', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.3 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'mon', type: 'holy' }, { t: 'detonate', m: [0.35, 0.4, 0.45, 0.5], by: 'arc' }],
    fx: { shape: 'spiral', parts: 'ember', sky: '#3a1a4a', motif: ['mon', 'sha', 'arc'] } },
  ride: [{ txt: '흩어진 불씨가 다시 붙는다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '넋이 빠진 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10, by: 'sha' }] },
         { txt: '마지막 불꽃이 둘레로 옮겨 붙는다 (연쇄 4)', eff: [{ t: 'chain', n: 4, r: 3, m: 0.5, by: 'mon', type: 'holy' }] }],
  pas: { mods: [{ to: 'sha', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'arc', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '사교의 평타가 도깨비불을 붙이고, 궁병은 탄 적을 노린다.' }
});


A('arc+pike+sha', {
  name: '허수아비', names: ['말뚝 박기', '허수아비 보초', '허수아비 들판', '천 허수아비가 일어선다'],
  fl: '밤의 들판에는 허수아비가 너무 많다.',
  order: ['pike', 'sha', 'arc'], ph: { pike: 'bar', sha: 'veil', arc: 'snipe' },
  say: { pike: '말뚝 박았다. 교대 없다', sha: '무덤보다 들판이 낫군', arc: '허수아비 뒤에서 쏜다' },
  shout: ['말뚝을 박아라', '보초 서라', '들판이 일어선다', '밤새 허수아비가 선다'],
  open: { form: 'line', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'pike' }, { t: 'summon', type: 'm_pike', n: [1, 1, 2, 2], dur: 14, k: [0.35, 0.4, 0.4, 0.45], by: 'sha' }],
    fx: { shape: 'crack', parts: 'leaf', motif: ['pike', 'sha', 'arc'] } },
  ride: [{ txt: '말뚝 둘레의 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '허수아비 뒤의 궁병이 둔화된 적을 쏜다 (1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'slow', vx: 1.5 }] },
         { txt: '허수아비가 시선을 끈다 (적이 창병을 노린다)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'dr', v: [3, 4, 5, 6] }, { to: 'kin', k: 'kin', v: [4, 5, 7, 9] }], fl: '창병은 말뚝처럼 단단하고, 부른 것들은 더 세게 찌른다.' }
});


A('cav+cle+fly', {
  name: '띄워치기', names: ['띄우고 한 대', '공중 이어 때리기', '내려오지 않는 연타', '착지 없는 백 연타'],
  fl: '땅에 닿기 전까지는 아직 끝난 게 아니다.',
  order: ['fly', 'cle', 'cav'], ph: { fly: 'gale', cle: 'flurry', cav: 'trample' },
  say: { fly: '띄운다. 높은 데가 좋아', cle: '공중에서 백 대요', cav: '착지는 내가 받는다' },
  shout: ['띄워라', '이어라', '내려오지 마라', '땅은 아직 멀다'],
  open: { form: 'wedge', cut: 'burst', snd: 'phase' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 6, gap: 0.16 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.35, 1.6], by: 'cle' }, { t: 'knock', n: 1, by: 'fly' }],
    fx: { shape: 'pillar', parts: 'feather', motif: ['fly', 'cle', 'cav'] } },
  ride: [{ txt: '띄운 적은 게이지를 잃는다 (−30)', eff: [{ t: 'gauge', v: -30, by: 'fly' }] },
         { txt: '기병이 내리찍는다 (둔화된 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.5, by: 'cav', vs: 'slow', vx: 1.5 }] },
         { txt: '승려의 게이지 +60, 바로 다음 연타로', eff: [{ t: 'gauge', v: 60, to: 'self', by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'crit', v: [3, 5, 7, 9] }, { to: 'fly', k: 'spd', v: [2, 3, 4, 5] }], fl: '승려는 치명타가 잦고, 비병은 조금 빨리 뜬다.' }
});


A('cav+cle+mag', {
  name: '연금술', names: ['납을 금으로', '금박 손바닥', '변성진 대연성', '현자의 돌'],
  fl: '책에 나온 대로 그리고, 두드리고, 장부에 적는다.',
  order: ['mag', 'cle', 'cav'], ph: { mag: 'frost', cle: 'palm', cav: 'debt' },
  say: { mag: '연금술은 책 3장이에요', cle: '일단 한 대 두드리고요', cav: '금은 내 장부로' },
  shout: ['반짝인다', '두드리면 금이다', '진이 닫힌다', '모든 것은 금이 된다'],
  open: { form: 'stack', cut: 'tri', snd: 'ult' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 1, gap: 0.45 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], by: 'cle' }],
    fx: { shape: 'forge', parts: 'gold', sky: '#ffe27a', motif: ['mag', 'cle', 'cav'] } },
  ride: [{ txt: '금이 된 몸은 무겁다 (둔화, 방어 −20%)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'buff', s: 'def', p: -20, dur: 10, by: 'mag' }] },
         { txt: '기병이 금을 거둔다 (적의 게이지를 셋이 나눈다)', eff: [{ t: 'steal', v: 20, by: 'cav' }] },
         { txt: '현자의 돌이 셋을 고치고 상태 이상을 걷는다', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 6, by: 'cle' }, { t: 'cleanse', to: 'ally', r: 6, by: 'cle' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mag', k: 'exec', v: [4, 6, 8, 10] }], fl: '기병이 쓰러뜨리면 게이지가 차고, 법사는 지친 적을 금으로 만든다.' }
});


A('cav+cle+pike', {
  name: '통행세', names: ['통행세', '다리 건너는 값', '쌍둥이 성 관문', '세상 모든 길의 통행세'],
  fl: '창병이 버티는 다리를 건너려면 기병에게 통행료를 내야 한다.',
  order: ['pike', 'cle', 'cav'], ph: { pike: 'bar', cle: 'flurry', cav: 'debt' },
  say: { pike: '다리는 내가 맡는다', cle: '안 내면 한 대요', cav: '장부에 다 적혀 있다' },
  shout: ['통행세 내라', '다리는 닫혔다', '쌍둥이 성 앞이다', '모든 길은 유료다'],
  open: { form: 'line', cut: 'mirror', snd: 'warn' },
  fin: { by: 'cav', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'delay', delay: 1.1 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'pike' }, { t: 'steal', v: [20, 25, 30, 35], by: 'cav' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['pike', 'cav', 'cle'] } },
  ride: [{ txt: '안 낸 놈은 승려가 친다 (체력 절반 아래 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'low', vx: 1.5 }] },
         { txt: '빗장이 내려온다 (둔화, 공격 −20%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'pike' }, { t: 'buff', s: 'atk', p: -20, dur: 10, by: 'pike' }] },
         { txt: '이자까지 받는다 (한 번 더 빼앗고 셋의 공격 +25%)', eff: [{ t: 'steal', v: 15, by: 'cav' }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'cav' }] }],
  pas: { mods: [{ to: 'cav', k: 'drain', v: [2, 3, 4, 5] }, { to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }], fl: '기병은 준 피해만큼 걷어 가고, 창병을 친 적은 값을 치른다.' }
});


A('cav+fly+sha', {
  name: '천마총', names: ['무덤 속 그림', '천마도 깨우기', '천마총의 밤', '천마, 구름을 박차다'],
  fl: '무덤 벽의 말이 일어선다. 갚을 빚이 남았다.',
  order: ['sha', 'fly', 'cav'], ph: { sha: 'supper', fly: 'canopy', cav: 'rush' },
  say: { sha: '무덤보다 하늘이 낫군', fly: '내가 더 높이 탄다', cav: '천마도 외상은 갚는다' },
  shout: ['깨어나라', '천마가 운다', '무덤을 박차라', '천 년을 건너뛴다'],
  open: { form: 'scatter', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.17 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'cav' }, { t: 'buff', s: 'quick', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 6, by: 'fly' }],
    fx: { shape: 'chase', parts: 'dust', motif: ['cav', 'fly', 'sha'] } },
  ride: [{ txt: '무덤 바람이 적의 방어를 깎는다 (−20%)', eff: [{ t: 'buff', s: 'def', p: -20, dur: 10, by: 'sha' }] },
         { txt: '천마의 날개가 셋을 감싼다 (보호막)', eff: [{ t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'fly' }] },
         { txt: '구름을 박찬 바람이 셋을 민다 (게이지 +30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 7, 9, 12], dur: 10 }, { to: 'sha', k: 'heal', v: [4, 6, 8, 10] }], fl: '비병은 싸움 첫머리가 매섭고, 사교는 더 잘 낫는다.' }
});


A('cav+inf+mar', {
  name: '방파제', names: ['방파제', '파도 타는 말', '해마 탄 돌격대', '바다도 넘지 못한 둑'],
  fl: '악! 파도는 둑에서 부서지고 말은 그 파도를 탄다!',
  order: ['inf', 'mar', 'cav'], ph: { inf: 'wall', mar: 'landing', cav: 'rush' },
  say: { inf: '앞은 내가 선다. 둑이다', mar: '악! 파도 간다는 것이다!', cav: '바다에도 빚이 있다' },
  shout: ['악! 둑을 쌓아라!', '악! 파도를 타라!', '악! 해마 돌격이다!', '악! 바다도 못 넘는다는 것이다!'],
  open: { form: 'wedge', cut: 'row', snd: 'buff' },
  fin: { by: 'inf', at: 'self', area: 'ring', r: [2, 2, 2, 2], time: { k: 'field', dur: 4, gap: 1 }, mech: 'shieldwall',
    eff: [{ t: 'buff', s: 'shd', m: [1.0, 1.2, 1.4, 1.6], stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }, { t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'cav' }, { t: 'status', s: 'wet', dur: 10 }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'mar' }],
    fx: { shape: 'wave', parts: 'foam', motif: ['inf', 'mar', 'cav'] } },
  ride: [{ txt: '악! 파도가 칠 때마다 적이 밀려난다!', pulse: [{ t: 'knock', n: 1, by: 'inf' }] },
         { txt: '젖은 적을 말발굽이 짓밟는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 둑 뒤의 셋은 방어 +30%라는 것이다!', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mar', k: 'shd', v: [5, 7, 9, 11] }, { to: 'cav', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병은 보호막을 두르고, 기병은 젖은 적을 더 세게 친다!' }
});


A('cav+mag+mar', {
  name: '빙판', names: ['얼음길', '언 바다 건너기', '빙판 기마전', '대양을 얼려 건넌다'],
  fl: '악! 책대로 얼리면 바다도 길이 된다는 것이다!',
  order: ['mag', 'mar', 'cav'], ph: { mag: 'frost', mar: 'landing', cav: 'trample' },
  say: { mag: '얼려 둘게요. 책에 나와요', mar: '악! 얼음 위로 상륙한다!', cav: '미끄러져도 빚은 갚는다' },
  shout: ['악! 얼려라!', '악! 얼음 위로 달려라!', '악! 빙판 돌격이다!', '악! 대양도 얼린다는 것이다!'],
  open: { form: 'stay', cut: 'stack', snd: 'swoosh' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }, { t: 'status', s: 'slow', dur: 6 }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'mar' }, { t: 'status', s: 'slow', dur: 3 }],
    fx: { shape: 'tide', parts: 'snow', sky: '#bfe0ff', motif: ['mag', 'mar', 'cav'] } },
  ride: [{ txt: '악! 얼음판에 넘어진 적은 박자마다 게이지 −10!', pulse: [{ t: 'gauge', v: -10 }] },
         { txt: '기병이 빙판을 달려 젖은 적을 친다 (1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'wet', vx: 1.4 }] },
         { txt: '얼음판이 오래 남는다 (서리 땅: 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 6, p: 2, s: 'slow', every: 2, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [8, 10, 12, 15] }, { to: 'mar', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '악! 법사의 평타가 얼리고, 해병은 언 적을 더 세게 친다!' }
});


A('cav+mar+mon', {
  name: '열혈', names: ['뜨거운 함성', '불붙은 기합', '열혈 삼인방', '심장까지 타오른다'],
  fl: '악! 기합에 불을 붙이면 함성이 된다는 것이다!',
  order: ['mar', 'mon', 'cav'], ph: { mar: 'warcry', mon: 'lamp', cav: 'trample' },
  say: { mar: '악! 기합 들어간다!', mon: '마음을 불태우십시오', cav: '뜨거운 빚은 바로 갚는다' },
  shout: ['악! 뜨겁다!', '악! 불붙었다는 것이다!', '악! 열혈이다! 기합!', '악! 심장이 탄다는 것이다!'],
  open: { form: 'wedge', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.18 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'nova', parts: 'ember', sky: '#d9442b', motif: ['mar', 'mon', 'cav'] } },
  ride: [{ txt: '악! 함성에 적이 얼어붙는다! 게이지 −30!', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '악! 불붙은 적은 해병만 노린다는 것이다!', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'mar' }] },
         { txt: '악! 기병이 불길을 몰고 달린다! 탄 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'open', v: [6, 8, 10, 12], dur: 10 }, { to: 'mon', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '악! 해병은 첫 기합이 뜨겁고, 신관은 탄 적을 더 태운다!' }
});


A('cle+fly+mon', {
  name: '풍등', names: ['풍등 하나', '소원 풍등', '풍등 축제', '천 개의 소원이 뜬다'],
  fl: '근심은 등에 실어 높이 띄운다.',
  order: ['fly', 'mon', 'cle'], ph: { fly: 'canopy', mon: 'lantern', cle: 'stance' },
  say: { fly: '높이 띄울게', mon: '소원을 태우십시오', cle: '일단 한 대 맞고, 빌고요' },
  shout: ['띄워라', '소원을 빌어라', '하늘이 등으로 덮인다', '천 개의 소원이 뜬다'],
  open: { form: 'stack', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 5, gap: 1 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy' }, { t: 'cleanse', to: 'ally', r: 5, by: 'mon' }, { t: 'heal', m: [0.5, 0.6, 0.7, 0.8], to: 'ally', r: 5, by: 'cle' }],
    pulse: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }, { t: 'dmg', m: [0.15, 0.18, 0.22, 0.25], by: 'mon', type: 'holy' }],
    fx: { shape: 'bloom', parts: 'petal', sky: '#ffd75e', motif: ['mon', 'fly', 'cle'] } },
  ride: [{ txt: '풍등 아래 셋이 박자마다 조금씩 낫는다', pulse: [{ t: 'heal', m: 0.15, to: 'ally', r: 5, by: 'cle' }] },
         { txt: '소원이 이루어진다. 셋의 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '가장 다친 우리 편에게 큰 보호막', eff: [{ t: 'ward', r: 6, m: 2.0, by: 'mon' }] }],
  pas: { mods: [{ to: 'fly', k: 'purge', v: [12, 10, 8, 6] }, { to: 'cle', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '비병은 때마다 근심을 하나 털고, 승려는 조금씩 낫는다.' }
});


A('cle+inf+mag', {
  name: '정숙', names: ['쉿!', '도서관에서는 정숙', '움직이는 서가', '숨소리도 멎은 열람실'],
  fl: '법사의 열람실에서는 아무도 떠들지 않는다.',
  order: ['inf', 'cle', 'mag'], ph: { inf: 'wall', cle: 'stance', mag: 'bolt' },
  say: { inf: '열람실 앞은 내가 선다', cle: '조용히 한 대 맞고요', mag: '쉿. 책에 나와요' },
  shout: ['쉿', '정숙', '책장 넘기지 마라', '시간도 숨을 죽인다'],
  open: { form: 'stay', cut: 'mirror', snd: 'phase' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'mag', type: 'magic' }, { t: 'gauge', v: [-30, -40, -50, -60] }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }],
    fx: { shape: 'wall', parts: 'rune', motif: ['mag', 'inf', 'cle'] } },
  ride: [{ txt: '떠드는 놈은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '조용히 맞은 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'cle' }] },
         { txt: '열람실의 셋만 시간이 흐른다 (신속 +25%)', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 5, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'near', v: [5, 7, 9, 11] }, { to: 'cle', k: 'thorns', v: [6, 8, 10, 12] }], fl: '법사는 동료 곁에서 덜 아프고, 승려를 친 적은 조용히 되맞는다.' }
});


A('cle+inf+mon', {
  name: '산문', names: ['산문 지기', '금강역사', '천왕문 수문장', '사천왕이 눈을 부릅뜬다'],
  fl: '문 양쪽에 하나씩, 가운데에 등불 하나.',
  order: ['mon', 'cle', 'inf'], ph: { mon: 'dawn', cle: 'palm', inf: 'whirl' },
  say: { mon: '문에 등불을 겁니다', cle: '일단 한 대 맞고요', inf: '문 앞은 내가 선다' },
  shout: ['물렀거라', '눈을 부릅떠라', '천왕문이 열린다', '사천왕이 내려다본다'],
  open: { form: 'surround', cut: 'burst', snd: 'ult' },
  fin: { by: 'inf', at: 'self', area: 'ring', r: [2, 2, 2, 2], time: { k: 'one' }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cle' }, { t: 'taunt', to: 'foe', r: [3, 3, 4, 4], dur: [5, 6, 7, 8], by: 'inf' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['inf', 'cle', 'mon'] } },
  ride: [{ txt: '부릅뜬 눈에 적이 움츠린다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 10, by: 'cle' }] },
         { txt: '문지기를 때린 적은 되맞는다 (되치기 80%)', eff: [{ t: 'buff', s: 'ctr', p: 80, dur: 12, to: 'ally', r: 2, by: 'cle' }] },
         { txt: '등불이 문 둘레를 맑힌다 (회복, 상태 이상 털기)', eff: [{ t: 'aura', r: 4, m: 1.2, by: 'mon' }, { t: 'cleanse', to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'inf', k: 'guard', v: [1, 1, 1, 1] }, { to: 'cle', k: 'dr', v: [2, 3, 4, 5] }], fl: '보병은 싸움마다 한 번 버티고, 승려는 덜 아프다.' }
});


A('cle+mag+pike', {
  name: '철창', names: ['쇠창살', '얼음 철창', '종신형 빙옥', '만년 얼음 감옥'],
  fl: '빗장은 창병이, 얼음은 법사가, 매는 승려가 든다.',
  order: ['pike', 'mag', 'cle'], ph: { pike: 'gate', mag: 'frost', cle: 'flurry' },
  say: { pike: '교대 없다. 종신형이다', mag: '얼려 두면 안 깨요', cle: '갇힌 김에 한 대요' },
  shout: ['가둬라', '철창을 내려라', '나갈 날은 없다', '만 년 동안 갇혀라'],
  open: { form: 'surround', cut: 'burst', snd: 'warn' },
  fin: { by: 'mag', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic', vs: 'slow', vx: 1.2 }, { t: 'status', s: 'slow', dur: [10, 12, 14, 16] }, { t: 'gauge', v: [-30, -35, -40, -50] }],
    fx: { shape: 'cross', parts: 'snow', motif: ['pike', 'mag', 'cle'] } },
  ride: [{ txt: '갇힌 적은 승려에게 맞는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'slow', vx: 1.4 }] },
         { txt: '탈옥은 없다. 갇힌 적을 가운데로 끌어당긴다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '만 년 감옥: 갇힌 적의 방어 −30%', eff: [{ t: 'buff', s: 'def', p: -30, dur: 14, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'cle', k: 'exec', v: [4, 6, 8, 10] }], fl: '창병은 갇힌(둔화) 적을 더 세게 찌르고, 승려는 지친 놈을 마저 친다.' }
});


A('cle+mar+sha', {
  name: '해병혼', names: ['넋 점호', '소용돌이 기상', '유령 해병대', '영원한 해병혼'],
  fl: '악! 한번 해병은 영원한 해병이라는 것이다!',
  order: ['sha', 'cle', 'mar'], ph: { sha: 'veil', cle: 'stance', mar: 'warcry' },
  say: { sha: '무덤보다 바다가 낫군', cle: '일단 한 대 맞고요', mar: '악! 전원 기상이라는 것이다!' },
  shout: ['악! 점호!', '악! 기상! 기상!', '악! 전우는 돌아온다!', '악! 해병은 죽어서도 해병!'],
  open: { form: 'stack', cut: 'burst', snd: 'buff' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.45, 1.7], by: 'mar' }, { t: 'clone', n: 1, dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55] }],
    fx: { shape: 'spiral', parts: 'foam', motif: ['mar', 'sha', 'cle'] } },
  ride: [{ txt: '악! 넋이 깃든 셋의 공격 +20%!', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 4, by: 'mar' }] },
         { txt: '소용돌이가 적을 한 칸 끌어당긴다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '악! 반쯤 쓰러진 우리 편도 다시 선다!', eff: [{ t: 'revive', p: 0.35, m: 1.5, by: 'cle' }] }],
  pas: { mods: [{ to: 'mar', k: 'guard', v: [1, 1, 1, 1] }, { to: 'sha', k: 'drain', v: [2, 3, 4, 5] }], fl: '악! 해병은 싸움마다 한 번 안 쓰러진다! 사교는 조금 낫는다!' }
});


A('fly+inf+sha', {
  name: '꽃상여', names: ['상여 소리', '꽃상여 행렬', '구름 위 꽃상여', '저승길까지 배웅한다'],
  fl: '어허 어허널, 가시는 길은 꽃길이오.',
  order: ['sha', 'inf', 'fly'], ph: { sha: 'supper', inf: 'wall', fly: 'stoop' },
  say: { sha: '무덤보다 꽃길이 낫군', inf: '상여 앞은 내가 선다', fly: '높이 모셔 갈게' },
  shout: ['어허 어허', '어허널 어하', '꽃길로 모셔라', '저승길도 배웅한다'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.22 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.45, 1.7], by: 'sha', type: 'magic' }, { t: 'pullc', n: 2 }],
    fx: { shape: 'bloom', parts: 'petal', motif: ['sha', 'inf', 'fly'] } },
  ride: [{ txt: '끌려온 적은 상여를 따른다 (보병을 노린다)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }] },
         { txt: '상여 소리가 생기를 거둔다 (준 피해로 셋을 고친다)', eff: [{ t: 'dmg', m: 0.35, by: 'sha', type: 'magic', share: 0.8 }] },
         { txt: '구름 위로 모신 적은 못 내려온다 (둔화, 공격 −25%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'fly' }, { t: 'buff', s: 'atk', p: -25, dur: 10, by: 'fly' }] }],
  pas: { mods: [{ to: 'sha', k: 'killg', v: [3, 4, 5, 6] }, { to: 'inf', k: 'heal', v: [4, 6, 8, 10] }], fl: '사교가 배웅하면 게이지가 차고, 보병은 더 잘 낫는다.' }
});


A('fly+mag+pike', {
  name: '벼락창', names: ['벼락 받는 창', '창끝에 번개', '먹구름 부르기', '벼락이 내리는 창숲'],
  fl: '가장 높은 창에 번개가 떨어진다. 그 아래가 적이면 된다.',
  order: ['pike', 'fly', 'mag'], ph: { pike: 'bar', fly: 'gale', mag: 'bolt' },
  say: { pike: '창 세웠다. 교대는 번개가', fly: '구름까지 올라간다', mag: '책에 나와요. 높은 데로' },
  shout: ['창끝을 들어라', '구름을 불러라', '번개가 내린다', '벼락이 창끝을 고른다'],
  open: { form: 'stay', cut: 'diag', snd: 'warn' },
  fin: { by: 'mag', at: 'boss', area: 'dia', r: [1, 1, 2, 2], time: { k: 'echo', delay: 1.2, k2: 0.5 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.8, 2.1], by: 'mag', type: 'magic', vs: 'slow', vx: 1.3 }, { t: 'chain', n: [3, 4, 5, 6], r: 3, m: [0.4, 0.45, 0.5, 0.55], by: 'mag', type: 'magic' }],
    fx: { shape: 'sky', parts: 'spark', sky: '#3a3640', motif: ['mag', 'pike', 'fly'] } },
  ride: [{ txt: '번개 맞은 적은 몸이 굳는다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '창병이 굳은 적을 꿴다 (둔화된 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'pike', vs: 'slow', vx: 1.5 }] },
         { txt: '벼락 자국마다 표식이 남는다 (받는 피해 +30%)', eff: [{ t: 'status', s: 'mark', dur: 12, p: 30, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'boss', v: [4, 6, 8, 10] }, { to: 'pike', k: 'crit', v: [3, 4, 6, 8] }], fl: '비병은 큰 놈에게 더 아프고, 창병은 치명타가 잦다.' }
});


A('fly+mar+mon', {
  name: '구조대', names: ['조명등', '인명 구조', '해상 구조대 출동', '한 명도 두고 안 간다'],
  fl: '악! 해병은 전우를 두고 가지 않는다는 것이다!',
  order: ['fly', 'mon', 'mar'], ph: { fly: 'canopy', mon: 'dawn', mar: 'anchor' },
  say: { fly: '높은 데서 다 보여', mon: '불을 비춥니다. 버티십시오', mar: '악! 구조 들어간다는 것이다!' },
  shout: ['악! 찾았다!', '악! 건져 올려라!', '악! 구조대 출동!', '악! 아무도 안 두고 간다!'],
  open: { form: 'scatter', cut: 'tri', snd: 'ultReady' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.35, 0.4, 0.45, 0.5], m: [1.4, 1.8, 2.2, 2.6], by: 'mon' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mar' }, { t: 'buff', s: 'shd', m: [0.8, 1.0, 1.2, 1.4], dur: 12, to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mon', 'fly', 'mar'] } },
  ride: [{ txt: '악! 건진 동료는 상태 이상이 걷힌다!', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mar' }] },
         { txt: '비병이 셋을 서둘러 물린다 (신속 +25%, 게이지 +30)', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 5, by: 'fly' }, { t: 'gauge', v: 30, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '악! 구조를 막은 놈은 바다에 처박는다! (젖음, 두 칸)', eff: [{ t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'knock', n: 2, by: 'mar' }] }],
  pas: { mods: [{ to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'fly', k: 'heal', v: [4, 6, 8, 10] }], fl: '악! 해병은 조금씩 낫고, 비병은 더 잘 낫는다!' }
});


A('fly+mar+sha', {
  name: '유령선', names: ['유령선 출항', '뼈다귀 선원 포격', '날아다니는 유령선', '저주받은 함대의 귀항'],
  fl: '악! 죽어서도 배는 탄다는 것이다! 이번엔 하늘로!',
  order: ['sha', 'fly', 'mar'], ph: { sha: 'legion', fly: 'gale', mar: 'landing' },
  say: { sha: '무덤보다 갑판이 낫군', fly: '바람은 내가 넣는다', mar: '악! 포문 개방이라는 것이다!' },
  shout: ['악! 출항!', '악! 포격 개시!', '악! 하늘로 간다는 것이다!', '악! 유령 함대 전 포문 개방!'],
  open: { form: 'surround', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.17 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.3, 1.55, 1.85, 2.2], by: 'mar' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'mirror', parts: 'ink', motif: ['sha', 'mar', 'fly'] } },
  ride: [{ txt: '악! 젖은 적에게 사교의 저주! (중독)', eff: [{ t: 'status', s: 'poison', dur: 10, p: 3, by: 'sha' }] },
         { txt: '갑판의 뼈다귀 선원이 뛰어내린다', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 12, k: 0.4, by: 'sha' }] },
         { txt: '악! 마지막 일제 포격! 젖은 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.8, by: 'mar', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'crit', v: [3, 5, 7, 9] }, { to: 'sha', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병의 포격은 치명타가 잦고, 사교는 젖은 적을 더 친다!' }
});


A('fly+mon+pike', {
  name: '봉화', names: ['봉화 둘, 적 출현', '봉화 셋, 경계 접근', '봉화 넷, 경계 침범', '봉화 다섯, 접전'],
  fl: '불이 다섯이면 싸움이 붙었다는 뜻이다.',
  order: ['fly', 'mon', 'pike'], ph: { fly: 'stoop', mon: 'lamp', pike: 'gate' },
  say: { fly: '봉우리는 내가 오른다', mon: '불을 올립니다', pike: '봉수대 교대 왔다' },
  shout: ['봉화를 올려라', '셋을 올려라', '넷이다, 넘어왔다', '다섯이다, 싸워라'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 3, gap: 0.25 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.55, 1.8], by: 'mon', type: 'holy' }, { t: 'chain', n: [1, 2, 3, 4], r: 3, m: [0.3, 0.35, 0.4, 0.45], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }],
    fx: { shape: 'line', parts: 'ember', motif: ['mon', 'pike', 'fly'] } },
  ride: [{ txt: '봉수대를 지키는 창병 (셋의 방어 +20%)', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '불을 본 우리 편이 서두른다 (게이지 +30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '접전이다. 창병이 탄 적을 꿴다 (화상 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'pike', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'gain', v: [6, 9, 12, 15] }, { to: 'pike', k: 'near', v: [4, 6, 8, 10] }], fl: '비병이 봉화를 올리면 게이지가 빨리 차고, 창병은 동료 곁에서 단단하다.' }
});


A('fly+pike+sha', {
  name: '흡혈성', names: ['박쥐 떼', '꼬챙이 숲', '흡혈 공작의 만찬', '천 년 묵은 흡혈성'],
  fl: '박쥐는 높이 날고, 꼬챙이는 깊이 박히고, 잔은 붉다.',
  order: ['fly', 'pike', 'sha'], ph: { fly: 'stoop', pike: 'feast', sha: 'supper' },
  say: { fly: '박쥐보다 높이 난다', pike: '꼬챙이 박는다. 교대 없다', sha: '무덤보다 성이 낫군' },
  shout: ['박쥐가 깬다', '꼬챙이가 솟는다', '건배하라', '갈증은 끝이 없다'],
  open: { form: 'surround', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'many', n: 4, gap: 0.22 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'pike', drain: 0.3 }, { t: 'dmg', m: [0.4, 0.5, 0.6, 0.7], by: 'sha', type: 'magic', share: 0.8 }],
    fx: { shape: 'crack', parts: 'ash', sky: '#3a0a1a', motif: ['pike', 'fly', 'sha'] } },
  ride: [{ txt: '박쥐가 피 냄새를 맡는다 (체력 절반 아래 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'fly', vs: 'low', vx: 1.4 }] },
         { txt: '꼬챙이 둘레가 피 웅덩이가 된다 (중독 땅)', eff: [{ t: 'hazard', k: 'poison', dur: 5, p: 3, every: 2, by: 'sha' }] },
         { txt: '천 년 묵은 갈증: 지친 적은 그 자리에서 쓰러진다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'pike', k: 'drain', v: [2, 3, 4, 5] }, { to: 'fly', k: 'vs', s: 'low', v: [4, 6, 8, 10] }], fl: '창병은 찌른 만큼 피를 마시고, 비병은 다친 적을 노린다.' }
});


A('inf+mag+mar', {
  name: '해일', names: ['물마루 타기', '해일 서핑', '쓰나미 올라타기', '바다를 몰고 온 사나이'],
  fl: '악! 보병이 방패를 타고 파도에 섰다는 것이다!',
  order: ['mar', 'mag', 'inf'], ph: { mar: 'landing', mag: 'bolt', inf: 'ram' },
  say: { mar: '악! 해일 온다는 것이다!', mag: '젖었으면 찌릿해요', inf: '앞은 내가 탄다' },
  shout: ['악! 파도다!', '악! 올라타라!', '악! 쓰나미라는 것이다!', '악! 바다째 몰고 온다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.13 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'inf' }, { t: 'knock', n: [1, 1, 2, 2], by: 'inf' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'inf', 'mag'] } },
  ride: [{ txt: '젖은 적에게 번개가 튄다 (연쇄)', eff: [{ t: 'chain', n: 2, r: 2, m: 0.3, by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }] },
         { txt: '악! 물에 빠진 적은 게이지를 잃는다! (−40)', eff: [{ t: 'gauge', v: -40, by: 'mar' }] },
         { txt: '물마루 끝에서 방패가 셋을 감싼다 (보호막)', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }, { to: 'inf', k: 'dmg', v: [3, 4, 6, 8] }], fl: '악! 법사는 젖은 적을 더 지지고, 보병은 더 세다는 것이다!' }
});


A('inf+mag+pike', {
  name: '마방진', names: ['네모 방진', '숫자 적힌 방진', '마방진', '합이 열다섯인 마방진'],
  fl: '가로도 세로도 대각선도, 합은 늘 열다섯이에요.',
  order: ['inf', 'pike', 'mag'], ph: { inf: 'ram', pike: 'bar', mag: 'meteor' },
  say: { inf: '앞은 내가 선다. 한 칸', pike: '내 칸은 내가 지킨다', mag: '가로세로 열다섯이에요' },
  shout: ['줄 맞춰라', '칸마다 숫자를', '합을 맞춰라', '열다섯, 셈 끝'],
  open: { form: 'surround', cut: 'stack', snd: 'star' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'pike' }, { t: 'detonate', m: [0.35, 0.4, 0.45, 0.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 10, p: 20, by: 'pike' }],
    fx: { shape: 'wall', parts: 'rune', motif: ['inf', 'pike', 'mag'] } },
  ride: [{ txt: '마방진 안의 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 5, by: 'inf' }] },
         { txt: '셈이 맞으면 셋의 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'mag' }] },
         { txt: '합이 맞았다. 셋의 공격과 방어 +20%', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'inf' }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 6, by: 'inf' }] }],
  pas: { mods: [{ to: 'inf', k: 'near', v: [4, 6, 8, 10] }, { to: 'mag', k: 'gain', v: [5, 8, 11, 14] }], fl: '보병은 방진 안에서 단단하고, 법사가 셈하면 게이지가 빨리 찬다.' }
});


A('inf+mag+sha', {
  name: '마술쇼', names: ['상자 마술', '사라지는 조수', '관 톱질 마술', '반짝이는 대마술쇼'],
  fl: '조수는 사라지고, 상자에는 손님이 들어 있다.',
  order: ['sha', 'inf', 'mag'], ph: { sha: 'veil', inf: 'wall', mag: 'bolt' },
  say: { sha: '무덤보다 무대가 낫군', inf: '조수 자리는 내가 선다', mag: '짜잔. 책에 나와요' },
  shout: ['짜잔', '박수', '톱질 들어갑니다', '다음 손님은 관으로'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'inf', at: 'foe', area: 'multi', n: [2, 2, 3, 3], time: { k: 'echo', delay: 1.3, k2: 0.5 }, mech: 'swap',
    eff: [{ t: 'swap', by: 'inf' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic' }],
    fx: { shape: 'gate', parts: 'petal', motif: ['sha', 'inf', 'mag'] } },
  ride: [{ txt: '상자에서 나온 손님은 어지럽다 (게이지 −40)', eff: [{ t: 'gauge', v: -40, by: 'mag' }] },
         { txt: '관에 든 손님에게 저주 (방어 −25%, 중독)', eff: [{ t: 'buff', s: 'def', p: -25, dur: 12, by: 'sha' }, { t: 'status', s: 'poison', dur: 10, p: 3, by: 'sha' }] },
         { txt: '박수 한 번 더! 셋의 분신이 무대에 오른다', eff: [{ t: 'clone', n: 1, dur: 10, k: 0.4 }] }],
  pas: { mods: [{ to: 'sha', k: 'crit', v: [3, 5, 7, 9] }, { to: 'inf', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '사교의 마술은 치명타가 잦고, 조수(보병)는 조금씩 낫는다.' }
});


A('inf+mar+pike', {
  name: '접현', names: ['갈고리 걸기', '접현 뛰어들기', '선상 백병전', '적선을 통째로 끌어온다'],
  fl: '악! 배와 배가 붙으면 그때부터 해병 차례라는 것이다!',
  order: ['pike', 'mar', 'inf'], ph: { pike: 'bar', mar: 'anchor', inf: 'ram' },
  say: { pike: '갈고리 건다. 교대 없다', mar: '악! 건너간다는 것이다!', inf: '앞은 내가 선다. 갑판도' },
  shout: ['악! 걸어라!', '악! 붙여라! 넘어가라!', '악! 갑판은 우리 거다!', '악! 배째로 끌어온다는 것이다!'],
  open: { form: 'wedge', cut: 'tri', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'mar' }, { t: 'pull', n: [1, 1, 2, 2], by: 'pike' }],
    fx: { shape: 'rain', parts: 'dust', motif: ['pike', 'mar', 'inf'] } },
  ride: [{ txt: '끌려온 적은 발이 꼬인다 (둔화, 게이지 −25)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -25, by: 'pike' }] },
         { txt: '보병이 갑판 끝까지 밀어붙인다 (두 칸, 젖음)', eff: [{ t: 'knock', n: 2, by: 'inf' }, { t: 'status', s: 'wet', dur: 10, by: 'inf' }] },
         { txt: '악! 갑판을 차지했다! 셋의 방어 +30%!', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mar', k: 'dmg', v: [3, 4, 6, 8] }, { to: 'pike', k: 'open', v: [5, 7, 9, 12], dur: 10 }], fl: '악! 해병은 더 세고, 창병은 첫머리가 매섭다는 것이다!' }
});


A('mag+mon+sha', {
  name: '하루', names: ['해 질 무렵', '낮과 밤', '하루를 감는 시계', '해와 달을 멈춘 손'],
  fl: '해돋이, 그믐, 그리고 책에 나온 시간 되감기.',
  order: ['mon', 'sha', 'mag'], ph: { mon: 'dawn', sha: 'supper', mag: 'frost' },
  say: { mon: '해가 뜹니다', sha: '그리고 해가 진다', mag: '시간을 감아요. 책에 나와요' },
  shout: ['저녁이 온다', '밤이 온다', '하루를 감아라', '해도 달도 멈춰라'],
  open: { form: 'stack', cut: 'tri', snd: 'phase' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic' }, { t: 'gauge', v: [-30, -35, -40, -50] }, { t: 'status', s: 'slow', dur: 6 }],
    pulse: [{ t: 'gauge', v: -10 }, { t: 'dmg', m: [0.15, 0.18, 0.22, 0.26], by: 'sha', type: 'magic' }],
    fx: { shape: 'orbit', parts: 'rune', sky: '#2a2050', motif: ['mon', 'sha', 'mag'] } },
  ride: [{ txt: '밤이 깊어 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '새벽이 와서 셋이 박자마다 낫는다', pulse: [{ t: 'heal', m: 0.2, to: 'ally', r: 5, by: 'mon' }] },
         { txt: '시간이 되감긴다. 셋의 게이지 +50', eff: [{ t: 'gauge', v: 50, to: 'ally', r: 6, by: 'mag' }] }],
  pas: { mods: [{ to: 'mon', k: 'spd', v: [2, 3, 4, 5] }, { to: 'sha', k: 'purge', v: [12, 10, 8, 6] }], fl: '신관은 하루가 빠르고, 사교는 때마다 상태 이상을 털어 낸다.' }
});


A('mar+mon+pike', {
  name: '거북선', names: ['노 저어라', '용머리 불길', '철갑 거북선', '울돌목의 거북선'],
  fl: '지붕엔 쇠못, 머리엔 불, 노는 기합으로 젓는다.',
  order: ['mar', 'pike', 'mon'], ph: { mar: 'warcry', pike: 'gate', mon: 'lamp' },
  say: { mar: '악! 노 저으라는 것이다!', pike: '지붕 못은 내가 박았다', mon: '용머리에 불을 붙입니다' },
  shout: ['악! 저어라!', '악! 불을 토해라!', '악! 거북선 나간다!', '악! 울돌목이다! 기합!'],
  open: { form: 'stack', cut: 'row', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.75, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 12, to: 'ally', r: 4, by: 'pike' }],
    fx: { shape: 'tide', parts: 'ember', motif: ['mar', 'pike', 'mon'] } },
  ride: [{ txt: '악! 쇠못 지붕이다! 셋의 방어 +25%!', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '들이받은 적을 한 칸 밀어낸다 (게이지 −30)', eff: [{ t: 'knock', n: 1, by: 'mar' }, { t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '악! 불 토하는 용머리! 탄 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.8, by: 'mon', type: 'holy', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mon', k: 'exec', v: [4, 6, 8, 10] }], fl: '악! 창병은 쇠못 지붕처럼 막을 두르고, 신관은 지친 적을 태운다!' }
});


A('mon+pike+sha', {
  name: '통금', names: ['인정 종소리', '순라군 초롱', '도성 문 닫기', '파루까지 못 나간다'],
  fl: '종이 스물여덟 번 울리면 아무도 다니지 않는다.',
  order: ['mon', 'pike', 'sha'], ph: { mon: 'lantern', pike: 'gate', sha: 'veil' },
  say: { mon: '초롱을 듭니다. 통금입니다', pike: '성문 닫는다. 교대 없다', sha: '무덤보다 밤길이 낫군' },
  shout: ['통금이다', '문을 닫아라', '밤이 내린다', '파루 종은 아직 멀었다'],
  open: { form: 'scatter', cut: 'stack', snd: 'phase' },
  fin: { by: 'pike', at: 'foe', area: 'all', time: { k: 'many', n: 4, gap: 0.25 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.55, 1.8], by: 'pike' }, { t: 'status', s: 'slow', dur: [10, 12, 14, 16], by: 'sha' }, { t: 'gauge', v: [-20, -25, -30, -35] }],
    fx: { shape: 'eclipse', parts: 'ember', sky: '#1a1a3a', motif: ['mon', 'pike', 'sha'] } },
  ride: [{ txt: '초롱에 비친 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mon' }] },
         { txt: '통금을 어긴 적은 창병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'pike' }] },
         { txt: '밤길의 넋이 들러붙는다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 12, p: 3, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'near', v: [4, 6, 8, 10] }, { to: 'mon', k: 'hit', s: 'slow', v: [6, 8, 10, 12] }], fl: '사교는 순라 곁에서 덜 아프고, 신관의 평타는 발을 묶는다.' }
});
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;


A('arc+cav+cle', {
  name: '무과', names: ['무과 초시', '무과 복시', '어전 전시', '무과 장원 급제'],
  fl: '말 위에서 쏘고, 공을 치고, 맨손으로 겨룬다.',
  order: ['arc', 'cav', 'cle'], ph: { arc: 'three', cav: 'rush', cle: 'flurry' },
  say: { arc: '기사 과목. 실망시키지 마라', cav: '격구 공은 내가 친다', cle: '권법은 일단 맞고요' },
  shout: ['시험 시작', '다음 과목, 격구!', '전하께서 보신다', '장원 급제다! 북을 울려라'],
  open: { form: 'line', cut: 'stack', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'many', n: 3, gap: 0.3 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [0.5, 0.6, 0.7, 0.8], by: 'all' }, { t: 'knock', n: 1, by: 'cav' }],
    fx: { shape: 'chase', parts: 'petal', motif: ['cav', 'arc', 'cle'], sky: '#e8bb45' } },
  ride: [{ txt: '기사: 맞은 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '격구: 공이 된 적을 두 칸 더 쳐 낸다', eff: [{ t: 'knockc', n: 2, by: 'cav' }] },
         { txt: '어사화: 우리 편 행동 게이지 +40, 공격 +20%', eff: [{ t: 'gauge', v: 40, to: 'ally', r: 6, by: 'cle' }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'cle' }] }],
  pas: { mods: [{ to: 'cav', k: 'crit', v: [4, 6, 8, 10] }, { to: 'cle', k: 'spd', v: [3, 4, 6, 8] }], fl: '기병의 격구채는 급소를 알고, 승려는 발이 빠르다.' }
});


A('arc+cle+fly', {
  name: '낙권', names: ['허공 정권', '솟구친 정권', '내리꽂는 정권', '지붕 뚫는 낙하 정권'],
  fl: '높이 올라갈수록 주먹은 무거워진다.',
  order: ['arc', 'fly', 'cle'], ph: { arc: 'snipe', fly: 'gale', cle: 'palm' },
  say: { arc: '떨어질 자리, 맞혀 뒀다', fly: '꽉 잡아, 더 높이 간다', cle: '일단 한 대 맞으시고요' },
  shout: ['떨어진다!', '높이, 더 높이', '하늘이 주먹을 쥔다', '지붕째 뚫고 내려간다'],
  open: { form: 'stay', cut: 'burst', snd: 'swoosh' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.8, 2.1, 2.5, 2.9], by: 'cle' }],
    fx: { shape: 'pillar', parts: 'feather', motif: ['cle', 'fly', 'arc'], sky: '#f2d48a' } },
  ride: [{ txt: '떨어진 자리 둘레가 갈라진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'cle' }] },
         { txt: '넋이 나간 적의 게이지 −40', eff: [{ t: 'gauge', v: -40, by: 'cle' }] },
         { txt: '착지한 승려가 부동심 (방어 +30%, 되치기 50%)', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'self', by: 'cle' }, { t: 'buff', s: 'ctr', p: 50, dur: 12, to: 'self', by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'fly', k: 'dr', v: [3, 4, 6, 8] }], fl: '싸움 첫 10초, 승려의 주먹이 가장 무겁다. 비병은 덜 다친다.' }
});


A('arc+cle+pike', {
  name: '몰이꾼', names: ['덤불 두드리기', '몰이꾼 함성', '사방 몰이사냥', '산 하나를 몰아붙인다'],
  fl: '두드리고, 막고, 쏜다. 짐승은 길을 고를 수 없다.',
  order: ['cle', 'pike', 'arc'], ph: { cle: 'flurry', pike: 'gate', arc: 'volley' },
  say: { cle: '덤불은 일단 한 대씩', pike: '길목에 빗장 건다', arc: '나오면 쏜다. 실망시키지 마라' },
  shout: ['몰아라!', '두드려라, 몰아라!', '사방에서 조여라', '산이 통째로 몰린다'],
  open: { form: 'surround', cut: 'burst', snd: 'warn' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'arc' }, { t: 'pullc', n: 1 }, { t: 'status', s: 'mark', dur: 10, p: [15, 20, 20, 25], by: 'arc' }],
    fx: { shape: 'cross', parts: 'leaf', motif: ['cle', 'pike', 'arc'] } },
  ride: [{ txt: '몰린 적은 한 칸 더 한가운데로', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '창병이 길목을 닫는다 (둔화 · 게이지 −30)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -30, by: 'pike' }] },
         { txt: '한가운데의 적에게 파산장 (표식 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.45, by: 'cle', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'arc', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'cle', k: 'killg', v: [3, 4, 5, 6] }], fl: '궁병은 발 묶인 짐승에 강하고, 승려가 잡으면 게이지가 찬다.' }
});


A('arc+fly+mar', {
  name: '탄막', names: ['엄호 사격', '이동 탄막', '해안 제압 탄막', '해 가리는 탄막'],
  fl: '악! 화살이 앞서고 해병이 뒤따른다는 것이다!',
  order: ['fly', 'arc', 'mar'], ph: { fly: 'gale', arc: 'volley', mar: 'landing' },
  say: { fly: '높은 데서 좌표 찍었어', arc: '화살 비다. 실망시키지 마라', mar: '악! 포복 전진이라는 것이다!' },
  shout: ['악! 엄호하라!', '악! 탄막 전진!', '악! 해안을 쓸어라! 기합!', '악! 그늘에서 싸운다는 것이다!'],
  open: { form: 'line', cut: 'diag', snd: 'warn' },
  fin: { by: 'arc', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.2 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'gauge', v: [-25, -30, -35, -40], by: 'arc' }],
    fx: { shape: 'rain', parts: 'dust', motif: ['arc', 'fly', 'mar'] } },
  ride: [{ txt: '악! 엎드린 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'arc' }] },
         { txt: '악! 해병이 탄막 끝을 들이친다 (둔화된 적 1.3배)', eff: [{ t: 'dmg', m: 0.7, by: 'mar', vs: 'slow', vx: 1.3 }] },
         { txt: '화살 그늘: 우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 5, by: 'fly' }] }],
  pas: { mods: [{ to: 'arc', k: 'rng', v: [0, 0, 1, 1] }, { to: 'mar', k: 'spd', v: [3, 4, 6, 8] }], fl: '악! 궁병은 3단계부터 더 멀리 쏘고, 해병은 빠르다는 것이다!' }
});


A('arc+fly+mon', {
  name: '삼족오', names: ['해 속의 새', '세 발 새', '불새 삼족오', '삼족오 강림'],
  fl: '해 속에는 다리가 셋인 새가 산다. 우리도 셋이다.',
  order: ['mon', 'fly', 'arc'], ph: { mon: 'dawn', fly: 'stoop', arc: 'three' },
  say: { mon: '해가 뜹니다. 불태우십시오', fly: '해보다 높이 날아 볼게', arc: '새를 따라 쏜다' },
  shout: ['해에서 새가 난다', '세 발로 내리꽂는다', '불새가 쏟아진다', '해의 새가 내려온다'],
  open: { form: 'scatter', cut: 'tri', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'multi', n: [2, 3, 5, 7], time: { k: 'many', n: 3, gap: 0.22 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.7, 2.0], by: 'arc', type: 'holy', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'sky', parts: 'ember', motif: ['fly', 'mon', 'arc'], sky: '#f09a4a' } },
  ride: [{ txt: '탄 적을 신관이 다시 달군다 (화상 적 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'mon', type: 'holy', vs: 'burn', vx: 1.4 }] },
         { txt: '날개 그늘: 우리 편 방어 +20% (12초)', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '해의 새가 셋을 비춘다 (신속 30%)', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'vs', s: 'burn', v: [5, 7, 9, 11] }, { to: 'fly', k: 'shd', v: [5, 7, 9, 11] }], fl: '궁병은 탄 적을 더 아프게 쏘고, 비병은 해 그늘을 두르고 싸운다.' }
});


A('arc+inf+mag', {
  name: '반사각', names: ['입사각', '반사각', '삼중 반사', '끝없는 반사 회랑'],
  fl: '책에 나와요. 입사각은 반사각과 같다고.',
  order: ['mag', 'arc', 'inf'], ph: { mag: 'bolt', arc: 'snipe', inf: 'wall' },
  say: { mag: '각도 계산 끝났어요', arc: '그 각도, 실망시키지 마라', inf: '앞은 내가 선다. 쏴라' },
  shout: ['튕겨라', '한 번 더 꺾인다', '세 번 꺾여도 맞는다', '이 각도는 책에 없다'],
  open: { form: 'stay', cut: 'mirror', snd: 'phase' },
  fin: { by: 'arc', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'chain', n: 5, gap: 0.16 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.2, 1.4, 1.7, 2.0], by: 'arc' }, { t: 'chain', n: 1, r: 3, m: [0.35, 0.4, 0.45, 0.5], by: 'mag', type: 'magic' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['inf', 'arc', 'mag'], sky: '#cfe3ff' } },
  ride: [{ txt: '꺾일 때마다 맞은 적에게 표식 (+15%)', eff: [{ t: 'status', s: 'mark', dur: 8, p: 15, by: 'mag' }] },
         { txt: '화살을 받아 낸 보병이 되치기 갑옷 (50%)', eff: [{ t: 'buff', s: 'ctr', p: 50, dur: 12, to: 'self', by: 'inf' }] },
         { txt: '꺾일수록 날카롭다: 표식 적에게 1.5배', eff: [{ t: 'dmg', m: 0.5, by: 'arc', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'inf', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'mag', k: 'rng', v: [0, 0, 1, 1] }], fl: '보병을 때린 적은 되맞고, 법사는 3단계부터 한 칸 더 닿는다.' }
});


A('arc+inf+mar', {
  name: '참호', names: ['모래주머니', '갯가 참호', '참호 사수', '만 리 참호선'],
  fl: '악! 땅 파는 데가 곧 집이라는 것이다!',
  order: ['mar', 'inf', 'arc'], ph: { mar: 'landing', inf: 'wall', arc: 'three' },
  say: { mar: '악! 파는 것도 기합이다!', inf: '모래주머니는 내가 쌓는다', arc: '구멍마다 쏜다' },
  shout: ['악! 엎드려 쏴!', '악! 참호 사수! 기합!', '악! 한 발짝도 안 물러난다!', '악! 만 리를 판다는 것이다!'],
  open: { form: 'stack', cut: 'row', snd: 'bossIn' },
  fin: { by: 'inf', at: 'team', area: 'ring', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['mar', 'inf', 'arc'], sky: '#8a5a14' } },
  ride: [{ txt: '악! 철조망: 붙어 때린 적을 40%로 되친다', eff: [{ t: 'buff', s: 'ctr', p: 40, dur: 12, to: 'ally', r: 3, by: 'inf' }] },
         { txt: '악! 참호 밖으로 한 칸 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '악! 만 리 참호: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 5, by: 'mar' }] }],
  pas: { mods: [{ to: 'inf', k: 'near', v: [4, 6, 8, 10] }, { to: 'arc', k: 'dr', v: [3, 4, 6, 8] }], fl: '악! 보병은 붙어 있으면 단단하고, 궁병은 참호 안이라는 것이다!' }
});


A('arc+inf+sha', {
  name: '조포', names: ['조포 한 발', '조포 일제히', '국장의 조포', '스물한 발의 조포'],
  fl: '쏘는 쪽은 슬프고, 맞는 쪽은 더 슬프다.',
  order: ['sha', 'inf', 'arc'], ph: { sha: 'supper', inf: 'wall', arc: 'volley' },
  say: { sha: '무덤보다 여기가 낫군', inf: '모두 고개를 숙여라', arc: '하늘로 쏜다. 실망시키지 마라' },
  shout: ['받들어, 쏴', '조포 일제히, 쏴', '예를 갖춰라', '스물한 발, 끝까지 쏴'],
  open: { form: 'line', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'arc', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'echo', delay: 1.4, k2: 0.6 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'gauge', v: [-30, -35, -40, -45], by: 'sha' }],
    fx: { shape: 'line', parts: 'ash', motif: ['arc', 'sha', 'inf'], sky: '#3a2458' } },
  ride: [{ txt: '예포 소리에 발이 굳는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }] },
         { txt: '보병이 관 곁을 지킨다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '망자 둘이 일어나 예를 갖춘다 (해골 병사)', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 14, k: 0.45, by: 'sha' }] }],
  pas: { mods: [{ to: 'arc', k: 'exec', v: [5, 7, 9, 11] }, { to: 'inf', k: 'guard', v: [1, 1, 1, 1] }], fl: '궁병은 쓰러져 가는 적을 보내 주고, 보병은 싸움마다 한 번 버틴다.' }
});


A('arc+mag+mon', {
  name: '초점', names: ['빛 모으기', '돋보기 초점', '불붙는 초점', '태양 한 점 접기'],
  fl: '책에 나와요. 햇살을 한 점에 모으면 탄다고.',
  order: ['mon', 'mag', 'arc'], ph: { mon: 'lantern', mag: 'frost', arc: 'snipe' },
  say: { mon: '햇살을 한 점에 모으십시오', mag: '얼음 렌즈, 책에 나와요', arc: '초점, 맞췄다' },
  shout: ['초점을 맞춰라', '햇살이 모인다', '한낮이다. 그늘도 없다', '태양을 한 점에 접는다'],
  open: { form: 'stay', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [1, 1, 2, 2], time: { k: 'delay', delay: 1.4 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc', type: 'holy', stat: 'atk' }, { t: 'detonate', m: [0.6, 0.7, 0.8, 0.9], by: 'mag', type: 'magic' }, { t: 'status', s: 'burn', dur: 8, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'pillar', parts: 'gold', motif: ['mon', 'mag', 'arc'], sky: '#fff0a0' } },
  ride: [{ txt: '초점 자리에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, s: 'burn', by: 'mon' }] },
         { txt: '햇살에 눈이 먼 적: 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'arc' }] },
         { txt: '쌓인 불과 표식이 한 번 더 터진다', eff: [{ t: 'detonate', m: 0.6, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'mag', k: 'crit', v: [3, 5, 7, 9] }], fl: '궁병의 화살은 불을 붙이고, 법사의 주문은 급소에 모인다.' }
});


A('arc+mag+sha', {
  name: '마탄', names: ['마탄 한 발', '여섯 마탄', '악마의 거래', '일곱 번째 마탄'],
  fl: '여섯 발은 내 뜻대로, 일곱 번째는 저쪽 뜻대로.',
  order: ['sha', 'mag', 'arc'], ph: { sha: 'veil', mag: 'bolt', arc: 'snipe' },
  say: { sha: '계약서는 무덤까지 간다', mag: '탄에 주문을 새겼어요', arc: '한 발도 실망시키지 마라' },
  shout: ['한 발', '여섯 발, 뜻대로', '일곱째는 묻지 마라', '일곱 번째는 악마의 몫'],
  open: { form: 'scatter', cut: 'mirror', snd: 'warn' },
  fin: { by: 'arc', at: 'boss', area: 'multi', n: [3, 4, 5, 6], time: { k: 'many', n: 7, gap: 0.14 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc', type: 'magic', stat: 'mix' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], m: 0.4, by: 'sha', type: 'magic' }],
    fx: { shape: 'spiral', parts: 'rune', motif: ['arc', 'sha', 'mag'], sky: '#2b1a3a' } },
  ride: [{ txt: '마탄에 맞은 적은 힘이 빠진다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 10, by: 'sha' }] },
         { txt: '탄이 지나간 자리에 저주가 번진다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 8, p: 3, by: 'mag' }] },
         { txt: '악마의 몫: 준 피해로 우리 편을 고친다', eff: [{ t: 'dmg', m: 0.4, by: 'sha', type: 'magic', share: 0.7 }] }],
  pas: { mods: [{ to: 'arc', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'vs', s: 'curse', v: [4, 6, 8, 10] }], fl: '마탄은 급소로 가고, 법사는 약해진 적을 더 아프게 친다.' }
});


A('arc+mar+sha', {
  name: '해무', names: ['바다 안개', '짙은 해무', '해무 속 행군', '해무에 잠긴 수평선'],
  fl: '악! 안개에서 걸어 나오는 건 다 우리 편이라는 것이다!',
  order: ['sha', 'mar', 'arc'], ph: { sha: 'legion', mar: 'anchor', arc: 'volley' },
  say: { sha: '안개 속이 무덤보다 낫군', mar: '악! 시계 제로다! 기합!', arc: '보이지 않아도 맞힌다' },
  shout: ['악! 안개다!', '악! 안개 속 전진!', '악! 물에서 걸어 나온다!', '악! 수평선이 사라졌다!'],
  open: { form: 'surround', cut: 'stack', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'arc' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'summon', type: 'm_skeleton', n: [1, 1, 1, 2], dur: [12, 14, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'ink', motif: ['sha', 'mar', 'arc'], sky: '#9fb8c8' } },
  ride: [{ txt: '악! 인어 수병도 걸어 나온다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 14, k: 0.45, by: 'mar' }] },
         { txt: '안개 속 손이 젖은 적을 끌어내린다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'sha', type: 'magic', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 안개가 걷힌다: 우리 편 행동 게이지 +40', eff: [{ t: 'gauge', v: 40, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 12] }, { to: 'mar', k: 'gain', v: [5, 7, 9, 12] }], fl: '악! 걸어 나온 것들이 세지고, 해병이 있으면 게이지가 빨리 찬다!' }
});


A('cav+cle+mon', {
  name: '왕진', names: ['급한 왕진', '야간 왕진', '말 탄 명의', '전하의 어의 행차'],
  fl: '살려 드리고, 청구서는 적에게 보낸다.',
  order: ['cav', 'cle', 'mon'], ph: { cav: 'rush', cle: 'palm', mon: 'lamp' },
  say: { cav: '비켜라, 의원 행차다', cle: '일단 한 대요. 혈 자리예요', mon: '숨을 불태우십시오' },
  shout: ['의원이다, 비켜라', '밤에도 왕진 간다', '명의가 말을 달린다', '어의 행차요, 길을 열어라'],
  open: { form: 'wedge', cut: 'row', snd: 'buff' },
  fin: { by: 'cav', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav' }, { t: 'revive', p: [0.3, 0.35, 0.4, 0.45], m: [1.4, 1.8, 2.2, 2.6], by: 'mon' }, { t: 'mend', r: 6, m: [0.8, 1.0, 1.2, 1.4], to: 'ally', by: 'cle' }],
    fx: { shape: 'line', parts: 'leaf', motif: ['cav', 'mon', 'cle'], sky: '#fffaf0' } },
  ride: [{ txt: '응급: 우리 편 행동 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'cav' }] },
         { txt: '혈을 짚어 우리 편 상태 이상을 털어 낸다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] },
         { txt: '어의의 처방: 우리 편 회복과 신속 25%', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 6, by: 'mon' }, { t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 6, by: 'cav' }] }],
  pas: { mods: [{ to: 'all', k: 'purge', v: [12, 10, 8, 6] }, { to: 'cav', k: 'heal', v: [5, 7, 9, 12] }], fl: '셋은 때마다 탈 하나를 털어 내고, 기병은 더 잘 낫는다.' }
});


A('cav+cle+sha', {
  name: '묵시록', names: ['첫째 기수', '둘째 기수', '셋째 기수', '창백한 말의 기수'],
  fl: '창백한 말 위에 탄 이의 이름은, 죽음이었다.',
  order: ['cav', 'cle', 'sha'], ph: { cav: 'trample', cle: 'flurry', sha: 'supper' },
  say: { cav: '말은 넷, 장부는 하나', cle: '전쟁은 일단 한 대부터요', sha: '창백한 말, 내 차례군' },
  shout: ['기수가 온다', '둘째가 칼을 든다', '셋째가 저울을 든다', '그 이름은 죽음이다'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'chain', n: 4, gap: 0.28 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [0.45, 0.55, 0.65, 0.75], by: 'all', drain: 0.25 }],
    fx: { shape: 'eclipse', parts: 'dust', motif: ['cav', 'sha', 'cle'], sky: '#2b1a3a' } },
  ride: [{ txt: '전쟁의 기수: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'cle' }] },
         { txt: '기근의 저울: 맞은 적의 게이지 −30', eff: [{ t: 'gauge', v: -30, by: 'cav' }] },
         { txt: '창백한 말의 뒤를 역병이 따른다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 10, p: 4, by: 'sha' }] }],
  pas: { mods: [{ to: 'cav', k: 'drain', v: [2, 3, 4, 5] }, { to: 'sha', k: 'vs', s: 'poison', v: [4, 6, 8, 10] }], fl: '기병은 준 피해만큼 낫고, 사교는 중독된 적을 더 아프게 친다.' }
});


A('cav+fly+mon', {
  name: '해마차', names: ['아침 마차', '해 끄는 날개말', '중천의 해수레', '고삐 놓친 해마차'],
  fl: '해가 한 바퀴 돌면 하루가 간다. 적에게는 긴 하루다.',
  order: ['mon', 'fly', 'cav'], ph: { mon: 'dawn', fly: 'gale', cav: 'rush' },
  say: { mon: '해를 수레에 싣습니다', fly: '하늘 길은 내가 안다', cav: '고삐는 내가 잡는다' },
  shout: ['해가 뜬다', '해를 끌어라', '하늘을 한 바퀴 돈다', '고삐가 풀렸다, 다 탄다'],
  open: { form: 'scatter', cut: 'burst', snd: 'star' },
  fin: { by: 'cav', at: 'team', area: 'ring', r: [2, 3, 3, 4], time: { k: 'echo', delay: 1.5, k2: 0.5 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'quick', p: [15, 20, 25, 30], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'fly' }],
    fx: { shape: 'orbit', parts: 'gold', motif: ['cav', 'mon', 'fly'], sky: '#fff6d0' } },
  ride: [{ txt: '해가 지나간 칸이 그을린다 (불길)', eff: [{ t: 'hazard', k: 'fire', dur: 4, p: 2, every: 2, by: 'mon' }] },
         { txt: '눈부신 적은 발이 느려진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '고삐 놓친 해가 둘레를 태운다 (화상)', eff: [{ t: 'dmg', m: 0.6, by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 10, p: 3, by: 'mon' }] }],
  pas: { mods: [{ to: 'fly', k: 'spd', v: [3, 4, 6, 8] }, { to: 'cav', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }], fl: '비병이 빠르고, 기병의 말굽은 불씨를 옮긴다.' }
});


A('cav+inf+mag', {
  name: '차진', names: ['수레 세우기', '수레 성채', '굴러가는 성채', '만 대의 수레 성'],
  fl: '수레를 세우면 벽이 되고, 굴리면 성이 된다.',
  order: ['cav', 'inf', 'mag'], ph: { cav: 'debt', inf: 'wall', mag: 'meteor' },
  say: { cav: '수레 값은 장부에 달아 둬', inf: '틈은 내가 막는다', mag: '성채 안이면 책을 펴죠' },
  shout: ['수레를 세워라', '바퀴를 묶어라', '성채가 굴러간다', '만 대의 수레가 성이 된다'],
  open: { form: 'surround', cut: 'row', snd: 'buff' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'cav' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 4, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.22, 0.27, 0.32, 0.37], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 2 }],
    fx: { shape: 'wall', parts: 'dust', motif: ['cav', 'inf', 'mag'] } },
  ride: [{ txt: '수레에 갇힌 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 5, dur: 6, by: 'inf' }] },
         { txt: '수레 틈으로 서리가 샌다 (박자마다 게이지 −8)', pulse: [{ t: 'gauge', v: -8, by: 'mag' }] },
         { txt: '성채 안 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.3, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'cav', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mag', k: 'dmg', v: [3, 4, 6, 8] }], fl: '기병은 싸움이 붙으면 수레 판자를 두르고, 법사는 더 아프다.' }
});


A('cav+inf+pike', {
  name: '쟁기', names: ['밭 갈기', '쟁기 돌격', '들판 갈아엎기', '천하를 갈아엎는 쟁기'],
  fl: '밭은 갈아야 산다. 적도 마찬가지다.',
  order: ['cav', 'pike', 'inf'], ph: { cav: 'trample', pike: 'bar', inf: 'ram' },
  say: { cav: '소 대신 말이다. 품삯은 따로', pike: '보습은 교대로 간다', inf: '뒤는 내가 민다' },
  shout: ['갈아라', '이랑을 내라', '들판을 갈아엎어라', '천하를 갈아엎는다'],
  open: { form: 'wedge', cut: 'row', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.18 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav' }, { t: 'knock', n: 1, by: 'cav' }, { t: 'status', s: 'slow', dur: 6, by: 'pike' }],
    fx: { shape: 'forge', parts: 'dust', motif: ['cav', 'pike', 'inf'], sky: '#8a5a14' } },
  ride: [{ txt: '갈린 흙에 발이 빠진다 (게이지 −20)', eff: [{ t: 'gauge', v: -20, by: 'pike' }] },
         { txt: '두 번째 이랑: 한 칸 더 갈아엎는다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '풍년이다: 우리 편 공격 +25% (14초)', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14, to: 'ally', r: 5, by: 'cav' }] }],
  pas: { mods: [{ to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cav', k: 'boss', v: [4, 6, 8, 10] }], fl: '창병을 때린 적은 되맞고, 기병의 쟁기는 큰 놈도 갈아엎는다.' }
});


A('cav+mag+pike', {
  name: '지맥', names: ['지맥 찌르기', '땅속 기맥', '용맥 울리기', '산맥째 흔든다'],
  fl: '땅에도 혈이 있다. 창으로 짚으면 운다.',
  order: ['mag', 'pike', 'cav'], ph: { mag: 'bolt', pike: 'bar', cav: 'trample' },
  say: { mag: '지맥도는 책에 나와요', pike: '혈 자리 짚었다. 교대', cav: '땅값 오르겠군' },
  shout: ['땅이 운다', '혈을 찍어라', '용맥이 깨어난다', '산맥이 몸을 뒤척인다'],
  open: { form: 'line', cut: 'stack', snd: 'warn' },
  fin: { by: 'pike', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'chain', n: 6, gap: 0.12 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'pike' }, { t: 'chain', n: 1, r: 3, m: [0.3, 0.35, 0.4, 0.45], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 6, by: 'mag' }],
    fx: { shape: 'crack', parts: 'dust', motif: ['pike', 'mag', 'cav'], sky: '#5a4a2a' } },
  ride: [{ txt: '땅울림: 맞은 적의 게이지 −20', eff: [{ t: 'gauge', v: -20, by: 'mag' }] },
         { txt: '말발굽이 갈라진 땅을 밟는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'slow', vx: 1.4 }] },
         { txt: '산맥이 뒤척인다: 금이 둘 더 뛴다', eff: [{ t: 'chain', n: 2, r: 3, m: 0.3, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'pike', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'cav', k: 'spd', v: [3, 4, 6, 8] }], fl: '창병의 평타는 혈 자리에 표식을 남기고, 기병은 발이 빠르다.' }
});


A('cav+mag+sha', {
  name: '허장성세', names: ['허깨비 한 기', '허깨비 열 기', '천군만마 허깨비', '보이는 것은 다 군대'],
  fl: '적이 본 것은 만 기. 실제로는 셋.',
  order: ['mag', 'sha', 'cav'], ph: { mag: 'bolt', sha: 'veil', cav: 'rush' },
  say: { mag: '환영 마법, 책에 나와요', sha: '그림자는 얼마든지 있다', cav: '보이는 게 다 내 군대다' },
  shout: ['허깨비다, 속지 마라', '열 기가 달린다', '천군만마가 온다', '세어 보면 셋이다'],
  open: { form: 'scatter', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'cav', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cav', type: 'magic', stat: 'mix' }, { t: 'clone', n: 1, dur: [8, 10, 12, 14], k: [0.35, 0.4, 0.45, 0.5] }, { t: 'status', s: 'slow', dur: 6 }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'cav', 'mag'], sky: '#1a1030' } },
  ride: [{ txt: '허깨비에 속은 적의 방어 −20%', eff: [{ t: 'buff', s: 'def', p: -20, dur: 10, by: 'sha' }] },
         { txt: '그림자 불이 따라붙는다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mag' }] },
         { txt: '허깨비가 한 번 더 지나간다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'mag', type: 'magic', vs: 'slow', vx: 1.4 }] }],
  pas: { mods: [{ to: 'sha', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'cav', k: 'exec', v: [5, 7, 9, 11] }], fl: '사교는 싸움 첫 10초가 가장 무섭고, 기병은 지친 적을 놓치지 않는다.' }
});


A('cav+mar+pike', {
  name: '갯벌', names: ['갯벌 유인', '밀물 시간', '갯벌 말뚝진', '바다가 길을 지운다'],
  fl: '악! 갯벌은 해병 편이라는 것이다! 말은 아니다!',
  order: ['cav', 'pike', 'mar'], ph: { cav: 'rush', pike: 'gate', mar: 'anchor' },
  say: { cav: '외상값 받으러 와 봐라', pike: '물길 막았다. 교대 없다', mar: '악! 밀물이라는 것이다!' },
  shout: ['악! 물 들어온다!', '악! 밀물이다! 기합!', '악! 발목까지라는 것이다!', '악! 바다가 길을 지운다!'],
  open: { form: 'wedge', cut: 'tri', snd: 'swoosh' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.4 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'mar' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'pike', 'cav'], sky: '#4c9a8a' } },
  ride: [{ txt: '갯벌이 남아 발을 문다 (밟으면 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 6, p: 2, s: 'slow', by: 'mar' }] },
         { txt: '창병의 말뚝: 젖은 적에게 1.4배', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 썰물이 적을 한가운데로 두 칸 끌고 간다', eff: [{ t: 'pullc', n: 2 }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'slow', v: [5, 7, 9, 11] }, { to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '악! 창병은 발 묶인 적에 강하고, 해병은 갯벌에서 기운을 찾는다!' }
});


A('cav+mon+sha', {
  name: '야시장', names: ['호객 행위', '야시장 개장', '반값 떨이', '망자들의 야시장'],
  fl: '구경은 공짜. 나갈 때 계산한다.',
  order: ['mon', 'sha', 'cav'], ph: { mon: 'lamp', sha: 'veil', cav: 'debt' },
  say: { mon: '어서 오십시오, 불 켰습니다', sha: '무덤보다 장터가 낫군', cav: '떨이다! 장부는 내가' },
  shout: ['골라, 골라!', '야시장 열렸다', '반값이다, 다 와라', '망자도 장 보러 온다'],
  open: { form: 'stay', cut: 'burst', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'ring', r: [2, 3, 3, 4], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'sha', type: 'magic' }, { t: 'taunt', dur: [5, 6, 7, 8], by: 'cav' }, { t: 'status', s: 'mark', dur: 8, p: 15, by: 'mon' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['cav', 'sha', 'mon'], sky: '#3a2458' } },
  ride: [{ txt: '바가지: 끌려온 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10, by: 'sha' }] },
         { txt: '계산하고 가라: 게이지를 빼앗아 셋이 나눈다', eff: [{ t: 'steal', v: 25, by: 'cav' }] },
         { txt: '폐장 불꽃놀이: 붙은 것이 모두 터진다', eff: [{ t: 'detonate', m: 0.6, by: 'sha', type: 'magic' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'sha', k: 'vs', s: 'mark', v: [4, 6, 8, 10] }], fl: '기병이 손님을 보내면 게이지가 차고, 사교는 끌려온 적에 강하다.' }
});


A('cle+fly+inf', {
  name: '우산', names: ['우산 펴기', '날개 우산', '세 겹 우산', '장마를 막은 우산'],
  fl: '위는 날개, 앞은 방패, 가운데는 꿈쩍 않는 사람.',
  order: ['inf', 'fly', 'cle'], ph: { inf: 'whirl', fly: 'canopy', cle: 'stance' },
  say: { inf: '앞은 내가 선다, 위는 너', fly: '위는 내가 덮을게', cle: '맞은 건 돌려 드려요' },
  shout: ['우산을 펴라', '날개를 펴라', '세 겹으로 막아라', '장마도 비켜 간다'],
  open: { form: 'stack', cut: 'tri', snd: 'buff' },
  fin: { by: 'cle', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.18 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.0, 1.25, 1.5, 1.75], by: 'cle' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 10, to: 'ally', r: 3, by: 'cle' }, { t: 'buff', s: 'def', p: [15, 20, 20, 25], dur: 10, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'bloom', parts: 'feather', motif: ['fly', 'inf', 'cle'], sky: '#62b0ee' } },
  ride: [{ txt: '날개 그늘: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.0, dur: 12, to: 'ally', r: 3, by: 'fly' }] },
         { txt: '우산 끝에 걸린 적을 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '모아 둔 빗물을 쏟는다 (젖음 · 게이지 −30)', eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'gauge', v: -30, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'near', v: [4, 6, 8, 10] }, { to: 'cle', k: 'thorns', v: [5, 7, 9, 11] }], fl: '비병은 동료 곁에서 덜 다치고, 승려를 친 적은 되맞는다.' }
});


A('cle+fly+mar', {
  name: '입수', names: ['다이빙', '절벽 다이빙', '고공 입수', '하늘에서 바다로'],
  fl: '악! 높이 뛰어야 물보라가 크다는 것이다!',
  order: ['fly', 'mar', 'cle'], ph: { fly: 'stoop', mar: 'landing', cle: 'flurry' },
  say: { fly: '여기가 제일 높은 데야', mar: '악! 입수 자세라는 것이다!', cle: '물이랑 일단 한 대요' },
  shout: ['악! 뛰어내려!', '악! 절벽이다! 기합!', '악! 물보라 기합!', '악! 하늘에서 바다까지다!'],
  open: { form: 'stack', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'mar', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.55 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [0.95, 1.15, 1.4, 1.65], by: 'mar' }, { t: 'dmg', m: [0.95, 1.15, 1.4, 1.65], by: 'cle' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'sky', parts: 'foam', motif: ['mar', 'cle', 'fly'], sky: '#9fe8ec' } },
  ride: [{ txt: '악! 물보라가 둘레 적을 한 칸 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '물 먹은 적의 게이지 −35', eff: [{ t: 'gauge', v: -35, by: 'cle' }] },
         { txt: '악! 물 밖으로 나오며 기합: 우리 편 공격 +25%', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 5, by: 'mar' }] }],
  pas: { mods: [{ to: 'mar', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'fly', k: 'killg', v: [3, 4, 5, 6] }], fl: '악! 첫 10초는 해병이 가장 세고, 비병이 잡으면 게이지가 찬다!' }
});


A('cle+fly+pike', {
  name: '솟대', names: ['장대 올리기', '새 앉은 솟대', '마을 지킴 솟대', '천 년을 선 솟대'],
  fl: '장대 끝의 새가 하늘에 말을 전한다.',
  order: ['pike', 'fly', 'cle'], ph: { pike: 'gate', fly: 'gale', cle: 'stance' },
  say: { pike: '장대 세웠다. 이제 교대다', fly: '꼭대기는 내 자리야', cle: '마을은 일단 제가 맞고요' },
  shout: ['장대를 세워라', '새가 앉았다', '마을을 지켜라', '천 년을 서 있었다'],
  open: { form: 'stay', cut: 'row', snd: 'star' },
  fin: { by: 'pike', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'wave', gap: 0.2 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'pike' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'wave', parts: 'leaf', motif: ['pike', 'fly', 'cle'], sky: '#b6f0a0' } },
  ride: [{ txt: '솟대 기운이 우리 편을 고친다', eff: [{ t: 'aura', r: 4, m: 0.9, to: 'ally', by: 'cle' }] },
         { txt: '새가 본 적: 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'fly' }] },
         { txt: '천 년의 기운: 우리 편 방어 +30% (12초)', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 5, by: 'pike' }] }],
  pas: { mods: [{ to: 'all', k: 'heal', v: [3, 5, 7, 9] }, { to: 'pike', k: 'rng', v: [0, 0, 1, 1] }], fl: '셋은 더 잘 낫고, 창병의 장대는 3단계부터 한 칸 더 닿는다.' }
});


A('cle+inf+pike', {
  name: '삼교대', names: ['주간조 근무', '야간조 근무', '삼교대 야근', '백 년 근속 표창'],
  fl: '맞는 사람은 바뀌어도, 자리는 비지 않는다.',
  order: ['inf', 'pike', 'cle'], ph: { inf: 'wall', pike: 'gate', cle: 'stance' },
  say: { inf: '1조, 앞은 내가 선다', pike: '2조 교대 왔다', cle: '3조는 일단 한 대 맞고요' },
  shout: ['교대 시작', '야간조 들어간다', '셋이 돌아가며 선다', '백 년째 이 자리다'],
  open: { form: 'line', cut: 'stack', snd: 'phase' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [1, 2, 2, 3], time: { k: 'field', dur: 6, gap: 1.5 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'pike' }, { t: 'taunt', dur: [6, 7, 8, 9], by: 'inf' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 8, to: 'ally', r: 3, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'cle' }, { t: 'taunt', dur: 3, by: 'all' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['inf', 'pike', 'cle'] } },
  ride: [{ txt: '교대할 때마다 우리 편이 조금씩 낫는다', pulse: [{ t: 'aura', r: 3, m: 0.25, to: 'ally', by: 'cle' }] },
         { txt: '창병의 빗장: 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'pike' }] },
         { txt: '근속 표창: 셋이 8초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'pike', k: 'guard', v: [1, 1, 1, 1] }, { to: 'inf', k: 'dr', v: [3, 4, 6, 8] }], fl: '창병은 싸움마다 한 번 버티고, 보병은 덜 다친다.' }
});


A('cle+mar+mon', {
  name: '해맞이', names: ['꼭두새벽 구보', '해맞이 구보', '동해 해맞이', '천 년의 첫 해돋이'],
  fl: '악! 해 뜨기 전에 바다에 들어간다는 것이다!',
  order: ['mar', 'cle', 'mon'], ph: { mar: 'warcry', cle: 'stance', mon: 'dawn' },
  say: { mar: '악! 구보 간다! 기합!', cle: '찬물은 일단 맞고 봅니다', mon: '마음을 불태우십시오' },
  shout: ['악! 해 뜬다!', '악! 해맞이 기합!', '악! 찬물이 기합이다!', '악! 천 년에 한 번 뜨는 해다!'],
  open: { form: 'stack', cut: 'burst', snd: 'star' },
  fin: { by: 'mon', at: 'team', area: 'all', time: { k: 'one' }, mech: 'mark',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy', stat: 'mix' }, { t: 'status', s: 'mark', dur: [10, 12, 12, 14], p: [15, 20, 25, 30], by: 'mon' }],
    fx: { shape: 'orbit', parts: 'ember', motif: ['mon', 'mar', 'cle'], sky: '#f09a4a' } },
  ride: [{ txt: '해에 눈부신 적은 발이 느려진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 6, by: 'mon' }] },
         { txt: '악! 찬물 입수: 우리 편이 낫는다', eff: [{ t: 'aura', r: 4, m: 1.0, to: 'ally', by: 'cle' }] },
         { txt: '악! 해를 등지고 해병이 들이친다 (표식 적 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'mar', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'vs', s: 'mark', v: [5, 7, 9, 11] }, { to: 'mon', k: 'rng', v: [0, 0, 1, 1] }], fl: '악! 해병은 드러난 적을 더 아프게 치고, 신관의 해는 멀리 비춘다!' }
});


A('cle+mon+pike', {
  name: '범종', names: ['종 치기', '서른세 번 범종', '에밀레종', '천 리 울리는 범종'],
  fl: '때리면 운다. 세게 때리면 더 크게 운다.',
  order: ['pike', 'mon', 'cle'], ph: { pike: 'bar', mon: 'dawn', cle: 'stance' },
  say: { pike: '당목 당긴다. 교대 없다', mon: '종소리를 따르십시오', cle: '저는 일단 맞고 웁니다' },
  shout: ['종을 쳐라', '서른세 번 울려라', '에밀레, 에밀레', '천 리 밖까지 울린다'],
  open: { form: 'stay', cut: 'tri', snd: 'ult' },
  fin: { by: 'cle', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'implode', gap: 0.18 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cle' }, { t: 'buff', s: 'ctr', p: [35, 45, 55, 65], dur: 12, to: 'ally', r: 4, by: 'cle' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['cle', 'pike', 'mon'], sky: '#a8742a' } },
  ride: [{ txt: '종소리가 귀를 때린다: 맞은 적에게 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mon' }] },
         { txt: '맥놀이: 가장 다친 우리 편에게 보호막', eff: [{ t: 'ward', r: 6, m: 1.4, to: 'ally', by: 'mon' }] },
         { txt: '천 리 종소리: 맞은 적 게이지 −40 · 둔화', eff: [{ t: 'gauge', v: -40, by: 'pike' }, { t: 'status', s: 'slow', dur: 8, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'near', v: [4, 6, 8, 10] }, { to: 'cle', k: 'crit', v: [4, 6, 8, 10] }], fl: '창병은 동료 곁에서 단단하고, 승려는 급소를 울린다.' }
});


A('fly+inf+mar', {
  name: '깃발', names: ['깃발 뺏기', '적기 탈취', '군기 바꿔 달기', '적진에 꽂힌 우리 깃발'],
  fl: '악! 깃발 꽂는 데가 우리 땅이라는 것이다!',
  order: ['mar', 'inf', 'fly'], ph: { mar: 'anchor', inf: 'wall', fly: 'stoop' },
  say: { mar: '악! 올가미 던진다는 것이다!', inf: '우리 깃발 앞은 내가 선다', fly: '깃대 꼭대기는 내 자리' },
  shout: ['악! 깃발 뺏어라!', '악! 적기 내려라!', '악! 우리 깃발 올려라!', '악! 적진에 꽂았다!'],
  open: { form: 'wedge', cut: 'burst', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [1, 1, 2, 2], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'inf' }, { t: 'swap', by: 'fly' }],
    fx: { shape: 'cross', parts: 'feather', motif: ['fly', 'mar', 'inf'], sky: '#2a5a86' } },
  ride: [{ txt: '악! 끌려온 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '깃대를 꽂으며 둘레를 친다 (0.7배)', eff: [{ t: 'dmg', m: 0.7, by: 'fly' }] },
         { txt: '악! 군기 바꿔 달기: 게이지를 빼앗아 나눈다', eff: [{ t: 'steal', v: 30, by: 'mar' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 8, 11, 14], dur: 10 }, { to: 'mar', k: 'near', v: [4, 6, 8, 10] }], fl: '악! 비병은 첫 돌입이 매섭고, 해병은 동료 곁에서 단단하다!' }
});


A('fly+mag+mar', {
  name: '용오름', names: ['물기둥', '용오름', '쌍 용오름', '바닷물 들어 올린 용'],
  fl: '악! 바다가 하늘로 올라간다는 것이다!',
  order: ['fly', 'mag', 'mar'], ph: { fly: 'gale', mag: 'bolt', mar: 'anchor' },
  say: { fly: '바람은 위에서 불어', mag: '물의 순환, 책에 나와요', mar: '악! 닻 내린다! 기합!' },
  shout: ['악! 물이 솟는다!', '악! 용이 오른다!', '악! 두 마리라는 것이다!', '악! 바다째 들어 올린다!'],
  open: { form: 'surround', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.16 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 1.95], by: 'mag', type: 'magic' }, { t: 'pullc', n: 1 }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'spiral', parts: 'foam', motif: ['mar', 'fly', 'mag'], sky: '#2f86a6' } },
  ride: [{ txt: '물기둥 안의 적은 숨이 막힌다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '악! 해병의 닻이 젖은 적을 두 칸 끌어온다', eff: [{ t: 'pull', n: 2, by: 'mar' }] },
         { txt: '물기둥이 무너진다 (젖은 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.45, by: 'fly', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'wet', v: [8, 10, 12, 15] }, { to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 비병의 평타가 적을 적시고, 법사는 젖은 적을 더 아프게 친다!' }
});


A('fly+mag+mon', {
  name: '극광', names: ['극지의 하늘빛', '극광', '춤추는 극광', '세상 끝의 오로라'],
  fl: '밤하늘이 커튼을 친다. 적은 무대 밖이다.',
  order: ['fly', 'mon', 'mag'], ph: { fly: 'gale', mon: 'lantern', mag: 'frost' },
  say: { fly: '제일 높은 하늘까지 간다', mon: '빛을 푸십시오', mag: '태양풍 이야기, 책에 나와요' },
  shout: ['하늘이 물든다', '극광이 내린다', '하늘이 춤춘다', '세상 끝의 빛이다'],
  open: { form: 'scatter', cut: 'stack', snd: 'buff' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 8, p: 15, by: 'mon' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.24, 0.28, 0.32], by: 'mon', type: 'holy', stat: 'mix' }],
    fx: { shape: 'rain', parts: 'rune', motif: ['mag', 'fly', 'mon'], sky: '#5fe0b0' } },
  ride: [{ txt: '빛에 눈이 먼 적은 발이 느려진다 (박자마다 둔화)', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'mag' }] },
         { txt: '빛 아래 우리 편이 빨라진다 (박자마다 게이지 +6)', pulse: [{ t: 'gauge', v: 6, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '극광이 우리 편을 감싼다: 박자마다 회복', pulse: [{ t: 'heal', m: 0.2, to: 'ally', r: 5, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'gain', v: [5, 7, 9, 12] }, { to: 'mag', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '신관이 있으면 게이지가 빨리 차고, 법사는 둔화된 적을 더 아프게 친다.' }
});


A('fly+mar+pike', {
  name: '가마우지', names: ['물고기 몰기', '가마우지 고기잡이', '관솔불 고기잡이', '바다째 건져 올린다'],
  fl: '악! 새가 잡고, 사람이 먹는다는 것이다!',
  order: ['pike', 'mar', 'fly'], ph: { pike: 'feast', mar: 'warcry', fly: 'stoop' },
  say: { pike: '오늘 저녁은 생선이다', mar: '악! 배를 몰아라! 기합!', fly: '높이서 보면 다 보여' },
  shout: ['악! 물어 와라!', '악! 건져 올려라!', '악! 관솔불 밝혀라!', '악! 바다째 건진다는 것이다!'],
  open: { form: 'scatter', cut: 'row', snd: 'swoosh' },
  fin: { by: 'fly', at: 'foe', area: 'multi', n: [2, 3, 3, 4], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'fly' }, { t: 'steal', v: [20, 25, 30, 35], by: 'mar' }],
    fx: { shape: 'chase', parts: 'feather', motif: ['fly', 'mar', 'pike'], sky: '#2f86a6' } },
  ride: [{ txt: '악! 물어 온 적은 젖고 발이 묶인다', eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'status', s: 'slow', dur: 6, by: 'pike' }] },
         { txt: '관솔불: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'pike' }] },
         { txt: '악! 만선이다: 젖은 적에게 창병이 1.5배', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'drain', v: [2, 3, 4, 5] }, { to: 'pike', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 비병은 잡은 만큼 먹고, 창병은 젖은 적을 더 아프게 찌른다!' }
});


A('inf+mag+mon', {
  name: '형설', names: ['밤샘 자습', '개똥벌레 공부', '형설지공', '만 권 독파'],
  fl: '책에 나와요. 밤새 다 읽었거든요.',
  order: ['inf', 'mon', 'mag'], ph: { inf: 'wall', mon: 'lantern', mag: 'bolt' },
  say: { inf: '문 앞은 내가 선다', mon: '불은 제가 밝힙니다', mag: '찾았어요, 책에 나와요' },
  shout: ['불 켜라, 공부하자', '개똥벌레를 모아라', '시험 범위는 다 외웠다', '만 권에 다 나와 있다'],
  open: { form: 'stay', cut: 'row', snd: 'phase' },
  fin: { by: 'mag', at: 'team', area: 'ring', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.18 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 12, p: [15, 20, 25, 30], by: 'mag' }],
    fx: { shape: 'nova', parts: 'snow', motif: ['mag', 'mon', 'inf'], sky: '#e6d6ff' } },
  ride: [{ txt: '불빛에 몰려든 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '공부한 만큼 단단해진다: 우리 편 방어 +25%', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'mon' }] },
         { txt: '시험 범위 공개: 맞은 적의 방어 −25% (12초)', eff: [{ t: 'buff', s: 'def', p: -25, dur: 12, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'inf', k: 'shd', v: [5, 7, 9, 11] }], fl: '법사의 평타는 약점을 적어 두고, 보병은 보호막을 두르고 선다.' }
});


A('inf+mon+sha', {
  name: '제사', names: ['차례상', '기제사', '문중 시제', '종묘 대제'],
  fl: '조상님은 오셨는데, 기분이 좋지 않으시다.',
  order: ['mon', 'inf', 'sha'], ph: { mon: 'lamp', inf: 'whirl', sha: 'supper' },
  say: { mon: '초를 켜십시오', inf: '상 앞은 내가 선다', sha: '무덤보다 제사상이 낫지' },
  shout: ['절 올려라', '조상님 오신다', '문중이 다 모였다', '종묘의 선대가 납신다'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.3 }, mech: 'summon',
    eff: [{ t: 'summon', type: 'm_spirit', n: [1, 2, 2, 3], dur: 14, k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'sha', type: 'magic' }, { t: 'heal', m: [0.6, 0.8, 1.0, 1.2], to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'bloom', parts: 'ash', motif: ['sha', 'mon', 'inf'], sky: '#d2a8ff' } },
  ride: [{ txt: '조상님의 꾸지람: 맞은 적의 게이지 −30', eff: [{ t: 'gauge', v: -30, by: 'sha' }] },
         { txt: '촛불이 우리 편 상태 이상을 털어 낸다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] },
         { txt: '종묘 대제: 조상님까지 보병의 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 5, by: 'inf' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 11] }, { to: 'inf', k: 'purge', v: [12, 10, 8, 6] }], fl: '부른 조상님이 세지고, 보병은 때마다 탈 하나를 털어 낸다.' }
});


A('inf+pike+sha', {
  name: '염라', names: ['망자 출석부', '업경대 비추기', '염라 판결', '열 대왕의 판결'],
  fl: '출석을 부른다. 대답 없는 자는 결석이다.',
  order: ['sha', 'pike', 'inf'], ph: { sha: 'veil', pike: 'gate', inf: 'ram' },
  say: { sha: '업경대 앞에선 다 보인다', pike: '옥문은 교대 없이 지킨다', inf: '형장 앞은 내가 선다' },
  shout: ['출석 부른다', '업경대를 비춰라', '판결을 내린다', '열 대왕이 판결한다'],
  open: { form: 'surround', cut: 'row', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.2], by: 'sha' }],
    fx: { shape: 'crack', parts: 'ash', motif: ['sha', 'pike', 'inf'], sky: '#4a1a1a' } },
  ride: [{ txt: '업경대: 맞은 적에게 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'sha' }] },
         { txt: '형리가 한가운데로 한 칸 끌어낸다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '지옥불이 남는다 (밟으면 화상)', eff: [{ t: 'hazard', k: 'fire', dur: 6, p: 3, s: 'burn', by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'hit', s: 'poison', v: [8, 10, 12, 15] }, { to: 'pike', k: 'exec', v: [5, 7, 9, 11] }], fl: '사교의 평타는 독을 묻히고, 창병은 지친 적을 놓치지 않는다.' }
});


A('mag+mar+pike', {
  name: '쇄빙', names: ['살얼음 깨기', '유빙 들이받기', '쇄빙선 돌진', '빙하째 깨부수기'],
  fl: '악! 얼면 깨고, 깨지면 또 얼린다는 것이다!',
  order: ['mag', 'pike', 'mar'], ph: { mag: 'frost', pike: 'bar', mar: 'landing' },
  say: { mag: '어는점은 책에 나와요', pike: '얼음 찍는 건 교대로', mar: '악! 뱃머리 들이받는다!' },
  shout: ['악! 깨라!', '악! 바다가 언다!', '악! 들이받는다는 것이다!', '악! 대륙째 깨부순다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'boss', area: 'dia', r: [1, 2, 2, 3], time: { k: 'chain', n: 5, gap: 0.15 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mar' }, { t: 'detonate', m: [0.5, 0.55, 0.6, 0.7], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'status', s: 'wet', dur: 8 }],
    fx: { shape: 'mirror', parts: 'snow', motif: ['mag', 'mar', 'pike'], sky: '#cfe3ff' } },
  ride: [{ txt: '깨진 얼음 자리가 서리로 남는다', eff: [{ t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', by: 'mag' }] },
         { txt: '창병이 금 간 적을 꿰뚫는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'pike', vs: 'slow', vx: 1.4 }] },
         { txt: '악! 기합에 얼음이 한꺼번에 운다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mar' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [8, 10, 12, 15] }, { to: 'mar', k: 'boss', v: [4, 6, 8, 10] }], fl: '악! 법사의 평타가 얼리고, 해병은 큰 놈일수록 세게 받는다!' }
});


A('mag+mon+pike', {
  name: '산적구이', names: ['꼬치 굽기', '산적 구이', '숯불 화로진', '천하 제일 산적 구이'],
  fl: '산적이 쳐들어왔다. 오늘 저녁은 산적이다.',
  order: ['mon', 'mag', 'pike'], ph: { mon: 'dawn', mag: 'bolt', pike: 'feast' },
  say: { mon: '숯불을 불태우십시오', mag: '굽는 온도, 책에 나와요', pike: '꼬치는 교대로 뒤집는다' },
  shout: ['불 피워라', '꼬치에 꿰어라', '숯불이 달아오른다', '오늘 저녁은 산적이다'],
  open: { form: 'stack', cut: 'mirror', snd: 'ultReady' },
  fin: { by: 'pike', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'pike' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 2, 3], by: 'mon' }, { t: 'buff', s: 'atk', p: [10, 15, 20, 25], dur: 12, to: 'ally', r: 5, by: 'pike' }],
    pulse: [{ t: 'dmg', m: [0.18, 0.22, 0.26, 0.3], by: 'mon', type: 'holy', stat: 'mix' }],
    fx: { shape: 'forge', parts: 'ember', motif: ['pike', 'mon', 'mag'], sky: '#8a3a14' } },
  ride: [{ txt: '연기가 맵다: 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'mag' }] },
         { txt: '잘 익은 적에게 창병이 1.4배 (화상 적)', eff: [{ t: 'dmg', m: 0.5, by: 'pike', vs: 'burn', vx: 1.4 }] },
         { txt: '기름이 튄다: 박자마다 탄 적을 한 번 더', pulse: [{ t: 'dmg', m: 0.08, by: 'mon', type: 'magic', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'dmg', v: [3, 4, 6, 8] }, { to: 'mon', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }], fl: '창병의 꼬치는 날이 서고, 신관의 평타는 불을 붙인다.' }
});


A('mar+pike+sha', {
  name: '나루터', names: ['노 젓기', '나루 손님', '황천 뱃사공', '돌아오는 표는 없다'],
  fl: '악! 뱃삯은 선불이라는 것이다!',
  order: ['pike', 'mar', 'sha'], ph: { pike: 'bar', mar: 'anchor', sha: 'veil' },
  say: { pike: '노는 교대 없이 내가', mar: '악! 노 저으라는 것이다!', sha: '건너편이 무덤보다 낫지' },
  shout: ['악! 노 저어라!', '악! 손님 태운다!', '악! 뱃삯은 선불이다!', '악! 돌아오는 배는 없다!'],
  open: { form: 'line', cut: 'diag', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'echo', delay: 1.3, k2: 0.6 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mar' }, { t: 'steal', v: [20, 25, 30, 35], by: 'sha' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'sha', 'pike'], sky: '#14405a' } },
  ride: [{ txt: '악! 뱃전에 매달린 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '뱃삯을 못 낸 적: 체력 절반 아래면 1.5배', eff: [{ t: 'dmg', m: 0.6, by: 'sha', type: 'magic', vs: 'low', vx: 1.5 }] },
         { txt: '악! 황천행: 체력 15% 아래인 적은 건너간다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mar', k: 'drain', v: [2, 3, 4, 5] }], fl: '악! 사교가 손님을 보내면 게이지가 차고, 해병은 준 만큼 낫는다!' }
});
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;


A('arc+cav+fly', {
  name: '매사냥', names: ['매 부르기', '보라매 띄우기', '해동청 내리꽂기', '천 리 밖 시치미'],
  fl: '매가 짚고, 말이 몰고, 화살이 끝낸다. 시치미는 그다음.',
  order: ['fly', 'cav', 'arc'], ph: { fly: 'stoop', cav: 'rush', arc: 'snipe' },
  say: { fly: '높은 데서 다 보여', cav: '몰이값은 장부에', arc: '실망시키지 마라' },
  shout: ['매를 띄워라', '보라매가 짚었다', '해동청이 내리꽂힌다', '시치미는 떼고 간다'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'multi', n: [3, 3, 4, 4], time: { k: 'chain', n: 4, gap: 0.22 }, mech: 'execute',
    eff: [{ t: 'status', s: 'mark', dur: 10, p: [15, 20, 20, 25], by: 'fly' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'arc' }, { t: 'exec', p: [0.12, 0.14, 0.17, 0.2], by: 'arc' }],
    fx: { shape: 'chase', parts: 'feather', motif: ['fly', 'arc', 'cav'] } },
  ride: [{ txt: '매가 짚은 적은 달아나지 못한다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '기병이 쫓아가 들이받는다 (표식에 1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'mark', vx: 1.4 }] },
         { txt: '매가 돌아온다: 셋의 게이지 +35와 신속', eff: [{ t: 'gauge', v: 35, to: 'ally', r: 6, by: 'fly' }, { t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 6, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'arc', k: 'vs', s: 'mark', v: [3, 5, 7, 9] }], fl: '비병의 평타가 표식을 남기고, 궁병은 표식 난 적을 더 아프게 쏜다.' }
});


A('arc+cav+mar', {
  name: '인양단', names: ['줄 달린 화살', '보물선 인양', '침몰 함대 인양', '용궁 금고 털기'],
  fl: '악! 가라앉은 금은 먼저 끌어 올리는 쪽이 임자라는 것이다!',
  order: ['arc', 'mar', 'cav'], ph: { arc: 'three', mar: 'anchor', cav: 'debt' },
  say: { arc: '줄 달린 화살이다', mar: '악! 끌어 올린다는 것이다!', cav: '올라온 금은 내 장부로' },
  shout: ['악! 줄 걸었다!', '악! 끌어 올려라!', '악! 함대째 인양이다!', '악! 용궁 금고라는 것이다!'],
  open: { form: 'surround', cut: 'mirror', snd: 'warn' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'steal', v: [20, 25, 30, 35], by: 'cav' }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'cav', 'arc'] } },
  ride: [{ txt: '물 먹은 적에게 궁병이 한 번 더 쏜다 (1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'wet', vx: 1.3 }] },
         { txt: '끌어 올린 금으로 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'cav' }] },
         { txt: '악! 용궁 금고다! 게이지를 한 번 더 빼앗는다!', eff: [{ t: 'steal', v: 20, by: 'cav' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mar', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병은 물 먹은 적에게 세고, 기병은 잡을 때마다 게이지가 찬다!' }
});


A('arc+cav+mon', {
  name: '쥐불', names: ['쥐불 돌리기', '쥐불놀이', '대보름 들불', '달집태우기'],
  fl: '정월 대보름 밤, 논두렁을 태우면 한 해가 깨끗하다.',
  order: ['mon', 'cav', 'arc'], ph: { mon: 'lamp', cav: 'rush', arc: 'volley' },
  say: { mon: '마음을 불태우십시오', cav: '논두렁 따라 달린다', arc: '불씨 하나도 흘리지 마라' },
  shout: ['불을 돌려라', '쥐불이 번진다', '들불을 놓아라', '달집이 탄다'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'wave', gap: 0.18 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'rain', parts: 'ember', motif: ['arc', 'mon', 'cav'] } },
  ride: [{ txt: '불씨가 떨어진 칸에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] },
         { txt: '불탄 적을 기병이 논두렁 따라 짓밟는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'burn', vx: 1.4 }] },
         { txt: '달집이 타오르면 우리 편 공격 +20%, 게이지 +30', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 8, by: 'mon' }, { t: 'gauge', v: 30, to: 'ally', r: 8, by: 'cav' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'all', k: 'open', v: [4, 6, 8, 10], dur: 8 }], fl: '궁병의 화살이 쥐불을 옮기고, 셋은 싸움 첫머리에 달아오른다.' }
});


A('arc+cav+pike', {
  name: '말판', names: ['도 개 걸', '말판 위의 말', '모다, 한 번 더', '넉 동 다 났다'],
  fl: '모가 나오면 한 번 더. 남의 말을 잡아도 한 번 더.',
  order: ['pike', 'arc', 'cav'], ph: { pike: 'gate', arc: 'three', cav: 'trample' },
  say: { pike: '판은 내가 지킨다. 교대 없다', arc: '가락 넷, 던진다', cav: '말은 내가 탄다' },
  shout: ['던져라', '도 개 걸 모!', '모다! 한 번 더!', '넉 동 다 났다!'],
  open: { form: 'surround', cut: 'stack', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'echo', delay: 0.8, k2: 0.6 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cav' }, { t: 'gauge', v: [-20, -25, -30, -35], by: 'pike' }, { t: 'knock', n: 1, by: 'cav' }],
    fx: { shape: 'forge', parts: 'leaf', motif: ['cav', 'arc', 'pike'] } },
  ride: [{ txt: '말을 업는다: 맞은 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '판지기: 창병 곁의 우리 편이 되찌른다 (60%)', eff: [{ t: 'buff', s: 'ctr', p: 60, dur: 12, to: 'ally', r: 2, by: 'pike' }] },
         { txt: '모: 묶인 적에게 궁병이 1.5배로 한 번 더', eff: [{ t: 'dmg', m: 0.7, by: 'arc', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cav', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '창병을 건드린 적은 되맞고, 기병은 묶인 말을 잘 잡는다.' }
});


A('arc+cle+inf', {
  name: '미끼', names: ['맞아 주기', '두 겹 미끼', '얻어맞는 성채', '맞을수록 단단한 과녁'],
  fl: '둘이 맞고 하나가 쏜다. 누가 맞을지는 정해져 있다.',
  order: ['inf', 'cle', 'arc'], ph: { inf: 'wall', cle: 'stance', arc: 'volley' },
  say: { inf: '앞은 내가 선다', cle: '일단 한 대 맞고요', arc: '실망시키지 마라' },
  shout: ['이쪽이다', '때려 봐라, 여기다', '얼마든지 때려라', '다 맞고 다 돌려준다'],
  open: { form: 'stack', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'arc', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'taunt',
    eff: [{ t: 'taunt', to: 'foe', r: 4, dur: [5, 6, 7, 8], by: 'inf' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 3, by: 'cle' }, { t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'arc' }],
    pulse: [{ t: 'dmg', m: [0.3, 0.35, 0.4, 0.45], by: 'arc' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['inf', 'cle', 'arc'] } },
  ride: [{ txt: '몰려든 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '맞은 만큼 되친다: 둘레 우리 편 반격 80%', eff: [{ t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'ally', r: 3, by: 'cle' }] },
         { txt: '박자마다 승려가 둘레 우리 편을 고친다', pulse: [{ t: 'aura', r: 2, m: 0.4, to: 'ally', by: 'cle' }] }],
  pas: { mods: [{ to: 'inf', k: 'dr', v: [4, 6, 8, 10] }, { to: 'arc', k: 'crit', v: [3, 4, 6, 8] }], fl: '보병은 덜 아프고, 궁병은 몰려든 적의 급소를 노린다.' }
});


A('arc+cle+sha', {
  name: '천수', names: ['합장', '백 개의 손', '천 개의 활', '천수관음'],
  fl: '천 개의 손에 천 개의 활. 손은 사교가 빌려 왔다.',
  order: ['sha', 'cle', 'arc'], ph: { sha: 'legion', cle: 'flurry', arc: 'three' },
  say: { sha: '손이 모자라면 빌려 오지', cle: '손은 많을수록 좋지요', arc: '천 번 쏴도 한 번처럼' },
  shout: ['손을 모아라', '백 개의 손이 친다', '천 개의 활이 핀다', '천 개의 손, 천 개의 화살'],
  open: { form: 'stay', cut: 'burst', snd: 'star' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 6, gap: 0.14 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [0.55, 0.65, 0.78, 0.9], by: 'all' }, { t: 'gauge', v: [-15, -20, -25, -30], by: 'cle' }],
    fx: { shape: 'bloom', parts: 'ash', motif: ['cle', 'sha', 'arc'] } },
  ride: [{ txt: '손마다 표식을 찍는다 (받는 피해 +15%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 15, by: 'arc' }] },
         { txt: '해골 손 둘이 땅에서 일어나 싸운다', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 14, k: 0.4, by: 'sha' }] },
         { txt: '천수관음: 천 개의 손이 우리 편 상처를 쓸어 준다', eff: [{ t: 'aura', r: 4, m: 1.0, by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'crit', v: [4, 6, 8, 10] }, { to: 'kin', k: 'kin', v: [4, 6, 8, 10] }], fl: '승려는 더 자주 치명타, 일어선 해골 손도 더 세다.' }
});


A('arc+fly+pike', {
  name: '말뚝', names: ['말뚝 떨구기', '높이 던진 말뚝', '창살 소나기', '구름에서 내린 창살'],
  fl: '높은 데서 떨군 창은 땅에 박혀 빗장이 된다.',
  order: ['fly', 'pike', 'arc'], ph: { fly: 'gale', pike: 'bar', arc: 'volley' },
  say: { fly: '높은 데서 떨군다', pike: '빗장은 위에서도 걸린다', arc: '창살 사이로 쏜다' },
  shout: ['박아라', '위에서 박아라', '창살이 쏟아진다', '구름이 감옥이 된다'],
  open: { form: 'scatter', cut: 'stack', snd: 'phase' },
  fin: { by: 'pike', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'many', n: 3, gap: 0.25 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'pike' }, { t: 'gauge', v: -25, by: 'pike' }],
    fx: { shape: 'pillar', parts: 'leaf', motif: ['pike', 'fly', 'arc'] } },
  ride: [{ txt: '갇힌 적을 궁병이 창살 사이로 쏜다 (둔화에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'slow', vx: 1.4 }] },
         { txt: '창살이 조여 와 적을 안으로 한 칸 모은다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '창살 감옥: 갇힌 적의 공격 −25% (12초)', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'pike' }] }],
  pas: { mods: [{ to: 'fly', k: 'spd', v: [3, 4, 5, 6] }, { to: 'arc', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '비병은 발이 빠르고, 궁병은 묶인 적을 더 아프게 쏜다.' }
});


A('arc+inf+mon', {
  name: '눈부심', names: ['방패 반짝', '햇살 되비추기', '정오의 방패', '두 번 뜨는 해'],
  fl: '해는 신관이 띄우고, 방패가 돌리고, 화살이 따라간다.',
  order: ['mon', 'inf', 'arc'], ph: { mon: 'dawn', inf: 'wall', arc: 'snipe' },
  say: { mon: '해 뜹니다. 눈 감으십시오', inf: '빛은 내가 돌린다', arc: '빛 끝에 선 놈부터' },
  shout: ['눈부셔라', '빛을 돌려라', '정오가 방패에 앉았다', '해가 둘이다'],
  open: { form: 'line', cut: 'diag', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.15 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'arc' }, { t: 'status', s: 'mark', dur: 12, p: [20, 22, 25, 30], by: 'mon' }, { t: 'buff', s: 'atk', p: [-10, -15, -15, -20], dur: 10, by: 'inf' }],
    fx: { shape: 'line', parts: 'spark', motif: ['mon', 'inf', 'arc'] } },
  ride: [{ txt: '눈이 부신 적은 게이지가 깎인다', eff: [{ t: 'gauge', v: -30, by: 'mon' }] },
         { txt: '빛에 그을린 적은 화상을 입는다', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '두 번째 해: 표식 난 적에게 신관이 신성 1.5배', eff: [{ t: 'dmg', m: 0.7, by: 'mon', type: 'holy', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mon', k: 'hit', s: 'mark', v: [6, 8, 10, 12] }, { to: 'all', k: 'dr', v: [2, 3, 4, 5] }], fl: '신관의 평타가 빛 자국을 남기고, 눈부신 적에게 셋은 덜 맞는다.' }
});


A('arc+mag+mar', {
  name: '굴비', names: ['한 두름', '굴비 엮기', '영광 굴비', '임금님 수라상 굴비'],
  fl: '악! 잡고, 꿰고, 말린다는 것이다! 열 마리씩 한 줄로!',
  order: ['mar', 'arc', 'mag'], ph: { mar: 'landing', arc: 'snipe', mag: 'bolt' },
  say: { mar: '악! 잡았다는 것이다!', arc: '아가미로 꿴다', mag: '소금은 책대로 쳐요' },
  shout: ['악! 한 두름이다!', '악! 줄줄이 엮어라!', '악! 영광이라는 것이다!', '악! 수라상에 올린다!'],
  open: { form: 'scatter', cut: 'burst', snd: 'warn' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [1, 2, 2, 2], time: { k: 'chain', n: 5, gap: 0.16 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }, { t: 'chain', n: [2, 2, 3, 3], r: 3, m: [0.45, 0.55, 0.65, 0.75], by: 'mag', type: 'magic', vs: 'wet', vx: 1.4 }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }],
    fx: { shape: 'sky', parts: 'foam', motif: ['mag', 'mar', 'arc'] } },
  ride: [{ txt: '엮인 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '엮일 때마다 표식 (받는 피해 +25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'arc' }] },
         { txt: '악! 수라상에 올렸다! 우리 편 공격 +25%!', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }, { to: 'mar', k: 'spd', v: [3, 4, 5, 6] }], fl: '악! 법사는 물 먹은 적에게 세고, 해병은 손이 빠르다는 것이다!' }
});


A('arc+mag+pike', {
  name: '서리문', names: ['서리 걸쇠', '얼음 문짝', '동짓날 긴 밤', '시계가 언 성문'],
  fl: '얼리고, 걸고, 쏜다. 얼음이 녹을 땐 다 끝나 있다.',
  order: ['mag', 'pike', 'arc'], ph: { mag: 'frost', pike: 'gate', arc: 'three' },
  say: { mag: '책에 나와요. 영하 사십 도', pike: '녹기 전엔 안 열린다', arc: '언 과녁은 안 빗나간다' },
  shout: ['얼려라', '창살이 언다', '긴 밤이 온다', '시간째 얼려라'],
  open: { form: 'line', cut: 'mirror', snd: 'phase' },
  fin: { by: 'mag', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'delay', delay: 1.1 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'mag', type: 'magic', vs: 'slow', vx: 1.3 }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'mag' }, { t: 'gauge', v: [-30, -35, -40, -45], by: 'mag' }],
    fx: { shape: 'wall', parts: 'snow', motif: ['mag', 'pike', 'arc'] } },
  ride: [{ txt: '언 자리에 서리가 남는다 (밟으면 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', by: 'mag' }] },
         { txt: '창살 앞의 우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '얼어붙은 적을 궁병이 1.5배로 깨뜨린다', eff: [{ t: 'dmg', m: 0.8, by: 'arc', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [10, 12, 15, 18] }, { to: 'pike', k: 'dr', v: [3, 5, 6, 8] }], fl: '법사의 평타가 얼리고, 창병은 덜 아프다.' }
});


A('arc+mon+pike', {
  name: '강강술래', names: ['손에 손잡고', '보름달 원무', '원 좁히기', '바다를 속인 강강술래'],
  fl: '손잡고 돌며 원을 좁힌다. 안에 든 것은 못 나간다.',
  order: ['mon', 'pike', 'arc'], ph: { mon: 'lamp', pike: 'feast', arc: 'snipe' },
  say: { mon: '불을 들고 도십시오', pike: '돌아가며 교대한다', arc: '원 안의 큰 놈부터' },
  shout: ['손을 잡아라', '강강술래', '원을 좁혀라', '달도 같이 돈다'],
  open: { form: 'stay', cut: 'row', snd: 'buff' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'pike' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }, { t: 'pullc', n: [1, 1, 2, 2] }],
    fx: { shape: 'orbit', parts: 'ember', motif: ['mon', 'pike', 'arc'] } },
  ride: [{ txt: '원 안에 든 적을 궁병이 쏜다 (화상에 1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'burn', vx: 1.3 }] },
         { txt: '원에 갇힌 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -35, by: 'pike' }] },
         { txt: '보름달: 우리 편 모두 조금씩 낫는다', eff: [{ t: 'heal', m: 0.8, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'rng', v: [0, 0, 1, 1] }], fl: '창병은 불붙은 적에게 세고, 신관은 3단계부터 원 밖까지 닿는다.' }
});


A('cav+cle+inf', {
  name: '보험', names: ['가입 권유', '종신 계약', '철갑 보증서', '기마대 무한 보장'],
  fl: '맞으면 보험금이 나온다. 약관은 기병만 읽었다.',
  order: ['cav', 'inf', 'cle'], ph: { cav: 'debt', inf: 'wall', cle: 'stance' },
  say: { cav: '서명만 하시면 됩니다', inf: '보장은 내가 선다', cle: '맞고 나서 청구해요' },
  shout: ['가입하시죠', '도장 찍으셨습니다', '보장 범위를 넓혀라', '보험금은 내가 준다'],
  open: { form: 'wedge', cut: 'stack', snd: 'buff' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'cav' }, { t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }, { t: 'buff', s: 'shd', m: [1.0, 1.2, 1.4, 1.6], stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }],
    fx: { shape: 'wave', parts: 'gold', motif: ['cav', 'inf', 'cle'] } },
  ride: [{ txt: '특약: 셋이 6초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 6 }] },
         { txt: '보험금 지급: 우리 편 행동 게이지 +35', eff: [{ t: 'gauge', v: 35, to: 'ally', r: 5, by: 'cav' }] },
         { txt: '무한 보장: 가장 다친 우리 편에게 큰 보호막', eff: [{ t: 'ward', r: 6, m: 2.0, by: 'cle' }] }],
  pas: { mods: [{ to: 'inf', k: 'guard', v: [1, 1, 1, 1] }, { to: 'cav', k: 'gain', v: [4, 6, 8, 10] }], fl: '보병은 싸움마다 한 번 버티고, 삼합 게이지가 빨리 찬다.' }
});

A('cav+cle+mar', {
  name: '차력단', names: ['벽돌 격파', '차력 시범', '철근 휘기', '맨손 투석기'],
  fl: '악! 깨는 건 승려, 기합은 해병, 입장료는 기병이라는 것이다!',
  order: ['mar', 'cle', 'cav'], ph: { mar: 'warcry', cle: 'palm', cav: 'trample' },
  say: { mar: '악! 기합 넣는다는 것이다!', cle: '일단 한 장 깨고요', cav: '입장료는 선불이다' },
  shout: ['악! 격파!', '악! 시범 들어간다!', '악! 철근도 굽는다는 것이다!', '악! 사람을 던진다는 것이다!'],
  open: { form: 'stack', cut: 'burst', snd: 'ult' },
  fin: { by: 'cle', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.8, 2.2, 2.6, 3.1], by: 'cle', stat: 'mix' }, { t: 'knockc', n: [1, 1, 2, 2] }],
    fx: { shape: 'crack', parts: 'dust', motif: ['cle', 'mar', 'cav'] } },
  ride: [{ txt: '악! 구경하던 적의 게이지를 깎는다!', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '갈라진 틈을 말발굽이 짓밟는다 (절반 아래 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'low', vx: 1.5 }] },
         { txt: '악! 한 번 더! 우리 편 신속 +30%!', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'cle', k: 'open', v: [6, 9, 12, 15], dur: 8 }, { to: 'cav', k: 'exec', v: [5, 7, 9, 11] }], fl: '악! 승려는 첫 격파가 세고, 기병은 다 된 적을 놓치지 않는다!' }
});


A('cav+fly+mag', {
  name: '혜성', names: ['꼬리별', '꼬리별 달리기', '혜성 기수', '일흔여섯 해 만의 질주'],
  fl: '별이 떨어지면 기병은 그 꼬리를 타고 달린다.',
  order: ['mag', 'fly', 'cav'], ph: { mag: 'meteor', fly: 'gale', cav: 'rush' },
  say: { mag: '별길 계산 끝났어요', fly: '꼬리는 높은 데서 잡아', cav: '별값은 나중에 치른다' },
  shout: ['꼬리를 잡아라', '별을 타고 달려라', '혜성이 지나간다', '일흔여섯 해를 기다렸다'],
  open: { form: 'wedge', cut: 'row', snd: 'star' },
  fin: { by: 'cav', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cav', type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mag' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mag', 'cav', 'fly'] } },
  ride: [{ txt: '꼬리에 휩쓸린 적을 옆으로 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '불탄 적에게 비병이 내리꽂는다 (화상에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'burn', vx: 1.4 }] },
         { txt: '별이 터진다: 걸린 상태마다 피해가 터진다', eff: [{ t: 'detonate', m: 0.5, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'cav', k: 'boss', v: [4, 6, 8, 10] }, { to: 'fly', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '기병은 보스에게 더 세고, 비병은 불탄 적을 더 아프게 친다.' }
});


A('cav+fly+pike', {
  name: '파발', names: ['교대 신호', '파발 이어달리기', '역참 삼교대', '팔도 파발 총교대'],
  fl: '말에서 날개로, 날개에서 창으로. 교대!',
  order: ['cav', 'fly', 'pike'], ph: { cav: 'rush', fly: 'canopy', pike: 'bar' },
  say: { cav: '여기까지가 내 구간이다', fly: '바통은 위에서 받아', pike: '교대한다. 네 자리 내놔' },
  shout: ['교대!', '바통 넘긴다', '삼교대 들어간다', '팔도가 쉬지 않는다'],
  open: { form: 'line', cut: 'row', snd: 'swoosh' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'gauge', v: [25, 30, 35, 40], to: 'ally', r: 6, by: 'cav' }, { t: 'swap', by: 'pike' }],
    fx: { shape: 'cross', parts: 'dust', motif: ['pike', 'cav', 'fly'] } },
  ride: [{ txt: '바꾼 자리에서 창병이 둘레 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 2, dur: 5, by: 'pike' }] },
         { txt: '바통을 받은 우리 편 신속 +25%', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 12, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '총교대: 기병도 적 하나와 자리를 바꿔 끼어든다', eff: [{ t: 'swap', by: 'cav' }] }],
  pas: { mods: [{ to: 'all', k: 'spd', v: [2, 3, 4, 5] }, { to: 'pike', k: 'near', v: [5, 7, 9, 12] }], fl: '셋은 조금 빠르고, 창병은 곁에 동료가 있으면 덜 아프다.' }
});


A('cav+inf+mon', {
  name: '개선', names: ['초롱 행렬', '개선 행진', '꽃비 내리는 길', '이기기도 전에 개선식'],
  fl: '행진은 이긴 뒤에 한다. 이 셋은 먼저 한다.',
  order: ['inf', 'mon', 'cav'], ph: { inf: 'ram', mon: 'lantern', cav: 'trample' },
  say: { inf: '앞은 내가 선다', mon: '행렬 앞에 불을 밝힙니다', cav: '꽃값은 장부에' },
  shout: ['길을 비켜라', '개선이다', '꽃을 뿌려라', '이긴 걸로 치자'],
  open: { form: 'wedge', cut: 'tri', snd: 'buff' },
  fin: { by: 'mon', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.22 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'atk', p: [-15, -20, -20, -25], dur: 10, by: 'mon' }, { t: 'cleanse', to: 'ally', r: [4, 5, 5, 6], by: 'mon' }],
    fx: { shape: 'line', parts: 'petal', motif: ['mon', 'inf', 'cav'] } },
  ride: [{ txt: '행렬이 지나간 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '꽃비: 신관 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 4, m: 1.0, by: 'mon' }] },
         { txt: '구경 온 적도 행렬을 따라온다 (도발 8초)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 8, by: 'inf' }] }],
  pas: { mods: [{ to: 'all', k: 'heal', v: [3, 5, 6, 8] }, { to: 'inf', k: 'purge', v: [12, 10, 8, 6] }], fl: '셋은 더 잘 낫고, 보병은 몸에 붙은 것을 때마다 털어 낸다.' }
});


A('cav+inf+sha', {
  name: '회전목마', names: ['태엽 감기', '한밤의 목마', '유령 놀이공원', '밤새 도는 회전목마'],
  fl: '사교가 태엽을 감으면 목마가 달려 나온다. 내리는 문은 없다.',
  order: ['sha', 'inf', 'cav'], ph: { sha: 'legion', inf: 'whirl', cav: 'trample' },
  say: { sha: '무덤보다 여기가 낫군', inf: '줄 서라. 앞은 내가 선다', cav: '목마도 말은 말이다' },
  shout: ['태엽을 감아라', '목마가 깨어난다', '음악이 멈추지 않는다', '한 바퀴 더, 영원히'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cav' }, { t: 'summon', type: 'm_lancer', n: [1, 2, 2, 3], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['sha', 'cav', 'inf'] } },
  ride: [{ txt: '어지러운 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '보병이 목마 앞에 서서 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }] },
         { txt: '한 바퀴 더: 체력 절반 아래 적에게 기병이 1.6배', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'low', vx: 1.6 }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 11] }, { to: 'cav', k: 'drain', v: [3, 4, 5, 6] }], fl: '깨어난 목마가 더 세고, 기병은 친 만큼 낫는다.' }
});


A('cav+mag+mon', {
  name: '가마터', names: ['장작 넣기', '초벌구이', '재벌구이', '천하제일 비색'],
  fl: '불은 신관이, 유약은 법사가, 값은 기병이 매긴다.',
  order: ['mon', 'mag', 'cav'], ph: { mon: 'lamp', mag: 'frost', cav: 'debt' },
  say: { mon: '불을 더 지피십시오', mag: '유약 비율은 책에 나와요', cav: '값은 내가 매긴다' },
  shout: ['불을 때라', '가마가 달아오른다', '두 번 굽는다', '천하제일이다'],
  open: { form: 'surround', cut: 'burst', snd: 'ultReady' },
  fin: { by: 'mag', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.2 }, mech: 'detonate',
    eff: [{ t: 'detonate', m: [0.6, 0.7, 0.8, 0.9], by: 'mag', type: 'magic' }, { t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }],
    fx: { shape: 'forge', parts: 'ember', motif: ['mon', 'mag', 'cav'] } },
  ride: [{ txt: '구운 자국: 맞은 적이 더 아프게 맞는다 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mag' }] },
         { txt: '기병이 값을 받아 셋의 게이지에 넣는다', eff: [{ t: 'steal', v: 20, by: 'cav' }] },
         { txt: '비색: 우리 편을 고치고 상태 이상을 걷는다', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 5, by: 'mon' }, { t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'shd', v: [5, 7, 9, 11] }], fl: '법사는 불탄 적에게 세고, 신관은 싸움 첫머리에 유약 같은 막을 두른다.' }
});


A('cav+mar+sha', {
  name: '인어단', names: ['금화 한 닢', '물밑 거래', '인어 용병단', '해저 왕국과의 동맹'],
  fl: '악! 금화 한 닢이면 인어도 해병이 된다는 것이다!',
  order: ['mar', 'sha', 'cav'], ph: { mar: 'anchor', sha: 'veil', cav: 'debt' },
  say: { mar: '악! 계약 성립이라는 것이다!', sha: '물밑도 무덤보다 낫군', cav: '금화는 바다에 던졌다' },
  shout: ['악! 금화 던져라!', '악! 거래 성사다!', '악! 인어 용병 출동!', '악! 바다 밑도 우리 편이다!'],
  open: { form: 'scatter', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'summon', type: 'm_merman', n: [1, 1, 2, 2], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'sha', 'cav'] } },
  ride: [{ txt: '인어가 젖은 적의 발목을 잡는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }] },
         { txt: '인어의 노래가 생기를 빨아 우리 편을 고친다', eff: [{ t: 'dmg', m: 0.4, by: 'sha', type: 'magic', share: 0.6 }] },
         { txt: '악! 인어가 하나씩 더 올라온다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 16, k: 0.55, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'dr', v: [4, 6, 8, 10] }, { to: 'mar', k: 'drain', v: [3, 4, 5, 6] }], fl: '악! 해병은 준 피해만큼 낫고, 사교는 덜 아프다는 것이다!' }
});


A('cle+fly+mag', {
  name: '축지법', names: ['한 걸음 접기', '땅 접어 걷기', '천 리 축지', '땅을 접은 한나절'],
  fl: '법사가 시간을 늦추고 승려가 땅을 접는다. 거리는 없다.',
  order: ['mag', 'fly', 'cle'], ph: { mag: 'frost', fly: 'gale', cle: 'flurry' },
  say: { mag: '시간은 제가 늦출게요', fly: '바람은 발밑에 깔아 줄게', cle: '한 걸음이면 되고요' },
  shout: ['땅을 접어라', '한 걸음에 셋', '천 리가 한 걸음', '땅이 접혔다'],
  open: { form: 'stack', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'chain', n: 6, gap: 0.13 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'cle', stat: 'mix' }, { t: 'status', s: 'slow', dur: [6, 8, 10, 12], by: 'mag' }, { t: 'gauge', v: [-15, -20, -25, -30], by: 'mag' }],
    fx: { shape: 'nova', parts: 'rune', motif: ['cle', 'fly', 'mag'] } },
  ride: [{ txt: '마지막 걸음 뒤 승려의 게이지 +50', eff: [{ t: 'gauge', v: 50, to: 'self', by: 'cle' }] },
         { txt: '느려진 적에게 비병이 바람을 꽂는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'slow', vx: 1.4 }] },
         { txt: '한나절: 셋의 신속 +35% (12초)', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 12, to: 'ally', r: 6, by: 'mag' }] }],
  pas: { mods: [{ to: 'cle', k: 'spd', v: [3, 4, 6, 8] }, { to: 'all', k: 'vs', s: 'slow', v: [3, 4, 6, 8] }], fl: '승려는 발이 빠르고, 셋은 느려진 적을 더 아프게 친다.' }
});


A('cle+fly+sha', {
  name: '천장', names: ['맴돌기', '독수리 공양', '천장 의식', '구천에 올린 넋'],
  fl: '땅에 묻지 않는다. 하늘이 데려간다.',
  order: ['cle', 'sha', 'fly'], ph: { cle: 'stance', sha: 'supper', fly: 'gale' },
  say: { cle: '경 한 줄 외고요', sha: '무덤보다 하늘이 낫군', fly: '구름 위까지 모신다' },
  shout: ['돌아라', '날개가 거둔다', '하늘이 데려간다', '구천까지 올려라'],
  open: { form: 'scatter', cut: 'tri', snd: 'swoosh' },
  fin: { by: 'sha', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'sha', type: 'magic', share: [0.4, 0.5, 0.6, 0.7] }, { t: 'dmg', m: [0.4, 0.5, 0.6, 0.7], by: 'fly', drain: 0.5 }],
    fx: { shape: 'spiral', parts: 'feather', motif: ['fly', 'sha', 'cle'] } },
  ride: [{ txt: '넋이 빠진 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '승려가 경을 외며 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 1.0, by: 'cle' }] },
         { txt: '구천: 체력 15% 아래의 적은 넋을 거둔다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'drain', v: [3, 4, 5, 6] }, { to: 'all', k: 'exec', v: [4, 6, 8, 10] }], fl: '비병은 준 피해만큼 낫고, 셋은 다 된 적을 놓치지 않는다.' }
});


A('cle+mag+mar', {
  name: '폭포', names: ['찬물 한 바가지', '폭포 수련', '천 길 폭포', '거꾸로 선 폭포'],
  fl: '악! 맞으면서 씻는다는 것이다! 수련은 원래 그렇다!',
  order: ['mag', 'mar', 'cle'], ph: { mag: 'meteor', mar: 'warcry', cle: 'stance' },
  say: { mag: '물은 위에서 떨어져요', mar: '악! 찬물 샤워라는 것이다!', cle: '일단 한 대 맞고요' },
  shout: ['악! 찬물이다!', '악! 폭포 밑으로!', '악! 천 길을 버틴다!', '악! 폭포가 거꾸로 선다!'],
  open: { form: 'stack', cut: 'tri', snd: 'buff' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.17 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'mag', type: 'magic' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }, { t: 'aura', r: 3, m: [0.5, 0.6, 0.7, 0.8], by: 'cle' }],
    fx: { shape: 'pillar', parts: 'foam', motif: ['mag', 'mar', 'cle'] } },
  ride: [{ txt: '물을 맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '수련한 셋의 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'cle' }] },
         { txt: '악! 거꾸로 선 폭포가 적을 밀어 올린다!', eff: [{ t: 'knockc', n: 2 }] }],
  pas: { mods: [{ to: 'cle', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'mar', k: 'purge', v: [12, 10, 8, 6] }], fl: '악! 승려는 조금씩 낫고, 해병은 몸에 붙은 것을 씻어 낸다!' }
});


A('cle+mag+sha', {
  name: '금서', names: ['책갈피 꽂기', '금서 열람', '제한 구역 봉인진', '아무도 못 읽는 책'],
  fl: '열면 안 되는 책은 셋이서 연다. 덮는 건 승려다.',
  order: ['mag', 'sha', 'cle'], ph: { mag: 'bolt', sha: 'veil', cle: 'palm' },
  say: { mag: '제한 구역 책이에요', sha: '책장에서 무덤 냄새가', cle: '덮는 건 제가 하죠' },
  shout: ['책을 펴라', '금서를 읽어라', '봉인이 선다', '이 장은 아무도 못 읽는다'],
  open: { form: 'surround', cut: 'mirror', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic' }, { t: 'buff', s: 'def', p: [-15, -20, -20, -25], dur: 10, by: 'sha' }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'sha', type: 'magic' }, { t: 'gauge', v: -10, by: 'cle' }],
    fx: { shape: 'gate', parts: 'rune', motif: ['mag', 'sha', 'cle'] } },
  ride: [{ txt: '봉인 안의 적은 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '책장이 넘어갈 때마다 주문이 곁의 적에게 옮겨 간다', pulse: [{ t: 'chain', n: 2, r: 3, m: 0.3, by: 'mag', type: 'magic' }] },
         { txt: '마지막 장: 셋의 공격 +20%, 상태 이상을 걷는다', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 5, by: 'cle' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] }],
  pas: { mods: [{ to: 'mag', k: 'crit', v: [4, 6, 8, 10] }, { to: 'sha', k: 'hit', s: 'poison', v: [8, 10, 12, 15] }], fl: '법사는 더 자주 치명타, 사교의 평타는 중독을 건다.' }
});


A('cle+mar+pike', {
  name: '불침번', names: ['수하', '암구호', '철야 초소', '잠 안 자는 초소'],
  fl: '악! 졸면 맞는다는 것이다! 승려는 원래 맞는다!',
  order: ['pike', 'mar', 'cle'], ph: { pike: 'gate', mar: 'warcry', cle: 'stance' },
  say: { pike: '근무 교대 없다', mar: '악! 누구냐! 암구호!', cle: '명상 중이었어요' },
  shout: ['악! 누구냐!', '악! 암구호 대라!', '악! 철야라는 것이다!', '악! 이 초소는 안 잔다!'],
  open: { form: 'line', cut: 'stack', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'echo', delay: 1.2, k2: 0.6 }, mech: 'taunt',
    eff: [{ t: 'taunt', to: 'foe', r: 4, dur: [5, 6, 7, 8], by: 'mar' }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'pike' }, { t: 'buff', s: 'ctr', p: [50, 60, 70, 80], dur: 10, to: 'ally', r: 3, by: 'cle' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['pike', 'mar', 'cle'] } },
  ride: [{ txt: '악! 수하에 걸린 적은 표식이다! (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mar' }] },
         { txt: '졸던 승려가 깬다: 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 0.9, by: 'cle' }] },
         { txt: '악! 침입자는 빗장에 걸린다! (둔화, 게이지 −40)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -40, by: 'pike' }] }],
  pas: { mods: [{ to: 'cle', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'mar', k: 'near', v: [4, 6, 8, 10] }], fl: '악! 승려를 친 적은 되맞고, 해병은 동료 곁에서 버틴다!' }
});

A('cle+pike+sha', {
  name: '바둑', names: ['단수', '축으로 몰기', '대마 잡기', '신의 한 수'],
  fl: '활로를 막으면 돌은 들어낸다. 사교는 사석을 모은다.',
  order: ['cle', 'pike', 'sha'], ph: { cle: 'palm', pike: 'bar', sha: 'supper' },
  say: { cle: '한 수 두고요', pike: '활로는 내가 막는다', sha: '죽은 돌은 내가 거둔다' },
  shout: ['단수!', '축이다', '대마도 죽는다', '신의 한 수'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'sha', type: 'magic' }, { t: 'exec', p: [0.12, 0.14, 0.16, 0.2], by: 'sha' }],
    fx: { shape: 'bloom', parts: 'ink', motif: ['sha', 'cle', 'pike'] } },
  ride: [{ txt: '활로가 막힌 적은 둔화', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '정석대로: 우리 편 상태 이상이 걷힌다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] },
         { txt: '집이 생긴다: 둘레 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.0, dur: 14, to: 'ally', r: 4, by: 'cle' }] }],
  pas: { mods: [{ to: 'pike', k: 'exec', v: [5, 7, 9, 11] }, { to: 'cle', k: 'heal', v: [4, 6, 8, 10] }], fl: '창병은 숨이 다한 적을 놓치지 않고, 승려는 더 잘 낫는다.' }
});


A('fly+inf+mag', {
  name: '도미노', names: ['첫 패 밀기', '하나가 넘어지면', '줄줄이 넘어뜨리기', '끝까지 넘어가는 패'],
  fl: '첫 놈만 밀면 된다. 나머지는 알아서 넘어진다.',
  order: ['mag', 'inf', 'fly'], ph: { mag: 'bolt', inf: 'ram', fly: 'stoop' },
  say: { mag: '넘어지는 순서는 책에 나와요', inf: '첫 패는 내가 민다', fly: '위에서 톡 건드릴게' },
  shout: ['밀어라', '하나가 넘어지면', '줄줄이 넘어간다', '세상 끝까지 넘어간다'],
  open: { form: 'stay', cut: 'burst', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [1, 2, 2, 2], time: { k: 'echo', delay: 1.1, k2: 0.6 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'inf' }, { t: 'chain', n: [1, 1, 2, 2], r: 3, m: [0.4, 0.5, 0.6, 0.7], by: 'mag', type: 'magic' }, { t: 'gauge', v: -15, by: 'inf' }],
    fx: { shape: 'mirror', parts: 'dust', motif: ['inf', 'mag', 'fly'] } },
  ride: [{ txt: '넘어진 패가 맞은 적을 한 칸 민다', eff: [{ t: 'knock', n: 1, by: 'inf' }] },
         { txt: '셋은 넘어지지 않는다: 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '마지막 패: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'mag' }] }],
  pas: { mods: [{ to: 'inf', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'spd', v: [3, 4, 5, 6] }], fl: '보병의 첫 밀기는 자주 급소에 들고, 법사는 손이 빠르다.' }
});


A('fly+inf+mon', {
  name: '응원단', names: ['박수 세 번', '응원가', '파도타기 응원', '온 판이 일어선 응원'],
  fl: '목이 쉬도록 외치면 발이 빨라진다. 신관이 제일 크다.',
  order: ['mon', 'inf', 'fly'], ph: { mon: 'lantern', inf: 'wall', fly: 'canopy' },
  say: { mon: '마음을 불태우십시오', inf: '응원은 앞줄부터다', fly: '꽃가루는 위에서 뿌린다' },
  shout: ['박수!', '목청을 높여라', '파도를 타라', '온 판이 일어선다'],
  open: { form: 'stay', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 6, gap: 1.5 }, mech: 'haste',
    eff: [{ t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'fly' }, { t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'mon', type: 'holy' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'mon', type: 'holy' }, { t: 'gauge', v: -6, by: 'inf' }],
    fx: { shape: 'spiral', parts: 'petal', motif: ['mon', 'fly', 'inf'] } },
  ride: [{ txt: '응원이 이어지는 동안 우리 편 게이지가 박자마다 +8', pulse: [{ t: 'gauge', v: 8, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '보병이 앞줄에서 버틴다: 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '온 판이 일어선다: 기가 꺾인 적에게 표식', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'fly' }] }],
  pas: { mods: [{ to: 'all', k: 'gain', v: [4, 6, 8, 10] }, { to: 'mon', k: 'heal', v: [5, 7, 9, 11] }], fl: '응원 덕에 삼합 게이지가 빨리 차고, 신관은 더 잘 낫는다.' }
});


A('fly+inf+pike', {
  name: '성가퀴', names: ['돌 굴리기', '사다리 걷어차기', '성가퀴 낙석', '함락을 모르는 성'],
  fl: '성벽 위에서는 높은 쪽이 이긴다. 셋은 다 높다.',
  order: ['inf', 'pike', 'fly'], ph: { inf: 'wall', pike: 'bar', fly: 'gale' },
  say: { inf: '앞은 내가 선다', pike: '사다리는 교대로 민다', fly: '높은 데는 내 자리야' },
  shout: ['돌 굴려라', '사다리를 차라', '성가퀴에서 쏟아라', '이 성은 높다'],
  open: { form: 'line', cut: 'row', snd: 'warn' },
  fin: { by: 'fly', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.0 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.6, 1.9, 2.3, 2.7], by: 'fly' }, { t: 'gauge', v: -25, by: 'pike' }, { t: 'knockc', n: [1, 2, 2, 2] }],
    fx: { shape: 'rain', parts: 'dust', motif: ['fly', 'inf', 'pike'] } },
  ride: [{ txt: '돌에 깔린 적은 둔화', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '밀려난 적을 보병이 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '창병이 성벽 앞에서 되찌른다 (붙어 때린 적 70%)', eff: [{ t: 'buff', s: 'ctr', p: 70, dur: 12, to: 'ally', r: 3, by: 'pike' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 8, 10, 12], dur: 10 }, { to: 'inf', k: 'dr', v: [3, 5, 6, 8] }], fl: '비병은 싸움이 붙은 첫 10초가 매섭고, 보병은 덜 아프다.' }
});


A('fly+mag+sha', {
  name: '일식', names: ['해 가리기', '한낮의 그늘', '개기 일식', '해가 진 정오'],
  fl: '해를 가리면 그림자가 선다. 셋의 그림자도.',
  order: ['mag', 'fly', 'sha'], ph: { mag: 'meteor', fly: 'canopy', sha: 'veil' },
  say: { mag: '오늘 정오예요. 책에 나와요', fly: '해 앞까지 올라간다', sha: '그늘이 무덤보다 낫군' },
  shout: ['해를 가려라', '그늘이 내린다', '해가 사라진다', '정오에 밤이 온다'],
  open: { form: 'scatter', cut: 'mirror', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.4 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'sha', type: 'magic' }, { t: 'buff', s: 'atk', p: [-10, -15, -15, -20], dur: 10, by: 'sha' }, { t: 'clone', n: 1, dur: [8, 10, 12, 14], k: [0.35, 0.4, 0.45, 0.5] }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'mag', 'fly'] } },
  ride: [{ txt: '그늘 속 적은 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '그늘에서 비병이 내리꽂는다 (중독에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'poison', vx: 1.4 }] },
         { txt: '해가 진 자리에 어둠이 고인다 (밟으면 다친다)', eff: [{ t: 'hazard', k: 'dark', dur: 5, p: 3, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'crit', v: [3, 5, 6, 8] }, { to: 'sha', k: 'vs', s: 'poison', v: [4, 6, 8, 10] }], fl: '비병은 그늘에서 급소를 노리고, 사교는 중독된 적에게 세다.' }
});


A('fly+mon+sha', {
  name: '술래잡기', names: ['꼭꼭 숨어라', '술래 정하기', '귀신 술래', '술래는 영영 너다'],
  fl: '잡히면 술래가 바뀐다. 이번 술래는 적이다.',
  order: ['mon', 'sha', 'fly'], ph: { mon: 'lamp', sha: 'veil', fly: 'stoop' },
  say: { mon: '불 끄면 숨는 겁니다', sha: '숨는 건 망자가 잘하지', fly: '나는 술래 안 해' },
  shout: ['모여라', '숨어라', '찾았다!', '이제 네가 술래다'],
  open: { form: 'surround', cut: 'diag', snd: 'warn' },
  fin: { by: 'fly', at: 'foe', area: 'all', time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.0, 1.25, 1.5, 1.75], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 6, p: 2, by: 'mon' }, { t: 'swap', by: 'fly' }],
    fx: { shape: 'orbit', parts: 'spark', motif: ['mon', 'sha', 'fly'] } },
  ride: [{ txt: '술래가 된 적은 헤맨다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '술래는 비병만 쫓는다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'fly' }] },
         { txt: '술래 벌칙: 적의 게이지를 빼앗아 나눈다', eff: [{ t: 'steal', v: 20, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'killg', v: [3, 4, 5, 6] }, { to: 'all', k: 'vs', s: 'curse', v: [3, 5, 7, 9] }], fl: '비병이 잡을 때마다 게이지가 차고, 셋은 헤매는(약해진) 적을 더 친다.' }
});


A('inf+mar+mon', {
  name: '성게', names: ['가시 세우기', '성게 방진', '물속 고슴도치', '건드리면 따끔하다'],
  fl: '악! 셋이 등을 맞대고 가시를 세운다는 것이다!',
  order: ['inf', 'mon', 'mar'], ph: { inf: 'wall', mon: 'lantern', mar: 'warcry' },
  say: { inf: '등은 맡긴다. 앞은 내가 선다', mon: '가시 끝에 불을 붙입니다', mar: '악! 등 맞대라!' },
  shout: ['악! 가시 세워!', '악! 성게 방진!', '악! 건드리지 마라!', '악! 만지면 따끔하다는 것이다!'],
  open: { form: 'stack', cut: 'row', snd: 'bossIn' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'mar' }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }, { t: 'buff', s: 'ctr', p: [60, 70, 80, 90], dur: 12, to: 'ally', r: 3, by: 'inf' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'tide', parts: 'spark', motif: ['inf', 'mar', 'mon'] } },
  ride: [{ txt: '가시 끝의 불빛: 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'mon' }] },
         { txt: '악! 따끔한 만큼 기합! 우리 편 게이지 +30!', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 5, by: 'mar' }] },
         { txt: '악! 가시가 튀어 나간다! 두 칸 더 밀어낸다!', eff: [{ t: 'knockc', n: 2 }] }],
  pas: { mods: [{ to: 'all', k: 'near', v: [3, 4, 5, 7] }, { to: 'mar', k: 'shd', v: [5, 7, 9, 11] }], fl: '악! 셋이 등을 맞대면 덜 아프고, 해병은 첫머리에 보호막을 두른다!' }
});


A('inf+mar+sha', {
  name: '살아났다', names: ['전기 충격', '한밤의 수술대', '천둥 치는 실험실', '살아 있다, 살아 있어'],
  fl: '악! 발전기는 해병이 돌리고, 수술은 사교가 한다는 것이다!',
  order: ['sha', 'inf', 'mar'], ph: { sha: 'supper', inf: 'wall', mar: 'warcry' },
  say: { sha: '무덤보다 여기가 낫군', inf: '수술대는 내가 붙든다', mar: '악! 발전기 돌린다는 것이다!' },
  shout: ['악! 전기 넣어라!', '악! 한 번 더 충격!', '악! 천둥을 받아라!', '악! 살아 있다는 것이다!'],
  open: { form: 'stack', cut: 'tri', snd: 'ultReady' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.3, 0.35, 0.4, 0.45], m: [1.4, 1.8, 2.2, 2.6], f: [0.1, 0.12, 0.15, 0.18], by: 'sha' }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar' }, { t: 'buff', s: 'atk', p: [15, 20, 25, 30], dur: 12, to: 'ally', r: 5, by: 'mar' }],
    fx: { shape: 'crack', parts: 'spark', motif: ['sha', 'mar', 'inf'] } },
  ride: [{ txt: '악! 깨어난 이를 보병이 지킨다! (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }] },
         { txt: '악! 남은 전기가 적을 지진다! (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'sha' }] },
         { txt: '악! 꿰맨 몸은 안 쓰러진다! 셋이 8초 버틴다!', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'mar', k: 'guard', v: [1, 1, 1, 1] }, { to: 'all', k: 'regen', v: [0.5, 1, 1.5, 2] }], fl: '악! 해병은 싸움마다 한 번 다시 일어서고, 셋은 조금씩 낫는다!' }
});


A('inf+mon+pike', {
  name: '성역', names: ['문단속', '불 밝힌 성소', '십자 성역', '꺼지지 않는 성소'],
  fl: '빗장 안은 성소다. 들어온 것은 탄다.',
  order: ['pike', 'inf', 'mon'], ph: { pike: 'gate', inf: 'ram', mon: 'dawn' },
  say: { pike: '오늘 밤 근무는 나다', inf: '문 앞은 내가 선다', mon: '마음을 불태우십시오' },
  shout: ['문을 걸어라', '성소에 불을 켜라', '십자가 타오른다', '이 안은 밤이 없다'],
  open: { form: 'surround', cut: 'row', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 6, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 4, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'mon', type: 'holy' }, { t: 'aura', r: 3, m: [0.25, 0.3, 0.35, 0.4], to: 'ally', by: 'mon' }],
    fx: { shape: 'cross', parts: 'ember', motif: ['mon', 'pike', 'inf'] } },
  ride: [{ txt: '성역에 들어선 적은 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 3, by: 'pike' }] },
         { txt: '성소의 불: 맞은 적에게 화상', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '꺼지지 않는 성소: 박자마다 우리 편 상태 이상을 걷는다', pulse: [{ t: 'cleanse', to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'pike', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mon', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '창병은 싸움이 붙으면 보호막을 두르고, 신관은 조금씩 낫는다.' }
});


A('mag+mar+mon', {
  name: '화공선', names: ['불쏘시개', '화공선', '적벽의 밤', '동남풍 불바다'],
  fl: '악! 바람은 법사가, 불은 신관이, 배는 해병이 민다!',
  order: ['mag', 'mon', 'mar'], ph: { mag: 'meteor', mon: 'lamp', mar: 'landing' },
  say: { mag: '바람이 바뀌어요. 책에 나와요', mon: '마음과 배를 불태우십시오', mar: '악! 불배 돌격이라는 것이다!' },
  shout: ['악! 불붙여라!', '악! 화공선 띄워라!', '악! 적벽이 탄다!', '악! 동남풍이 분다는 것이다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'chain', n: 5, gap: 0.2 }, mech: 'detonate',
    eff: [{ t: 'detonate', m: [0.55, 0.65, 0.75, 0.85], by: 'mag', type: 'magic' }, { t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'chase', parts: 'ember', motif: ['mar', 'mon', 'mag'] } },
  ride: [{ txt: '연기에 갇힌 적은 게이지가 깎인다', eff: [{ t: 'gauge', v: -35, by: 'mag' }] },
         { txt: '악! 불길을 뚫고 나온다! 우리 편 공격 +20%!', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'mar' }] },
         { txt: '악! 동남풍이다! 지나간 자리가 불바다다!', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] }],
  pas: { mods: [{ to: 'mar', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }, { to: 'mag', k: 'boss', v: [4, 6, 8, 10] }], fl: '악! 해병의 평타가 불을 붙이고, 법사는 큰 배(보스)에 세다!' }
});


A('mag+pike+sha', {
  name: '거미줄', names: ['실 뽑기', '끈끈한 실', '독거미 둥지', '하늘까지 친 거미줄'],
  fl: '줄은 창병이 걸고, 서리는 법사가, 독은 사교가 바른다.',
  order: ['pike', 'mag', 'sha'], ph: { pike: 'bar', mag: 'frost', sha: 'veil' },
  say: { pike: '줄은 빗장처럼 건다', mag: '서리 낀 줄은 안 끊겨요', sha: '둥지가 무덤보다 낫군' },
  shout: ['줄을 쳐라', '걸렸다', '둥지로 끌어라', '하늘까지 거미줄이다'],
  open: { form: 'surround', cut: 'stack', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.6, 1.9, 2.3, 2.7], by: 'pike' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'mag' }, { t: 'pullc', n: 1 }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'pike', 'mag'] } },
  ride: [{ txt: '걸린 적은 독에 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '거미가 줄을 당겨 한 칸 더 모은다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '하늘까지 친 줄: 둔화된 적에게 법사가 1.5배', eff: [{ t: 'dmg', m: 0.8, by: 'mag', type: 'magic', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'sha', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'mag', k: 'dr', v: [3, 5, 6, 8] }], fl: '사교는 줄에 걸린(둔화된) 적에게 세고, 법사는 덜 아프다.' }
});


A('mar+mon+sha', {
  name: '해파리', names: ['해파리 한 마리', '해파리 떼', '빛나는 물결', '밤바다가 통째로 쏜다'],
  fl: '악! 물결 따라 퍼지며 쏘고, 쏜 만큼 가져온다는 것이다!',
  order: ['mon', 'mar', 'sha'], ph: { mon: 'lantern', mar: 'landing', sha: 'supper' },
  say: { mon: '불빛은 해파리가 듭니다', mar: '악! 해파리 주의!', sha: '물속도 무덤보다 낫군' },
  shout: ['악! 해파리다!', '악! 떼로 온다!', '악! 물결이 빛난다!', '악! 바다가 통째로 쏜다!'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'sha', type: 'magic', share: [0.3, 0.35, 0.4, 0.45] }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }, { t: 'mend', r: 6, m: [0.6, 0.7, 0.8, 1.0], by: 'mon' }],
    fx: { shape: 'mirror', parts: 'foam', motif: ['mon', 'sha', 'mar'] } },
  ride: [{ txt: '쏘인 적은 화끈거린다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '악! 빛나는 물결이 우리 편 상태 이상을 거둔다!', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] },
         { txt: '밤바다: 쓰러져 가는 우리 편을 일으킨다', eff: [{ t: 'revive', p: 0.3, m: 1.4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'drain', v: [3, 4, 5, 6] }, { to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '악! 신관은 쏜 만큼 낫고, 해병은 조금씩 낫는다!' }
});
})();

;document.getElementById('firstLight').parts++;
