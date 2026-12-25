// 전민 「서막」 (주인 요청): 「새로 시작」을 누르면 병과를 고르기 전에 옛이야기를 먼저 본다 (새 판은 언제나).
//   차례: 이름 한 칸(문을 닫은 맹주이자 우리 연맹의 이름) → 글 장면 → 싸움 앞의 말(맹주가 줄 앞에 서서 뒤의 병사들에게 · 5.60.0) → 「막아라!」 → 이천 년 전 북쪽 문 앞의 큰 싸움 → 어스름의 왕이 나온다 → 맹주가 일곱 번 쳐서 문 안으로 밀어 넣고 따라 들어간다
//     → 열 가문이 빛의 고리를 끌어내려 문을 잠근다 (그 빛이 한빛탑이다) → 싸움이 남긴 것(살아남은 열 사람) → 해돋이 → 이천 년 뒤의 전민동 → 「누가 깃발을 들 것인가」 → 병과 고르는 창.
//   문을 닫은 맹주의 이름은 플레이어가 적은 이름이다 (주인 결정). 「첫 맹주」라고 부르지 않는다 (맹주 명부의 맨 윗줄은 어스름의 왕이다 · lore.js). 서막 안에서는 대괄호로 띄운다: [새벽별]. 조사는 이름의 끝 글자를 따른다 (DS.josa).
//     적은 이름은 병과 고르는 창의 연맹 이름 칸에 그대로 들어가고, 새 저장의 save.founder 에 남는다 (아직 읽는 곳은 없다). 서막 밖의 이야기(김철수)는 건드리지 않는다.
//   싸움은 그림 넘기기가 아니라 진짜 엔진(DS.Sim)과 진짜 화면(DS.View)이다 (skillhall.js 와 같은 방식 · 본편의 부대 · 시계 · 저장은 건드리지 않는다).
//     싸우는 사람: 열 선대(10단 · 이름표) · 맹주 · 가문마다 병사 넷(쓰러지면 뒤에서 한 사람이 달려 나온다) · 문과 앞마당에서 쏟아지는 어스름(물결마다 쉰에서 일흔 남짓) · 큰 것들 · 어스름의 왕. 한꺼번에 백서른 명 안팎.
//     그 뒤에는 차례를 기다리는 가문 사람 백 명이 줄지어 섰다 (그림만 · 엔진에 넣지 않아 값이 들지 않는다).
//     싸움 앞의 말 (주인 요청 · 5.60.0): 싸움터가 열리면 어스름은 아직 문 안이고 엔진은 서 있다. 맹주가 줄 앞에 서서 여섯 줄을 말한다 (누르면 다음 줄 · 가만히 두면 저절로 · 줄마다 보는 곳이 다르다).
//       마지막 줄 「깃발을 들어라!」에 온 줄이 함성으로 답하고, 문이 울리며 어스름이 몰려오고, 화면을 가로지르는 띠 「막아라!」와 번쩍임 · 흔들림 · 떨림 · 싸움 가락으로 싸움이 터진다. 맹주는 줄을 지나 왼쪽 뒤 제자리로 돌아가 지켜본다.
//     싸움은 물결로 차오른다 (주인 결정: 길고 처절하게): ① 줄이 버틴다 ② 어스름이 무더기로 쏟아지고 줄이 한 걸음씩 밀린다 (멀리서 본다)
//       ③ 문 안에 빛이 모였다가 큰 빛줄기가 싸움터를 가른다 (느린 화면). 가운데 줄의 병사와 뒤에서 기다리던 사람들이 통째로 쓰러지고, 그 줄은 비어 있다 (가까이서 본다)
//       ④ 주고받는다: 줄을 다시 세우고, 둘째 빛줄기, 「지금!」의 필살기에 어스름이 휘청였다가 다시 오고, 큰 것들이 왼쪽 줄을 들이받는다 ⑤ 왕. 맹주가 나설 때 뒤의 싸움터는 듬성듬성하다.
//     느린 화면은 네 군데뿐 (큰 빛줄기 · 둘째 빛줄기 · 첫 글자 · 고리가 잠길 때). 화면이 원래 가진 slowF 에 얹고, 엔진의 시간을 같은 빠르기로 늦춘다.
//     선대는 쓰러지지 않는다 (집을 세운 사람들이다 · 체력을 돌본다). 그러나 열 사람 모두 그 싸움에서 크게 다친다 (주인 결정 · WOUND). 다치는 대목은 있는 그대로 보여 준다: 내던져지고, 피가 남고, 붕대를 감는다.
//       앗민 = 창을 쥐던 손가락 둘 · 썽기원 = 말에서 떨어져 다시는 타지 못한다 · 쥬신형 = 한쪽 다리 · 킹기태 = 방패를 들던 팔 · 황대웅 = 덴 두 손 · 정규창 = 소리 · 김썬규 = 부서진 어깨(다시는 날지 못한다) · 이앙기 = 한쪽 눈 · 이밍규 = 덴 얼굴 · 킹태곤 = 허리(지팡이).
//     이름 없는 병사는 무더기로 쓰러진다. 이김도 짐도 없고, 이야기는 손을 대든 안 대든 같다.
//     손을 대는 곳이 세 번: 「지금!」(열 가문의 필살기) · 「밀어라!」(누를 때마다 「내 대에서 끝낸다」가 한 글자씩) · 「당겨라!」(고리 줄다리기 · 5.60.0 주인 결정: 잇달아 눌러야 고리가 내려오고, 느리게 누르거나 쉬면 다시 올라가 처음으로 돌아간다. 누를 때마다 손에 떨림 · 숫자는 P 의 ring*).
//     손댈 곳은 손을 댈 때까지 기다린다 (주인 결정 · 저절로 넘어가지 않는다). 그동안 싸움은 뒤에서 이어지고, 5초쯤 손이 없으면 안내 한 줄이 환해진다. Enter · Space 로도 누른다.
//   한빛탑 (주인 결정): 문 위에 선 빛기둥과 열 가문이 끌어내린 고리가 곧 한빛탑이다. 어스름은 그 탑 아래 갇혔고, 탑은 이천 년 동안 그 자리에 서 있다.
//     전민동에서 시작하는 까닭 (주인 결정): 「전민」은 「전투민족」을 줄인 말이다. 문을 지킨 사람들의 후손이 탑 옆에 눌러앉은 마을. 이천 년 뒤의 글 장면에서 능청스럽게 말한다.
//     햇수도 삼백 년이 아니라 이천 년이다. 본편의 글(삼백 년 · 물속 한빛탑의 오르벨 · 북쪽 끝의 문)은 따로 맞춘다. 여기서는 오늘의 이야기와 끝을 말하지 않는다.
//   기기에만 남기는 표(localStorage 'tenbanners_prologue'): 이 기기에서 끝까지 본 적이 있는가. 건너뛰기를 둘지 말지만 정한다.
//     새 판은 언제나 서막부터다 (주인 결정). 하던 판이 있으면 「새로 시작할까?」를 맨 앞에서 먼저 묻는다 (ui.js newGame · 하던 판은 「출발」을 누를 때까지 지워지지 않는다).
//     처음 볼 때는 건너뛰기가 없다 (주인 결정). 이 기기에서 끝까지 한 번 본 뒤로는 건너뛰기가 있다 (기기 표시는 이것만 정한다).
//     그래서 저절로 가는 대목은 멈춰 서면 안 된다: 안에서 오류가 나면 창을 닫고 넘어가고, 12초 동안 아무 대목도 넘어가지 않으면 지킴이가 다음 대목으로 넘기고, 다 합쳐 넉 분을 넘으면 끝낸다 (손을 기다리는 시간은 세지 않는다).
//   설정: 「사건 연출」 끔 = 저절로는 틀지 않는다 · 짧게 = 물결 하나와 큰 빛줄기 하나, 누를 곳은 치기 세 번뿐 (필살기와 고리는 장면으로만 지나간다) · 「움직임 줄이기」 = 같은 일들을 글과 멈춘 그림으로, 누를 곳 하나 (흔들림 · 번쩍임 · 느린 화면 없음).
//   시험 (tools/t_prologue.js): DS.prologueOff (틀지 않는다 · tools/lib.js 의 L.newGame 이 켠다) · DS.prologueForce · DS.prologueInfo() · DS.prologueSkip() · DS.prologueFail (그 대목에서 일부러 오류) · DS.prologueStall (저절로 넘어가는 것을 끈다).
//     자동 시험 브라우저(navigator.webdriver)에서는 DS.prologueForce 가 없으면 저절로 틀지 않는다. #btnNew 를 바로 누르는 옛 시험들이 이름 칸 없이 그대로 돌게 하려는 것이다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, KEY = 'tenbanners_prologue', seenMem = false, active = null;
function A(n) { try { U.A(n); } catch (x) {} }
function calm() { return !!(U.calm && U.calm()); }
function cine() { var m = ''; try { var s = G.save || (U.load ? U.load() : null); m = s && s.opt ? s.opt.cine : ''; } catch (x) { m = ''; } return m === 'short' || m === 'off' ? m : 'full'; }
function seen() { if (seenMem) return true; try { return localStorage.getItem(KEY) === '1'; } catch (x) { return false; } }
function mark() { seenMem = true; try { localStorage.setItem(KEY, '1'); } catch (x) {} }      // 저장소가 막힌 창에서는 이 창을 닫을 때까지만 기억한다
function robot() { try { return !!navigator.webdriver; } catch (x) { return false; } }
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
DS.prologueSeen = seen;
// 서막을 틀 때인가: 새 판은 언제나 서막부터다. 사건 연출을 껐거나, 시험이 껐거나(DS.prologueOff), 자동으로 도는 창이면 틀지 않는다
DS.prologueWanted = function () {
  if (DS.prologueOff || G.quiet) return false;
  if (robot() && !DS.prologueForce) return false;
  return cine() !== 'off';
};

// ── 숫자와 글은 모두 여기 ──
var P = DS.PROLOGUE = {
  card: 4000, cardShort: 2500, cardCalm: 5200, guard: 320, breath: 1.3,      // breath: 대본의 박자를 이만큼 늘인다 (주인: 「약간 급한데 좀더 호흡 천천히」 · 싸움은 그대로 돌고 대목 사이만 길어진다 · 짧게 보기는 그대로)
       // 글 장면 한 장이 머무는 시간(ms) · 누름을 받기 시작하는 때
  hintAt: 5000,                                                  // 손댈 곳에서 이만큼(ms) 손을 대지 않으면 안내 한 줄이 환해진다 (저절로 넘어가지는 않는다 · 주인 결정)
  // 고리는 줄다리기다 (주인 결정 · 5.60.0): 잇달아 눌러야 내려오고, 쉬면 다시 올라가 처음으로 돌아간다. 한 번 누를 때마다 ringTap 만큼 내려오고, 1초에 ringBack + ringBackV × (내려온 만큼) 씩 되올라간다 (내려올수록 더 세게 버틴다).
  //   ringSlipAt 초 동안 누르지 않으면 놓친 것이다: ringSlipK 배로 빨리 올라간다. 1초에 다섯 번 누르면 여덟 초쯤, 여섯 번이면 여섯 초쯤 걸린다 (셈으로 잡은 값 · 사람 손으로는 재지 않았다).
  //   빨리 누르기 어려운 사람도 끝낼 수 있게: 놓칠 때마다 버티는 힘이 ringEase 배로 줄고, ringEaseAt 초 넘게 당기고 있으면 1초에 ringEaseDt 씩 더 준다 (ringEaseMin 까지 · 그러면 1초에 한 번만 눌러도 끝난다).
  ringTap: 0.05, ringBack: 0.07, ringBackV: 0.09, ringSlipAt: 0.9, ringSlipK: 4, ringEase: 0.8, ringEaseAt: 12, ringEaseDt: 0.04, ringEaseMin: 0.2, ringNear: 0.7,
  rally: true, rallyLine: 3400, rallyLineShort: 2800,            // 싸움 앞의 말 (주인 요청 · 5.60.0): 켤지 (시험이 끈다) · 한 줄이 머무는 시간(ms · breath 만큼 늘어난다 · 누르면 바로 넘어간다)
  kingAt: 0, kingAtShort: 0,                                     // 시험: 왕을 이때(싸움 시계 · 초) 바로 부른다 (0 = 대본대로. 그 뒤의 대목은 뺀다)
  sylMin: 0.22,                                                  // 잇달아 눌러도 한 글자와 다음 글자 사이는 이만큼(초) 둔다
  dog: 12000, dogBt: 14, cap: 300000,                            // 지킴이: 이만큼(ms) 아무 대목도 넘어가지 않으면 다음 대목으로 · 싸움 안에서는 싸움 시계로 이만큼(초) · 다 합쳐 이만큼(ms)을 넘으면 끝낸다 (싸움이 길어져 넉 분). 손을 기다리는 동안은 세지 않는다
  top: 11, mw: 23, mh: 43, gx: 11, lineY: 27,                    // 문 위의 하늘 줄 수 · 싸움터 칸 수 · 문의 가운데 줄 · 선대가 서는 줄
  towerH: 9.2,                                                   // 문 위에 서는 빛의 탑 높이(칸)
  sol: 4, solShort: 3,                                           // 가문마다 병사 수 (쓰러진 자리는 뒤에서 달려온 병사가 채운다 · 손을 기다리는 동안에도 줄이 비지 않게 끝없이)
  rows: [33, 34, 35, 36, 38, 39, 40, 41], rowsShort: [33, 34, 35, 37],           // 뒤에서 차례를 기다리는 가문 사람들이 서는 줄 (그림만 · 싸움에는 들지 않는다)
  // 한꺼번에 서 있는 어스름: 줄이 버틸 때 · 쏟아질 때(물결마다) · 빛줄기 뒤 주고받을 때 · 필살기에 휘청일 때 · 왕이 나온 뒤. 문이 열려 있는 동안은 끝없이 나온다
  foes: { hold: 44, flood: [50, 62, 72], trade: [56, 54, 60], reel: 16, king: 44 }, foesShort: { hold: 26, flood: [44, 44, 44], trade: [40, 40, 40], reel: 16, king: 34 }, maxFoes: 80,
  pour: [5, 9, 13, 16, 13], pourShort: [6, 12, 16],              // 문에서 걸어 나와 앞마당을 메우는 어스름 (「막아라!」 앞 · 점점 많이)
  sweep: 1.5, sweepShort: 1.1, sweepY: 37.5,                     // 왕의 빛줄기가 뒤에 선 사람들을 왼쪽에서 오른쪽까지 훑는 시간(초)과 닿는 줄
  beamW: 9, beamW2: 4, beamX2: 5,                                // 큰 빛줄기의 너비(칸 · 문 가운데 줄을 따라) · 둘째 빛줄기의 너비와 자리(문 가운데에서 오른쪽으로)
  keep: 7,                                                       // 마지막 병사 몇은 쓰러지지 않는다 (기다리는 동안에도 싸움터가 텅 비지 않게)
  slow: { beam: 0.22, beam2: 0.35, syl: 0.3, lock: 0.3 },        // 느린 화면: 네 군데뿐 (빛줄기 · 둘째 빛줄기 · 첫 글자 · 고리가 잠길 때). 화면의 slowF 를 같이 쓴다
  dpr: 2, lite: false, rear: true, adapt: true,                  // 화면 화소 배율의 위 끝 · 덧그림(빛 · 물비늘) 끄기 · 뒷줄 그리기 · 느리면 스스로 가볍게 (재 볼 때 바꿔 본다)
  woundArt: true,                                                // 다친 선대를 다친 모습으로 그린다 (끄면 예전의 작은 붕대 표시 · 재 볼 때와 시험에서 바꿔 본다)
  L: { anc: 100, sol: 72, foe: 76, big: 84 }, hm: 3, am: 3, bigHm: 1.5, bigAm: 1.5, ancHp: 5, solHp: 0.6
};
var LINE = ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'arc', 'mag', 'sha'];      // 줄에 서는 차례 (왼쪽부터): 막는 집이 가운데, 쏘는 집이 바깥
var ULT = { inf: 'u_riposte', cav: 'u_stampede', fly: 'u_gale', mar: 'u_landing', pike: 'u_crossbar', arc: 'u_deluge', cle: 'u_palm', mon: 'u_lampdance', mag: 'u_skyfire', sha: 'u_violet' };
var MOBS = ['demon', 'ghost', 'shade', 'hellhound', 'gargoyle', 'darkMage', 'demon', 'ghost', 'banshee', 'shade'];
var BIGS = ['pc_duskL', 'fb_mire', 'fb_spire'];      // 큰 어스름: 갱도 · 들판의 큰 몸을 빌려 쓴다 (이름은 띄우지 않는다)
var NONAME = '문을 닫은 맹주';      // 이름을 받지 못했을 때 (대괄호 없이). 「첫 맹주」라고 하지 않는다: 맹주 명부의 맨 윗줄은 따로 있다 (lore.js)
// 이야기는 네 마디뿐이다 (주인 결정): 전투민족이 문을 막는다 · 맹주가 왕을 밀어 넣고 아이들을 찾아 들어간다 · 열 가문이 고리를 내려 빛이 한빛탑이 된다 · 이천 년 뒤 전민동.
//   곁가지 설정(갚을 것 · 적어 둔 것 · 탑의 아래쪽 이야기)과 가문의 곁말은 넣지 않는다. 모든 줄은 지금 화면의 일만 말한다.
// 글: {N} 은 맹주의 이름 자리 ({N은} {N이} {N을} {N과} 는 이름 끝 글자에 맞는 조사까지). 선대의 말투는 lore.js 의 가문 말버릇을 따른다
//   (킹기태 = 앞에 선다 · 썽기원 = 짧고 당당하게 · 김썬규 = 느낌 · 쥬신형 = 해병 말투 · 앗민 = 짧게 끊는다 · 이앙기 = 한 대 · 황대웅 = 요 · 정규창 = 습니다)
var T = {
  skip: '건너뛰기', tap: '화면을 누르면 넘어가요', next: '누르면 병과를 골라요',
  nameHead: '귀하의 이름을 입력하세요', nameRule: '한글·영어 1~8자', namePh: '이름',      // 이름 칸의 말은 주인이 정했다
  nameGuide: '되도록 실명을 입력하세요.', nameSeen: '이 이름은 전당에서 다른 사람에게도 보여요.', nameGo: '시작',
  intro: ['이천 년 전.', '북쪽 끝의 문이 열렸다.\n그 안에서 어스름이 쏟아져 나왔다.', '열 가문이 깃발을 들고 문 앞에 섰다.\n여기서 못 막으면 뒤에는 마을뿐이다.'],
  introShort: ['이천 년 전, 북쪽 끝의 문이 열렸다.', '열 가문이 깃발을 들고 문 앞에 섰다.'],
  place: '북쪽 문 앞. 전투민족이라 불린 열 가문이 한 줄로 섰다.',
  // 싸움 앞의 말 (주인 요청 · 5.60.0): 맹주가 줄 앞에 서서 뒤의 병사들에게 말한다. 마지막 줄에 온 줄이 함성으로 답하고, 「막아라!」에 싸움이 터진다. 지금 화면의 일만 말한다 (아이들 이야기는 왕 앞에서 처음 나온다)
  rally: ['모두 들어라.', '저 문에서 나오는 것은 끝이 없다. 우리는 이백 명이다.', '우리가 비키면 저것들은 마을까지 간다.', '무서우면 옆 사람을 봐라. 그 사람도 너를 믿고 서 있다.', '오늘 밤 이 줄 뒤로는 하나도 못 보낸다.', '깃발을 들어라!'],
  rallyShort: ['우리가 비키면 저것들은 마을까지 간다.', '깃발을 들어라!'],
  roar: '와아아!', come: '문이 울렸다. 어스름이 몰려온다.', go: '막아라!',
  // 뒤에 선 병사들의 대답 (주인 요청): 연설의 몇째 줄에 누가 뭐라고 외치나 (말주머니). 갈수록 커진다
  crowd: { 2: ['못 비킨다!', '우리 마을이다!', '안 된다!'], 3: ['믿는다!', '나도 믿는다!'], 4: ['하나도!', '못 보낸다!', '절대로!'], 5: ['와아아!', '가자!', '막자!', '와아아!'] },
  // 문 안에서 외치는 소리 (주인이 준 말) · 왕이 빛줄기를 쏘기 앞의 한마디
  dusk: ['더러운 닌겐들…', '모조리 삼켜 주마!'], duskShort: ['더러운 닌겐들!'], kingSay: '사라져라.', duskName: '어스름',
  more: '뒤에 남은 사람들까지 모두 달려왔다.', moreSay: ['우리도 싸운다!', '아직 안 졌다!'],
  rearGone: '뒤가… 뒤에 아무도 없어요.', sweepStill: '왕이 뿜은 빛이 뒤에 선 사람들을 모두 휩쓸었다.',
  inf: '앞줄은 내가 선다. 하루 종일도 설 수 있다.',
  mar: '악! 한 발도 안 물러선다는 것이다!',
  cav: '큰 놈들이 나온다. 한 놈도 못 지나간다!',
  arc: '끝이 안 보인다. 그래도 쏜다.',
  glow: '문 안쪽에서 빛이 모였다.',
  beamStill: '빛줄기가 싸움터를 갈랐다. 가운데 줄이 사라졌다.',
  infHurt: '…방금까지 내 뒤에 있었는데.',
  pikeClose: '줄을 다시 세운다. 빈자리로 못 들어오게 해!',
  arcHurt: '…한쪽은 아직 보인다.',
  cavHurt: '다리가 부러졌다. 그게 어때서!',
  nowHint: '단추를 누르면 열 가문이 필살기를 쏟아요', now: '지금!', nowWait: '열 가문이 기다리고 있어요. 단추를 눌러요',
  nowTap: '느낌이 왔어. 지금이야, 남은 걸 다 쏟아!',
  king: '문이 크게 열렸다. 어스름의 왕이 걸어 나왔다.',
  kimGo: '아이들이 아직 문 안에 있다. 저건 내가 민다.',
  shoveHint: '단추를 누를 때마다 한 글자씩 외쳐요', shoveCalmHint: '단추를 누르면 왕을 문 안으로 밀어 넣어요', shove: '밀어라!', shoveWait: '{N이} 기다리고 있어요. 단추를 눌러요',
  shout: '내 대에서 끝낸다',
  cle: '혼자는 안 돼요! 나와요!',
  kimShut: '…문을 닫아라. 아이들은 내가 찾는다.',
  pike: '…닫는다. {N}, 잊지 않겠다.',
  ringHint: '단추를 빠르게 잇달아 눌러요. 쉬면 고리가 다시 올라가요', ring: '당겨라!', ringWait: '열 가문이 줄을 잡고 기다려요. 단추를 잇달아 눌러요',
  ringSlip: '고리가 올라가요! 더 빨리 눌러요', ringNear: '거의 다 왔어요. 조금만 더!',
  mon: '빛이 문을 잠갔습니다. 이 탑의 불은 꺼뜨리지 않겠습니다.',
  shut: ['어스름은 빛의 탑 아래 갇혔다.\n{N은} 나오지 않았다.'],
  // 싸움이 남긴 것: 열 선대는 모두 살았고, 저마다 크게 다쳤다 (주인 결정). 있는 그대로, 담담하게 말한다
  after: ['앗민은 손가락 둘을, 쥬신형은 한쪽 다리를 잃었다.\n썽기원은 다시는 말을 타지 못했다.\n킹기태는 방패를 들던 팔을 잃었고, 황대웅은 두 손을 데었다.', '정규창은 소리를 듣지 못하게 되었다.\n김썬규는 다시는 날지 못했다.\n이앙기는 한쪽 눈을 잃었고, 이밍규는 얼굴을 데었다.\n킹태곤은 지팡이를 짚고 걸었다.', '열 사람은 모두 살아서 집으로 돌아갔다.\n성한 몸으로 돌아간 사람은 없었다.'],
  afterShort: ['열 사람은 모두 살아서 집으로 돌아갔다.\n성한 몸으로 돌아간 사람은 없었다.'],
  dawn: ['긴 밤이 끝나고 해가 떴다.\n열 사람은 탑에서 불씨를 받아 왔다.'], dawnShort: ['긴 밤이 끝나고 해가 떴다.'],
  peace: [
    '갑천 가에 천막을 쳤다.\n돌아올 사람들이 길을 찾도록\n밤마다 등잔에 불을 밝혔다.',
    '천막 자리에 마을이 생겼다.\n전투민족의 마을, 줄여서 전민.\n아이들은 나룻배로 학교에 다녔다.',
    '갑천에 다리가 놓이고 도시가 자랐다.\n사람들은 빛의 고리를 유리로 둘러\n전망대를 만들었다.',
    '이천 년 뒤, 대전 전민동.\n한빛탑의 불이 두 번 깜빡였다.\n회관 등잔도 두 번 깜빡였다.'
  ],
  peaceShort: ['이천 년 뒤, 대전 전민동.\n빛의 고리는 한빛탑의 전망대가 됐다.\n탑이 깜빡이자 회관 등잔도 깜빡였다.'],
  last: '오늘, 누가 깃발을 들 것인가.'
};
DS.PROLOGUE_TEXT = T;
var SYL_FULL = ['내', '대', '에', '서', '끝', '낸', '다'], SYL_SHORT = ['내 대', '에서', '끝낸다'];
var SYL_SND = ['punch', 'hit', 'crit', 'shieldSlam', 'quakeHit', 'thunder', 'thunderBig'];
function nameOf(k) { return (DS.CAST_NAME && DS.CAST_NAME[k]) || ''; }
function clsName(k) { return DS.CLASSES[k] ? DS.CLASSES[k].name : ''; }
// 맹주의 이름표와 조사: [이름] + 이름 끝 글자에 맞는 조사 (영어 이름은 DS.josa 의 「은(는)」 꼴)
var JO = { '은': '은는', '이': '이가', '을': '을를', '과': '와과' };
var KEYS = /(이천 년|전투민족|전민동|전민|한빛탑|빛의 탑|어스름의 왕|튀김소보루)/g;      // 이야기의 뼈대가 되는 말: 굵게, 다른 빛깔로 (주인 결정 2026-12-24). 이름은 .prol-nm, 이 말들은 .prol-key
function heroOf(name) {
  name = typeof name === 'string' ? name.trim() : '';
  var ok = !!name && (!DS.allyOK || DS.allyOK(name)), base = ok ? name : NONAME, tag = ok ? '[' + name + ']' : NONAME;
  function jo(k) { var p = JO[k]; if (!p || !DS.josa) return ''; try { return String(DS.josa(base, p)).slice(base.length); } catch (x) { return ''; } }
  return { name: ok ? name : '', tag: tag,
    text: function (s) { return String(s).replace(/\{N(은|이|을|과)?\}/g, function (m, k) { return tag + (k ? jo(k) : ''); }); },
    html: function (s) { return esc(String(s)).replace(KEYS, '<strong class="prol-key">$1</strong>').replace(/\{N(은|이|을|과)?\}/g, function (m, k) { return '<em class="prol-nm">' + esc(tag) + '</em>' + (k ? jo(k) : ''); }); } };
}
DS.prologueHero = heroOf;

// ── 싸움터: 위쪽 열한 줄은 문 너머의 하늘(성벽 뒤), 그 아래가 북쪽 문. 문 안쪽 다섯 칸으로만 드나든다 ──
function rows() {
  var out = [], x, y, yy, s, gx = P.gx;
  for (y = 0; y < P.mh; y++) {
    s = ''; yy = y - P.top;
    for (x = 0; x < P.mw; x++) {
      if (yy < 5) s += (yy >= 1 && Math.abs(x - gx) <= 2) ? '_' : '#';
      else if (x === 0 || x === P.mw - 1) s += '#';
      else if (yy < 9 && Math.abs(x - gx) <= 4) s += '_';
      else if ((yy === 9 || yy === 13) && (x === 1 || x === P.mw - 2)) s += 'p';
      else s += '.';
    }
    out.push(s);
  }
  return out;
}
// 문 너머의 밤하늘 (성벽 위). 빛의 탑이 여기에 선다
function drawSky(g) {
  var w = P.mw * 16, h = P.top * 16, i, gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#07060f'); gr.addColorStop(0.7, '#150f2a'); gr.addColorStop(1, '#2a1c4a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h + 2);
  g.fillStyle = '#e0c8ff';
  for (i = 0; i < 46; i++) { g.globalAlpha = 0.25 + (i * 37 % 10) / 20; g.fillRect((i * 53 + i * i * 7) % w, (i * 31 + i * i * 3) % (h - 22), i % 5 ? 0.5 : 1, i % 5 ? 0.5 : 1); }
  g.globalAlpha = 1;
  // 성벽 머리: 이 위는 하늘
  g.fillStyle = '#1b1626'; g.fillRect(0, h - 7, w, 8);
  g.fillStyle = '#3c3158'; g.fillRect(0, h - 6, w, 6);
  g.fillStyle = '#56487a'; g.fillRect(0, h - 6, w, 1);
  g.fillStyle = '#1b1626'; for (i = 0; i * 12 < w; i++) g.fillRect(i * 12 + 7, h - 10, 5, 4);
  g.fillStyle = '#3c3158'; for (i = 0; i * 12 < w; i++) g.fillRect(i * 12 + 8, h - 9, 3, 3);
}
// 문 그림 (지도 좌표 · 한 칸 16). c = 닫힌 만큼(0~1) · t = 흐른 시간 · still = 멈춘 그림
function drawGate(g, c, t, still) {
  var cx = P.gx * 16 + 8, x0 = cx - 40, x1 = cx + 40, top = 14, bot = 80, i, a;
  g.save(); g.translate(0, P.top * 16);
  // 문 앞마당에 번지는 어스름빛 (닫히면 걷힌다)
  if (c < 1) {
    a = (1 - c) * (still ? 0.34 : 0.3 + 0.06 * Math.sin(t * 2.1));
    for (i = 0; i < 5; i++) { g.globalAlpha = a * (1 - i / 5) * 0.5; g.fillStyle = '#b181e6'; g.fillRect(x0 - 8 - i * 9, bot - 2 + i * 7, 96 + i * 18, 8); }
    g.globalAlpha = 1;
  }
  // 문 안의 어둠
  g.fillStyle = '#07050f'; g.fillRect(x0, top, 80, bot - top);
  for (i = 0; i < 6; i++) {
    a = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7);
    g.globalAlpha = 0.1 + 0.12 * a; g.fillStyle = i % 2 ? '#7a4dc8' : '#3c2a7a';
    g.fillRect(x0 + 6 + i * 4, top + 6 + i * 9, 68 - i * 8, 5);
  }
  g.globalAlpha = 1;
  // 문짝 둘: 양쪽 기둥에서 가운데로 미끄러져 닫힌다
  var w = Math.round(40 * Math.max(0, Math.min(1, c)));
  if (w > 0) {
    [[x0, 1], [x1 - w, -1]].forEach(function (d) {
      g.fillStyle = '#241d38'; g.fillRect(d[0], top, w, bot - top);
      g.fillStyle = '#4a3f66'; g.fillRect(d[0] + (d[1] > 0 ? 0 : 1), top + 1, Math.max(0, w - 1), bot - top - 1);
      g.fillStyle = '#5d5180'; for (i = 0; i * 8 < w; i++) g.fillRect(d[0] + i * 8 + (d[1] > 0 ? 0 : (w % 8)), top + 1, 1, bot - top - 1);
      g.fillStyle = '#8a7a5a'; g.fillRect(d[0], top + 16, w, 3); g.fillRect(d[0], bot - 18, w, 3);
      g.fillStyle = '#f0c860'; for (i = 0; i * 10 + 4 < w; i++) { g.fillRect(d[0] + i * 10 + 4, top + 17, 1, 1); g.fillRect(d[0] + i * 10 + 4, bot - 17, 1, 1); }
    });
    if (c >= 1) { g.fillStyle = '#1b1626'; g.fillRect(cx - 0.5, top, 1, bot - top); g.fillStyle = '#8a7a5a'; g.fillRect(cx - 14, top + 36, 28, 4); g.fillStyle = '#f0c860'; g.fillRect(cx - 14, top + 36, 28, 1); }      // 빗장
    else if (!still) { g.globalAlpha = 0.5; g.fillStyle = '#e0c8ff'; g.fillRect(x0 + w, top, 1, bot - top); g.fillRect(x1 - w - 1, top, 1, bot - top); g.globalAlpha = 1; }
  }
  // 돌기둥 둘과 머릿돌
  [[x0 - 20, 1], [x1, -1]].forEach(function (d) {
    g.fillStyle = '#1b1626'; g.fillRect(d[0] - 1, 3, 22, bot - 1);
    g.fillStyle = '#3c3158'; g.fillRect(d[0], 4, 20, bot - 4);
    g.fillStyle = '#56487a'; g.fillRect(d[0] + (d[1] > 0 ? 0 : 16), 4, 4, bot - 4);
    g.fillStyle = '#2a2140'; for (i = 0; i < 5; i++) g.fillRect(d[0], 16 + i * 14, 20, 1);
    g.fillStyle = '#7a6aa8'; g.fillRect(d[0], 4, 20, 2);
    g.fillStyle = '#1b1626'; g.fillRect(d[0] - 3, bot - 4, 26, 6); g.fillStyle = '#56487a'; g.fillRect(d[0] - 2, bot - 3, 24, 4);
    g.fillStyle = '#f0c860'; g.fillRect(d[0] + 8, 24, 4, 4); g.fillStyle = '#fff6d0'; g.fillRect(d[0] + 9, 25, 1, 1);
  });
  g.fillStyle = '#1b1626'; g.fillRect(x0 - 24, 0, 128, 16);
  g.fillStyle = '#3c3158'; g.fillRect(x0 - 23, 1, 126, 14);
  g.fillStyle = '#7a6aa8'; g.fillRect(x0 - 23, 1, 126, 2);
  g.fillStyle = '#2a2140'; g.fillRect(x0 - 23, 12, 126, 3);
  g.fillStyle = '#f0c860'; for (i = 0; i < 9; i++) g.fillRect(x0 - 16 + i * 14, 7, 2, 2);
  g.restore();
}
// 문 위의 빛: 세 다리와 가는 기둥, 뾰족한 꼭지, 그리고 내려와 걸리는 고리. 치수는 daejeon.js 가 그리는 한빛탑(tower)의 것을 그대로 옮겼다 (높이 270 · 고리는 가운데쯤)
//   S = { rise 기둥이 솟은 만큼 · ring 고리가 내려온 만큼 · lines 줄이 뻗은 만큼 · lock 잠긴 뒤 흐른 초(잠기기 전 -1) · pull 방금 당긴 힘(0~1 · 줄다리기) · slip 놓쳐서 올라가는 중 } · anc = 열 선대가 선 자리 [{ x, y, c 깃발색 }]
var TOWER = null;
function towerPaths() {
  if (TOWER) return TOWER;
  try { TOWER = { legs: new Path2D('M-51 0L-18-103L-7-151H7L18-103L51 0H34L5-103L14 0H-14L-5-103L-34 0Z'), shaft: new Path2D('M-12-123L-8-200L-3-241H3L8-200L12-123Z'), dish: new Path2D('M-58-136L-36-145L-12-150H12L36-145L58-136L45-119L23-114L13-105H-13L-23-114L-45-119Z') }; } catch (x) { TOWER = {}; }
  return TOWER;
}
function drawSeal(g, S, anc, t, still) {
  var cx = P.gx * 16 + 8, by = P.top * 16 + 2, s = P.towerH * 16 / 270, rise = cl(S.rise), ring = cl(S.ring), lock = S.lock >= 0, TP = towerPaths(), i, e;
  if (rise <= 0) return;
  var ringY = lock ? -135 : -312 + (312 - 135) * (ring * ring * (3 - 2 * ring)), pulse = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3.1), pull = lock || still ? 0 : cl(S.pull || 0);
  if (!lock && !still) ringY += 9 * pull + (S.slip && ring > 0 ? Math.sin(t * 46) * 2.5 : 0);      // 줄다리기: 당기면 덜컥 내려앉고, 놓치면 떨면서 올라간다
  g.save(); g.translate(cx, by); g.scale(s, s); g.lineJoin = 'round';
  // 빛기둥의 번짐
  var col = g.createLinearGradient(-52, 0, 52, 0); col.addColorStop(0, 'rgba(255,241,196,0)'); col.addColorStop(0.5, 'rgba(255,241,196,1)'); col.addColorStop(1, 'rgba(255,241,196,0)');
  g.fillStyle = col; g.globalAlpha = (0.3 + 0.08 * pulse) * rise; g.fillRect(-52, -296 * rise, 104, 296 * rise);
  // 기둥: 아래에서 위로 자란다
  g.save(); g.beginPath(); g.rect(-70, -274 * rise, 140, 274 * rise + 2); g.clip();
  if (TP.legs) {
    g.globalAlpha = 0.3; g.strokeStyle = '#ffd98a'; g.lineWidth = 9; g.stroke(TP.legs); g.stroke(TP.shaft);
    g.globalAlpha = 1; g.fillStyle = '#fff6d8'; g.fill(TP.legs); g.fill(TP.shaft);
  } else { g.globalAlpha = 1; g.fillStyle = '#fff6d8'; g.fillRect(-8, -241, 16, 241); }
  g.fillRect(-1.5, -270, 3, 46);
  g.restore();
  if (rise >= 1) { g.globalAlpha = 0.35 + 0.3 * pulse; g.fillStyle = '#ff896a'; g.beginPath(); g.arc(0, -270, 9, 0, 6.2832); g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(0, -270, 4, 0, 6.2832); g.fill(); }
  // 고리
  if (S.lines > 0 || lock) {
    if (!lock) {
      g.globalAlpha = 0.28; g.strokeStyle = '#ffd98a'; g.lineWidth = 16; g.beginPath(); g.ellipse(0, ringY, 58, 13, 0, 0, 6.2832); g.stroke();
      g.globalAlpha = 1; g.strokeStyle = '#ffe9a0'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, ringY, 58, 13, 0, 0, 6.2832); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = 2.2; g.beginPath(); g.ellipse(0, ringY, 58, 13, 0, 0, 6.2832); g.stroke();
    } else if (TP.dish) {
      e = still ? 1 : cl(S.lock / 0.9);
      if (e < 1) { g.globalAlpha = (1 - e) * 0.8; g.strokeStyle = '#fff6d8'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, -135, 58 + 150 * e, 13 + 34 * e, 0, 0, 6.2832); g.stroke(); }      // 잠기는 순간 퍼지는 빛 고리
      g.globalAlpha = 0.34; g.strokeStyle = '#ffd98a'; g.lineWidth = 10; g.stroke(TP.dish);
      g.globalAlpha = 1; g.fillStyle = '#fff6d8'; g.fill(TP.dish);
      g.fillStyle = '#ffffff'; g.fillRect(-36, -146, 72, 3);
      g.fillStyle = '#ff9875'; g.fillRect(-53, -133, 106, 4);
      g.fillStyle = '#f3d88e'; for (i = 0; i < 16; i++) g.fillRect(-47 + i * 6, -127, 4, 5);
    }
  }
  g.restore();
  // 열 가문의 줄: 선 자리에서 고리까지. 고리가 내려올수록 왼쪽부터 하나씩 환해진다. 잠기면 스러진다
  var la = lock ? (still ? 0.35 : cl(1 - S.lock / 1.4)) : 1, reach = cl(S.lines);
  if (anc && reach > 0 && la > 0) {
    g.lineCap = 'round';
    for (i = 0; i < anc.length; i++) {
      var a = anc[i], ex = cx + ((i - (anc.length - 1) / 2) / ((anc.length - 1) / 2 || 1)) * 56 * s, ey = by + ringY * s, lit = lock || ring * anc.length > i + 0.02;
      var tx = a.x + (ex - a.x) * reach, ty = a.y + (ey - a.y) * reach, mx = (a.x + tx) / 2 + (a.x - cx) * 0.18 * (1 - 0.85 * pull), my = (a.y + ty) / 2;      // 당기는 순간 줄이 곧게 펴진다
      g.globalAlpha = la * Math.min(1, (lit ? 0.95 : 0.4) + 0.4 * pull); g.strokeStyle = a.c; g.lineWidth = (lit ? 2 : 0.9) + 1.1 * pull;
      g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(mx, my, tx, ty); g.stroke();
      if (lit) { g.globalAlpha = la * 0.8; g.strokeStyle = '#ffffff'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(mx, my, tx, ty); g.stroke(); }
    }
  }
  g.globalAlpha = 1;
}

// 뒤에서 차례를 기다리는 가문 사람들: 엔진에 넣지 않고 그림으로만 세운다 (한 사람이 쓰러지면 여기서 한 사람이 앞으로 나간다)
//   백 명을 프레임마다 하나씩 그리면 느린 기기에서 무겁다 (재 보니 그리기 값의 삼분의 일). 두 장의 그림에 미리 그려 두고 프레임마다 두 번만 찍는다. 나간 사람의 칸은 그 장에서 지운다.
var RSC = 4;
function rearBuild(list) {
  var y0 = 1e9, y1 = -1, i, r, L = [];
  for (i = 0; i < list.length; i++) { y0 = Math.min(y0, list[i].y); y1 = Math.max(y1, list[i].y); }
  if (y1 < 0) return null;
  for (i = 0; i < 2; i++) { var c = document.createElement('canvas'); c.width = P.mw * 16 * RSC; c.height = (y1 - y0 + 1) * 16 * RSC; var g = c.getContext('2d'); g.setTransform(RSC, 0, 0, RSC, 0, 0); g.imageSmoothingEnabled = DS.TOON !== false; g.imageSmoothingQuality = 'high'; L.push({ cv: c, g: g }); }
  for (i = 0; i < list.length; i++) {
    r = list[i]; r.p = (r.x + r.y) & 1; var gg = L[r.p].g, px = r.x * 16, py = (r.y - y0) * 16;
    gg.fillStyle = 'rgba(0,0,0,.26)'; gg.fillRect(px + 4, py + 13, 8, 2);
    try { gg.drawImage(DS.spriteCanvas(r.spr, null, { hd: 1 }), px + 1.5, py + 1, 13, 13); } catch (x) { r.on = false; }
  }
  return { L: L, y0: y0, h: y1 - y0 + 1 };
}
function rearTake(R, r) { r.on = false; if (R) R.L[r.p].g.clearRect(r.x * 16, (r.y - R.y0) * 16, 16, 16); }
function drawRear(g, R, t, still, cheer, cam, vh, B) {
  if (!R || R.y0 * 16 > cam.y + vh + 8 || (R.y0 + R.h) * 16 < cam.y - 8) return;
  var sm = g.imageSmoothingEnabled, p, oy, C = B && B.crowd, ce = 0, slide = 0;
  if (C) { var c0 = t - C.t0; if (still) ce = 1; else if (c0 > 0 && c0 < C.dur) ce = Math.min(1, c0 / 0.25, (C.dur - c0) / 0.5); }      // 호응: 번갈아 뛰어오른다
  if (B && B.rearIn && !still) { var q0 = (t - B.rearIn.t0) / B.rearIn.dur; if (q0 < 1) slide = Math.pow(1 - cl(q0), 2) * 11 * 16; }      // 뒤에서 달려 들어온다
  g.imageSmoothingEnabled = true;
  for (p = 0; p < 2; p++) {
    oy = 0;
    if (!still) { var ct = cheer != null ? t - cheer - p * 0.22 : -1; if (ct > 0 && ct < 0.9) oy = -Math.abs(Math.sin(ct * Math.PI / 0.45)) * 3; else if (Math.sin(t * 1.3 + p * 3.1) > 0.9) oy = -0.5; }
    if (ce > 0) oy = still ? (p ? 0 : -3) : -Math.abs(Math.sin(t * 7.2 + p * 1.57)) * C.amp * ce;
    g.drawImage(R.L[p].cv, 0, R.y0 * 16 + oy + slide, P.mw * 16, R.h * 16);
  }
  g.imageSmoothingEnabled = sm;
  if (B) drawFlags(g, B, t, still, ce, slide);
}
// 뒤에 선 가문들의 깃발 (글자도 무늬도 없는 가문 빛깔의 천): 연설 앞에서는 낮게, 「깃발을 들어라!」에 한꺼번에 올라간다. 그 자리의 사람이 쓰러지면 깃발도 없다
function drawFlags(g, B, t, still, ce, slide) {
  var i, f, up = B.flagUp, h, x, y, w, q;
  if (up <= 0) return;
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < B.flags.length; i++) {
    f = B.flags[i]; if (!f.r.on) continue;
    h = 9 + 19 * up; x = f.r.x * 16 + 13; y = f.r.y * 16 + 11 + slide - (still ? 0 : Math.abs(Math.sin(t * 7.2 + i)) * 3 * ce); w = still ? 0.6 : Math.sin(t * 5 + i * 1.7);
    var lean = still ? 0 : Math.sin(t * 2.4 + i) * (0.6 + 1.6 * ce), tx = x + lean, ty = y - h;
    g.strokeStyle = '#120e1c'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(tx, ty); g.stroke(); g.strokeStyle = '#a07c50'; g.lineWidth = 1.1; g.stroke();
    q = 12 + 2 * up; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + q * 0.5, ty - 2 + w * 1.6, tx + q, ty + 0.5 - w * 1.4); g.lineTo(tx + q - 2, ty + 4 - w); g.lineTo(tx + q, ty + 8 - w * 1.4); g.quadraticCurveTo(tx + q * 0.5, ty + 6 + w * 1.6, tx, ty + 8); g.closePath();
    g.lineWidth = 1.6; g.strokeStyle = '#120e1c'; g.stroke(); g.fillStyle = f.c; g.fill();
  }
}
// ── 문 안의 눈 · 앞마당의 안개 (어스름이 나오기 앞) ──
var EYES = [[-1.1, 2.7, 1], [0.9, 2.2, 1.2], [-0.2, 3.3, 0.9], [1.7, 3.1, 0.8], [-1.9, 3.2, 0.8], [0.3, 1.6, 1.5], [-1.4, 1.7, 1], [1.4, 1.5, 0.9], [-0.7, 2.2, 0.8], [0.6, 2.9, 0.7], [-2, 2.3, 0.7], [2, 2.3, 0.7], [-0.4, 1.1, 0.8], [1.1, 3.6, 0.7]];
function drawEyes(g, a, t, still) {      // a = 0..1: 눈이 하나둘 켜진다
  var n = Math.ceil(EYES.length * a), i, e, x, y, r, k;
  for (i = 0; i < n; i++) {
    e = EYES[i]; k = still ? 1 : Math.sin(t * 1.7 + i * 2.3) > 0.94 ? 0.1 : 1; x = (P.gx + 0.5 + e[0]) * 16; y = (P.top + e[1]) * 16; r = e[2] * 1.7;
    g.fillStyle = 'rgba(255,60,80,.28)'; g.beginPath(); g.ellipse(x, y, r * 4, r * 2.2, 0, 0, 6.2832); g.fill();
    g.fillStyle = i % 3 === 1 ? '#ffd24a' : '#ff5468'; g.beginPath(); g.ellipse(x - r * 1.4, y, r, r * 0.62 * k, 0.35, 0, 6.2832); g.ellipse(x + r * 1.4, y, r, r * 0.62 * k, -0.35, 0, 6.2832); g.fill();
  }
}
function drawMist(g, a) {
  var cx = (P.gx + 0.5) * 16, cy = (P.top + 5) * 16, r = (5 + 8 * a) * 16, gr = g.createRadialGradient(cx, cy, 8, cx, cy, r);
  gr.addColorStop(0, 'rgba(30,8,44,' + (0.72 * a).toFixed(3) + ')'); gr.addColorStop(0.6, 'rgba(46,14,64,' + (0.4 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(46,14,64,0)');
  g.fillStyle = gr; g.fillRect(cx - r, (P.top + 2) * 16, r * 2, r + 3 * 16);
}
// ── 왕의 기운: 발밑에서 솟는 어두운 불길 세 겹 (사람들 아래) · 그 위에 얹는 빛 (사람들 위) ──
var AURA = [['#16061f', 1.25, 0.82], ['#5a1f96', 1, 0.7], ['#c22a5c', 0.66, 0.6]];
function drawAura(g, x, y, k, t, still) {      // x, y = 왕의 발밑 가운데 (지도 화소) · k = 세기 (1 = 서 있을 때, 그 위는 터질 때)
  var i, j, L, w, h, n = 9, px, py;
  g.save(); g.translate(x, y);
  g.globalAlpha = Math.min(1, k); g.fillStyle = 'rgba(10,2,16,.75)'; g.beginPath(); g.ellipse(0, 1, 34 * k, 11 * k, 0, 0, 6.2832); g.fill();
  g.strokeStyle = '#b03a6a'; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 9; i++) { var a = i * 0.698 + 0.2, r1 = 12 * k, r2 = (30 + (i % 3) * 10) * k; g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1 * 0.34); g.lineTo(Math.cos(a + 0.12) * r2, Math.sin(a + 0.12) * r2 * 0.34); } g.stroke();      // 갈라진 땅
  for (i = 0; i < 3; i++) {
    L = AURA[i]; w = 33 * L[1] * k; h = 98 * L[1] * k; g.globalAlpha = L[2] * Math.min(1, k); g.fillStyle = L[0]; g.beginPath(); g.moveTo(-w, 3);
    for (j = 0; j <= n * 2; j++) {
      px = -w + (w * 2) * j / (n * 2); var arch = Math.sqrt(Math.max(0, 1 - (px / w) * (px / w))), fl = still ? 0.12 : Math.sin(t * 9 + j * 1.9 + i * 2) * 0.12 + Math.sin(t * 15 + j * 3.1) * 0.07;
      py = -h * (0.18 + 0.82 * arch) * ((j & 1 ? 1.06 : 0.72) + fl); g.lineTo(px * (1 - 0.12 * arch), py);
    }
    g.lineTo(w, 3); g.closePath(); g.fill();
  }
  g.restore();
}
function drawAuraLight(g, x, y, k, t, still) {
  var gr, r = 92 * k, i, a, q; g.save(); g.globalCompositeOperation = 'lighter';
  gr = g.createRadialGradient(x, y - 36, 4, x, y - 36, r); gr.addColorStop(0, 'rgba(190,50,120,' + (0.3 * Math.min(1, k)).toFixed(3) + ')'); gr.addColorStop(0.5, 'rgba(100,30,170,' + (0.2 * Math.min(1, k)).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(60,10,120,0)'); g.fillStyle = gr; g.fillRect(x - r, y - 36 - r, r * 2, r * 2);
  g.fillStyle = '#ff6aa0'; for (i = 0; i < 22; i++) { q = still ? (i * 0.37) % 1 : (t * (0.5 + (i % 5) * 0.12) + i * 0.37) % 1; a = (1 - q) * Math.min(1, k); g.globalAlpha = a; g.fillRect(x + Math.sin(i * 2.4) * 38 * k + Math.sin(t * 3 + i) * 3, y - q * 120 * k, 1.8, 4 + 5 * (1 - q)); }      // 치솟는 불티
  g.restore();
}
// ── 왕의 빛줄기: 입 앞에 모인 빛이 뒤에 선 사람들을 왼쪽에서 오른쪽까지 훑는다. 지나간 자리는 한 박자 뒤에 터진다 ──
function drawOrb(g, x, y, k, t, still) {      // 모이는 빛 (k 0..1)
  var r = 5 + 19 * k, i, a, d, gr; g.save();
  for (i = 0; i < 16; i++) { a = i * 0.393 + (still ? 0 : t * 1.3); d = still ? 40 : 58 * (1 - ((t * 1.6 + i * 0.29) % 1)); g.strokeStyle = 'rgba(255,90,140,' + (0.7 * k).toFixed(2) + ')'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x + Math.cos(a) * (r + d), y + Math.sin(a) * (r + d)); g.lineTo(x + Math.cos(a) * (r + d * 0.6), y + Math.sin(a) * (r + d * 0.6)); g.stroke(); }      // 빨려 드는 빛살
  gr = g.createRadialGradient(x, y, 1, x, y, r * 2.1); gr.addColorStop(0, '#fff'); gr.addColorStop(0.26, '#ffc4dc'); gr.addColorStop(0.44, 'rgba(226,40,100,.92)'); gr.addColorStop(0.62, 'rgba(60,8,50,.8)'); gr.addColorStop(1, 'rgba(60,8,50,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.1, 0, 6.2832); g.fill(); g.restore();
}
function drawSweep(g, ox, oy, tx, ty, a, now, still) {      // 입(ox, oy)에서 땅에 닿는 곳(tx, ty)까지
  var dx = tx - ox, dy = ty - oy, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, jit = still ? 0 : Math.sin(now * 61) * 1.6, i, L = [['rgba(30,4,34,.85)', 9, 27], ['rgba(206,30,92,.9)', 6.4, 20], ['rgba(255,150,190,.95)', 4, 12.5], ['#ffffff', 2, 6.5]], w0, w1;
  g.save(); g.globalAlpha = a;
  for (i = 0; i < L.length; i++) { w0 = L[i][1]; w1 = L[i][2] + jit; g.fillStyle = L[i][0]; g.beginPath(); g.moveTo(ox + nx * w0, oy + ny * w0); g.lineTo(tx + nx * w1, ty + ny * w1); g.arc(tx, ty, w1, Math.atan2(ny, nx), Math.atan2(-ny, -nx), true); g.lineTo(ox - nx * w0, oy - ny * w0); g.closePath(); g.fill(); }
  var gr = g.createRadialGradient(tx, ty, 2, tx, ty, 58); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.3, 'rgba(255,120,170,.75)'); gr.addColorStop(0.65, 'rgba(180,20,80,.4)'); gr.addColorStop(1, 'rgba(120,0,60,0)'); g.fillStyle = gr; g.save(); g.translate(0, ty); g.scale(1, 0.62); g.translate(0, -ty); g.beginPath(); g.arc(tx, ty, 58, 0, 6.2832); g.fill(); g.restore();
  g.restore();
}
function drawBlast(g, b, now) {      // 터지는 자리: 번쩍 → 부풀며 치솟는 불덩이 → 검은 연기
  var q = (now - b.t) / 0.95; if (q < 0 || q > 1) return;
  var x = b.x * 16 + 8, y = b.y * 16 + 10, e = 1 - Math.pow(1 - q, 3), k = 0.8 + b.s * 0.5, i, a, r, px, py, h;
  g.save();
  g.globalAlpha = 0.75 * (1 - q); g.strokeStyle = '#ff7aa8'; g.lineWidth = 2.4 * (1 - q) + 0.4; g.beginPath(); g.ellipse(x, y, 10 + 34 * e * k, 4 + 12 * e * k, 0, 0, 6.2832); g.stroke();      // 땅을 치고 번지는 고리
  // 불덩이: 겹친 둥근 덩어리들이 위로 부풀며 식는다. 검은 연기 → 붉은 불 → 주황 → 노란 속을 차례로 겹쳐 칠한다
  var L = [['#22101f', 1.2, 0, 1], ['#a3263a', 1, 0, 0.72], ['#f0703c', 0.74, 1, 0.55], ['#ffd36a', 0.46, 2, 0.4], ['#fffbe8', 0.24, 2, 0.24]], j;
  for (j = 0; j < L.length; j++) {
    var fd = L[j][3], al = q < fd * 0.6 ? 1 : cl(1 - (q - fd * 0.6) / (fd * 0.4)); if (al <= 0) continue; g.globalAlpha = al * (j ? 1 : 0.85); g.fillStyle = L[j][0]; g.beginPath();
    for (i = 0; i < 10 - j; i++) { a = i * 2.399 + b.s * 5; h = (i / 9) * 40 * e * k; r = (12 - i * 0.75) * k * (0.45 + 0.85 * Math.min(1, q * 3)) * L[j][1]; px = x + Math.cos(a) * 10 * e * k * (1 - L[j][2] * 0.2); py = y - 5 - h - Math.sin(a) * 3; g.moveTo(px + r, py); g.arc(px, py, r, 0, 6.2832); }
    g.fill();
  }
  g.globalAlpha = 1 - q; g.strokeStyle = '#ffc890'; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 8; i++) { a = -0.3 - i * 0.36; r = 14 + 40 * e * k; g.moveTo(x + Math.cos(a) * r * 0.7, y - 6 + Math.sin(a) * r * 0.7); g.lineTo(x + Math.cos(a) * r, y - 6 + Math.sin(a) * r); } g.stroke();      // 튀는 파편
  g.restore();
}
// ── 말주머니: 병사들의 대답(하얀 주머니) · 문 안에서 외치는 소리(검은 가시 주머니 · 떨린다). 화면 좌표에 그린다 ──
function drawBubble(g, b, px, py, W, H, fam, now, still) {
  var q = now - b.t0, dark = b.dark, s = still ? 1 : q < 0.22 ? 1.18 * Math.sin(Math.min(1, q / 0.18) * 1.5708) : 1 + 0.18 * Math.max(0, 1 - (q - 0.22) / 0.12), a = still ? 1 : cl((b.dur - q) / 0.3), fs = dark ? Math.min(b.big ? 40 : 32, W * (b.big ? 0.098 : 0.08), H * 0.09) : Math.min(16, Math.max(12.5, W * 0.037)), i;
  if (a <= 0 || q < 0) return;
  g.save(); g.font = (dark ? '800 ' : '700 ') + fs.toFixed(1) + 'px ' + fam; var tw = g.measureText(b.text).width, w = tw / 2 + (dark ? fs * 0.95 : 9);
  if (dark && w * 1.46 > W / 2 - 4) { fs *= (W / 2 - 4) / (w * 1.46); g.font = '800 ' + fs.toFixed(1) + 'px ' + fam; w = g.measureText(b.text).width / 2 + fs * 0.95; }      // 좁은 화면: 가시까지 화면 안에
  var h = dark ? fs * 1.25 : fs * 0.86;
  var cx = Math.max(w + (dark ? 14 : 5), Math.min(W - w - (dark ? 14 : 5), px)), cy = dark ? Math.max(h + 60, Math.min(H * 0.6, py + h * 1.9)) : py - h - 7;
  g.globalAlpha = a; g.translate(cx, cy); g.scale(s, s); g.lineJoin = 'round';
  if (dark) {
    var st = still ? 0 : Math.floor(now * 14), n = 30, r; if (!still) g.translate(Math.sin(now * 71) * (b.big ? 3 : 1.6), Math.cos(now * 57) * (b.big ? 2.4 : 1.2));
    g.beginPath(); for (i = 0; i < n; i++) { var an = i / n * 6.2832 - 1.5708; r = i & 1 ? 0.94 : 1.2 + ((i * 7 + st * 3) % 5) * 0.045; if (i === 0) r = 1.9; g[i ? 'lineTo' : 'moveTo'](Math.cos(an) * w * 1.08 * r, Math.sin(an) * h * 1.08 * r); } g.closePath();      // 맨 위의 긴 가시가 문 안을 가리킨다
    g.lineWidth = 7; g.strokeStyle = 'rgba(214,40,84,.35)'; g.stroke(); g.fillStyle = '#0b0410'; g.fill(); g.lineWidth = 2.6; g.strokeStyle = '#d6284f'; g.stroke();
  } else {
    g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, h * 0.75); g.moveTo(-5 + (px - cx) * 0.6, h - 1); g.lineTo((px - cx) * 0.8, h + 8); g.lineTo(5 + (px - cx) * 0.6, h - 1); g.closePath();
    g.lineWidth = 3; g.strokeStyle = '#120e1c'; g.stroke(); g.fillStyle = '#fffaf0'; g.fill();
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (dark) { g.lineWidth = 5; g.strokeStyle = '#4a0a24'; g.strokeText(b.text, 0, fs * 0.04); } g.fillStyle = dark ? '#ffffff' : '#1a1424'; g.fillText(b.text, 0, fs * 0.04);
  g.restore();
}

// ── 빛줄기와 그 뒤에 남는 것 ──
// 탄 자리(빛줄기가 지나간 줄) · 땅에 남은 것(피 · 떨어진 방패 · 쓰러진 깃발). 땅 위, 사람들 아래에 그린다
function drawScorch(g, B, t, still) {
  var i, s, d, y0 = (P.top + 5) * 16, y1 = P.mh * 16;
  for (i = 0; i < B.scorch.length; i++) {
    s = B.scorch[i]; var x = s.x0 * 16, w = s.w * 16, gr = g.createLinearGradient(x - 6, 0, x + w + 6, 0);
    gr.addColorStop(0, 'rgba(10,4,16,0)'); gr.addColorStop(0.16, 'rgba(10,4,16,.6)'); gr.addColorStop(0.84, 'rgba(10,4,16,.6)'); gr.addColorStop(1, 'rgba(10,4,16,0)');
    g.fillStyle = gr; g.fillRect(x - 6, y0, w + 12, y1 - y0);
    for (var e = 0; e < 30; e++) {      // 아직 남은 불씨
      var ex = x + 4 + (e * 53) % (w - 8), ey = y0 + 6 + (e * 97 + i * 31) % (y1 - y0 - 12), a = still ? 0.55 : 0.35 + 0.35 * Math.sin(t * 2.2 + e * 1.7);
      g.fillStyle = 'rgba(255,' + (130 + (e % 3) * 30) + ',90,' + a.toFixed(2) + ')'; g.fillRect(ex, ey, 1.5, 1.5);
    }
  }
  for (i = 0; i < B.decals.length; i++) {
    d = B.decals[i]; var cx = d.x * 16 + 8, cy = d.y * 16 + 12;
    if (d.k === 'blood') { g.fillStyle = 'rgba(122,16,30,.8)'; g.beginPath(); g.ellipse(cx, cy, 6.5, 2.6, 0, 0, 6.2832); g.fill(); g.fillStyle = 'rgba(170,30,44,.8)'; g.beginPath(); g.ellipse(cx - 1.5, cy - 0.3, 3, 1.2, 0, 0, 6.2832); g.fill(); g.fillRect(cx + 7, cy + 1.5, 2, 1); g.fillRect(cx - 9.5, cy - 1.5, 1.5, 1); }
    else if (d.k === 'shield') {      // 떨어진 방패 (글자도 무늬도 없는 둥근 방패)
      g.save(); g.translate(cx + 7, cy + 1); g.rotate(-0.5); g.fillStyle = '#120e1c'; g.beginPath(); g.ellipse(0, 0, 6.2, 4.4, 0, 0, 6.2832); g.fill(); g.fillStyle = '#5b7fb8'; g.beginPath(); g.ellipse(0, 0, 5.2, 3.5, 0, 0, 6.2832); g.fill(); g.fillStyle = '#e8c15a'; g.beginPath(); g.ellipse(0, 0, 1.6, 1.1, 0, 0, 6.2832); g.fill(); g.restore();
    } else if (d.k === 'banner') {      // 쓰러진 깃발: 깃대와 천 (글자 없음)
      g.save(); g.translate(cx, cy); g.scale(d.f || 1, 1); g.rotate(0.16);
      g.strokeStyle = '#120e1c'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.stroke(); g.strokeStyle = '#8a6a44'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = '#120e1c'; g.beginPath(); g.moveTo(1, -0.5); g.lineTo(13.5, -0.5); g.lineTo(12.5, 7.5); g.lineTo(8, 6); g.lineTo(3.5, 8); g.closePath(); g.fill();
      g.fillStyle = d.c || '#f6cf57'; g.beginPath(); g.moveTo(2, 0.5); g.lineTo(12.5, 0.5); g.lineTo(11.6, 6.2); g.lineTo(8, 5); g.lineTo(4.2, 6.6); g.closePath(); g.fill();
      g.restore();
    }
  }
}
// 모이는 빛(fx.charge) · 땅의 예고 줄 · 빛줄기(fx.beam). 사람들 위에 그린다 (지도 좌표)
function drawBeam(g, fx, now, still) {
  var c = fx.charge, b = fx.beam, y0 = (P.top + 4.4) * 16, y1 = P.mh * 16, ox = (P.gx + 0.5) * 16, oy = (P.top + 3.2) * 16, k, x, w, gr;
  if (c) {
    k = still ? 1 : cl((now - c.t0) / c.dur); x = c.x0 * 16; w = c.w * 16;
    var pa = still ? 0.2 : 0.1 + 0.14 * k + 0.06 * Math.sin(now * (8 + 10 * k));      // 예고 줄: 땅을 따라 점점 또렷하게 깜박인다
    g.fillStyle = 'rgba(214,90,150,' + pa.toFixed(3) + ')'; g.fillRect(x, y0, w, y1 - y0);
    g.strokeStyle = 'rgba(255,170,200,' + (0.35 + 0.4 * k).toFixed(2) + ')'; g.lineWidth = 1.2; g.setLineDash([6, 5]); g.lineDashOffset = still ? 0 : -now * 30;
    g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.moveTo(x + w, y0); g.lineTo(x + w, y1); g.stroke(); g.setLineDash([]);
    var r = 8 + 30 * k * (c.w / P.beamW + 0.3);      // 문 안에 모이는 빛
    gr = g.createRadialGradient(ox, oy, 1, ox, oy, r); gr.addColorStop(0, 'rgba(250,240,255,' + (0.5 + 0.45 * k).toFixed(2) + ')'); gr.addColorStop(0.35, 'rgba(190,140,240,' + (0.4 + 0.3 * k).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(120,60,200,0)');
    g.fillStyle = gr; g.fillRect(ox - r, oy - r, r * 2, r * 2);
  }
  if (b) {
    var t = now - b.t0, a = still ? 0.8 : t < 0.07 ? t / 0.07 : t < b.hold ? 1 : cl(1 - (t - b.hold) / 0.7);
    if (a > 0) {
      x = b.x0 * 16; w = b.w * 16; var jit = still ? 0 : Math.sin(now * 47) * 1.5, xl = x - 5 - jit, xr = x + w + 5 + jit;
      gr = g.createLinearGradient(xl, 0, xr, 0);
      gr.addColorStop(0, 'rgba(120,60,200,0)'); gr.addColorStop(0.16, 'rgba(160,100,230,' + (0.5 * a).toFixed(3) + ')'); gr.addColorStop(0.36, 'rgba(226,206,255,' + (0.78 * a).toFixed(3) + ')'); gr.addColorStop(0.5, 'rgba(244,236,255,' + (0.86 * a).toFixed(3) + ')'); gr.addColorStop(0.64, 'rgba(226,206,255,' + (0.78 * a).toFixed(3) + ')'); gr.addColorStop(0.84, 'rgba(160,100,230,' + (0.5 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(120,60,200,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(ox - 14, oy); g.lineTo(ox + 14, oy); g.lineTo(xr, y0 + 26); g.lineTo(xr, y1); g.lineTo(xl, y1); g.lineTo(xl, y0 + 26); g.closePath(); g.fill();
    }
  }
}
// 다친 선대: 싸움 화면의 작은 붕대 (어디를 다쳤는지). p = 화면에서 그 사람이 선 자리, k = 배율
var WOUND = { pike: 'hand', cav: 'leg', mar: 'leg2', inf: 'arm', cle: 'hands', mon: 'ear', fly: 'shoulder', arc: 'eye', mag: 'face', sha: 'back' };
var WBAND = { hand: [[6, -1.5, 3, 2.6, 0]], leg: [[2, 2.5, 4.4, 2.4, 0.2]], leg2: [[-2, 3.5, 4.4, 2.4, -0.2]], arm: [[-6.5, -3.5, 5, 2.8, 0.5]], hands: [[-5.5, -1, 3, 2.4, 0], [5.5, -1, 3, 2.4, 0]], ear: [[0, -15, 10, 2.2, 0]], shoulder: [[-3, -5, 7.5, 2.2, 0.7]], eye: [[0.5, -12, 9.5, 2.3, -0.35]], face: [[3, -10.5, 4.6, 3.6, 0]], back: [[0, -2.5, 8.5, 2.3, 0]] };
function drawWound(g, kind, p, k) {
  var L = WBAND[kind], i, b; if (!L) return;
  for (i = 0; i < L.length; i++) {
    b = L[i]; g.save(); g.translate(p.x + b[0] * k, p.y + b[1] * k); g.rotate(b[4]);
    g.fillStyle = '#120e1c'; g.fillRect(-b[2] * k / 2 - 1, -b[3] * k / 2 - 1, b[2] * k + 2, b[3] * k + 2);
    var bw = b[2] * k, bh = b[3] * k;
    g.fillStyle = '#e9dfc8'; g.fillRect(-bw / 2, -bh / 2, bw, bh);
    g.fillStyle = '#b9ad92'; for (var q = 1; q < 4; q++) g.fillRect(-bw / 2 + bw * q / 4 - 0.5, -bh / 2, 1, bh);      // 감은 줄
    g.fillStyle = '#9c1d2b'; g.fillRect(-bw / 2, -bh / 2, bw * 0.3, bh); g.fillStyle = '#c23a45'; g.fillRect(-bw / 2 + bw * 0.3, -bh / 2 + bh * 0.3, bw * 0.12, bh * 0.5);      // 한쪽 끝에 밴 피
    g.restore();
  }
}
// ── 다친 선대의 싸움터 모습 (주인: 「보여줘도 된다 리얼리티가 있어야 돼 어차피 카툰풍이잖아」) ──
//   위의 작은 붕대 표시만으로는 누가 어디를 다쳤는지 싸움 중에 읽히지 않았다. 다친 순간부터 싸움이 끝날 때까지 그 사람의 그림 자체를 바꾼다 (새 그림 모드에서만 · 옛 그림 모드는 위의 붕대 표시 그대로).
//     킹기태 = 방패와 방패 들던 팔이 없다, 어깨를 감았다 · 이앙기 = 한쪽 눈을 감았다 · 썽기원 = 말이 없다, 덧댄 다리 · 앗민 = 감은 손 · 쥬신형 = 한쪽 다리가 무릎 아래로 없다, 목발
//     황대웅 = 감은 두 손 · 정규창 = 귀와 머리를 감았다 · 김썬규 = 땅에 내려섰다, 팔걸이 · 이밍규 = 얼굴 반쪽을 감았다 · 킹태곤 = 허리를 감고 굽혔다, 지팡이를 짚는다
//   다치기 전의 모습(병과의 10단 그림)을 그대로 읽어 와 그 위에 덧그린다. 그리는 일은 art2.js 의 사람 그리기가 하고, 여기서는 네 가지만 시킨다 (S.bend 숙임 · S.noBackArm · S.stump · S.post 덧그림).
//   모두 조금 숙이고(다리를 다친 사람은 더), 걸을 때 한 발마다 몸이 기운다 (절뚝임). 엔진의 사람(자리 · 빠르기 · 능력)은 건드리지 않는다: 화면이 그릴 때 그림 이름만 바꿔 넣는다.
//   그림은 한 번 구워 두고 다시 쓴다 (프레임마다 새로 그리지 않는다 · 싸움터를 지을 때 미리 굽는다).
var AT = DS.artTools, HT = DS.artHumanTools, WREG = {}, NOTAG = [], LORD = 'warlord_mundong';      // WREG: 병과 → 다치기 전의 그림 이름 · LORD: 서막의 맹주 그림 (art3.js · 본편 맺음의 노인 elder_mundong 은 그대로 둔다)
var BANDC = [226, 212, 180], BLD = [156, 24, 38], BLD2 = [198, 54, 62], WOODC = '#6e4c2c';      // 붕대는 흰 갑옷 · 흰 옷과 가려 보이게 삼베빛으로, 테는 굵게
var WBEND = { inf: 0.07, arc: 0.05, cav: 0.12, pike: 0.06, mar: 0.08, cle: 0.07, mon: 0.06, fly: 0.08, mag: 0.07, sha: 0.3 }, WLIMP = { cav: 0.1, mar: 0.1, sha: 0.08 }, WFOOT = { cav: 1, fly: 1 };      // 숙임 · 절뚝임 · 탈것에서 내린 사람
function wArt() { return P.woundArt !== false && DS.ART === 'new' && !!(AT && HT && DS.artHuman && DS.artSpecOf); }
function wName(cls, orig) { var hs = orig.indexOf('#'), q = []; if (DS.rimOf) q.push('r=' + DS.rimOf(10)); if (hs > 0) q.push(orig.slice(hs + 1)); return 'pw' + cls + (q.length ? '#' + q.join(',') : ''); }      // 10단의 금빛 테는 그대로
function wBand(g, f, sd) { AT.part(g, f, BANDC, { sd: sd == null ? 1.1 : sd, hl: 0.5, ln: 1.25 }); }
function wRib(g, pts) { AT.line(g, pts, 'rgba(132,116,84,.95)', 0.6); }      // 감은 줄
function wStain(g, x, y, rx, ry) { g.fillStyle = AT.css(BLD); g.beginPath(); AT.E(g, x, y, rx, ry, 0.3); AT.E(g, x + rx * 0.75, y + ry * 0.5, rx * 0.5, ry * 0.55, 0); AT.E(g, x - rx * 0.8, y + ry * 0.2, rx * 0.4, ry * 0.5, 0); g.fill(); g.fillStyle = AT.css(BLD2); g.beginPath(); AT.E(g, x - rx * 0.1, y - ry * 0.2, rx * 0.42, ry * 0.36, 0.3); g.fill(); }      // 붕대에 밴 피: 번진 얼룩 (둥근 점이 아니게)
function wFace(g) { g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.closePath(); }      // 얼굴의 테 (art2.js headFront 와 같다)
function wOnFace(g, fn) { g.save(); g.beginPath(); wFace(g); g.clip(); g.beginPath(); g.rect(8, 15.7, 48, 30); g.clip(); fn(); g.restore(); }      // 얼굴 안쪽, 관 아래로만
function wBrow(g, sx) { wBand(g, function (q) { q.rect(12, 16, 38, 4.1); }, 0.8); if (sx != null) wStain(g, sx, 18.1, 2.3, 1.4); }      // 이마를 두른 붕대
function wMitt(g, x0, y0, x1, y1) { wBand(g, HT.cap(x0, y0, x1, y1, 3)); wBand(g, HT.circ(x1, y1, 3.7)); wRib(g, [x1 - 3, y1 - 1.4, x1 + 2.8, y1 - 2]); wStain(g, x1 + 0.5, y1 + 0.6, 2.1, 1.6); }      // 감은 팔뚝과 손
function wGrim(g, S, headT) {      // 다문 입 (웃는 입을 지우고): 아파도 서 있는 얼굴. 치고 맞는 자세는 제 표정 그대로
  if (S.pose === 'atk' || S.pose === 'hit') return;
  headT(function () { var sk = S.C('s'); g.fillStyle = AT.css(sk); g.beginPath(); AT.E(g, 37, 32.1, 2.5, 1.35); g.fill(); AT.curve(g, 35.2, 33, 37, 31.2, 38.8, 33, AT.css(AT.ink(sk)), 0.85); });
}
var WPOST = {
  inf: function (g, S, upper) { upper(function () {      // 방패 들던 팔이 없다: 가슴을 가로질러 감고, 어깨 끝을 싸맸다
    wBand(g, function (q) { AT.poly(q, [20.6, 40.6, 38.2, 36.3, 39.4, 39.8, 21.8, 44.1]); }, 0.9);
    wBand(g, HT.el(20.2, 43.7, 4.2, 4.3, 0.2)); wRib(g, [16.8, 42.4, 23.8, 41.6]); wRib(g, [16.6, 44.8, 23.8, 44.2]);
    wStain(g, 19.9, 45.9, 2.9, 1.9); wStain(g, 25.6, 40.7, 1.5, 1);
  }); },
  arc: function (g, S, upper, headT) { headT(function () {      // 한쪽 눈: 머리를 비스듬히 감고, 눈 위에 덧댔다
    wOnFace(g, function () { wBand(g, function (q) { AT.poly(q, [47.6, 18.8, 44.4, 13.4, 15.2, 31.6, 18.4, 37]); }, 0.9); wRib(g, [39.6, 17.6, 42.4, 22.4]); wRib(g, [25.4, 26.4, 28.2, 31.2]); wRib(g, [19.4, 30.2, 22, 34.8]); });
    wBand(g, HT.el(32.9, 26.2, 4.1, 4.3, -0.5)); wStain(g, 32.7, 27.4, 1.9, 1.5);
  }); },
  cav: function (g, S, upper, headT) {      // 말에서 떨어졌다: 덧댄 다리 (나무 두 쪽과 붕대), 이마에도 붕대
    if (!S.bust) {
      g.save(); g.translate(0, S.step === 2 ? -2.2 : 0);
      [53.2, 56.1, 59].forEach(function (y) { wBand(g, function (q) { AT.RR(q, 30.4, y, 9.4, 2.6, 1.1); }, 0.6); });
      [30.7, 39.5].forEach(function (x) { AT.part(g, HT.cap(x, 52.6, x, 61, 1.1), WOODC, { sd: 0.5, hl: 0.3 }); });
      wStain(g, 35.2, 57.3, 2.6, 1.7); g.restore();
    }
    headT(function () { wOnFace(g, function () { wBrow(g, 38.4); }); });
  },
  pike: function (g, S, upper) { upper(function () { var h = S._hand || [44.5, 47.5]; wMitt(g, h[0] - 2.4, h[1] - 3.9, h[0], h[1]); }); },      // 창을 쥐던 손
  mar: function (g, S) {      // 한쪽 다리가 무릎 아래로 없다: 싸맨 끝과 목발
    if (S.bust) return;
    AT.part(g, HT.cap(22.2, 41.8, 19.2, 60.8, 1.25), WOODC, { sd: 0.6, hl: 0.3 }); AT.part(g, HT.cap(18.8, 41.5, 25.8, 40.4, 1.45), WOODC, { sd: 0.6, hl: 0.3 });
    wBand(g, function (q) { AT.RR(q, 23.6, 54.1, 7.6, 4.9, 2.3); }, 0.9); wRib(g, [24.2, 55.7, 30.6, 55.4]); wStain(g, 27.4, 57.9, 2.7, 1.3);
  },
  cle: function (g, S, upper) { upper(function () {      // 덴 두 손: 팔뚝까지 감았다
    var p = S.pose, h = S._hand || [44.5, 47.5], b = p === 'atk' ? [21.5, 45] : p === 'hit' ? [17.5, 42] : [19.5, 47];
    wMitt(g, (23.4 + b[0]) / 2, (39.5 + b[1]) / 2, b[0], b[1] + 0.4);
    wMitt(g, (39.2 + h[0]) / 2 + 1, (39.6 + h[1]) / 2, h[0], h[1]);
  }); },
  mon: function (g, S, upper, headT) { headT(function () {      // 귀: 이마를 두르고 두 귀를 덮어 턱 밑으로 내려 감았다
    wOnFace(g, function () { wBrow(g, null); wBand(g, function (q) { q.rect(20.6, 18, 4, 20); }, 0.7); });
    wBand(g, HT.el(22.6, 27.4, 3.8, 4.9, 0)); wStain(g, 22.3, 28.7, 1.7, 1.9);
    wBand(g, HT.el(44.2, 26.3, 2, 4, 0)); wStain(g, 44.2, 27.4, 0.8, 1.3);
  }); },
  fly: function (g, S, upper) { upper(function () {      // 부서진 어깨: 목에 걸어 맨 팔걸이 (다시는 날지 못한다)
    wBand(g, function (q) { AT.poly(q, [24.4, 37.3, 26.7, 37.1, 24.5, 43.2, 22.2, 42.8]); }, 0.5);
    wBand(g, function (q) { AT.poly(q, [35.3, 37.1, 37.5, 37.5, 35.9, 43.2, 33.7, 42.6]); }, 0.5);
    wBand(g, function (q) { AT.poly(q, [20.4, 42, 36.9, 41, 35.9, 48.9, 26, 50, 21.2, 47.6]); }, 1.6);
    wRib(g, [22, 44.4, 35.9, 43.4]); wRib(g, [22.6, 46.7, 35.4, 45.9]);
    AT.part(g, HT.circ(36.7, 45.3, 2), S.C('s'), { sd: 0.6 });
    wStain(g, 24.2, 43.8, 2.9, 1.9);
  }); },
  mag: function (g, S, upper, headT) { headT(function () {      // 덴 얼굴: 반쪽을 감았다
    wOnFace(g, function () {
      wBand(g, function (q) { q.rect(12, 14, 22.2, 26); }, 1.6); wBrow(g, null);
      wRib(g, [16, 23.4, 34, 21.6]); wRib(g, [16, 27.6, 34, 25.8]); wRib(g, [17, 31.8, 34, 30]); wRib(g, [20, 35.6, 34, 34]);
      wStain(g, 24.8, 29.6, 3.3, 2.5);
    });
  }); },
  sha: function (g, S, upper) { upper(function () {      // 허리: 넓게 감았다 (숙인 몸은 S.bend, 짚은 것은 제 지팡이)
    wBand(g, function (q) { AT.RR(q, 20.1, 45.2, 22.2, 5, 1.8); }, 1);
    wRib(g, [25.6, 45.6, 25.2, 49.9]); wRib(g, [31, 45.8, 30.8, 50.1]); wRib(g, [36.4, 45.6, 36.6, 49.9]);
    wStain(g, 23.3, 47.8, 2.6, 1.6);
  }); }
};
function woundSpec(cls) {
  if (!WPOST[cls] || !AT || !HT) return null;
  var orig = WREG[cls] || DS.lookName(cls, 10), hs = orig.indexOf('#'), sp = DS.artSpecOf(hs > 0 ? orig.slice(0, hs) : orig, null, hs > 0 ? orig.slice(hs + 1) : '');
  if (!sp || !sp.S) return null;
  var S = {}, k, lurch = WLIMP[cls] || 0.04;
  for (k in sp.S) S[k] = sp.S[k];
  S.ride = 0; S.bust = 0; S.bend = WBEND[cls] || 0.06;      // 탈것에서 내렸다 (썽기원 · 김썬규)
  S.post = function (g, S2, upper, headT) { WPOST[cls](g, S2, upper, headT); wGrim(g, S2, headT); };
  S.items = (S.items || []).filter(function (n) { return !(cls === 'inf' && n === 'shield'); });
  if (cls === 'inf' || cls === 'fly') S.noBackArm = 1;
  if (cls === 'mar') S.stump = 0;
  return { kind: 'human', S: S, aura: sp.aura ? { lv: 1, c: sp.aura.c } : null, olw: sp.olw, wound: cls,      // 몸을 두르던 빛도 사그라든다 (빛살과 빛 고리가 걷힌다)
    draw: function (g, pose, step, maskOnly) {
      S.pose = pose; S.step = step; S.maskOnly = maskOnly;
      g.save(); if (step === 1 && !pose) { g.translate(31, 61.5); g.rotate(lurch); g.translate(-31, -60.7); }      // 절뚝임: 다친 쪽 발을 디딜 때 몸이 앞으로 기운다
      DS.artHuman(g, S); g.restore();
    } };
}
DS.prologueWoundName = function (cls) { return wArt() && WPOST[cls] ? wName(cls, WREG[cls] || DS.lookName(cls, 10)) : null; };      // 다친 모습의 그림 이름 (한 장으로 보기 tools/prolsheet.js · 시험)
if (DS.artSpec2) { var artSpec0 = DS.artSpec2; DS.artSpec2 = function (name) { var m = /^pw([a-z]+)$/.exec(name), w = m ? woundSpec(m[1]) : null; return w || artSpec0.apply(this, arguments); }; }
// 다친 순간 발밑에 떨어진 핏방울 (그림만 · 땅 위, 사람들 아래)
var WDROP = [[-0.34, 0.62, 2.1], [0.3, 0.74, 1.5], [-0.1, 0.92, 1.1], [0.52, 0.5, 0.9]];
function drawDrops(g, list) {      // 한 빛깔에 한 번씩만 칠한다 (방울마다 따로 칠하지 않는다)
  var i, d; if (!list.length) return;
  g.fillStyle = 'rgba(128,18,32,.85)'; g.beginPath(); for (i = 0; i < list.length; i++) { d = list[i]; g.moveTo(d.x + d.r, d.y); g.ellipse(d.x, d.y, d.r, d.r * 0.5, 0, 0, 6.2832); } g.fill();
  g.fillStyle = 'rgba(178,34,48,.85)'; g.beginPath(); for (i = 0; i < list.length; i++) { d = list[i]; if (d.r > 1.2) { g.moveTo(d.x - d.r * 0.2 + d.r * 0.45, d.y - d.r * 0.08); g.ellipse(d.x - d.r * 0.2, d.y - d.r * 0.08, d.r * 0.45, d.r * 0.2, 0, 0, 6.2832); } } g.fill();
}

// ── 싸움이 남긴 것: 문이 잠긴 뒤, 살아남은 열 사람 (글자 없는 그림 한 장 · 가로로 길다) ──
//   누가 서 있고, 누가 실려 있고, 누가 누구에게 기대는지. 다친 곳은 있는 그대로 그린다 (주인 결정). 본편의 10단 모습 위에 붕대와 빈 자리를 덧그린다.
//   그림 칸은 96×96 (10단 모습의 크기). 왼쪽부터: 앗민 · 쥬신형 · 썽기원 · 킹기태 · 황대웅 | 정규창 · 김썬규 · 이앙기 · 이밍규 · 킹태곤
var AFTER = [
  { c: 'pike', x: 104, r: 0.02 }, { c: 'mar', x: 212, r: -0.11 }, { c: 'cav', x: 372, lie: true }, { c: 'inf', x: 566, r: 0 }, { c: 'cle', x: 668, r: 0.03 },
  { c: 'mon', x: 856, r: -0.03 }, { c: 'fly', x: 972, r: 0 }, { c: 'arc', x: 1100, r: 0.02 }, { c: 'mag', x: 1204, r: 0.12 }, { c: 'sha', x: 1338, r: 0.1 }
];
function wrap(g, x, y, w, h, rot, stain) {      // 붕대 한 군데: 감은 줄과 밴 피
  g.save(); g.translate(x, y); g.rotate(rot || 0);
  g.fillStyle = '#120e1c'; g.fillRect(-w / 2 - 1.2, -h / 2 - 1.2, w + 2.4, h + 2.4);
  g.fillStyle = '#e9dfc8'; g.fillRect(-w / 2, -h / 2, w, h);
  g.fillStyle = '#b9ad92'; for (var q = 1; q * 4 < w; q++) g.fillRect(-w / 2 + q * 4 - 0.4, -h / 2, 0.8, h);
  if (stain) { g.fillStyle = '#9c1d2b'; g.beginPath(); g.ellipse(stain[0], stain[1], stain[2], stain[3] || stain[2] * 0.7, 0.3, 0, 6.2832); g.fill(); g.fillStyle = '#c23a45'; g.beginPath(); g.ellipse(stain[0] + 0.6, stain[1] - 0.3, stain[2] * 0.45, stain[2] * 0.3, 0.3, 0, 6.2832); g.fill(); }
  g.restore();
}
function cutOut(g, fn) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); fn(g); g.fill(); g.restore(); }
// 한 사람의 그림 (96×96 칸): 본편 모습에 다친 곳을 덧그린다
function afterFig(cls) {
  var c = document.createElement('canvas'); c.width = c.height = 96; var g = c.getContext('2d'), spr = null, wn0 = DS.prologueWoundName ? DS.prologueWoundName(cls) : null;
  if (wn0) { try { spr = DS.spriteCanvas(wn0, null, { hd: 1 }); if (spr) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (cls === 'cav') { g.beginPath(); g.ellipse(47, 33, 31, 25.5, 0, 0, 6.2832); g.clip(); } g.drawImage(spr, 0, 0, 96, 96); return c; } } catch (x0) { spr = null; } }      // 싸움터에서 본 그 다친 모습 그대로 (몸에 감긴 붕대). 아래의 네모난 붕대는 옛 그림 모드에서만
  try { spr = DS.spriteCanvas(DS.lookName(cls, 10), null, { hd: 1 }); } catch (x) { spr = null; }
  if (spr) { if (cls === 'cav') { g.save(); g.beginPath(); g.ellipse(52, 34, 25, 28, 0, 0, 6.2832); g.clip(); g.drawImage(spr, 0, 0, 96, 96); g.restore(); } else g.drawImage(spr, 0, 0, 96, 96); }      // 썽기원은 들것에 누웠다: 얼굴만 쓴다 (말은 없다)
  switch (cls) {
    case 'inf':      // 방패를 들던 왼팔이 없다: 방패와 팔을 지우고, 어깨에 감은 붕대
      cutOut(g, function (q) { q.ellipse(27, 72, 13, 17, 0, 0, 6.2832); }); cutOut(g, function (q) { q.ellipse(36, 63, 7, 8, 0, 0, 6.2832); });
      wrap(g, 40, 60, 11, 12, 0.25, [-1, 3.5, 4.2, 3]); break;
    case 'arc': wrap(g, 55, 40, 40, 6, 0.32, null); wrap(g, 63, 44, 11, 9, 0.32, [0.5, 0.5, 2.6]); break;      // 한쪽 눈
    case 'mag': wrap(g, 52, 31, 38, 5.5, -0.1, null); wrap(g, 46, 45, 13, 15, 0, [-1, 2, 2.4]); break;      // 얼굴 반쪽
    case 'mon': wrap(g, 37, 42, 7, 13, 0, [0, 1, 2.2]); wrap(g, 68, 42, 7, 13, 0, [0, 1, 2.2]); wrap(g, 52, 54, 26, 4, 0, null); break;      // 두 귀
    case 'cle': wrap(g, 33, 66, 10, 9, 0.2, [0, 1, 2.2]); wrap(g, 86, 73, 10, 9, -0.2, [0, 1, 2.2]); break;      // 덴 두 손
    case 'fly':      // 부서진 어깨: 팔걸이
      g.fillStyle = '#120e1c'; g.beginPath(); g.moveTo(35, 55); g.lineTo(58, 51); g.lineTo(57, 73); g.lineTo(37, 71); g.closePath(); g.fill();
      g.fillStyle = '#e9dfc8'; g.beginPath(); g.moveTo(37, 57); g.lineTo(56, 53.5); g.lineTo(55.2, 71); g.lineTo(39, 69.4); g.closePath(); g.fill();
      g.strokeStyle = '#b9ad92'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(39, 60); g.lineTo(55, 57); g.moveTo(39.5, 64.5); g.lineTo(55, 62.5); g.stroke();
      g.fillStyle = '#9c1d2b'; g.beginPath(); g.ellipse(42, 58.5, 2.6, 1.8, 0, 0, 6.2832); g.fill(); break;
    case 'pike': wrap(g, 70, 64, 9, 9, 0, [0.5, -1.5, 2.4]); break;      // 창을 쥐던 손
    case 'mar':      // 왼쪽 다리가 무릎 아래로 없다
      cutOut(g, function (q) { q.rect(33, 81, 19, 16); }); wrap(g, 43, 80, 12, 6, 0, [0, 1.8, 3, 1.6]); break;
    case 'sha': wrap(g, 53, 71, 30, 5.5, 0, null); break;      // 허리
    case 'cav': wrap(g, 52, 22, 34, 5, -0.08, [9, 0, 2.2]); break;      // 이마
  }
  return c;
}
function afterArt() {
  var W = 1520, H = 400, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  var g = cv.getContext('2d'), i, x, T2 = towerPaths(), base = 368, gr;
  // 새벽이 오기 전의 하늘 · 멀리 성벽과 잠긴 문 · 그 위의 빛의 탑
  gr = g.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, '#0b0a1c'); gr.addColorStop(0.6, '#1c1838'); gr.addColorStop(1, '#3a2a4c'); g.fillStyle = gr; g.fillRect(0, 0, W, 260);
  for (i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.25 + (i % 5) * 0.1) + ')'; g.fillRect((i * 211) % W, (i * 89) % 170, 1.6, 1.6); }
  g.save(); g.translate(W / 2, 154); g.scale(0.56, 0.56);
  if (T2.legs) { g.shadowColor = 'rgba(255,236,170,.7)'; g.shadowBlur = 26; g.fillStyle = '#fff3cf'; g.fill(T2.legs); g.fill(T2.shaft); g.fill(T2.dish); g.shadowBlur = 0; }
  g.restore();
  g.fillStyle = '#17132a'; g.fillRect(0, 196, W, 70); for (x = 0; x < W; x += 34) g.fillRect(x, 186, 20, 12);      // 성벽
  g.fillStyle = '#0e0b1c'; g.fillRect(W / 2 - 92, 150, 184, 116); g.fillStyle = '#2a2244'; g.fillRect(W / 2 - 74, 166, 148, 100); g.fillStyle = '#17132a'; g.fillRect(W / 2 - 1.5, 166, 3, 100); g.fillStyle = '#8a6f3a'; g.fillRect(W / 2 - 40, 212, 80, 7);      // 잠긴 문과 빗장
  // 땅 · 빛줄기가 지나간 자리 · 싸움터에 남은 것
  gr = g.createLinearGradient(0, 258, 0, H); gr.addColorStop(0, '#2a2140'); gr.addColorStop(1, '#151024'); g.fillStyle = gr; g.fillRect(0, 258, W, H - 258);
  gr = g.createLinearGradient(W / 2 - 190, 0, W / 2 + 190, 0); gr.addColorStop(0, 'rgba(8,4,14,0)'); gr.addColorStop(0.25, 'rgba(8,4,14,.7)'); gr.addColorStop(0.75, 'rgba(8,4,14,.7)'); gr.addColorStop(1, 'rgba(8,4,14,0)'); g.fillStyle = gr; g.fillRect(W / 2 - 190, 258, 380, H - 258);
  for (i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,' + (130 + (i % 3) * 30) + ',90,.6)'; g.fillRect(W / 2 - 150 + (i * 53) % 300, 266 + (i * 37) % 120, 2.4, 2.4); }
  var junk = [[60, 300, '#8fd3ff', 1], [330, 384, '#f6cf57', -1], [560, 296, '#ff8f5a', 1], [900, 300, '#7ee0b0', -1], [1130, 388, '#b181e6', 1], [1330, 300, '#ffffff', -1], [1470, 380, '#ff6b7d', 1]];
  junk.forEach(function (j, n) {      // 쓰러진 깃발과 부러진 창대
    var col = DS.FLAG ? DS.FLAG[LINE[(n * 3) % LINE.length]] || j[2] : j[2];
    g.save(); g.translate(j[0], j[1]); g.scale(j[3] * 2.2, 2.2); g.rotate(0.14);
    g.strokeStyle = '#0e0b1c'; g.lineWidth = 3; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); g.strokeStyle = '#7a5e3e'; g.lineWidth = 1.4; g.stroke();
    if (n % 3 !== 2) { g.fillStyle = '#0e0b1c'; g.beginPath(); g.moveTo(1, -0.6); g.lineTo(14, -0.6); g.lineTo(13, 8); g.lineTo(8, 6.4); g.lineTo(3.4, 8.6); g.closePath(); g.fill(); g.globalAlpha = 0.8; g.fillStyle = col; g.beginPath(); g.moveTo(2, 0.6); g.lineTo(12.8, 0.6); g.lineTo(12, 6.4); g.lineTo(8, 5.2); g.lineTo(4.2, 6.8); g.closePath(); g.fill(); }
    g.restore();
  });
  // 열 사람
  AFTER.forEach(function (a) {
    var f = afterFig(a.c), sz = 150;
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(a.x, base + 4, a.lie ? 92 : 44, 9, 0, 0, 6.2832); g.fill();
    if (a.lie) {      // 썽기원: 들것에 누웠다. 덧댄 다리가 이불 밖으로 나와 있다
      g.strokeStyle = '#0e0b1c'; g.lineWidth = 9; g.beginPath(); g.moveTo(a.x - 108, base - 6); g.lineTo(a.x + 112, base - 6); g.stroke(); g.strokeStyle = '#7a5e3e'; g.lineWidth = 5; g.stroke();
      g.fillStyle = '#0e0b1c'; g.fillRect(a.x - 92, base - 30, 186, 24); g.fillStyle = '#cfc6b0'; g.fillRect(a.x - 89, base - 27, 180, 18);
      g.save(); g.translate(a.x - 62, base - 34); g.rotate(-1.25); g.drawImage(f, -sz / 2, -sz * 0.36, sz, sz); g.restore();
      g.fillStyle = '#0e0b1c'; g.beginPath(); g.roundRect(a.x - 34, base - 62, 104, 40, 14); g.fill(); g.fillStyle = '#4a4470'; g.beginPath(); g.roundRect(a.x - 31, base - 59, 98, 34, 12); g.fill();      // 이불
      g.fillStyle = '#5d578a'; g.fillRect(a.x - 26, base - 52, 86, 4);
      // 덧댄 다리: 나무 두 쪽 사이의 감은 다리와 발 (이불 밖으로 나와 있다)
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.fillStyle = '#0e0b1c'; g.beginPath(); g.roundRect(a.x + 56, base - 49, 52, 18, 8); g.fill(); g.beginPath(); g.ellipse(a.x + 108, base - 45, 9, 14, 0.12, 0, 6.2832); g.fill();
      g.fillStyle = '#8a8296'; g.beginPath(); g.ellipse(a.x + 108, base - 45, 6.4, 11.4, 0.12, 0, 6.2832); g.fill();
      g.fillStyle = '#d9cba6'; g.beginPath(); g.roundRect(a.x + 58, base - 47, 46, 14, 6); g.fill();
      g.strokeStyle = 'rgba(128,112,80,.9)'; g.lineWidth = 1.3; g.beginPath(); for (var q = 0; q < 6; q++) { g.moveTo(a.x + 64 + q * 7, base - 47); g.lineTo(a.x + 60 + q * 7, base - 33.4); } g.stroke();
      g.fillStyle = 'rgba(140,28,40,.8)'; g.beginPath(); g.ellipse(a.x + 80, base - 38.5, 6.5, 3, 0.2, 0, 6.2832); g.ellipse(a.x + 86, base - 36.6, 3.2, 1.7, 0, 0, 6.2832); g.fill();
      [-52, -31].forEach(function (yy) { g.strokeStyle = '#0e0b1c'; g.lineWidth = 6; g.beginPath(); g.moveTo(a.x + 58, base + yy); g.lineTo(a.x + 104, base + yy + 0.8); g.stroke(); g.strokeStyle = '#7a5e3e'; g.lineWidth = 3.4; g.stroke(); });
      return;
    }
    g.save(); g.translate(a.x, base); g.rotate(a.r || 0);
    if (a.c === 'mar') { g.strokeStyle = '#0e0b1c'; g.lineWidth = 7; g.beginPath(); g.moveTo(-34, -70); g.lineTo(-26, 2); g.moveTo(-46, -70); g.lineTo(-22, -70); g.stroke(); g.strokeStyle = '#8a6a44'; g.lineWidth = 3.6; g.stroke(); }      // 목발
    g.drawImage(f, -sz / 2, -sz + 4, sz, sz);
    if (a.c === 'sha') { g.strokeStyle = '#0e0b1c'; g.lineWidth = 7; g.beginPath(); g.moveTo(52, -58); g.lineTo(60, 4); g.stroke(); g.strokeStyle = '#8a6a44'; g.lineWidth = 3.6; g.stroke(); }      // 지팡이
    g.restore();
  });
  // 킹기태의 방패는 발치에 놓여 있다
  g.save(); g.translate(506, base - 2); g.rotate(-0.35); g.fillStyle = '#0e0b1c'; g.beginPath(); g.ellipse(0, 0, 25, 13, 0, 0, 6.2832); g.fill(); g.fillStyle = '#5b7fb8'; g.beginPath(); g.ellipse(0, 0, 21.5, 10.5, 0, 0, 6.2832); g.fill(); g.fillStyle = '#e8c15a'; g.beginPath(); g.ellipse(0, 0, 6, 3.2, 0, 0, 6.2832); g.fill(); g.restore();
  return cv;
}
DS.prologueAfterArt = afterArt;

// ── 싸움 만들기 ──
function spec(cls, L, id) {
  var ch = { id: id, cls: cls, L: L }; DS.stdGear(ch, DS.tierOfL(L));
  var u = DS.cmdSpec(ch, false); delete u.ch; return u;
}
// wait = 어스름을 아직 내보내지 않는다 (싸움 앞의 말 · 5.60.0): 맹주는 줄 앞에 서 있고, begin() 을 부르면 문이 열려 첫 무리가 나온다
function Battle(short, heroTag, wait) {
  var R = rows(), sim = new DS.Sim({ map: R, seed: 300, inv: {}, mode: 'scn', objective: null }), self = this;
  this.rows = R; this.sim = sim; this.short = !!short; this.anc = {}; this.sol = []; this.spawned = 0; this.kills = 0; this.fell = 0; this.ults = 0; this.gate = 0; this.kimIn = false; this.bigs = 0; this.qT = 0; this.keepT = 0; this.bend = 0; this.holding = true; this.rear = []; this.rearL = null; this.more = 0; this.solN = 0; this.moreQ = []; this.king = null;
  this.crowd = null; this.rearIn = null; this.flags = []; this.flagUp = 0.3; this.horde = []; this.poured = false;
  this.back = 0; this.burstN = 0; this.gap = null; this.wound = {}; this.scorch = []; this.decals = []; this.beams = []; this.solLive = 0;
  this.want = (short ? P.foesShort : P.foes).hold; this.open = true;
  LINE.forEach(function (cls, i) {
    var x = P.gx - 9 + i * 2, u = spec(cls, P.L.anc, 9000 + i), rr = short ? P.rowsShort : P.rows;
    rr.forEach(function (ry) { for (var rx = 0; rx < 2; rx++) self.rear.push({ cls: cls, x: x + rx, y: ry, on: true, spr: DS.lookName(cls, DS.tierOfL(P.L.sol)) }); });
    u.id = 'anc_' + cls; u.x = x; u.y = P.lineY; u.name = nameOf(cls); u.pro = 'anc';
    u.mhp = u.hp = Math.round(u.mhp * P.ancHp); u.mp = u.mmp = 9999;
    u.ult = ULT[cls]; u.ultP = u.ultR = 1; u.uc = 20 + (i * 37) % 60;
    u.st = 'side';      // 병사는 제 가주 곁에서 싸운다 (엔진의 「곁에」 태세)
    var a = sim.add(u); if (!a) return; self.anc[cls] = a; a.holdT = 1e9; a.post = { x: x, y: P.lineY, i: i };      // 줄을 지킨다: 닿는 적만 치고 자리를 뜨지 않는다 (엔진의 「옮긴 자리 지키기」). 마지막에 풀어 준다
    for (var j = 0; j < (short ? P.solShort : P.sol); j++) self.soldier(a, x + (j % 2), P.lineY + 2 + Math.floor(j / 2));
  });
  // 문을 닫은 맹주: 한창때의 싸움꾼 (갑옷 · 칼 · 금빛 이마 띠와 망토 · art3.js 의 warlord_mundong). 본편 맺음의 노인(elder_mundong)과 같은 사람이라 빛깔을 맞췄다. 줄 뒤에서 지켜보다가 왕이 나오면 혼자 나선다 (그동안은 누구도 그를 노리지 않는다)
  var k = spec('mon', P.L.anc, 9099);
  this.kimPost = { x: P.gx - 6, y: P.lineY + 1 };
  k.id = 'kim'; k.x = wait ? P.gx : this.kimPost.x; k.y = wait ? P.lineY - 3 : this.kimPost.y; k.name = heroTag || NONAME; k.pro = 'kim'; k.look = null; k.sprite = LORD; k.pal = null; k.flag = true; k.flagCol = '#f6cf57'; k.hero = true;      // 왼쪽 뒤에서 지켜본다 (빛줄기가 지나는 가운데 줄 밖)
  k.mhp = k.hp = k.mhp * 20; k.mp = k.mmp = 9999; k.skills = [];
  this.kim = sim.add(k); if (this.kim) this.kim.holdT = 1e9;
  sim.leader = this.anc.inf ? this.anc.inf.id : null; sim.heroId = this.kim ? this.kim.id : null; sim.combat = true;
  var kill0 = sim.kill;      // 열 선대와 맹주는 이 싸움에서 쓰러지지 않는다: 틱 사이에 한꺼번에 맞아도 엔진이 쓰러뜨리지 못하게 막는다 (5.58.0)
  sim.kill = function (v) { if (v && (v.pro === 'anc' || v.pro === 'kim')) { v.hp = Math.max(1, Math.round(v.mhp * 0.14)); return; } return kill0.apply(this, arguments); };
  if (wait) this.open = false; else this.begin();
  LINE.forEach(function (cls, i) { [34 + (i % 2), short ? 37 : 39 + (i % 2)].forEach(function (fy, j) { var r = self.rear.filter(function (q) { return q.cls === cls && q.y === fy; })[(i + j) % 2]; if (r) self.flags.push({ r: r, c: DS.FLAG[cls] || '#f6cf57' }); }); });
  if (P.rear && typeof document !== 'undefined') { try { this.rearL = rearBuild(this.rear); } catch (x) { this.rearL = null; } }
}
var BP = Battle.prototype;
// 문이 열린다: 첫 무리가 문과 앞마당에 나온다
BP.begin = function () {
  this.open = true;
  if (this.poured) { this.horde.forEach(function (h) { h.u.busy = 0.1 + (h.i % 7) * 0.12; }); this.horde = []; return; }      // 이미 앞마당을 메웠다: 한꺼번에 달려든다
  for (var i = 0; i < Math.round(this.want * 0.7); i++) this.spawn(i % 3 === 0 ? P.top + 7 + (i % 4) : null);
};
// 어스름이 문에서 걸어 나와 앞마당에 줄지어 선다 (엔진은 아직 서 있다 · 대본이 한 칸씩 걸린다). 먼저 나온 것이 가장 앞까지 온다
var HROW = 17;
BP.pour = function (n) {
  this.poured = true;
  for (var i = 0; i < n; i++) {
    var e = this.spawn(P.top + 1 + (i % 4)); if (!e) continue;
    var k = this.hordeN = (this.hordeN || 0) + 1, c = (k - 1) % HROW, row = Math.floor((k - 1) / HROW);
    e.busy = 1e6; this.horde.push({ u: e, i: k, x: P.gx + (c & 1 ? 1 : -1) * Math.ceil(c / 2), y: P.top + 11 - row - (c % 3 === 1 ? 1 : 0) });
  }
};
BP.march = function (dur) {
  var sim = this.sim, L = this.horde, i, h, u, dx, dy, a, b;
  function go(u, x, y) { if (x < 1 || x > P.mw - 2 || !sim.fits(u, x, y)) return false; sim.moveTo(u, x, y); sim.emit({ t: 'move', id: u.id, x: x, y: y, dur: dur }); return true; }
  for (i = 0; i < L.length; i++) {
    h = L[i]; u = h.u; if (u.dead) continue; dx = h.x - u.x; dy = h.y - u.y; if (!dx && !dy) continue;
    a = [u.x, u.y + (dy > 0 ? 1 : dy < 0 ? -1 : 0)]; b = [u.x + (dx > 0 ? 1 : dx < 0 ? -1 : 0), u.y];
    if (u.y > P.top + 4 && Math.abs(dx) >= Math.abs(dy)) { var q = a; a = b; b = q; }
    if ((a[0] !== u.x || a[1] !== u.y) && go(u, a[0], a[1])) continue;
    if (b[0] !== u.x || b[1] !== u.y) go(u, b[0], b[1]);
  }
};
// 뒤에 남은 사람들까지 달려와 빈자리를 채운다 (왕이 나오기 앞)
BP.refill = function (t) { this.rear.forEach(function (r) { r.on = true; }); try { this.rearL = P.rear ? rearBuild(this.rear) : null; } catch (x) { this.rearL = null; } this.rearIn = { t0: t, dur: 1.8 }; this.flagUp = 1; };
// 왕의 빛줄기가 x 칸까지 훑었다: 거기까지의 뒤에 선 사람들과, 줄 뒤쪽의 병사가 쓰러진다. 선대는 다치지 않는다 (이미 모두 크게 다쳤다)
BP.sweepTo = function (x) {
  var sim = this.sim, self = this, out = [], y0 = P.lineY + 3;
  this.rear.forEach(function (r) { if (r.on && r.x <= x) { out.push({ x: r.x, y: r.y, spr: r.spr }); rearTake(self.rearL, r); } });
  this.sol.forEach(function (u) { if (!u.dead && u.x <= x && u.y >= y0) sim.kill(u, null); });
  this.moreQ = [];
  return out;
};
// 병사 한 사람: 제 가주를 따르는 이름 없는 가문원 (엔진의 가문원 규칙 그대로 · 다치면 물러나고, 쓰러질 수 있다)
BP.soldier = function (a, x, y) {
  var s = spec(a.cls, P.L.sol, 9100 + this.solN);
  s.id = 'sol' + (this.solN++); s.role = 'merc'; s.owner = a.id; s.name = ''; s.mn = ''; s.pro = 'sol'; s.skills = []; s.mp = s.mmp = 0;
  s.mhp = s.hp = Math.round(s.mhp * P.solHp); s.x = x; s.y = y;
  var m = this.sim.add(s); if (m) this.sol.push(m);
  return m;
};
BP.live = function (side) { var c = 0, us = this.sim.units; for (var i = 0; i < us.length; i++) if (!us[i].dead && us[i].side === side) c++; return c; };
BP.spawn = function (y, big) {
  var sim = this.sim, t, u, mist = false;
  if (big) {
    u = DS.enemySpec(null, P.L.big, { boss: big, diff: 1, hm: P.bigHm, am: P.bigAm, x: P.gx - 1 + (this.bigs % 3 - 1) * 4, y: P.top + 5 });
    u.name = ''; u.title = ''; delete u.phase2; delete u.enr; u.pro = 'big'; this.bigs++;
  } else {
    t = MOBS[this.spawned % MOBS.length];
    mist = !y && this.spawned % 5 >= 2;      // 다섯에 둘은 문으로 걸어 나오고, 셋은 문 앞마당의 어스름 속에서 솟는다 (가운데로만 몰리지 않게 넓게)
    u = DS.enemySpec(t, P.L.foe, { diff: 1, hm: P.hm, am: P.am, x: mist ? 2 + Math.floor(sim.rand() * (P.mw - 4)) : P.gx - 2 + Math.floor(sim.rand() * 5), y: mist ? P.top + 5 + Math.floor(sim.rand() * 4) : y || P.top + 2 + Math.floor(sim.rand() * 3) });
    if (!u.pal && DS.ART_ZV && DS.ART_ZV[u.sprite] && DS.ART_ZV[u.sprite].nether) u.pal = 'z:nether';      // 보랏빛 땅의 빛깔 (sprites2.js 가 본편 화면의 땅을 보고 하던 일)
    u.pro = 'foe';
  }
  u.exp = 0; u.gold = 0;
  var e = sim.add(u); if (!e) return null;
  e.aggro = true; e.busy = 0.2 + sim.rand() * 0.4; e.gauge = 50; this.spawned++;
  if (mist) sim.emit({ t: 'blink', id: e.id, x: e.x, y: e.y });
  return e;
};
// 틱마다: 어스름을 채우고, 선대는 쓰러지지 않게 돌본다 (집을 세운 사람들이다. 다친 뒤로는 겨우 서 있을 만큼만)
BP.step = function (dt) {
  var sim = this.sim, k, a, i, n = 0, s;
  sim.update(dt); sim.combat = true;      // 싸움이 끝난 것으로 치지 않는다 (엔진의 쉼 · 화면의 평시 이름표가 끼어들지 않게)
  for (k in this.anc) { a = this.anc[k]; if (a.dead) continue; if (this.wound[k]) { if (a.hp < a.mhp * 0.14 || a.hp > a.mhp * 0.36) a.hp = Math.round(a.mhp * 0.28); } else if (a.hp < a.mhp * 0.45) a.hp = Math.round(a.mhp * 0.8); }      // 선대는 쓰러지지 않는다 (틱마다 살핀다). 다친 선대의 체력 막대는 낮게 머문다
  for (i = 0; i < this.sol.length; i++) if (!this.sol[i].dead) n++;
  this.solLive = n;
  if (n <= P.keep) for (i = 0; i < this.sol.length; i++) { s = this.sol[i]; if (!s.dead && s.hp < s.mhp * 0.5) s.hp = Math.round(s.mhp * 0.8); }      // 마지막 몇은 끝까지 선다
  this.qT -= dt; this.keepT -= dt;
  if (this.open && this.qT <= 0) {
    var lv = this.live('enemy');
    if (this.burstN > 0 && lv < P.maxFoes) { this.qT = 0.1; for (i = 0; i < 3 && this.burstN > 0; i++) { this.spawn(); this.burstN--; } }      // 물결: 한꺼번에 무더기로
    else if (lv < this.want) { this.qT = 0.22; this.spawn(); this.spawn(); }
  }
  if (this.keepT <= 0) {
    this.keepT = 0.4;
    for (k in this.anc) {
      a = this.anc[k]; if (a.dead) continue;
      a.mp = a.mmp;
      // 제자리: 돌진 기술로 멀리 나갔으면 걸어서 돌아온다. 줄이 밀리면(back) 다 같이 물러서고, 휘는 동안은 가운데 넷이 두 칸 더 물러선다. 내던져진 선대는 한동안 그 자리에 있다
      var px = a.post.x, py = a.post.y + this.back + (this.bend && a.post.i >= 3 && a.post.i <= 6 ? 2 : 0);
      if (a.away) { if (sim.t < a.away.until) { px = a.away.x; py = a.away.y; } else a.away = null; }
      if (this.holding && !a.casting && !a.order) { if (Math.abs(a.x - px) + Math.abs(a.y - py) > 2) sim.setOrder(a.id, { t: 'move', x: px, y: py }); else a.holdT = 1e9; }
    }
    // 쓰러진 병사의 자리는 뒤에서 달려온 병사가 채운다. 빛줄기가 지나간 뒤로는 뒤에 남은 사람이 있는 집만 (쓸려 간 집의 빈자리는 비어 있다)
    if (this.moreQ.length && sim.t >= this.moreQ[0].t) { var q = this.moreQ.shift(), own = sim.byId[q.o]; var rs = own && !own.dead ? this.rear.filter(function (r) { return r.on && r.cls === own.cls; })[0] : null; if (own && !own.dead && (rs || !this.beams.length) && this.soldier(own, rs ? rs.x : own.x, rs ? rs.y : Math.min(P.mh - 2, own.y + 8))) { this.more++; if (rs) rearTake(this.rearL, rs); } }
    if (this.kim && !this.kim.dead) this.kim.hp = this.kim.mhp;
  }
  // 전열을 점검하는 0.4초 사이에도 병사는 걷는다. 카메라가 비추는 동안은 매 걸음 뒤에 탄 자리를 비운다.
  var gap = this.gap;
  if (gap && sim.t < gap.until) {
    for (i = 0; i < this.sol.length; i++) {
      s = this.sol[i]; if (s.dead || s.x <= gap.x0 || s.x >= gap.x1) continue;
      var left = s.x < (gap.x0 + gap.x1) / 2, side = left ? -1 : 1, edge = left ? gap.x0 : gap.x1;
      // 양옆이 붐빌 때 안쪽 빈칸을 다시 고르지 않게, 탐색 범위를 바깥에만 둔다.
      var gp = sim.freeNear(edge + side, s.y, s.mt || 'foot', 1) || sim.freeNear(edge + 3 * side, s.y, s.mt || 'foot', 3);
      if (gp) { s.order = null; sim.moveTo(s, gp.x, gp.y); sim.emit({ t: 'move', id: s.id, x: gp.x, y: gp.y, dur: 0.3 }); }
    }
  }
};
BP.maul = function (x1, frac) {
  var sim = this.sim, self = this, out = { sol: 0, rear: [], spots: [] }, n = 0;
  this.sol.forEach(function (u) { if (u.dead || u.x > x1) return; if ((n++ % 5) < frac * 5) { out.sol++; out.spots.push({ x: u.x, y: u.y }); self.decals.length < 40 && self.decals.push({ k: 'blood', x: u.x, y: u.y }); sim.kill(u, null); } });
  n = 0; this.rear.forEach(function (r) { if (r.on && r.x <= x1 && (n++ % 5) < frac * 5) { out.rear.push({ x: r.x, y: r.y, spr: r.spr }); rearTake(self.rearL, r); } });
  this.moreQ = [];
  return out;
};
BP.surge = function (n, want) { this.burstN += n; if (want) this.want = want; };
// 선대 한 사람이 크게 다친다: 내던져지고(dx · dy 칸), 그 자리에 피가 남고, 한동안 거기 쓰러져 있다가 줄로 돌아온다. 쓰러지지는 않는다 (집을 세울 사람들이다)
BP.hurt = function (cls, dx, dy, drop) {
  var sim = this.sim, a = this.anc[cls]; if (!a || a.dead || this.wound[cls]) return null;
  var from = { x: a.x, y: a.y }, p = sim.freeNear(Math.max(1, Math.min(P.mw - 2, a.x + (dx || 0))), Math.max(P.top + 6, Math.min(P.mh - 3, a.y + (dy || 0))), a.mt || 'foot', 6);
  this.wound[cls] = true; a.hp = Math.round(a.mhp * 0.28); a.order = null;
  this.decals.push({ k: 'blood', x: from.x, y: from.y }); if (drop) this.decals.push({ k: drop, x: from.x, y: from.y, c: DS.FLAG[cls] });
  if (p && (p.x !== a.x || p.y !== a.y)) { sim.moveTo(a, p.x, p.y); sim.emit({ t: 'knock', id: a.id, x: p.x, y: p.y, big: true }); }
  a.away = { x: a.x, y: a.y, until: sim.t + 5 };
  return { cls: cls, from: from, to: { x: a.x, y: a.y } };
};
// 빛줄기: 문에서 싸움터 끝까지 한 줄(x0 부터 w 칸)을 쓸어 버린다. 그 줄의 병사는 모두 쓰러지고, 뒤에서 기다리던 사람들도 사라지고, 어스름도 타 버린다. 선대는 옆으로 내던져져 크게 다친다
BP.beam = function (x0, w) {
  var sim = this.sim, self = this, x1 = x0 + w - 1, mid = x0 + (w - 1) / 2, out = { x0: x0, w: w, sol: 0, foe: 0, rear: [], anc: [], spots: [], t: sim.t };
  function inL(x) { return x >= x0 && x <= x1; }
  sim.units.slice().forEach(function (u) {
    if (u.dead || !inL(u.x) || u === self.king || u === self.kim || u.y < P.top + 5) return;
    if (u.pro === 'sol') { out.sol++; out.spots.push({ x: u.x, y: u.y }); sim.kill(u, null); }
    else if (u.side === 'enemy') { out.foe++; self.fade(u, 0.3); }
  });
  this.rear.forEach(function (r) { if (r.on && inL(r.x)) { out.rear.push({ x: r.x, y: r.y, spr: r.spr }); rearTake(self.rearL, r); } });
  LINE.forEach(function (cls, i) {
    var a = self.anc[cls]; if (!a || a.dead) return;
    var mine = inL(a.post.x), left = a.post.x < mid || (a.post.x === mid && i % 2 === 0);
    if (!mine) {      // 제 자리는 그 줄 밖이다: 잠깐 들어와 있었으면 옆으로 튕겨 날 뿐 (다치는 것은 그 줄에 섰던 선대다)
      if (inL(a.x)) { var p = sim.freeNear(a.post.x, a.y, a.mt || 'foot', 6); if (p) { a.order = null; sim.moveTo(a, p.x, p.y); sim.emit({ t: 'knock', id: a.id, x: p.x, y: p.y }); } }
      return;
    }
    var h = self.hurt(cls, left ? x0 - 2 - a.x : x1 + 2 - a.x, 1 + (i % 2), cls === 'inf' ? 'shield' : null);
    if (h) out.anc.push(h);
  });
  // 가문의 깃발 둘이 그 줄에 쓰러져 남는다
  var fl = LINE.filter(function (c) { var a = self.anc[c]; return a && inL(a.post.x); });
  fl.slice(0, 2).forEach(function (c, j) { self.decals.push({ k: 'banner', x: self.anc[c].post.x + (j ? 0.6 : -0.2), y: P.lineY + 3 + j * 2, c: DS.FLAG[c], f: j ? -1 : 1 }); });
  this.moreQ = [];
  this.scorch.push({ x0: x0, w: w }); this.beams.push(out);
  if (w >= P.beamW) this.gap = { x0: x0, x1: x1, until: sim.t + 6.5 };
  return out;
};
// 필살기: 가득 채우고 엔진의 자동 겨눔으로. 쓸 자리가 없으면 가장 가까운 어스름에게
BP.ult = function (cls) {
  var sim = this.sim, u = this.anc[cls], S = u && DS.SKILLS[u.ult], foes, ok = false, f = null, bd = 1e9;
  if (!u || u.dead || !S || u.casting) return false;
  foes = sim.foes(u); if (!foes.length) return false;
  u.uc = 100; u.gauge = 100; u.busy = 0;
  try { ok = !!sim.aiUlt(u, foes); } catch (x) { ok = false; }
  if (!ok) {
    foes.forEach(function (e) { var d = Math.abs(e.x - u.x) + Math.abs(e.y - u.y); if (d < bd) { bd = d; f = e; } });
    u.uc = 100;
    try { ok = !!sim.cast(u, u.ult, S.tg === 'enemy' || S.tg === 'multi' ? f : S.tg === 'self' ? null : { x: f.x, y: f.y }, true); } catch (x2) { ok = false; }
  }
  return ok;
};
// 싸움터에서 스러진다 (쓰러진 것이 아니다): 문 안으로 빨려 드는 어스름 · 문 안으로 들어간 사람
BP.fade = function (u, t) { var sim = this.sim; if (!u || u.dead) return; u.dead = true; u.fled = true; u.deadT = sim.t; sim.unplace(u); sim._ver++; sim.emit({ t: 'die', id: u.id, flee: true, fade: t || 0.35 }); };
// 큰 몸이 설 자리를 비운다: 어스름은 스러지고, 우리 편은 아래쪽 빈칸으로 밀려난다
BP.clear = function (x0, y0, w, h, keep) {
  var sim = this.sim, x, y, o, p;
  for (y = y0; y < y0 + h; y++) for (x = x0; x < x0 + w; x++) {
    o = sim.at(x, y); if (!o || o === keep || o.dead) continue;
    if (o.side === 'enemy') { this.fade(o, 0.3); continue; }
    p = sim.freeNear(o.x, y0 + h + 1, o.mt || 'foot', 6);
    if (p && !(p.x >= x0 && p.x < x0 + w && p.y >= y0 && p.y < y0 + h)) { sim.moveTo(o, p.x, p.y); sim.emit({ t: 'knock', id: o.id, x: p.x, y: p.y }); }
  }
};
// 어스름의 왕: 본편의 마지막 보스 그 몸(두 칸 × 네 칸). 여기서는 대본이 움직인다 (스스로 싸우지 않고, 누구도 그를 겨누지 않는다 · 맞서는 것은 맹주 하나)
BP.kingOut = function () {
  var sim = this.sim, x = P.gx - 1, y = P.top + 1, u, e;
  this.clear(x, y, 2, 4, null);
  u = DS.enemySpec(null, P.L.big, { boss: 'duskking', diff: 1, x: x, y: y });
  u.name = ''; u.title = ''; delete u.phase2; delete u.enr; u.pro = 'king'; u.exp = 0; u.gold = 0; u.skills = []; u.mhp = u.hp = 1e7;
  e = sim.add(u); if (!e) return null;
  e.veil = true; e.aggro = true; e.busy = 1e6; this.king = e;
  return e;
};
BP.kingStep = function (dy, knock) {
  var sim = this.sim, k = this.king; if (!k || k.dead || !dy) return;
  var ny = Math.max(P.top + 1, k.y + dy), d = ny - k.y; if (!d) return;
  this.clear(k.x, d < 0 ? ny : k.y + 4, 2, Math.abs(d), k);
  sim.moveTo(k, k.x, ny);
  sim.emit(knock ? { t: 'knock', id: k.id, x: k.x, y: ny, big: true } : { t: 'move', id: k.id, x: k.x, y: ny, dur: 0.3 });
};
BP.kingGone = function () { var k = this.king; if (k && !k.dead) { this.sim.emit({ t: 'knock', id: k.id, x: k.x, y: k.y - 1, big: true }); this.fade(k, 0.55); } };
// 맹주가 한 칸: 앞을 막은 어스름은 베고, 우리 편과는 자리를 바꾼다. 닿으면 true
BP.kimTo = function (tx, ty, dur) {
  var sim = this.sim, k = this.kim; if (!k || k.dead) return true;
  k.veil = true; k.order = null;
  if (k.x === tx && k.y === ty) return true;
  var nx = k.x < tx ? k.x + 1 : k.x > tx ? k.x - 1 : k.x, ny = nx === k.x ? (k.y > ty ? k.y - 1 : k.y + 1) : k.y, o = sim.at(nx, ny), fx = k.x, fy = k.y;
  if (o && o !== k && !o.dead && o !== this.king) {
    if (o.side === 'enemy') { sim.emit({ t: 'atk', id: k.id, tid: o.id, kind: 'slash', tx: o.x, ty: o.y }); sim.kill(o, k); }
    else { sim.unplace(o); sim.unplace(k); o.x = fx; o.y = fy; sim.place(o); sim.emit({ t: 'move', id: o.id, x: fx, y: fy, dur: 0.16 }); }
  }
  if (sim.at(nx, ny) && sim.at(nx, ny) !== k) return false;      // 큰 몸이 아직 서 있다: 다음 박자에 다시
  sim.unplace(k); k.x = nx; k.y = ny; sim.place(k); k.face = 1;
  sim.emit({ t: 'move', id: k.id, x: nx, y: ny, dur: dur || 0.17 });
  return k.x === tx && k.y === ty;
};
BP.charge = function () { this.holding = false; for (var k in this.anc) { this.anc[k].holdT = 0; this.anc[k].stance = null; } };      // 줄을 풀고 문 앞까지 나아간다
BP.kimGone = function () { this.fade(this.kim, 0.9); this.kimIn = true; };
// 문이 닫히는 동안: 문턱의 어스름은 안으로 빨려 들어간다
BP.shutAt = function (c) {
  var sim = this.sim, self = this; this.gate = c; this.open = false;
  if (c > 0.25) sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy' && u.y <= P.top + 4) self.fade(u, 0.35); });
};
// 문이 잠기면 밖에 남은 어스름은 스러진다
BP.fadeFoes = function () { var self = this; this.sim.units.slice().forEach(function (u) { if (!u.dead && u.side === 'enemy') self.fade(u, 0.5 + (u.y % 5) * 0.12); }); };
BP.count = function (evs) {
  var i, e;
  for (i = 0; i < evs.length; i++) {
    e = evs[i];
    if (e.t === 'ult') this.ults++;
    else if (e.t === 'die' && !e.flee) { if (String(e.id).indexOf('sol') === 0) { this.fell++; var d = this.sim.byId[e.id]; if (d && d.owner) this.moreQ.push({ t: this.sim.t + 1.2, o: d.owner }); } else if (String(e.id).indexOf('anc_') !== 0 && e.id !== 'kim') this.kills++; }
  }
};
DS.PrologueBattle = Battle;

// ── 화면 ──
function faceOf(k, w) {      // w = 다친 선대의 그림 이름 (다친 뒤로는 말 상자의 얼굴에도 붕대가 보인다)
  try { return k === 'kim' ? U.sprTag(LORD, '', 2) : U.sprTag(w || DS.lookName(k, 10), '', 2); } catch (x) { return ''; }
}
// cb(이름): 이름 칸을 거쳤으면 적은 이름, 아니면 빈 글. opt = { ask 이름 칸부터 · name 이름 칸 없이 틀 때 쓸 이름 · skip 건너뛰기를 둘지 (없으면 기기 표시를 따른다) }
DS.prologue = function (cb, opt) {
  opt = opt || {};
  var fired = false, out = { name: '' }, done = function () { if (fired) return; fired = true; if (out.full) mark(); if (cb) { try { cb(out.name); } catch (x) { if (DS.DEBUG) throw x; } } };
  if (active && active.isConnected) return active;      // 이미 떠 있다: 둘을 겹쳐 띄우지 않는다 (먼저 뜬 것이 끝나면 창이 열린다)
  var o = null;
  try { o = open(done, opt, out); } catch (x) { if (DS.DEBUG) try { console.warn('prologue', x); } catch (y) {} try { var a = active; active = null; if (a && a.isConnected) a.close(); } catch (z) {} done(); return null; }      // 여는 도중의 오류: 떠 있던 것을 걷고 바로 넘긴다
  return o;
};
function open(done, opt, out) {
  var mode = opt.mode || cine(), cm = opt.calm != null ? !!opt.calm : calm(), short = mode === 'short', replay = opt.skip != null ? !!opt.skip : seen();      // replay: 이 기기에서 끝까지 본 적이 있다 = 건너뛰기를 둔다
  if (mode === 'off') { done(); return null; }      // 끈 설정: 틀지 않는다
  var hero = heroOf(opt.name), SYL = short ? SYL_SHORT : SYL_FULL;
  var html = '<div class="prol' + (cm ? ' calm' : '') + (short ? ' short' : '') + '" role="dialog" aria-label="서막" data-ph="card">' +
    '<canvas class="prol-cv px" aria-hidden="true"></canvas>' +
    '<div class="prol-pic" aria-hidden="true"></div>' +
    '<div class="prol-veil" aria-hidden="true"></div>' +
    '<div class="prol-flash" aria-hidden="true"></div>' +
    '<div class="prol-syl" aria-hidden="true" hidden></div>' +
    '<div class="prol-go" aria-hidden="true" hidden><b></b></div>' +
    '<div class="prol-card" aria-live="polite"><p></p></div>' +
    '<form class="prol-name" hidden autocomplete="off"><p class="prol-nh" id="prolNh"></p><label><small></small><input class="prol-nin" aria-labelledby="prolNh" maxlength="10" autocomplete="off" autocapitalize="off" spellcheck="false"></label><p class="prol-nt"></p><p class="prol-nq"></p><p class="prol-nerr" role="alert" hidden></p><button type="submit" class="prol-ngo"></button></form>' +
    '<div class="prol-cut" aria-hidden="true"></div>' +
    '<div class="prol-dock"><div class="prol-cap" hidden aria-live="polite"><span class="prol-face"></span><span class="prol-say"><b></b><i></i></span></div>' +
    '<div class="prol-do" hidden><p class="prol-hint"></p><button type="button" class="prol-act"><span></span><i></i></button></div></div>' +
    '<small class="prol-tap" hidden>' + esc(T.tap) + '</small>' +
    (replay ? '<button type="button" class="prol-skip">' + esc(T.skip) + '</button>' : '') + '</div>';      // 처음 볼 때는 건너뛰기가 없다 (주인 결정). 끝까지 한 번 본 기기에서만
  var o = active = U.overlay(html, 'modal prolog'), root = o.querySelector('.prol');
  var cv = root.querySelector('.prol-cv'), pic = root.querySelector('.prol-pic'), veil = root.querySelector('.prol-veil'), flashEl = root.querySelector('.prol-flash'), sylEl = root.querySelector('.prol-syl');
  var goEl = root.querySelector('.prol-go');
  var card = root.querySelector('.prol-card'), cardP = card.querySelector('p'), cap = root.querySelector('.prol-cap'), cut = root.querySelector('.prol-cut'), nameBox = root.querySelector('.prol-name');
  var doBox = root.querySelector('.prol-do'), hint = root.querySelector('.prol-hint'), act = root.querySelector('.prol-act'), tapEl = root.querySelector('.prol-tap'), skipEl = root.querySelector('.prol-skip');
  var timers = [], raf = 0, closed = false, prevBgm = '', B = null, V = null, art = null;
  var wn = {}, wseen = {}, drops = [], stillFn = null;      // 다친 선대: 병과 → 다친 모습의 그림 이름 · 화면에 다친 모습으로 그려진 병과 · 발밑의 핏방울 · 멈춘 그림 다시 그리기 (시험)
  var S = { ph: 'card', buzz: 0, tugBack: 0, caps: [], cards: [], prompts: [], syl: [], bubs: [], drawErr: '', t: 0, peak: 0, mode: mode, calm: cm, replay: replay, skipped: false, err: '', frames: 0, simMs: 0, drawMs: 0, simMax: 0, drawMax: 0, qual: P.lite ? 1 : 0, dog: 0, capped: false, tower: false, beatAt: performance.now(), beatBt: 0, frameAt: performance.now(), dogF: 0, run: 0, arc: [], beams: [], slow: 1, slowN: 0, wounds: [] };
  try { prevBgm = DS.Audio && DS.Audio.now ? DS.Audio.now() : ''; } catch (x) {}
  function bgm(n) { try { if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm(n); } catch (x) {} }
  function later(fn, ms) { var id = setTimeout(function () { if (closed) return; guard(fn); }, ms); timers.push(id); return id; }
  function guard(fn) { try { fn(); } catch (x) { fail(x); } }
  function fail(x) { S.err = String((x && x.message) || x); if (DS.DEBUG) { try { console.warn('prologue', x); } catch (y) {} } end(false); }      // 무슨 일이 있어도 새 판은 시작된다
  function stall(k) { return DS.prologueStall === k || DS.prologueStall === 'all'; }      // 시험: 저절로 넘어가는 것을 끈다 (지킴이가 일하는지 보려고)
  function beat() { S.beatAt = performance.now(); S.beatBt = bt; }      // 대목 하나가 넘어갔다 (지킴이가 본다)
  function stop() {
    closed = true; timers.forEach(clearTimeout); timers = [];
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (art && art.stop) { try { art.stop(); } catch (x) {} } art = null;
    bodies = null; toss = []; blasts = []; bubs = []; deadCv = {};
    if (V) { V.map = null; V.sim = null; V = null; } B = null;      // 싸움과 화면을 놓아 준다 (skillhall.js stop 과 같다)
    document.removeEventListener('keydown', onKey, true);
  }
  function end(skipped) {
    if (closed && !o.isConnected) return;
    S.skipped = !!skipped; S.ph = 'end';
    if (!skipped && !S.err && !S.capped) out.full = true;      // 끝까지 보았다: 다음부터는 건너뛰기가 있다 (건너뛰었거나 오류 · 시간 끝으로 끝난 것은 치지 않는다)
    stop();
    try { bgm(prevBgm || 'title'); } catch (x) {}
    if (active === o) active = null;
    if (o.isConnected) o.close(); else done();
  }
  o.onclose = function () { if (!closed) stop(); if (active === o) active = null; done(); };
  function phase(p) { S.ph = p; root.dataset.ph = p; beat(); }
  function failAt(p) { if (DS.prologueFail === p) throw new Error('prologue test fail: ' + p); }

  // ── 글 장면: 한 장씩. 누르면 다음 장, 가만히 두면 저절로 ──
  var cardNext = null, cardAt = 0;
  function showCard(text, ms, next) {
    cardP.innerHTML = hero.html(text); card.hidden = false; card.classList.remove('on'); void card.offsetWidth; card.classList.add('on');
    S.cards.push(hero.text(text)); cardAt = performance.now(); tapEl.hidden = false; beat();
    var t = stall('card') ? 0 : later(function () { if (cardNext === go) go(); }, ms);
    function go() { clearTimeout(t); cardNext = null; next(); }
    cardNext = go;
  }
  function cards(list, next, ms, frame) {
    var i = 0;
    (function one() { if (i >= list.length) { cardNext = null; return next(); } if (frame) frame(i); showCard(list[i++], ms || (cm ? P.cardCalm : short ? P.cardShort : P.card), one); })();
  }
  function hideCard() { card.hidden = true; cardNext = null; tapEl.hidden = true; }
  function tapCard() { if (cardNext && performance.now() - cardAt >= P.guard) { var f = cardNext; A('tap'); guard(f); return true; } return false; }

  // ── 싸움 위의 말 ──
  function capHead(who) {
    var col = who && who !== 'kim' ? DS.FLAG[who] : '#f6cf57';
    cap.hidden = false; cap.dataset.who = who || '';
    cap.style.setProperty('--fc', col || '#f6cf57');
    var wf = who && who !== 'kim' && B && B.wound[who] && B.anc[who] ? woundOf(B.anc[who]) : null;
    cap.dataset.spr = !who ? '' : who === 'kim' ? LORD : wf || DS.lookName(who, 10);      // 얼굴에 쓴 그림 이름 (시험이 본다)
    cap.querySelector('.prol-face').innerHTML = who ? faceOf(who, wf) : ''; if (who) U.hydrate(cap);
    cap.querySelector('b').innerHTML = !who ? '' : who === 'kim' ? '<em class="prol-nm">' + esc(hero.tag) + '</em>' : esc(nameOf(who) + ' · ' + clsName(who));
    cap.classList.remove('on'); void cap.offsetWidth; cap.classList.add('on');
  }
  function say(who, text) {
    capHead(who);
    cap.querySelector('i').innerHTML = hero.html(text);
    S.caps.push((who ? (who === 'kim' ? hero.tag : nameOf(who)) + ': ' : '') + hero.text(text)); beat();
  }
  function banner(text, col) {
    var e = document.createElement('p'); e.textContent = text; e.style.setProperty('--fc', col || '#f6cf57');
    while (cut.children.length >= 3) cut.removeChild(cut.firstChild);
    cut.appendChild(e); later(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1700);
  }
  // 번쩍임과 흔들림 (움직임 줄이기에서는 하지 않는다): a 세기(0~1) · ms 걷히는 시간 · amp 흔들리는 폭(px)
  function flash(a, ms) { if (cm) return; flashEl.style.setProperty('--a', String(a)); flashEl.style.animationDuration = (ms || 420) + 'ms'; flashEl.classList.remove('on'); void flashEl.offsetWidth; flashEl.classList.add('on'); }
  function quake(amp, ms) { if (cm) return; cv.style.setProperty('--amp', amp + 'px'); cv.style.animationDuration = (ms || 380) + 'ms'; cv.classList.remove('quake'); void cv.offsetWidth; cv.classList.add('quake'); }

  // ── 손댈 곳: 한 줄의 안내와 큰 단추 하나. 손을 댈 때까지 기다린다 (저절로 넘어가지 않는다 · 주인 결정). 한동안 손이 없으면 안내 줄이 환해질 뿐이다 ──
  var pr = null;
  function prompt(k, hintText, label, tug, onDone, waitText) {
    pr = { k: k, tug: !!tug, v: 0, taps: 0, tapAt: 0, t1: 0, slip: false, ease: 1, pull: 0, hk: '', t0: performance.now(), inputAt: performance.now(), touched: false, done: false, cb: onDone, hint: hintText, wait: waitText || '', nudged: false };
    hint.innerHTML = hero.html(hintText); act.querySelector('span').textContent = label; act.style.setProperty('--v', '0'); act.dataset.k = k; act.classList.toggle('tug', !!tug); act.classList.remove('pull'); doBox.classList.remove('wait'); doBox.classList.remove('slip');
    doBox.hidden = false; doBox.classList.remove('on'); void doBox.offsetWidth; doBox.classList.add('on');
    try { act.focus({ preventScroll: true }); } catch (x) {}      // 글쇠로도 누를 수 있게 (Enter · Space, 줄다리기는 글쇠를 잇달아 누르기)
    S.prompts.push({ k: k, how: '' }); beat();
    return pr;
  }
  function touched() { if (!pr) return; pr.inputAt = performance.now(); pr.touched = true; if (pr.nudged) { pr.nudged = false; pr.hk = ''; hint.innerHTML = hero.html(pr.hint); doBox.classList.remove('wait'); } }
  function resolve(how) {
    if (!pr || pr.done) return; pr.done = true;
    var p = pr; S.prompts[S.prompts.length - 1].how = how; doBox.hidden = true; pr = null; beat();
    guard(function () { p.cb(how); });
  }
  // 떨림 (주인 요청 · 5.60.0): 기기가 할 수 있으면 손에 떨림을 준다. 못 하는 기기(아이폰 · 막힌 창)에서는 아무 일도 없다. 움직임 줄이기에서는 하지 않는다
  function buzz(p) { if (cm) return; S.buzz++; try { if (navigator.vibrate) navigator.vibrate(p); } catch (x) {} }
  // 줄다리기 단추 (고리): 누를 때마다 한 몫 내려오고, 누르지 않는 동안에는 다시 올라간다. 내려올수록 세게 버틴다. 쉬면 놓친 것이다: 빠르게 올라가 처음으로 돌아간다 (숫자는 맨 위 P 의 ring*)
  function tugTap(e) {
    if (!pr || !pr.tug || pr.done) return;
    var now = performance.now();
    pr.v = Math.min(1, pr.v + P.ringTap); pr.taps++; pr.tapAt = now; pr.slip = false; pr.pull = 1; if (!pr.t1) pr.t1 = now;
    touched(); doBox.classList.remove('slip');
    act.classList.remove('pull'); void act.offsetWidth; act.classList.add('pull');
    A(pr.taps % 2 ? 'mar_chain' : 'tap'); buzz(Math.round(10 + 24 * pr.v)); quake(1 + 3 * pr.v, 150);      // 내려올수록 떨림과 흔들림이 세다
    if (e && e.preventDefault) e.preventDefault();
  }
  function tugTick(dt) {
    if (!pr || !pr.tug || pr.done) return 0;
    var now = performance.now(), idle = (now - pr.tapAt) / 1000, v0 = pr.v, hk;
    if (pr.v > 0 && pr.v < 1) {
      if (idle > P.ringSlipAt && !pr.slip) { pr.slip = true; pr.ease = Math.max(P.ringEaseMin, pr.ease * P.ringEase); A('cancel'); buzz([24, 60, 24]); }      // 놓쳤다. 다음에는 조금 덜 버틴다
      pr.v = Math.max(0, pr.v - (P.ringBack + P.ringBackV * pr.v) * pr.ease * (pr.slip ? P.ringSlipK : 1) * dt);
      if (pr.t1 && now - pr.t1 > P.ringEaseAt * 1000) pr.ease = Math.max(P.ringEaseMin, pr.ease - P.ringEaseDt * dt);      // 오래 당기고 있으면 조금씩 덜 버틴다
      if (pr.v <= 0 && v0 > 0) { pr.t1 = 0; S.tugBack++; }      // 처음으로 돌아갔다
    }
    pr.pull = Math.max(0, pr.pull - dt / 0.2);
    hk = pr.slip && pr.v > 0 ? 'ringSlip' : pr.v >= P.ringNear ? 'ringNear' : 'ringHint';      // 안내 한 줄: 놓쳤다 · 거의 다 왔다 · 여느 때
    if (hk !== pr.hk && !pr.nudged) { pr.hk = hk; hint.innerHTML = hero.html(T[hk]); doBox.classList.toggle('slip', hk === 'ringSlip'); }
    act.style.setProperty('--v', pr.v.toFixed(3));
    var v = pr.v; if (v >= 1) resolve('tug');
    return v;
  }
  function press() {      // 단추를 한 번 눌렀다 (누를 때마다 한 글자 · 한 번 누르는 단추)
    if (!pr || pr.done || pr.tug) return;
    touched();
    if (pr.multi) blow(); else { A('ok'); resolve('tap'); }
  }
  act.addEventListener('pointerdown', function (e) { tugTap(e); });
  act.addEventListener('click', function (e) { e.stopPropagation(); press(); });
  act.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  function onKey(e) {
    if (closed || S.ph === 'name') return;
    if (e.key === 'Escape') { if (replay) { e.preventDefault(); end(true); } return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (skipEl && document.activeElement === skipEl) return;
    e.preventDefault();
    if (pr && !pr.done) { if (e.repeat) return; if (pr.tug) tugTap(); else press(); return; }
    tapCard();
  }
  document.addEventListener('keydown', onKey, true);
  if (skipEl) skipEl.addEventListener('click', function (e) { e.stopPropagation(); A('cancel'); end(true); });
  root.addEventListener('click', function (e) { if (e.target.closest('.prol-skip') || e.target.closest('.prol-do') || e.target.closest('.prol-name')) return; tapCard(); });

  // ── 싸움 화면 ──
  var baseK = 1, bt = 0, last = 0, seq = [], kimGoal = null, kimT = 0, volT = [], ultAt = 0, quiet = false, hush = false, ultHold = false, kimMark = false, gateC = 0, gateT = 0, hushT = 0, shove = null, names = null, rallyOn = false, shotN = 0;
  var bubs = [], toss = [], bodies = null, blasts = [], deadCv = {}, pouring = false, marchT = 0, flagTo = 0.3;      // 말주머니 · 날아가는 사람 · 쓰러져 남은 사람(한 장에 굽는다) · 터지는 자리 · 걸어 나오는 어스름 · 깃발 높이
  var fx = { dim: 0, dimTo: 0, charge: null, beam: null, eyes: 0, eyesTo: 0, mist: 0, mistTo: 0, aura: 0, auraTo: 0, orb: null, sweep: null }, tk = 1, slowK = 1, slowEnd = 0, follow = null;      // 빛줄기의 덧그림 · 느린 화면의 빠르기(1 = 보통) · 카메라가 따라가는 사람
  var seal = { on: false, rise: 0, ring: 0, lines: 0, lock: -1, riseT: -1, linesT: -1, lockT: -1, auto: false, riseDur: short ? 0.6 : 1.2 };
  var cam = { x: 7.5, y: P.top + (short ? 16 : 25), z: 1, f: NaN }, camG = null;
  function at(d, fn) { seq.push([bt + d, fn]); }      // 싸움 시계로 d 초 뒤에
  function land() { return V && V.W > V.H; }
  function camSet(x, y, z, f) { cam = { x: x, y: y, z: z, f: f == null ? NaN : f }; camG = null; }
  function camTo(x, y, z, dur, f) { camG = { a: { x: cam.x, y: cam.y, z: cam.z, f: cam.f }, b: { x: x, y: y, z: z, f: f == null ? NaN : f }, t0: bt, dur: Math.max(0.01, dur) }; }
  function fr(f) { return isNaN(f) ? (land() ? 0.54 : 0.44) : f; }      // 보는 칸이 화면 높이의 어디에 오나 (세로 화면은 아래의 말 상자를 피해 조금 위로)
  function camStep() {
    if (follow && V && V.vu[follow.id]) { var fv = V.vu[follow.id]; camG = null; cam.x += (fv.x + 0.5 - cam.x) * 0.12; cam.y += (fv.y - cam.y) * 0.12; cam.z += (follow.z - cam.z) * 0.08; cam.f = follow.f; return; }      // 한 사람을 따라간다 (걸어 나가는 맹주의 등)
    if (!camG) return;
    var p = cl((bt - camG.t0) / camG.dur), e = p * p * (3 - 2 * p), a = camG.a, b = camG.b;
    cam.x = a.x + (b.x - a.x) * e; cam.y = a.y + (b.y - a.y) * e; cam.z = a.z + (b.z - a.z) * e;
    cam.f = isNaN(a.f) && isNaN(b.f) ? NaN : fr(a.f) + (fr(b.f) - fr(a.f)) * e;
    if (p >= 1) { cam.f = b.f; camG = null; }
  }
  function fit() {
    V.resize();
    var cap2 = Math.min(P.dpr, [9, 9, 1.5, 1.25][S.qual] || 9);
    if (V.dpr > cap2) { V.dpr = cap2; cv.width = Math.round(V.W * cap2); cv.height = Math.round(V.H * cap2); }      // 세 배 화소 기기: 백 명을 그리는 화면은 두 배까지만. 느린 기기는 아래에서 더 낮춘다
    baseK = Math.max(V.W / (P.mw * 16), Math.min(V.W, V.H) / (15 * 16));
  }
  function aim() {
    var k = baseK * (land() ? 1 + (cam.z - 1) * 0.25 : cam.z), vw = V.W / k, vh = V.H / k, mw = P.mw * 16, mh = P.mh * 16;      // 눕힌 화면은 이미 크게 보이니 다가가는 폭을 줄인다
    k = Math.max(k, V.W / mw);      // 멀리 볼 때도 싸움터의 너비까지만 (그 밖은 그릴 것이 없다)
    vw = V.W / k; vh = V.H / k;
    V.k0 = V.kb = V.k = k;
    V.cam.x = vw >= mw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, cam.x * 16 - vw / 2));
    V.cam.y = vh >= mh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, cam.y * 16 - vh * fr(cam.f)));
    V.snap = true;
  }
  function ancSpots() {      // 열 선대가 지금 선 자리 (줄 차례대로 · 지도 좌표)
    return LINE.map(function (c) { var a = B.anc[c], vu = a && V.vu[a.id]; return { x: (vu ? vu.x : a ? a.x : P.gx) * 16 + 8, y: (vu ? vu.y : a ? a.y : P.lineY) * 16 + 2, c: DS.FLAG[c] || '#f6cf57' }; });
  }
  function drawOver() {
    var g = V.g, s = V.dpr * V.k;
    if (fx.dim > 0.01) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(6,2,14,' + (0.52 * fx.dim).toFixed(3) + ')'; g.fillRect(0, 0, cv.width, cv.height); }      // 빛이 모이는 동안 화면이 어두워진다
    var ka = fx.aura > 0.02 || fx.orb || fx.sweep ? kingAt() : null;
    if (toss.length || blasts.length || ka) {
      g.setTransform(s, 0, 0, s, -Math.round(V.cam.x * s), -Math.round(V.cam.y * s));
      if (ka && fx.aura > 0.02) drawAuraLight(g, ka.x, ka.y, fx.aura, V.time, cm);
      drawToss(g);
      for (var bi = 0; bi < blasts.length; bi++) drawBlast(g, blasts[bi], bt);
      if (ka && fx.orb) drawOrb(g, ka.x, ka.y - 40, cl((bt - fx.orb.t0) / fx.orb.dur), V.time, cm);
      if (ka && fx.sweep) { var sw = fx.sweep, sp = cl((bt - sw.t0) / sw.dur), sa = cl(1 - (bt - sw.t0 - sw.dur) / 0.35); if (sa > 0) drawSweep(g, ka.x, ka.y - 40, sweepX(sp) * 16, (P.sweepY + Math.sin(sp * 3.1416) * 1.6) * 16, sa, bt, cm); }
    }
    if (fx.charge || fx.beam) { g.setTransform(s, 0, 0, s, -Math.round(V.cam.x * s), -Math.round(V.cam.y * s)); drawBeam(g, fx, bt, cm); }
    if (seal.on) { g.setTransform(s, 0, 0, s, -Math.round(V.cam.x * s), -Math.round(V.cam.y * s)); drawSeal(g, seal, ancSpots(), V.time, cm); }
    drawNames(); drawBubs();
  }
  function sweepX(p) { return -1 + (P.mw + 2) * p; }
  function kingAt() { var k = B && B.king, vu = k && V && V.vu[k.id]; if (!k) return null; return { x: ((vu ? vu.x : k.x + 0.5) + 0.5) * 16, y: ((vu ? vu.y : k.y + 3) + 1) * 16 - 3 }; }      // 왕의 발밑 가운데 (지도 화소)
  // 쓰러진 사람: 날아가다 떨어지면 그 자리에 남는다. 남은 사람은 한 장의 그림에 굽는다 (프레임마다 다시 그리지 않는다)
  function deadOf(spr) {
    if (deadCv[spr] !== undefined) return deadCv[spr];
    var c = null; try { c = document.createElement('canvas'); c.width = c.height = 52; var q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.drawImage(DS.spriteCanvas(spr, null, { hd: 1, pose: 'hit' }), 0, 0, 52, 52); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(26,8,22,.46)'; q.fillRect(0, 0, 52, 52); } catch (x) { c = null; }
    return (deadCv[spr] = c);
  }
  var BY0 = P.top + 4, BSC = 3;
  function lay(spr, x, y, rot) {      // x, y = 지도 화소 (발밑)
    var c = deadOf(spr); if (!c) return;
    if (!bodies) { bodies = document.createElement('canvas'); bodies.width = P.mw * 16 * BSC; bodies.height = (P.mh - BY0) * 16 * BSC; bodies.g = bodies.getContext('2d'); bodies.n = 0; }
    var g = bodies.g; bodies.n++; g.setTransform(BSC, 0, 0, BSC, 0, -BY0 * 16 * BSC);
    g.fillStyle = 'rgba(112,14,28,.72)'; g.beginPath(); g.ellipse(x + 1, y + 1.5, 7.5, 2.8, 0, 0, 6.2832); g.fill(); g.fillStyle = 'rgba(164,28,42,.7)'; g.beginPath(); g.ellipse(x - 1, y + 1.2, 3.6, 1.3, 0, 0, 6.2832); g.fill();
    g.translate(x, y - 3); g.rotate(rot); g.imageSmoothingEnabled = true; g.drawImage(c, -6.5, -6.5, 13, 13);
  }
  function fling(list, dirX, pw) {      // 여럿이 한꺼번에 날아간다 (아흔까지. 넘치면 그 자리에 쓰러진다)
    list.forEach(function (q, i) {
      var x = q.x * 16 + 8, y = q.y * 16 + 13, r = Math.sin(q.x * 12.9 + q.y * 78.2 + i) * 0.5 + 0.5, sg = i % 2 ? 1 : -1;
      if (cm || toss.length > 90) { lay(q.spr, x + (r - 0.5) * 10, y, sg * (1.25 + r * 0.6)); return; }
      toss.push({ spr: q.spr, x: x, y: y, h: 2, vx: (dirX || 0) * (18 + r * 40) * pw + (r - 0.5) * 46, vy: (r - 0.4) * 18, vz: (46 + r * 78) * pw, rot: 0, vr: sg * (5 + r * 9) });
    });
  }
  function tossTick(dt) {
    for (var i = toss.length - 1; i >= 0; i--) { var q = toss[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.h += q.vz * dt; q.vz -= 210 * dt; q.rot += q.vr * dt; if (q.h <= 0) { lay(q.spr, Math.max(6, Math.min(P.mw * 16 - 6, q.x)), Math.max(BY0 * 16 + 16, Math.min(P.mh * 16 - 4, q.y)), (q.vr > 0 ? 1 : -1) * (1.3 + Math.abs(Math.sin(q.rot)) * 0.5)); toss.splice(i, 1); } }
  }
  function drawToss(g) {
    for (var i = 0; i < toss.length; i++) { var q = toss[i], c = deadOf(q.spr); if (!c) continue; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(q.x, q.y, 5, 1.8, 0, 0, 6.2832); g.fill(); g.save(); g.translate(q.x, q.y - 6 - q.h); g.rotate(q.rot); g.drawImage(c, -7, -7, 14, 14); g.restore(); }
  }
  // 말주머니를 띄운다: x, y = 지도 칸
  function bubble(x, y, text, o) { o = o || {}; bubs.push({ x: x, y: y, text: text, t0: bt + (o.in || 0), dur: o.dur || 1.5, dark: !!o.dark, big: !!o.big }); if (bubs.length > 9) bubs.shift(); S.bubs.push(text); }
  function duskSay(text, dur, big) {      // 문 안에서 외친다: 검은 말주머니 · 화면이 떨린다
    bubble(P.gx, P.top + 2.4, text, { dark: true, big: big, dur: dur }); S.caps.push(T.duskName + ': ' + text); beat();
    A(big ? 'bossIn' : 'darkWave'); A(big ? 'boom' : 'warnBig'); quake(big ? 11 : 5, big ? 900 : 700); buzz(big ? [60, 30, 120] : [40, 30, 40]); if (V && !cm) V.shake = Math.max(V.shake, big ? 0.8 : 0.4);
  }
  function crowd(amp, dur) { if (!B || !V) return; B.crowd = { t0: V.time, dur: dur, amp: amp }; V.cheer = V.time; A('shout'); }
  function crowdSay(list, dur) { var X = [7, 15, 11, 8]; list.forEach(function (t, i) { bubble(X[i % X.length], P.lineY + 7 + (i * 5) % 7, t, { in: i * 0.22, dur: dur || 1.7 }); }); }
  function rumble(from, dur, a0, a1) { for (var q = 0; q < dur; q += 0.42) (function (k) { at(from + k * dur, function () { quake(a0 + (a1 - a0) * k, 440); }); })(q / dur); }      // 이어지는 흔들림 (점점 세게)
  function drawBubs() {
    if (!bubs.length) return; var g = V.g, fam = names || (names = getComputedStyle(root).fontFamily || 'sans-serif'), i, b, p;
    g.setTransform(V.dpr, 0, 0, V.dpr, 0, 0); g.globalAlpha = 1;
    for (i = bubs.length - 1; i >= 0; i--) { b = bubs[i]; if (!cm && bt - b.t0 > b.dur) { bubs.splice(i, 1); continue; } p = V.screenOf(b.x, b.y); drawBubble(g, b, p.x, b.dark ? p.y : p.y - 14 * V.k, V.W, V.H, fam, bt, cm); }
  }
  function drawNames() {
    var g = V.g, k, a, vu, p, list = Object.keys(B.anc).map(function (c) { return B.anc[c]; });
    if (B.kim && !B.kim.dead) list.push(B.kim);
    g.setTransform(V.dpr, 0, 0, V.dpr, 0, 0); g.globalAlpha = 1;
    var fam = names || (names = getComputedStyle(root).fontFamily || 'sans-serif'), px = Math.max(10, Math.min(13, Math.round(6.4 * V.k)));
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (k = 0; k < list.length; k++) {
      a = list[k]; vu = V.vu[a.id]; if (!vu || a.dead || vu.dying >= 0) continue;
      p = V.screenOf(vu.x, vu.y); if (p.x < -20 || p.x > V.W + 20 || p.y < 0 || p.y > V.H + 30) continue;
      var y = p.y - 25 * V.k, txt = a.name, me = a.pro === 'kim';
      if (me && kimMark) { g.strokeStyle = '#120e1c'; g.lineWidth = 4; g.beginPath(); g.ellipse(p.x, p.y + 6 * V.k, 9 * V.k, 3.4 * V.k, 0, 0, 6.2832); g.stroke(); g.strokeStyle = '#f6cf57'; g.lineWidth = 2; g.stroke(); }
      g.font = '700 ' + (me ? px + 2 : px) + 'px ' + fam;      // 맹주의 이름표는 조금 크고 밝게
      g.lineWidth = 3; g.strokeStyle = '#120e1c'; g.strokeText(txt, p.x, y);
      g.fillStyle = me ? '#ffe9a0' : '#ffffff'; g.fillText(txt, p.x, y);
      if (B.wound[a.cls] && a.pro === 'anc' && !wArt()) drawWound(g, WOUND[a.cls], p, V.k);      // 다친 선대의 붕대 (옛 그림 모드에서만. 새 그림은 그 사람의 그림 자체가 바뀐다 · 아래 build 의 drawUnit)
    }
  }
  // 다친 선대의 그림 이름 (없으면 null). 처음 부를 때 다치기 전의 모습을 적어 둔다
  function woundOf(u) {
    if (!u || !wArt()) return null;
    var c = u.cls, n = wn[c];
    if (n === undefined) { try { WREG[c] = DS.unitSpriteName(u); n = WPOST[c] ? wName(c, WREG[c]) : null; if (n && !DS.artCanvas(n, null, {})) n = null; } catch (x) { n = null; } wn[c] = n; }
    return n;
  }
  function build() {
    failAt('build');
    B = new Battle(short, hero.tag, true);      // 어스름은 아직 내보내지 않는다 (싸움을 열 때 B.begin())
    V = new DS.View(cv);
    V.setScene(B.sim, { rows: B.rows, theme: 'nether', seed: 300, pois: [], decor: [] });
    V.focus = null; V.trans = null; if (P.lite) V.lowFx = true;
    var ground = V.drawGround; V.drawGround = function (g) { try { drawSky(g); } catch (x0) {} ground.call(this, g); try { drawGate(g, gateC, this.time, cm); if (fx.eyes > 0.01) drawEyes(g, fx.eyes, this.time, cm); if (fx.mist > 0.02) drawMist(g, fx.mist); drawScorch(g, B, this.time, cm); if (wArt()) drawDrops(g, drops); if (bodies) { g.imageSmoothingEnabled = true; g.drawImage(bodies, 0, BY0 * 16, P.mw * 16, (P.mh - BY0) * 16); } drawRear(g, B.rearL, this.time, cm, this.cheer, this.cam, this.H / this.k, B); var ka = fx.aura > 0.02 ? kingAt() : null; if (ka) drawAura(g, ka.x, ka.y, fx.aura, this.time, cm); } catch (x) { S.drawErr = String(x && x.message || x); } };
    // 백 명의 싸움: 글자는 숫자만, 소리는 드문드문 (본편의 싸움보다 훨씬 많은 사람이 한꺼번에 친다). 고요한 대목에서는 싸움 소리를 멈춘다
    var fl = V.float; V.float = function (x, y, text, col, oo) { if (!oo || !oo.num || this.floats.length > 26) return { x: 0, y: 0, text: '', s: 0, t: 9, life: 0, cutPlaced: true }; return fl.call(this, x, y, text, col, oo); };      // 걸러 낸 글자도 글자 꼴은 갖춘다 (뒤의 덧그림이 길이를 읽는다)
    var sf = V.sfx; V.sfx = function (name, arg) { var now = this.time; if (bt < hushT || (this.sfxT[name] && now - this.sfxT[name] < 0.2)) return; return sf.call(this, name, arg); };
    // 느린 화면: 화면이 원래 가진 slowF(쓰러지는 장면의 느려짐)에 우리 빠르기를 얹는다. 엔진의 시간은 battleTick 이 같은 빠르기로 늦춘다
    // 다친 선대는 다친 모습으로 그린다: 화면이 그 사람을 그리는 동안만 그림 이름을 바꿔 넣는다 (엔진의 사람은 그대로다). 날던 김썬규는 땅에 선 것으로 그린다 (그리는 동안만 꼬리표를 뗀다)
    var du = V.drawUnit; V.drawUnit = function (g, v) {
      var u = v.u, w = B && u && u.pro === 'anc' && B.wound[u.cls] ? woundOf(u) : null;
      if (!w) return du.call(this, g, v);
      if (!wseen[u.cls]) { wseen[u.cls] = 1; for (var q = 0; q < WDROP.length; q++) drops.push({ x: (u.x + 0.5 + WDROP[q][0]) * 16, y: (u.y + WDROP[q][1]) * 16, r: WDROP[q][2] }); }      // 다친 순간: 떨어진 자리에 핏방울
      var tg = u.tags; v.dn = w; v.dnT = this.time; if (WFOOT[u.cls]) u.tags = NOTAG;
      try { return du.call(this, g, v); } finally { u.tags = tg; }
    };
    var dz = V.dzTick; V.dzTick = function (d) { var z = dz ? dz.call(this, d) : 1; if (tk < 1) this.slowF = Math.min(this.slowF || 1, tk); return z; };
    fit();
    later(function () { warm(0); }, 60);
    later(function () { LINE.forEach(function (c) { deadOf(DS.lookName(c, DS.tierOfL(P.L.sol))); }); }, 500);
  }
  // 다친 모습의 그림을 미리 구워 둔다 (한 번에 한 사람씩 · 다치는 순간의 느린 화면이 끊기지 않게)
  function warm(i) {
    if (!B || i >= LINE.length) return;
    var n = woundOf(B.anc[LINE[i]]);
    if (n) for (var q = 0; q < 4; q++) { try { DS.spriteCanvas(n, null, { hd: 1, flip: !!(q & 1), pose: q & 2 ? 'hit' : '' }); } catch (x) {} }
    later(function () { warm(i + 1); }, 30);
  }
  function paint(dt, evs) {
    if (V.W !== cv.clientWidth || V.H !== cv.clientHeight) fit();
    camStep(); aim();
    V.sel = null;      // 화면이 스스로 고른 사람의 이름 판(단 이름이 붙는다)은 띄우지 않는다
    V.frame(dt, evs || []);
    drawOver();
  }
  function handle(evs) {
    var i, e, u;
    B.count(evs);
    for (i = 0; i < evs.length; i++) {
      e = evs[i];
      if (e.t === 'die' && !e.flee && String(e.id).indexOf('sol') === 0) { u = B.sim.byId[e.id]; if (u) lay(DS.lookName(u.cls, DS.tierOfL(P.L.sol)), u.x * 16 + 8, u.y * 16 + 13, (u.x + u.y) % 2 ? 1.45 : -1.45); }      // 쓰러진 병사는 그 자리에 남는다
      if (e.t === 'ult' && !quiet) { u = B.sim.byId[e.id]; if (u && u.pro === 'anc' && DS.SKILLS[e.sk]) banner(u.name + ' · ' + DS.SKILLS[e.sk].name, DS.FLAG[u.cls]); }
    }
  }
  // ── 대본: 싸움 시계(bt)에 맞춘 차례. 왕이 나온 뒤로는 누름에 따라 길이가 달라지므로 앞 대목이 다음 대목을 예약한다 ──
  function ultSoon(cls, d) { volT.push([bt + (d || 0), cls]); }
  function arc(k) { S.arc.push(k); beat(); }      // 싸움의 마디 (시험과 지킴이가 본다)
  function FO() { return short ? P.foesShort : P.foes; }
  function slowFor(k, dur) { if (cm) return; slowK = k; slowEnd = bt + dur; S.slowN++; }      // 느린 화면 (싸움 시계가 아니라 실제 시간으로 dur 초)
  function far(dur) { if (land()) camTo(P.gx + 0.5, P.top + 17, 1, dur); else camTo(P.gx + 0.5, P.top + 16, 0.66, dur, 0.5); }      // 멀리서: 세로 화면은 싸움터가 통째로 보인다
  function mid(dur) { camTo(P.gx + 0.5, P.top + 13, land() ? 1 : 0.9, dur); }
  function closeUp(x, y, dur, z) { camTo(x + 0.5, y, z || 1.5, dur || 0.6, land() ? 0.6 : 0.46); }
  function blood(x, y, n) { if (V && !cm) V.burst(x, y, ['#c8323c', '#8f1d2a', '#e2555d'], n || 14, { spd: 36, up: 14, life: 0.7 }); }
  function volley(how) {
    var all = how === 'tap', list = all ? LINE.slice() : ['mag', 'arc', 'cav', 'mar', 'pike', 'sha'];
    list.forEach(function (c, i) { ultSoon(c, 0.15 + i * (all ? 0.16 : 0.25)); });
    if (all) at(1.5, function () { if (V) { V.cheer = V.time; if (!cm) V.flashA = Math.max(V.flashA, 0.1); } A('swell'); });
    A('ult'); if (all) say('fly', T.nowTap);
  }
  function bigs(n) { B.bend = 1; for (var i = 0; i < (n || (short ? 1 : 3)); i++) B.spawn(null, BIGS[i % BIGS.length]); A('bossIn'); if (V && !cm) V.shake = Math.max(V.shake, 0.4); }
  // 빛줄기: 모인다(어두워지고, 땅에 예고 줄, 소리가 차오른다) → 쏜다(느린 화면) → 지나간 자리
  function beamCharge(x0, w, dur) {
    cap.hidden = true; cut.innerHTML = '';
    fx.charge = { x0: x0, w: w, t0: bt, dur: dur }; fx.dimTo = 1;
    A('darkWave'); A('swell'); hushT = bt + dur;
    at(dur, function () { beamFire(x0, w); });
  }
  function beamFire(x0, w) {
    var big = w >= P.beamW, r = B.beam(x0, w), i;
    cap.hidden = true;      // 느린 화면의 한가운데에는 글을 띄우지 않는다
    fx.charge = null; fx.beam = { x0: x0, w: w, t0: bt, hold: big ? 1.0 : 0.5 }; fx.dimTo = 0.3;
    S.beams.push({ sol: r.sol, rear: r.rear.length, foe: r.foe, anc: r.anc.length });
    if (big) { B.open = false; ultHold = true; volT = []; }      // 큰 빛줄기 뒤로 한동안 문에서 아무것도 나오지 않고, 선대도 필살기로 뛰어들지 않는다 (빈 줄이 비어 있게 · 줄을 다시 세울 때 다시 쏟아진다)
    A('thunderBig'); A('boom'); hushT = bt + (big ? 1.7 : 0.8);
    slowFor(big ? P.slow.beam : P.slow.beam2, big ? 1.8 : 0.7);
    if (!cm && V) {
      V.shake = Math.max(V.shake, big ? 0.9 : 0.5); quake(big ? 9 : 5, big ? 700 : 400); flash(big ? 0.26 : 0.16, 700);      // 번쩍임은 옅게 (눈이 아프지 않게)
      r.spots.slice(0, 18).forEach(function (q) { V.burst(q.x, q.y, ['#3a2a48', '#7a5aa0', '#ffb070', '#c8323c'], 7, { spd: 30, up: 22, life: 0.9 }); });      // 타서 쓰러지는 병사들
      r.rear.forEach(function (q, n) { if (n % 3 === 0) V.burst(q.x, q.y, ['#3a2a48', '#7a5aa0', '#ffb070'], 4, { spd: 22, up: 26, life: 1.1 }); });      // 뒤에서 기다리던 사람들
      fling(r.rear, 0, 1);
      r.anc.forEach(function (h) { blood(h.from.x, h.from.y, 16); });
    }
    at(big ? 1.3 : 0.6, function () { fx.dimTo = 0; });
    at(big ? 2.2 : 1.4, function () { fx.beam = null; });
    return r;
  }
  // 선대 한 사람이 다치는 대목 (빛줄기 밖에서): 내던져지고 피가 튄다
  function hurtOne(cls, dx, dy, drop) { var h = B.hurt(cls, dx, dy, drop); if (h) { blood(h.from.x, h.from.y, 16); if (V && !cm) V.shake = Math.max(V.shake, 0.35); A('crit'); } return h; }
  function ancAt(cls) { var a = B.anc[cls]; return a ? { x: a.x, y: a.y } : { x: P.gx, y: P.lineY }; }
  // 뒤에 남은 사람들까지 모두 달려온다: 잠깐의 희망 (곧 왕이 나온다)
  function reserve() {
    if (!B) return; arc('reserve'); B.refill(V.time); flagTo = 1; crowd(5, 3); A('swell'); buzz(30);
    camTo(P.gx + 0.5, P.lineY + 8, land() ? 1 : 0.86, 0.7, land() ? 0.62 : 0.5); say('', T.more);
    at(0.9, function () { crowdSay(T.moreSay, 2); A('shout'); });
  }
  // 왕의 빛줄기: 입 앞에 빛이 모인다 → 뒤에 선 사람들을 왼쪽에서 오른쪽까지 훑는다 → 고요
  function kingBeam(next) {
    var dur = short ? P.sweepShort : P.sweep, ch = short ? 1 : 1.7;
    if (!B || !B.king) return next();
    arc('orb'); ultHold = true; volT = []; cap.hidden = true; if (land()) camTo(P.gx + 0.5, B.king.y + 2, 1, 0.6, 0.6); else far(0.9); fx.orb = { t0: bt, dur: ch }; fx.dimTo = 0.85; fx.auraTo = 1.35; A('swell'); A('darkWave'); hushT = bt + ch + dur; rumble(0, ch, 3, 9);
    bubble(P.gx, B.king.y + 1.4, T.kingSay, { dark: true, dur: ch }); S.caps.push('어스름의 왕: ' + T.kingSay);
    at(ch, function () {
      arc('sweep'); fx.orb = null; fx.dimTo = 0.35; fx.sweep = { t0: bt, dur: dur, n: 0, b: -9 }; S.beams.push({ sweep: true, sol: 0, rear: 0, foe: 0, anc: 0 });
      if (land()) camTo(P.gx + 0.5, P.lineY + 9, 1, 0.3, 0.6);      // 눕힌 화면은 좁다: 빛이 닿는 뒤쪽으로 바로 내려간다
      A('thunderBig'); A('boom'); slowFor(0.55, dur); flash(0.22, 600); rumble(0, dur + 0.5, 13, 7); buzz([90, 30, 90, 30, 160]);
    });
    at(ch + dur + 0.6, function () { fx.sweep = null; fx.dimTo = 0; fx.auraTo = 0.8; hushT = bt + 1.6; bgm(null); });
    at(ch + dur + (short ? 0.8 : 1.1), function () { arc('empty'); camTo(P.gx + 0.5, P.lineY + 9, land() ? 1 : 1.12, 1.1, land() ? 0.62 : 0.5); });      // 뒤에는 아무도 서 있지 않다
    at(ch + dur + (short ? 1.4 : 2.4), function () { say('cle', T.rearGone); });
    at(ch + dur + (short ? 2.8 : 5), function () { bgm('boss'); ultHold = false; next(); });
  }
  function sweepTick() {      // 빛이 지나가는 만큼 쓰러뜨린다. 한 박자 뒤에 그 자리가 터진다
    var w = fx.sweep, p, x, r, B0; if (!w || !B) return;
    p = cl((bt - w.t0) / w.dur); x = sweepX(p); r = B.sweepTo(x); B0 = S.beams[S.beams.length - 1]; if (B0 && B0.sweep) B0.rear += r.length;
    if (r.length) { fling(r, 1, 1.15); if (V && !cm) { r.forEach(function (q, i) { if (i % 3 === 0) V.burst(q.x, q.y, ['#c8323c', '#8f1d2a', '#ff9ab8', '#2a0a20'], 6, { spd: 40, up: 34, life: 0.9 }); }); V.shake = Math.max(V.shake, 0.7); } }
    while (p < 1 && x > w.b + 1.5) { w.b = Math.max(w.b + 1.5, 0); blasts.push({ x: w.b, y: P.sweepY + ((w.n * 5) % 7) - 3, t: bt + 0.26, s: (w.n * 3 % 5) / 5 }); if (w.n++ % 3 === 0) A('quakeHit'); if (x > P.mw + 3) break; }
  }
  // A. 왕이 나온다 → 맹주가 혼자 나선다 → 한 글자에 한 번씩 쳐서 문 안으로
  function kingOut() {
    var F = FO(), n = short ? 4 : 6, sd = short ? 0.2 : 0.3, i;
    quiet = true; volT = []; cut.innerHTML = ''; arc('king');
    fx.charge = null; fx.dimTo = 0.5; fx.aura = 0.05; fx.auraTo = 1; fx.mistTo = 0.8; fx.eyesTo = 0;
    say('', T.king); B.kingOut(); B.open = true; ultHold = false; B.want = F.king; B.bend = 1; B.back = 2;
    A('bossIn'); A('darkWave'); if (!cm) { V.shake = Math.max(V.shake, 0.6); }
    camTo(P.gx + 0.5, P.top + (short ? 6 : 5), 1.3, 0.9, land() ? 0.62 : 0.5); rumble(0, short ? 1 : 1.5, 3, 8);
    // 기운이 터진다: 그 바람에 아직 성하던 선대도 내던져진다 (열 사람 모두 그 싸움에서 크게 다쳤다)
    var roar = short ? 0.9 : 1.5;
    at(roar, function () {
      if (!B || !B.king) return; arc('roar'); fx.aura = 1.9; fx.auraTo = 1;
      LINE.forEach(function (c, k) { if (!B.wound[c]) hurtOne(c, k < 5 ? -1 : 1, 2); });
      A('bossIn'); A('thunderBig'); A('boom'); quake(14, 1100); flash(0.2, 600); buzz([80, 40, 140]);
      if (V && !cm) { V.shake = Math.max(V.shake, 1); for (var q = 0; q < 4; q++) V.rings.push({ x: B.king.x + 0.5, y: B.king.y + 3, t: -q * 0.13, dur: 0.9, c: q % 2 ? '#ff5a8a' : '#b181e6', r: 70 + q * 46 }); }
      camTo(P.gx + 0.5, P.top + (short ? 9 : 11), 1.05, 0.9, land() ? 0.62 : 0.5);
    });
    // 걸음마다 땅이 울린다
    function stepOut() { if (!B || !B.king) return; B.kingStep(1, false); quake(7, 330); if (!cm) { V.shake = Math.max(V.shake, 0.45); V.rings.push({ x: B.king.x + 0.5, y: B.king.y + 3, t: 0, dur: 0.5, c: '#ff5a8a', r: 34 }); V.burst(B.king.x + 0.5, B.king.y + 3, ['#3a2a48', '#7a5aa0', '#c22a5c'], 8, { spd: 34, up: 10, life: 0.6 }); } A('walkStone'); A('quakeHit'); }
    var s0 = roar + (short ? 0.5 : 0.9); sd = short ? 0.22 : 0.44;
    for (i = 1; i <= n; i++) at(s0 + i * sd, stepOut);
    at(s0 + n * sd + 0.5, function () { kingBeam(kimOut); });
  }
  function kimOut() {
    fx.auraTo = 0.9; say('kim', T.kimGo); A('holy'); kimMark = true; arc('walk');      // 나선 뒤로는 발밑에 금빛 고리 (난전에서도 눈에 띄게)
    follow = { id: 'kim', z: 1.42, f: land() ? 0.66 : 0.56 };      // 걸어 나가는 등을 가까이서 따라간다
    kimGoal = { x: P.gx, y: B.king ? B.king.y + 4 : P.top + 11, dur: short ? 0.15 : 0.2, cb: function () { at(short ? 0.4 : 0.7, askShove); } }; kimT = 0;
  }
  function sylLine(n, end) {      // 말 상자의 한 줄: 「내 대에서 끝낸다」 가운데 외친 글자만 환하다
    var c = 0, h = '';
    T.shout.split('').forEach(function (ch) { if (ch === ' ') { h += ' '; return; } h += '<u' + (c < n ? ' class="on"' : '') + '>' + esc(ch) + '</u>'; c++; });
    cap.querySelector('i').innerHTML = '<span class="prol-shout">' + h + (end ? '<u class="on">!</u>' : '') + '</span>';
  }
  function glyph(text, i, n) {
    var b = document.createElement('b'); b.textContent = text; b.style.setProperty('--h', String(Math.round(46 - 40 * (i / Math.max(1, n - 1))))); b.dataset.n = String(Array.from(text).length);
    if (i === n - 1) b.className = 'end';      // 마지막 글자는 고요가 끝날 때까지 남는다
    sylEl.innerHTML = ''; sylEl.appendChild(b); sylEl.hidden = false;
  }
  function askShove() {
    follow = null; arc('shove');
    capHead('kim'); sylLine(0, false);
    shove = { i: 0, chars: 0, lastT: bt, done: false, step: short ? 2 : 1 };
    prompt('shove', T.shoveHint, T.shove, false, function () {}, T.shoveWait).multi = true;      // 누를 때마다 한 글자. 누르지 않으면 왕은 그 자리에 서 있고, 싸움은 뒤에서 이어진다
    camTo(P.gx + 0.5, (B.king ? B.king.y : P.top + 7) + 3.5, 1.2, 0.5, land() ? 0.62 : 0.5);
  }
  function blow() {
    if (!shove || shove.done || !B) return;
    if (bt - shove.lastT < P.sylMin && shove.i > 0) return;      // 마구 눌러도 한 글자씩은 보인다
    var i = shove.i, n = SYL.length, lastOne = i === n - 1, k = (i + 1) / n, king = B.king, kim = B.kim, txt = SYL[i];
    shove.i++; shove.lastT = bt; shove.chars += txt.replace(/ /g, '').length;
    S.syl.push(txt); glyph(txt + (lastOne ? '!' : ''), i, n); sylLine(shove.chars, lastOne); beat();
    if (i === 0) slowFor(P.slow.syl, 0.5);      // 첫 글자가 닿는 순간만 느리게
    if (king && !king.dead) {
      if (kim && !kim.dead) B.sim.emit({ t: 'atk', id: kim.id, tid: king.id, kind: 'slash', tx: king.x, ty: king.y + 3 });
      king.hp = Math.round(king.mhp * Math.max(0.03, 1 - k));      // 체력 막대가 글자마다 줄어든다 (쓰러지지는 않는다: 문 안으로 밀려날 뿐이다)
      var hx = king.x + 0.5, hy = king.y + 3;
      if (!cm) {      // 맞은 자리의 빛 고리와 불똥, 번쩍임과 흔들림은 글자마다 커진다
        V.rings.push({ x: hx, y: hy, t: 0, dur: 0.4, c: '#fff6d0', r: 16 + 30 * k }); V.rings.push({ x: hx, y: hy, t: -0.08, dur: 0.55, c: '#f6cf57', r: 26 + 46 * k });
        V.burst(hx, hy, ['#ffffff', '#fff6d0', '#f6cf57'], Math.round(8 + 16 * k), { spd: 30 + 40 * k, up: 18, life: 0.5 });
        V.shake = Math.max(V.shake, 0.22 + 0.4 * k); V.hitStop(0.03 + 0.05 * k);
        flash(0.16 + 0.44 * k, 300 + 200 * k); quake(2 + 9 * k, 300 + 160 * k);
      }
      if (!lastOne) { B.kingStep(-shove.step, true); if (kim && !kim.dead) for (var s2 = 0; s2 < shove.step; s2++) B.kimTo(P.gx, B.king.y + 4, 0.14); camTo(P.gx + 0.5, B.king.y + 3.5, 1.2 + 0.1 * k, 0.3, land() ? 0.62 : 0.5); }
    }
    A(SYL_SND[Math.min(SYL_SND.length - 1, Math.round(i / Math.max(1, n - 1) * (SYL_SND.length - 1)))]);
    if (lastOne) {
      shove.done = true; S.caps.push(hero.tag + ': ' + T.shout + '!');
      var p = pr; if (p && p.multi) { p.done = true; pr = null; doBox.hidden = true; S.prompts[S.prompts.length - 1].how = 'tap'; }
      at(0.12, throwIn);
    }
  }
  function throwIn() {      fx.auraTo = 0; fx.mistTo = 0;      // 「다!」: 왕이 문 안으로 날아가고, 맹주가 따라 들어간다. 그리고 고요
    B.kingGone(); B.open = false; B.want = 0; B.bend = 0; hush = true;
    A('boom'); A('ult'); flash(0.85, 900); quake(12, 700); if (!cm && V) { V.shake = Math.max(V.shake, 0.8); V.rings.push({ x: P.gx + 0.5, y: P.top + 3, t: 0, dur: 0.7, c: '#ffffff', r: 90 }); }
    bgm(null); hushT = bt + (short ? 1.2 : 1.9);
    camTo(P.gx + 0.5, P.top + 6, 1.22, 0.9, land() ? 0.62 : 0.5);
    at(0.3, function () { kimGoal = { x: P.gx, y: P.top + 3, dur: 0.12, cb: function () { at(0.12, function () { if (B) { B.kimGone(); A('dark'); } }); } }; kimT = 0; });
    if (short) { at(1.5, function () { sylEl.hidden = true; say('kim', T.kimShut); }); at(3.3, sealStart); }
    else { var b2 = P.breath || 1; at(1.9, function () { sylEl.hidden = true; say('cle', T.cle); }); at(1.9 + 1.8 * b2, function () { say('kim', T.kimShut); }); at(1.9 + 3.9 * b2, function () { say('pike', T.pike); }); at(1.9 + 5.9 * b2, sealStart); }
  }
  // B. 문 위에 빛이 서고, 열 가문이 고리를 끌어내려 잠근다
  function sealStart() {
    failAt('seal');
    cap.hidden = true; sylEl.hidden = true; arc('seal');
    B.charge(); seal.on = true; seal.riseT = bt; beat();
    A('holy'); A('swell');
    camTo(P.gx + 0.5, P.top - 5, 1, 1.4, land() ? 0.5 : 0.44);
    at(seal.riseDur + 0.1, function () { seal.linesT = bt; A('swoosh'); beat(); });
    if (short) at(seal.riseDur + 0.5, function () { seal.auto = true; });
    else at(seal.riseDur + 0.9, function () { prompt('ring', T.ringHint, T.ring, true, function () {}, T.ringWait); });      // 줄다리기 단추
  }
  function lock() {
    seal.lockT = bt; seal.lock = 0; seal.ring = 1; gateC = 1; S.tower = true; arc('lock');
    slowFor(P.slow.lock, 0.9);      // 고리가 잠기는 순간
    if (pr && pr.k === 'ring') resolve('tug');
    buzz([70, 40, 160]); seal.pull = 0; seal.slip = false;
    A('mon_bell'); A('boom'); flash(1, 1100); quake(6, 500); if (!cm && V) V.shake = Math.max(V.shake, 0.5);
    B.shutAt(1); B.fadeFoes(); if (V) V.cheer = V.time;
    hushT = bt + 1.6;
    at(short ? 1.2 : 1.8, function () { say('mon', T.mon); });
    at(short ? 3.2 : 1.8 + 2.3 * (P.breath || 1) + 0.6, afterBattle);
  }
  // 싸움은 물결로 차오른다: ① 줄이 버틴다 ② 어스름이 쏟아진다 ③ 빛줄기 ④ 주고받는다 ⑤ 왕 (그 뒤는 누름에 달렸다)
  function plan() {
    var F = FO(), K = short ? P.kingAtShort : P.kingAt, x1 = P.gx - Math.floor(P.beamW / 2), x2 = P.gx + P.beamX2;
    var BR = short ? 1 : (P.breath || 1);
    function pre(t, fn) { if (!(K > 0) || t < K - 0.4) at(t * BR, fn); }      // 시험에서 왕을 일찍 부르면 그 뒤의 대목은 뺀다
    arc('hold');
    if (short) {
      camTo(15.5, P.top + 14, 1, 3);
      if (!P.rally) pre(0.2, function () { say('', T.place); });
      pre(1.8, function () { say('inf', T.inf); ultSoon('inf', 0.5); });
      pre(3.4, function () { arc('flood'); far(1.6); B.surge(16, F.flood[0]); bigs(1); B.back = 1; say('cav', T.cav); });
      pre(6, function () { arc('charge'); beamCharge(x1, P.beamW, 1.6); });
      pre(7.6, function () { arc('beam'); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.45); });
      pre(9.4, function () { arc('gap'); closeUp(P.gx, P.lineY + 2.5, 0.6, 1.2); });
      pre(10.8, function () { var q = ancAt('inf'); closeUp(q.x, q.y + 1, 0.5, 1.6); say('inf', T.infHurt); });
      pre(13.2, function () { arc('trade1'); B.open = true; ultHold = false; B.surge(14, F.trade[0]); B.back = 2; mid(1); volley(''); });
      if (!(K > 0)) at(16, kingOut);
    } else {
      camTo(7.5, P.top + 15, 1, 3.5);
      if (!P.rally) pre(0.3, function () { say('', T.place); });      // 싸움 앞의 말이 있으면 거기서 먼저 말한다
      pre(3, function () { say('inf', T.inf); ultSoon('inf', 0.6); });
      pre(3.4, function () { camTo(15.5, P.top + 14, 1, 4.2); });
      pre(5.6, function () { say('mar', T.mar); ultSoon('mar', 0.5); });
      // ② 쏟아진다: 물결 셋. 줄이 한 걸음씩 밀리고, 멀리서 본다
      pre(8, function () { arc('flood'); B.surge(14, F.flood[0]); far(2.6); });
      pre(9.4, function () { bigs(); say('cav', T.cav); });
      pre(11.6, function () { B.surge(18, F.flood[1]); B.back = 1; });
      pre(13.2, function () { say('arc', T.arc); ultSoon('arc', 0.4); });
      pre(15.2, function () { B.surge(20, F.flood[2]); B.back = 2; });
      // ③ 빛줄기: 모인다(2.6초) → 쏜다(느린 화면) → 빈 줄 → 킹기태
      pre(18, function () { arc('charge'); say('', T.glow); if (land()) camTo(P.gx + 0.5, P.top + 6, 1, 1); });
      pre(18.5, function () { beamCharge(x1, P.beamW, 2.6); });
      pre(21.1, function () { arc('beam'); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.45); });
      pre(23.2, function () { arc('gap'); closeUp(P.gx, P.lineY + 2.5, 0.8, 1.2); });      // 가운데 줄이 통째로 비었다 (글 없이)
      pre(25.6, function () { var q = ancAt('inf'); closeUp(q.x, q.y + 1, 0.7, 1.7); });
      pre(26.2, function () { say('inf', T.infHurt); });
      // ④ 주고받는다: 셋. 갈수록 짧고 거칠다
      pre(29, function () { arc('trade1'); B.open = true; ultHold = false; B.surge(16, F.trade[0]); mid(1.2); say('pike', T.pikeClose); ultSoon('pike', 0.5); ultSoon('mar', 0.9); });
      pre(32.6, function () { arc('charge2'); beamCharge(x2, P.beamW2, 1.3); if (!land()) camTo(x2 + 1.5, P.top + 17, 0.8, 1); else camTo(x2 + 1.5, P.lineY + 1, 1, 1); });
      pre(33.9, function () { arc('beam2'); });
      pre(34.9, function () { var q = ancAt('arc'); closeUp(q.x, q.y + 1, 0.5, 1.7); if (V && !cm) blood(q.x, q.y, 8); say('arc', T.arcHurt); });
      pre(37.4, function () {
        arc('now'); mid(0.9);
        // 「지금!」은 누를 때까지 기다린다. 누르면 열 가문이 남은 것을 다 쏟고, 어스름이 휘청였다가 다시 온다
        prompt('now', T.nowHint, T.now, false, function () {
          arc('reel'); volley('tap'); B.want = F.reel; B.back = 1; B.bend = 0;
          at(4 * BR, function () { arc('trade3'); B.surge(22, F.trade[2]); bigs(2); B.back = 2; camTo(P.gx - 6, P.top + 15, 1.1, 1); });
          at(5.6 * BR, function () {      // 큰 놈들이 왼쪽 줄을 들이받는다: 썽기원이 말에서 떨어진다 (가까이서), 앗민과 쥬신형도 내던져진다
            var q = ancAt('cav'); hurtOne('cav', -1, 2); hurtOne('pike', -1, 2); hurtOne('mar', 1, 2);
            var m = B.maul(P.gx - 5, 0.6); S.beams.push({ sol: m.sol, rear: m.rear.length, foe: 0, anc: 3, maul: true });
            if (V && !cm) { m.spots.forEach(function (o) { blood(o.x, o.y, 6); }); m.rear.forEach(function (o, n) { if (n % 2 === 0) V.burst(o.x, o.y, ['#3a2a48', '#8a7f98', '#c8323c'], 4, { spd: 22, up: 20, life: 0.9 }); }); fling(m.rear, -1, 0.8); }
            closeUp(q.x, q.y + 2, 0.4, 1.7); if (V && !cm) { V.shake = Math.max(V.shake, 0.6); quake(5, 400); }
          });
          at(5.6 * BR + 0.9, function () { say('cav', T.cavHurt); });
          at(5.6 * BR + 3.2, reserve);
          at(5.6 * BR + 6.6, kingOut);
        }, T.nowWait);
      });
    }
    if (K > 0) at(Math.max(1.5, K * BR), kingOut);
  }
  var ema = 0, qualT = 0;
  function battleTick(now) {
    if (closed) return;
    raf = requestAnimationFrame(battleTick);
    var raw = now - last, dt = Math.max(0, Math.min(0.05, raw / 1000)); last = now;
    if (document.hidden) return;
    guard(function () {
      failAt('battle');
      // 프레임이 꾸준히 늦으면(평균 36ms 넘게 · 초당 28장 아래) 스스로 가볍게: ① 덧그림(빛 · 물비늘) 끄기 ② 화면 화소 1.5배 ③ 1.25배. 사람 수는 줄이지 않는다
      ema = ema ? ema * 0.92 + Math.min(120, raw) * 0.08 : raw;
      if (P.adapt && bt > 1.2 && bt - qualT > 1.4 && ema > 36 && S.qual < 3) { S.qual++; qualT = bt; ema = 22; if (S.qual === 1) V.lowFx = true; else fit(); }
      bt += dt; S.t = bt; S.frames++; S.frameAt = performance.now();
      var p0 = performance.now(), i;
      // 느린 화면: 엔진의 시간을 늦춘다 (대본의 시계 bt 는 실제 시간 그대로). 화면의 움직임은 slowF 로 같이 느려진다
      var tw = bt < slowEnd ? slowK : 1; tk += (tw - tk) * Math.min(1, dt / 0.1); if (tw === 1 && tk > 0.985) tk = 1; S.slow = tk;
      fx.dim += (fx.dimTo - fx.dim) * Math.min(1, dt / 0.25);
      fx.eyes += (fx.eyesTo - fx.eyes) * Math.min(1, dt / 0.7); fx.mist += (fx.mistTo - fx.mist) * Math.min(1, dt / 0.9); fx.aura += (fx.auraTo - fx.aura) * Math.min(1, dt / 0.35); if (B) B.flagUp += (flagTo - B.flagUp) * Math.min(1, dt / 0.16);
      tossTick(dt * tk); if (fx.sweep) sweepTick(); for (var bl = blasts.length - 1; bl >= 0; bl--) if (bt - blasts[bl].t > 1) blasts.splice(bl, 1);
      if (pouring && B) { marchT -= dt; if (marchT <= 0) { marchT = 0.17; B.march(0.19); } }
      if (!rallyOn) B.step(dt * tk);      // 싸움 앞의 말을 하는 동안에는 엔진이 서 있다 (어스름은 아직 문 안이다)
      // 때가 된 대본 (이른 것부터)
      if (seq.length) { seq.sort(function (a, b) { return a[0] - b[0]; }); while (seq.length && bt >= seq[0][0] && B) { seq.shift()[1](); beat(); } }
      if (!B) return;
      // 대본이 맡긴 필살기 · 가끔 저절로 터지는 필살기 (왕이 나온 뒤로는 쉰다)
      for (i = volT.length - 1; i >= 0; i--) if (bt >= volT[i][0]) { B.ult(volT[i][1]); volT.splice(i, 1); }
      if (bt >= ultAt && !hush && !ultHold && !rallyOn) { ultAt = bt + (short ? 2.6 : 2.2); B.ult(LINE[Math.floor(bt * 7.3) % LINE.length]); }
      if (kimGoal) { kimT -= dt; if (kimT <= 0) { kimT = kimGoal.dur; if (V && !cm && B.kim && !B.kim.dead) V.burst(B.kim.x, B.kim.y, ['#fff6d0', '#f6cf57'], 5, { spd: 16, up: 14, life: 0.5 }); if (B.kimTo(kimGoal.x, kimGoal.y, kimGoal.dur)) { var kc = kimGoal.cb; kimGoal = null; if (kc) kc(); } } }
      // 고리: 누른 만큼 내려온다 (짧게 볼 때는 스스로). 고리가 내려오는 만큼 문짝도 닫힌다
      if (seal.on) {
        seal.rise = cl((bt - seal.riseT) / seal.riseDur); seal.lines = seal.linesT < 0 ? 0 : cl((bt - seal.linesT) / 0.7);
        if (seal.lock < 0) {
          var rv = pr && pr.k === 'ring' ? tugTick(dt) : seal.ring, st;      // 줄다리기: 잇달아 누르는 만큼 내려오고, 쉬면 다시 올라간다 (문짝도 다시 벌어진다)
          seal.pull = pr && pr.k === 'ring' ? pr.pull : 0; seal.slip = !!(pr && pr.k === 'ring' && pr.slip);
          if (seal.auto) rv = Math.min(1, seal.ring + dt / 2);
          if (rv !== seal.ring) { seal.ring = rv; gateC = rv; B.shutAt(rv); st = Math.floor(rv * 10 + 1e-6); if (st !== gateT) { if (st > gateT) A('walkStone'); gateT = st; beat(); } }
          if (seal.ring >= 1) lock();
        } else seal.lock = bt - seal.lockT;
      }
      var evs = B.sim.drain(); handle(evs);
      var lv = B.live('ally') + B.live('enemy'); if (lv > S.peak) S.peak = lv;
      var p1 = performance.now();
      paint(dt, evs);
      var p2 = performance.now(); S.simMs += p1 - p0; S.drawMs += p2 - p1; if (p1 - p0 > S.simMax) S.simMax = p1 - p0; if (p2 - p1 > S.drawMax) S.drawMax = p2 - p1;      // 싸움과 그림에 든 시간 (DS.prologueInfo 로 읽는다)
    });
  }
  // 싸움 위의 말을 한 줄씩: 누르면 다음 줄, 가만히 두면 저절로. 줄 = [말하는 사람, 글, 그 줄에서 할 일, 머무는 시간(ms)]
  function talk(lines, next) {
    var n = 0;
    (function one() {
      if (n >= lines.length) { cardNext = null; return next(); }
      var l = lines[n++]; if (l[2]) l[2](); say(l[0], l[1]); cardAt = performance.now();
      var t = stall('card') ? 0 : later(function () { if (cardNext === go) go(); }, l[3] || P.cardCalm);
      var go = function () { clearTimeout(t); cardNext = null; one(); };
      cardNext = go;
    })();
  }
  // ── 싸움 앞의 말 (주인 요청 · 5.60.0): 맹주가 줄 앞에 서서 뒤의 병사들에게 말한다 → 온 줄이 함성으로 답한다 → 문이 울리고 어스름이 몰려온다 → 「막아라!」 ──
  //   말하는 동안 엔진은 서 있고(어스름은 아직 문 안), 화면만 돈다. 줄마다 보는 곳이 다르다: 맹주 · 문 · 뒤에 선 사람들 · 줄을 따라 · 맹주 · 온 줄
  var RSHOT = ['kim', 'gate', 'rear', 'line', 'kim2', 'all'], RSHOT_SHORT = ['kim', 'all'];
  function rallyShot(k) {
    var kx = P.gx + 0.5, ky = P.lineY - 3, my = ++shotN, f = land() ? 0.62 : 0.5;
    if (k === 'kim') camTo(kx, ky + 0.6, 1.5, 0.6, f);
    else if (k === 'gate') { camTo(kx, P.top + 9, 1.05, 0.9, f); A('darkWave'); quake(2, 320); fx.eyesTo = 0.15; }      // 문 안이 한 번 꿈틀한다: 눈이 두엇 켜진다
    else if (k === 'rear') camTo(kx, P.lineY + 7, land() ? 1 : 0.95, 1, f);
    else if (k === 'line') { camTo(5.5, P.lineY + 1.5, 1.5, 0.7, f); at(0.8, function () { if (shotN === my) camTo(17.5, P.lineY + 1.5, 1.5, 2.4, f); }); }      // 줄을 따라 훑는다 (그사이 다음 줄로 넘어갔으면 그만둔다)
    else if (k === 'kim2') camTo(kx, ky + 0.6, 1.7, 0.6, f);
    else {      // 온 줄이 답한다: 깃발이 한꺼번에 올라가고, 다 같이 뛰고, 열 가문의 빛깔 고리가 번지고, 함성이 인다
      if (land()) camTo(kx, P.lineY + 5, 1, 0.5); else camTo(kx, P.lineY + 6, 0.8, 0.6, 0.5);
      A('shout'); A('swell'); quake(5, 700); buzz(30); flagTo = 1; crowd(7, short ? 2 : 3.6); crowdSay(short ? T.crowd[5].slice(0, 2) : T.crowd[5], 2);
      [0.7, 1.4, 2.1].forEach(function (d) { at(d, function () { if (shotN === my && V) { V.cheer = V.time; A('shout'); quake(4, 420); } }); });
      if (V) { V.cheer = V.time; if (!cm) LINE.forEach(function (c, i) { var a = B.anc[c]; if (a) V.rings.push({ x: a.x + 0.5, y: a.y + 0.5, t: -i * 0.05, dur: 0.6, c: DS.FLAG[c] || '#f6cf57', r: 18 }); }); }
      ['inf', 'cav', 'arc'].forEach(function (c, i) { later(function () { banner(T.roar, DS.FLAG[c]); }, 120 + i * 170); });
    }
  }
  // 뒤에 선 병사들이 대답한다: 말이 끝날 즈음 화면이 뒤로 옮겨 가고, 물결치듯 뛰며 외친다 (다음 줄로 넘어갔으면 그만둔다)
  function answer(i) {
    var my = shotN, L = T.crowd[i], k = i - 1; if (!L || short || i === T.rally.length - 1) return;
    at(2, function () { if (shotN !== my || !rallyOn) return; camTo(P.gx + 0.5, P.lineY + 9, land() ? 1 : 1.12, 0.5, land() ? 0.62 : 0.5); flagTo = 0.3 + 0.15 * k; crowd(2.5 + k, 1.9); crowdSay(L, 1.8); quake(1 + k, 420); });
    at(2.7, function () { if (shotN === my && rallyOn) A('shout'); });
  }
  function rallyLines() {
    var list = short ? T.rallyShort : T.rally, shots = short ? RSHOT_SHORT : RSHOT, ms = short ? P.rallyLineShort : P.rallyLine * (P.breath || 1);      // 느린 호흡(breath)을 따른다. 누르면 바로 넘어간다
    return list.map(function (t, i) { return ['kim', t, cm ? null : function () { rallyShot(shots[i] || 'kim'); answer(i); }, cm ? P.cardCalm : i === list.length - 1 ? (short ? 2300 : 3600) : ms]; });
  }
  function rally() {
    var kx = P.gx + 0.5;
    arc('rally'); kimMark = true;
    camSet(kx, P.lineY + (short ? 7 : 10), 1); camTo(kx, P.lineY - 1.5, land() ? 1 : 1.2, short ? 1.8 : 2.8, land() ? 0.62 : 0.5);      // 뒤에서 기다리는 사람들부터 줄 앞의 맹주까지 훑어 올라간다
    talk([['', T.place, null, short ? 2400 : 3200 * (P.breath || 1)]].concat(rallyLines()), goStart);
  }
  // 문 안에 눈이 켜진다 → 안에서 외친다 → 어스름이 점점 많이 걸어 나와 앞마당을 메운다 → 「막아라!」. 그때부터 엔진이 돈다 (주인 요청)
  function goStart() {
    failAt('battle0');
    var kx = P.gx + 0.5, f = land() ? 0.62 : 0.5, L = short ? P.pourShort : P.pour, t0 = short ? 2.4 : 5.2, gap = short ? 0.75 : 1.05, tn = t0 + L.length * gap;
    cap.hidden = true; cut.innerHTML = ''; bubs = []; shotN++; arc('start'); phase('battle'); B.crowd = null; flagTo = 0.75;
    fx.dimTo = 0.5; fx.eyesTo = 1; fx.mistTo = 0.55; A('darkWave'); quake(3, 600);
    camTo(kx, P.top + 5, 1.35, 0.9, f);
    if (short) at(0.7, function () { duskSay(T.duskShort[0], 1.7, true); });
    else { at(1.2, function () { duskSay(T.dusk[0], 1.9, false); }); at(3.3, function () { duskSay(T.dusk[1], 2, true); flash(0.18, 500); }); }
    at(t0, function () { say('', T.come); pouring = true; fx.dimTo = 0.2; camTo(kx, P.top + 12, land() ? 1 : 0.86, (L.length + 0.4) * gap, f); });      // 카메라가 천천히 물러나며 불어나는 무리를 다 보여 준다
    L.forEach(function (n, i) { at(t0 + i * gap, function () { if (!B) return; B.pour(n); fx.mistTo = 0.55 + 0.45 * (i + 1) / L.length; A('walkStone'); A(i % 2 ? 'darkWave' : 'warnBig'); quake(3 + 2 * i, 620); if (V && !cm) V.shake = Math.max(V.shake, 0.15 + 0.1 * i); if (i === L.length - 1) { var bg = B.spawn(null, BIGS[0]); if (bg) { bg.busy = 1e6; B.horde.push({ u: bg, i: 99, x: bg.x, y: bg.y }); } A('bossIn'); } }); });
    at(tn - 0.2, function () { kimGoal = { x: B.kimPost.x, y: B.kimPost.y, dur: 0.11, cb: function () { kimMark = false; } }; kimT = 0; });      // 맹주는 줄을 지나 제자리(왼쪽 뒤)로 돌아가 지켜본다
    at(tn + 0.5, function () { cap.hidden = true; camTo(kx, P.lineY - 3, 1.15, 0.3, f); fx.dimTo = 0; });
    at(tn + 0.95, slam);
  }
  function goBand(on) { goEl.querySelector('b').textContent = T.go; goEl.hidden = !on; goEl.classList.remove('on'); if (on) { void goEl.offsetWidth; goEl.classList.add('on'); } }
  function slam() {
    cap.hidden = true; S.caps.push(hero.tag + ': ' + T.go); arc('go');
    pouring = false; rallyOn = false; B.begin(); fx.mistTo = 0.35; fx.eyesTo = 0.4;
    goBand(true); later(function () { goEl.hidden = true; }, 1750);
    bgm('boss'); A('slam'); A('thunderBig'); A('shieldUp'); A('shout');
    flash(0.5, 520); quake(9, 560); buzz([50, 30, 110]);
    if (!cm && V) { V.shake = Math.max(V.shake, 0.7); V.hitStop(0.08); V.cheer = V.time; V.rings.push({ x: P.gx + 0.5, y: P.lineY - 1, t: 0, dur: 0.6, c: '#f6cf57', r: 110 }); }
    plan();
  }
  function startBattle() {
    failAt('battle0');
    hideCard(); phase(P.rally ? 'rally' : 'battle');
    if (!B) build();
    veil.classList.remove('on');
    last = performance.now(); bt = 0;
    if (P.rally) { rallyOn = true; rally(); } else { B.begin(); plan(); bgm('boss'); }
    paint(0, []);
    S.frameAt = performance.now();      // 첫 그림을 기다리는 시간에 앞의 글 세 장(12초)을 더하지 않는다.
    raf = requestAnimationFrame(battleTick);
  }
  // 멈춘 그림으로 보는 싸움 (움직임 줄이기): 엔진을 몇 초 돌려 한 장을 그리고, 말은 글 장면처럼 한 줄씩 넘긴다. 누를 곳은 하나(「밀어라!」)
  function stillBattle() {
    failAt('battle0');
    hideCard(); phase(P.rally ? 'rally' : 'battle');
    if (!B) build();
    var i;
    // 한꺼번에 돌린 싸움의 지금 모습으로 화면의 사람들을 다시 세운다 (움직임 · 불꽃 없이 선 자리만)
    function resync() { V.vu = {}; B.sim.units.forEach(function (u) { if (!u.dead) V.vu[u.id] = V.mkVu(u, true); }); V.parts = []; V.floats = []; V.projs = []; V.lines = []; V.rings = []; V.shapes = []; V.tele = {}; V.shake = 0; V.flashA = 0; }
    function still() { if (!V) return; B.sim.drain(); resync(); aim(); V.frame(0, []); drawOver(); }
    stillFn = still;
    function redraw() { if (closed || !V) return; if (V.W !== cv.clientWidth || V.H !== cv.clientHeight) { fit(); still(); } timers.push(setTimeout(function () { guard(redraw); }, 400)); }
    function put(u, x, y) { var o = B.sim.at(x, y); if (o && o !== u && !o.dead) { if (o.side === 'enemy') B.fade(o, 0.1); else { var p = B.sim.freeNear(x, y + 2, 'foot', 6); if (p) B.sim.moveTo(o, p.x, p.y); } } B.sim.moveTo(u, x, y); }
    // 싸움 앞의 말 (멈춘 그림 한 장: 줄 앞에 선 맹주) → 「막아라!」 띠와 함께 싸움의 첫 장
    function duskStill() {      // 문 안의 눈과 말주머니, 앞마당을 메운 무리 (멈춘 한 장)
      B.flagUp = 1; fx.eyes = 1; fx.mist = 0.8; P.pour.forEach(function (n) { B.pour(n); for (var q = 0; q < 14; q++) B.march(0); }); for (var z = 0; z < 20; z++) B.march(0);
      bubble(P.gx, P.top + 2.4, T.dusk[1], { dark: true, big: true }); camSet(P.gx + 0.5, P.top + 11, 1, 0.5); still(); A('darkWave');
    }
    function first() {
      bubs = []; fx.eyes = 0.4; fx.mist = 0.35;
      phase('battle'); arc('start'); B.begin(); kimMark = false; if (B.kim && !B.kim.dead) put(B.kim, B.kimPost.x, B.kimPost.y);
      bgm('boss');
      for (i = 0; i < 120; i++) B.step(0.05);
      B.spawn(null, BIGS[0]); for (i = 0; i < 20; i++) B.step(0.05);
      B.count(B.sim.drain()); S.peak = B.live('ally') + B.live('enemy');
      camSet(11.5, P.top + 12, 1.1); still();
      arc('hold'); talk(script(), shoveStill);
      if (P.rally) { goBand(true); S.caps.push(hero.tag + ': ' + T.go); A('slam'); }      // 「막아라!」 띠는 멈춘 채로 떠 있다가 다음 줄에서 걷힌다
    }
    var F = FO(), x1 = P.gx - Math.floor(P.beamW / 2);
    function run(n) { for (var q = 0; q < n; q++) B.step(0.05); B.count(B.sim.drain()); var lv = B.live('ally') + B.live('enemy'); if (lv > S.peak) S.peak = lv; }
    function floodStill() {      // 어스름이 쏟아진다: 멀리서 본 한 장
      arc('flood'); B.surge(44, F.flood[2]); for (var q = 0; q < (short ? 1 : 3); q++) B.spawn(null, BIGS[q]); B.back = 2; run(60);
      if (land()) camSet(P.gx + 0.5, P.top + 17, 1); else camSet(P.gx + 0.5, P.top + 16, 0.66, 0.5); still();
    }
    function chargeStill() { arc('charge'); fx.charge = { x0: x1, w: P.beamW, t0: 0, dur: 1 }; fx.dim = 1; if (land()) camSet(P.gx + 0.5, P.top + 8, 1); still(); A('darkWave'); }      // 문 안에 빛이 모인다: 어두워진 한 장 (깜박이지 않는다)
    function beamStill() {      // 빛줄기가 지나간 뒤: 가운데 줄이 통째로 비었다
      arc('beam'); fx.charge = null; fx.dim = 0;
      var r = B.beam(x1, P.beamW); S.beams.push({ sol: r.sol, rear: r.rear.length, foe: r.foe, anc: r.anc.length }); B.open = false; fling(r.rear, 0, 1); r.spots.forEach(function (q, i) { lay(DS.lookName(LINE[i % LINE.length], DS.tierOfL(P.L.sol)), q.x * 16 + 8, q.y * 16 + 13, i % 2 ? 1.4 : -1.4); }); run(4); arc('gap');
      camSet(P.gx + 0.5, P.lineY + 2.5, 0.94, land() ? 0.6 : 0.46); still(); A('boom');
    }
    function infStill() { var q = ancAt('inf'); camSet(q.x + 0.5, q.y + 1, 1.7, land() ? 0.6 : 0.46); still(); }
    function kingStill() {      // 왕이 나와 서 있고, 맹주가 그 앞에 혼자 섰다
      arc('king'); B.open = true; B.want = F.king; run(20);
      B.kingOut(); B.kingStep(6, false); B.bend = 1; fx.aura = 1.1; fx.mist = 0.6;
      LINE.forEach(function (c, k) { if (!B.wound[c]) B.hurt(c, k < 5 ? -1 : 1, 2); });      // 열 사람 모두 그 싸움에서 크게 다쳤다
      if (B.kim && !B.kim.dead) { B.kim.veil = true; put(B.kim, P.gx, B.king ? B.king.y + 4 : P.top + 11); }
      camSet(P.gx + 0.5, P.top + 11, 1.16, 0.5); kimMark = true; still();
    }
    function sweepStill() {      // 왕의 빛줄기가 지나간 뒤: 뒤에는 아무도 서 있지 않다 (쓰러진 사람들만)
      arc('sweep'); bubs = []; B.refill(0); B.rearIn = null; var r = B.sweepTo(P.mw); fling(r, 0, 1); S.beams.push({ sweep: true, sol: 0, rear: r.length, foe: 0, anc: 0 }); B.count(B.sim.drain());
      camSet(P.gx + 0.5, P.lineY + 8, land() ? 1 : 0.95, land() ? 0.62 : 0.5); still(); A('boom');
    }
    function facing() { camSet(P.gx + 0.5, P.top + 13, 0.86, 0.5); still(); }      // 왕과 맹주, 그 뒤에 선 다친 선대들까지 한 장에
    function script() { return [['', P.rally ? T.come : T.place], ['inf', T.inf, function () { goEl.hidden = true; }], ['cav', T.cav, floodStill], ['', T.glow, chargeStill], ['', T.beamStill, beamStill], ['inf', T.infHurt, infStill], ['', T.king, kingStill], ['', T.sweepStill, sweepStill], ['cle', T.rearGone], ['kim', T.kimGo, facing]]; }
    function shoveStill() {
      prompt('shove', T.shoveCalmHint, T.shove, false, function () {
        failAt('seal');
        SYL_FULL.forEach(function (s) { S.syl.push(s); }); S.caps.push(hero.tag + ': ' + T.shout + '!');
        sylEl.innerHTML = '<b class="row">' + esc(T.shout + '!') + '</b>'; sylEl.hidden = false;      // 일곱 글자를 한 줄로 (움직이지 않는다 · 크기와 빛깔만)
        capHead('kim'); sylLine(99, true); arc('shove');
        fx.aura = 0; fx.mist = 0; B.fade(B.king, 0.1); B.kimGone(); B.open = false; B.want = 0; B.bend = 0;
        A('slam'); bgm(null); camSet(P.gx + 0.5, P.top + 6, 1.2, 0.5); still();
        cardAt = performance.now();
        var t = stall('card') ? 0 : later(function () { if (cardNext === go) go(); }, P.cardCalm);
        var go = function () {
          clearTimeout(t); cardNext = null; sylEl.hidden = true;
          talk([['cle', T.cle], ['kim', T.kimShut], ['pike', T.pike]], function () {
            cap.hidden = true;
            seal.on = true; seal.rise = 1; seal.lines = 1; seal.ring = 1; seal.lock = 9; gateC = 1; S.tower = true; arc('seal'); arc('lock');
            B.charge(); B.shutAt(1); B.fadeFoes();
            camSet(P.gx + 0.5, P.top - 5, 1, land() ? 0.5 : 0.44); still();
            A('mon_bell'); say('mon', T.mon);
            later(afterBattle, 3000);
          });
        };
        cardNext = go;
      }, T.shoveWait);
    }
    fit(); veil.classList.remove('on'); redraw();
    if (P.rally) { arc('rally'); kimMark = true; camSet(P.gx + 0.5, P.lineY - 1.5, land() ? 1 : 1.2, land() ? 0.62 : 0.5); still(); talk([['', T.place]].concat(rallyLines(), [['', T.duskName + ': ' + T.dusk.join(' '), duskStill]]), first); }
    else first();
  }
  // ── 문이 닫힌 뒤: 고요 → 해돋이 → 이천 년 뒤의 저녁 → 넘겨주는 한 줄 ──
  function afterBattle() {
    if (S.ph !== 'battle') return;
    failAt('after');
    if (B) { S.wounds = Object.keys(B.wound); S.ancEnd = Object.keys(B.anc).filter(function (c) { return !B.anc[c].dead; }).length; }      // 싸움이 끝났을 때 살아 있는 선대 · 다친 선대 (시험이 본다)
    phase('shut'); cap.hidden = true; doBox.hidden = true; pr = null; cut.innerHTML = ''; sylEl.hidden = true; seq = []; shove = null; kimGoal = null;
    veil.classList.add('on');
    later(function () {
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (V) { V.map = null; V.sim = null; V = null; } B = null; cv.hidden = true;      // 싸움은 여기서 놓아 준다 (뒤의 장면은 그림 한 장씩이다)
      cards(T.shut, after, cm ? P.cardCalm : short ? 2400 : 4200);
    }, cm ? 300 : 1200);
  }
  // 싸움이 남긴 것: 살아남은 열 사람의 그림을 천천히 훑고, 무엇을 잃었는지 담담하게 말한다 (소리 없이). 그 뒤에 해가 뜬다
  function after() {
    failAt('after');
    phase('after'); hideCard();
    var box = document.createElement('div'), list = short ? T.afterShort : T.after, n = 0; box.className = 'prol-aft' + (cm ? ' calm' : ''); box.dataset.at = short ? 'mid' : 'l';
    try { box.appendChild(afterArt()); } catch (x) { if (DS.DEBUG) throw x; }
    setPic('after', box); veil.classList.remove('on'); root.classList.add('pic');
    (function one() {
      if (n >= list.length) return dawn();
      box.dataset.at = short ? 'mid' : ['l', 'r', 'mid'][n] || 'mid';      // 왼쪽 다섯 → 오른쪽 다섯 → 가운데
      var last = n === list.length - 1; showCard(list[n++], cm ? P.cardCalm + (last ? 0 : 1800) : last ? 5000 : 7000, one);
    })();
  }
  function setPic(k, node) { pic.innerHTML = ''; pic.dataset.k = k; if (node) pic.appendChild(node); pic.classList.remove('on'); void pic.offsetWidth; pic.classList.add('on'); }
  function dawn() {
    failAt('dawn');
    phase('dawn'); hideCard(); bgm('ending'); A('holy');
    var c = document.createElement('canvas'); c.className = 'px'; setPic('dawn', c);
    try { art = DS.stageArt && DS.stageArt.ending ? DS.stageArt.ending(c, short ? 2600 : 5200) : null; } catch (x) { art = null; }      // 본편 맺음의 해돋이 그림 (stage.js)
    veil.classList.remove('on'); root.classList.add('pic');
    cards(short ? T.dawnShort : T.dawn, peace);
  }
  function peace() {
    failAt('peace');
    phase('peace'); hideCard(); bgm('night');
    if (art && art.stop) { try { art.stop(); } catch (x) {} } art = null;
    var box = document.createElement('div'); box.className = 'prol-town prol-years' + (cm ? ' calm' : '');
    box.dataset.age = short ? '3' : '0';
    if (DS.daejeonYears) box.innerHTML = DS.daejeonYears();
    setPic('town', box);
    cards(short ? T.peaceShort : T.peace, lastCard, short ? P.cardCalm : 5700, function (i) {
      box.dataset.age = short ? '3' : String(i);
    });
  }
  function lastCard() {
    failAt('last');
    phase('last'); hideCard(); root.classList.remove('pic'); pic.classList.remove('on'); pic.innerHTML = '';
    tapEl.textContent = T.next;
    showCard(T.last, cm ? P.cardCalm : 4600, function () { A('ok'); end(false); });
    card.classList.add('last');
  }
  // ── 지킴이: 처음 볼 때는 건너뛰기가 없으니, 어느 대목에서도 멈춰 서지 않게 한다 ──
  function nudge() {
    S.dog++; beat();
    if (cardNext) { var f = cardNext; guard(f); return; }
    switch (S.ph) {
      case 'card': guard(cm ? stillBattle : startBattle); break;
      case 'rally': if (cm) end(false); else guard(goStart); break;      // 싸움 앞의 말에서 섰다: 싸움을 연다 (멈춘 그림에서는 줄마다 스스로 넘어가니 여기까지 올 일이 없다)
      case 'battle': guard(afterBattle); break;
      case 'shut': guard(after); break;
      case 'after': guard(dawn); break;
      case 'dawn': guard(peace); break;
      case 'peace': guard(lastCard); break;
      default: end(false);
    }
  }
  function watch() {
    if (closed) return;
    timers.push(setTimeout(watch, 500));
    var now = performance.now();
    if (S.ph === 'name' || document.hidden) { S.beatAt = now; S.frameAt = now; return; }      // 이름을 적는 동안 · 창이 가려진 동안은 세지 않는다
    if (pr && !pr.done) {      // 손을 기다리는 동안: 지킴이도 시간 끝도 세지 않는다 (언제까지나 기다린다). 한동안 손이 없으면 안내 줄만 환해진다
      S.beatAt = now; S.beatBt = bt; S.frameAt = now;
      if (!pr.nudged && pr.wait && !pr.down && now - pr.inputAt >= P.hintAt) { pr.nudged = true; hint.innerHTML = hero.html(pr.wait); doBox.classList.add('wait'); }
      return;
    }
    S.run += 500; if (S.run > P.cap) { S.capped = true; end(false); return; }      // 다 합쳐 이만큼을 넘으면 끝내고 창을 연다
    if (S.ph === 'battle' && raf) {
      if (S.frames !== S.dogF) { S.dogF = S.frames; if (bt - S.beatBt > P.dogBt) guard(nudge); }      // 그림은 도는데 대본이 서 있다
      else if (now - S.frameAt > P.dog) guard(nudge);      // 그림이 멈췄다
    } else if (now - S.beatAt > P.dog) guard(nudge);
  }
  // ── 이름 한 칸: 문을 닫은 맹주이자 우리 연맹의 이름 (새로 시작 창의 연맹 이름 칸과 같은 규칙 · 같은 안내) ──
  function nameStep(next) {
    phase('name'); veil.classList.add('on'); card.hidden = true; tapEl.hidden = true;
    var inp = nameBox.querySelector('.prol-nin'), err = nameBox.querySelector('.prol-nerr');
    nameBox.querySelector('.prol-nh').textContent = T.nameHead;
    nameBox.querySelector('label small').textContent = T.nameRule; inp.placeholder = T.namePh;
    nameBox.querySelector('.prol-nt').textContent = T.nameGuide; nameBox.querySelector('.prol-nq').textContent = T.nameSeen; nameBox.querySelector('.prol-ngo').textContent = T.nameGo;
    inp.value = '';      // 미리 채우지 않는다 (주인 결정: 자기 이름을 적는 칸이다). 맞는 이름을 적기 전에 「시작」을 누르면 안내가 뜬다
    nameBox.hidden = false;
    inp.addEventListener('input', function () { inp.classList.remove('bad'); err.hidden = true; });
    inp.addEventListener('focus', function () { try { inp.select(); } catch (x) {} });
    nameBox.addEventListener('submit', function (e) {
      e.preventDefault(); if (closed || S.ph !== 'name') return;
      var v = String(inp.value || '').trim();
      if (!(DS.allyOK ? DS.allyOK(v) : !!v)) { A('cancel'); err.textContent = DS.ALLY_MSG || '이름은 한글이나 영어 1~8자로 붙여 써요.'; err.hidden = false; inp.classList.add('bad'); try { inp.focus(); } catch (x) {} return; }
      A('ok'); try { inp.blur(); } catch (x) {}
      nameBox.hidden = true; out.name = v; hero = heroOf(v);
      guard(next);
    });
  }
  function begin() {
    failAt('start');
    S.hero = hero.tag;
    phase('card'); veil.classList.add('on');
    cards(short ? T.introShort : T.intro, cm ? stillBattle : startBattle);
    // 글 장면이 떠 있는 동안 싸움터를 미리 짓고 한 장 그려 둔다 (지도와 그림 조각을 굽는 첫 프레임이 싸움 첫머리에서 끊기지 않게 · 검은 막 뒤라 보이지 않는다)
    later(function () { if (!B && S.ph === 'card') { build(); BIGS.concat(['duskking']).forEach(function (id) { try { var u = DS.enemySpec(null, 1, { boss: id }); DS.spriteCanvas(u.sprite, u.pal, { hd: 1 }); } catch (x) {} }); paint(0, []); } }, 450);
  }
  // ── 시작 ──
  o.pro = { info: info, end: end, state: S, tap: tapCard, prompt: function () { return pr; }, redraw: function () { if (stillFn && V && B && !closed) { stillFn(); return true; } return false; } };
  bgm('dark');
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (x) {}      // 뒤에 가려진 단추(새로 시작)에 글쇠가 가지 않게
  watch();
  if (opt.ask) nameStep(begin); else begin();
  function info() {
    var r = { ph: S.ph, hero: hero.tag, name: out.name, caps: S.caps.slice(), cards: S.cards.slice(), syl: S.syl.slice(), prompts: S.prompts.map(function (p) { return { k: p.k, how: p.how }; }), t: Math.round(bt * 10) / 10, mode: S.mode, calm: S.calm, replay: S.replay, peak: S.peak, frames: S.frames, err: S.err, simMs: S.simMs, drawMs: S.drawMs, simMax: S.simMax, drawMax: S.drawMax, qual: S.qual, dpr: V ? V.dpr : 0, dog: S.dog, capped: S.capped, tower: S.tower, skip: !!skipEl,
      prompt: pr && !pr.done ? { k: pr.k, tug: pr.tug, v: pr.v, multi: !!pr.multi, wait: pr.nudged, slip: pr.slip, taps: pr.taps, ease: Math.round(pr.ease * 100) / 100 } : null, rally: rallyOn, go: !goEl.hidden, buzz: S.buzz, tugBack: S.tugBack, run: S.run, gate: gateC, seal: { on: seal.on, rise: seal.rise, ring: seal.ring, lines: seal.lines, lock: seal.lock >= 0, lit: seal.lock >= 0 ? 10 : Math.min(10, Math.floor(seal.ring * 10 + 0.98)) },
      arc: S.arc.slice(), beams: S.beams.slice(), slow: Math.round(S.slow * 100) / 100, slowN: S.slowN, wounds: S.wounds.slice(), ancEnd: S.ancEnd, pic: pic.dataset.k || '', fx: { dim: Math.round(fx.dim * 100) / 100, charge: !!fx.charge, beam: !!fx.beam, eyes: Math.round(fx.eyes * 100) / 100, mist: Math.round(fx.mist * 100) / 100, aura: Math.round(fx.aura * 100) / 100, orb: !!fx.orb, sweep: !!fx.sweep }, bubs: S.bubs.slice(), bubNow: bubs.length, toss: toss.length, bodies: bodies ? bodies.n : 0, drawErr: S.drawErr, flagUp: B ? Math.round(B.flagUp * 100) / 100 : 0, horde: B ? B.horde.length : 0, crowd: !!(B && B.crowd && V && V.time - B.crowd.t0 < B.crowd.dur),
      card: card.hidden ? '' : cardP.textContent, cap: cap.hidden ? '' : cap.innerText.replace(/\s+/g, ' ').trim(), face: cap.hidden ? '' : cap.dataset.spr || '', glyph: sylEl.hidden ? '' : sylEl.textContent };
    if (B) { r.ally = B.live('ally'); r.enemy = B.live('enemy'); r.spawned = B.spawned; r.kills = B.kills; r.fell = B.fell; r.ults = B.ults; r.anc = Object.keys(B.anc).filter(function (c) { return !B.anc[c].dead; }).length; r.kim = !!(B.kim && !B.kim.dead); r.kimY = B.kim ? B.kim.y - P.top : null; r.tag = B.kim ? B.kim.name : ''; r.king = B.king ? { y: B.king.y - P.top, gone: !!B.king.dead } : null; r.simT = Math.round(B.sim.t * 10) / 10; r.sol = B.solLive; r.rear = B.rear.filter(function (q) { return q.on; }).length; r.back = B.back; r.wounds = Object.keys(B.wound); r.camZ = Math.round(cam.z * 100) / 100; r.lord = B.kim ? B.kim.sprite : ''; r.woundArt = Object.keys(wseen); r.woundSpr = {}; r.box = {}; if (V) LINE.forEach(function (c) { var a = B.anc[c], vu = a && V.vu[a.id], q; if (wseen[c]) r.woundSpr[c] = [WREG[c], wn[c]]; if (vu) { q = V.screenOf(vu.x, vu.y); r.box[c] = { x: Math.round((q.x - 8 * V.k) * V.dpr), y: Math.round((q.y - 10 * V.k) * V.dpr), w: Math.round(16 * V.k * V.dpr), h: Math.round(16 * V.k * V.dpr) }; } });      // 맹주의 그림 · 다친 모습으로 그려진 선대와 그 그림 이름 [다치기 전, 다친 뒤] · 선대의 몸이 화면에 그려진 칸 (캔버스 화소 · 깃발과 체력 막대는 그 밖이다 · 시험이 본다)
      r.lane = B.beams.length ? B.sol.filter(function (u) { return !u.dead && u.x > B.beams[0].x0 && u.x < B.beams[0].x0 + B.beams[0].w - 1; }).length : -1; }      // 큰 빛줄기가 지나간 줄의 안쪽에 선 병사 수
    return r;
  }
  return o;
}
// 시험과 이어 가기용
DS.prologueInfo = function () { return active && active.pro ? active.pro.info() : null; };
DS.prologueSkip = function () { if (active && active.pro) { active.pro.end(true); return true; } return false; };
DS.prologueOn = function () { return !!(active && active.isConnected); };
DS.PROLOGUE_LORD = LORD;      // 서막의 맹주 그림 이름 (본편 맺음의 노인 elder_mundong 과 다른 그림)
DS.prologueRedraw = function () { return !!(active && active.pro && active.pro.redraw()); };      // 멈춘 그림(움직임 줄이기)을 다시 그린다 (시험: 다친 모습을 켜고 끈 두 장을 견준다)
})();
