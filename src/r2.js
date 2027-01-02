// 전민 2.17.0 「두 번째 길」 (r2): 2대째부터, 대를 열 때마다 아는 길과 두 번째 길 가운데 하나를 고른다.
//   두 번째 길 = 같은 땅 · 같은 싸움터를 지역마다 거꾸로 걷는다 (끝 판은 그대로 어스름의 문). 판마다 정해진 비틀기 하나 (weekly.js 의 DS.WK_TWIST 를 빌린다),
//   길목의 첫 무리는 숨어 있다가 뒤에서 온다, 적이 아는 길의 그 대보다 DS.R2.k 배 세다. 쓰러진 사람은 아는 길과 똑같이 돌아오지 않는다.
//   차례를 지역 안에서만 뒤집는 까닭: 평화 뒤에는 모두 1레벨이고 들판은 지역마다 레벨이 정해져 있다. 지역의 차례까지 바꾸면 1레벨 부대가 높은 들판의 입구 앞에 서야 한다.
//   적 레벨은 「자리」의 것 (n번째 걸음 = 아는 길 n번의 레벨 · 단), 지도 · 보스 · 적 종류는 그 판의 것 그대로.
//   저장: save.r2 = { ask: 물을 대, g: 두 번째 길을 걷는 대, c: { 판 번호: 1 }, hist: [{ g, n, fin(1 완주), y, king?(32화 승리로 일찍 마친 경우만 1) }] } — 없어도 된다 (DS.r2Fix). 옛 저장 · 1대째 · 걷던 대는 그대로 아는 길.
//   고르지 않으면 (봇 · 묻는 창을 못 본 판) 아는 길이고, 그때는 이 파일이 아무것도 바꾸지 않는다 (감싼 함수들이 원래 값을 그대로 돌려준다).
//   지면: 아는 길과 같다 (같은 판을 다시 · 들판에서 더 다지고). 대가 끊기면: 아는 길과 같이 장이 닫히고 1번부터 (DS.lapseRestart) — 두 번째 길은 거기서 끝난다 (hist 에 fin 0).
//   위쪽은 순수 함수 (봇 tools/bot.js BOTR2=1 이 같은 것을 부른다). 「── 화면」 아래는 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var R2 = DS.R2 = {
  k: 1.12,                // 적 세기: 아는 길의 그 대 배율 위에 (체력 · 공격 × k, 방어 · 마방 × √k — DS.enemySpec 의 diff)
  kx: {},                 // 자리(걸음)마다 덧곱 (봇으로 맞춘 것)
  up: 2,                  // 권장 · 반반 레벨에 더하는 몫 (화면의 권장 = 봇이 들어가는 레벨)
  upx: { 3: 4, 16: 2, 18: 8, 19: 4, 21: 6, 22: 8, 28: 4, 29: 2 },                // 자리마다 권장에 더 얹는 몫
  order: [2, 1, 4, 3, 7, 6, 5, 10, 9, 8, 13, 12, 11, 17, 16, 15, 14, 20, 19, 18, 26, 25, 24, 23, 22, 21, 29, 28, 27, 31, 30, 32],      // 걸음 → 판 번호 (지역 안에서 거꾸로)
  tw: { 1: 'thick', 2: 'fast', 3: 'rage', 4: 'noitem', 5: 'noult', 6: 'thick', 7: 'rage', 8: 'fast', 9: 'thick', 10: 'noult',
        11: 'fast', 12: 'twin', 13: 'noitem', 14: 'thick', 15: 'noult', 16: 'rage', 17: 'thick', 18: 'twin', 19: 'fast', 20: 'rage',
        21: 'noitem', 22: 'rage', 23: 'thick', 24: 'hero', 25: 'noitem', 26: 'fast', 27: 'twin', 28: 'noult', 29: 'hero', 30: 'rage', 31: 'fast', 32: 'thick' },
  twin: { 12: 'shara', 18: 'basil', 27: 'glacia' },      // 곁에 서는 둘째 보스 (같은 지역의 이웃 판 주인)
  twinHp: 0.6, twinAtk: 0.85,
  rage: 1.25, fast: 1.2, thick: 0.5, thickGuard: 3,      // 성난 적 · 빠른 적 · 많은 무리 (곁 무리는 많아야 thickGuard 마리 더)
  rearT: 20, rearNo: { 17: 1, 32: 1 },      // 숨은 무리: 길목의 첫 무리가 이만큼 뒤(초)에 우리 뒤에서 온다 (방어전 17번 · 마지막 싸움 30번은 빼고)
  heroT: 26, heroK: 0.7, heroCls: ['inf', 'pike', 'arc', 'mag', 'cav'],      // 이름 잃은 영웅: 그 판에 하나, 이만큼 뒤에
  rw: { merit: 300 }      // 끝까지 걸으면: 선 가문마다 가문 공훈
};
// 비틀기의 이름 · 설명: 주간 도전의 표와 같은 것은 그 글 그대로 (DS.WK_TWIST), 시나리오에 맞지 않는 설명만 여기서
var TWD = { twin: '보스 곁에 다른 보스가 하나 더 선다', hero: '싸우는 가운데 이름 잃은 영웅이 뒤에서 온다', thick: '무리가 절반 더 많다' };
var TW0 = { noitem: { n: '빈 가방', d: '약초와 마나초를 쓸 수 없다' }, rage: { n: '성난 적', d: '적의 공격이 25% 세다' }, fast: { n: '빠른 적', d: '적이 20% 더 자주 움직인다' }, noult: { n: '잠든 필살기', d: '필살기를 쓸 수 없다' }, twin: { n: '두 우두머리' }, hero: { n: '이름 잃은 영웅' }, thick: { n: '많은 무리' } };
DS.r2Twist = function (k) { var W = (DS.WK_TWIST && DS.WK_TWIST[k]) || TW0[k]; return W ? { k: k, n: W.n, d: TWD[k] || W.d } : null; };
// <ep SCN> 원고에서 온다 (tools/ep2src.js). 손으로 고치지 않는다
var R2_SCN = {
      1: '저쪽 방앗간에는 까만 물방울이 절반은 더 떨어진다. 불빛을 두 개씩 삼켰다.',
      2: '저쪽 밤은 발이 빠르다. 잠깐 한눈판 사이에 들판 절반이 밤이 되었다.',
      3: '산을 진 거인이 화가 났다. 누가 산꼭대기에 쓰레기를 버리고 갔다.',
      4: '배달부가 짐 검사를 한다. 약초는 못 들고 건넌다. 돌아올 때 돌려준단다.',
      5: '산이 한 발로 서서 숨을 참는다. 필살기를 외치면 산이 놀란다.',
      6: '문이 이만 개로 늘었다. 문을 열 때마다 두 배로 튀어나온다.',
      7: '사당 재판이 길어졌다. 두 머리 모두 점심을 못 먹어 화가 났다.',
      8: '저쪽 호수는 바람이 세다. 하얀 배들이 우리보다 먼저 와서 기다린다.',
      9: '섬이 어깨까지 가라앉았다. 물 밖으로 밀려 나온 것들이 절반은 더 많다.',
      10: '달이 못 위에서 잠들었다. 필살기는 쉿. 달이 깨면 물이 넘친다.',
      11: '폭발이 조금씩 움직인다. 멈춘 줄 알았던 것들이 빠르게 달려든다.',
      12: '둑의 금이 두 군데다. 하나는 사자가, 하나는 여왕전갈이 막고 섰다.',
      13: '저쪽 마루는 약 냄새만 맡아도 깬다. 가방은 문밖에 두고 들어간다.',
      14: '빈 벤치가 하나 더 늘었다. 자리를 맡아 둔 것들도 그만큼 늘었다.',
      15: '별 등불이 필살기를 지켜본다. 쓰려고 하면 눈을 더 크게 뜬다.',
      16: '갈대밭의 화살이 새것이다. 쏜 사람이 단단히 화가 났다.',
      17: '다리로 걸어오는 도시가 더 커졌다. 한 번에 절반씩 더 온다.',
      18: '도깨비가 심판을 데려왔다. 역무원 구렁이다. 심판도 샅바를 맸다.',
      19: '막차가 급행이 되었다. 타는 놈도 내리는 놈도 뛴다.',
      20: '시계탑 바늘이 뾰족해졌다. 종지기가 백 년을 갈았단다.',
      21: '온천의 김이 가방까지 얼렸다. 약초를 꺼내려면 봄까지 기다려야 한다.',
      22: '풀무쟁이가 화가 났다. 기관차가 이번에는 두 대다.',
      23: '거인들이 장날을 맞았다. 파리도 장날을 맞았다. 절반은 더 왔다.',
      24: '하늘길에 이름 잃은 영웅이 돌아다닌다. 부르면 길부터 막는다.',
      25: '약손이 가방 검사를 한다. 남의 약은 안 된단다. 약초는 못 쓴다.',
      26: '저쪽 불덩이는 더 빨리 떨어진다. 용도 우리도 숨 돌릴 틈이 없다.',
      27: '불을 피해 얼음 용까지 고개를 넘어왔다. 불도 화나고 얼음도 화났다.',
      28: '바다가 필살기까지 얼렸다. 녹을 때까지는 손으로 싸운다.',
      29: '해를 노리는 도둑이 하나 더 있다. 이름을 잃은 영웅이다.',
      30: '강이 이번에는 옆으로 흐른다. 수문지기가 헷갈려서 화가 났다.',
      31: '종이 한 박자 빨라졌다. 소리보다 먼저 뛰어야 한다.',
      32: '문 앞에 다시 섰다. 마중 나온 어스름이 지난 대보다 많다.'
    };
// </ep SCN>
// <ep FIN>
var R2_FIN = ['{g}대째는 아무도 걷지 않은 길을 끝까지 걸었다.', '박물관에 패가 하나 걸렸다. 뒷면에 누가 적었다. 「이쪽도 길이에요.」'];
// </ep FIN>
var TX = DS.R2_TXT = {
  name: '두 번째 길', known: '아는 길',
  askEye: '{g}대째의 길', askH: '어느 길로 걷는가',
  askP: '선대가 걸은 길이 있다. 그리고 아무도 걷지 않은 길이 있다.',
  diff: ['같은 땅, 같은 싸움터를 지역마다 거꾸로 걷는다', '판마다 비틀기가 하나 붙는다', '길목의 첫 무리가 숨어 있다가 뒤에서 온다', '적이 아는 길보다 {k}% 더 세다. 권장 레벨은 2에서 10까지 높다'],
  hard: '아는 길보다 훨씬 어렵다. 전멸도 잦고, 쓰러지는 사람이 몇 배로 는다. 쓰러진 사람은 여기서도 돌아오지 않는다.',
  once: '이번 대에만 정한다. 고르면 바꿀 수 없다. 대가 끊기면 길도 거기서 끝난다.',
  rw: '32화에서 이기면 장이 끝난다. 32판을 모두 깨면 가문 공훈 +{m}과 박물관 기념패를 받는다.',
  goKnown: '아는 길로', goR2: '두 번째 길로', sure: '두 번째 길로 간다. 한 번 더 누르면 정한다',
  picked: '두 번째 길로 나선다', pickedKnown: '아는 길로 걷는다',
  gateEye: '두 번째 길, {p}번째 걸음', rear: '첫 무리가 뒤에서 온다. 「여기서 받기」를 누르면 자동 동료들이 멀리 쫓지 않고 맞선다.', lvl: '적 레벨은 이 걸음의 것이다',
  hud: '두 번째 길', noitem: '빈 가방: 이 판에서는 약초와 마나초를 쓸 수 없다', rearBan: '뒤에서 온다!', heroBan: '이름 잃은 영웅이 왔다!',
  res: '두 번째 길, {n} / {of}', fin: '두 번째 길을 끝까지 걸었다. 선 가문 {h}곳에 가문 공훈 +{m}',
  finStory: R2_FIN,
  plaqueH: '두 번째 길', plaque: '아무도 걷지 않은 길을 끝까지 걸은 대', plaqueCut: '두 번째 길에서 대가 끊겼다. {n}판을 걸었다', plaqueNow: '두 번째 길을 걷는 중이다. {n}판을 걸었다',
  direct: '두 번째 길에서 {n}판을 이기고 왕을 쓰러뜨렸다.',
  saga: '두 번째 길', sagaFin: '아무도 걷지 않은 길을 끝까지 걸었다', sagaCut: '두 번째 길을 {n}판 걷다가 대가 끊겼다', sagaNow: '두 번째 길을 걷는다. {n}판째',
  film: '두 번째 길을 걸은 대', mapTag: '두 번째 길',
  // 판마다 한 줄 (그 대에 처음 들어갈 때 도입 끝에)
  scn: R2_SCN
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function fillT(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (a, k) { return v && v[k] != null ? String(v[k]) : ''; }); }
function N() { return (DS.SCENARIOS && DS.SCENARIOS.length) || 32; }
var SLOT = null;
function slots() { if (!SLOT) { SLOT = {}; R2.order.forEach(function (id, i) { SLOT[id] = i + 1; }); } return SLOT; }
DS.r2IdAt = function (p) { return R2.order[p - 1] || p; };      // 걸음 → 판 번호
DS.r2SlotOf = function (id) { return slots()[id] || id; };      // 판 번호 → 걸음

// ── 저장 ──
// 완주와 중단은 종전 기록을 그대로 쓴다. 32화로 먼저 마쳤을 때만 구분한다.
function roadRecord(g, n, fin, y, king) {
  var h = { g: g, n: n, fin: fin ? 1 : 0, y: y };
  if (!fin && king && n > 0 && n < N()) h.king = 1;
  return h;
}
DS.r2Fix = function (s) {
  if (!s || typeof s !== 'object' || s.r2 == null) return s;
  var r = s.r2; if (typeof r !== 'object' || Array.isArray(r)) { delete s.r2; return s; }
  var gen = s.eg && typeof s.eg === 'object' ? Math.max(1, Math.round(+s.eg.gen || 1)) : 1, on = !!(s.eg && s.eg.on);
  var o = { ask: Math.max(0, Math.round(+r.ask || 0)), g: Math.max(0, Math.round(+r.g || 0)), c: {}, hist: [] };
  if (o.ask !== gen || !on) o.ask = 0;
  if (o.g !== gen || !on || gen < 2) o.g = 0;
  if (o.g && r.c && typeof r.c === 'object' && !Array.isArray(r.c)) for (var k in r.c) if (own(r.c, k) && +k >= 1 && +k <= N() && r.c[k]) o.c[+k] = 1;
  (Array.isArray(r.hist) ? r.hist : []).forEach(function (h) {
    if (!h || typeof h !== 'object' || !(+h.g >= 2)) return;
    o.hist.push(roadRecord(Math.round(+h.g), Math.max(0, Math.min(N(), Math.round(+h.n || 0))), h.fin, Math.max(0, Math.round(+h.y || 0)), h.king === 1));
  });
  o.hist = o.hist.slice(-40);
  s.r2 = o; return s;
};
function RR(s, make) { if (!s) return null; if (!s.r2 || typeof s.r2 !== 'object') { if (!make) return null; s.r2 = { ask: 0, g: 0, c: {}, hist: [] }; } if (!s.r2.c) s.r2.c = {}; if (!s.r2.hist) s.r2.hist = []; return s.r2; }
function egOnG(s) { return s && s.eg && s.eg.on ? s.eg.gen || 0 : 0; }
DS.r2On = function (s) { var g = egOnG(s); return g >= 2 && !!s.r2 && s.r2.g === g; };      // 이 대는 두 번째 길을 걷는가
DS.r2Offer = function (s) {      // 지금 물을 것인가: 막 열린 대 (아직 한 판도 깨지 않았다 · 평화의 창이 닫혔다)
  var g = egOnG(s); if (!(g >= 2) || !s.r2 || s.r2.ask !== g || s.r2.g === g) return false;
  if (s.eg.pass) return false;
  for (var k in s.eg.c) if (s.eg.c[k]) return false;
  return true;
};
DS.r2Pick = function (s, yes) {
  if (!DS.r2Offer(s)) return false;
  var R = RR(s, true); R.ask = 0;
  if (yes) { R.g = s.eg.gen; R.c = {}; if (s.pin) delete s.pin; }
  return true;
};
DS.r2Count = function (s) { var n = 0, R = s && s.r2; if (R && R.c) for (var k in R.c) if (R.c[k]) n++; return n; };
// 그 대가 두 번째 길을 걸었는가: { g, n, fin, cur } 또는 null (박물관 · 연대기 · 필름)
DS.r2Walk = function (s, g) {
  var R = s && s.r2; if (!R) return null;
  if (DS.r2On(s) && s.eg.gen === g) return { g: g, n: DS.r2Count(s), fin: 0, cur: 1 };
  for (var i = (R.hist || []).length - 1; i >= 0; i--) if (R.hist[i] && R.hist[i].g === g) return { g: g, n: R.hist[i].n, king: R.hist[i].king, fin: R.hist[i].fin ? 1 : 0, cur: 0 };
  return null;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) DS.r2Fix(r); return r; };

// ── 대를 연다: 물을 것을 적어 둔다 (그 대에 한 번) ──
var st0 = DS.egStart;
if (st0) DS.egStart = function (s) {
  var r = st0.apply(this, arguments);
  if (r && s && s.eg && s.eg.on && s.eg.gen >= 2) { var R = RR(s, true); R.ask = s.eg.gen; R.g = 0; R.c = {}; }
  return r;
};

// ── 판: 장의 시나리오에 두 번째 길을 입힌다 ──
function dress(sc, save) {
  var id = sc.id, p = DS.r2SlotOf(id), at = DS.scn(p) || sc.base || sc, tw = R2.tw[id] || 'rage';
  sc.L = at.L; sc.tier = at.tier;
  sc.r2 = { p: p, tw: tw, k: R2.k * (R2.kx[p] || 1), up: R2.up + (R2.upx[p] || 0), twin: tw === 'twin' ? R2.twin[id] || null : null, rear: !R2.rearNo[id] && !!sc.boss };
  var line = TX.scn[id]; if (line) sc.intro = (sc.intro || []).concat([line]);
  return sc;
}
var es0 = DS.egScn;
if (es0) DS.egScn = function (n, g, save) {
  var sc = es0(n, g, save);
  if (!sc || !save || !save.r2 || save.r2.g !== g || egOnG(save) !== g || g < 2) return sc;
  return dress(sc, save);
};
var en0 = DS.egNext;
if (en0) DS.egNext = function (s) {
  if (!DS.r2On(s)) return en0(s);
  if (s.eg.pass) return null;
  for (var p = 1; p <= R2.order.length; p++) { var id = R2.order[p - 1]; if (!s.eg.c[id]) return DS.egScn(id, s.eg.gen, s); }
  return null;
};
var eg0 = DS.egGate;
if (eg0) DS.egGate = function (p, s) {
  if (!DS.r2On(s) || !p || p.t !== 'gate' || !p.ids || !p.ids.length) return eg0(p, s);
  var ids = p.ids.slice().sort(function (a, b) { return DS.r2SlotOf(a) - DS.r2SlotOf(b); });
  for (var i = 0; i < ids.length; i++) if (!s.eg.c[ids[i]]) return DS.egScn(ids[i], s.eg.gen, s);
  return DS.egScn(ids[ids.length - 1], s.eg.gen, s);
};
// 지도 탭의 줄 (ui.js): 본편 틀 대신 두 번째 길의 판 (레벨 · 권장이 맞게) · 남은 판은 걸음 차례로
DS.r2Row = function (s, sc) { if (!sc || sc.r2 || sc.pit || !DS.r2On(s) || !DS.scn(sc.id)) return sc; var e = es0(sc.id, s.eg.gen, null); return e ? dress(e, s) : sc; };
DS.r2Sort = function (s, list) { return DS.r2On(s) ? list.slice().sort(function (a, b) { return DS.r2SlotOf(a.id) - DS.r2SlotOf(b.id); }) : list; };

// ── 권장 (화면 · 봇이 같은 수를 읽는다) ──
var rl0 = DS.recL, rh0 = DS.recHalf, rs0 = DS.recSafe, rt0 = DS.recText;
if (rl0) DS.recL = function (s) { return s && s.r2 && DS.recOfL ? Math.min(100, DS.recOfL(s.L) + s.r2.up) : rl0(s); };
if (rh0) DS.recHalf = function (s) { return s && s.r2 && DS.halfOfL ? Math.min(100, DS.halfOfL(s.L) + s.r2.up) : rh0(s); };
if (rs0) DS.recSafe = function (s) { return s && s.r2 ? DS.recL(s) : rs0(s); };
if (rt0) DS.recText = function (s) { return s && s.r2 && DS.lvText ? '권장 ' + DS.lvText(DS.recL(s)) : rt0(s); };

// ── 싸움터: 비틀기와 숨은 무리 (DS.buildScenario 가 낸 것을 고친다. 두 번째 길의 판이 아니면 그대로) ──
function tune(u, tw) {
  if (!u || u.side !== 'enemy') return u;
  if (tw === 'rage') { u.atk = Math.round(u.atk * R2.rage); u.mag = Math.round(u.mag * R2.rage); }
  else if (tw === 'fast' && u.spd) u.spd = u.spd * R2.fast;
  return u;
}
function clampX(x) { return Math.max(1, Math.min(11, x)); }
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  if (!s || !s.r2 || forceDiff) return bs0(s, partyN, heroCls, forceDiff);
  var X = s.r2, base = (DS.tuneFor && DS.tuneFor(heroCls, s.id)) || s.diff || 1;
  var r = bs0(s, partyN, heroCls, base * X.k); if (!r) return r;
  var mk = r.mk, tw = X.tw, i;
  // 많은 무리: 무리마다 절반 더 (곁 무리는 많아야 thickGuard) · 방어전은 습격마다
  if (tw === 'thick') {
    var by = {}; r.units.forEach(function (u) { if (u.side === 'enemy' && u.role !== 'boss' && u.grp != null) (by[u.grp] = by[u.grp] || []).push(u); });
    Object.keys(by).forEach(function (g) {
      var L = by[g], add = Math.ceil(L.length * R2.thick); if (g === 'boss') add = Math.min(R2.thickGuard, add);
      for (var j = 0; j < add; j++) { var m = L[j % L.length], nu = mk(m.type, { x: clampX(m.x + (j % 2 ? 2 : -2)), y: Math.max(1, m.y + 1), grp: g, L: m.L }); r.units.push(nu); }
    });
    (r.waves || []).forEach(function (w) { var L = w.units.slice(), add = Math.ceil(L.length * R2.thick); for (var j = 0; j < add; j++) { var m = L[j % L.length]; w.units.push(mk(m.type, { x: clampX(m.x + 1), y: m.y + 1, grp: m.grp, L: m.L })); } });
  }
  // 두 우두머리: 이웃 판의 주인이 곁에 선다 (목표는 그대로 본디 보스)
  if (tw === 'twin' && X.twin && DS.BOSSES[X.twin] && s.boss) {
    var b2 = mk(null, { boss: X.twin, L: s.L + 1, x: 8, y: 3, grp: 'boss', small: true, hm: R2.twinHp, am: R2.twinAtk });
    b2.phase2 = null; b2.obj = false; b2.r2tw = 1; r.units.push(b2);
  }
  // 숨은 무리: 길목의 첫 무리(g0)는 처음에 없다. rearT 초 뒤 우리 뒤에서 온다
  var waves = (r.waves || []).slice(), added = 0;
  if (X.rear) {
    var rear = r.units.filter(function (u) { return u.grp === 'g0'; });
    if (rear.length) {
      r.units = r.units.filter(function (u) { return u.grp !== 'g0'; });
      rear.forEach(function (u, j) { u.x = clampX(4 + (j % 5)); u.y = (r.h || 20) - 1 - (j > 4 ? 1 : 0); u.grp = 'r2r'; });
      waves.push({ n: 2, t: R2.rearT, units: rear, text: TX.rearBan, r2: 'rear' }); added++;
    }
  }
  // 이름 잃은 영웅: heroT 초 뒤 뒤에서 하나
  if (tw === 'hero' && DS.standHeroSpec) {
    var C = R2.heroCls, hu = DS.standHeroSpec(C[(s.id * 7 + (s.gen || 0)) % C.length], R2.heroK * Math.pow(Math.max(1, s.L) / 100, 2) * (s.diff || 1) * X.k);
    hu.id = 'r2h' + s.id; hu.x = 6; hu.y = (r.h || 20) - 1; hu.grp = 'r2h'; hu.r2tw = 1;
    waves.push({ n: 3, t: R2.heroT, units: [hu], text: TX.heroBan, r2: 'hero' }); added++;
  }
  if (added) { waves.sort(function (a, b) { return (a.t == null ? 1e9 : a.t) - (b.t == null ? 1e9 : b.t); }); r.waves = waves; }
  // 성난 적 · 빠른 적: 처음 선 적 · 나중에 오는 적 · 싸움 가운데 불려 나오는 적 모두
  if (tw === 'rage' || tw === 'fast') {
    r.units.forEach(function (u) { tune(u, tw); });
    (r.waves || []).forEach(function (w) { (w.units || []).forEach(function (u) { tune(u, tw); }); });
    r.mk = function (t, o) { return tune(mk(t, o), tw); };
  }
  r.r2 = X;
  return r;
};
// 싸움을 차린 뒤 (game.js startScenario · tools/bot.js): 우리 쪽에 걸리는 비틀기
DS.r2Arm = function (sim, save, sc) {
  if (!sim || !sc || !sc.r2) return null;
  var tw = sc.r2.tw; sim.r2 = { tw: tw, p: sc.r2.p };
  if (tw === 'noitem') sim.inv = {};      // 가방은 그대로 (쓰지 못할 뿐 — 싸움이 끝나면 그대로 있다)
  if (tw === 'noult') {      // 필살기: 싣지 않고, 싸움 가운데 다시 실려도 (레벨이 올라 사양을 다시 읽을 때) 쓰지 못한다
    sim.units.forEach(function (u) { if (u.side === 'ally' && u.ult) { u.ult = null; u.uc = 0; } });
    var c0 = sim.cast; sim.cast = function (u, id, tgt, free) { var S = DS.SKILLS && DS.SKILLS[id]; if (S && S.ult && u && u.side === 'ally') { u.ult = null; u.uc = 0; return false; } return c0.call(this, u, id, tgt, free); };
  }
  DS.rearStart(sim);
  if (DS.r2Hud) try { DS.r2Hud(sim, sc); } catch (x) { if (DS.DEBUG) throw x; }
  return sim.r2;
};

// ── 깼다: 제 표시 · 끝까지 걸었으면 보상과 기록 ──
function yrNow(s) { try { return DS.calNow ? DS.calNow(s).yr : 0; } catch (x) { return 0; } }
DS.r2Finish = function (save, g) {
  var R = RR(save, true), m = R2.rw.merit, hs = 0;
  if (R.g !== g || save.eg.on || !save.eg.c[DS.EG.last]) return null;
  var n = DS.SCENARIOS.filter(function (sc) { return save.eg.c[sc.id]; }).length, full = n === N();
  if (full && DS.hAdd && DS.charList) DS.charList(save).forEach(function (ch) { if (ch.vac) return; DS.hAdd(save, ch, m); hs++; });
  R.hist = (R.hist || []).filter(function (h) { return h.g !== g; }).concat([roadRecord(g, n, full, yrNow(save), !full)]).slice(-40);
  R.g = 0; R.c = {};
  return full ? { g: g, merit: m, houses: hs } : null;
};
var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var g = egOnG(save), on = !!(s && s.r2 && s.gen && !s.pit && DS.r2On(save) && s.gen === g);
  var out = ac0(save, s), R = save && save.r2;
  if (R && R.ask && s && s.gen && !s.pit && s.gen === g) R.ask = 0;      // 고르지 않고 이 대의 판을 깼다: 아는 길
  if (on && out) {
    R.c[s.id] = 1;
    out.r2 = { p: s.r2.p, tw: s.r2.tw, n: DS.r2Count(save), of: N(), done: !!(out.eg && out.eg.done) };
    if (out.r2.done) out.r2.fin = DS.r2Finish(save, g);
  }
  return out;
};
// 대가 끊겼다: 장이 닫힌다 (DS.lapseRestart) — 두 번째 길도 거기서 끝난다
var lr0 = DS.lapseRestart;
if (lr0) DS.lapseRestart = function (save) {
  var on = DS.r2On(save), g = on ? save.eg.gen : 0, n = on ? DS.r2Count(save) : 0;
  var r = lr0(save), R = save && save.r2;
  if (R) { if (on) R.hist = (R.hist || []).filter(function (h) { return h.g !== g; }).concat([roadRecord(g, n, false, yrNow(save), false)]).slice(-40); R.g = 0; R.ask = 0; R.c = {}; }
  return r;
};
// 연대기 (saga.js): 그 대의 줄에 한 줄
function walkLine(w) { return w.cur ? fillT(TX.sagaNow, w) : w.fin ? TX.sagaFin : fillT(w.king ? TX.direct : TX.sagaCut, w); }
DS.r2WalkLine = walkLine;
var sd0 = DS.sagaData;
if (sd0) DS.sagaData = function (s) {
  var D = sd0(s);
  try { if (D && D.gens && s && s.r2) D.gens.forEach(function (G1) { var w = DS.r2Walk(s, G1.g); if (w) { G1.r2 = w; (G1.rows = G1.rows || []).push([TX.saga, walkLine(w)]); } }); } catch (x) { if (DS.DEBUG) throw x; }
  return D;
};

// ── 화면 (브라우저에서만) ──
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function sv() { return G.save; }
function busy() { return !!(G.scn || G.ending || (G.sim && G.sim.combat) || G.hold > 0); }
// 길을 고르는 창: 그 대에 한 번. 두 단추 가운데 하나를 눌러야 닫힌다 (두 번째 길은 한 번 더 눌러 정한다)
DS.r2Ask = function (cb) {
  var S = sv(); if (!S || !DS.r2Offer(S) || document.querySelector('.ov.r2ov')) return null;
  var g = S.eg.gen, pct = Math.round((R2.k - 1) * 100);
  var ex = [3, 4, 5, 12].map(function (id) { var t = DS.r2Twist(R2.tw[id]); return t ? '<i class="r2chip">' + esc(t.n) + '</i>' : ''; }).join('');
  var h = '<div class="r2ask"><p class="eyebrow">' + esc(fillT(TX.askEye, { g: g })) + '</p><h2>' + esc(TX.askH) + '</h2><p class="r2lead">' + esc(TX.askP) + '</p>' +
    '<div class="r2box"><h4>' + esc(TX.name) + '</h4><ul>' + TX.diff.map(function (t) { return '<li>' + esc(fillT(t, { k: pct })) + '</li>'; }).join('') + '</ul><p class="r2ex">' + ex + '</p>' +
    '<p class="r2hard">' + esc(TX.hard) + '</p><p class="r2rw">' + esc(fillT(TX.rw, { m: R2.rw.merit })) + '</p></div>' +
    '<p class="r2once">' + esc(TX.once) + '</p>' +
    '<div class="r2btns"><button class="btn" data-r2="known">' + esc(TX.goKnown) + '</button><button class="btn gold" data-r2="go">' + esc(TX.goR2) + '</button></div></div>';
  var o = U.overlay(h, 'modal center r2ov'), armed = 0;
  o.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-r2]'); if (!b) return;
    if (b.dataset.r2 === 'go' && !armed) { armed = 1; b.textContent = TX.goR2 + ' (확인)'; if (U.A) U.A('tap'); U.toast(TX.sure, 2600); return; }
    var yes = b.dataset.r2 === 'go';
    DS.r2Pick(S, yes); if (U.A) U.A(yes ? 'ok' : 'tap');
    o.r2done = 1; o.close();
    if (U.persist) U.persist();
    U.toast(yes ? TX.picked : TX.pickedKnown, 2400);
    if (DS.markPois) DS.markPois();
    if (cb) cb(yes);
  });
  return o;
};
function askSoon(n) {
  n = n || 0; var S = sv();
  if (!S || !DS.r2Offer(S) || G.quiet || n > 40) return;
  if (busy() || document.querySelector('.ov:not(.ghost)') || !G.zone) { setTimeout(function () { askSoon(n + 1); }, 900); return; }
  DS.r2Ask();
}
DS.r2AskSoon = function () { setTimeout(function () { askSoon(0); }, 700); };
var ez0 = DS.enterZone;
if (ez0) DS.enterZone = function () { var r = ez0.apply(this, arguments); try { if (DS.r2Offer(sv()) && !G.quiet) DS.r2AskSoon(); } catch (x) { if (DS.DEBUG) throw x; } return r; };

// 입구 창: 머리 아래에 두 번째 길의 띠 (걸음 · 비틀기 · 숨은 무리). 몸판이 다시 그려져도 남게 몸판 밖에 둔다
function twBox(sc) {
  var t = DS.r2Twist(sc.r2.tw), B2 = sc.r2.twin && DS.BOSSES[sc.r2.twin];
  return '<div class="r2gate"><p class="r2eye">' + esc(fillT(TX.gateEye, { p: sc.r2.p })) + '</p>' +
    (t ? '<p class="r2tw"><b>' + esc(t.n) + '</b><span>' + esc(t.d) + (B2 ? ' (' + esc(B2.name) + ')' : '') + '</span></p>' : '') +
    (sc.r2.rear ? '<p class="r2sub">' + esc(TX.rear) + '</p>' : '') + '</div>';
}
var og0 = DS.openGate;
if (og0) DS.openGate = function (s, lock) {
  var r = og0(s, lock);
  try {
    if (s && s.r2) { var ov = document.querySelectorAll('.ov .sheet'), sh = ov[ov.length - 1], gb = sh && sh.querySelector('.sb.gate'); if (gb && !sh.querySelector('.r2gate')) gb.insertAdjacentHTML('beforebegin', twBox(s)); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
// 싸움 화면: 목표 줄 아래 작은 띠 (두 번째 길 · 비틀기). 판이 끝나면 걷는다
var hudIv = 0;
function hudOff() { var el = document.getElementById('r2Hud'); if (el) el.remove(); if (hudIv) { clearInterval(hudIv); hudIv = 0; } var ro = document.getElementById('s-game'); if (ro) ro.classList.remove('r2-noitem'); }
function hudPlace() {
  var el = document.getElementById('r2Hud'), q = document.getElementById('quest'); if (!el) return;
  if (!(G.scn && G.scn.r2) || G.ending) { hudOff(); return; }
  DS.rearHud(el,G.sim);
  var host = el.parentNode.getBoundingClientRect(), qr = q && !q.hidden ? q.getBoundingClientRect() : null;
  var top = qr && qr.height ? qr.bottom - host.top : 96, er = el.getBoundingClientRect();
  var obs = [];      // 4.2.0: 「적 N」 칸(과 훈수 풍선)에 가려지던 것. 4.3.0: 연속 처치 칸도 본다. 가로로 겹치는 칸 가운데 세로로 닿는 것이 있을 때만 그 아래로 내린다
  ['foes', 'msn', 'streak', 'bsay'].forEach(function (id) {      // bsay: 우두머리의 말 (가로 화면에서 그 위에 얹혔다)
    var x = document.getElementById(id), r = x && !x.hidden && (id !== 'bsay' || x.classList.contains('on')) ? x.getBoundingClientRect() : null;
    if (r && r.height && r.width && r.right > er.left - 4 && r.left < er.right + 4) obs.push({ t: r.top - host.top, b: r.bottom - host.top });
  });
  obs.sort(function (a, b2) { return a.t - b2.t; });
  for (var gi = 0; gi < 4; gi++) { var moved = false; obs.forEach(function (o) { if (top + 4 < o.b && top + 4 + er.height > o.t - 2) { top = o.b; moved = true; } }); if (!moved) break; }
  el.style.top = Math.round(top + 4) + 'px';
}
DS.r2Hud = function (sim, sc) {
  if (G.sim !== sim) return;
  hudOff();
  var t = DS.r2Twist(sc.r2.tw), host = document.getElementById('s-game') || document.getElementById('app'); if (!host || !t) return;
  var el = U.h('<div id="r2Hud" class="r2hud"><b>' + esc(TX.hud) + '</b><span>' + esc(t.n) + '</span></div>');
  if (sim.rear) el.querySelector('span').setAttribute('aria-live','polite');
  host.appendChild(el); if (sc.r2.tw === 'noitem') host.classList.add('r2-noitem');
  if (!host._r2it) {      // 빈 가방: 소모품 단추를 누르면 까닭을 말한다 (이름 부르기 칸은 그대로)
    host._r2it = 1;
    host.addEventListener('click', function (e) {
      if (!host.classList.contains('r2-noitem')) return;
      var b = e.target && e.target.closest ? e.target.closest('.act.item') : null; if (!b || b.classList.contains('shade')) return;
      e.stopPropagation(); e.preventDefault(); U.toast(TX.noitem, 2200);
    }, true);
  }
  hudPlace(); hudIv = setInterval(hudPlace, 400);
};
// 결과 창: 「N대째의 장」 줄 곁에 걸음 수 · 끝까지 걸었으면 보상 줄과 맺음 두 줄
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var x = out && out.r2, next = cb;
  if (x && x.fin) next = function () { U.story(TX.finStory.map(function (t) { return fillT(t, { g: x.fin.g }); }), function () { if (cb) cb(); }, TX.name); };
  var r = sr0(s, out, next);
  try {
    if (x) { var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], ft = box && box.querySelector('.rfoot');
      if (ft && x.fin) ft.insertAdjacentHTML('afterbegin', '<p class="r2res"><b>' + esc(fillT(TX.fin, { h: x.fin.houses, m: x.fin.merit })) + '</b></p>'); }
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};
// 박물관 (museum.js 의 대 방) · 필름 (film.js 의 첫 장): 그 대가 두 번째 길을 걸었으면 패 한 장
DS.r2Plaque = function (s, g) {
  var w = DS.r2Walk(s, g); if (!w) return '';
  return '<div class="r2plq' + (w.fin ? ' fin' : '') + '"><i aria-hidden="true"></i><div><b>' + esc(TX.plaqueH) + '</b><span>' + esc(w.cur ? fillT(TX.plaqueNow, w) : w.fin ? TX.plaque : fillT(w.king ? TX.direct : TX.plaqueCut, w)) + '</span></div></div>';
};
DS.r2FilmLine = function (s, g) { var w = DS.r2Walk(s, g); return w && !w.cur ? '<p class="fm-r2">' + esc(w.fin ? TX.film : walkLine(w)) + '</p>' : ''; };
// 지도 탭의 꼬리표
DS.r2MapTag = function (sc) { var t = sc && sc.r2 ? DS.r2Twist(sc.r2.tw) : null; return t ? '<i class="mt r2t">' + esc(t.n) + '</i>' : ''; };
})();
