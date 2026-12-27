// 전민 — 삼합 (세 병과의 합): 출전 셋(맹주 + 가주 둘)이 이루는 병과 세 짝마다 「삼합기」 하나와 「삼합 효과」 하나.
//   10병과에서 셋을 고르는 짝은 120. 내용(이름 · 차례 · 끝수 · 효과)은 src/trio_data_*.js 가 DS.trioAdd 로 싣는다. 이 파일은 틀(엔진 · 화면 · 저장 · 검사)이다.
//
// ── 규칙 ──
//   열쇠: 세 병과(합일 · 윗길 · 옛 마스터는 제 집 병과 — DS.trioBase)를 가나다가 아닌 영문 key 순으로 늘어놓고 '+' 로 잇는다. 예 'arc+inf+pike'.
//   단계: 세 사람 단의 평균(내림) — 1~3 → 1단계, 4~6 → 2단계, 7~9 → 3단계, 10 → 4단계 (DS.trioStage).
//   삼합 게이지(0~100): 싸우는 동안 시간으로 차고(TRIO_CFG.charge 초에 가득), 세 사람이 때리고 맞을 때 더 찬다. 가득 차면 단추가 빛난다.
//     ★ 저절로 쓰지 않는다 (전체 자동이어도). 플레이어가 단추를 눌러야만 쓴다. 끝수가 칸을 고르는 짝(fin.at = 'pick')이면 한 번 더 눌러 칸을 고른다.
//     가득 찬 게이지는 줄지 않는다. 싸움이 끝나도 그대로 다음 싸움까지 간다 (들판은 같은 판, 시나리오 · 갱도 · 마지막 물결은 화면이 그 판의 값을 넘긴다 — 저장에는 남지 않는다).
//     쓸 수 있는 때: 셋이 모두 살아 있고(물러나 있지 않고) 싸움이 붙었고 가까이 적이 있다.
//   삼합기: 세 사람이 차례로 한 몫씩(제 병과의 몸짓 — 아래 VAR) → 셋이 함께 끝수(fin). 단계마다 이름 · 수치 · 덧효과(ride) · 연출이 커진다.
//     1단계: 빠른 세 몫. 2단계: 큰 알갱이 · 화면 물듦. 3단계: 세 초상이 지나가는 짧은 띠(1초 · 싸움은 멈추지 않는다). 4단계: 화면 가득 끝수 — 흔들림 · 빛 · 이름판.
//   삼합 효과: 그 셋이 출전해 있는 동안 늘 (작다 · 단계마다 조금씩). 출전이 바뀌면 걷힌다.
//   없는 판: 연무장 · 무술대회 · 온라인 대결(arena.js 는 부르지 않는다), 마을. 있는 판: 들판 · 시나리오 · 갱도 · 다음 세대의 장 · 마지막 물결 · 30번 마지막 싸움. 적(보스 포함)은 쓰지 않고 따로 피하지도 않는다.
//   엔진 시간 · 엔진 난수만 쓴다 (봇 · 시험이 같은 씨앗이면 같은 판).
//
// ── 내용 표 (DS.trioAdd(key, entry)) ── 「n4」 = 단계마다 값 [1단계, 2단계, 3단계, 4단계]. 효과 칸의 아무 숫자 칸이나 n4 로 적으면 단계를 따른다.
//   name   : 짝의 이름 (2~6자). 삼합 효과의 이름이기도 하다. 예 '창벽'
//   names  : 삼합기 이름 넷 [1단계 … 4단계] (각 2~12자). 한 이야기처럼 커져야 한다. 같은 낱말을 다른 짝과 겹쳐 쓰지 않는다(검사가 센다).
//   fl     : 한 줄 내력 (40자 안)
//   order  : 세 몫의 차례 [병과, 병과, 병과] — 셋의 순열
//   ph     : { 병과: 몸짓 } — 몸짓 이름은 아래 VAR (병과마다 셋)
//   say    : { 병과: 그 몫을 할 때 한마디 (16자 안) } (없어도 된다 · 해병은 해병 말투)
//   shout  : 끝수의 외침 [n4 글] (18자 안)
//   open   : { form: 몸가짐(FORMS), cut: 띠의 꼴(CUTS), snd: 소리(SNDS) } — 시작의 개성
//   fin    : 끝수
//     by    : 끝수를 맡는 병과 (그 사람의 능력치로 친다 · 효과마다 e.by 로 바꿀 수 있다 · 'all' 이면 셋이 모두 그 효과를 한 번씩)
//     at    : 'foe'(가장 붐비는 적 · 기본) | 'boss'(보스가 있으면 보스) | 'self'(맡은 이 자리) | 'team'(셋의 가운데) | 'pick'(플레이어가 칸을 누른다)
//     area  : AREAS — 'dia'(마름모 r) | 'ring'(r 칸 테) | 'cross'(십자 r+1) | 'line'(맡은 이에서 가운데로 2r+2 칸) | 'wall'(가로막는 줄 2r+1 × 2) | 'multi'(적 n) | 'all'(가까운 적 모두)
//     r     : n4 반지름 · n : multi 의 수
//     time  : { k: TIMES, n, gap, delay, dur, k2 } — 박자의 꼴 (한 방 · 잔매 · 튕김 · 늦은 폭발 · 끌고 내려침 · 남는 자리 · 물결 · 안으로 · 쓸기 · 메아리)
//     mech  : MECHS 하나 — 끝수의 주된 수 (검사 · 표가 읽는다. 효과 목록과 맞게)
//     eff   : 효과 목록 — 엔진의 효과(dmg · heal · buff · status · gauge · knock · pull · taunt · cleanse · chain · hazard · summon …) + 이 파일의 효과(TEFF: pullc · knockc · exec · steal · guard · swap · clone · revive · detonate)
//             효과의 to: 'ally' | 'self' | 'foe' 는 엔진 그대로 (맡은 이 둘레). by: 병과 | 'all'
//     pulse : time.k = 'field' 일 때 박자마다의 효과
//     fx    : { shape: SHAPES, parts: 알갱이 빛(PARTS), motif: [병과, …] (그 병과의 그림 조각 — 기본은 셋), sky: 물듦 빛 }
//   ride   : [2단계 덧, 3단계 덧, 4단계 덧] — 각 { txt: 화면 글(40자 안), eff: [...] , pulse?: [...] }. 그 단계부터 끝수에 더해진다 (쌓인다)
//   pas    : 삼합 효과 { mods: [{ to: 'all' | 병과 | 'kin', k: PAS 의 열쇠, v: n4, s?: 상태(vs · hit), dur? }], fl?: 한 줄 }  — 두 짝이 같은 꼴(to · k · s 의 묶음)을 지니지 않는다
// 검사: DS.trioCheck() → 문제 목록 (빈 배열이면 좋다). DS.trioTable() → 짝마다 꼴 · 박자 · 수 · 효과 꼴 표 (쓰지 않은 값도). 없는 짝은 DS.trioEntry 가 세 병과의 기본으로 지어 준다(fb: 1).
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
// 몸짓: 병과마다 셋 — [1 · 2단계 기술, 3 · 4단계 기술, 이름]. 기술의 표(겨눔 · 박자 · 연출)를 그대로 빌리고 수치만 pk 배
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
// 표 (검사 · 쓰는 사람이 고른다)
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
// 삼합 효과의 열쇠: [화면 글 (v = 값 · s = 상태 이름), 단위]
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
// 없는 짝: 세 병과의 첫 몸짓 · 이름 낱말로 지어 준다 (게임이 멈추지 않게)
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

// ───────── 기술 표: 몫 · 끝수 (쓸 때 만든다) ─────────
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

// ───────── 글 (화면 · 도움말 · 검사) ─────────
function pasLines(e, st) {
  return ((e.pas && e.pas.mods) || []).map(function (m) {
    var P = PAS[m.k]; if (!P) return '';
    var v = n4(m.v, st), who = m.to === 'all' || !m.to ? '셋 모두' : m.to === 'kin' ? '데려온 병사' : DS.trioClsName(m.to);
    if (m.k === 'rng' && !(v > 0)) return '';
    var t = P[0].replace('{v}', v).replace('{d}', m.dur || 10).replace('{s}', m.k === 'hit' ? (ST_HIT[m.s] || m.s) : (ST_NAME[m.s] || m.s || ''));
    return m.k === 'kin' || m.to === 'kin' ? t : who + ': ' + t;
  }).filter(Boolean);
}
// ── 2.12.2 쉬운 말 풀이: 효과 표를 읽어 「무엇을 하는지」 문장으로 (부대 탭 자세히 · 도움말 · 시험) ──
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

// ───────── 검사 ─────────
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
// 짝마다의 꼴 표 (글) — 다음 내용을 쓰는 사람이 겹치지 않는 값을 고른다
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

// ───────── 저장: save.trio = [발견한 열쇠 …] (처음 출전한 짝) ─────────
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
// 2.29.0 혼자 삼합: 11단은 하나가 되기 전 세 병과의 삼합을 혼자 쓴다 (출전한 11단 가운데 앞사람 하나)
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
// 출전에서 (화면 · 부대 탭): 맹주 + 출전한 가주 둘 → { key, st, avg, cls, ids } 또는 null
DS.trioOfSave = function (s) {
  if (!s || !s.chars || !DS.partyIds) return null;
  return DS.trioOfParty(s,DS.partyIds(s));
};
// 가상 편성은 실제 출전 명단을 고치거나 삼합을 발견 처리하지 않는다. 초월이 있으면 같은 순서로 먼저 고른다.
DS.trioOfParty = function (s, ids) {
  var cls = [], ts = [];
  var so = soloInParty(s,ids); if (so) return so;
  if (ids.length !== 3) return null;
  ids.forEach(function (id) { var ch = s.chars[id], b = ch && (id === +s.hero ? ch.ps : DS.bearer ? DS.bearer(s, ch, 1) : null), L = b && DS.pL ? DS.pL(b) : ch ? ch.L : 1; cls.push(ch ? ch.cls : ''); ts.push(DS.tierOfL(L || 1)); });
  var key = DS.trioKey(cls); if (!key) return null;
  var avg = (ts[0] + ts[1] + ts[2]) / 3;
  return { key: key, st: DS.trioStage(avg), avg: avg, tiers: ts, cls: cls.map(DS.trioBase), ids: ids };
};

// ───────── 엔진 ─────────
var P = DS.Sim && DS.Sim.prototype; if (!P) return;
function dist(a, b) { return DS.fpDist ? DS.fpDist(a, b) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function md(x, y, v) { var bw = v.fw || 1, bh = v.fh || 1; return Math.max(0, v.x - x, x - (v.x + bw - 1)) + Math.max(0, v.y - y, y - (v.y + bh - 1)); }
// 싸움 앞에 단다 (화면 · 봇 · 물결). s 가 있으면 출전 셋(DS.partyIds), 없으면 판의 지휘관 셋. o.g = 넘겨받은 게이지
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
// 단계 · 삼합 효과를 다시 맞춘다 (0.25초마다 · 화면이 판을 다시 세우면 곧바로)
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
// 계산 덧 (engine.js calc 가 부른다)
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
// 평타가 맞은 뒤 (engine.js attack): 맞힌 상태 · 흡혈
P.trioHit = function (u, v, dmg) {
  var a = u.trP; if (!a) return;
  if (a.hit && !v.dead && this.rand() < a.hit.p) this.addStatus(v, a.hit.s, a.hit.dur, a.hit.s === 'mark' ? 15 : a.hit.s === 'burn' || a.hit.s === 'poison' ? 2 : 0, u.id);
  if (a.dn && !u.dead) this.leech(u, dmg * a.dn);
};
// 맞을 때: 게이지 · 버팀 · 되돌림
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
// 지금 쓸 수 있는가: '' 이면 쓸 수 있다, 아니면 까닭 열쇠 (TRIO_TXT.why)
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
// 가장 붐비는 적 자리 (보스는 둘로 센다)
P.trioCluster = function (ref) {
  var fs = this.trioFoes().filter(function (f) { return f.aggro; }), best = null, bs = -1, self = this;
  if (ref) fs = fs.filter(function (f) { return md(ref.x, ref.y, f) <= CFG.near + 3; });
  fs.forEach(function (f) { var s = 0; fs.forEach(function (g) { if (dist(f, g) <= 2) s += g.role === 'boss' ? 2 : 1; }); s -= (ref ? md(ref.x, ref.y, f) * 0.05 : 0); if (s > bs) { bs = s; best = f; } });
  if (!best) return null;
  var t = DS.fpNear ? DS.fpNear(best, ref ? ref.x : best.x, ref ? ref.y : best.y) : best;
  return { x: t.x, y: t.y, u: best };
};
// 쓴다 (단추 · 봇 · 시험). o = { x, y } (고른 칸) 또는 { focus } (겨눈 적의 id). 돌려주는 것: true 또는 까닭 열쇠
P.trioFire = function (o) {
  var w = this.trioWhy(); if (w) return w;
  var T = this.tri, e = T.e, st = T.st, us = this.trioUnits();
  if (e.fin.at === 'pick' && !(o && o.x != null && this.inb(o.x, o.y))) return 'aim';
  // 놓는 순간 사라진 적이면 게이지를 남긴다. 발동 뒤 사라진 경우는 끝수에서 다시 고른다.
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
// 몸가짐: 첫 몫 앞에 셋이 자리를 잡는다 (가까운 빈 칸으로 뛰어든다 — 몫이 닿게)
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
// 몫 하나의 겨눔: 닿지 않으면 가까이 뛰어든다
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
// 끝수 칸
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
// 이 파일의 효과 (끝수에서만)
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
      // 끌어 온 적을 비어 있는 한가운데까지 당기면 다음 박자가 전부 빗나간다.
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
// 틱 (engine.js tick 이 부른다)
P.trioTick = function (dt) {
  var T = this.tri; if (!T) return;
  T.acc += dt; if (T.acc >= 0.25) { T.acc -= 0.25; this.trioSync(); }
  if (T.run) { this.trioStep(dt); return; }
  if (this.combat && T.g < 100) {
    T.g = Math.min(100, T.g + dt * 100 / CFG.charge * (T.gk || 1));
    if (T.g >= 100 && !T.rdy) { T.rdy = true; this.emit({ t: 'trioReady', key: T.key }); }
  }
};

// ───────── 화면 ─────────
// 도움말 · 부대 탭 글 (머리 없이도 읽는다 — 시험이 본다)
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
// 병과의 그림 조각 하나 (끝수에 섞는다). k = 단계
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
// ── 끝수의 꼴: start(c, e, K) — 끝수가 걸릴 때, hit(c, e, K) — 박자마다 ──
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
// ── 띠 · 이름판 ──
function sprOf(u) { try { var sp = DS.unitSprite(u), cv = DS.spriteCanvas(sp[0], sp[1], { hd: 1 }), c2 = document.createElement('canvas'), W = 64; c2.width = W; c2.height = W; var g = c2.getContext('2d'); g.imageSmoothingEnabled = false; var hh = W * cv.height / cv.width; g.drawImage(cv, 0, 0, cv.width, cv.height, 0, W - hh, W, hh); return c2; } catch (x) { return null; } }
function cut(e, sim) {
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.getElementById('triocut'); if (!el) { el = document.createElement('div'); el.id = 'triocut'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  var ord = e.order || [], top = document.getElementById('top');
  el.className = 'tc-' + (e.cut || 'row') + ' st' + e.st + (e.solo ? ' solo' : '');
  el.innerHTML = '<div class="tcb"><span class="tcp">' + ord.map(function (c, i) { return '<i class="tcf" style="--c:' + PAL[c][0] + ';--i:' + i + '"></i>'; }).join('') + '</span><span class="tct"><small>' + esc(TT.skill + ' · ' + e.title + ' · ' + (e.solo ? '혼자' : e.st + '단계')) + '</small><b>' + esc(e.name) + '</b><em>' + esc(e.shout || '') + '</em></span></div>';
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
// 2.28.3: 11단 필살기 — 삼합기 4단계보다 큰 판. 하나가 된 세 병과의 빛 · 화면 가운데 이름판 · 어둠 · 흔들림 · 빛 · 멈춤 (연출 예산 6)
DS.ascUltShow = function (u, id) {
  var g = G(), V = g && g.view, sim = g && g.sim, S = SK[id]; if (!V || !sim || !u || !S || !S.zk) return false;
  var cs = S.zk.split('+').map(function (c) { return DS.trioBase(c); }), P = cs.map(function (c) { return PAL[c] || PAL.inf; }), cine = !(g.save && g.save.opt && g.save.opt.cine === 'off');
  while (P.length < 3) P.push(PAL.inf);
  var A0 = DS.ASC && DS.ASC[S.zk], sg = document.getElementById('s-game');
  if (sg && cine) setTimeout(function () {
    var el = document.getElementById('trioplate'); if (!el) { el = document.createElement('div'); el.id = 'trioplate'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
    el.style.setProperty('--c1', P[0][0]); el.style.setProperty('--c2', P[1][0]); el.style.setProperty('--c3', P[2][0]);
    el.innerHTML = '<i class="tpr"></i><div class="tpb"><small>' + esc('11단 ' + (A0 ? A0.t : '') + ' · 필살기') + '</small><b>' + esc(S.name) + '</b>' + (S.fl ? '<em>' + esc(S.fl) + '</em>' : '') + '</div>';
    el.classList.remove('on', 'asc', 'calm'); void el.offsetWidth; if (calm()) el.classList.add('calm'); el.classList.add('asc', 'on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on', 'asc'); }, 2300);
  }, 320);
  if (cine && V.spotSet) V.spotSet({ id: u.id, dur: 2.4, want: 1.3 });
  if (!X || !X.Ctx) return true;
  var c = new X.Ctx(V, { sk: id, id: u.id, tiles: [[u.x, u.y]], from: [u.x, u.y] }, S, u, V.vu[u.id], 6); c.on = c.on || V.onScreen(u.x, u.y); c.mine = true;
  c.dim(2.6); c.wash(P[0][0], 0.15, 2.8); c.flash('#ffffff', 0.12); c.shake(0.4); c.light(u.x, u.y, 58, '#fff6d0', 0.95, 1.8); c.streak(18, -0.5, P[1][1], 0.8, 0.35);
  for (var i = 0; i < 3; i++) { c.ring(u.x, u.y, 16 + i * 12, P[i][0], { d: i * 0.1, dur: 0.7, w: 3 }); c.burst(u.x, u.y, [P[i][0], P[i][1], '#ffffff'], 14, { spd: 46, up: 26, life: 0.9 }); }
  cs.forEach(function (k, i) { var a = i / 3 * 6.2832 - 1.57; if (MOT[k]) MOT[k](c, u.x + Math.cos(a) * 1.6, u.y + Math.sin(a) * 1.1, 4, i); });
  setTimeout(function () { if (!V.vu[u.id]) return; c.shake(0.6); c.flash(P[2][1], 0.15); for (var j = 0; j < 3; j++) c.ring(u.x, u.y, 30 + j * 16, P[j][1], { d: j * 0.08, dur: 0.6, w: 2, inv: true }); if (!calm() && V.hitStop) V.hitStop(0.13); }, 520);
  A('bossIn'); return true;
};
// ── 단추 ──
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
// 전장을 눌렀다 (game.js onTap 이 먼저 묻는다): 겨누는 중이면 그 칸에 쓴다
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
// ── 엔진 사건 (game.js 가 넘긴다) ──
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
      if (st >= 4) { plate(e); c.dim(e.dur + 0.6); c.shake(0.2); A('bossIn'); }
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
// ── 부대 탭: 자세히 · 도감 ──
var TRH = false;      // 3.0.0: 「?」 쓰는 법
DS.trioOpen = function (parent) {
  var sh = U().sheet; if (!sh) return null;
  TRH = false;
  var o = sh('삼합', function () {
    var s = G().save, t = DS.trioOfSave(s), F = U().FOLD || {};
    if (!t) return '<p class="hint">' + esc(TT.why.none) + '</p><p class="trdx"><button class="btn" data-triodex="1">' + esc(TT.dex) + '</button></p>';
    var I = DS.trioInfo(t.key, t.st), e = I.e, PL = DS.trioPlain(t.key, t.st), li = function (x) { return '<li>' + esc(x) + '</li>'; };
    // 3.0.0: 글 벽 대신 한눈에. 누가 · 몇 단계 → 늘 붙는 효과 → 삼합기 순서 → 마무리. 쓰는 법은 「?」, 다음 단계는 접어 둔다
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
