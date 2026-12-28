



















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

DS.prologueWanted = function () {
  if (DS.prologueOff || G.quiet) return false;
  if (robot() && !DS.prologueForce) return false;
  return cine() !== 'off';
};


var P = DS.PROLOGUE = {
  card: 4000, cardShort: 2500, cardCalm: 5200, guard: 320, breath: 1,      // 글 장면 한 장이 머무는 시간(ms) · 누름을 받기 시작하는 때 · breath: 싸움 대본의 박자를 이만큼 늘인다 (6.0: 대본에 장면 표의 초를 그대로 적었다 · 싸움은 그대로 돌고 대목 사이만 길어진다)
  hintAt: 5000,                                                  // 손댈 곳에서 이만큼(ms) 손을 대지 않으면 안내 한 줄이 환해진다 (저절로 넘어가지는 않는다 · 주인 결정)



  ringTap: 0.05, ringBack: 0.07, ringBackV: 0.09, ringSlipAt: 0.9, ringSlipK: 4, ringEase: 0.8, ringEaseAt: 12, ringEaseDt: 0.04, ringEaseMin: 0.2, ringNear: 0.7,
  rally: true, rallyLine: 6900,                                  // 연설 (주인 요청 · 5.60.0): 켤지 (시험이 끈다) · 한 줄이 머무는 시간(ms · 누르면 바로 넘어간다)
  kingAt: 0, kingAtShort: 0,                                     // 시험: 왕을 이때(싸움 시계 · 초) 바로 부른다 (0 = 대본대로. 그 뒤의 대목은 뺀다)
  sylMin: 0.22,                                                  // 잇달아 눌러도 한 글자와 다음 글자 사이는 이만큼(초) 둔다
  hollow: 4, hollowN: 3,                                         // 셋째 「대열 정비!」: 처음 누른 뒤 이만큼(초) 지나거나 이만큼 누르면 뒤를 돌아본다
  promise: 4200,                                                 // 닫히는 문틈의 다섯 줄: 한 줄이 머무는 시간(ms)
  dog: 12000, dogBt: 16, cap: 900000,                            // 지킴이: 이만큼(ms) 아무것도 움직이지 않으면 다음 대목으로 · 싸움 안에서는 싸움 시계로 이만큼(초) · 다 합쳐 이만큼(ms)을 넘으면 끝낸다. 손을 기다리는 동안은 세지 않는다
  top: 11, mw: 23, mh: 43, gx: 11, lineY: 27,                    // 문 위의 하늘 줄 수 · 싸움터 칸 수 · 문의 가운데 줄 · 선대가 서는 줄
  towerH: 9.2,                                                   // 문 위에 서는 빛의 탑 높이(칸)
  sol: 4, solShort: 3,                                           // 가문마다 병사 수
  swapN: [4, 2],                                                 // 「대열 정비!」 하나와 둘에서 집마다 나오는 사람
  rows: [33, 34, 35, 36, 38, 39, 40, 41], rowsShort: [33, 34, 35, 37],           // 뒤에서 차례를 기다리는 가문 사람들이 서는 줄 (그림만 · 싸움에는 들지 않는다)

  foes: { hold: 44, flood: [50, 62, 72], trade: 58, reel: 16, king: 44 }, foesShort: { hold: 30, flood: [44, 44, 44], trade: 40, reel: 16, king: 34 }, maxFoes: 80,
  pour: [5, 9, 13, 16, 13], pourShort: [24, 20],                 // 문에서 걸어 나와 앞마당을 메우는 어스름 (「막아라!」 앞 · 점점 많이)
  shade: ['duskSoldier'],                                        // 어스름 졸개에게 입히는 mon6.js 의 그림 (차례대로 돌려 입힌다 · 그림이 없으면 옛 졸개 그대로)
  sweep: 2.4, sweepShort: 1.4, sweepY: 37.5,                     // 왕의 빛줄기가 뒤에 선 사람들을 왼쪽에서 오른쪽까지 훑는 시간(초)과 닿는 줄
  beamW: 9, beamW2: 4, beamX2: 5,                                // 큰 빛줄기의 너비(칸 · 문 가운데 줄을 따라) · (둘째 빛줄기의 자리: 이제 쓰지 않는다)
  keep: 7,                                                       // 마지막 병사 몇은 쓰러지지 않는다 (싸움터가 텅 비지 않게)
  slow: { beam: 0.22, syl: 0.3, lock: 0.3 },                     // 느린 화면: 빛줄기 · 훑는 빛 · 첫 글자 · 고리가 잠길 때뿐. 화면의 slowF 를 같이 쓴다
  dpr: 2, lite: false, rear: true, adapt: true, every: 1,                  // 화면 화소 배율의 위 끝 · 덧그림(빛 · 물비늘) 끄기 · 뒷줄 그리기 · 느리면 스스로 가볍게 · 몇 프레임에 한 번 그리나 (재 볼 때와 시험에서 바꿔 본다)
  woundArt: true,                                                // 다친 선대를 다친 모습으로 그린다 (끄면 예전의 작은 붕대 표시 · 재 볼 때와 시험에서 바꿔 본다)
  L: { anc: 100, sol: 72, foe: 76, big: 84 }, hm: 3, am: 3, bigHm: 1.5, bigAm: 1.5, ancHp: 5, solHp: 0.6
};
var LINE = ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'arc', 'mag', 'sha'];      // 줄에 서는 차례 (왼쪽부터): 막는 집이 가운데, 쏘는 집이 바깥
var ULT = { inf: 'u_riposte', cav: 'u_stampede', fly: 'u_gale', mar: 'u_landing', pike: 'u_crossbar', arc: 'u_deluge', cle: 'u_palm', mon: 'u_lampdance', mag: 'u_skyfire', sha: 'u_violet' };
var MOBS = ['demon', 'ghost', 'shade', 'hellhound', 'gargoyle', 'darkMage', 'demon', 'ghost', 'banshee', 'shade'];
var BIGS = ['pc_duskL', 'fb_mire', 'fb_spire'];      // 큰 어스름: 갱도 · 들판의 큰 몸을 빌려 쓴다 (이름은 띄우지 않는다)
var NONAME = '문을 닫은 맹주';      // 이름을 받지 못했을 때 (대괄호 없이). 「첫 맹주」라고 하지 않는다: 맹주 명부의 맨 윗줄은 따로 있다 (lore.js)


var T = {
  skip: '건너뛰기', tap: '화면을 누르면 넘어가요', next: '누르면 오늘의 맹주를 골라요',
  nameHead: '귀하의 이름을 입력하세요', nameRule: '한글·영어 1~8자', namePh: '이름',      // 이름 칸의 말은 주인이 정했다
  nameGuide: '되도록 실명을 입력하세요.', nameSeen: '이 이름은 전당에서 다른 사람에게도 보여요.', nameGo: '시작',

  lampTap: '화면을 눌러 불을 켜요', lampMore: '한 번 더 눌러요',
  sky: ['이천 년 전, 가을.', '불이 켜지지 않았다.', '그 밤,\n별 하나가 꺼졌다.', '열흘 만에\n별 열 개가 꺼졌다.', '열하루째,\n북쪽 끝 탑에서 문이 열렸다.', '그 안에서\n어스름이 쏟아져 나왔다.'],
  ten: ['열 가문이 문 앞에 섰다.', '전투민족이라 불린 사람들이다.', '여기서 못 막으면\n뒤에는 마을뿐이다.'],

  rally: ['모두 들어라.', '저 문에서 나오는 것은 끝이 없다. 우리는 이백 명이다.', '우리가 비키면 저것들은 마을까지 간다.', '무서우면 옆 사람을 봐라. 그 사람도 너를 믿고 서 있다.', '지치면 말해라. 옆에서 바꿔 선다. 혼자 버티는 사람은 없다.', '오늘 밤 이 줄 뒤로는 하나도 못 보낸다.'],
  flag: '깃발을 들어라!', flagHint: '단추를 누르면 깃발이 올라가요', flagWait: '병사들이 기다리고 있어요. 단추를 눌러요',
  roar: '와아아!', come: '문이 울렸다. 어스름이 몰려온다.', go: '막아라!',

  crowd: { 2: ['못 비킨다!', '우리 마을이다!', '안 된다!'], 3: ['믿는다!', '나도 믿는다!'], 4: ['바꿔 선다!', '내가 바꿔 줄게!', '바꿔 선다!'], 5: ['하나도!', '못 보낸다!', '절대로!'], roar: ['와아아!', '가자!', '막자!', '와아아!'] },
  dusk: ['더러운 닌겐들…', '모조리 삼켜 주마!'], kingSay: '사라져라.', duskName: '어스름', kingName: '어스름의 왕',      // 문 안에서 수백이 한꺼번에 외치는 소리 (주인이 준 말) · 왕의 말은 이 한마디뿐이다
  inf: '앞줄은 내가 선다. 해 뜰 때까지는 선다.',
  mar: '악! 한 발도 안 물러선다는 것이다!',
  swap: '대열 정비!', swapHint: '단추를 누르면 뒷줄이 앞으로 나와요', swapWait: '앞줄이 지쳤어요. 단추를 눌러요', swapSay: ['바꿔!', '우리 차례다!', '비켜라!'], moreSay: ['우리도 싸운다!', '아직 안 졌다!'], moreName: '뒷줄',

  last: '뒤에서 발소리가 몰려왔다. 마을에 남은 사람들까지 다 왔다.', lastSay: ['우리도 왔다!', '빈자리 채워!', '끝까지 막자!', '같이 서자!'], lastName: '마을 사람들',
  cav: '큰 놈들이 나온다. 한 놈도 못 지나간다!',
  arc: '끝이 안 보인다. 그래도 쏜다.',
  glow: '문 안쪽에서 빛이 모였다.',
  beamStill: '빛줄기가 싸움터를 갈랐다. 가운데 줄이 사라졌다.',
  infHurt: '…방금까지 내 뒤에 사람들이 있었는데.',
  nowTap: '느낌이 왔어. 지금이야, 남은 걸 다 쏟아!', nowHint: '단추를 누르면 열 가문이 필살기를 쏟아요', now: '지금!', nowWait: '열 가문이 기다리고 있어요. 단추를 눌러요',
  king: '문이 크게 열렸다. 어스름의 왕이 걸어 나왔다.',
  arcMiss: '왕을 쐈는데. …내가? 빗나가?',
  sweepStill: '왕이 뿜은 빛이 뒤에 선 사람들을 모두 휩쓸었다.', rearGone: '뒤가… 다 쓰러졌어요. 뒤에 아무도 없어요.',
  kimGo: '왕은 내가 밀어 넣는다. 문은 안에서도 잡아야 닫힌다.',
  shoveHint: '단추를 누를 때마다 한 글자씩 외쳐요', shoveCalmHint: '단추를 누르면 왕을 문 안으로 밀어 넣어요', shove: '밀어라!', shoveWait: '{N이} 기다리고 있어요. 단추를 눌러요',
  shout: '내 대에서 끝낸다',
  promise: [['cle', '혼자는 안 돼요! 나와요!'], ['kim', '…문을 닫아라. 안쪽은 내가 잡는다.'], ['pike', '해 뜨면 바꿔 주러 온다!'], ['kim', '…천천히 와라.'], ['pike', '…닫는다.']],
  ringHint: '단추를 빠르게 잇달아 눌러요. 쉬면 고리가 다시 올라가요', ring: '당겨라!', ringWait: '열 가문이 줄을 잡고 기다려요. 단추를 잇달아 눌러요',
  ringSlip: '고리가 올라가요! 더 빨리 눌러요', ringNear: '거의 다 왔어요. 조금만 더!',
  mon: '이 탑의 불은 꺼뜨리지 않겠습니다.',
  shut: ['남은 별 열 개를 빛의 고리로 탑에 묶어 두었다.\n어스름은 그 아래 갇혔고,\n{N은} 나오지 않았다.'],

  after: ['앗민은 손가락 둘을,\n쥬신형은 한쪽 다리를 잃었다.\n썽기원은 다시는 말을 타지 못했다.\n킹기태는 방패를 들던 팔을 잃었고,\n황대웅은 두 손을 데었다.', '짱규창은 소리를 듣지 못하게 되었다.\n김썬규는 다시는 날지 못했다.\n이앙기는 한쪽 눈을 잃었고,\n이밍규는 얼굴을 데었다.\n킹태곤은 지팡이를 짚고 걸었다.', '열 사람은 모두 살아서 집으로 돌아갔다.\n성한 몸으로 돌아간 사람은 없었다.'],
  days: ['해가 떴다.\n문은 밖에서 열리지 않았다.', '열 사람은 날마다 왔다.', '…날마다 왔다.', '그 문은 무늬 없는 깃발 하나로만 열렸다.\n그 깃발은 {N과} 함께 문 안에 있었다.'],
  years: ['천막 자리에 마을이 생겼다.', '전투민족의 마을,\n줄여서 전민.', '갑천에 다리가 놓이고\n도시가 자랐다.', '사람들은 빛의 고리를\n유리로 둘러 전망대를 만들고,', '그 탑을 한빛탑이라 불렀다.\n문을 닫은 사람은 옛날이야기가 되었다.'],
  today: ['이천 년 뒤, 대전 전민동.', '{N은} 이제 옛날이야기 속 이름이다.\n오늘은 다른 사람이 깃발을 든다.']
};
DS.PROLOGUE_TEXT = T;
var SYL_FULL = ['내', '대', '에', '서', '끝', '낸', '다'], SYL_SHORT = ['내 대', '에서', '끝낸다'];
var ECHO_FULL = ['late', 'late', 'late', 'late', 'first', 'first', 'first'], ECHO_SHORT = ['late', 'late', 'first'];      // 문 안의 메아리: 앞의 넷은 그냥 울림이다. 뒤의 셋은 먼저 온다
var SYL_SND = ['punch', 'hit', 'crit', 'shieldSlam', 'quakeHit', 'thunder', 'thunderBig'];
function nameOf(k) { return (DS.CAST_NAME && DS.CAST_NAME[k]) || ''; }
function clsName(k) { return DS.CLASSES[k] ? DS.CLASSES[k].name : ''; }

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

var STAR = { gap: 21, y: 26 }, starTex = {};
function starAt(i) { var c = (i - 4.5) / 4.5; return { x: P.gx * 16 + 8 + (i - 4.5) * STAR.gap, y: STAR.y + c * c * 8 }; }
function starCv(col) { if (starTex[col]) return starTex[col]; var c = document.createElement('canvas'); c.width = c.height = 96; var g = c.getContext('2d'), q = g.createRadialGradient(48, 48, 0, 48, 48, 48), i; q.addColorStop(0, col); q.addColorStop(0.25, col + '88'); q.addColorStop(1, col + '00'); g.fillStyle = q; g.fillRect(0, 0, 96, 96); g.fillStyle = '#fffef4'; g.translate(48, 48); for (i = 0; i < 4; i++) { g.rotate(1.5708); g.beginPath(); g.moveTo(-3.4, 0); g.lineTo(0, -34); g.lineTo(3.4, 0); g.fill(); } g.beginPath(); g.arc(0, 0, 7, 0, 6.2832); g.fill(); return (starTex[col] = c); }
function drawSky(g, st, t, still, seen) {
  var w = P.mw * 16, h = P.top * 16, i, gr = g.createLinearGradient(0, 0, 0, h); if (seen === false) return;
  gr.addColorStop(0, '#07060f'); gr.addColorStop(0.7, '#150f2a'); gr.addColorStop(1, '#2a1c4a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h + 2);
  g.fillStyle = '#e0c8ff';
  for (i = 0; i < 46; i++) { g.globalAlpha = 0.18 + (i * 37 % 10) / 30; g.fillRect((i * 53 + i * i * 7) % w, (i * 31 + i * i * 3) % (h - 22), i % 5 ? 0.5 : 1, i % 5 ? 0.5 : 1); }
  if (st) for (i = 0; i < 10; i++) { if (st[i] <= 0.01) continue; var p = starAt(i), r = (9 + 13 * st[i]) * (still ? 1 : 1 + 0.07 * Math.sin(t * 2.1 + i * 1.9)); g.globalAlpha = Math.min(1, 0.35 + 0.65 * st[i]); g.drawImage(starCv(DS.prolArt.WCOL[LINE[i]]), p.x - r, p.y - r, r * 2, r * 2); }
  g.globalAlpha = 1;

  g.fillStyle = '#1b1626'; g.fillRect(0, h - 7, w, 8);
  g.fillStyle = '#3c3158'; g.fillRect(0, h - 6, w, 6);
  g.fillStyle = '#56487a'; g.fillRect(0, h - 6, w, 1);
  g.fillStyle = '#1b1626'; for (i = 0; i * 12 < w; i++) g.fillRect(i * 12 + 7, h - 10, 5, 4);
  g.fillStyle = '#3c3158'; for (i = 0; i * 12 < w; i++) g.fillRect(i * 12 + 8, h - 9, 3, 3);
}

function drawGate(g, c, t, still) {
  var cx = P.gx * 16 + 8, x0 = cx - 40, x1 = cx + 40, top = 14, bot = 80, i, a;
  g.save(); g.translate(0, P.top * 16);

  if (c < 1) {
    a = (1 - c) * (still ? 0.34 : 0.3 + 0.06 * Math.sin(t * 2.1));
    for (i = 0; i < 5; i++) { g.globalAlpha = a * (1 - i / 5) * 0.5; g.fillStyle = '#b181e6'; g.fillRect(x0 - 8 - i * 9, bot - 2 + i * 7, 96 + i * 18, 8); }
    g.globalAlpha = 1;
  }

  g.fillStyle = '#07050f'; g.fillRect(x0, top, 80, bot - top);
  for (i = 0; i < 6; i++) {
    a = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7);
    g.globalAlpha = 0.1 + 0.12 * a; g.fillStyle = i % 2 ? '#7a4dc8' : '#3c2a7a';
    g.fillRect(x0 + 6 + i * 4, top + 6 + i * 9, 68 - i * 8, 5);
  }
  g.globalAlpha = 1;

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



var LIGHT = ['#8f8cc0', '#e6e4f6', '#fffbe8'];      // 빛으로 선 탑의 빛깔 (꼴은 본편의 한빛탑: scene6.js hanbit)
var RSPAN = 2.6;      // 고리 하나가 내려오는 동안 뒤의 것이 따라 내려오는 겹침
function ringP(i, S) { return S.lock >= 0 ? 1 : cl((cl(S.ring) * (9 + RSPAN) - i) / RSPAN); }      // 맨 아래 고리부터 하나씩 탑에 꿰인다
function drawSeal(g, S, anc, t, still) {
  var cx = P.gx * 16 + 8, by = P.top * 16 + 2, h = P.towerH * 16, rise = cl(S.rise), lock = S.lock >= 0, AR = DS.prolArt, i;
  if (rise <= 0) return;
  var pulse = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3.1), pull = lock || still ? 0 : cl(S.pull || 0), done = lock ? 1 : cl(S.ring), L = S.lock;

  g.save(); var hw = h * (0.2 + 0.06 * done), col = g.createLinearGradient(cx - hw, 0, cx + hw, 0); col.addColorStop(0, 'rgba(255,241,196,0)'); col.addColorStop(0.5, 'rgba(255,241,196,1)'); col.addColorStop(1, 'rgba(255,241,196,0)');
  g.fillStyle = col; g.globalAlpha = (0.24 + 0.08 * pulse + 0.1 * done) * rise; g.fillRect(cx - hw, by - h * 1.1 * rise, hw * 2, h * 1.1 * rise); g.restore();
  if (lock && !still && L < 1.5) { var e = cl(L / 0.9); for (i = 0; i < 3; i++) { var q = cl((L - i * 0.16) / 0.9); if (q > 0 && q < 1) { g.save(); g.globalAlpha = (1 - q) * 0.8; g.strokeStyle = i % 2 ? '#ffe39a' : '#fff6d8'; g.lineWidth = 3.4 * (1 - q) + 0.6; g.beginPath(); g.ellipse(cx, by - h * 0.522, h * (0.2 + 0.9 * q), h * (0.05 + 0.22 * q), 0, 0, 6.2832); g.stroke(); g.restore(); } } }      // 잠기는 순간 퍼지는 빛 고리
  var la = lock ? (still ? 0.35 : cl(1 - L / 1.4)) : 1, reach = cl(S.lines), grow = lock ? 1 : cl((rise - 0.4) / 0.6);
  AR.bound(g, cx, by, h, t, still, {
    p: function (i) { return ringP(i, S); },
    from: function (i) { var a = starAt(i), j = still ? 0 : 5 * pull + (S.slip && S.ring > 0 ? Math.sin(t * 46 + i) * 1.6 : Math.sin(t * 2.2 + i) * 1.1); return { x: a.x, y: a.y - 8 + j, r: 8.4 * (0.5 + 0.5 * grow) }; },
    sq: function (i) { var u = lock && !still ? L - 0.08 - i * 0.05 : 9; return u < 0 ? 1.12 : 1 + 0.2 * Math.exp(-5 * u) * Math.cos(15 * u); },      // 한 번 조였다가 떨며 멎는다
    hit: function (i) { if (still) return 0; if (lock) return cl(1 - Math.abs(L - 0.3 - i * 0.09) / 0.2); return S.hit && S.hit.i === i ? cl(1 - (t - S.hit.t) / 0.45) : 0; },
    lit: function (i) { return grow * (lock ? 1 : 0.62 + 0.38 * ringP(i, S)); }, show: function (i) { return Math.max(0.04, sm01(ringP(i, S) * 1.6)); }, bead: function () { return grow; },
    body: function (q) {      // 기둥: 아래에서 위로 자란다. 아직 고리도 창도 전망대도 없는 빛의 탑
      q.save(); q.beginPath(); q.rect(cx - h * 0.3, by - h * 1.02 * rise, h * 0.6, h * 1.02 * rise + 2); q.clip(); DS.scene6kit.hanbit(q, cx, by, h, { c: LIGHT, nodish: 1, plain: 1 }); q.restore();
      if (rise >= 1) { q.save(); q.globalAlpha = 0.3 + 0.3 * pulse; q.fillStyle = '#ffd890'; q.beginPath(); q.arc(cx, by - h, 5, 0, 6.2832); q.fill(); q.globalAlpha = 1; q.fillStyle = '#fff6d8'; q.beginPath(); q.arc(cx, by - h, 2, 0, 6.2832); q.fill(); q.restore(); }
    },
    between: function (q, R) {      // 열 가문의 줄: 선 자리에서 제 고리까지. 제 고리가 감기면 환해진다. 다 잠기면 스러진다
      if (!anc || reach <= 0 || la <= 0) return; q.save(); q.lineCap = 'round';
      for (var i = 0; i < anc.length; i++) {
        var a = anc[i], r = R[i], ex = r.bx, ey = r.by + r.br, lit = lock || r.p >= 1, act = !lit && r.p > 0, tx = a.x + (ex - a.x) * reach, ty = a.y + (ey - a.y) * reach, mx = (a.x + tx) / 2 + (a.x - cx) * 0.18 * (1 - 0.85 * pull), my = (a.y + ty) / 2 + 12 * (1 - pull);      // 당기는 순간 줄이 곧게 펴진다
        q.globalAlpha = la * Math.min(1, (lit ? 0.8 : act ? 0.95 : 0.4) + 0.4 * pull); q.strokeStyle = a.c; q.lineWidth = (lit ? 1.5 : act ? 2.2 : 0.9) + 1.1 * pull;
        q.beginPath(); q.moveTo(a.x, a.y); q.quadraticCurveTo(mx, my, tx, ty); q.stroke();
        if (lit || act) { q.globalAlpha = la * 0.8; q.strokeStyle = '#ffffff'; q.lineWidth = 0.6; q.stroke(); }
      }
      q.restore();
    }
  });
}
function sm01(x) { x = cl(x); return x * x * (3 - 2 * x); }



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
function rearPut(R, r) { r.on = true; if (!R) return; var g = R.L[r.p].g, px = r.x * 16, py = (r.y - R.y0) * 16; g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(px + 4, py + 13, 8, 2); try { g.drawImage(DS.spriteCanvas(r.spr, null, { hd: 1 }), px + 1.5, py + 1, 13, 13); } catch (x) {} }      // 물러난 사람이 뒷줄에 선다
function rearTake(R, r) { r.on = false; if (R) R.L[r.p].g.clearRect(r.x * 16, (r.y - R.y0) * 16, 16, 16); }
function drawRear(g, R, t, still, cheer, cam, vh, B) {
  if (!R || R.y0 * 16 > cam.y + vh + 8 || (R.y0 + R.h) * 16 < cam.y - 8) return;
  var sm = g.imageSmoothingEnabled, p, oy, C = B && B.crowd, ce = 0, slide = 0;
  if (C) { var c0 = t - C.t0; if (still) ce = 1; else if (c0 > 0 && c0 < C.dur) ce = Math.min(1, c0 / 0.25, (C.dur - c0) / 0.5); }      // 호응: 번갈아 뛰어오른다
  if (B && B.rearIn && !still) { var q0 = (t - B.rearIn.t0) / B.rearIn.dur; if (q0 < 1) slide = Math.pow(1 - cl(q0), 2) * 11 * 16; else B.rearOld = null; }      // 뒤에서 달려 들어온다
  g.imageSmoothingEnabled = true; if (slide > 0 && B.rearOld) for (p = 0; p < 2; p++) g.drawImage(B.rearOld.L[p].cv, 0, B.rearOld.y0 * 16, P.mw * 16, B.rearOld.h * 16);
  for (p = 0; p < 2; p++) {
    oy = 0; if (slide > 0 && !still) oy = -Math.abs(Math.sin(t * 13 + p * 1.6)) * 2.4;
    if (!still) { var ct = cheer != null ? t - cheer - p * 0.22 : -1; if (ct > 0 && ct < 0.9) oy = -Math.abs(Math.sin(ct * Math.PI / 0.45)) * 3; else if (Math.sin(t * 1.3 + p * 3.1) > 0.9) oy = -0.5; }
    if (ce > 0) oy = still ? (p ? 0 : -3) : -Math.abs(Math.sin(t * 7.2 + p * 1.57)) * C.amp * ce;
    g.drawImage(R.L[p].cv, 0, R.y0 * 16 + oy + slide, P.mw * 16, R.h * 16);
  }
  g.imageSmoothingEnabled = sm;
  if (B) drawFlags(g, B, t, still, ce, slide);
}

function drawWalk(g, B, t) {
  for (var i = B.walk.length - 1; i >= 0; i--) {
    var w = B.walk[i], q = cl((t - w.t0) / w.dur), x = w.x + (w.r.x - w.x) * q, y = w.y + (w.r.y - w.y) * q, c;
    if (q >= 1) { w.r.spr = w.spr; rearPut(B.rearL, w.r); B.walk.splice(i, 1); continue; }
    try { c = DS.spriteCanvas(w.spr, null, { hd: 1, step: 1 + (Math.floor(t * 7 + i) % 2) }); g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(x * 16 + 4, y * 16 + 13, 8, 2); g.imageSmoothingEnabled = true; g.save(); g.translate(x * 16 + 8, y * 16 + 14); g.transform(1, 0, 0.1, 0.93, 0, 0); g.drawImage(c, -7.5, -14, 15, 15); g.restore(); } catch (x0) {}
  }
}

function drawBanners(g, B, t, still) {
  for (var i = 0; i < 10; i++) { var a = B.anc[LINE[i]]; if (!a || B.flDown[i]) continue; var fell = B.flFell ? 1 - B.fl[i] : 0, fx = a.post.x * 16 + 8 + (i < 5 ? -7 : 7), fy = P.lineY * 16 + 14, d = i < 5 ? -1 : 1; if (fell > 0.02) { g.save(); g.translate(fx, fy); g.rotate(d * 1.16 * fell * fell); g.translate(-fx, -fy); } DS.prolArt.flag(g, fx, fy, fell > 0.02 ? 31 - 9 * fell : 31, LINE[i], still || fell > 0.9 ? 0 : t, B.flFell ? 1 : B.fl[i], d); if (fell > 0.02) g.restore(); }
}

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


var EYES = []; (function () { for (var i = 0; i < 150; i++) { var a = Math.sin(i * 91.7 + 3) * 43758.5, b = Math.sin(i * 47.3 + 9) * 24634.6, c = Math.sin(i * 13.9 + 5) * 11213.7; a -= Math.floor(a); b -= Math.floor(b); c -= Math.floor(c); EYES.push([(a - 0.5) * 4.5, 1.1 + b * 2.9, 0.34 + 0.5 * c * (0.5 + b * 0.6)]); } })();
function drawEyes(g, a, t, still) {      // a = 0..1: 눈이 하나둘 켜진다
  var n = Math.ceil(EYES.length * Math.pow(cl(a), 1.5)), i, e, x, y, r, k, col;
  g.fillStyle = 'rgba(150,120,255,.16)'; g.beginPath(); for (i = 0; i < n; i++) { e = EYES[i]; x = (P.gx + 0.5 + e[0]) * 16; y = (P.top + e[1]) * 16; r = e[2] * 1.7; g.moveTo(x + r * 3.4, y); g.ellipse(x, y, r * 3.4, r * 2, 0, 0, 6.2832); } g.fill();
  for (col = 0; col < 2; col++) {
    g.fillStyle = col ? '#ffffff' : 'rgba(214,204,255,.86)'; g.beginPath();
    for (i = col; i < n; i += 2) { e = EYES[i]; k = still ? 1 : Math.sin(t * 1.7 + i * 2.3) > 0.95 ? 0.12 : 1; x = (P.gx + 0.5 + e[0]) * 16; y = (P.top + e[1]) * 16; r = e[2] * 1.7; g.moveTo(x - r * 0.4, y); g.ellipse(x - r * 1.4, y, r, r * 0.62 * k, 0.35, 0, 6.2832); g.moveTo(x + r * 2.4, y); g.ellipse(x + r * 1.4, y, r, r * 0.62 * k, -0.35, 0, 6.2832); }
    g.fill();
  }
}
function drawMist(g, a) {
  var cx = (P.gx + 0.5) * 16, cy = (P.top + 5) * 16, r = (5 + 8 * a) * 16, gr = g.createRadialGradient(cx, cy, 8, cx, cy, r);
  gr.addColorStop(0, 'rgba(30,8,44,' + (0.72 * a).toFixed(3) + ')'); gr.addColorStop(0.6, 'rgba(46,14,64,' + (0.4 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(46,14,64,0)');
  g.fillStyle = gr; g.fillRect(cx - r, (P.top + 2) * 16, r * 2, r + 3 * 16);
}

function drawAura(g, x, y, k, t, still) {      // x, y = 왕의 발밑 가운데 (지도 화소) · k = 세기 (1 = 서 있을 때, 그 위는 터질 때)
  var i, gr, r, px, py, a = Math.min(1, k), T = still ? 0 : t; g.save();

  for (i = 0; i < 3; i++) { r = (62 - i * 8) * k; px = x + (i - 1) * 20 * k + Math.sin(T * 0.5 + i * 2) * 2; py = y - (34 + (i === 1 ? 26 : 0)) * k; gr = g.createRadialGradient(px, py, r * 0.2, px, py, r); gr.addColorStop(0, 'rgba(7,5,13,' + (0.6 * a).toFixed(3) + ')'); gr.addColorStop(0.6, 'rgba(9,6,16,' + (0.32 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(10,7,18,0)'); g.fillStyle = gr; g.fillRect(px - r, py - r, r * 2, r * 2); }
  if (DS.prolArt && DS.prolArt.creep) DS.prolArt.creep(g, x, y, 30 * k, t, a, still, 0.4);
  gr = g.createRadialGradient(x, y - 50, 8, x, y - 50, 56 * k); gr.addColorStop(0, 'rgba(206,196,232,' + (0.38 * a).toFixed(3) + ')'); gr.addColorStop(0.55, 'rgba(150,138,186,' + (0.22 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(120,110,160,0)'); g.fillStyle = gr; g.fillRect(x - 56 * k, y - 50 - 56 * k, 112 * k, 112 * k);      // 까만 덩어리를 떼어 내는 뒤의 빛
  g.restore();
}
function drawAuraLight(g, x, y, k, t, still) {      // 느리게 떠오르는 재
  var i, q, a, sx; g.save(); for (i = 0; i < 16; i++) { q = still ? (i * 0.37) % 1 : (t * (0.09 + (i % 5) * 0.022) + i * 0.37) % 1; sx = Math.sin(i * 2.4) * 40; a = Math.sin(q * 3.1416) * 0.5 * Math.min(1, k); g.globalAlpha = a; g.fillStyle = i % 3 ? '#0a0711' : '#b8b0cc'; g.beginPath(); g.arc(x + sx * k + Math.sin(q * 5 + i) * 4, y - q * 104, i % 3 ? 1.3 : 0.7, 0, 6.2832); g.fill(); } g.restore();
}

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

  var L = [['#22101f', 1.2, 0, 1], ['#a3263a', 1, 0, 0.72], ['#f0703c', 0.74, 1, 0.55], ['#ffd36a', 0.46, 2, 0.4], ['#fffbe8', 0.24, 2, 0.24]], j;
  for (j = 0; j < L.length; j++) {
    var fd = L[j][3], al = q < fd * 0.6 ? 1 : cl(1 - (q - fd * 0.6) / (fd * 0.4)); if (al <= 0) continue; g.globalAlpha = al * (j ? 1 : 0.85); g.fillStyle = L[j][0]; g.beginPath();
    for (i = 0; i < 10 - j; i++) { a = i * 2.399 + b.s * 5; h = (i / 9) * 40 * e * k; r = (12 - i * 0.75) * k * (0.45 + 0.85 * Math.min(1, q * 3)) * L[j][1]; px = x + Math.cos(a) * 10 * e * k * (1 - L[j][2] * 0.2); py = y - 5 - h - Math.sin(a) * 3; g.moveTo(px + r, py); g.arc(px, py, r, 0, 6.2832); }
    g.fill();
  }
  g.globalAlpha = 1 - q; g.strokeStyle = '#ffc890'; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 8; i++) { a = -0.3 - i * 0.36; r = 14 + 40 * e * k; g.moveTo(x + Math.cos(a) * r * 0.7, y - 6 + Math.sin(a) * r * 0.7); g.lineTo(x + Math.cos(a) * r, y - 6 + Math.sin(a) * r); } g.stroke();      // 튀는 파편
  g.restore();
}

function drawBubble(g, b, px, py, W, H, fam, now, still) {
  var loud = b.loud, q = now - b.t0, dark = b.dark, s = still ? 1 : q < 0.22 ? 1.18 * Math.sin(Math.min(1, q / 0.18) * 1.5708) : 1 + 0.18 * Math.max(0, 1 - (q - 0.22) / 0.12), a = still ? 1 : cl((b.dur - q) / 0.3), fs = dark ? Math.min(b.big ? 40 : 32, W * (b.big ? 0.098 : 0.08), H * 0.09) : Math.min(16, Math.max(12.5, W * 0.037)) * (loud ? 1.7 : 1), i;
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
    } else if (d.k === 'horse') {      // 쓰러진 말: 옆으로 누웠다. 빈 안장
      g.save(); g.translate(cx, cy - 1); g.lineCap = 'round'; g.lineJoin = 'round'; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 4, 17, 4.5, 0, 0, 6.2832); g.fill();
      [['#120e1c', 1.5], ['#241f2c', 0]].forEach(function (q) { var w = q[1]; g.strokeStyle = g.fillStyle = q[0]; g.lineWidth = 2.6 + w; g.beginPath(); g.moveTo(-8, 2); g.lineTo(-13, 7); g.lineTo(-19, 6.4); g.moveTo(-5, 3); g.lineTo(-8, 8.6); g.lineTo(-13, 9.6); g.moveTo(6, 3); g.lineTo(10, 8.2); g.lineTo(16, 7.6); g.moveTo(8, 2); g.lineTo(14, 5.4); g.lineTo(19, 3.4); g.stroke(); g.beginPath(); g.ellipse(0, 0, 11 + w / 2, 5 + w / 2, 0.06, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(13.5, -3, 6 + w / 2, 2.9 + w / 2, -0.35, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(20, -4, 4.4 + w / 2, 2.3 + w / 2, 0.25, 0, 6.2832); g.fill(); });
      g.strokeStyle = '#8fd8e6'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(9, -5); g.quadraticCurveTo(13, -8, 18, -6.4); g.moveTo(-11, 0); g.quadraticCurveTo(-17, -3, -19, 1); g.stroke(); g.fillStyle = '#120e1c'; g.beginPath(); g.ellipse(-0.5, -3.6, 5.6, 2.9, 0.1, 0, 6.2832); g.fill(); g.fillStyle = '#c8383c'; g.beginPath(); g.ellipse(-0.5, -3.9, 4.7, 2.1, 0.1, 0, 6.2832); g.fill(); g.fillStyle = '#e8bb45'; g.fillRect(-1.2, -5.6, 1.4, 3.2); g.restore();
    } else if (d.k === 'banner') {      // 쓰러진 깃발: 깃대와 천 (글자 없음)
      g.save(); g.translate(cx, cy); g.scale(d.f || 1, 1); g.rotate(0.16);
      g.strokeStyle = '#120e1c'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.stroke(); g.strokeStyle = '#8a6a44'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = '#120e1c'; g.beginPath(); g.moveTo(1, -0.5); g.lineTo(13.5, -0.5); g.lineTo(12.5, 7.5); g.lineTo(8, 6); g.lineTo(3.5, 8); g.closePath(); g.fill();
      g.fillStyle = d.c || '#f6cf57'; g.beginPath(); g.moveTo(2, 0.5); g.lineTo(12.5, 0.5); g.lineTo(11.6, 6.2); g.lineTo(8, 5); g.lineTo(4.2, 6.6); g.closePath(); g.fill();
      g.restore();
    }
  }
}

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
function woundSpec(cls, vary) {      // vary: 'up' 고개를 든 킹태곤 · 'old' 머리가 센 뒤 (날마다 온 사람들)
  if (!WPOST[cls] || !AT || !HT) return null;
  var orig = WREG[cls] || DS.lookName(cls, 10), hs = orig.indexOf('#'), sp = DS.artSpecOf(hs > 0 ? orig.slice(0, hs) : orig, null, hs > 0 ? orig.slice(hs + 1) : '');
  if (!sp || !sp.S) return null;
  var S = {}, k, lurch = WLIMP[cls] || 0.04;
  for (k in sp.S) S[k] = sp.S[k];
  S.ride = 0; S.bust = 0; S.bend = vary === 'up' ? -0.05 : (WBEND[cls] || 0.06) + (vary === 'old' ? 0.1 : 0); if (vary === 'old') S.age = 'elder';      // 탈것에서 내렸다 (썽기원 · 김썬규)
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
DS.prologueFigName = function (cls, old) { return wArt() && WPOST[cls] ? 'pw' + (old ? 'old' : '') + cls : DS.lookName(cls, 10); };      // 날마다 온 열 사람 (prolart.js days)
DS.prologueWoundName = function (cls) { return wArt() && WPOST[cls] ? wName(cls, WREG[cls] || DS.lookName(cls, 10)) : null; };      // 다친 모습의 그림 이름 (한 장으로 보기 tools/prolsheet.js · 시험)
if (DS.artSpec2) { var artSpec0 = DS.artSpec2; DS.artSpec2 = function (name) { var m = /^pw(old|up)?(inf|cav|fly|mar|pike|arc|cle|mon|mag|sha)$/.exec(name), w = m ? woundSpec(m[2], m[1]) : null; return w || artSpec0.apply(this, arguments); }; }

var WDROP = [[-0.34, 0.62, 2.1], [0.3, 0.74, 1.5], [-0.1, 0.92, 1.1], [0.52, 0.5, 0.9]];
function drawDrops(g, list) {      // 한 빛깔에 한 번씩만 칠한다 (방울마다 따로 칠하지 않는다)
  var i, d; if (!list.length) return;
  g.fillStyle = 'rgba(128,18,32,.85)'; g.beginPath(); for (i = 0; i < list.length; i++) { d = list[i]; g.moveTo(d.x + d.r, d.y); g.ellipse(d.x, d.y, d.r, d.r * 0.5, 0, 0, 6.2832); } g.fill();
  g.fillStyle = 'rgba(178,34,48,.85)'; g.beginPath(); for (i = 0; i < list.length; i++) { d = list[i]; if (d.r > 1.2) { g.moveTo(d.x - d.r * 0.2 + d.r * 0.45, d.y - d.r * 0.08); g.ellipse(d.x - d.r * 0.2, d.y - d.r * 0.08, d.r * 0.45, d.r * 0.2, 0, 0, 6.2832); } } g.fill();
}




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
  var g = cv.getContext('2d'), i, x, base = 368, gr;

  gr = g.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, '#0b0a1c'); gr.addColorStop(0.6, '#1c1838'); gr.addColorStop(1, '#3a2a4c'); g.fillStyle = gr; g.fillRect(0, 0, W, 260);
  for (i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.25 + (i % 5) * 0.1) + ')'; g.fillRect((i * 211) % W, (i * 89) % 170, 1.6, 1.6); }
  g.save(); g.translate(W / 2, 154); g.scale(0.56, 0.56);
  gr = g.createRadialGradient(0, -140, 10, 0, -140, 190); gr.addColorStop(0, 'rgba(255,236,170,.5)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.fillRect(-190, -330, 380, 380); DS.prolArt.bound(g, 0, 0, 270, 0, true, { body: function (q) { DS.scene6kit.hanbit(q, 0, 0, 270, { c: LIGHT, nodish: 1, plain: 1, beacon: '#ffd890' }); } });
  g.restore();
  g.fillStyle = '#17132a'; g.fillRect(0, 196, W, 70); for (x = 0; x < W; x += 34) g.fillRect(x, 186, 20, 12);      // 성벽
  g.fillStyle = '#0e0b1c'; g.fillRect(W / 2 - 92, 150, 184, 116); g.fillStyle = '#2a2244'; g.fillRect(W / 2 - 74, 166, 148, 100); g.fillStyle = '#17132a'; g.fillRect(W / 2 - 1.5, 166, 3, 100); g.fillStyle = '#8a6f3a'; g.fillRect(W / 2 - 40, 212, 80, 7);      // 잠긴 문과 빗장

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

  AFTER.forEach(function (a) {
    var f = afterFig(a.c), sz = 150;
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(a.x, base + 4, a.lie ? 92 : 44, 9, 0, 0, 6.2832); g.fill();
    if (a.lie) {      // 썽기원: 들것에 누웠다. 덧댄 다리가 이불 밖으로 나와 있다
      g.strokeStyle = '#0e0b1c'; g.lineWidth = 9; g.beginPath(); g.moveTo(a.x - 108, base - 6); g.lineTo(a.x + 112, base - 6); g.stroke(); g.strokeStyle = '#7a5e3e'; g.lineWidth = 5; g.stroke();
      g.fillStyle = '#0e0b1c'; g.fillRect(a.x - 92, base - 30, 186, 24); g.fillStyle = '#cfc6b0'; g.fillRect(a.x - 89, base - 27, 180, 18);
      g.save(); g.translate(a.x - 62, base - 34); g.rotate(-1.25); g.drawImage(f, -sz / 2, -sz * 0.36, sz, sz); g.restore();
      g.fillStyle = '#0e0b1c'; g.beginPath(); g.roundRect(a.x - 34, base - 62, 104, 40, 14); g.fill(); g.fillStyle = '#4a4470'; g.beginPath(); g.roundRect(a.x - 31, base - 59, 98, 34, 12); g.fill();      // 이불
      g.fillStyle = '#5d578a'; g.fillRect(a.x - 26, base - 52, 86, 4);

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

  g.save(); g.translate(506, base - 2); g.rotate(-0.35); g.fillStyle = '#0e0b1c'; g.beginPath(); g.ellipse(0, 0, 25, 13, 0, 0, 6.2832); g.fill(); g.fillStyle = '#5b7fb8'; g.beginPath(); g.ellipse(0, 0, 21.5, 10.5, 0, 0, 6.2832); g.fill(); g.fillStyle = '#e8c15a'; g.beginPath(); g.ellipse(0, 0, 6, 3.2, 0, 0, 6.2832); g.fill(); g.restore();
  return cv;
}
DS.prologueAfterArt = afterArt;


function spec(cls, L, id) {
  var ch = { id: id, cls: cls, L: L }; DS.stdGear(ch, DS.tierOfL(L));
  var u = DS.cmdSpec(ch, false); delete u.ch; return u;
}

function Battle(short, heroTag, wait) {
  var R = rows(), sim = new DS.Sim({ map: R, seed: 300, inv: {}, mode: 'scn', objective: null }), self = this;
  this.rows = R; this.sim = sim; this.short = !!short; this.anc = {}; this.sol = []; this.spawned = 0; this.kills = 0; this.fell = 0; this.ults = 0; this.gate = 0; this.kimIn = false; this.bigs = 0; this.qT = 0; this.keepT = 0; this.bend = 0; this.holding = true; this.rear = []; this.rearL = null; this.more = 0; this.solN = 0; this.moreQ = []; this.king = null;
  this.crowd = null; this.rearIn = null; this.walk = []; this.fl = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; this.flTo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; this.flDown = {}; this.tired = 0; this.tiredTo = 0; this.kneel = 0; this.kneelTo = 0; this.guardOn = false; this.frozen = false; this.look = ''; this.swaps = []; this.flags = []; this.flagUp = 0.3; this.horde = []; this.poured = false;
  this.back = 0; this.burstN = 0; this.gap = null; this.wound = {}; this.scorch = []; this.decals = []; this.beams = []; this.solLive = 0;
  this.want = (short ? P.foesShort : P.foes).hold; this.open = true;
  LINE.forEach(function (cls, i) {
    var x = P.gx - 9 + i * 2, u = spec(cls, P.L.anc, 9000 + i), rr = short ? P.rowsShort : P.rows;
    rr.forEach(function (ry) { for (var rx = 0; rx < 2; rx++) self.rear.push({ cls: cls, x: x + rx, y: ry, on: true, spr: DS.lookName(cls, DS.tierOfL(P.L.sol)) }); });
    u.id = 'anc_' + cls; u.x = x; u.y = P.lineY; u.name = nameOf(cls); u.pro = 'anc';
    u.mhp = u.hp = Math.round(u.mhp * P.ancHp); u.mp = u.mmp = 9999;
    u.ult = ULT[cls]; u.ultP = u.ultR = 1; u.uc = 20 + (i * 37) % 60;
    u.flag = false;      // 깃발은 손에 들지 않고 줄에 꽂는다 (drawBanners)
    u.st = 'side';      // 병사는 제 가주 곁에서 싸운다 (엔진의 「곁에」 태세)
    var a = sim.add(u); if (!a) return; self.anc[cls] = a; a.holdT = 1e9; a.post = { x: x, y: P.lineY, i: i };      // 줄을 지킨다: 닿는 적만 치고 자리를 뜨지 않는다 (엔진의 「옮긴 자리 지키기」). 마지막에 풀어 준다
    for (var j = 0; j < (short ? P.solShort : P.sol); j++) self.soldier(a, x + (j % 2), P.lineY + 2 + Math.floor(j / 2));
  });

  var k = spec('mon', P.L.anc, 9099);
  this.kimPost = { x: P.gx - 5, y: P.lineY + 5 };      // 앞줄과 뒷줄 사이. 왕의 빛이 비켜 가는 자리다
  k.id = 'kim'; k.x = wait ? P.gx : this.kimPost.x; k.y = wait ? P.lineY - 3 : this.kimPost.y; k.name = heroTag || NONAME; k.pro = 'kim'; k.look = null; k.sprite = LORD; k.pal = null; k.flag = true; k.flagCol = '#f6cf57'; k.hero = true;      // 왼쪽 뒤에서 지켜본다 (빛줄기가 지나는 가운데 줄 밖)
  k.mhp = k.hp = k.mhp * 20; k.mp = k.mmp = 9999; k.skills = [];
  this.kim = sim.add(k); if (this.kim) this.kim.holdT = 1e9;
  sim.leader = this.anc.inf ? this.anc.inf.id : null; sim.heroId = this.kim ? this.kim.id : null; sim.combat = true;
  var kill0 = sim.kill;      // 열 선대와 맹주는 이 싸움에서 쓰러지지 않는다: 틱 사이에 한꺼번에 맞아도 엔진이 쓰러뜨리지 못하게 막는다 (5.58.0)
  sim.kill = function (v) { if (v && (v.pro === 'anc' || v.pro === 'kim')) { v.hp = Math.max(1, Math.round(v.mhp * 0.14)); return; } return kill0.apply(this, arguments); };
  if (wait) this.open = false; else this.begin();
  LINE.forEach(function (cls, i) { [34 + (i % 2), short ? 37 : 39 + (i % 2)].forEach(function (fy, j) { var r = self.rear.filter(function (q) { return q.cls === cls && q.y === fy; })[(i + j) % 2]; if (r) self.flags.push({ r: r, c: DS.FLAG[cls] || '#f6cf57' }); }); });
  this.rear0 = this.rear.map(function (r) { var o = {}, z; for (z in r) o[z] = r[z]; return o; }); this.flags0 = this.flags.map(function (f) { return { x: f.r.x, y: f.r.y, c: f.c }; });      // 처음 선 자리 (refill)
  if (P.rear && typeof document !== 'undefined') { try { this.rearL = rearBuild(this.rear); } catch (x) { this.rearL = null; } }
}
var BP = Battle.prototype;

BP.begin = function () {
  this.open = true;
  if (this.poured) { this.horde.forEach(function (h) { h.u.busy = 0.1 + (h.i % 7) * 0.12; }); this.horde = []; return; }      // 이미 앞마당을 메웠다: 한꺼번에 달려든다
  for (var i = 0; i < Math.round(this.want * 0.7); i++) this.spawn(i % 3 === 0 ? P.top + 7 + (i % 4) : null);
};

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

BP.refill = function (t, run) {
  var k = this.kimPost, old = this.rearL, keep = {}; this.walk = [];
  this.rear.forEach(function (r) { if (r.on) keep[r.x + ',' + r.y] = r; });
  this.rear = this.rear0.map(function (q) { var o = {}, z; for (z in q) o[z] = q[z]; o.on = true; return keep[o.x + ',' + o.y] || o; }).filter(function (r) { return Math.hypot(r.x - k.x, (r.y - k.y) * 1.2) >= 2.6; });
  try { this.rearL = P.rear ? rearBuild(this.rear) : null; } catch (x) { this.rearL = null; }
  var at = this.rear; this.flags = this.flags0.map(function (f) { var r = at.filter(function (q) { return q.x === f.x && q.y === f.y; })[0]; return r ? { r: r, c: f.c } : null; }).filter(Boolean); this.flagUp = 1;
  if (run > 0) { this.rearIn = { t0: t, dur: run }; this.rearOld = old; } else { this.rearIn = null; this.rearOld = null; }
  return this.rear.length;
};

BP.sweepTo = function (x) {
  var sim = this.sim, self = this, out = [];
  this.rear.forEach(function (r) { if (r.on && r.x <= x) { out.push({ x: r.x, y: r.y, spr: r.spr }); rearTake(self.rearL, r); } });
  this.sol.forEach(function (u) { if (!u.dead && u.x <= x) sim.kill(u, null); });
  this.moreQ = [];
  return out;
};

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
    if (DS.ART === 'new' && DS.mon6 && P.shade.length) { var sd = P.shade[this.spawned % P.shade.length]; if (DS.mon6.MON6[sd]) { u.sprite = sd; u.pal = null; } }      // 새 그림의 그늘 병사 (mon6.js)
    u.pro = 'foe';
  }
  u.exp = 0; u.gold = 0;
  var e = sim.add(u); if (!e) return null;
  e.aggro = true; e.busy = 0.2 + sim.rand() * 0.4; e.gauge = 50; this.spawned++;
  if (mist) sim.emit({ t: 'blink', id: e.id, x: e.x, y: e.y });
  return e;
};

BP.step = function (dt) {
  var sim = this.sim, k, a, i, n = 0, s;
  sim.update(dt); sim.combat = true;      // 싸움이 끝난 것으로 치지 않는다 (엔진의 쉼 · 화면의 평시 이름표가 끼어들지 않게)
  for (k in this.anc) { a = this.anc[k]; if (a.dead) continue; if (this.wound[k]) { if (a.hp < a.mhp * 0.14 || a.hp > a.mhp * 0.36) a.hp = Math.round(a.mhp * 0.28); } else if (a.hp < a.mhp * 0.45) a.hp = Math.round(a.mhp * 0.8); }      // 선대는 쓰러지지 않는다 (틱마다 살핀다). 다친 선대의 체력 막대는 낮게 머문다
  for (i = 0; i < this.sol.length; i++) if (!this.sol[i].dead) n++;
  this.solLive = n;
  if (this.guardOn) for (i = 0; i < this.sol.length; i++) { s = this.sol[i]; if (!s.dead) s.hp = Math.max(s.hp, Math.round(s.mhp * 0.7)); }      // 손을 기다리는 동안에는 줄이 줄지 않는다 (언제까지나 버틴다)
  if (n <= P.keep) for (i = 0; i < this.sol.length; i++) { s = this.sol[i]; if (!s.dead && s.hp < s.mhp * 0.5) s.hp = Math.round(s.mhp * 0.8); }      // 마지막 몇은 끝까지 선다
  this.qT -= dt; this.keepT -= dt;
  if (this.open && this.qT <= 0) {
    var lv = this.live('enemy');
    if (this.burstN > 0 && lv < P.maxFoes) { this.qT = 0.1; for (i = 0; i < 3 && this.burstN > 0; i++) { this.spawn(); this.burstN--; } }      // 물결: 한꺼번에 무더기로
    else if (lv < this.want * (this.want0 || 1)) { this.qT = 0.22; this.spawn(); this.spawn(); }
  }
  if (this.keepT <= 0) {
    this.keepT = 0.4;
    for (k in this.anc) {
      a = this.anc[k]; if (a.dead) continue;
      a.mp = a.mmp;

      var px = a.post.x, py = a.post.y + this.back + (this.bend && a.post.i >= 3 && a.post.i <= 6 ? 2 : 0);
      if (a.away) { if (sim.t < a.away.until) { px = a.away.x; py = a.away.y; } else a.away = null; }
      if (this.holding && !a.casting && !a.order) { if (Math.abs(a.x - px) + Math.abs(a.y - py) > 2) sim.setOrder(a.id, { t: 'move', x: px, y: py }); else a.holdT = 1e9; }
    }

    if (this.moreQ.length && sim.t >= this.moreQ[0].t) { var q = this.moreQ.shift(), own = sim.byId[q.o]; var rs = own && !own.dead ? this.rear.filter(function (r) { return r.on && r.cls === own.cls; })[0] : null; if (own && !own.dead && (rs || !this.beams.length) && this.soldier(own, rs ? rs.x : own.x, rs ? rs.y : Math.min(P.mh - 2, own.y + 8))) { this.more++; if (rs) rearTake(this.rearL, rs); } }
    if (this.kim && !this.kim.dead) this.kim.hp = this.kim.mhp;
  }

  var gap = this.gap;
  if (gap && sim.t < gap.until) {
    for (i = 0; i < this.sol.length; i++) {
      s = this.sol[i]; if (s.dead || s.x <= gap.x0 || s.x >= gap.x1) continue;
      var left = s.x < (gap.x0 + gap.x1) / 2, side = left ? -1 : 1, edge = left ? gap.x0 : gap.x1;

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

BP.swap = function (n, t) {
  var self = this, sim = this.sim, out = { back: 0, come: 0, run: [] }, sprOf = function (c) { return DS.lookName(c, DS.tierOfL(P.L.sol)); }, free;
  this.moreQ = [];
  LINE.forEach(function (cls) {      // 나올 사람: 앞에 선 사람부터
    var a = self.anc[cls], L = self.rear.filter(function (r) { return r.on && r.cls === cls; }).sort(function (p, q) { return p.y - q.y; }).slice(0, n);
    if (!a || a.dead) return; L.forEach(function (r, j) { rearTake(self.rearL, r); out.run.push([r, a, a.post.x + (j % 2), P.lineY - 2 + Math.floor(j / 2) + self.back]); });
  });
  free = this.rear.filter(function (r) { return !r.on; }).sort(function (p, q) { return q.y - p.y; });
  this.sol.forEach(function (u) { if (u.dead) return; var k = -1, bd = 1e9; free.forEach(function (r, i) { var d = Math.abs(r.x - u.x) + (r.cls === u.cls ? 0 : 6) + (41 - r.y) * 0.5; if (d < bd) { bd = d; k = i; } }); self.fade(u, 0.05); out.back++; if (k >= 0) { var r = free.splice(k, 1)[0]; r.cls = u.cls; self.walk.push({ spr: sprOf(u.cls), x: u.x, y: u.y, r: r, t0: t + (u.x % 5) * 0.05, dur: 0.9 + Math.abs(r.y - u.y) * 0.1 }); } });
  this.sol = []; out.run = out.run.map(function (q) { var m = self.soldier(q[1], q[0].x, q[0].y); if (!m) return null; m.busy = 1.2; out.come++; return [m, q[2], q[3]]; }).filter(Boolean);
  this.swaps.push(out.come); return out;
};
BP.runUp = function (list) { var sim = this.sim; list.forEach(function (q) { var u = q[0], p; if (u.dead) return; p = sim.freeNear(q[1], q[2], u.mt || 'foot', 5); if (p) { sim.moveTo(u, p.x, p.y); sim.emit({ t: 'move', id: u.id, x: p.x, y: p.y, dur: 0.34 + 0.04 * (u.x % 4) }); } }); };

BP.shovel = function (k) {
  var sim = this.sim, self = this, out = [], n = 0;
  sim.units.slice().forEach(function (u) { if (u.dead || u.side !== 'enemy' || u === self.king || u.y < P.lineY - 10) return; var far = 3 + (n % 3); if (u.pro === 'foe' && n++ % 3 < k) { out.push({ x: u.x, y: u.y, spr: u.sprite, pal: u.pal }); self.fade(u, 0.05); self.kills++; return; } var p = sim.freeNear(u.x, Math.max(P.top + 7, u.y - far), u.mt || 'foot', 5); if (p) { u.order = null; u.busy = Math.max(u.busy || 0, 0.7); sim.moveTo(u, p.x, p.y); sim.emit({ t: 'knock', id: u.id, x: p.x, y: p.y }); } });
  return out;
};

BP.closeRanks = function () {
  var on = this.rear.filter(function (r) { return r.on; }), k = this.kimPost, cells = [], y, x, rows = P.rows;
  this.walk.forEach(function (w) { if (on.indexOf(w.r) < 0) on.push(w.r); }); this.walk = [];
  for (y = 0; y < rows.length; y++) for (x = 0; x < 20; x++) { var cx = P.gx - 9 + ((x % 2) ? 1 : -1) * Math.ceil(x / 2) + 9; if (Math.hypot(cx - k.x, (rows[y] - k.y) * 1.2) < 2.6) continue; cells.push([cx, rows[y]]); }
  on.sort(function (a, b) { return a.y - b.y; }).forEach(function (r, i) { var c = cells[i] || [r.x, r.y]; r.x = c[0]; r.y = c[1]; r.on = true; });
  this.rear = on; try { this.rearL = P.rear ? rearBuild(on) : null; } catch (e) { this.rearL = null; } this.flags = this.flags.filter(function (f) { return on.indexOf(f.r) >= 0; }); return on.length;
};

BP.part = function () {
  var sim = this.sim, L = [], R = [], s, c, y, SL = [], SR = [];
  for (c = 4; c <= 9; c++) for (y = P.top + 9; y <= P.lineY - 4; y++) { SL.push([P.gx - c, y]); SR.push([P.gx + c, y]); }
  sim.units.forEach(function (u) { if (u.dead || u.side !== 'enemy') return; (u.x < P.gx ? L : R).push(u); }); s = this; this.horde = [];
  [[L, SL, 1], [R, SR, -1]].forEach(function (q) { q[0].sort(function (a, b) { return Math.abs(a.x - P.gx) - Math.abs(b.x - P.gx); }).forEach(function (u, i) { u.busy = 1e6; u.order = null; u.face = q[2]; if ((u.fw || 1) > 1 || !q[1][i * 2 % q[1].length]) { s.fade(u, 0.5); return; } var t = q[1][i]; if (!t) { s.fade(u, 0.5); return; } s.horde.push({ u: u, i: i, x: t[0], y: t[1] }); }); });
  sim.ev = sim.ev.filter(function (e) { return e.t === 'move' || e.t === 'die' || e.t === 'knock' || e.t === 'spawn'; });      // 이 박자에 막 시작한 기술의 예고도 남기지 않는다
  sim.tele = []; sim.zn = []; sim.sq = []; sim.hz = []; try { sim.reDanger(); } catch (e) {}      // 땅에 남은 기술도 걷는다
  sim.units.forEach(function (u) { u.buffs = {}; u.casting = null; u.veil = false; if (u.st && typeof u.st === 'object') u.st = {}; });
  this.frozen = true; this.open = false; this.moreQ = []; this.burstN = 0;
};

BP.stand = function (f) { var sim = this.sim, self = this, ids = []; LINE.forEach(function (c) { var a = self.anc[c]; if (a && !a.dead) sim.unplace(a); }); LINE.forEach(function (c, i) { var a = self.anc[c], q = f(i, c), p; if (!a || a.dead || !q) return; p = sim.freeNear(q[0], q[1], 'foot', 4); if (p) { a.x = p.x; a.y = p.y; } a.order = null; a.away = null; sim.place(a); ids.push(a.id); }); return ids; };
BP.surge = function (n, want) { this.burstN += n; if (want) this.want = want; };

BP.hurt = function (cls, dx, dy, drop) {
  var sim = this.sim, a = this.anc[cls]; if (!a || a.dead || this.wound[cls]) return null;
  var from = { x: a.x, y: a.y }, p = sim.freeNear(Math.max(1, Math.min(P.mw - 2, a.x + (dx || 0))), Math.max(P.top + 6, Math.min(P.mh - 3, a.y + (dy || 0))), a.mt || 'foot', 6);
  this.wound[cls] = true; a.hp = Math.round(a.mhp * 0.28); a.order = null;
  this.decals.push({ k: 'blood', x: from.x, y: from.y }); if (drop) this.decals.push({ k: drop, x: from.x, y: from.y, c: DS.FLAG[cls] });
  if (p && (p.x !== a.x || p.y !== a.y)) { sim.moveTo(a, p.x, p.y); sim.emit({ t: 'knock', id: a.id, x: p.x, y: p.y, big: true }); }
  a.away = { x: a.x, y: a.y, until: sim.t + 5 };
  return { cls: cls, from: from, to: { x: a.x, y: a.y } };
};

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

  var fl = LINE.filter(function (c) { var a = self.anc[c]; return a && inL(a.post.x); });
  fl.forEach(function (c) { self.flDown[LINE.indexOf(c)] = 1; });
  fl.slice(0, 2).forEach(function (c, j) { self.decals.push({ k: 'banner', x: self.anc[c].post.x + (j ? 0.6 : -0.2), y: P.lineY + 3 + j * 2, c: DS.FLAG[c], f: j ? -1 : 1 }); });
  this.moreQ = [];
  this.scorch.push({ x0: x0, w: w }); this.beams.push(out);
  if (w >= P.beamW) this.gap = { x0: x0, x1: x1, until: sim.t + 6.5 };
  return out;
};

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

BP.fade = function (u, t) { var sim = this.sim; if (!u || u.dead) return; u.dead = true; u.fled = true; u.deadT = sim.t; sim.unplace(u); sim._ver++; sim.emit({ t: 'die', id: u.id, flee: true, fade: t || 0.35 }); };

BP.clear = function (x0, y0, w, h, keep) {
  var sim = this.sim, x, y, o, p;
  for (y = y0; y < y0 + h; y++) for (x = x0; x < x0 + w; x++) {
    o = sim.at(x, y); if (!o || o === keep || o.dead) continue;
    if (o.side === 'enemy') { this.fade(o, 0.3); continue; }
    p = sim.freeNear(o.x, y0 + h + 1, o.mt || 'foot', 6);
    if (p && !(p.x >= x0 && p.x < x0 + w && p.y >= y0 && p.y < y0 + h)) { sim.moveTo(o, p.x, p.y); sim.emit({ t: 'knock', id: o.id, x: p.x, y: p.y }); }
  }
};

BP.kingOut = function () {
  var sim = this.sim, x = P.gx - 1, y = P.top + 1, u, e;
  this.clear(x, y, 2, 4, null);
  u = DS.enemySpec(null, P.L.big, { boss: 'duskking', diff: 1, x: x, y: y });
  u.name = ''; u.title = ''; delete u.phase2; delete u.enr; u.pro = 'king'; u.exp = 0; u.gold = 0; u.skills = []; u.mhp = u.hp = 1e7;
  e = sim.add(u); if (!e) return null;
  e.veil = false; e.aggro = false; e.busy = 1e6; this.king = e;      // 엔진이 서 있어 아무도 겨누지 않는다. 체력 막대는 밀려날 때부터 보인다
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

BP.kimTo = function (tx, ty, dur) {
  var sim = this.sim, k = this.kim; if (!k || k.dead) return true;
  k.order = null;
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

BP.shutAt = function (c) {
  var sim = this.sim, self = this; this.gate = c; this.open = false;
  if (c > 0.25) sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy' && u.y <= P.top + 4) self.fade(u, 0.35); });
};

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


function faceOf(k, w) {      // w = 다친 선대의 그림 이름 (다친 뒤로는 말 상자의 얼굴에도 붕대가 보인다)
  try { return k === 'kim' ? U.sprTag(LORD, '', 2) : U.sprTag(w || DS.lookName(k, 10), '', 2); } catch (x) { return ''; }
}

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
  var hero = heroOf(opt.name), SYL = short ? SYL_SHORT : SYL_FULL, AR = DS.prolArt;
  var html = '<div class="prol' + (cm ? ' calm' : '') + (short ? ' short' : '') + '" role="dialog" aria-label="서막" data-ph="card">' +
    '<canvas class="prol-cv px" aria-hidden="true"></canvas>' +
    '<canvas class="prol-film px" aria-hidden="true" hidden></canvas>' +
    '<div class="prol-pic" aria-hidden="true"></div>' +
    '<div class="prol-veil" aria-hidden="true"></div>' +
    '<div class="prol-flash" aria-hidden="true"></div>' +
    '<div class="prol-go" aria-hidden="true" hidden><b></b></div>' +
    '<div class="prol-card" aria-live="polite"><p></p></div>' +
    '<form class="prol-name" hidden autocomplete="off"><p class="prol-nh" id="prolNh"></p><label><small></small><input class="prol-nin" aria-labelledby="prolNh" maxlength="10" autocomplete="off" autocapitalize="off" spellcheck="false"></label><p class="prol-nt"></p><p class="prol-nq"></p><p class="prol-nerr" role="alert" hidden></p><button type="submit" class="prol-ngo"></button></form>' +
    '<div class="prol-cut" aria-hidden="true"></div>' +
    '<div class="prol-dock"><div class="prol-cap" hidden aria-live="polite"><span class="prol-face"></span><span class="prol-say"><b></b><i></i></span></div>' +
    '<div class="prol-do" hidden><p class="prol-hint"></p><button type="button" class="prol-act"><span></span><i></i></button></div></div>' +
    '<small class="prol-tap" hidden>' + esc(T.tap) + '</small>' +
    (replay ? '<button type="button" class="prol-skip">' + esc(T.skip) + '</button>' : '') + '</div>';      // 처음 볼 때는 건너뛰기가 없다 (주인 결정). 끝까지 한 번 본 기기에서만
  var o = active = U.overlay(html, 'modal prolog'), root = o.querySelector('.prol');
  var cv = root.querySelector('.prol-cv'), fcv = root.querySelector('.prol-film'), pic = root.querySelector('.prol-pic'), veil = root.querySelector('.prol-veil'), flashEl = root.querySelector('.prol-flash');
  var goEl = root.querySelector('.prol-go');
  var card = root.querySelector('.prol-card'), cardP = card.querySelector('p'), cap = root.querySelector('.prol-cap'), cut = root.querySelector('.prol-cut'), nameBox = root.querySelector('.prol-name');
  var doBox = root.querySelector('.prol-do'), hint = root.querySelector('.prol-hint'), act = root.querySelector('.prol-act'), tapEl = root.querySelector('.prol-tap'), skipEl = root.querySelector('.prol-skip');
  var timers = [], raf = 0, closed = false, prevBgm = '', B = null, V = null, sv = null;
  var wn = {}, wseen = {}, drops = [], stillFn = null;      // 다친 선대: 병과 → 다친 모습의 그림 이름 · 화면에 다친 모습으로 그려진 병과 · 발밑의 핏방울 · 멈춘 그림 다시 그리기 (시험)
  var S = { ph: 'card', buzz: 0, tugBack: 0, caps: [], cards: [], prompts: [], syl: [], echo: [], bubs: [], drawErr: '', t: 0, peak: 0, mode: mode, calm: cm, replay: replay, skipped: false, err: '', frames: 0, simMs: 0, drawMs: 0, simMax: 0, drawMax: 0, qual: P.lite ? 1 : 0, dog: 0, capped: false, tower: false, beatAt: performance.now(), beatBt: 0, frameAt: performance.now(), dogF: 0, run: 0, arc: [], beams: [], slow: 1, slowN: 0, wounds: [], swaps: [], hollow: 0, missed: false, looked: false, films: [], fframes: 0, filmMs: 0, t0: performance.now() };
  try { prevBgm = DS.Audio && DS.Audio.now ? DS.Audio.now() : ''; } catch (x) {}
  function bgm(n) { try { if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm(n); } catch (x) {} }
  function AA(n, a) { try { DS.Audio.sfx(n, a); } catch (x) {} }      // 값을 주는 소리 (prolart.js 의 pr…)
  function later(fn, ms) { var id = setTimeout(function () { if (closed) return; guard(fn); }, ms); timers.push(id); return id; }
  function guard(fn) { try { fn(); } catch (x) { fail(x); } }
  function fail(x) { S.err = String((x && x.message) || x); if (DS.DEBUG) { try { console.warn('prologue', x); } catch (y) {} } end(false); }      // 무슨 일이 있어도 새 판은 시작된다
  function stall(k) { return DS.prologueStall === k || DS.prologueStall === 'all'; }      // 시험: 저절로 넘어가는 것을 끈다 (지킴이가 일하는지 보려고)
  function beat() { S.beatAt = performance.now(); S.beatBt = bt; }      // 대목 하나가 넘어갔다 (지킴이가 본다)
  function stop() {
    closed = true; timers.forEach(clearTimeout); timers = [];
    if (raf) cancelAnimationFrame(raf); raf = 0; if (fraf) cancelAnimationFrame(fraf); fraf = 0; film = null; over = null;
    if (sv) { try { sv.close(); } catch (x) {} } sv = null;
    bodies = null; toss = []; blasts = []; bubs = []; deadCv = {}; burn = null; if (AR) AR.free();
    if (V) { V.map = null; V.sim = null; V = null; } B = null;      // 싸움과 화면을 놓아 준다 (skillhall.js stop 과 같다)
    document.removeEventListener('keydown', onKey, true);
  }
  function end(skipped) {
    if (closed && !o.isConnected) return;
    S.skipped = !!skipped; S.ph = 'end'; DS.prologueLast = { sec: Math.round((performance.now() - S.t0) / 100) / 10, run: S.run };
    if (!skipped && !S.err && !S.capped) out.full = true;      // 끝까지 보았다: 다음부터는 건너뛰기가 있다 (건너뛰었거나 오류 · 시간 끝으로 끝난 것은 치지 않는다)
    stop();
    try { bgm(prevBgm || 'title'); } catch (x) {}
    if (active === o) active = null;
    if (o.isConnected) o.close(); else done();
  }
  o.onclose = function () { if (!closed) stop(); if (active === o) active = null; done(); };
  function phase(p) { S.ph = p; root.dataset.ph = p; beat(); }
  function failAt(p) { if (DS.prologueFail === p) throw new Error('prologue test fail: ' + p); }


  var cardNext = null, cardAt = 0;
  function setCard(text) { cardP.innerHTML = hero.html(text); card.hidden = !text; card.classList.remove('on'); void card.offsetWidth; card.classList.add('on'); if (text) S.cards.push(hero.text(text)); cardAt = performance.now(); tapEl.hidden = false; beat(); }
  function showCard(text, ms, next) {
    setCard(text);
    var t = stall('card') ? 0 : later(function () { if (cardNext === go) go(); }, ms);
    function go() { clearTimeout(t); cardNext = null; next(); }
    cardNext = go;
  }
  function cards(list, next, ms, frame) {
    var i = 0;
    (function one() { if (i >= list.length) { cardNext = null; return next(); } if (frame) frame(i); showCard(list[i++], ms || (cm ? P.cardCalm : short ? P.cardShort : P.card), one); })();
  }
  function hideCard() { card.hidden = true; cardNext = null; tapEl.hidden = true; }

  function tapCard() { if (film && film.hold && film.T < film.hold) return false; if (cardNext && performance.now() - cardAt >= P.guard) { var f = cardNext; A('tap'); guard(f); return true; } return false; }


  var film = null, fraf = 0, fg = null, fw = 0, fh = 0, fdpr = 0, over = null, fema = 0;
  function filmFit() { var w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight, d = Math.min(P.dpr, window.devicePixelRatio || 1, [9, 9, 1.5, 1.25, 1.25][S.qual] || 9); if (w === fw && h === fh && d === fdpr) return; fw = w; fh = h; fdpr = d; fcv.width = Math.round(w * d); fcv.height = Math.round(h * d); fg = fcv.getContext('2d'); }
  function shadeBelow(g, k) { var y = fh * (fw > fh ? 0.6 : 0.72), q = g.createLinearGradient(0, y, 0, fh); q.addColorStop(0, 'rgba(6,4,14,0)'); q.addColorStop(0.5, 'rgba(6,4,14,' + 0.5 * k + ')'); q.addColorStop(1, 'rgba(6,4,14,' + 0.72 * k + ')'); g.fillStyle = q; g.fillRect(0, y, fw, fh - y); }      // 글이 읽히게 아래를 눌러 준다
  function filmDraw(T, still) { filmFit(); fg.setTransform(fdpr, 0, 0, fdpr, 0, 0); fg.globalAlpha = 1; film.sc.draw(fg, fw, fh, T, still); shadeBelow(fg, 1); }
  function play(name, TX, next) {
    var sc = AR.scene(name, TX, short), base = [], acc = 0, i, segs = sc.segs; for (i = 0; i < segs.length; i++) { base.push(acc); acc += segs[i].d; }
    sc.cues.sort(function (a, b) { return a[0] - b[0]; }); S.films.push(name); film = { name: name, sc: sc, T: 0, seg: -1, cue: 0, last: performance.now() }; fcv.hidden = false; root.classList.add('film'); veil.classList.remove('on');
    function step() {
      var n = ++film.seg; if (n >= segs.length) { film.fin = true; cardNext = null; return next(); }
      film.T = Math.max(film.T, base[n]); while (film.cue < sc.cues.length && sc.cues[film.cue][0] < film.T - 0.02) film.cue++;      // 건너뛴 때의 소리는 내지 않는다
      var s = segs[n]; film.hold = cm ? 0 : base[n] + (s.hold || 0); tapEl.textContent = s.last ? T.next : s.tap || T.tap; tapEl.classList.toggle('lamp', !!s.tap); if (s.last) card.classList.add('last'); setCard(s.text); cardNext = function () { cardNext = null; if (film) step(); };
      if (cm) { filmDraw(s.still, true); var f = cardNext, two = s.still2 ? 1 : 0; if (two) later(function () { if (cardNext === f) filmDraw(s.still2, true); }, P.cardCalm); if (!stall('card')) later(function () { if (cardNext === f) f(); }, (s.text ? P.cardCalm : 2600) * (1 + two)); }
    }
    step(); if (cm) { film.redo = function () { filmDraw(segs[film.seg].still, true); }; return; }
    film.lim = function () { return base[film.seg] + segs[film.seg].d; };
    filmDraw(film.T, false); if (!fraf) fraf = requestAnimationFrame(filmTick);
  }
  function filmTick(now) {
    if (closed || !film || film.fin) { fraf = 0; return; } fraf = requestAnimationFrame(filmTick);
    var raw = now - film.last, dt = Math.max(0, Math.min(0.08, raw / 1000)); film.last = now; if (document.hidden) return;
    guard(function () {
      failAt('film'); fema = fema ? fema * 0.92 + Math.min(120, raw) * 0.08 : raw; if (P.adapt && film.T > 1.5 && fema > 34 && S.qual < 2) { S.qual = 2; fema = 20; }      // 느린 기기: 화면 화소를 낮춘다
      film.T += dt; S.fframes++; var lim = film.lim(), t0 = performance.now();
      while (film.cue < film.sc.cues.length && film.sc.cues[film.cue][0] <= film.T) film.sc.cues[film.cue++][1]();
      if (film.T >= lim) { if (stall('card')) film.T = lim - 0.001; else { film.T = lim; var f = cardNext; if (f) f(); } } else beat();
      if (closed || !film || film.fin || S.fframes % P.every) return; filmDraw(film.T, false); S.filmMs += performance.now() - t0;
    });
  }
  function filmOff() { film = null; fcv.hidden = true; root.classList.remove('film'); card.classList.remove('last'); }

  function overOn(k, v) { over = { k: k, t0: bt, v: v }; fcv.hidden = false; overDraw(); }
  function overOff() { over = null; fcv.hidden = true; }
  function overDraw() { if (!over) return; filmFit(); fg.setTransform(fdpr, 0, 0, fdpr, 0, 0); if (over.k === 'back') AR.kingBackShot(fg, fw, fh, bt - over.t0, cm); else { over.g = over.g == null ? over.v : over.g + (over.v - over.g) * (cm ? 1 : 0.045); AR.halfFace(fg, fw, fh, over.g, bt - over.t0, cm); shadeBelow(fg, 0.8); } }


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
  function mute() { cap.hidden = true; }
  function banner(text, col) {
    var e = document.createElement('p'); e.textContent = text; e.style.setProperty('--fc', col || '#f6cf57');
    while (cut.children.length >= 3) cut.removeChild(cut.firstChild);
    cut.appendChild(e); later(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1700);
  }

  function flash(a, ms) { if (cm) return; flashEl.style.setProperty('--a', String(a)); flashEl.style.animationDuration = (ms || 420) + 'ms'; flashEl.classList.remove('on'); void flashEl.offsetWidth; flashEl.classList.add('on'); }
  function quake(amp, ms) { if (cm) return; cv.style.setProperty('--amp', amp + 'px'); cv.style.animationDuration = (ms || 380) + 'ms'; cv.classList.remove('quake', 'thud'); void cv.offsetWidth; cv.classList.add('quake'); }
  function thud(amp, ms) { if (cm) return; cv.style.setProperty('--amp', amp + 'px'); cv.style.animationDuration = (ms || 420) + 'ms'; cv.classList.remove('quake', 'thud'); void cv.offsetWidth; cv.classList.add('thud'); }      // 왕의 무게: 좌우로 흔들지 않고 아래로 한 번 쿵 내려앉는다 (주인: 좌우로 흔들거려 이상하다)


  var pr = null;
  function prompt(k, hintText, label, tug, onDone, waitText) {
    pr = { k: k, tug: !!tug, v: 0, taps: 0, tapAt: 0, t1: 0, slip: false, ease: 1, pull: 0, hk: '', t0: performance.now(), inputAt: performance.now(), touched: false, done: false, cb: onDone, hint: hintText, wait: waitText || '', nudged: false };
    hint.innerHTML = hero.html(hintText); act.querySelector('span').textContent = label; act.style.setProperty('--v', '0'); act.dataset.k = k; act.classList.toggle('tug', !!tug); act.classList.remove('pull', 'dud'); doBox.classList.remove('wait'); doBox.classList.remove('slip');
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

  function buzz(p) { if (cm) return; S.buzz++; try { if (navigator.vibrate) navigator.vibrate(p); } catch (x) {} }

  function tugTap(e) {
    if (!pr || !pr.tug || pr.done) return;
    var now = performance.now();
    pr.v = Math.min(1, pr.v + P.ringTap); pr.taps++; pr.tapAt = now; pr.slip = false; pr.pull = 1; if (!pr.t1) pr.t1 = now;
    touched(); doBox.classList.remove('slip');
    act.classList.remove('pull'); void act.offsetWidth; act.classList.add('pull');
    AA('prRope', pr.v); buzz(Math.round(10 + 24 * pr.v)); quake(1 + 3 * pr.v, 150);      // 내려올수록 떨림과 흔들림이 세다. 줄이 점점 높이 운다
    if (V && B) LINE.forEach(function (c, i) { var a = B.anc[c], vu = a && V.vu[a.id]; if (vu && (i + pr.taps) % 2 === 0) vu.lunge = { dx: 0, dy: 0.5, t: 0 }; });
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
  function press() {      // 단추를 한 번 눌렀다
    if (!pr || pr.done || pr.tug || pr.ext) return;
    touched();
    if (pr.hollow) hollowPress(); else { A('ok'); resolve('tap'); }
  }
  act.addEventListener('pointerdown', function (e) { tugTap(e); });
  act.addEventListener('click', function (e) { e.stopPropagation(); press(); });
  act.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  function onKey(e) {
    if (closed || S.ph === 'name') return;
    if (e.key === 'Escape') { if (replay) { e.preventDefault(); end(true); } return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (skipEl && document.activeElement === skipEl) return;
    if (pr && pr.ext) return;      // 일곱 글자는 seven.js 가 받는다
    e.preventDefault();
    if (pr && !pr.done) { if (e.repeat) return; if (pr.tug) tugTap(); else press(); return; }
    tapCard();
  }
  document.addEventListener('keydown', onKey, true);
  if (skipEl) skipEl.addEventListener('click', function (e) { e.stopPropagation(); A('cancel'); end(true); });
  root.addEventListener('click', function (e) { if (e.target.closest('.prol-skip') || e.target.closest('.prol-do') || e.target.closest('.prol-name')) return; tapCard(); });


  var baseK = 1, bt = 0, last = 0, seq = [], kimGoal = null, kimT = 0, volT = [], ultAt = 0, quiet = false, hush = false, ultHold = false, kimMark = false, gateC = 0, gateTo = 0, gateT = 0, hushT = 0, names = null, rallyOn = false, shotN = 0;
  var bubs = [], toss = [], bodies = null, blasts = [], deadCv = {}, pouring = false, marchT = 0, flagTo = 0.3, burn = null, pantT = 0;      // 말주머니 · 날아가는 사람 · 쓰러져 남은 사람(한 장에 굽는다) · 터지는 자리 · 걸어 나오는 어스름 · 깃발 높이 · 탄 자리
  var fx = { dim: 0, dimTo: 0, charge: null, beam: null, eyes: 0, eyesTo: 0, mist: 0, mistTo: 0, aura: 0, auraTo: 0, orb: null, sweep: null, wave: null, ride: null, aim: null, arrow: null, bolt: null, kback: null, reach: null }, tk = 1, slowK = 1, slowEnd = 0, follow = null;      // 덧그림 · 느린 화면의 빠르기(1 = 보통) · 카메라가 따라가는 사람
  var stars = [], starTo = []; for (var si = 0; si < 10; si++) { stars.push(0.22); starTo.push(0.22); }      // 하늘에 남은 별 열 개
  var seal = { on: false, rise: 0, ring: 0, lines: 0, lock: -1, riseT: -1, linesT: -1, lockT: -1, auto: false, riseDur: short ? 0.6 : 1.4 };
  var cam = { x: 7.5, y: P.top + (short ? 16 : 25), z: 1, f: NaN }, camG = null;
  function at(d, fn) { seq.push([bt + d, fn]); }      // 싸움 시계로 d 초 뒤에
  function bat(d, fn) { at(d * (short ? 1 : P.breath || 1), fn); }      // 호흡(breath)을 따르는 대목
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
    var cap2 = Math.min(P.dpr, [9, 9, 1.5, 1.25, 1.25][S.qual] || 9);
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
  function mapT(g, s) { g.setTransform(s, 0, 0, s, -Math.round(V.cam.x * s), -Math.round(V.cam.y * s)); }
  function drawOver() {
    var g = V.g, s = V.dpr * V.k, i, q;
    if (fx.dim > 0.01) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(6,2,14,' + (0.52 * fx.dim).toFixed(3) + ')'; g.fillRect(0, 0, cv.width, cv.height); }      // 빛이 모이는 동안 화면이 어두워진다
    var ka = fx.aura > 0.02 || fx.orb || fx.sweep || fx.aim || fx.arrow || fx.bolt ? kingAt() : null; mapT(g, s);
    if (ka && fx.aura > 0.02) drawAuraLight(g, ka.x, ka.y, fx.aura, V.time, cm);
    drawToss(g);
    for (i = 0; i < blasts.length; i++) drawBlast(g, blasts[i], bt);
    if (B && B.tired > 0.1) drawPant(g);
    if (fx.wave) { q = (bt - fx.wave.t0) / 0.75; if (q < 1) { var wy = (P.lineY + 2 - 13 * q) * 16; g.save(); g.globalAlpha = (1 - q) * fx.wave.k; var wg = g.createLinearGradient(0, wy - 34, 0, wy + 26); wg.addColorStop(0, 'rgba(255,246,208,0)'); wg.addColorStop(0.55, 'rgba(255,236,170,.75)'); wg.addColorStop(1, 'rgba(246,207,87,0)'); g.fillStyle = wg; g.beginPath(); g.moveTo(0, wy + 26); g.quadraticCurveTo(P.mw * 8, wy - 60, P.mw * 16, wy + 26); g.lineTo(P.mw * 16, wy + 40); g.quadraticCurveTo(P.mw * 8, wy - 16, 0, wy + 40); g.fill(); g.restore(); } else fx.wave = null; }      // 새 줄이 밀어내는 물결
    if (ka && fx.aim) drawAim(g, ka);
    if (ka && fx.arrow) drawArrow(g, ka);
    if (ka && fx.bolt) { q = (bt - fx.bolt.t0) / 0.42; if (q < 1) { var bx = ka.x + (fx.bolt.x - ka.x) * Math.min(1, q * 1.6), by = ka.y - 46 + (fx.bolt.y - ka.y + 46) * Math.min(1, q * 1.6); g.save(); g.globalAlpha = 1 - q * 0.6; g.lineCap = 'round'; g.strokeStyle = 'rgba(20,4,30,.9)'; g.lineWidth = 7; g.beginPath(); g.moveTo(ka.x, ka.y - 46); g.lineTo(bx, by); g.stroke(); g.strokeStyle = '#c79bff'; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 0.9; g.stroke(); g.restore(); } else fx.bolt = null; }
    if (ka && fx.orb) drawOrb(g, ka.x, ka.y - 46, cl((bt - fx.orb.t0) / fx.orb.dur), V.time, cm);
    if (ka && fx.sweep) { var sw = fx.sweep, sp = cl((bt - sw.t0) / sw.dur), sa = cl(1 - (bt - sw.t0 - sw.dur) / 0.35), sx = sweepX(sp) * 16; if (B.kim) sa *= 0.12 + 0.88 * cl((Math.abs(sx - B.kim.x * 16 - 8) - 26) / 22); if (sa > 0) drawSweep(g, ka.x, ka.y - 46, sx, (P.sweepY + Math.sin(sp * 3.1416) * 1.6) * 16, sa, bt, cm); }      // 맹주 앞에서는 빛이 사그라들었다가 지나가서 다시 선다 (말로 짚지 않는다)
    if (fx.kback) { q = (bt - fx.kback.t0) / fx.kback.dur; if (q < 1) { var e = q * q * (3 - 2 * q); g.save(); g.globalAlpha = Math.min(1, (1 - q) * 3); AR.kingBack(g, fx.kback.x, fx.kback.y + (P.top * 16 + 74 - fx.kback.y) * Math.min(1, e * 1.7), 104 * (1 - 0.4 * e), V.time, { slit: cl((q - 0.3) / 0.25) * cl((1 - q) / 0.2) }); g.restore(); } else fx.kback = null; }
    if (fx.charge || fx.beam) { mapT(g, s); drawBeam(g, fx, bt, cm); }
    if (seal.on) { mapT(g, s); drawSeal(g, seal, ancSpots(), V.time, cm); }
    drawNames(); drawBubs();
  }
  function drawPant(g) {      // 하얗게 뿜는 숨 (지친 앞줄)
    var i, u, vu, q; g.fillStyle = '#ffffff'; for (i = 0; i < B.sol.length; i++) { u = B.sol[i]; vu = V.vu[u.id]; if (u.dead || !vu) continue; g.fillStyle = '#ffffff'; q = cm ? 0.4 : (V.time * 0.62 + i * 0.37) % 1; if (q > 0.7) continue; q /= 0.7; g.globalAlpha = 0.85 * (1 - q) * B.tired; var x = (vu.x + 0.5) * 16 + (u.face < 0 ? -1 : 1) * (4 + 7 * q), y = vu.y * 16 + 5 - 5 * q; g.beginPath(); g.arc(x, y, 1.5 + 2.8 * q, 0, 6.2832); g.arc(x + 2.4, y - 1.6, 1.1 + 2 * q, 0, 6.2832); g.fill(); } g.globalAlpha = 1;
  }
  function bowAt() { var a = B.anc.arc, vu = a && V.vu[a.id]; return { x: (vu ? vu.x : a.x) * 16 + 12, y: (vu ? vu.y : a.y) * 16 + 4 }; }
  function drawAim(g, ka) { var a = bowAt(), q = cl((bt - fx.aim.t0) / fx.aim.dur), j = cm ? 0 : Math.sin(bt * 37) * 0.7 * q, tx = ka.x + j * 3, ty = ka.y - 62; g.save(); g.strokeStyle = 'rgba(255,240,190,' + (0.16 + 0.2 * q).toFixed(2) + ')'; g.lineWidth = 0.8; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(tx, ty); g.stroke(); g.setLineDash([]); var d = Math.atan2(ty - a.y, tx - a.x); g.translate(a.x - Math.cos(d) * 5 * q + j, a.y - Math.sin(d) * 5 * q); g.rotate(d); g.strokeStyle = '#120e1c'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-8, 0); g.lineTo(10, 0); g.stroke(); g.strokeStyle = '#ffe9b0'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(14, 0); g.lineTo(8, -2.4); g.lineTo(8, 2.4); g.fill(); g.restore(); }      // 활을 든 채 멈칫한다: 화살 끝이 떨린다
  function drawArrow(g, ka) { var A0 = fx.arrow, q = cl((bt - A0.t0) / A0.dur); if (q >= 1) { fx.arrow = null; return; } var tx = ka.x + 25, ty = ka.y - 66, d = Math.atan2(ty - A0.y, tx - A0.x), L = Math.hypot(tx - A0.x, ty - A0.y) * 1.5, x = A0.x + Math.cos(d) * L * q, y = A0.y + Math.sin(d) * L * q; g.save(); g.translate(x, y); g.rotate(d); var tr = g.createLinearGradient(-60, 0, 0, 0); tr.addColorStop(0, 'rgba(255,250,220,0)'); tr.addColorStop(1, 'rgba(255,250,220,.9)'); g.strokeStyle = tr; g.lineWidth = 2; g.beginPath(); g.moveTo(-60, 0); g.lineTo(0, 0); g.stroke(); g.strokeStyle = '#120e1c'; g.lineWidth = 3; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.stroke(); g.strokeStyle = '#ffe9b0'; g.lineWidth = 1.5; g.stroke(); g.restore(); }      // 투구 옆을 스쳐 문 안으로 사라진다
  function sweepX(p) { return -1 + (P.mw + 2) * p; }
  function kingAt() { var k = B && B.king, vu = k && V && V.vu[k.id]; if (!k) return null; return { x: ((vu ? vu.x : k.x + 0.5) + 0.5) * 16, y: ((vu ? vu.y : k.y + 3) + 1) * 16 - 3 }; }      // 왕의 발밑 가운데 (지도 화소)

  var BNY = P.lineY + 3, BNS = 2;
  function burnTo(x) {
    var g, i, w = P.mw * 16, h = (P.mh - BNY) * 16; if (!burn) { burn = document.createElement('canvas'); burn.width = w * BNS; burn.height = h * BNS; burn.g = burn.getContext('2d'); burn.x = 0; }
    var x1 = Math.min(w, x * 16); if (x1 <= burn.x) return; g = burn.g; g.setTransform(BNS, 0, 0, BNS, 0, 0); g.globalCompositeOperation = 'source-over';
    for (i = Math.ceil(burn.x / 2); i * 2 < x1; i++) { var bx = i * 2, r = (Math.sin(bx * 0.071) + Math.sin(bx * 0.173 + 1.3) * 0.62 + Math.sin(bx * 0.41 + 4) * 0.3) * 4.6 + 11; for (var z = 0; z < 5; z++) { g.fillStyle = 'rgba(9,4,13,' + (z < 4 ? 0.3 : 0.86) + ')'; g.fillRect(bx, r - 9 + z * 3.4 + ((i * 7 + z * 5) % 3) * 0.6, 2, z < 4 ? 3.8 : h); } }      // 가장자리는 번지듯 짙어진다
    for (i = Math.floor(burn.x / 5); i * 5 < x1; i += 2) { r = Math.sin(i * 12.99) * 43758.5; r -= Math.floor(r); g.fillStyle = 'rgba(255,' + (90 + (i * 37) % 90) + ',90,.75)'; g.fillRect(i * 5 + r * 3, 22 + ((i * 53) % (h - 30)), 1.6, 1.6); g.fillRect(i * 5 + 2, 26 + ((i * 97) % (h - 34)), 1.2, 1.2); }
    if (B && B.kim) { var kx = B.kim.x * 16 + 8, ky = (B.kim.y - BNY) * 16 + 12; g.globalCompositeOperation = 'destination-out'; for (var c = 0; c < 26; c++) { var ca = c / 26 * 6.2832, cr = 19 + 3.4 * Math.sin(ca * 3 + 1) + 2.4 * Math.sin(ca * 7), qx = kx + Math.cos(ca) * cr, qy = ky + Math.sin(ca) * cr * 0.86, q = g.createRadialGradient(qx, qy, 0, qx, qy, 15); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(0.5, 'rgba(0,0,0,.36)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(qx - 15, qy - 15, 30, 30); } g.fillStyle = '#000'; g.beginPath(); g.ellipse(kx, ky, 21, 18, 0, 0, 6.2832); g.fill(); g.globalCompositeOperation = 'source-over'; }
    burn.x = x1;
  }
  function drawBurn(g) { if (!burn) return; if (B && B.kim && B.holeAt && burn.x > B.holeAt.x) { var q = g.createRadialGradient(B.holeAt.x, B.holeAt.y, 2, B.holeAt.x, B.holeAt.y, 36); q.addColorStop(0, 'rgba(250,244,255,.58)'); q.addColorStop(0.45, 'rgba(238,230,252,.4)'); q.addColorStop(1, 'rgba(236,228,250,0)'); g.fillStyle = q; g.beginPath(); g.arc(B.holeAt.x, B.holeAt.y, 36, 0, 6.2832); g.fill(); } g.drawImage(burn, 0, BNY * 16, P.mw * 16, (P.mh - BNY) * 16); }

  function deadOf(spr, pal) {
    var key = spr + '|' + (pal || ''); if (deadCv[key] !== undefined) return deadCv[key];
    var c = null; try { c = document.createElement('canvas'); c.width = c.height = 52; var q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.drawImage(DS.spriteCanvas(spr, pal || null, { hd: 1, pose: 'hit' }), 0, 0, 52, 52); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(26,8,22,.46)'; q.fillRect(0, 0, 52, 52); } catch (x) { c = null; }
    return (deadCv[key] = c);
  }
  var BY0 = P.top + 4, BSC = 3;
  function lay(spr, x, y, rot) {      // x, y = 지도 화소 (발밑)
    var c = deadOf(spr); if (!c) return;
    if (!bodies) { bodies = document.createElement('canvas'); bodies.width = P.mw * 16 * BSC; bodies.height = (P.mh - BY0) * 16 * BSC; bodies.g = bodies.getContext('2d'); bodies.n = 0; }
    var g = bodies.g; bodies.n++; g.setTransform(BSC, 0, 0, BSC, 0, -BY0 * 16 * BSC);
    g.fillStyle = 'rgba(112,14,28,.72)'; g.beginPath(); g.ellipse(x + 1, y + 1.5, 7.5, 2.8, 0, 0, 6.2832); g.fill(); g.fillStyle = 'rgba(164,28,42,.7)'; g.beginPath(); g.ellipse(x - 1, y + 1.2, 3.6, 1.3, 0, 0, 6.2832); g.fill();
    g.translate(x, y - 3); g.rotate(rot); g.imageSmoothingEnabled = true; g.drawImage(c, -6.5, -6.5, 13, 13);
  }
  function fling(list, dirX, pw, ghost, up) {      // 여럿이 한꺼번에 날아간다 (아흔까지. 넘치면 그 자리에 쓰러진다). ghost = 어스름: 떨어지며 스러진다 (땅에 남지 않는다) · up = 위(문 쪽)로 날리는 힘
    list.forEach(function (q, i) {
      var x = q.x * 16 + 8, y = q.y * 16 + 13, r = Math.sin(q.x * 12.9 + q.y * 78.2 + i) * 0.5 + 0.5, sg = i % 2 ? 1 : -1;
      if (cm || toss.length > 90) { if (!ghost) lay(q.spr, x + (r - 0.5) * 10, y, sg * (1.25 + r * 0.6)); return; }
      toss.push({ spr: q.spr, pal: q.pal, ghost: ghost, x: x, y: y, h: 2, vx: (dirX || 0) * (18 + r * 40) * pw + (r - 0.5) * 46, vy: (r - 0.4) * 18 - (up || 0) * (30 + 40 * r), vz: (46 + r * 78) * pw, rot: 0, vr: sg * (5 + r * 9) });
    });
  }
  function tossTick(dt) {
    for (var i = toss.length - 1; i >= 0; i--) { var q = toss[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.h += q.vz * dt; q.vz -= 210 * dt; q.rot += q.vr * dt; if (q.h <= 0) { if (q.ghost) { if (V && !cm) V.burst(q.x / 16 - 0.5, q.y / 16 - 0.6, ['#3a2a68', '#8f7dff', '#1a1230'], 5, { spd: 20, up: 16, life: 0.5 }); } else lay(q.spr, Math.max(6, Math.min(P.mw * 16 - 6, q.x)), Math.max(BY0 * 16 + 16, Math.min(P.mh * 16 - 4, q.y)), (q.vr > 0 ? 1 : -1) * (1.3 + Math.abs(Math.sin(q.rot)) * 0.5)); toss.splice(i, 1); } }
  }
  function drawToss(g) {
    for (var i = 0; i < toss.length; i++) { var q = toss[i], c = deadOf(q.spr, q.pal); if (!c) continue; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(q.x, q.y, 5, 1.8, 0, 0, 6.2832); g.fill(); g.save(); g.translate(q.x, q.y - 6 - q.h); g.rotate(q.rot); g.drawImage(c, -7, -7, 14, 14); g.restore(); }
  }

  function bubble(x, y, text, o) { o = o || {}; bubs.push({ x: x, y: y, text: text, t0: bt + (o.in || 0), dur: o.dur || 1.5, dark: !!o.dark, big: !!o.big, loud: !!o.loud }); if (bubs.length > 9) bubs.shift(); S.bubs.push(text); }
  function duskSay(text, dur, big) {      // 문 안에서 외친다 (수백이 한꺼번에): 검은 말주머니 · 화면이 떨린다
    bubble(P.gx, P.top + 2.4, text, { dark: true, big: big, dur: dur }); S.caps.push(T.duskName + ': ' + text); beat();
    AA('prHorde', big); A(big ? 'boom' : 'warnBig'); quake(big ? 11 : 5, big ? 900 : 700); buzz(big ? [60, 30, 120] : [40, 30, 40]); if (V && !cm) V.shake = Math.max(V.shake, big ? 0.8 : 0.4);
  }
  function crowd(amp, dur) { if (!B || !V) return; B.crowd = { t0: V.time, dur: dur, amp: amp }; V.cheer = V.time; AA('prCrowd', Math.min(1.3, 0.4 + amp * 0.13)); }
  function crowdSay(list, dur, y) { var X = [7, 15, 11, 8]; list.forEach(function (t, i) { bubble(X[i % X.length], (y || P.lineY + 7) + (i * 5) % 7, t, { in: i * 0.22, dur: dur || 1.7 }); }); }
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
      var y = p.y - 25 * V.k + (a.pro === 'anc' ? 4 * V.k * B.kneel : 0), txt = a.name, me = a.pro === 'kim';
      if (me && kimMark) { g.strokeStyle = '#120e1c'; g.lineWidth = 4; g.beginPath(); g.ellipse(p.x, p.y + 6 * V.k, 9 * V.k, 3.4 * V.k, 0, 0, 6.2832); g.stroke(); g.strokeStyle = '#f6cf57'; g.lineWidth = 2; g.stroke(); }
      g.font = '700 ' + (me ? px + 2 : px) + 'px ' + fam;      // 맹주의 이름표는 조금 크고 밝게
      g.lineWidth = 3; g.strokeStyle = '#120e1c'; g.strokeText(txt, p.x, y);
      g.fillStyle = me ? '#ffe9a0' : '#ffffff'; g.fillText(txt, p.x, y);
      if (B.wound[a.cls] && a.pro === 'anc' && !wArt()) drawWound(g, WOUND[a.cls], p, V.k);      // 다친 선대의 붕대 (옛 그림 모드에서만. 새 그림은 그 사람의 그림 자체가 바뀐다 · 아래 build 의 drawUnit)
    }
  }

  function woundOf(u) {
    if (!u || !wArt()) return null;
    var c = u.cls, n = wn[c];
    if (n === undefined) { try { WREG[c] = DS.unitSpriteName(u); n = WPOST[c] ? wName(c, WREG[c]) : null; if (n && !DS.artCanvas(n, null, {})) n = null; } catch (x) { n = null; } wn[c] = n; }
    return n;
  }
  function groundOver(g, view) {      // 땅 위, 사람들 아래에 그리는 것
    var t = view.time; drawGate(g, gateC, t, cm); if (fx.eyes > 0.01) drawEyes(g, fx.eyes, t, cm); if (fx.mist > 0.02) drawMist(g, fx.mist); drawScorch(g, B, t, cm); drawBurn(g);
    if (wArt()) drawDrops(g, drops); if (bodies) { g.imageSmoothingEnabled = true; g.drawImage(bodies, 0, BY0 * 16, P.mw * 16, (P.mh - BY0) * 16); }
    drawRear(g, B.rearL, t, cm, view.cheer, view.cam, view.H / view.k, B); if (B.walk.length) drawWalk(g, B, bt); drawBanners(g, B, t, cm);
    var ka = fx.aura > 0.02 ? kingAt() : null; if (ka) drawAura(g, ka.x, ka.y, fx.aura, t, cm);
  }
  function build() {
    failAt('build');
    B = new Battle(short, hero.tag, true);      // 어스름은 아직 내보내지 않는다 (싸움을 열 때 B.begin())
    V = new DS.View(cv);
    V.setScene(B.sim, { rows: B.rows, theme: 'nether', seed: 300, pois: [], decor: [] });
    V.focus = null; V.trans = null; if (P.lite) V.lowFx = true;
    var ground = V.drawGround; V.drawGround = function (g) { try { drawSky(g, seal.on && seal.rise > 0.3 ? null : stars, this.time, cm, this.cam.y < P.top * 16); } catch (x0) { S.drawErr = String(x0 && x0.message || x0); } ground.call(this, g); try { groundOver(g, this); } catch (x) { S.drawErr = String(x && x.message || x); } };

    var fl = V.float; V.float = function (x, y, text, col, oo) { if (!oo || !oo.num || this.floats.length > 9) return { x: 0, y: 0, text: '', s: 0, t: 9, life: 0, cutPlaced: true }; return fl.call(this, x, y, text, col, oo); };      // 걸러 낸 글자도 글자 꼴은 갖춘다 (뒤의 덧그림이 길이를 읽는다)
    var sf = V.sfx; V.sfx = function (name, arg) { var now = this.time; if (bt < hushT || (B && B.frozen) || (this.sfxT[name] && now - this.sfxT[name] < 0.2)) return; return sf.call(this, name, arg); };

    var du = V.drawUnit; V.drawUnit = function (g, v) {
      var u = v.u, k, w; if (!B || !u) return du.call(this, g, v);
      if (u.pro === 'sol' && B.tired > 0.05) { k = B.tired; g.save(); g.translate(v.x * 16 + 8, v.y * 16 + 14); g.transform(1, 0, 0.1 * k * (u.face < 0 ? 1 : -1), 1 - 0.1 * k - (cm ? 0 : 0.03 * k * Math.sin(this.time * 4 + v.bob)), 0, 0); g.translate(-v.x * 16 - 8, -v.y * 16 - 14); try { return du.call(this, g, v); } finally { g.restore(); } }      // 어깨가 처졌다
      if (u.pro === 'foe' && !(v.dying >= 0)) { var hp0 = u.hp, ag = u.aggro; u.hp = u.mhp; u.aggro = false; try { return du.call(this, g, v); } finally { u.hp = hp0; u.aggro = ag; } }      // 떼로 몰려오는 어스름에는 체력 막대를 띄우지 않는다 (무리가 무리로 보이게)
      w = u.pro === 'anc' && B.wound[u.cls] ? woundOf(u) : null; k = u.pro === 'anc' ? B.kneel : 0; if (k && fx.reach && u.cls === 'inf') k *= 1 - 0.6 * reachK();
      if (k > 0.02) { g.save(); g.beginPath(); g.rect(v.x * 16 - 22, v.y * 16 - 44, 60, 58.6); g.clip(); g.translate(0, 3.1 * k); }      // 무릎을 꿇었다: 다리가 땅에 묻힌다
      if (fx.reach && u.cls === 'inf') { var rk = reachK(); g.save(); g.translate(v.x * 16 + 8, v.y * 16 + 14); g.rotate(0.2 * rk + (cm ? 0 : Math.sin(bt * 34) * 0.018 * rk)); g.translate(-v.x * 16 - 8 + 2.6 * rk, -v.y * 16 - 14); }
      try {
        if (!w) return du.call(this, g, v);
        if (!wseen[u.cls]) { wseen[u.cls] = 1; for (var q = 0; q < WDROP.length; q++) drops.push({ x: (u.x + 0.5 + WDROP[q][0]) * 16, y: (u.y + WDROP[q][1]) * 16, r: WDROP[q][2] }); }      // 다친 순간: 떨어진 자리에 핏방울
        var tg = u.tags; v.dn = B.look === u.cls ? 'pwup' + u.cls : w; v.dnT = this.time; if (WFOOT[u.cls]) u.tags = NOTAG;
        try { return du.call(this, g, v); } finally { u.tags = tg; }
      } finally { if (fx.reach && u.cls === 'inf') g.restore(); if (k > 0.02) g.restore(); }
    };

    var dz = V.dzTick; V.dzTick = function (d) { var z = dz ? dz.call(this, d) : 1; if (tk < 1) this.slowF = Math.min(this.slowF || 1, tk); return z; };
    fit();
    later(function () { warm(0); }, 60);
    later(function () { LINE.forEach(function (c) { deadOf(DS.lookName(c, DS.tierOfL(P.L.sol))); }); }, 500);
  }
  function reachK() { var q = (bt - fx.reach.t0) / fx.reach.dur; return q <= 0 || q >= 1 ? 0 : Math.sin(Math.PI * Math.min(1, q * 1.25)) * (q < 0.8 ? 1 : (1 - q) / 0.2); }      // 붙잡으려는데 팔이 올라가지 않는다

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
    if (over && over.k === 'half' && !cm) { V.time += dt; overDraw(); return; }      // 문틈의 얼굴이 화면을 다 덮는 동안 싸움터는 그리지 않는다
    V.frame(dt, evs || []);
    drawOver(); if (over) overDraw();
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

  function ultSoon(cls, d) { volT.push([bt + (d || 0), cls]); }
  function arc(k) { S.arc.push(k); beat(); }      // 싸움의 마디 (시험과 지킴이가 본다)
  function FO() { return short ? P.foesShort : P.foes; }
  function slowFor(k, dur) { if (cm) return; slowK = k; slowEnd = bt + dur; S.slowN++; }      // 느린 화면 (싸움 시계가 아니라 실제 시간으로 dur 초)
  function far(dur) { if (land()) camTo(P.gx + 0.5, P.top + 17, 1, dur); else camTo(P.gx + 0.5, P.top + 16, 0.66, dur, 0.5); }      // 멀리서: 세로 화면은 싸움터가 통째로 보인다
  function mid(dur) { camTo(P.gx + 0.5, P.top + 13, land() ? 1 : 0.9, dur); }
  function closeUp(x, y, dur, z) { camTo(x + 0.5, y, z || 1.5, dur || 0.6, land() ? 0.6 : 0.46); }
  function rearCam(dur, z) { camTo(P.gx + 0.5, P.lineY + 9, land() ? 1 : z || 1.12, dur, land() ? 0.62 : 0.5); }
  function blood(x, y, n) { if (V && !cm) V.burst(x, y, ['#c8323c', '#8f1d2a', '#e2555d'], n || 14, { spd: 36, up: 14, life: 0.7 }); }
  function volley(how) {
    var all = how === 'tap', list = all ? LINE.slice() : ['mag', 'arc', 'cav', 'mar', 'pike', 'sha'];
    list.forEach(function (c, i) { ultSoon(c, 0.15 + i * (all ? 0.16 : 0.25)); });
    if (all) at(1.5, function () { if (V) { V.cheer = V.time; if (!cm) V.flashA = Math.max(V.flashA, 0.1); } A('swell'); });
    A('ult');
  }
  function bigs(n) { B.bend = 1; for (var i = 0; i < (n || (short ? 1 : 3)); i++) B.spawn(null, BIGS[i % BIGS.length]); A('bossIn'); if (V && !cm) V.shake = Math.max(V.shake, 0.4); }
  function starAll(v) { for (var i = 0; i < 10; i++) starTo[i] = v; }

  function beamCharge(x0, w, dur) {
    mute(); cut.innerHTML = '';
    fx.charge = { x0: x0, w: w, t0: bt, dur: dur }; fx.dimTo = 1;
    A('darkWave'); A('swell'); hushT = bt + dur; starAll(0.1);
    at(dur, function () { beamFire(x0, w); });
  }
  function beamFire(x0, w) {
    var r = B.beam(x0, w);
    mute();      // 느린 화면의 한가운데에는 글을 띄우지 않는다
    fx.charge = null; fx.beam = { x0: x0, w: w, t0: bt, hold: 1.0 }; fx.dimTo = 0.3;
    S.beams.push({ sol: r.sol, rear: r.rear.length, foe: r.foe, anc: r.anc.length });
    B.open = false; ultHold = true; volT = [];      // 큰 빛줄기 뒤로 한동안 문에서 아무것도 나오지 않고, 선대도 필살기로 뛰어들지 않는다 (빈 줄이 비어 있게)
    A('thunderBig'); A('boom'); hushT = bt + 2.6; bgm(null);      // 모든 소리가 끊겼다가 돌아온다
    slowFor(P.slow.beam, 1.8);
    if (!cm && V) {
      V.shake = Math.max(V.shake, 0.9); quake(9, 700); flash(0.26, 700);      // 번쩍임은 옅게 (눈이 아프지 않게)
      r.spots.slice(0, 18).forEach(function (q) { V.burst(q.x, q.y, ['#3a2a48', '#7a5aa0', '#ffb070', '#c8323c'], 7, { spd: 30, up: 22, life: 0.9 }); });      // 타서 쓰러지는 병사들
      r.rear.forEach(function (q, n) { if (n % 3 === 0) V.burst(q.x, q.y, ['#3a2a48', '#7a5aa0', '#ffb070'], 4, { spd: 22, up: 26, life: 1.1 }); });      // 뒤에서 기다리던 사람들
      fling(r.rear, 0, 1);
      r.anc.forEach(function (h) { blood(h.from.x, h.from.y, 16); });
    }
    at(1.3, function () { fx.dimTo = 0; starAll(0.7); });
    at(2.2, function () { fx.beam = null; });
    return r;
  }

  function hurtOne(cls, dx, dy, drop) { var h = B.hurt(cls, dx, dy, drop); if (h) { blood(h.from.x, h.from.y, 16); if (V && !cm) V.shake = Math.max(V.shake, 0.35); A('crit'); } return h; }
  function ancAt(cls) { var a = B.anc[cls]; return a ? { x: a.x, y: a.y } : { x: P.gx, y: P.lineY }; }


  function tiredOn() { B.tiredTo = 1; pantT = 0; }
  function askSwap(n, next) {      // n = 0 처음 · 1 둘째
    arc('tired' + (n + 1)); mute(); B.guardOn = true; tiredOn(); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.8, 0.5); else { camTo(P.gx + 0.5, P.lineY + 1.4, 1.95, 0.8, 0.46); at(2.2, function () { camTo(P.gx + 0.5, P.lineY + 1.5, 1.2, 0.7, 0.46); }); }      // 가까이서: 어깨가 처지고 숨이 하얗다
    bat(short ? 0.6 : 2.6, function () { prompt('swap', T.swapHint, T.swap, false, function () { doSwap(n, next); }, T.swapWait); });
  }
  function doSwap(n, next) {
    var full = n === 0, r = B.swap(P.swapN[n], bt); arc('swap' + (n + 1)); S.swaps.push({ come: r.come, back: r.back }); B.guardOn = false; B.tiredTo = 0; B.tired = 0.6;
    bubble(B.kim ? B.kim.x : P.gx, P.lineY + 3, T.swap, { loud: true, dur: 1.3 }); S.caps.push(hero.tag + ': ' + T.swap); AA('prSwap', full ? 1.25 : 0.7); buzz([30, 20, 60]);
    at(0.05, function () { if (B) B.runUp(r.run); });
    at(full ? 0.38 : 0.45, function () {      // 새 줄이 앞을 치고 나간다
      var out = B.shovel(full ? 2 : 1); B.back = full ? -1 : Math.max(0, B.back - 1); B.bend = 0; if (full) B.want = Math.round(FO().hold * 0.8);
      fling(out, 0, full ? 1.25 : 0.9, true, 1.2); fx.wave = cm ? null : { t0: bt, k: full ? 1 : 0.6 };
      A('shieldSlam'); A('quakeHit'); if (full) A('boom'); quake(full ? 11 : 6, full ? 620 : 420); flash(full ? 0.24 : 0.12, 360); buzz(full ? [70, 30, 40] : 30);
      if (V && !cm) { V.shake = Math.max(V.shake, full ? 0.8 : 0.45); V.hitStop(full ? 0.09 : 0.04); r.run.forEach(function (q, i) { if (i % 2 === 0) V.burst(q[1], q[2] - 1, ['#fff6d0', '#f6cf57', '#ffffff'], 6, { spd: 44, up: 20, life: 0.5 }); }); for (var i = 0; i < (full ? 10 : 5); i++) V.rings.push({ x: P.gx - 9 + i * (full ? 2 : 4), y: P.lineY - 2, t: -i * 0.03, dur: 0.5, c: DS.FLAG[LINE[i]] || '#f6cf57', r: 26 }); }
    });
    at(0.3, function () { crowd(full ? 6 : 3, 2); crowdSay(full ? T.swapSay : T.moreSay, full ? 1.5 : 2.2, full ? P.lineY + 1 : P.lineY + 5); if (!full) S.caps.push(T.moreName + ': ' + T.moreSay.join(' ')); });
    if (land()) camTo(P.gx + 0.5, P.lineY - 2, 1, 0.6, 0.5); else camTo(P.gx + 0.5, P.lineY - 3, full ? 0.94 : 1, 0.9, 0.46);
    bat(full ? 5.4 : 5, next);
  }

  function clearFx() { if (!V) return; pev = pev.filter(function (e) { return e.t === 'move' || e.t === 'die' || e.t === 'knock' || e.t === 'spawn'; }); V.tele = {}; V.shapes = []; V.lines = []; V.projs = []; V.hfx = null; V.floats = []; V.cer = {}; if (V.skReset) V.skReset(); }      // 싸움이 얼어붙을 때 남은 기술 연출을 걷는다

  function kingOut() {
    var n = 6, gap = short ? 0.42 : 1.35, i, s0;
    quiet = true; volT = []; cut.innerHTML = ''; arc('king'); bgm(null); hushT = bt + 1e6; if (pr) { pr.done = true; pr = null; doBox.hidden = true; }
    fx.charge = null; fx.dimTo = 0.42; fx.mistTo = 0.8; fx.eyesTo = 0; ultHold = true; B.tiredTo = 0; B.guardOn = false; starAll(0.14); B.back = 1;
    say('', T.king); B.part(); clearFx(); pouring = true; AA('prLow'); AA('prHorde', false);
    camTo(P.gx + 0.5, P.top + 7, land() ? 1 : 1.05, 1.2, land() ? 0.6 : 0.5);      // 어스름이 스스로 길을 비킨다
    at(short ? 0.9 : 2.6, function () {      // 기운이 먼저 나온다: 그 바람에 아직 성하던 선대도 내던져진다 (이앙기만 남는다)
      if (!B) return; B.kingOut(); arc('roar'); fx.aura = 1.9; fx.auraTo = 1; mute();
      LINE.forEach(function (c, k) { if (!B.wound[c] && c !== 'arc') hurtOne(c, k < 5 ? -1 : 1, 2); }); B.flFell = 1; B.fl.forEach(function (f, k) { B.flTo[k] = 0; });
      A('bossIn'); A('thunderBig'); A('boom'); thud(13, 760); flash(0.2, 600); buzz([80, 40, 140]);
      if (V && !cm) { for (var q = 0; q < 4; q++) V.rings.push({ x: P.gx, y: P.top + 4, t: -q * 0.13, dur: 0.9, c: q % 2 ? '#ff5a8a' : '#b181e6', r: 70 + q * 46 }); }
      camTo(P.gx + 0.5, P.top + 6, land() ? 1 : 1.3, 0.8, land() ? 0.62 : 0.52);
    });

    function stepOut() { if (!B || !B.king) return; B.kingStep(1, false); thud(6, 440); AA('prStep'); buzz(40); beat(); if (V && !cm) { V.rings.push({ x: B.king.x + 0.5, y: B.king.y + 3, t: 0, dur: 0.6, c: '#b181e6', r: 40 }); V.burst(B.king.x + 0.5, B.king.y + 3, ['#3a2a48', '#7a5aa0', '#c22a5c'], 8, { spd: 34, up: 10, life: 0.6 }); } }
    s0 = short ? 1.7 : 4.6; for (i = 0; i < n; i++) at(s0 + i * gap, stepOut);
    if (!short) at(s0 + 2 * gap + 0.45, function () { arc('back'); overOn('back'); at(cm ? 3 : 1.9, overOff); });      // 하늘에서 내려다본 왕의 등: 천천히 다가가며 숨 한 번 쉴 만큼 머문다
    at(s0 + 3 * gap, function () { camTo(P.gx + 0.5, P.top + 11, land() ? 1 : 1.05, 1.4, land() ? 0.62 : 0.5); });
    at(s0 + n * gap + (short ? 0.3 : 0.6), function () { if (short) { hurtOne('arc', 1, 2); B.refill(V.time, 0); kingBeam(); } else arcMiss(reserve); });
  }

  function reserve() {
    if (!B || !B.king) return kingBeam(); arc('reserve'); mute(); rearCam(0.8, 1); AA('prFoot');
    [0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2].forEach(function (t, i) { at(t, function () { AA('prDrum', i); AA('prFoot'); }); });
    at(0.5, function () { B.refill(V.time, 1.7); say('', T.last); if (V && !cm) V.cheer = V.time; });
    at(2.2, function () { crowd(7, 2.6); crowdSay(T.lastSay, 2.3); S.caps.push(T.lastName + ': ' + T.lastSay.join(' ')); AA('prHorn'); quake(5, 420); buzz([40, 30, 40]); });
    at(5, function () { mute(); bubs = []; kingBeam(); });
  }

  function arcMiss(next) {
    var q = ancAt('arc'); arc('aim'); closeUp(q.x - 1, q.y - 0.5, 0.7, 1.75); fx.aim = { t0: bt + 0.5, dur: 1.5 }; at(0.5, function () { A('ready'); });
    at(2.3, function () { var a = bowAt(); fx.aim = null; fx.arrow = { t0: bt, dur: 0.62, x: a.x, y: a.y }; S.missed = true; AA('prShot'); var vu = V && V.vu[B.anc.arc.id]; if (vu) vu.lunge = { dx: -0.5, dy: -0.4, t: 0 }; var ka = kingAt(); if (ka) camTo(ka.x / 16 + 0.4, ka.y / 16 - 3.4, land() ? 1 : 1.6, 0.42, land() ? 0.6 : 0.46); });
    at(3.6, function () { var p = ancAt('arc'); arc('miss'); closeUp(p.x, p.y + 0.6, 0.5, 1.8); });
    at(4, function () { say('arc', T.arcMiss); });
    at(6.2, function () { var a = bowAt(); fx.bolt = { t0: bt, x: a.x - 4, y: a.y }; A('zap'); });
    at(6.45, function () { hurtOne('arc', 1, 1); flash(0.16, 300); quake(6, 420); mute(); });
    at(8, next);
  }

  function kingBeam() {
    var dur = short ? P.sweepShort : P.sweep, ch = short ? 1 : 1.9;
    if (!B || !B.king) return hole();
    arc('orb'); mute(); if (land()) camTo(P.gx + 0.5, B.king.y + 2, 1, 0.6, 0.6); else far(0.9); fx.orb = { t0: bt, dur: ch }; fx.dimTo = 0.85; fx.auraTo = 1.35; A('swell'); AA('prLow'); rumble(0, ch, 3, 9);
    bubble(P.gx, B.king.y + 1.4, T.kingSay, { dark: true, dur: ch }); S.caps.push(T.kingName + ': ' + T.kingSay);
    B.holeAt = B.kim ? { x: B.kim.x * 16 + 8, y: B.kim.y * 16 + 12 } : null;
    at(ch, function () {
      arc('sweep'); fx.orb = null; fx.dimTo = 0.35; fx.sweep = { t0: bt, dur: dur, n: 0, b: -9 }; S.beams.push({ sweep: true, sol: 0, rear: 0, foe: 0, anc: 0 });
      if (land()) camTo(P.gx + 0.5, P.lineY + 9, 1, 0.3, 0.6);      // 눕힌 화면은 좁다: 빛이 닿는 뒤쪽으로 바로 내려간다
      A('thunderBig'); A('boom'); slowFor(0.55, dur); flash(0.22, 600); rumble(0, dur + 0.5, 13, 7); buzz([90, 30, 90, 30, 160]);
    });
    at(ch + dur + 0.6, function () { fx.sweep = null; fx.dimTo = 0; fx.auraTo = 0.8; if (B) burnTo(P.mw); });
    at(ch + dur + (short ? 0.8 : 1), function () { if (!B) return; arc('spared'); var k = B.kim || { x: P.gx, y: P.lineY + 5 }; closeUp(k.x, k.y + 1.6, 1, 1.3); });      // 바닥이 다 까맣게 탔는데 맹주가 선 둘레만 동그랗게 하얗다. 한 박자 머문다 (글 없이)
    at(ch + dur + (short ? 2.4 : 4.4), hole);
  }
  function sweepTick() {      // 빛이 지나가는 만큼 쓰러뜨린다. 한 박자 뒤에 그 자리가 터진다
    var w = fx.sweep, p, x, r, B0; if (!w || !B) return;
    p = cl((bt - w.t0) / w.dur); x = sweepX(p); r = B.sweepTo(x); burnTo(x); B0 = S.beams[S.beams.length - 1]; if (B0 && B0.sweep) B0.rear += r.length;
    if (r.length) { fling(r, 1, 1.15); if (V && !cm) { r.forEach(function (q, i) { if (i % 3 === 0) V.burst(q.x, q.y, ['#c8323c', '#8f1d2a', '#ff9ab8', '#2a0a20'], 6, { spd: 40, up: 34, life: 0.9 }); }); V.shake = Math.max(V.shake, 0.7); } }
    while (p < 1 && x > w.b + 1.5) { w.b = Math.max(w.b + 1.5, 0); if (!B.kim || Math.abs(w.b - B.kim.x) > 3) blasts.push({ x: w.b, y: P.sweepY + ((w.n * 5) % 7) - 3, t: bt + 0.26, s: (w.n * 3 % 5) / 5 }); if (w.n++ % 3 === 0) A('quakeHit'); if (x > P.mw + 3) break; }
  }

  function hole() {
    if (!B) return; arc('kneel'); mute(); B.back = 0; B.kneelTo = 1; AA('prPant'); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.8, 0.5); else camTo(P.gx + 0.5, P.lineY + 1.5, 1.2, 1, 0.46);
    var ids = B.stand(function (i) { return [P.gx - 9 + i * 2, P.lineY]; }); ids.forEach(function (id) { var a = B.sim.byId[id]; B.sim.emit({ t: 'move', id: id, x: a.x, y: a.y, dur: 0.6 }); });
    at(short ? 1 : 2.2, function () { arc('hollow'); var p = prompt('swap', T.swapHint, T.swap, false, lookBack, T.swapWait); p.hollow = { n: 0, t: 0 }; });
  }
  function hollowPress() {
    var h = pr.hollow; h.n++; S.hollow = h.n; act.classList.remove('dud'); void act.offsetWidth; act.classList.add('dud');      // 불만 깜빡인다
    if (h.n === 1) { h.t = bt || 0.001; bubble(B.kim ? B.kim.x : P.gx, P.lineY + 3, T.swap, { loud: true, dur: 1.4 }); S.caps.push(hero.tag + ': ' + T.swap); A('shout'); if (cm && stillFn) stillFn(); }
    AA('prWind'); beat();
  }
  function lookBack() {
    arc('empty'); bubs = []; rearCam(1.5); AA('prWind');      // 카메라가 뒤를 돈다. 텅 비었다
    at(short ? 1.1 : 2.2, function () { say('cle', T.rearGone); });
    at(short ? 2.8 : 5.4, kimOut);
  }

  function kimOut() {
    var k = B.kim, ix = ancAt('inf'); arc('walk'); mute(); if (!k) return askShove(); kimMark = true; fx.auraTo = 0.9;
    k.face = -1; closeUp(k.x, k.y + 0.6, 0.8, 1.6);
    at(short ? 0.3 : 1.3, function () { k.face = 1; AA('prFoot'); });
    at(short ? 0.5 : 2.2, function () { say('kim', T.kimGo); follow = { id: 'kim', z: 1.42, f: land() ? 0.66 : 0.56 }; });
    at(short ? 0.9 : 4, function () {
      kimGoal = { x: ix.x + 1, y: ix.y + 1, dur: short ? 0.12 : 0.34, cb: function () {
        kimGoal = null; if (!short) { arc('reach'); fx.reach = { t0: bt, dur: 1.7 }; AA('prPant'); }      // 킹기태가 붙잡으려는데 팔이 안 올라간다
        at(short ? 0 : 1.3, function () { mute(); kimGoal = { x: ix.x + 1, y: ix.y - 1, dur: short ? 0.12 : 0.34, cb: function () { fx.reach = null; kimGoal = { x: P.gx, y: B.king ? B.king.y + 5 : P.top + 12, dur: short ? 0.12 : 0.34, cb: function () { at(short ? 0.3 : 0.7, askShove); } }; } }; });
      } }; kimT = 0;
    });
  }

  function askShove() {
    follow = null; arc('shove'); mute(); S.prompts.push({ k: 'shove', how: '' });
    var st = Math.max(1, Math.round(6 / Math.max(1, SYL.length - 1))); pr = { k: 'shove', ext: true, multi: true, done: false, inputAt: performance.now() };
    sv = DS.seven(root, SYL, { n: hero.tag, c: 'kim', col: '#f6cf57', p: 196 }, function () {}, { line: T.shout, button: T.shove, hint: hero.html(T.shoveHint), wait: hero.html(T.shoveWait), end: '!', echo: short ? ECHO_SHORT : ECHO_FULL, gap: P.sylMin, keep: true, calm: cm, cls: 'prol7',
      html: function (n) { return '<em class="prol-nm">' + esc(n) + '</em>'; }, face: function () { return faceOf('kim'); }, ready: function () { return !closed && !!B; }, snd: function (i, n) { A(SYL_SND[Math.min(6, Math.round(i / Math.max(1, n - 1) * 6))]); AA('prDrum', 3 + i); },
      onEcho: function (i, first) { S.echo.push([i, first ? 'first' : 'late', S.syl.length]); fx.eyesTo = Math.min(0.5, 0.1 + i * 0.07); }, onHit: function (i, ch, last) { guard(function () { blow(i, ch, last, st); }); } });
    camTo(P.gx + 0.5, (B.king ? B.king.y : P.top + 7) + 3.5, 1.2, 0.5, land() ? 0.62 : 0.5);
  }
  function blow(i, txt, lastOne, step) {
    if (!B) return; var n = SYL.length, k = (i + 1) / n, king = B.king, kim = B.kim; S.syl.push(txt); beat(); pr.inputAt = performance.now();
    if (i === 0) slowFor(P.slow.syl, 0.5);      // 첫 글자가 닿는 순간만 느리게
    if (king && !king.dead) {
      if (kim && !kim.dead) B.sim.emit({ t: 'atk', id: kim.id, tid: king.id, kind: 'slash', tx: king.x, ty: king.y + 3 });
      king.hp = Math.round(king.mhp * Math.max(0.03, 1 - k));      // 체력 막대가 글자마다 줄어든다 (쓰러지지는 않는다: 문 안으로 밀려날 뿐이다). 왕은 칼을 들지 않는다
      var hx = king.x + 0.5, hy = king.y + 3;
      if (!cm && V) {      // 맞은 자리의 빛 고리와 불똥, 번쩍임과 흔들림은 글자마다 커진다
        V.rings.push({ x: hx, y: hy, t: 0, dur: 0.4, c: '#fff6d0', r: 16 + 30 * k }); V.rings.push({ x: hx, y: hy, t: -0.08, dur: 0.55, c: '#f6cf57', r: 26 + 46 * k });
        V.burst(hx, hy, ['#ffffff', '#fff6d0', '#f6cf57'], Math.round(8 + 16 * k), { spd: 30 + 40 * k, up: 18, life: 0.5 });
        V.shake = Math.max(V.shake, 0.22 + 0.4 * k); V.hitStop(0.03 + 0.05 * k);
        flash(0.16 + 0.44 * k, 300 + 200 * k); quake(2 + 9 * k, 300 + 160 * k); buzz(20 + 40 * k);
      }
      if (!lastOne) { B.kingStep(-step, true); if (kim && !kim.dead) for (var s2 = 0; s2 < step; s2++) B.kimTo(P.gx, B.king.y + 5, 0.14); camTo(P.gx + 0.5, B.king.y + 3.5, 1.2 + 0.1 * k, 0.3, land() ? 0.62 : 0.5); }
    }
    if (lastOne) { S.caps.push(hero.tag + ': ' + T.shout + '!'); pr.done = true; pr = null; S.prompts[S.prompts.length - 1].how = 'tap'; at(0.12, throwIn); }
  }
  function svOff() { if (sv) { sv.close(); sv = null; } }
  function throwIn() {      // 「다!」: 왕이 문 안으로 밀려난다. 투구 문이 한 뼘 열린다. 우리에게는 등만 보인다. 맹주가 따라 들어간다. 그리고 문 옆의 킹태곤만 고개를 든다
    var ka = kingAt(); fx.auraTo = 0; fx.mistTo = 0; B.want = 0; hush = true; if (ka) fx.kback = { t0: bt, dur: 1.9, x: ka.x, y: ka.y }; if (B.king) { B.kingStep(-1, true); B.fade(B.king, 0.04); }
    A('boom'); A('ult'); flash(0.85, 900); quake(12, 700); if (!cm && V) { V.shake = Math.max(V.shake, 0.8); V.rings.push({ x: P.gx + 0.5, y: P.top + 3, t: 0, dur: 0.7, c: '#ffffff', r: 90 }); }
    camTo(P.gx + 0.5, P.top + 6, 1.22, 0.9, land() ? 0.62 : 0.5);
    at(0.9, function () { if (B) B.fadeFoes(); AA('prWind'); });      // 어스름이 왕을 따라 문 안으로 빨려 들어간다
    at(1.7, function () { svOff(); fx.eyesTo = 0; kimGoal = { x: P.gx, y: P.top + 3, dur: 0.24, cb: function () { at(0.12, function () { if (B) { B.kimGone(); A('dark'); } }); } }; kimT = 0; });
    at(2.9, function () { gateTo = 0.3; AA('prDoor'); if (!short) gather(); });
    if (short) return at(3.6, promise);
    at(3.6, function () { var a = B.anc.sha; arc('look'); closeUp(a.x - 0.2, a.y + 0.4, 0.6, 3.1); });
    at(4.5, function () { if (!B) return; B.look = 'sha'; S.looked = true; });      // 말이 없다
    at(6.4, function () { B.look = ''; promise(); });
  }
  function gather() { B.kneelTo = 0.6; resee(B.stand(function (i, c) { return c === 'sha' ? [P.gx + 5, P.top + 7] : [P.gx - 9 + i * 2, P.lineY - 4]; })); }      // 문 앞으로 모인다. 킹태곤이 문에 가장 가깝다
  function resee(ids) { ids.forEach(function (id) { var u = B.sim.byId[id]; if (u && V) V.vu[id] = V.mkVu(u, true); }); }

  function promise() {
    arc('promise'); mute(); svOff(); overOn('half', 1); gateTo = 0.55; var G = [0.86, 0.68, 0.5, 0.32, 0.14];
    talk(T.promise.map(function (l, i) { return [l[0], l[1], function () { if (over) over.v = G[i]; AA('prDoor'); arc('gap' + (i + 1)); }, short ? 2700 : P.promise]; }), function () { mute(); if (over) over.v = 0; AA('prShut'); quake(6, 500); buzz([60, 30, 60]); at(short ? 0.5 : 1.1, function () { overOff(); sealStart(); }); });
  }

  function sealStart() {
    failAt('seal'); mute(); svOff(); arc('seal'); overOff(); gateC = Math.max(gateC, 0.55); gateTo = gateC; B.kneel = 0.25; B.kneelTo = 0;
    resee(B.stand(function (i) { return [P.gx - 9 + i * 2, P.top + 9 + Math.round(Math.abs(i - 4.5) * 0.5)]; }));      // 다친 몸으로 문 앞에 늘어섰다
    seal.on = true; seal.riseT = bt; beat(); A('holy'); A('swell'); camSet(P.gx + 0.5, P.top + 5, land() ? 1 : 1.1, land() ? 0.6 : 0.5); if (land()) camTo(P.gx + 0.5, P.top - 5, 1, 1.6, 0.4); else camTo(P.gx + 0.5, P.top - 1, 1, 1.6, 0.42);
    at(seal.riseDur + 0.1, function () { seal.linesT = bt; A('swoosh'); beat(); });
    if (short) at(seal.riseDur + 0.5, function () { seal.auto = true; });
    else at(seal.riseDur + 1.1, function () { prompt('ring', T.ringHint, T.ring, true, function () {}, T.ringWait); });      // 줄다리기 단추
  }
  function lock() {
    seal.lockT = bt; seal.lock = 0; seal.ring = 1; gateC = gateTo = 1; S.tower = true; arc('lock');
    slowFor(P.slow.lock, 0.9);      // 고리가 잠기는 순간
    if (pr && pr.k === 'ring') resolve('tug');
    buzz([70, 40, 160]); seal.pull = 0; seal.slip = false;
    A('mon_bell'); A('boom'); flash(1, 1100); quake(6, 500); if (!cm && V) V.shake = Math.max(V.shake, 0.5); for (var i = 0; i < 10; i++) (function (i) { at(0.2 + i * 0.07, function () { AA('prStar', i); }); })(i);
    B.shutAt(1); B.fadeFoes(); if (V && !cm) V.rings.push({ x: P.gx + 0.5, y: P.top + 2, t: 0, dur: 1, c: '#fff6d8', r: 150 });
    if (short) return at(2.4, afterBattle);
    at(2.2, function () { say('mon', T.mon); });
    at(6, afterBattle);
  }

  function plan() {
    var F = FO(), K = short ? P.kingAtShort : P.kingAt, x1 = P.gx - Math.floor(P.beamW / 2);
    arc('hold');
    if (K > 0) { camTo(P.gx + 0.5, P.top + 14, 1, 2); return at(Math.max(1.5, K), kingOut); }      // 시험: 왕을 일찍 부른다
    if (short) {
      camTo(P.gx + 0.5, P.top + 14, 1, 2); at(2.4, function () { arc('charge'); say('', T.glow); }); at(3, function () { beamCharge(x1, P.beamW, 1.6); });
      at(4.6, function () { arc('beam'); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.45); }); at(6.6, function () { arc('gap'); closeUp(P.gx, P.lineY + 2.5, 0.6, 1.2); });
      at(8, function () { var q = ancAt('inf'); closeUp(q.x, q.y + 1, 0.5, 1.6); say('inf', T.infHurt); }); return at(10.6, function () { B.closeRanks(); kingOut(); });
    }
    camTo(7.5, P.top + 15, 1, 3);
    bat(2.6, function () { say('inf', T.inf); ultSoon('inf', 0.6); var q = ancAt('inf'); closeUp(q.x + 0.5, q.y, 1.2, 1.45); });
    bat(7.6, function () { mute(); camTo(14.5, P.top + 15, 1.05, 2.4); });
    bat(9.6, function () { say('mar', T.mar); ultSoon('mar', 0.5); });
    bat(13.4, function () { mute(); mid(1.6); volley(''); });
    bat(17.6, function () { askSwap(0, flood); });
    function flood() {      // 어스름이 산처럼 부푼다. 큰 것 셋. 썽기원이 옆을 친다
      arc('flood'); B.surge(18, F.flood[0]); far(2.4); AA('prHorde', false);
      bat(1.8, function () { bigs(); say('cav', T.cav); });
      bat(4.6, function () { mute(); var q = ancAt('cav'); closeUp(q.x + 2, q.y - 2, 0.7, 1.25); });
      bat(5.4, function () { arc('ride'); ride(); });
      bat(9.8, function () { B.surge(20, F.flood[1]); far(1.4); B.back = Math.max(B.back, 1); });
      bat(11.2, function () { say('arc', T.arc); ultSoon('arc', 0.4); });
      bat(14.6, function () { mute(); B.surge(20, F.flood[2]); B.back = 2; B.bend = 1; });
      bat(17.4, function () { arc('ram'); ram(); });      // 큰 것들이 왼쪽 줄을 들이받는다
      bat(20.8, function () { B.back = 3; askSwap(1, beamAct); });
    }
    function beamAct() {
      if (V) B.refill(V.time, 1.2);      // 물러난 자리가 비어 보이지 않게
      arc('charge'); say('', T.glow); if (land()) camTo(P.gx + 0.5, P.top + 6, 1, 1); else mid(0.8);
      at(1.6, function () { beamCharge(x1, P.beamW, 2.6); });
      at(4.2, function () { arc('beam'); if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.45); });
      at(6.6, function () { arc('gap'); closeUp(P.gx, P.lineY + 2.5, 0.8, 1.2); });      // 가운데 줄이 통째로 비었다 (글 없이)
      at(9, function () { var q = ancAt('inf'); closeUp(q.x, q.y + 1, 0.7, 1.7); });
      at(9.8, function () { say('inf', T.infHurt); });
      at(13.4, nowAct);
    }
    function nowAct() {
      arc('trade'); mute(); bgm('boss'); B.open = true; ultHold = false; B.surge(18, F.trade); mid(1.2); if (land()) camTo(P.gx + 0.5, P.top + 13, 1, 1);
      at(0.9, function () { B.closeRanks(); });
      at(2, function () { arc('now'); say('fly', T.nowTap); });
      at(4.4, function () { prompt('now', T.nowHint, T.now, false, function () { arc('reel'); B.guardOn = false; mute(); volley('tap'); starAll(1.35); B.want = F.reel; B.back = 0; B.bend = 0; flash(0.3, 700); far(1.2); at(2.6, function () { starAll(0.8); crowd(6, 2.4); }); bat(6.6, kingOut); }, T.nowWait); B.guardOn = true; });
    }
  }

  function ride() { var a = B.anc.cav; if (!a) return; fx.ride = { x: a.x, y: P.lineY - 4, to: P.gx + 7, t: 0, n: 0 }; follow = { id: a.id, z: 1.25, f: land() ? 0.6 : 0.46 }; a.order = null; a.holdT = 1e9; a.busy = 1e6; A('charge'); }
  function rideTick(dt) {
    var r = fx.ride, a = B && B.anc.cav, sim = B && B.sim; if (!r || !a) return; r.t -= dt; if (r.t > 0) return; r.t = 0.075; r.x++; r.n++;
    var hit = []; sim.units.slice().forEach(function (u) { if (!u.dead && u.pro === 'foe' && Math.abs(u.x - r.x) <= 1 && Math.abs(u.y - r.y) <= 1) { hit.push({ x: u.x, y: u.y, spr: u.sprite, pal: u.pal }); B.fade(u, 0.04); B.kills++; } }); fling(hit, 0.8, 1.1, true, 0.6);
    var p = sim.freeNear(r.x, r.y, 'foot', 2); if (p) { a.order = null; a.face = 1; sim.moveTo(a, p.x, p.y); sim.emit({ t: 'move', id: a.id, x: p.x, y: p.y, dur: 0.085 }); if (V && !cm) V.burst(p.x, p.y + 0.4, ['#b9a58a', '#8f7dff', '#e8bb45'], 5, { spd: 30, up: 12, life: 0.4 }); } if (hit.length) { A('hit'); quake(4, 200); } if (r.n % 3 === 0) A('charge');
    if (r.x >= r.to) { fx.ride = null; a.busy = 0; arc('fall'); var h = hurtOne('cav', 2, 2, 'horse'); A('boom'); quake(9, 600); flash(0.14, 300); buzz([50, 20, 90]); if (V && !cm) { V.shake = Math.max(V.shake, 0.7); V.hitStop(0.1); } if (h) a.away = { x: a.x, y: a.y, until: B.sim.t + 3.4 }; at(1.6, function () { follow = null; }); }
  }
  function ram() {
    hurtOne('pike', -1, 2); hurtOne('mar', 1, 2); var m = B.maul(P.gx - 5, 0.5), q = ancAt('mar'); S.beams.push({ sol: m.sol, rear: m.rear.length, foe: 0, anc: 2, maul: true });
    if (V && !cm) { m.spots.forEach(function (o) { blood(o.x, o.y, 6); }); m.rear.forEach(function (o, n) { if (n % 2 === 0) V.burst(o.x, o.y, ['#3a2a48', '#8a7f98', '#c8323c'], 4, { spd: 22, up: 20, life: 0.9 }); }); fling(m.rear, -1, 0.8); V.shake = Math.max(V.shake, 0.6); quake(7, 500); }
    A('quakeHit'); A('boom'); closeUp(q.x - 1, q.y + 1.6, 0.5, 1.5);
  }
  var ema = 0, qualT = 0, pdt = 0, pev = [];
  function battleTick(now) {
    if (closed) return;
    raf = requestAnimationFrame(battleTick);
    var raw = now - last, dt = Math.max(0, Math.min(0.05, raw / 1000)); last = now;
    if (document.hidden) return;
    guard(function () {
      failAt('battle');

      ema = ema ? ema * 0.92 + Math.min(120, raw) * 0.08 : raw;
      if (P.adapt && bt > 1.2 && bt - qualT > 1.4 && ema > 27 && S.qual < 4) { S.qual++; qualT = bt; ema = 19; if (S.qual === 1) V.lowFx = true; else if (S.qual < 4) fit(); }
      bt += dt; S.t = bt; S.frames++; S.frameAt = performance.now();
      var p0 = performance.now(), i;

      var tw = bt < slowEnd ? slowK : 1; tk += (tw - tk) * Math.min(1, dt / 0.1); if (tw === 1 && tk > 0.985) tk = 1; S.slow = tk;
      fx.dim += (fx.dimTo - fx.dim) * Math.min(1, dt / 0.25);
      fx.eyes += (fx.eyesTo - fx.eyes) * Math.min(1, dt / 0.7); fx.mist += (fx.mistTo - fx.mist) * Math.min(1, dt / 0.9); fx.aura += (fx.auraTo - fx.aura) * Math.min(1, dt / 0.35);
      for (i = 0; i < 10; i++) stars[i] += (starTo[i] - stars[i]) * Math.min(1, dt / 0.3);
      if (B) { B.flagUp += (flagTo - B.flagUp) * Math.min(1, dt / 0.16); B.tired += (B.tiredTo - B.tired) * Math.min(1, dt / 0.6); B.kneel += (B.kneelTo - B.kneel) * Math.min(1, dt / 0.35); for (i = 0; i < 10; i++) B.fl[i] += (B.flTo[i] - B.fl[i]) * Math.min(1, dt / (B.flTo[i] ? 0.12 : 0.3)); if (B.tiredTo && (pantT -= dt) < 0) { pantT = 1.5; AA('prPant'); } B.want0 = S.qual >= 4 ? 0.66 : 1; }
      tossTick(dt * tk); if (fx.sweep) sweepTick(); if (fx.ride) rideTick(dt); for (var bl = blasts.length - 1; bl >= 0; bl--) if (bt - blasts[bl].t > 1) blasts.splice(bl, 1);
      if (pouring && B) { marchT -= dt; if (marchT <= 0) { marchT = 0.17; B.march(0.19); } }
      if (!rallyOn && !B.frozen) B.step(dt * tk);      // 연설을 하는 동안 · 왕이 나온 뒤로는 엔진이 서 있다

      if (seq.length) { seq.sort(function (a, b) { return a[0] - b[0]; }); while (seq.length && bt >= seq[0][0] && B) { seq.shift()[1](); beat(); } }
      if (!B) return;
      if (pr && pr.hollow && pr.hollow.n > 0 && (pr.hollow.n >= P.hollowN || bt - pr.hollow.t > P.hollow)) resolve('hollow');      // 셋째: 멈춤이 아니라 장면이다

      if (!B.frozen) for (i = volT.length - 1; i >= 0; i--) if (bt >= volT[i][0]) { B.ult(volT[i][1]); volT.splice(i, 1); }
      if (bt >= ultAt && !hush && !ultHold && !rallyOn && !B.frozen) { ultAt = bt + (short ? 2.6 : 2.2); B.ult(LINE[Math.floor(bt * 7.3) % LINE.length]); }
      if (kimGoal) { kimT -= dt; if (kimT <= 0) { kimT = kimGoal.dur; if (B.frozen && !rallyOn) AA('prFoot'); if (V && !cm && B.kim && !B.kim.dead) V.burst(B.kim.x, B.kim.y, ['#fff6d0', '#f6cf57'], 3, { spd: 14, up: 10, life: 0.4 }); var kg = kimGoal; if (B.kimTo(kg.x, kg.y, kg.dur)) { kimGoal = null; if (kg.cb) kg.cb(); } } }

      if (seal.on) {
        seal.rise = cl((bt - seal.riseT) / seal.riseDur); seal.lines = seal.linesT < 0 ? 0 : cl((bt - seal.linesT) / 0.7);
        if (seal.lock < 0) {
          var rv = pr && pr.k === 'ring' ? tugTick(dt) : seal.ring, st;      // 줄다리기: 잇달아 누르는 만큼 내려오고, 쉬면 다시 올라간다 (문짝도 다시 벌어진다)
          seal.pull = pr && pr.k === 'ring' ? pr.pull : 0; seal.slip = !!(pr && pr.k === 'ring' && pr.slip);
          if (seal.auto) rv = Math.min(1, seal.ring + dt / 1.6);
          if (rv !== seal.ring) { seal.ring = rv; gateC = gateTo = 0.55 + 0.45 * rv; B.gate = gateC; st = 0; while (st < 10 && ringP(st, seal) >= 0.999) st++; if (st !== gateT) { if (st > gateT) { A('walkStone'); AA('prStar', st - 1); seal.hit = { i: st - 1, t: V ? V.time : 0 }; if (V && !cm) V.shake = Math.max(V.shake, 0.18); buzz(18); } gateT = st; beat(); } }      // 고리 하나가 감길 때마다 철컥
          if (seal.ring >= 1) lock();
        } else seal.lock = bt - seal.lockT;
      } else if (gateC !== gateTo) gateC += (gateTo - gateC) * Math.min(1, dt / 0.8);
      var evs = B.sim.drain(); handle(evs);
      var lv = B.live('ally') + B.live('enemy'); if (lv > S.peak) S.peak = lv;
      var p1 = performance.now();
      pdt += dt; if (evs.length) pev = pev.concat(evs); if (S.frames % P.every) return; paint(pdt, pev); pdt = 0; pev = [];
      var p2 = performance.now(); S.simMs += p1 - p0; S.drawMs += p2 - p1; if (p1 - p0 > S.simMax) S.simMax = p1 - p0; if (p2 - p1 > S.drawMax) S.drawMax = p2 - p1;      // 싸움과 그림에 든 시간 (DS.prologueInfo 로 읽는다)
    });
  }

  function talk(lines, next) {
    var n = 0; tapEl.hidden = false;
    (function one() {
      if (n >= lines.length) { cardNext = null; tapEl.hidden = true; return next(); }
      var l = lines[n++]; if (l[2]) l[2](); say(l[0], l[1]); cardAt = performance.now();
      var t = stall('card') ? 0 : later(function () { if (cardNext === go) go(); }, l[3] || P.cardCalm);
      var go = function () { clearTimeout(t); cardNext = null; one(); };
      cardNext = go;
    })();
  }


  var RSHOT = ['kim', 'gate', 'rear', 'pair', 'line', 'kim2'];
  function rallyShot(k) {
    var kx = P.gx + 0.5, ky = P.lineY - 3, my = ++shotN, f = land() ? 0.62 : 0.5;
    if (k === 'kim') camTo(kx, ky + 0.6, 1.5, 0.6, f);
    else if (k === 'gate') { camTo(kx, P.top + 9, 1.05, 0.9, f); AA('prLow'); quake(2, 320); fx.eyesTo = 0.24; }      // 문 안이 한 번 꿈틀한다: 눈이 몇 켜진다
    else if (k === 'rear') camTo(kx, P.lineY + 7, land() ? 1 : 0.95, 1, f);
    else if (k === 'pair') {      // 병사 둘이 서로를 본다
      var L = B.sol.filter(function (u) { return u.cls === 'cle' && u.y === P.lineY + 2; }).sort(function (a, b) { return a.x - b.x; }); if (L.length < 2) return camTo(kx, P.lineY + 2, 1.6, 0.8, f);
      camTo(L[0].x + 1, L[0].y + 0.4, land() ? 2 : 2.7, 1.1, f); L[0].face = -1; L[1].face = 1; at(1.3, function () { if (shotN === my) L[0].face = 1; }); at(2, function () { if (shotN === my) L[1].face = -1; }); at(3, function () { if (shotN === my && V) [L[0], L[1]].forEach(function (u) { var v = V.vu[u.id]; if (v) v.lunge = { dx: u.face * 0.3, dy: 0.2, t: 0 }; }); });
    } else if (k === 'line') { camTo(5.5, P.lineY + 1.5, 1.5, 0.7, f); at(0.8, function () { if (shotN === my) camTo(17.5, P.lineY + 1.5, 1.5, 4.2, f); }); }      // 줄을 따라 훑는다 (그사이 다음 줄로 넘어갔으면 그만둔다)
    else camTo(kx, ky + 0.6, 1.7, 0.6, f);
  }

  function answer(i) {
    var my = shotN, L = T.crowd[i], k = i - 1, d = i === 3 ? 3 : 2.3; if (!L) return;
    at(d, function () { if (shotN !== my || !rallyOn) return; rearCam(0.5); flagTo = 0.3 + 0.12 * k; crowd(2.5 + k, 2.4); crowdSay(L, 2.2); quake(1 + k, 420); });
    at(d + 0.9, function () { if (shotN === my && rallyOn) AA('prCrowd', 0.5 + 0.16 * k); });
  }
  function rallyLines() { return T.rally.map(function (t, i) { return ['kim', t, cm ? null : function () { rallyShot(RSHOT[i] || 'kim'); answer(i); }, cm ? P.cardCalm : P.rallyLine * (P.breath || 1)]; }); }
  function rally() {
    var kx = P.gx + 0.5;
    arc('rally'); kimMark = true; AA('prWind');
    camSet(kx, P.lineY + 11, land() ? 1 : 1.1); camTo(kx, P.lineY - 1.5, land() ? 1 : 1.2, 3.2, land() ? 0.62 : 0.5);      // 뒤에서 기다리는 사람들부터 줄 앞의 맹주까지 훑어 올라간다
    at(3, function () { talk(rallyLines(), askFlag); });
  }

  function askFlag() {
    shotN++; mute(); arc('flag'); flagTo = 0.05; if (land()) camTo(P.gx + 0.5, P.lineY + 1, 1, 0.9); else camTo(P.gx + 0.5, P.top + 10, 0.66, 1.2, 0.42);
    at(1.2, function () { prompt('flag', T.flagHint, T.flag, false, flagsUp, T.flagWait); });
  }
  function flagsUp() {
    arc('flagup'); S.caps.push(hero.tag + ': ' + T.flag); AA('prHorn'); buzz([30, 20, 30, 20, 60]); if (land()) camTo(P.gx + 0.5, P.top + 8, 1, 2.2, 0.4);
    LINE.forEach(function (c, i) { at(0.25 + i * 0.16, function () { if (!B) return; B.flTo[i] = 1; starTo[i] = 0.95; stars[i] = 1.5; AA('prStar', i); AA('prDrum', i); if (V && !cm) { V.rings.push({ x: B.anc[c].x + 0.5, y: B.anc[c].y + 0.5, t: 0, dur: 0.6, c: DS.FLAG[c] || '#f6cf57', r: 20 }); quake(1.5 + i * 0.3, 160); } }); });
    at(1.9, function () { flagTo = 1; crowd(7, 3.4); crowdSay(T.crowd.roar, 2); quake(6, 700); buzz(40); ['inf', 'cav', 'arc'].forEach(function (c, i) { later(function () { banner(T.roar, DS.FLAG[c]); }, 120 + i * 170); }); });
    at(2.9, function () { if (V) V.cheer = V.time; AA('prCrowd', 1.2); quake(4, 420); });
    at(5.2, goStart);
  }

  function goStart() {
    failAt('battle0');
    var kx = P.gx + 0.5, f = land() ? 0.62 : 0.5, L = short ? P.pourShort : P.pour, t0 = short ? 0.2 : 6.6, gap = short ? 0.6 : 1.5, tn = t0 + L.length * gap;
    mute(); cut.innerHTML = ''; bubs = []; shotN++; arc('start'); phase('battle'); B.crowd = null; flagTo = 0.75; if (pr) { pr.done = true; pr = null; doBox.hidden = true; } if (short) { for (var z = 0; z < 10; z++) { B.fl[z] = B.flTo[z] = 1; stars[z] = starTo[z] = 0.8; } }
    fx.dimTo = 0.5; fx.eyesTo = 1; fx.mistTo = 0.55; AA('prLow'); quake(3, 600);
    camTo(kx, P.top + 5, 1.35, 0.9, f);
    if (!short) { at(1.6, function () { duskSay(T.dusk[0], 2.2, false); }); at(4.2, function () { duskSay(T.dusk[1], 2.2, true); flash(0.18, 500); }); }
    at(t0, function () { say('', T.come); pouring = true; fx.dimTo = 0.2; camTo(kx, P.top + 12, land() ? 1 : 0.86, (L.length + 0.4) * gap, f); });      // 카메라가 천천히 물러나며 불어나는 무리를 다 보여 준다
    L.forEach(function (n, i) { at(t0 + i * gap, function () { if (!B) return; B.pour(n); fx.mistTo = 0.55 + 0.45 * (i + 1) / L.length; A('walkStone'); AA(i % 2 ? 'prLow' : 'prHorde', false); quake(3 + 2 * i, 620); if (V && !cm) V.shake = Math.max(V.shake, 0.15 + 0.1 * i); if (i === L.length - 1) { var bg = B.spawn(null, BIGS[0]); if (bg) { bg.busy = 1e6; B.horde.push({ u: bg, i: 99, x: bg.x, y: bg.y }); } A('bossIn'); } }); });
    at(Math.max(0.1, tn - 1.2), function () { kimGoal = { x: B.kimPost.x, y: B.kimPost.y, dur: 0.11, cb: function () { kimMark = false; } }; kimT = 0; });      // 맹주는 줄을 지나 앞줄과 뒷줄 사이로 돌아가 지켜본다
    at(tn + 0.5, function () { mute(); camTo(kx, P.lineY - 3, 1.15, 0.3, f); fx.dimTo = 0; });
    at(tn + 0.95, slam);
  }
  function goBand(on) { goEl.querySelector('b').textContent = T.go; goEl.hidden = !on; goEl.classList.remove('on'); if (on) { void goEl.offsetWidth; goEl.classList.add('on'); } }
  function slam() {
    mute(); S.caps.push(hero.tag + ': ' + T.go); arc('go');
    pouring = false; rallyOn = false; B.begin(); fx.mistTo = 0.35; fx.eyesTo = 0.4;
    goBand(true); later(function () { goEl.hidden = true; }, 1750);
    bgm('boss'); A('slam'); A('thunderBig'); A('shieldUp'); AA('prCrowd', 1.3); AA('prDrum', 9);
    flash(0.5, 520); quake(9, 560); buzz([50, 30, 110]);
    if (!cm && V) { V.shake = Math.max(V.shake, 0.7); V.hitStop(0.08); V.cheer = V.time; V.rings.push({ x: P.gx + 0.5, y: P.lineY - 1, t: 0, dur: 0.6, c: '#f6cf57', r: 110 }); }
    plan();
  }
  function startBattle() {
    failAt('battle0');
    hideCard(); filmOff(); phase(P.rally && !short ? 'rally' : 'battle');
    if (!B) build();
    veil.classList.remove('on');
    last = performance.now(); bt = 0; rallyOn = true;
    if (short) { camSet(P.gx + 0.5, P.top + 8, 1); goStart(); } else if (P.rally) { bgm('dark'); rally(); } else goStart();
    paint(0, []);
    S.frameAt = performance.now();      // 첫 그림을 기다리는 시간에 앞의 장면을 더하지 않는다.
    raf = requestAnimationFrame(battleTick);
  }

  function stillBattle() {
    failAt('battle0');
    hideCard(); filmOff(); phase(P.rally ? 'rally' : 'battle');
    if (!B) build();
    var i;

    function resync() { V.vu = {}; B.sim.units.forEach(function (u) { if (!u.dead) V.vu[u.id] = V.mkVu(u, true); }); V.parts = []; V.floats = []; V.projs = []; V.hfx = null; V.lines = []; V.rings = []; V.shapes = []; V.tele = {}; V.shake = 0; V.flashA = 0; }
    function still() { if (!V) return; B.sim.drain(); resync(); aim(); V.frame(0, []); drawOver(); }
    stillFn = still;
    function redraw() { if (closed || !V) return; if (V.W !== cv.clientWidth || V.H !== cv.clientHeight) { fit(); still(); } timers.push(setTimeout(function () { guard(redraw); }, 400)); }
    function put(u, x, y) { var o = B.sim.at(x, y); if (o && o !== u && !o.dead) { if (o.side === 'enemy') B.fade(o, 0.1); else { var p = B.sim.freeNear(x, y + 2, 'foot', 6); if (p) B.sim.moveTo(o, p.x, p.y); } } B.sim.moveTo(u, x, y); }
    function duskStill() {      // 문 안의 눈과 말주머니, 앞마당을 메운 무리 (멈춘 한 장)
      B.flagUp = 1; for (i = 0; i < 10; i++) { B.fl[i] = B.flTo[i] = 1; stars[i] = 0.9; } fx.eyes = 1; fx.mist = 0.8; P.pour.forEach(function (n) { B.pour(n); for (var q = 0; q < 14; q++) B.march(0); }); for (var z = 0; z < 20; z++) B.march(0);
      bubble(P.gx, P.top + 2.4, T.dusk[1], { dark: true, big: true }); camSet(P.gx + 0.5, P.top + 11, 1, 0.5); still(); AA('prHorde', false);
    }
    function first() {
      bubs = []; fx.eyes = 0.4; fx.mist = 0.35;
      phase('battle'); arc('start'); B.begin(); kimMark = false; if (B.kim && !B.kim.dead) put(B.kim, B.kimPost.x, B.kimPost.y);
      bgm('boss');
      for (i = 0; i < 120; i++) B.step(0.05);
      B.spawn(null, BIGS[0]); for (i = 0; i < 20; i++) B.step(0.05);
      B.count(B.sim.drain()); S.peak = B.live('ally') + B.live('enemy');
      camSet(11.5, P.top + 12, 1.1); still();
      arc('hold'); talk(script(), hollowStill);
      if (P.rally) { goBand(true); S.caps.push(hero.tag + ': ' + T.go); A('slam'); }      // 「막아라!」 띠는 멈춘 채로 떠 있다가 다음 줄에서 걷힌다
    }
    var F = FO(), x1 = P.gx - Math.floor(P.beamW / 2);
    function run(n) { for (var q = 0; q < n; q++) B.step(0.05); B.count(B.sim.drain()); var lv = B.live('ally') + B.live('enemy'); if (lv > S.peak) S.peak = lv; }
    function floodStill() {      // 어스름이 쏟아진다: 멀리서 본 한 장
      arc('flood'); B.surge(44, F.flood[2]); for (var q = 0; q < 3; q++) B.spawn(null, BIGS[q]); B.back = 2; run(60);
      if (land()) camSet(P.gx + 0.5, P.top + 17, 1); else camSet(P.gx + 0.5, P.top + 16, 0.66, 0.5); still();
    }
    function chargeStill() { arc('charge'); fx.charge = { x0: x1, w: P.beamW, t0: 0, dur: 1 }; fx.dim = 1; if (land()) camSet(P.gx + 0.5, P.top + 8, 1); still(); A('darkWave'); }      // 문 안에 빛이 모인다: 어두워진 한 장 (깜박이지 않는다)
    function beamStill() {      // 빛줄기가 지나간 뒤: 가운데 줄이 통째로 비었다
      arc('beam'); fx.charge = null; fx.dim = 0;
      var r = B.beam(x1, P.beamW); S.beams.push({ sol: r.sol, rear: r.rear.length, foe: r.foe, anc: r.anc.length }); B.open = false; fling(r.rear, 0, 1); r.spots.forEach(function (q, i) { lay(DS.lookName(LINE[i % LINE.length], DS.tierOfL(P.L.sol)), q.x * 16 + 8, q.y * 16 + 13, i % 2 ? 1.4 : -1.4); }); run(4); arc('gap');
      camSet(P.gx + 0.5, P.lineY + 2.5, 0.94, land() ? 0.6 : 0.46); still(); A('boom');
    }
    function infStill() { var q = ancAt('inf'); camSet(q.x + 0.5, q.y + 1, 1.7, land() ? 0.6 : 0.46); still(); }
    function kingStill() {      // 어스름이 길을 비키고 왕이 서 있다
      arc('king'); bgm(null); B.closeRanks(); B.refill(0, 0); B.open = true; B.want = F.king; run(30); B.part(); for (var z = 0; z < 40; z++) B.march(0);
      B.flFell = 1; B.kingOut(); B.kingStep(6, false); fx.aura = 1.1; fx.mist = 0.6; for (z = 0; z < 10; z++) { B.fl[z] = B.flTo[z] = 0; stars[z] = 0.14; }
      LINE.forEach(function (c, k) { if (!B.wound[c]) B.hurt(c, k < 5 ? -1 : 1, 2); });      // 열 사람 모두 그 싸움에서 크게 다쳤다
      camSet(P.gx + 0.5, P.top + 11, 1.1, 0.5); still();
    }
    function sweepStill() {      // 왕의 빛줄기가 지나간 뒤: 뒤에는 아무도 서 있지 않다. 맹주가 선 둘레만 하얗다
      arc('sweep'); bubs = []; B.holeAt = B.kim ? { x: B.kim.x * 16 + 8, y: B.kim.y * 16 + 12 } : null; var r = B.sweepTo(P.mw); burnTo(P.mw); fling(r, 0, 1); S.beams.push({ sweep: true, sol: 0, rear: r.length, foe: 0, anc: 0 }); B.sim.units.forEach(function (u) { if (u.pro === 'sol' && u.dead && !u.laid) { u.laid = 1; } }); B.count(B.sim.drain());
      camSet(P.gx + 0.5, P.lineY + 8, land() ? 1 : 0.95, land() ? 0.62 : 0.5); still(); A('boom');
    }
    function facing() { mute(); kimMark = true; if (B.kim && !B.kim.dead) put(B.kim, P.gx, B.king ? B.king.y + 5 : P.top + 12); camSet(P.gx + 0.5, P.top + 13, 0.86, 0.5); still(); }      // 왕과 맹주, 그 뒤에 무릎 꿇은 선대들까지 한 장에
    function script() { return [['', T.come], ['inf', T.inf, function () { goEl.hidden = true; }], ['cav', T.cav, floodStill], ['', T.glow, chargeStill], ['', T.beamStill, beamStill], ['inf', T.infHurt, infStill], ['', T.king, kingStill], ['arc', T.arcMiss], ['', T.sweepStill, sweepStill]]; }
    function hollowStill() {      // 「대열 정비!」를 눌러도 아무도 안 나온다 (한 번 누르면 4초 뒤에, 또는 두 번 더 누르면 넘어간다)
      mute(); arc('kneel'); arc('hollow'); B.kneel = B.kneelTo = 1; resee(B.stand(function (i) { return [P.gx - 9 + i * 2, P.lineY]; })); camSet(P.gx + 0.5, P.lineY + 1.5, land() ? 1 : 1.2, 0.46); still();
      var p = prompt('swap', T.swapHint, T.swap, false, function () { arc('empty'); bubs = []; camSet(P.gx + 0.5, P.lineY + 8, land() ? 1 : 0.95, land() ? 0.62 : 0.5); still(); talk([['cle', T.rearGone], ['kim', T.kimGo, facing]], shoveStill); }, T.swapWait); p.hollow = { n: 0, t: 0 };
      (function wait() { if (pr !== p) return; if (p.hollow.n > 0 && !p.hollow.at) p.hollow.at = performance.now(); if (p.hollow.n >= P.hollowN || (p.hollow.at && performance.now() - p.hollow.at > P.hollow * 1000)) return resolve('hollow'); later(wait, 200); })();
    }
    function shoveStill() {
      mute(); arc('shove'); S.prompts.push({ k: 'shove', how: '' }); pr = { k: 'shove', ext: true, done: false, inputAt: performance.now() };
      sv = DS.seven(root, [T.shout], { n: hero.tag, c: 'kim', col: '#f6cf57' }, function () {
        failAt('seal');
        svOff(); arc('promise'); overOn('half', 0.6); talk(T.promise.map(function (l, i) { return [l[0], l[1], function () { if (over) { over.v = over.g = [0.7, 0.6, 0.5, 0.36, 0.2][i]; overDraw(); } }]; }), function () {
          mute(); overOff();
          fx.eyes = 0; seal.on = true; seal.rise = 1; seal.lines = 1; seal.ring = 1; seal.lock = 9; gateC = gateTo = 1; S.tower = true; arc('seal'); arc('lock'); B.kneel = B.kneelTo = 0;
          B.stand(function (i) { return [P.gx - 9 + i * 2, P.top + 9 + Math.round(Math.abs(i - 4.5) * 0.5)]; }); B.shutAt(1); B.fadeFoes();
          if (land()) camSet(P.gx + 0.5, P.top - 5, 1, 0.4); else camSet(P.gx + 0.5, P.top - 1, 1, 0.42); still();
          A('mon_bell'); say('mon', T.mon);
          later(afterBattle, 3600);
        });
      }, { line: T.shout, button: T.shove, hint: esc(T.shoveCalmHint), wait: hero.html(T.shoveWait), end: '!', keep: true, calm: true, cls: 'prol7 row', html: function (n) { return '<em class="prol-nm">' + esc(n) + '</em>'; }, face: function () { return faceOf('kim'); },
        onHit: function () { guard(function () { SYL_FULL.forEach(function (s) { S.syl.push(s); }); S.caps.push(hero.tag + ': ' + T.shout + '!'); pr = null; S.prompts[S.prompts.length - 1].how = 'tap'; fx.aura = 0; fx.mist = 0; B.fade(B.king, 0.1); B.kimGone(); B.fadeFoes(); B.want = 0; A('slam'); camSet(P.gx + 0.5, P.top + 6, 1.2, 0.5); still(); }); } });
    }
    fit(); veil.classList.remove('on'); redraw();
    if (P.rally) { bgm('dark'); arc('rally'); kimMark = true; camSet(P.gx + 0.5, P.lineY - 1.5, land() ? 1 : 1.2, land() ? 0.62 : 0.5); still(); talk(rallyLines().concat([['kim', T.flag, function () { for (i = 0; i < 10; i++) { B.fl[i] = B.flTo[i] = 1; stars[i] = 0.9; } B.flagUp = 1; if (land()) camSet(P.gx + 0.5, P.lineY, 1); else camSet(P.gx + 0.5, P.top + 16, 0.66, 0.5); still(); }], ['', T.duskName + ': ' + T.dusk.join(' '), duskStill]]), first); }
    else first();
  }

  function afterBattle() {
    if (S.ph !== 'battle') return;
    failAt('after');
    if (B) { S.wounds = Object.keys(B.wound); S.ancEnd = Object.keys(B.anc).filter(function (c) { return !B.anc[c].dead; }).length; }      // 싸움이 끝났을 때 살아 있는 선대 · 다친 선대 (시험이 본다)
    phase('shut'); mute(); svOff(); overOff(); doBox.hidden = true; pr = null; cut.innerHTML = ''; seq = []; kimGoal = null; bgm(null);
    veil.classList.add('on');
    later(function () {
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (V) { V.map = null; V.sim = null; V = null; } B = null; stillFn = null; bodies = null; burn = null; cv.hidden = true;      // 싸움은 여기서 놓아 준다 (뒤의 장면은 그림 한 장씩이다)
      cards(T.shut, short ? today : after, cm ? P.cardCalm : short ? 2400 : 4200);
    }, cm ? 300 : 1200);
  }

  function after() {
    failAt('after');
    phase('after'); hideCard();
    var box = document.createElement('div'), list = T.after, n = 0; box.className = 'prol-aft' + (cm ? ' calm' : ''); box.dataset.at = 'l';
    try { box.appendChild(afterArt()); } catch (x) { if (DS.DEBUG) throw x; }
    setPic('after', box); veil.classList.remove('on'); root.classList.add('pic');
    (function one() {
      if (n >= list.length) return days();
      box.dataset.at = ['l', 'r', 'mid'][n] || 'mid';      // 왼쪽 다섯 → 오른쪽 다섯 → 가운데
      var last = n === list.length - 1; showCard(list[n++], cm ? P.cardCalm + (last ? 0 : 1800) : last ? 5000 : 7000, one);
    })();
  }
  function setPic(k, node) { pic.innerHTML = ''; pic.dataset.k = k; if (node) pic.appendChild(node); pic.classList.remove('on'); void pic.offsetWidth; pic.classList.add('on'); }
  function clearPic() { hideCard(); root.classList.remove('pic'); pic.classList.remove('on'); pic.innerHTML = ''; }
  function days() { failAt('days'); clearPic(); phase('days'); play('days', T.days, years); }      // 23 날마다 왔다
  function years() { failAt('years'); hideCard(); phase('years'); play('years', T.years, today); }      // 24 이천 년
  function today() { failAt('last'); clearPic(); phase('last'); play('today', T.today, function () { A('ok'); end(false); }); }      // 25 오늘

  function nudge() {
    S.dog++; beat();
    if (cardNext) { var f = cardNext; guard(f); return; }
    switch (S.ph) {
      case 'sky': guard(ten); break;
      case 'ten': guard(cm ? stillBattle : startBattle); break;
      case 'rally': if (cm) end(false); else guard(goStart); break;      // 연설에서 섰다: 싸움을 연다 (멈춘 그림에서는 줄마다 스스로 넘어가니 여기까지 올 일이 없다)
      case 'battle': guard(afterBattle); break;
      case 'shut': guard(short ? today : after); break;
      case 'after': guard(days); break;
      case 'days': guard(years); break;
      case 'years': guard(today); break;
      default: end(false);
    }
  }
  function watch() {
    if (closed) return;
    timers.push(setTimeout(watch, 500));
    var now = performance.now();
    if (S.ph === 'name' || document.hidden) { S.beatAt = now; S.frameAt = now; S.beatBt = bt; return; }      // 이름을 적는 동안 · 창이 가려진 동안은 세지 않는다
    if (pr && !pr.done) {      // 손을 기다리는 동안: 지킴이도 시간 끝도 세지 않는다 (언제까지나 기다린다). 한동안 손이 없으면 안내 줄만 환해진다
      S.beatAt = now; S.beatBt = bt; S.frameAt = now;
      if (!pr.ext && !pr.nudged && pr.wait && now - pr.inputAt >= P.hintAt) { pr.nudged = true; hint.innerHTML = hero.html(pr.wait); doBox.classList.add('wait'); }
      return;
    }
    S.run += 500; if (S.run > P.cap) { S.capped = true; end(false); return; }      // 다 합쳐 이만큼을 넘으면 끝내고 창을 연다
    if ((S.ph === 'battle' || S.ph === 'rally') && raf) {
      if (S.frames !== S.dogF) { S.dogF = S.frames; if (bt - S.beatBt > P.dogBt) guard(nudge); }      // 그림은 도는데 대본이 서 있다
      else if (now - S.frameAt > P.dog) guard(nudge);      // 그림이 멈췄다
    } else if (now - S.beatAt > P.dog) guard(nudge);
  }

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
    S.hero = hero.tag; S.t0 = performance.now(); bgm(null);
    phase('sky'); veil.classList.add('on'); play('sky', T.sky, ten);

    later(function () {
      if (!B && S.ph === 'sky') { build(); BIGS.concat(['duskking']).forEach(function (id) { try { var u = DS.enemySpec(null, 1, { boss: id }); DS.spriteCanvas(u.sprite, u.pal, { hd: 1 }); } catch (x) {} }); paint(0, []); }
      AR.warm(fw, fh).forEach(function (f, i) { later(function () { if (S.ph === 'sky') f(); }, 500 + i * 260); });
    }, 90);
  }
  function ten() { failAt('ten'); hideCard(); phase('ten'); play('ten', T.ten, cm ? stillBattle : startBattle); }

  o.pro = { info: info, end: end, state: S, tap: tapCard, prompt: function () { return pr; }, redraw: function () { if (stillFn && V && B && !closed) { stillFn(); return true; } return false; }, film: function (T) { if (film && !cm) film.T = T; } };
  bgm('dark');
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (x) {}      // 뒤에 가려진 단추(새로 시작)에 글쇠가 가지 않게
  watch();
  if (opt.ask) nameStep(begin); else begin();
  function info() {
    var svi = sv ? sv.info() : null;
    var r = { ph: S.ph, hero: hero.tag, name: out.name, caps: S.caps.slice(), cards: S.cards.slice(), syl: S.syl.slice(), echo: S.echo.slice(), prompts: S.prompts.map(function (p) { return { k: p.k, how: p.how }; }), t: Math.round(bt * 10) / 10, mode: S.mode, calm: S.calm, replay: S.replay, peak: S.peak, frames: S.frames, err: S.err, simMs: S.simMs, drawMs: S.drawMs, simMax: S.simMax, drawMax: S.drawMax, qual: S.qual, dpr: V ? V.dpr : 0, dog: S.dog, capped: S.capped, tower: S.tower, skip: !!skipEl, sec: Math.round((performance.now() - S.t0) / 100) / 10, films: S.films.slice(), fframes: S.fframes, filmMs: S.filmMs,
      film: film ? { name: film.name, T: Math.round(film.T * 100) / 100, seg: film.seg, left: film.sc.left ? film.sc.left(film.T) : null, who: film.sc.who ? film.sc.who(film.T) : null } : null, over: over ? over.k : '', gapW: over && over.g != null ? Math.round(over.g * 100) / 100 : null,
      prompt: pr && !pr.done ? { k: pr.k, tug: !!pr.tug, v: pr.v || 0, multi: !!pr.multi, wait: pr.ext ? !!(svi && svi.wait) : !!pr.nudged, slip: !!pr.slip, taps: pr.taps || 0, ease: Math.round((pr.ease || 1) * 100) / 100, hollow: pr.hollow ? pr.hollow.n : null } : null, rally: rallyOn, go: !goEl.hidden, buzz: S.buzz, tugBack: S.tugBack, run: S.run, gate: Math.round(gateC * 1000) / 1000, seal: { on: seal.on, rise: seal.rise, ring: seal.ring, lines: seal.lines, lock: seal.lock >= 0, lit: seal.lock >= 0 ? 10 : Math.min(10, Math.floor(seal.ring * 10 + 0.98)) },
      arc: S.arc.slice(), beams: S.beams.slice(), slow: Math.round(S.slow * 100) / 100, slowN: S.slowN, wounds: S.wounds.slice(), ancEnd: S.ancEnd, swaps: S.swaps.slice(), hollow: S.hollow, missed: S.missed, looked: S.looked, stars: stars.map(function (x) { return Math.round(x * 100) / 100; }), pic: pic.dataset.k || '', fx: { dim: Math.round(fx.dim * 100) / 100, charge: !!fx.charge, beam: !!fx.beam, eyes: Math.round(fx.eyes * 100) / 100, mist: Math.round(fx.mist * 100) / 100, aura: Math.round(fx.aura * 100) / 100, orb: !!fx.orb, sweep: !!fx.sweep, ride: !!fx.ride, kback: !!fx.kback }, bubs: S.bubs.slice(), bubNow: bubs.length, toss: toss.length, bodies: bodies ? bodies.n : 0, drawErr: S.drawErr, flagUp: B ? Math.round(B.flagUp * 100) / 100 : 0, horde: B ? B.horde.length : 0, crowd: !!(B && B.crowd && V && V.time - B.crowd.t0 < B.crowd.dur),
      card: card.hidden ? '' : cardP.textContent, cap: cap.hidden ? '' : cap.innerText.replace(/\s+/g, ' ').trim(), face: cap.hidden ? '' : cap.dataset.spr || '', glyph: svi ? svi.glyph : '', shadow: svi ? svi.shadow : '' };
    if (B) { r.ally = B.live('ally'); r.enemy = B.live('enemy'); r.spawned = B.spawned; r.kills = B.kills; r.fell = B.fell; r.ults = B.ults; r.anc = Object.keys(B.anc).filter(function (c) { return !B.anc[c].dead; }).length; r.kim = !!(B.kim && !B.kim.dead); r.kimX = B.kim ? B.kim.x - P.gx : null; r.kimY = B.kim ? B.kim.y - P.top : null; r.tag = B.kim ? B.kim.name : ''; r.king = B.king ? { y: B.king.y - P.top, gone: !!B.king.dead, type: B.king.type } : null; r.simT = Math.round(B.sim.t * 10) / 10; r.sol = B.sol.filter(function (u) { return !u.dead; }).length; r.rear = B.rear.filter(function (q) { return q.on; }).length; r.back = B.back; r.wounds = Object.keys(B.wound); r.camZ = Math.round(cam.z * 100) / 100; r.lord = B.kim ? B.kim.sprite : ''; r.flags = B.fl.map(function (x) { return Math.round(x * 100) / 100; }); r.tired = Math.round(B.tired * 100) / 100; r.kneel = Math.round(B.kneel * 100) / 100; r.frozen = B.frozen; r.look = B.look; r.woundArt = Object.keys(wseen); r.woundSpr = {}; r.box = {}; if (V) LINE.forEach(function (c) { var a = B.anc[c], vu = a && V.vu[a.id], q; if (wseen[c]) r.woundSpr[c] = [WREG[c], wn[c]]; if (vu) { q = V.screenOf(vu.x, vu.y); r.box[c] = { x: Math.round((q.x - 8 * V.k) * V.dpr), y: Math.round((q.y - 10 * V.k) * V.dpr), w: Math.round(16 * V.k * V.dpr), h: Math.round(16 * V.k * V.dpr) }; } });      // 맹주의 그림 · 다친 모습으로 그려진 선대와 그 그림 이름 [다치기 전, 다친 뒤] · 선대의 몸이 화면에 그려진 칸 (캔버스 화소 · 깃발과 체력 막대는 그 밖이다 · 시험이 본다)
      r.foeArt = B.sim.units.filter(function (u) { return !u.dead && u.pro === 'foe'; }).map(function (u) { return u.sprite; }).filter(function (x, i, a) { return a.indexOf(x) === i; }); if (burn && B.holeAt && V) { var c0 = V.screenOf(B.holeAt.x / 16 - 0.5, B.holeAt.y / 16 - 0.5), c1 = V.screenOf(B.holeAt.x / 16 + 3.6, B.holeAt.y / 16 + 0.2); r.hole = { x: Math.round(c0.x * V.dpr), y: Math.round((c0.y + 6 * V.k) * V.dpr), bx: Math.round(c1.x * V.dpr), by: Math.round(c1.y * V.dpr) }; }
      r.lane = B.beams.length ? B.sol.filter(function (u) { return !u.dead && u.x > B.beams[0].x0 && u.x < B.beams[0].x0 + B.beams[0].w - 1; }).length : -1; }      // 큰 빛줄기가 지나간 줄의 안쪽에 선 병사 수
    return r;
  }
  return o;
}


DS.prologueInfo = function () { return active && active.pro ? active.pro.info() : null; };
DS.prologueSkip = function () { if (active && active.pro) { active.pro.end(true); return true; } return false; };
DS.prologueOn = function () { return !!(active && active.isConnected); };
DS.PROLOGUE_LORD = LORD;      // 서막의 맹주 그림 이름 (본편 맺음의 노인 elder_mundong 과 다른 그림)

function atGate(cx, top, fn) { var x = P.gx, y = P.top; P.gx = (cx - 8) / 16; P.top = top; try { fn(); } finally { P.gx = x; P.top = y; } }
DS.prologueKit = { gate: function (g, cx, top, c, t, still) { atGate(cx, top, function () { drawGate(g, c, t, still); }); }, eyes: function (g, cx, top, a, t, still) { atGate(cx, top, function () { drawEyes(g, a, t, still); }); }, orb: drawOrb, sweep: drawSweep };
DS.prologueRedraw = function () { return !!(active && active.pro && active.pro.redraw()); };      // 멈춘 그림(움직임 줄이기)을 다시 그린다 (시험: 다친 모습을 켜고 끈 두 장을 견준다)
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var KEY = '김철수';
var CLOSE = '[」』”’"\'\\)\\]]*';      // 이름과 조사 사이에 낄 수 있는 닫는 부호 (「김철수」라고)
var JOSA = '야말로|예요|였|지만|니까|라|다|가|는|를|와|로|야|여|랑|나|든|고|며|면|냐';      // 받침이 없을 때의 꼴. 의, 도, 에게, 한테, 까지, 보다, 만은 받침과 상관없다
var RE = new RegExp(KEY + '(' + CLOSE + ')(' + JOSA + ')?', 'g'), LEAD = new RegExp('^(' + JOSA + ')'), TAIL = new RegExp(KEY + CLOSE + '$');
var memoRaw = null, memoName = '';
function clean(raw) {      // 앞뒤 빈칸과 대괄호를 뺀 이름
  if (raw === memoRaw) return memoName;
  memoRaw = raw; memoName = typeof raw === 'string' ? raw.replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim() : '';
  return memoName;
}
function cur() { return DS.G && DS.G.save; }
function nameOf(save) { var raw = save && save.founder; return raw ? clean(raw) : ''; }
DS.FOUNDER = KEY;
DS.founderOf = function (save) { return nameOf(save); };

function bat(name) {
  var w = String(name).replace(/[^가-힣ㄱ-ㅎa-zA-Z0-9]+$/, ''), c = w.charCodeAt(w.length - 1), j;
  if (c >= 0xac00 && c <= 0xd7a3) { j = (c - 0xac00) % 28; return !j ? 0 : j === 8 ? 2 : 1; }
  if (c >= 0x3131 && c <= 0x314e) return c === 0x3139 ? 2 : 1;
  var ch = w.charAt(w.length - 1);
  return /[178]/.test(ch) ? 2 : /[036]/.test(ch) ? 1 : 0;
}
DS.founderBat = bat;

function josa(p, next, b) {
  if (!p) return '';
  if (!b) return p;
  var open = !next || !/[가-힣]/.test(next);
  switch (p) {
    case '가': return '이';
    case '는': return '은';
    case '를': return '을';
    case '와': return '과';
    case '랑': return '이랑';
    case '로': return b === 2 ? '로' : '으로';
    case '였': return '이었';
    case '예요': return '이에요';
    case '야말로': case '지만': case '니까': return '이' + p;
    case '라': return open || '고는면니도서며'.indexOf(next) >= 0 ? '이라' : p;
    case '야': return open ? '아' : p;
    case '든': return open || next === '지' || next === '가' ? '이든' : p;
    default: return open ? '이' + p : p;      // 다, 여, 나, 고, 며, 면, 냐
  }
}
function swap(str, tag, b) {
  return str.replace(RE, function (m, mid, p, at, all) { return tag + mid + josa(p, all.charAt(at + m.length), b); });
}
function change(str, n) {
  var tag = '[' + n + ']', b = bat(n);
  if (n.indexOf(KEY) < 0) return swap(str, tag, b);
  return str.split(tag).map(function (part) { return swap(part, tag, b); }).join(tag);      // 적은 이름에 「김철수」가 들었으면 이미 바꾼 자리는 다시 바꾸지 않는다
}

DS.founderText = function (str, save) {
  var s = arguments.length > 1 ? save : cur();
  if (!s || !s.founder || typeof str !== 'string' || str.indexOf(KEY) < 0) return str;
  var n = nameOf(s);
  return n ? change(str, n) : str;
};

DS.founderDeep = function (v, save) {
  var s = arguments.length > 1 ? save : cur();
  if (!nameOf(s)) return v;
  return (function go(x) {
    if (typeof x === 'string') return DS.founderText(x, s);
    if (!x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map(go);
    var p = Object.getPrototypeOf(x), o = p === Object.prototype || p === null ? {} : Object.create(p);
    Object.keys(x).forEach(function (k) { o[k] = go(x[k]); });
    return o;
  })(v);
};


if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
var ATTR = ['title', 'aria-label', 'data-role'], SEL = ATTR.map(function (a) { return '[' + a + '*="' + KEY + '"]'; }).join(','), INLINE = /^(B|STRONG|EM|I|U|SPAN|MARK|SMALL|A)$/;
var obs = null, seen = '', stat = { hit: 0, run: 0, gild: 0 };
function kept(el) { return !!(el && el.closest && el.closest('.note,[data-founder-keep]')); }      // 공지사항의 옛 기록
function after(t) {      // 이름으로 끝난 글 조각 바로 뒤의 글 조각 (<b>김철수</b>는)
  var n = t.nextSibling;
  if (!n && t.parentNode && INLINE.test(t.parentNode.nodeName)) n = t.parentNode.nextSibling;
  return n && n.nodeType === 3 ? n : null;
}
function fixText(t, s, n) {
  var d = t.data;
  if (d.indexOf(KEY) < 0) return;
  var p = t.parentNode;
  if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'TEXTAREA' || kept(p)) return;
  var out = change(d, n);
  if (out === d) return;
  var nx = TAIL.test(d) ? after(t) : null;
  t.data = out; stat.hit++;
  if (nx) { var b = bat(n), nd = nx.data, f = nd.replace(LEAD, function (m) { return josa(m, nd.charAt(m.length), b); }); if (f !== nd) nx.data = f; }
}

var NOWRAP = 'SCRIPT,STYLE,TEXTAREA,OPTION,TITLE,BUTTON,.btn,.fd-nm,.prol-nm,.prolog,[data-founder-plain]';
function gild(t, tag) {
  var at = t.data.indexOf(tag), p = t.parentElement, d;
  if (at < 0 || !p || kept(p) || p.closest(NOWRAP)) return;
  d = getComputedStyle(p).display; if (/flex|grid/.test(d)) { if (t.data.trim() !== tag) return; }
  while (at >= 0) {
    var nm = at ? t.splitText(at) : t, rest = nm.data.length > tag.length ? nm.splitText(tag.length) : null, em = document.createElement('em');
    em.className = 'fd-nm'; nm.parentNode.insertBefore(em, nm); em.appendChild(nm); stat.gild++;
    if (!rest) return; t = rest; at = t.data.indexOf(tag);
  }
}
function gildAll(nd, n) {
  var tag = '[' + n + ']', list = [], w, t;
  if (nd.nodeType === 3) { if (nd.isConnected) gild(nd, tag); return; }
  if (nd.nodeType !== 1 || !nd.isConnected || nd.textContent.indexOf(tag) < 0) return;
  w = document.createTreeWalker(nd, 4, null); while ((t = w.nextNode())) if (t.data.indexOf(tag) >= 0) list.push(t);
  list.forEach(function (x) { gild(x, tag); });
}
function fixAttr(el, a, n) {
  var v = el.getAttribute(a);
  if (!v || v.indexOf(KEY) < 0 || kept(el)) return;
  var out = change(v, n);
  if (out !== v) { el.setAttribute(a, out); stat.hit++; }
}
function scan(nd, s, n) {
  if (nd.nodeType === 3) { if (nd.isConnected) fixText(nd, s, n); return; }
  if (nd.nodeType !== 1 || !nd.isConnected) return;
  var i, list;
  if (nd.textContent.indexOf(KEY) >= 0) {
    var w = document.createTreeWalker(nd, 4, null), t; list = [];
    while ((t = w.nextNode())) if (t.data.indexOf(KEY) >= 0) list.push(t);
    for (i = 0; i < list.length; i++) fixText(list[i], s, n);
  }
  if (nd.hasAttributes()) for (i = 0; i < ATTR.length; i++) fixAttr(nd, ATTR[i], n);
  if (nd.firstElementChild) { list = nd.querySelectorAll(SEL); for (i = 0; i < list.length; i++) for (var j = 0; j < ATTR.length; j++) fixAttr(list[i], ATTR[j], n); }
}
function root() { return document.getElementById('app'); }
function onMut(list) {
  var s = cur();
  if (!s || !s.founder) { seen = ''; return; }      // 이름이 없는 판: 아무것도 하지 않는다
  var n = nameOf(s); if (!n) { seen = ''; return; }
  stat.run++;
  if (seen !== n) { seen = n; var r = root(); if (r) { scan(r, s, n); gildAll(r, n); } }      // 이름이 막 정해졌다: 이미 떠 있는 글도 한 번 훑는다
  else for (var i = 0; i < list.length; i++) {
    var m = list[i];
    if (m.type === 'characterData') { if (m.target.isConnected) { fixText(m.target, s, n); gildAll(m.target, n); } }
    else if (m.type === 'attributes') fixAttr(m.target, m.attributeName, n);
    else for (var j = 0; j < m.addedNodes.length; j++) { scan(m.addedNodes[j], s, n); gildAll(m.addedNodes[j], n); }
  }
  if (obs) obs.takeRecords();      // 내가 고친 것은 다시 보지 않는다
}
function start() {
  var r = root(); if (obs || !r) return;
  obs = new MutationObserver(onMut);
  obs.observe(r, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
}

DS.founderSweep = function () { var s = cur(), n = nameOf(s), r = root(); if (!n || !r) return 0; var h = stat.hit; seen = n; scan(r, s, n); gildAll(r, n); if (obs) obs.takeRecords(); return stat.hit - h; };
DS.founderStat = function () { return { on: !!obs, hit: stat.hit, run: stat.run, gild: stat.gild, name: nameOf(cur()) }; };      // 시험용
if (root()) start(); else document.addEventListener('DOMContentLoaded', start);
})();














var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, KEY = 'tenbanners_firstrun', seenMem = false;
var T = DS.FIRSTRUN = {
  head: '더 크게, 더 편하게',
  why: '화면이 커지고 주소창이 사라져요.',
  full: '전체화면으로 하기',
  home: '앱으로 설치하기',
  skip: '지금은 그냥 할게요',
  later: '전체화면과 앱 설치는 설정에도 있어요.',      // 「지금은 그냥 할게요」를 고른 사람에게 한 번
  nofull: '이 기기에서는 전체화면을 켤 수 없어요.',
  wait: 1200                                                  // 전체화면이 켜지기를 이만큼(ms)까지만 기다린다. 대답이 없어도 넘어간다
};
function A(n) { try { U.A(n); } catch (x) {} }
function seen() { if (seenMem) return true; try { return localStorage.getItem(KEY) === '1'; } catch (x) { return false; } }
function mark() { seenMem = true; try { localStorage.setItem(KEY, '1'); } catch (x) {} }
function robot() { try { return !!navigator.webdriver; } catch (x) { return false; } }

function can() {
  var c = null;
  try { c = DS.phone && DS.phone.can ? DS.phone.can() : null; } catch (x) { c = null; }
  if (!c || c.isApp) return null;
  var full = !!c.full && !c.isFull && !(DS.phone.auto && DS.phone.auto());      // 저절로 전체화면이 되는 기기에서는 설치만 권한다
  return full || c.home ? { full: full, home: !!c.home } : null;
}
function wanted(hasSave) {
  if (hasSave || seen()) return false;
  if (DS.prologueOff || (G && G.quiet)) return false;
  if (robot() && !DS.firstRunForce) return false;
  return !!can();
}
DS.firstRunWanted = wanted;
DS.firstRunSeen = seen;
DS.firstRunReset = function () { seenMem = false; };

function tip(msg) {
  try {
    U.toast(msg, 4200);
    var t = document.querySelector('#toast'); if (!t) return;
    t.classList.add('frtip'); clearTimeout(tip.t); tip.t = setTimeout(function () { t.classList.remove('frtip'); }, 4700);
  } catch (x) {}
}
function icon(k) { try { return DS.phone.icon ? DS.phone.icon(k) : ''; } catch (x) { return ''; } }
function show(c, next) {
  if (DS.firstRunFail === 'open') throw new Error('firstrun test');
  var html = '<div class="result frun' + (c.full && c.home ? ' two' : '') + '" role="dialog" aria-labelledby="frunH"><h2 id="frunH">' + T.head + '</h2><p>' + T.why + '</p>' +
    (c.full ? '<button type="button" class="btn gold wide" data-fr="full">' + icon('expand') + '<span>' + T.full + '</span></button>' : '') +
    (c.home ? '<button type="button" class="btn wide' + (c.full ? '' : ' gold') + '" data-fr="home">' + icon('home') + '<span>' + T.home + '</span></button>' : '') +
    '<button type="button" class="frun-skip" data-fr="skip">' + T.skip + '</button></div>';
  var o = U.overlay(html, 'modal center frunov'), over = false, busy = false, timer = 0;

  function go(msg) {
    if (over) return; over = true;
    clearTimeout(timer); document.removeEventListener('keydown', key, true);
    if (!o.isConnected) return;
    try { o.close(); } catch (x) { try { o.remove(); } catch (y) {} }
    next();
    if (msg) tip(msg);
  }
  function key(e) {
    if (e.key !== 'Escape' || over) return;
    if (!o.isConnected) { go(); return; }
    var all = document.querySelectorAll('.ov:not(.ghost)'), top = all[all.length - 1];
    e.preventDefault(); e.stopPropagation();      // 이 글쇠가 바로 뒤에 뜨는 서막(건너뛰기)까지 가지 않게
    if (top && top !== o) { if (top.close) top.close(); return; }      // 위에 뜬 기기별 안내부터 닫는다 (닫히면 넘어간다)
    A('tap'); go(busy ? '' : T.later);
  }
  o.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-fr]') : null; if (!b || over) return;
    if (e.isTrusted && performance.now() - o.born < 250) return;      // 「새로 시작」을 두 번 누른 둘째 탭이 여기 단추에 떨어지지 않게
    var k = b.getAttribute('data-fr');
    if (k === 'skip') { A('tap'); go(busy ? '' : T.later); return; }
    if (busy) return;
    busy = true; A('ok');
    try {
      if (DS.firstRunFail === 'tap') throw new Error('firstrun test');
      if (k === 'full') {
        timer = setTimeout(function () { go(); }, T.wait);
        DS.phone.full(function (ok) { go(ok === false ? T.nofull : ''); });
      } else DS.phone.home(function () { go(); });
    } catch (x) { go(); }
  });
  document.addEventListener('keydown', key, true);
  mark();
  try { var first = o.querySelector('[data-fr]'); if (first) first.focus({ preventScroll: true }); } catch (x) {}
  return o;
}

DS.firstRun = function (hasSave, r, next) {
  var c = wanted(hasSave) ? can() : null;
  if (!c) return false;
  var n0 = document.querySelectorAll('.ov.frunov').length;
  try { show(c, next); return true; }
  catch (x) {
    if (DS.DEBUG) try { console.warn('firstrun', x); } catch (y) {}
    try { var all = document.querySelectorAll('.ov.frunov'); for (var i = n0; i < all.length; i++) { if (all[i].close) all[i].close(); else all[i].remove(); } } catch (z) {}      // 반쯤 뜬 안내를 걷는다
    return false;
  }
};
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var TITLES = DS.BR_TITLES = [
  { n: 1, t: '첫 인연' },
  { n: 3, t: '이웃사촌' },
  { n: 6, t: '마당발' },
  { n: 10, t: '친구 부자' },
  { n: 16, t: '잔칫집' },
  { n: 24, t: '모두의 친구' },
  { n: 40, t: '온 세상 이웃' }
];
var KINDS = [{ k: 'hid', n: '숨은 인연', secret: 1 }, { k: 'work', n: '작품 인연' }, { k: 'duo', n: '단짝 인연' }];
function tableOf(k) { return (k === 'hid' ? DS.WI_BOND : k === 'work' ? DS.WI_WORK : DS.WI_DUO) || []; }
function kindOf(B) { return B.duo ? 'duo' : B.need ? 'work' : 'hid'; }

function keysOf(s) {
  var a = s && Array.isArray(s.wtr) ? s.wtr : [], out = [];
  for (var i = 0; i < a.length; i++) if (typeof a[i] === 'string' && DS.wbByKey && DS.wbByKey(a[i]) && out.indexOf(a[i]) < 0) out.push(a[i]);
  return out;
}

function titleAt(n) { var at = -1; for (var i = 0; i < TITLES.length; i++) if (n >= TITLES[i].n) at = i; return at; }
DS.brTitleAt = titleAt;

DS.brState = function (s) {
  var keys = keysOf(s), got = { hid: 0, work: 0, duo: 0 }, all = 0;
  keys.forEach(function (k) { got[kindOf(DS.wbByKey(k))]++; });
  var kinds = KINDS.map(function (K) { var of = tableOf(K.k).length; all += of; return { k: K.k, n: K.n, got: got[K.k], of: of }; });
  var n = keys.length, at = titleAt(n), next = TITLES[at + 1] || null, lo = at >= 0 ? TITLES[at].n : 0;
  return { n: n, all: all, kinds: kinds, keys: keys, at: at, title: at >= 0 ? TITLES[at].t : '', next: next ? next.t : '', left: next ? next.n - n : 0,
    pct: next ? Math.max(0, Math.min(100, Math.round((n - lo) / (next.n - lo) * 100))) : 100 };
};

function raisedBy(s, B) {
  var i = B ? keysOf(s).indexOf(B.k) : -1;
  return i >= 0 && titleAt(i + 1) > titleAt(i) ? TITLES[titleAt(i + 1)].t : '';
}
DS.brRaised = raisedBy;


var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return G && G.save; }
function countTxt(st) { return '인연 ' + st.n + ' / 전체 ' + st.all; }
function barHtml(st) { return '<i class="brbar" aria-hidden="true"><i style="width:' + st.pct + '%"></i></i>'; }



var fresh = {};
var later0 = DS.wbShowLater;
if (later0) DS.wbShowLater = function (list) {
  try { if (!(G.quiet && !DS.wbForce)) (list || []).forEach(function (B) { var t = raisedBy(sv(), B); if (t) fresh[B.k] = t; }); } catch (x) { if (DS.DEBUG) throw x; }
  return later0.apply(this, arguments);
};

DS.brUpLine = function (B) {
  var t = B && Object.prototype.hasOwnProperty.call(fresh, B.k) ? fresh[B.k] : '';
  if (!t) return '';
  delete fresh[B.k];
  try { U.A('star'); } catch (x) {}
  return '. 새 칭호: ' + t;
};


DS.brStripHtml = function (s) {
  var st = DS.brState(s), name = st.title || '아직 없어요';
  return '<button type="button" class="brstrip' + (st.at >= 0 ? ' on' : '') + (st.next ? '' : ' top') + '" data-brec aria-haspopup="dialog" aria-label="' + esc('인연 기록. 칭호 ' + name + '. ' + countTxt(st)) + '">' +
    '<span class="brt"><small>칭호</small><b>' + esc(name) + '</b></span><span class="brn">' + esc(countTxt(st)) + '</span>' + barHtml(st) + '</button>';
};


function chipsHtml(K, st) {
  var LS = tableOf(K.k), seen = LS.filter(function (B) { return st.keys.indexOf(B.k) >= 0; });
  var h = seen.map(function (B) { return '<span class="on">' + esc(B.n) + '</span>'; }).join('');

  if (K.secret) for (var i = seen.length; i < LS.length; i++) h += '<span>???</span>';
  return h || '<small>아직 없어요</small>';
}
function sheetHtml(s) {
  var st = DS.brState(s);
  var tip = st.at < 0 ? '인연을 하나 맺으면 첫 칭호를 받아요.' : st.next ? '다음 칭호 「' + st.next + '」까지 ' + st.left + '개 더' : '가장 높은 칭호예요.';
  return '<header class="sh"><h3>인연 기록</h3><span>' + esc(countTxt(st)) + '</span></header><div class="sb">' +
    '<div class="brpanel' + (st.at >= 0 ? ' on' : '') + '"><div><small>지금 칭호</small><b>' + esc(st.title || '아직 없어요') + '</b></div>' + barHtml(st) + '<p>' + esc(tip) + '</p></div>' +
    '<div class="brcols"><section><h4>칭호</h4><ol class="brsteps">' + TITLES.map(function (T, i) {
      var on = i <= st.at, next = i === st.at + 1;
      return '<li class="' + (on ? 'on' : next ? 'next' : '') + '"><i aria-hidden="true">' + (on ? '✓' : '') + '</i><span><b>' + esc(T.t) + '</b><small>인연 ' + T.n + '개</small>' +
        (next ? '<strong>' + (T.n - st.n) + '개 더</strong>' : '') + '</span></li>';
    }).join('') + '</ol></section>' +
    '<section><h4>맺은 인연</h4><div class="brkinds">' + KINDS.map(function (K, i) {
      var r = st.kinds[i];
      return '<div class="brkind" data-brkind="' + K.k + '"><b>' + K.n + '</b><strong>' + r.got + ' / ' + r.of + '</strong><p>' + chipsHtml(K, st) + '</p></div>';
    }).join('') + '</div></section></div>' +
    '<p class="brhelp">인연은 처음 맺어질 때 한 번 적혀요. 위인이 떠나도 기록은 남아요. 칭호는 모으는 재미예요. 싸움은 달라지지 않아요.</p></div>' +
    '<div class="sfoot"><button class="btn" data-close>닫기</button></div>';
}
DS.brOpen = function (from) {
  var s = sv(); if (!s) return null;
  var old = document.querySelector('.ov.brov:not(.ghost)'); if (old && old.close) old.close();
  var o = U.overlay(sheetHtml(s), 'brov');
  o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', '인연 기록');

  function key(e) {
    if (e.key !== 'Escape' || !o.isConnected) return;
    var all = document.querySelectorAll('.ov:not(.ghost)');
    if (all[all.length - 1] !== o) return;
    e.preventDefault(); e.stopPropagation(); try { U.A('close'); } catch (x) {} o.close();
  }
  document.addEventListener('keydown', key, true);
  o.onclose = function () { document.removeEventListener('keydown', key, true); if (from && from.isConnected) { try { from.focus({ preventScroll: true }); } catch (x) {} } };
  var b = o.querySelector('[data-close]'); if (b) { try { b.focus({ preventScroll: true }); } catch (x) {} }
  return o;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-brec]'); if (!b) return;
  try { U.A('tap'); } catch (x) {}
  DS.brOpen(b);
});
})();

;document.getElementById('firstLight').parts++;
