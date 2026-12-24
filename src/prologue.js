// 전민 「서막」 (주인 요청): 이 기기에서 처음 「새로 시작」을 누르면 병과를 고르기 전에 옛이야기를 먼저 본다.
//   이천 년 전 북쪽 문 앞. 열 가문의 첫 가주들이 어스름을 막고, 김철수가 아이들을 찾아 문 안으로 들어가고, 문이 닫히고, 해가 뜨고, 이천 년이 흐른다.
//   그 뒤에 「누가 깃발을 들 것인가」 한 줄로 병과 고르는 창에 넘긴다. 오늘의 이야기(방송 · 큰물)는 여기서 말하지 않는다.
//   싸움은 그림 넘기기가 아니라 진짜 엔진(DS.Sim)과 진짜 화면(DS.View)이다 (skillhall.js 와 같은 방식 · 본편의 부대 · 시계 · 저장은 건드리지 않는다).
//     싸우는 사람: 열 선대(10단 · 이름표) · 김철수 · 가문마다 병사 넷(쓰러지면 뒤에서 한 사람이 달려 나온다) · 문과 앞마당에서 쏟아지는 어스름 마흔 남짓 · 큰 것 셋. 한꺼번에 백 명 안팎.
//     그 뒤에는 차례를 기다리는 가문 사람 백 명이 줄지어 섰다 (그림만 · 엔진에 넣지 않아 값이 들지 않는다). 화면은 줄을 따라 흐르다 문으로 다가간다.
//     선대는 쓰러지지 않는다 (집을 세운 사람들이다 · 체력을 돌본다). 이름 없는 병사는 쓰러질 수 있다. 이김도 짐도 없고, 이야기는 손을 대든 안 대든 같다.
//     손을 대는 곳이 두 번: 「지금!」(누르면 열 가문이 필살기를 쏟는다 · 그냥 두면 넷만) · 「문을 민다」(길게 누르는 만큼 문이 닫힌다). 4초 동안 가만히 두면 저절로 넘어간다.
//   한 기기에서 한 번만: 기기에만 남기는 표(localStorage 'tenbanners_prologue')를 본다. 저장(save)에는 아무것도 넣지 않는다.
//     끝까지 봤든 건너뛰었든 본 것으로 친다. 이 기기에 하던 판이 있으면 처음 온 사람이 아니니 틀지 않는다. 다시 보기는 새로 시작 창의 「서막 다시 보기」.
//   설정: 「사건 연출」 끔 = 저절로는 틀지 않는다 · 짧게 = 글 장면과 15초 남짓한 싸움(손댈 곳 하나) · 「움직임 줄이기」 = 글과 멈춘 그림(손댈 곳 하나 · 흔들림과 번쩍임 없음).
//     처음 온 기기에는 아직 설정이 없으니 보통은 다 본다. 끔 · 짧게는 「서막 다시 보기」에서 하던 판의 설정을 읽을 때 쓰인다 (끔이어도 직접 누른 다시 보기는 보여 준다).
//   새 판을 막지 않는다: 안에서 무슨 오류가 나도 창을 닫고 병과 고르는 창으로 넘어간다. 「건너뛰기」는 언제나 눌린다.
//   시험 (tools/t_prologue.js): DS.prologueOff (틀지 않는다 · tools/lib.js 의 L.newGame 이 켠다) · DS.prologueForce · DS.prologueInfo() · DS.prologueSkip() · DS.prologueFail (그 대목에서 일부러 오류).
//     자동 시험 브라우저(navigator.webdriver)에서는 DS.prologueForce 가 없으면 저절로 틀지 않는다. #btnNew 를 바로 누르는 옛 시험들이 그대로 돌게 하려는 것이다.
//   수를 바꾸면 다시 잰다: DS.PROLOGUE 의 사람 수 · 세기. 이 기계(소프트웨어 그리기)에서 390×844 두 배 화소로 엔진 1~2ms · 그리기 7~11ms.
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
DS.prologueSeen = seen;
// 저절로 틀 때인가: 처음 온 기기 · 하던 판 없음 · 사건 연출을 끄지 않음
DS.prologueWanted = function (notNew) {
  if (DS.prologueOff || G.quiet || notNew || seen()) return false;
  if (robot() && !DS.prologueForce) return false;
  return cine() !== 'off';
};

// ── 숫자와 글은 모두 여기 ──
var P = DS.PROLOGUE = {
  card: 3000, cardShort: 2500, cardCalm: 4200, guard: 320,      // 글 장면 한 장이 머무는 시간(ms) · 누름을 받기 시작하는 때
  idle: 4000,                                                    // 손댈 곳을 가만히 두면 저절로 넘어가는 때(ms)
  hold: 2.2,                                                     // 문을 다 닫는 데 누르고 있어야 하는 시간(초)
  mw: 23, mh: 32, gx: 11, lineY: 16,                             // 싸움터 칸 수 · 문의 가운데 줄 · 선대가 서는 줄
  sol: 4, solShort: 3, more: 40, moreShort: 10,                  // 가문마다 병사 수 · 쓰러진 자리를 채우러 뒤에서 달려오는 병사 (모두 합쳐)
  rows: [22, 23, 24, 26, 27], rowsShort: [22, 23, 24],           // 뒤에서 차례를 기다리는 가문 사람들이 서는 줄 (그림만 · 싸움에는 들지 않는다)
  foes: [30, 42, 46], foesShort: [26, 34, 34], total: 150, totalShort: 60,      // 한꺼번에 서 있는 어스름 (처음 · 큰 것이 나온 뒤 · 김철수가 들어간 뒤) · 모두 합쳐 나오는 수
  dpr: 2, lite: false, rear: true, adapt: true,                  // 화면 화소 배율의 위 끝 · 덧그림(빛 · 물비늘) 끄기 · 뒷줄 그리기 · 느리면 스스로 가볍게 (재 볼 때 바꿔 본다)
  L: { anc: 100, sol: 72, foe: 76, big: 84 }, hm: 3, am: 3, bigHm: 1.5, bigAm: 1.5, ancHp: 5, solHp: 0.6
};
var LINE = ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'arc', 'mag', 'sha'];      // 줄에 서는 차례 (왼쪽부터): 막는 집이 가운데, 쏘는 집이 바깥
var ULT = { inf: 'u_riposte', cav: 'u_stampede', fly: 'u_gale', mar: 'u_landing', pike: 'u_crossbar', arc: 'u_deluge', cle: 'u_palm', mon: 'u_lampdance', mag: 'u_skyfire', sha: 'u_violet' };
var MOBS = ['demon', 'ghost', 'shade', 'hellhound', 'gargoyle', 'darkMage', 'demon', 'ghost', 'banshee', 'shade'];
var BIGS = ['pc_duskL', 'fb_mire', 'fb_spire'];      // 큰 어스름: 갱도 · 들판의 큰 몸을 빌려 쓴다 (이름은 띄우지 않는다)
var KIM = '김철수';
// 글: 선대의 말투는 lore.js 의 가문 말버릇을 따른다 (바우 = 앞에 선다 · 우레 = 빚 · 제비 = 느낌 · 너울 = 해병 말투 · 서슬 = 빗장 · 솔개 = 한 대 · 달래 = 요 · 등불 = 습니다)
var T = {
  skip: '건너뛰기', tap: '화면을 누르면 넘어가요', next: '누르면 병과를 골라요',
  intro: ['이천 년 전.', '북쪽 끝의 문이 열렸다.\n그 안에서 어스름이 쏟아져 나왔다.', '열 가문이 깃발을 들고 문 앞에 섰다.\n여기서 못 막으면 뒤에는 마을뿐이다.'],
  introShort: ['이천 년 전, 북쪽 끝의 문이 열렸다.', '열 가문이 깃발을 들고 문 앞에 섰다.'],
  place: '북쪽 문 앞. 열 가문이 한 줄로 섰다.',
  inf: '앞줄은 내가 선다. 하루 종일도 설 수 있다.',
  mar: '악! 한 발도 안 물러선다는 것이다!',
  cav: '큰 놈들이 나온다. 이 빚은 꼭 갚는다.',
  nowHint: '단추를 누르면 열 가문이 필살기를 쏟아요', now: '지금!',
  nowTap: '느낌이 좋아. 다 같이 간다!', nowAuto: '기다릴 것 없다. 쏴라.',
  kimGo: '아이들이 아직 문 안에 있다. 내가 들어간다.',
  cle: '혼자는 안 돼요. 같이 가요!',
  kimShut: '문을 닫아라. 내 대에서 끝낸다.',
  pushHint: '단추를 길게 누르면 문이 닫혀요', push: '문을 민다', pushCalm: '문을 닫는다', pushCalmHint: '단추를 누르면 문이 닫혀요',
  pike: '빗장을 걸어라. 다 같이 민다!',
  mon: '문이 닫혔습니다. 불은 꺼뜨리지 않겠습니다.',
  shut: ['문이 닫혔다.\n김철수는 나오지 않았다.'],
  dawn: ['긴 밤이 끝나고 해가 떴다.', '열 가문은 깃발을 들고 집으로 돌아갔다.'], dawnShort: ['긴 밤이 끝나고 해가 떴다.'],
  peace: ['이천 년이 흘렀다.', '그 문을 누른 자리에 한빛탑이 섰다.', '갑천 건너 전민동. 열 가문의 후손들이 저녁을 먹을 시간이다.'], peaceShort: ['이천 년이 흘렀다.\n한빛탑 아래 문은 아직 닫혀 있다.'],
  last: '오늘, 누가 깃발을 들 것인가.'
};
DS.PROLOGUE_TEXT = T;
function nameOf(k) { return k === 'kim' ? KIM : (DS.CAST_NAME && DS.CAST_NAME[k]) || ''; }
function clsName(k) { return DS.CLASSES[k] ? DS.CLASSES[k].name : ''; }

// ── 싸움터: 맨 위가 북쪽 문. 문 안쪽 다섯 칸으로만 드나든다 ──
function rows() {
  var out = [], x, y, s, gx = P.gx;
  for (y = 0; y < P.mh; y++) {
    s = '';
    for (x = 0; x < P.mw; x++) {
      if (y < 5) s += (y >= 1 && Math.abs(x - gx) <= 2) ? '_' : '#';
      else if (x === 0 || x === P.mw - 1) s += '#';
      else if (y < 9 && Math.abs(x - gx) <= 4) s += '_';
      else if ((y === 9 || y === 13) && (x === 1 || x === P.mw - 2)) s += 'p';
      else s += '.';
    }
    out.push(s);
  }
  return out;
}
// 문 그림 (지도 좌표 · 한 칸 16). c = 닫힌 만큼(0~1) · t = 흐른 시간 · still = 멈춘 그림
function drawGate(g, c, t, still) {
  var cx = P.gx * 16 + 8, x0 = cx - 40, x1 = cx + 40, top = 14, bot = 80, i, a;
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
function drawRear(g, R, t, still, cheer, cam, vh) {
  if (!R || R.y0 * 16 > cam.y + vh + 8 || (R.y0 + R.h) * 16 < cam.y - 8) return;
  var sm = g.imageSmoothingEnabled, p, oy;
  g.imageSmoothingEnabled = true;
  for (p = 0; p < 2; p++) {
    oy = 0;
    if (!still) { var ct = cheer != null ? t - cheer - p * 0.22 : -1; if (ct > 0 && ct < 0.9) oy = -Math.abs(Math.sin(ct * Math.PI / 0.45)) * 3; else if (Math.sin(t * 1.3 + p * 3.1) > 0.9) oy = -0.5; }
    g.drawImage(R.L[p].cv, 0, R.y0 * 16 + oy, P.mw * 16, R.h * 16);
  }
  g.imageSmoothingEnabled = sm;
}

// ── 싸움 만들기 ──
function spec(cls, L, id) {
  var ch = { id: id, cls: cls, L: L }; DS.stdGear(ch, DS.tierOfL(L));
  var u = DS.cmdSpec(ch, false); delete u.ch; return u;
}
function Battle(short) {
  var R = rows(), sim = new DS.Sim({ map: R, seed: 300, inv: {}, mode: 'scn', objective: null }), self = this;
  this.rows = R; this.sim = sim; this.short = !!short; this.anc = {}; this.sol = []; this.spawned = 0; this.kills = 0; this.fell = 0; this.ults = 0; this.gate = 0; this.kimIn = false; this.bigs = 0; this.qT = 0; this.keepT = 0; this.bend = 0; this.holding = true; this.rear = []; this.rearL = null; this.more = short ? P.moreShort : P.more; this.solN = 0; this.moreQ = [];
  this.want = (short ? P.foesShort : P.foes)[0]; this.total = short ? P.totalShort : P.total; this.open = true;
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
  // 김철수: 본편이 쓰는 그 모습 그대로. 가운데 뒤에서 지켜보다가 때가 되면 문으로 걸어간다 (그동안은 누구도 그를 노리지 않는다)
  var k = spec('mon', P.L.anc, 9099);
  k.id = 'kim'; k.x = P.gx; k.y = P.lineY + 1; k.name = KIM; k.pro = 'kim'; k.look = null; k.sprite = 'elder_mundong'; k.pal = null; k.flag = true; k.flagCol = '#f6cf57'; k.hero = true;
  k.mhp = k.hp = k.mhp * 20; k.mp = k.mmp = 9999; k.skills = [];
  this.kim = sim.add(k); if (this.kim) this.kim.holdT = 1e9;
  sim.leader = this.anc.inf ? this.anc.inf.id : null; sim.heroId = this.kim ? this.kim.id : null; sim.combat = true;
  for (var i = 0; i < Math.round(this.want * 0.7); i++) this.spawn(i % 3 === 0 ? 7 + (i % 4) : null);
  if (P.rear && typeof document !== 'undefined') { try { this.rearL = rearBuild(this.rear); } catch (x) { this.rearL = null; } }
}
var BP = Battle.prototype;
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
  var sim = this.sim, t, u;
  if (big) {
    u = DS.enemySpec(null, P.L.big, { boss: big, diff: 1, hm: P.bigHm, am: P.bigAm, x: P.gx - 1 + (this.bigs % 3 - 1) * 4, y: 5 });
    u.name = ''; u.title = ''; delete u.phase2; delete u.enr; u.pro = 'big'; this.bigs++;
  } else {
    t = MOBS[this.spawned % MOBS.length];
    var mist = !y && this.spawned % 5 >= 2;      // 다섯에 둘은 문으로 걸어 나오고, 셋은 문 앞마당의 어스름 속에서 솟는다 (가운데로만 몰리지 않게 넓게)
    u = DS.enemySpec(t, P.L.foe, { diff: 1, hm: P.hm, am: P.am, x: mist ? 2 + Math.floor(sim.rand() * (P.mw - 4)) : P.gx - 2 + Math.floor(sim.rand() * 5), y: mist ? 5 + Math.floor(sim.rand() * 4) : y || 2 + Math.floor(sim.rand() * 3) });
    if (!u.pal && DS.ART_ZV && DS.ART_ZV[u.sprite] && DS.ART_ZV[u.sprite].nether) u.pal = 'z:nether';      // 보랏빛 땅의 빛깔 (sprites2.js 가 본편 화면의 땅을 보고 하던 일)
    u.pro = 'foe';
  }
  u.exp = 0; u.gold = 0;
  var e = sim.add(u); if (!e) return null;
  e.aggro = true; e.busy = 0.2 + sim.rand() * 0.4; e.gauge = 50; this.spawned++;
  if (mist) sim.emit({ t: 'blink', id: e.id, x: e.x, y: e.y });
  return e;
};
// 틱마다: 어스름을 채우고, 선대는 쓰러지지 않게 돌본다 (집을 세운 사람들이다)
BP.step = function (dt) {
  var sim = this.sim, k, a;
  sim.update(dt); sim.combat = true;      // 싸움이 끝난 것으로 치지 않는다 (엔진의 쉼 · 화면의 평시 이름표가 끼어들지 않게)
  for (k in this.anc) { a = this.anc[k]; if (!a.dead && a.hp < a.mhp * 0.45) a.hp = Math.round(a.mhp * 0.8); }      // 선대는 쓰러지지 않는다 (틱마다 살핀다)
  this.qT -= dt; this.keepT -= dt;
  if (this.open && this.qT <= 0 && this.spawned < this.total && this.live('enemy') < this.want) { this.qT = 0.22; this.spawn(); this.spawn(); }
  if (this.keepT <= 0) {
    this.keepT = 0.4;
    for (k in this.anc) {
      a = this.anc[k]; if (a.dead) continue;
      a.mp = a.mmp;
      // 제자리: 돌진 기술로 멀리 나갔으면 걸어서 돌아온다. 줄이 휘는 동안은 가운데 넷이 두 칸 물러선다
      var py = a.post.y + (this.bend && a.post.i >= 3 && a.post.i <= 6 ? 2 : 0);
      if (this.holding && !a.casting && !a.order) { if (Math.abs(a.x - a.post.x) + Math.abs(a.y - py) > 2) sim.setOrder(a.id, { t: 'move', x: a.post.x, y: py }); else a.holdT = 1e9; }
    }
    // 쓰러진 병사의 자리는 뒤에서 달려온 병사가 채운다
    if (this.more > 0 && this.moreQ.length && sim.t >= this.moreQ[0].t) { var q = this.moreQ.shift(), own = sim.byId[q.o]; var rs = own && !own.dead ? this.rear.filter(function (r) { return r.on && r.cls === own.cls; })[0] : null; if (own && !own.dead && this.soldier(own, rs ? rs.x : own.x, rs ? rs.y : Math.min(P.mh - 2, own.y + 8))) { this.more--; if (rs) rearTake(this.rearL, rs); } }
    if (this.kim && !this.kim.dead) this.kim.hp = this.kim.mhp;
  }
  if (sim.result) sim.result = null;      // 이 싸움에는 이김도 짐도 없다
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
// 김철수가 문으로 한 칸: 앞을 막은 어스름은 베고, 우리 편과는 자리를 바꾼다. 문 안에 닿으면 true
BP.kimStep = function () {
  var sim = this.sim, k = this.kim; if (!k || k.dead) return true;
  k.veil = true; k.order = null;
  if (k.y <= 3) return true;
  var nx = k.x < P.gx ? k.x + 1 : k.x > P.gx ? k.x - 1 : k.x, ny = nx === k.x ? k.y - 1 : k.y, o = sim.at(nx, ny), fx = k.x, fy = k.y;
  if (o && o !== k && !o.dead) {
    if (o.side === 'enemy') { sim.emit({ t: 'atk', id: k.id, tid: o.id, kind: 'slash', tx: o.x, ty: o.y }); sim.kill(o, k); }
    else { sim.unplace(o); sim.unplace(k); o.x = fx; o.y = fy; sim.place(o); sim.emit({ t: 'move', id: o.id, x: fx, y: fy, dur: 0.16 }); }
  }
  if (sim.at(nx, ny) && sim.at(nx, ny) !== k) return false;      // 큰 몸이 아직 서 있다: 다음 박자에 다시
  sim.unplace(k); k.x = nx; k.y = ny; sim.place(k); k.face = 1;
  sim.emit({ t: 'move', id: k.id, x: nx, y: ny, dur: 0.17 });
  return k.y <= 3;
};
BP.charge = function () { this.holding = false; for (var k in this.anc) { this.anc[k].holdT = 0; this.anc[k].stance = null; } };      // 마지막 밀어내기: 줄을 풀고 문 앞까지 나아간다
BP.kimGone = function () { var k = this.kim; if (k && !k.dead) { k.dead = true; k.fled = true; k.deadT = this.sim.t; this.sim.unplace(k); this.sim._ver++; this.sim.emit({ t: 'die', id: k.id, flee: true, fade: 0.9 }); } this.kimIn = true; };
// 문이 닫히는 동안: 문턱의 어스름은 안으로 빨려 들어간다
BP.shutAt = function (c) {
  var sim = this.sim; this.gate = c; this.open = false;
  sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy' && u.y <= 4 && c > 0.25) { u.dead = true; u.fled = true; u.deadT = sim.t; sim.unplace(u); sim._ver++; sim.emit({ t: 'die', id: u.id, flee: true, fade: 0.35 }); } });
};
// 마지막 밀어내기: 남은 어스름을 문 가까운 쪽부터 하나씩
BP.sweep = function (n) {
  var sim = this.sim, es = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy'; }).sort(function (a, b) { return a.y - b.y; }), i;
  for (i = 0; i < Math.min(n, es.length); i++) { var by = this.anc[LINE[(this.kills + i) % LINE.length]]; sim.hurt(es[i], es[i].hp + 1, by && !by.dead ? by : null, { type: 'holy' }); if (!es[i].dead) sim.kill(es[i], by || null); }
  return es.length - Math.min(n, es.length);
};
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
function faceOf(k) {
  try { return k === 'kim' ? U.sprTag('elder_mundong', '', 2) : U.sprTag(DS.lookName(k, 10), '', 2); } catch (x) { return ''; }
}
DS.prologue = function (cb, opt) {
  opt = opt || {};
  var fired = false, done = function () { if (fired) return; fired = true; mark(); if (cb) { try { cb(); } catch (x) { if (DS.DEBUG) throw x; } } };
  if (active && active.isConnected) return active;      // 이미 떠 있다: 둘을 겹쳐 띄우지 않는다 (먼저 뜬 것이 끝나면 창이 열린다)
  var o = null;
  try { o = open(done, opt); } catch (x) { if (DS.DEBUG) try { console.warn('prologue', x); } catch (y) {} try { var a = active; active = null; if (a && a.isConnected) a.close(); } catch (z) {} done(); return null; }      // 여는 도중의 오류: 떠 있던 것을 걷고 바로 넘긴다
  return o;
};
function open(done, opt) {
  var mode = opt.mode || cine(), cm = opt.calm != null ? !!opt.calm : calm(), short = mode === 'short';
  if (mode === 'off' && !opt.replay) { done(); return null; }      // 끈 설정: 저절로는 틀지 않는다. 「다시 보기」를 직접 누르면 보여 준다
  var html = '<div class="prol' + (cm ? ' calm' : '') + (short ? ' short' : '') + '" role="dialog" aria-label="서막" data-ph="card">' +
    '<canvas class="prol-cv px" aria-hidden="true"></canvas>' +
    '<div class="prol-pic" aria-hidden="true"></div>' +
    '<div class="prol-veil" aria-hidden="true"></div>' +
    '<div class="prol-card" aria-live="polite"><p></p></div>' +
    '<div class="prol-cut" aria-hidden="true"></div>' +
    '<div class="prol-dock"><div class="prol-cap" hidden aria-live="polite"><span class="prol-face"></span><span class="prol-say"><b></b><i></i></span></div>' +
    '<div class="prol-do" hidden><p class="prol-hint"></p><button type="button" class="prol-act"><span></span><i></i></button></div></div>' +
    '<small class="prol-tap">' + esc(T.tap) + '</small>' +
    '<button type="button" class="prol-skip">' + esc(T.skip) + '</button></div>';
  var o = active = U.overlay(html, 'modal prolog'), root = o.querySelector('.prol');
  var cv = root.querySelector('.prol-cv'), pic = root.querySelector('.prol-pic'), veil = root.querySelector('.prol-veil');
  var card = root.querySelector('.prol-card'), cardP = card.querySelector('p'), cap = root.querySelector('.prol-cap'), cut = root.querySelector('.prol-cut');
  var doBox = root.querySelector('.prol-do'), hint = root.querySelector('.prol-hint'), act = root.querySelector('.prol-act'), tapEl = root.querySelector('.prol-tap');
  var timers = [], raf = 0, closed = false, prevBgm = '', B = null, V = null, art = null;
  var S = { ph: 'card', caps: [], cards: [], prompts: [], t: 0, peak: 0, mode: mode, calm: cm, replay: !!opt.replay, skipped: false, err: '', frames: 0, simMs: 0, drawMs: 0, simMax: 0, drawMax: 0, qual: P.lite ? 1 : 0 };
  try { prevBgm = DS.Audio && DS.Audio.now ? DS.Audio.now() : ''; } catch (x) {}
  function bgm(n) { try { if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm(n); } catch (x) {} }
  function later(fn, ms) { var id = setTimeout(function () { if (closed) return; guard(fn); }, ms); timers.push(id); return id; }
  function guard(fn) { try { fn(); } catch (x) { fail(x); } }
  function fail(x) { S.err = String((x && x.message) || x); if (DS.DEBUG) { try { console.warn('prologue', x); } catch (y) {} } end(false); }      // 무슨 일이 있어도 새 판은 시작된다
  function stop() {
    closed = true; timers.forEach(clearTimeout); timers = [];
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (art && art.stop) { try { art.stop(); } catch (x) {} } art = null;
    if (V) { V.map = null; V.sim = null; V = null; } B = null;      // 싸움과 화면을 놓아 준다 (skillhall.js stop 과 같다)
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('pointerup', holdUp, true); window.removeEventListener('pointercancel', holdUp, true);
  }
  function end(skipped) {
    if (closed && !o.isConnected) return;
    S.skipped = !!skipped; S.ph = 'end';
    stop();
    try { bgm(prevBgm || 'title'); } catch (x) {}
    if (active === o) active = null;
    if (o.isConnected) o.close(); else done();
  }
  o.onclose = function () { if (!closed) stop(); if (active === o) active = null; done(); };
  function phase(p) { S.ph = p; root.dataset.ph = p; }
  function failAt(p) { if (DS.prologueFail === p) throw new Error('prologue test fail: ' + p); }

  // ── 글 장면: 한 장씩. 누르면 다음 장, 가만히 두면 저절로 ──
  var cardNext = null, cardAt = 0;
  function showCard(text, ms, next) {
    cardP.textContent = text; card.hidden = false; card.classList.remove('on'); void card.offsetWidth; card.classList.add('on');
    S.cards.push(text); cardAt = performance.now(); tapEl.hidden = false;
    var t = later(function () { if (cardNext === go) go(); }, ms);
    function go() { clearTimeout(t); cardNext = null; next(); }
    cardNext = go;
  }
  function cards(list, next, ms) {
    var i = 0;
    (function one() { if (i >= list.length) { cardNext = null; return next(); } showCard(list[i++], ms || (cm ? P.cardCalm : short ? P.cardShort : P.card), one); })();
  }
  function hideCard() { card.hidden = true; cardNext = null; tapEl.hidden = true; }
  function tapCard() { if (cardNext && performance.now() - cardAt >= P.guard) { var f = cardNext; A('tap'); guard(f); return true; } return false; }

  // ── 싸움 위의 말 ──
  function say(who, text) {
    var nm = who ? nameOf(who) : '', col = who && who !== 'kim' ? DS.FLAG[who] : '#f6cf57';
    cap.hidden = false; cap.dataset.who = who || '';
    cap.style.setProperty('--fc', col || '#f6cf57');
    cap.querySelector('.prol-face').innerHTML = who ? faceOf(who) : ''; if (who) U.hydrate(cap);
    cap.querySelector('b').textContent = who ? nm + (who === 'kim' ? '' : ' · ' + clsName(who)) : '';
    cap.querySelector('i').textContent = text;
    cap.classList.remove('on'); void cap.offsetWidth; cap.classList.add('on');
    S.caps.push((nm ? nm + ': ' : '') + text);
  }
  function banner(text, col) {
    var e = document.createElement('p'); e.textContent = text; e.style.setProperty('--fc', col || '#f6cf57');
    while (cut.children.length >= 3) cut.removeChild(cut.firstChild);
    cut.appendChild(e); later(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1700);
  }

  // ── 손댈 곳: 한 줄의 안내와 큰 단추 하나. 가만히 두면 P.idle 뒤에 저절로 ──
  var pr = null;
  function prompt(k, hintText, label, hold, onDone) {
    pr = { k: k, hold: !!hold, v: 0, down: false, t0: performance.now(), touched: false, auto: false, done: false, cb: onDone, lastUp: 0 };
    hint.textContent = hintText; act.querySelector('span').textContent = label; act.style.setProperty('--v', '0'); act.dataset.k = k; act.classList.toggle('hold', !!hold);
    doBox.hidden = false; doBox.classList.remove('on'); void doBox.offsetWidth; doBox.classList.add('on');
    try { act.focus({ preventScroll: true }); } catch (x) {}
    S.prompts.push({ k: k, how: '' });
    if (!hold) later(function () { if (pr && pr.k === k && !pr.done) resolve('auto'); }, P.idle);
  }
  function resolve(how) {
    if (!pr || pr.done) return; pr.done = true;
    var p = pr; S.prompts[S.prompts.length - 1].how = how; doBox.hidden = true; pr = null;
    guard(function () { p.cb(how); });
  }
  function holdDown(e) { if (!pr || !pr.hold || pr.done) return; pr.down = true; pr.touched = true; act.classList.add('down'); if (e && e.preventDefault) e.preventDefault(); }
  function holdUp() { if (pr && pr.hold && pr.down) { pr.down = false; pr.lastUp = performance.now(); act.classList.remove('down'); } }
  // 길게 누르는 단추의 눈금: 누르는 동안 차고, 4초 동안 손대지 않으면 스스로 찬다. 누르다 떼면 2초 뒤부터 스스로 찬다
  function holdTick(dt) {
    if (!pr || !pr.hold || pr.done) return 0;
    var now = performance.now(), self = !pr.touched ? now - pr.t0 >= P.idle : !pr.down && now - pr.lastUp >= 2000;
    if (self) pr.auto = true;
    if (pr.down || self) pr.v = Math.min(1, pr.v + dt / P.hold);
    act.style.setProperty('--v', pr.v.toFixed(3));
    var v = pr.v; if (v >= 1) resolve(pr.touched && !pr.auto ? 'hold' : pr.touched ? 'mixed' : 'auto');
    return v;
  }
  act.addEventListener('pointerdown', function (e) { holdDown(e); });
  window.addEventListener('pointerup', holdUp, true); window.addEventListener('pointercancel', holdUp, true);
  act.addEventListener('click', function (e) { e.stopPropagation(); if (pr && !pr.hold && !pr.done) { A('ok'); resolve('tap'); } });
  act.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  function onKey(e) {
    if (closed) return;
    if (e.key === 'Escape') { e.preventDefault(); end(true); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (document.activeElement === root.querySelector('.prol-skip')) return;
    e.preventDefault();
    if (pr && !pr.done) { if (pr.hold) { if (e.type === 'keydown') holdDown(); } else resolve('tap'); return; }
    tapCard();
  }
  document.addEventListener('keydown', onKey, true);
  o.addEventListener('keyup', function (e) { if (e.key === 'Enter' || e.key === ' ') holdUp(); });
  root.querySelector('.prol-skip').addEventListener('click', function (e) { e.stopPropagation(); A('cancel'); end(true); });
  root.addEventListener('click', function (e) { if (e.target.closest('.prol-skip') || e.target.closest('.prol-do')) return; tapCard(); });

  // ── 싸움 화면 ──
  var baseK = 1, bt = 0, last = 0, script = [], si = 0, kimT = 0, kimWalk = false, sweepT = 0, sweeping = false, shutDone = false, volT = [], ultAt = 0, gateC = 0, gateT = 0, endAt = 0;
  var names = null;
  function fit() {
    V.resize();
    var cap = Math.min(P.dpr, [9, 9, 1.5, 1.25][S.qual] || 9);
    if (V.dpr > cap) { V.dpr = cap; cv.width = Math.round(V.W * cap); cv.height = Math.round(V.H * cap); }      // 세 배 화소 기기: 백 명을 그리는 화면은 두 배까지만. 느린 기기는 아래에서 더 낮춘다
    baseK = Math.max(V.W / (P.mw * 16), Math.min(V.W, V.H) / (15 * 16));
  }
  // 화면이 보는 곳: [초, 가로 칸, 세로 칸, 배율] 을 부드럽게 잇는다
  var CAM = short ? [[0, 7.5, 16, 1], [3.6, 15.5, 14, 1], [5.6, 11.5, 12, 1.1], [8.4, 11.5, 12, 1.06], [10.6, 11.5, 7, 1.3], [13.4, 11.5, 6, 1.3], [15.6, 11.5, 10, 1.1]] :
    [[0, 7.5, 25, 1], [3.5, 7.5, 15, 1], [9, 15.5, 14, 1], [11.5, 11.5, 12, 1.1], [15.5, 11.5, 13, 1.12], [18, 11.5, 9, 1.26], [20.5, 11.5, 6, 1.34], [29, 11.5, 7, 1.24], [33, 11.5, 12, 1]];
  function camAt(t) {
    var i = 0, a, b, f; while (i < CAM.length - 1 && t >= CAM[i + 1][0]) i++;
    a = CAM[i]; b = CAM[Math.min(CAM.length - 1, i + 1)];
    f = b === a ? 0 : Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); f = f * f * (3 - 2 * f);
    return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f];
  }
  function aim(t) {
    var c = camAt(t), k = baseK * (V.W > V.H ? 1 + (c[2] - 1) * 0.25 : c[2]), vw = V.W / k, vh = V.H / k, mw = P.mw * 16, mh = P.mh * 16;      // 눕힌 화면은 이미 크게 보이니 다가가는 폭을 줄인다
    V.k0 = V.kb = V.k = k;
    V.cam.x = vw >= mw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, c[0] * 16 - vw / 2));
    V.cam.y = vh >= mh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, c[1] * 16 - vh * (V.W > V.H ? 0.54 : 0.44)));      // 세로 화면은 아래의 말 상자를 피해 조금 위로 본다
    V.snap = true;
  }
  function drawNames() {
    var g = V.g, k, a, vu, p, list = Object.keys(B.anc).map(function (c) { return B.anc[c]; });
    if (B.kim && !B.kim.dead) list.push(B.kim);
    g.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
    g.font = '700 ' + Math.max(10, Math.min(13, Math.round(6.4 * V.k))) + 'px ' + (names || (names = getComputedStyle(root).fontFamily || 'sans-serif'));
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    for (k = 0; k < list.length; k++) {
      a = list[k]; vu = V.vu[a.id]; if (!vu || a.dead || vu.dying >= 0) continue;
      p = V.screenOf(vu.x, vu.y); if (p.x < -20 || p.x > V.W + 20 || p.y < 0 || p.y > V.H + 30) continue;
      var y = p.y - 25 * V.k, txt = a.name;
      g.lineWidth = 3; g.strokeStyle = '#120e1c'; g.strokeText(txt, p.x, y);
      g.fillStyle = a.pro === 'kim' ? '#ffe9a0' : '#ffffff'; g.fillText(txt, p.x, y);
    }
  }
  function build() {
    failAt('build');
    B = new Battle(short);
    V = new DS.View(cv);
    V.setScene(B.sim, { rows: B.rows, theme: 'nether', seed: 300, pois: [], decor: [] });
    V.focus = null; V.trans = null; if (P.lite) V.lowFx = true;
    var ground = V.drawGround; V.drawGround = function (g) { ground.call(this, g); try { drawGate(g, gateC, this.time, cm); drawRear(g, B.rearL, this.time, cm, this.cheer, this.cam, this.H / this.k); } catch (x) {} };
    // 백 명의 싸움: 글자는 숫자만, 소리는 드문드문 (본편의 싸움보다 훨씬 많은 사람이 한꺼번에 친다)
    var fl = V.float; V.float = function (x, y, text, col, oo) { if (!oo || !oo.num || this.floats.length > 26) return { x: 0, y: 0, text: '', s: 0, t: 9, life: 0, cutPlaced: true }; return fl.call(this, x, y, text, col, oo); };      // 걸러 낸 글자도 글자 꼴은 갖춘다 (뒤의 덧그림이 길이를 읽는다)
    var sf = V.sfx; V.sfx = function (name, arg) { var now = this.time; if (this.sfxT[name] && now - this.sfxT[name] < 0.2) return; return sf.call(this, name, arg); };
    fit();
  }
  function paint(dt, evs) {
    if (V.W !== cv.clientWidth || V.H !== cv.clientHeight) fit();
    aim(bt);
    V.frame(dt, evs || []);
    drawNames();
  }
  function handle(evs) {
    var i, e, u;
    B.count(evs);
    for (i = 0; i < evs.length; i++) {
      e = evs[i];
      if (e.t === 'ult') { u = B.sim.byId[e.id]; if (u && u.pro === 'anc' && DS.SKILLS[e.sk]) banner(u.name + ' · ' + DS.SKILLS[e.sk].name, DS.FLAG[u.cls]); }
    }
  }
  // 싸움의 대본: [초, 할 일]. 시계는 싸움이 그려진 실제 시간(bt)
  function plan() {
    var F = short ? P.foesShort : P.foes;
    function ultSoon(cls, d) { volT.push([bt + (d || 0), cls]); }
    function volley(how) {
      var all = how === 'tap', list = all ? LINE.slice() : ['mag', 'arc', 'cav', 'mar'];
      list.forEach(function (c, i) { ultSoon(c, 0.15 + i * (all ? 0.16 : 0.3)); });
      if (all) { later(function () { if (V) { V.cheer = V.time; if (!cm) V.flashA = Math.max(V.flashA, 0.1); } A('swell'); }, 1500); }
      A('ult'); say(all ? 'fly' : 'arc', all ? T.nowTap : T.nowAuto); later(function () { if (B) B.bend = 0; }, 1600);
    }
    function bigs() { B.want = F[1]; B.bend = 1; B.spawn(null, BIGS[0]); if (!short) { B.spawn(null, BIGS[1]); B.spawn(null, BIGS[2]); } A('bossIn'); if (V && !cm) V.shake = Math.max(V.shake, 0.4); }
    function kimGo() { say('kim', T.kimGo); B.want = F[2]; kimWalk = true; kimT = 0; A('holy'); if (V) V.sel = 'kim'; }      // 걷는 동안 발밑에 금빛 고리 (난전에서도 눈에 띄게)
    function shutAsk() { say('kim', T.kimShut); if (short) { later(function () { say('pike', T.pike); autoShut = true; }, 800); } else later(function () { prompt('push', T.pushHint, T.push, true, function () {}); say('pike', T.pike); }, 1100); }
    if (short) script = [[0.2, function () { say('', T.place); }], [1.8, function () { say('inf', T.inf); }], [3.6, function () { bigs(); say('cav', T.cav); }],
      [4.4, function () { prompt('now', T.nowHint, T.now, false, volley); }], [8.4, kimGo], [10.4, shutAsk]];
    else script = [[0.3, function () { say('', T.place); }], [3.2, function () { say('inf', T.inf); ultSoon('inf', 0.6); }], [6.4, function () { say('mar', T.mar); ultSoon('mar', 0.5); }],
      [9.2, function () { bigs(); say('cav', T.cav); }], [10.6, function () { prompt('now', T.nowHint, T.now, false, volley); }],
      [16.2, kimGo], [18.8, function () { say('cle', T.cle); }], [21, shutAsk]];
  }
  var autoShut = false, ema = 0, qualT = 0;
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
      bt += dt; S.t = bt; S.frames++;
      var p0 = performance.now();
      B.step(dt);
      while (si < script.length && bt >= script[si][0]) script[si++][1]();
      // 대본이 맡긴 필살기 · 가끔 저절로 터지는 필살기
      for (var i = volT.length - 1; i >= 0; i--) if (bt >= volT[i][0]) { B.ult(volT[i][1]); volT.splice(i, 1); }
      if (bt >= ultAt && !sweeping && !shutDone) { ultAt = bt + (short ? 2.6 : 2.2); B.ult(LINE[Math.floor(bt * 7.3) % LINE.length]); }
      if (kimWalk) { kimT -= dt; if (kimT <= 0) { kimT = short ? 0.17 : 0.24; if (V && !cm && B.kim) V.burst(B.kim.x, B.kim.y, ['#fff6d0', '#f6cf57'], 5, { spd: 16, up: 14, life: 0.5 }); if (B.kimStep()) { kimWalk = false; later(function () { if (B) { B.kimGone(); A('dark'); } }, 350); } } }
      // 문: 누른 만큼 닫힌다 (짧게 볼 때는 스스로)
      var gv = pr && pr.hold ? holdTick(dt) : gateC;
      if (autoShut && gateC < 1) gv = Math.min(1, gateC + dt / 1.5);
      if (gv > gateC) { gateC = gv; B.shutAt(gateC); if (gateC - gateT > 0.12) { gateT = gateC; A('walkStone'); } }
      if (gateC >= 1 && !shutDone) { shutDone = true; autoShut = false; onShut(); }
      if (sweeping) { sweepT -= dt; if (sweepT <= 0) { sweepT = 0.07; if (B.sweep(short ? 4 : 2) <= 0) { sweeping = false; endAt = bt + (short ? 1.2 : 2.2); if (V) V.cheer = V.time; } } }
      var evs = B.sim.drain(); handle(evs);
      var lv = B.live('ally') + B.live('enemy'); if (lv > S.peak) S.peak = lv;
      var p1 = performance.now();
      paint(dt, evs);
      var p2 = performance.now(); S.simMs += p1 - p0; S.drawMs += p2 - p1; if (p1 - p0 > S.simMax) S.simMax = p1 - p0; if (p2 - p1 > S.drawMax) S.drawMax = p2 - p1;      // 싸움과 그림에 든 시간 (DS.prologueInfo 로 읽는다)
      if (endAt && bt >= endAt) { endAt = 0; afterBattle(); }
    });
  }
  function onShut() {
    A('slam'); later(function () { A('boom'); }, 120);
    if (V && !cm) { V.shake = Math.max(V.shake, 0.6); V.flashA = Math.max(V.flashA, 0.12); }
    bgm(null);
    say('mon', T.mon);
    LINE.forEach(function (c, i) { volT.push([bt + 0.3 + i * 0.12, c]); });
    B.charge();
    later(function () { sweeping = true; sweepT = 0; }, short ? 700 : 1300);
  }
  function startBattle() {
    failAt('battle0');
    hideCard(); phase('battle');
    if (!B) build();
    plan(); bgm('boss');
    veil.classList.remove('on');
    last = performance.now(); bt = 0;
    paint(0, []);
    raf = requestAnimationFrame(battleTick);
  }
  // 멈춘 그림으로 보는 싸움 (움직임 줄이기): 엔진을 몇 초 돌려 한 장을 그리고, 말은 글 장면처럼 한 줄씩 넘긴다
  function stillBattle() {
    failAt('battle0');
    hideCard(); phase('battle');
    if (!B) build();
    bgm('boss');
    var i; for (i = 0; i < 120; i++) B.step(0.05);
    B.spawn(null, BIGS[0]); for (i = 0; i < 20; i++) B.step(0.05);
    B.count(B.sim.drain()); bt = 16; S.peak = B.live('ally') + B.live('enemy');
    // 한꺼번에 돌린 싸움의 지금 모습으로 화면의 사람들을 다시 세운다 (움직임 · 불꽃 없이 선 자리만)
    function resync() { V.vu = {}; B.sim.units.forEach(function (u) { if (!u.dead) V.vu[u.id] = V.mkVu(u, true); }); V.parts = []; V.floats = []; V.projs = []; V.lines = []; V.rings = []; V.shapes = []; V.tele = {}; V.shake = 0; V.flashA = 0; }
    function still() { if (!V) return; resync(); V.frame(0, []); drawNames(); }
    function redraw() { if (closed || !V) return; if (V.W !== cv.clientWidth || V.H !== cv.clientHeight) { fit(); aim(bt); still(); } timers.push(setTimeout(function () { guard(redraw); }, 400)); }
    fit(); aim(bt); still(); veil.classList.remove('on'); redraw();
    var lines = [['', T.place], ['inf', T.inf], ['cav', T.cav], ['kim', T.kimGo], ['kim', T.kimShut]], n = 0;
    function one() {
      if (n < lines.length) {
        var l = lines[n++]; say(l[0], l[1]); cardAt = performance.now();
        if (l[1] === T.kimShut) { B.kimGone(); B.sim.drain(); bt = 30; aim(bt); still(); }
        var t = later(function () { if (cardNext === go) go(); }, P.cardCalm);
        var go = function () { clearTimeout(t); cardNext = null; one(); };
        cardNext = go; return;
      }
      cardNext = null;
      prompt('push', T.pushCalmHint, T.pushCalm, false, function () {
        gateC = 1; B.shutAt(1); B.sweep(999); B.count(B.sim.drain());
        A('slam'); bgm(null); still(); say('mon', T.mon);
        later(afterBattle, 2600);
      });
    }
    one();
  }
  // ── 문이 닫힌 뒤: 고요 → 해돋이 → 이천 년 뒤의 저녁 → 넘겨주는 한 줄 ──
  function afterBattle() {
    failAt('after');
    phase('shut'); cap.hidden = true; doBox.hidden = true; pr = null; cut.innerHTML = '';
    veil.classList.add('on');
    later(function () {
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (V) { V.map = null; V.sim = null; V = null; } B = null; cv.hidden = true;      // 싸움은 여기서 놓아 준다 (뒤의 장면은 그림 한 장씩이다)
      cards(T.shut, dawn, cm ? P.cardCalm : short ? 2400 : 3000);
    }, cm ? 300 : 1200);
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
    var box = document.createElement('div'); box.className = 'prol-town';
    try { box.innerHTML = DS.daejeonArt ? DS.daejeonArt('strip').replace('viewBox="0 156 900 378"', 'viewBox="70 150 760 480"').replace('xMaxYMid meet', 'xMidYMid slice') : ''; } catch (x) { box.innerHTML = ''; }      // 전민동의 저녁 풍경 (daejeon.js)
    setPic('town', box);
    cards(short ? T.peaceShort : T.peace, lastCard);
  }
  function lastCard() {
    failAt('last');
    phase('last'); hideCard(); root.classList.remove('pic'); pic.classList.remove('on'); pic.innerHTML = '';
    tapEl.textContent = T.next;
    showCard(T.last, cm ? P.cardCalm : 3400, function () { A('ok'); end(false); });
    card.classList.add('last');
  }
  // ── 시작 ──
  o.pro = { info: info, end: end, state: S, tap: tapCard, prompt: function () { return pr; } };
  failAt('start');
  bgm('dark');
  phase('card'); veil.classList.add('on');
  cards(short ? T.introShort : T.intro, cm ? stillBattle : startBattle);
  // 글 장면이 떠 있는 동안 싸움터를 미리 짓고 한 장 그려 둔다 (지도와 그림 조각을 굽는 첫 프레임이 싸움 첫머리에서 끊기지 않게 · 검은 막 뒤라 보이지 않는다)
  later(function () { if (!B && S.ph === 'card') { build(); BIGS.forEach(function (id) { try { var u = DS.enemySpec(null, 1, { boss: id }); DS.spriteCanvas(u.sprite, u.pal, { hd: 1 }); } catch (x) {} }); paint(0, []); } }, 450);
  try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (x) {}      // 뒤에 가려진 단추(새로 시작)에 글쇠가 가지 않게
  function info() {
    var r = { ph: S.ph, caps: S.caps.slice(), cards: S.cards.slice(), prompts: S.prompts.map(function (p) { return { k: p.k, how: p.how }; }), t: Math.round(bt * 10) / 10, mode: S.mode, calm: S.calm, replay: S.replay, peak: S.peak, frames: S.frames, err: S.err, simMs: S.simMs, drawMs: S.drawMs, simMax: S.simMax, drawMax: S.drawMax, qual: S.qual, dpr: V ? V.dpr : 0,
      prompt: pr && !pr.done ? { k: pr.k, hold: pr.hold, v: pr.v } : null, gate: gateC, card: card.hidden ? '' : cardP.textContent, cap: cap.hidden ? '' : cap.innerText.replace(/\s+/g, ' ').trim() };
    if (B) { r.ally = B.live('ally'); r.enemy = B.live('enemy'); r.spawned = B.spawned; r.kills = B.kills; r.fell = B.fell; r.ults = B.ults; r.anc = Object.keys(B.anc).filter(function (c) { return !B.anc[c].dead; }).length; r.kim = !!(B.kim && !B.kim.dead); r.simT = Math.round(B.sim.t * 10) / 10; }
    return r;
  }
  return o;
}
// 시험과 이어 가기용
DS.prologueInfo = function () { return active && active.pro ? active.pro.info() : null; };
DS.prologueSkip = function () { if (active && active.pro) { active.pro.end(true); return true; } return false; };
DS.prologueOn = function () { return !!(active && active.isConnected); };
})();
