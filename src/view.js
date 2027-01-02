// 열 개의 깃발 — 화면 그리기 (카메라, 유닛, 연출)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var DIG = {
  '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001',
  '5': '111100111001111', '6': '111100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001111',
  '-': '000000111000000', '+': '000010111010000', '!': '010010010000010',
  '×': '000101010101000', 'M': '101111111101101', 'I': '111010010010111', 'S': '011100010001110'      // r26: 「MISS」도 픽셀 숫자처럼
};
function drawNum(g, str, cx, cy, s, col, out, ow) {
  var w = str.length * 4 * s - s, x0 = cx - w / 2, i, j; ow = ow || 0.5;      // r8: ow = 외곽선 두께(글자 칸의 배수). 붉은 땅의 아군 피해 숫자는 1
  if (DS.LUX && DS.ART !== 'pixel' && DS.numSmooth !== false) {      // 4.5.0: 고급 차림에서는 피해 숫자도 화면과 같은 매끈한 글꼴 (검정 테 + 제 빛깔)
    g.save(); g.font = '700 ' + (6.8 * s) + 'px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    g.lineWidth = Math.max(1.4, s * (1 + ow)); g.strokeStyle = '#0b0b0d'; g.strokeText(str, cx, cy + 5 * s); g.fillStyle = col; g.fillText(str, cx, cy + 5 * s); g.restore(); return;
  }
  if (DS.LUX) { out = '#0b0b0d'; if (ow < 0.75) ow = 0.75; }      // 4.1.0 고급: 검정 테를 조금 굵게 (어느 땅에서도 또렷이)
  for (var pass = 0; pass < 2; pass++) {
    g.fillStyle = pass ? col : out;
    for (i = 0; i < str.length; i++) {
      var b = DIG[str[i]]; if (!b) continue;
      for (j = 0; j < 15; j++) if (b[j] === '1') {
        var x = x0 + (i * 4 + j % 3) * s, y = cy + Math.floor(j / 3) * s;
        if (pass) g.fillRect(x, y, s, s); else g.fillRect(x - s * ow, y - s * ow, s * (1 + ow * 2), s * (1 + ow * 2));
      }
    }
  }
  // r4 hd: 글자 아래쪽 반 줄을 한 단계 짙게 — 오락실 숫자처럼 두 톤으로 또렷하게 (2배 지도 해상도의 반 픽셀)
  var dk = numShade(col); if (!dk) return;
  g.fillStyle = dk;
  for (i = 0; i < str.length; i++) {
    var b2 = DIG[str[i]]; if (!b2) continue;
    for (j = 9; j < 15; j++) if (b2[j] === '1' && (j >= 12 || b2[j + 3] !== '1')) g.fillRect(x0 + (i * 4 + j % 3) * s, cy + Math.floor(j / 3) * s + s * 0.5, s, s * 0.5);
  }
}
var numShC = {};
function numShade(c) { if (numShC[c] !== undefined) return numShC[c]; return (numShC[c] = /^#[0-9a-f]{6}$/i.test(c) && DS.shade ? DS.shade(c, -0.22) : null); }
var FXC = {
  fire: ['#ff9a3c', '#ffd75e', '#d9442b'], water: ['#6fb0e6', '#d6fbff', '#3d7fc6'], thunder: ['#fff0a0', '#ffffff'], holy: ['#ffffff', '#fff0a0'],
  dark: ['#b181e6', '#7446ad', '#2b2440'], heal: ['#7fcf6a', '#d6ffb0'], healDark: ['#b181e6', '#e0525e'], poison: ['#9ccc3c', '#5a8a2a'],
  quake: ['#a8754a', '#6f4a2c', '#d8c39a'], meteor: ['#ff9a3c', '#ffd75e', '#7a1f1f'], wind: ['#ffffff', '#cdd5e3'], slash: ['#ffffff', '#fff0a0'],
  thrust: ['#ffffff'], arrow: ['#f1ead9'], arrowRain: ['#f1ead9', '#a8754a'], buffRed: ['#ff6a7a', '#ffd0d6'], buffBlue: ['#62b0ee', '#d6ecff'], buffGold: ['#f6cf57', '#fff6d0'],
  fist: ['#ffb35a', '#fff0c0', '#f06a2a'], kick: ['#ffffff', '#ffd28a', '#f08a3a'], palm: ['#bfe8ff', '#ffffff', '#7fd0ff'], chi: ['#f6cf57', '#fff6d0', '#ffb35a'],      // 2.2.5 승려(무투가): 주먹 · 날아차기 · 기공장 · 부동심
  // 2.2.6 병과마다: 방패 치기 · 철벽 · 수호 · 돌파 · 급강하 · 작살 · 창벽 · 표식 · 등불 · 성역 · 얼음 · 저주
  shield: ['#cfe3ff', '#ffffff', '#5b8fd6'], guard: ['#62b0ee', '#d6ecff', '#ffffff'], cover: ['#9fd0ff', '#ffffff', '#5b8fd6'], charge: ['#ffe27a', '#fff6d0', '#e8bb45'],
  dive: ['#dff4ff', '#ffffff', '#62b0ee'], hook: ['#cdd5e3', '#8fd0ff', '#2f86a6'], brace: ['#bff0d8', '#ffffff', '#4c9a8a'], mark: ['#ff6a5a', '#ffd0c0', '#f1ead9'],
  ward: ['#ffe0a0', '#fff6d0', '#f09a4a'], sanct: ['#fff0a0', '#ffffff', '#f09a4a'], frost: ['#d6fbff', '#9fe8ec', '#5fa8e6'], curse: ['#b181e6', '#e6d4ff', '#4b2c7a']
};
var DIRS4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
var STC = { poison: '#9ccc3c', slow: '#9fe8ec', burn: '#ff9a3c', mark: '#ff6a5a', wet: '#6fb0e6' };      // 2.2.6 상태 빛깔 (머리 위 점 · 글자)
var FXS = { fire: 'fire', water: 'water', thunder: 'thunder', holy: 'holy', dark: 'dark', heal: 'heal', healDark: 'dark', poison: 'poison', quake: 'boom', meteor: 'boom',
            wind: 'wind', slash: 'slash', thrust: 'slash', arrow: 'arrow', arrowRain: 'arrow', buffRed: 'buff', buffBlue: 'buff', buffGold: 'buff', fist: 'punch', kick: 'kick', palm: 'qi', chi: 'buff',
            shield: 'shield', guard: 'guard', cover: 'guard', charge: 'charge', dive: 'leap', hook: 'hook', brace: 'guard', mark: 'arrow', ward: 'ward', sanct: 'ward', frost: 'frost', curse: 'curse' };
// r7: 기술마다 빛 [색, 반지름, 세기, 시간]
var LIGHTC = { fire: ['#ff8a2a', 20, 0.55, 0.5], meteor: ['#ff7a2a', 26, 0.6, 0.6], thunder: ['#cfe6ff', 22, 0.6, 0.25], holy: ['#fff0a0', 20, 0.5, 0.45],
  heal: ['#9ef08a', 14, 0.35, 0.45], dark: ['#b181e6', 16, 0.4, 0.45], water: ['#8fd0ff', 14, 0.3, 0.35], poison: ['#b6ff5a', 12, 0.28, 0.4], buffGold: ['#ffe27a', 14, 0.35, 0.4],
  fist: ['#ffb35a', 12, 0.35, 0.25], palm: ['#bfe8ff', 18, 0.5, 0.4], chi: ['#ffd75e', 18, 0.45, 0.5],
  frost: ['#bfefff', 14, 0.4, 0.35], ward: ['#ffe0a0', 14, 0.4, 0.45], sanct: ['#fff0a0', 18, 0.45, 0.5], guard: ['#9fd0ff', 14, 0.35, 0.4], charge: ['#ffe27a', 12, 0.35, 0.3], curse: ['#b181e6', 14, 0.35, 0.45] };
// 2.2.5 필살기 연출: 병과마다 빛깔과 꼴이 다르다 (합일 마스터는 그 묶음의 주인공 병과 · 성격 몫 필살기는 쓰는 이의 병과)
var ULTFX = {
  inf: { c: ['#cfe3ff', '#ffffff', '#5b8fd6'], k: 'shield' }, cav: { c: ['#ffe27a', '#fff6d0', '#e8bb45'], k: 'thrust' }, fly: { c: ['#dff4ff', '#ffffff', '#62b0ee'], k: 'wind' },
  mar: { c: ['#8fd0ff', '#d6fbff', '#2f86a6'], k: 'water' }, pike: { c: ['#bff0d8', '#ffffff', '#4c9a8a'], k: 'brace' }, arc: { c: ['#d6f5b0', '#ffffff', '#5fae5a'], k: 'arrow' },
  cle: { c: ['#ffd28a', '#fff6d0', '#f08a3a'], k: 'fist' }, mon: { c: ['#ffe0a0', '#ffffff', '#f09a4a'], k: 'holy' }, mag: { c: ['#d8c8ff', '#ffffff', '#8d6be0'], k: 'arcane' },
  sha: { c: ['#d2a8ff', '#9a6ad0', '#3a2458'], k: 'dark' }
};
var ULT_MASTER = { bm: 'inf', tm: 'arc', mm: 'mag' };
function ultCls(S, u) { var c = (S && S.cls) || (u && u.cls) || 'inf'; return ULT_MASTER[c] || c; }
DS.ultCls = ultCls;
var spotCv = null;      // 필살기의 어둠: 가운데가 뚫린 64×64 한 장 (쓰는 이 둘레만 밝다)
function spotTex() {
  if (spotCv) return spotCv;
  try { spotCv = document.createElement('canvas'); spotCv.width = 64; spotCv.height = 64; var g = spotCv.getContext('2d'), gr = g.createRadialGradient(32, 32, 6, 32, 32, 32); gr.addColorStop(0, 'rgba(6,4,12,0)'); gr.addColorStop(0.45, 'rgba(6,4,12,.35)'); gr.addColorStop(1, 'rgba(6,4,12,1)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); } catch (x) { spotCv = null; }
  return spotCv;
}
// 2.2.5 설정 「효과」: 보통 · 가볍게 (가볍게 = 알갱이 절반 남짓 · 덧그림 없이). 느린 기기(lowFx)도 덧그림은 저절로 줄인다
DS.fxLite = function () { var o = DS.G && DS.G.save && DS.G.save.opt; return !!(o && o.fxq === 'lite'); };
var BUFFTXT = { atk: '공격', def: '방어', quick: '퀵', ctr: '되치기', shd: '보호막' };
var PMAX = 240, SMAX = 48;      // 입자·모양 이펙트 상한 (3배속 난전에서도 넘지 않는다) · 2.2.5: 입자는 다 쓴 것을 모아 다시 쓴다 (프레임마다 새로 만들지 않는다)
// 지역의 공기: 테마마다 [종류, 개수(30 이하), 색] — 지도 바로 위, 예고 칸·유닛보다 아래에 그린다
var AMB = {
  grass: ['drift', 12, ['#ffffff', '#ffe27a', '#ffb3c6']], meadow: ['drift', 16, ['#f6f0c0', '#ffe27a', '#ffffff']], lake: ['drift', 10, ['#ffffff', '#d6fbff']],
  highland: ['drift', 9, ['#f1f6d0', '#ffffff']], jungle: ['drift', 14, ['#9be06a', '#d2f58a']], ruins: ['drift', 8, ['#d2f58a', '#ffffff']],
  coast: ['drift', 9, ['#ffffff', '#dff6ff']], isle: ['drift', 11, ['#ffffff', '#bff0e0']],
  desert: ['sand', 16, ['#f6e2a8', '#fff3cf']], canyon: ['sand', 12, ['#d8b88a', '#f0d6aa']], sky: ['sand', 10, ['#ffffff', '#dff0ff']], tomb: ['mote', 10, ['#e9cc84', '#fff3cf']],
  styx: ['fog', 22, ['#aab6d6', '#b6ffd0']], swamp: ['fog', 18, ['#a8b89a', '#d6ff8a']], rot: ['fog', 18, ['#b0aa80', '#d6ff8a']], plague: ['fog', 18, ['#b4b6a0', '#b6ff5a']],
  nether: ['mote', 22, ['#b181e6', '#e0c8ff']], palace: ['mote', 16, ['#f6cf57', '#b181e6']], moon: ['mote', 10, ['#ffffff', '#c9c9d9']],
  blood: ['ash', 24, ['#d9c2c6', '#8f7a80', '#ff8a6a']], war: ['ash', 14, ['#b0a890', '#77705e']],
  lava: ['ember', 26, ['#ff9a3c', '#ffd75e', '#d9442b']], volcano: ['ember', 20, ['#ff9a3c', '#ffd75e', '#d9442b']],
  snow: ['snow', 30, ['#ffffff', '#dfe8f0']]
};

// 2.6 계절의 공기: 온화한 땅(DS.seasonLand)은 봄에 꽃잎 · 가을에 낙엽 · 겨울에 눈 (여름은 지역의 것 그대로)
var SEA_AMB = { 0: ['petal', 14, ['#ffd0dc', '#ffb3c6', '#ffffff']], 2: ['leaf', 14, ['#e08a3c', '#c0522a', '#eab04a']], 3: ['snow', 26, ['#ffffff', '#dfe8f0']] };
function ambOf(theme, season) { return (season != null && SEA_AMB[season] && DS.seasonLand && DS.seasonLand(theme) ? SEA_AMB[season] : null) || AMB[theme]; }
// 지역의 빛(2.8): 화면 가장자리를 테마 색으로 어둡게 + 아주 옅은 색조. 장면마다 64×64 한 장을 미리 그려 늘여 쓴다
// 2.15 gfx 지역의 빛깔: [가장자리 어둠 0~1, 위쪽 빛 [r,g,b,a], 아래쪽 빛 [r,g,b,a], 가장자리 색 [r,g,b] (없으면 남빛)] — 위에서 아래로 흐르는 옅은 빛(합쳐 10% 안쪽)을 같은 한 장에 함께 굽는다 (그리기는 그대로 한 번)
//   어두운 땅(저승 · 늪 · 잿빛 · 용암)은 가장자리를 덜 어둡게, 검정 대신 그 땅의 빛으로 — 더 어두워지지 않고 따뜻해진다
var VIG = {
  grass: [0.18, [255, 214, 160, 0.055], [255, 236, 190, 0.03]], meadow: [0.16, [255, 244, 190, 0.06], [200, 235, 170, 0.035]], lake: [0.18, [190, 225, 255, 0.06], [220, 245, 235, 0.03]],
  highland: [0.2, [200, 220, 255, 0.065], [240, 235, 210, 0.03]], jungle: [0.26, [90, 170, 80, 0.07], [40, 110, 60, 0.04]], ruins: [0.26, [220, 220, 170, 0.05], [150, 170, 120, 0.035]],
  coast: [0.16, [150, 205, 255, 0.075], [255, 232, 185, 0.04]], isle: [0.18, [150, 235, 225, 0.07], [255, 240, 200, 0.035]], desert: [0.22, [255, 170, 70, 0.09], [255, 205, 130, 0.05]],
  canyon: [0.24, [255, 150, 80, 0.075], [230, 140, 90, 0.04]], sky: [0.18, [215, 232, 255, 0.07], [255, 250, 235, 0.03]], snow: [0.2, [190, 225, 255, 0.08], [230, 240, 255, 0.04]],
  tomb: [0.32, [255, 196, 110, 0.06], [200, 150, 90, 0.04], [20, 12, 14]], moon: [0.3, [170, 185, 255, 0.07], [150, 160, 220, 0.04]], war: [0.3, [190, 150, 100, 0.06], [120, 100, 70, 0.04], [18, 12, 12]],
  styx: [0.36, [90, 150, 130, 0.085], [70, 110, 90, 0.05], [8, 14, 20]], swamp: [0.35, [100, 140, 80, 0.085], [70, 100, 60, 0.05], [10, 14, 12]], rot: [0.35, [140, 135, 70, 0.08], [100, 100, 50, 0.05], [14, 14, 8]],
  plague: [0.35, [125, 150, 70, 0.08], [90, 110, 50, 0.05], [12, 14, 8]], nether: [0.38, [140, 90, 200, 0.085], [110, 60, 160, 0.05], [14, 6, 26]], palace: [0.35, [160, 110, 200, 0.07], [220, 170, 90, 0.04], [14, 8, 24]],
  blood: [0.36, [190, 90, 70, 0.075], [150, 70, 60, 0.05], [22, 8, 10]], lava: [0.38, [200, 60, 30, 0.07], [255, 110, 40, 0.09], [26, 6, 6]], volcano: [0.36, [200, 80, 40, 0.065], [255, 120, 50, 0.075], [24, 8, 6]]
};
// 계절의 빛 (온화한 땅만): [r, g, b, 위쪽 a, 아래쪽 a] — 봄은 옅은 분홍, 여름은 햇빛, 가을은 노을빛, 겨울은 찬 푸른빛. 계절 빛이 얹히면 지역의 빛은 0.7배로 줄여 합이 넘치지 않게
var VIG_SEA = [[255, 205, 220, 0.03, 0.01], [255, 240, 150, 0.04, 0.015], [255, 160, 80, 0.055, 0.03], [180, 215, 255, 0.06, 0.035]];
// r8 gfx: 붉은·보랏빛 땅(용암·화산·저승·궁)은 예고 칸의 붉은 채움을 한 단계 밝게(값 = 채움 r,g,b — 글이 말하는 「붉은 칸」 그대로), 적에게 밝은 윗 테를, 아군 피해 숫자를 더 밝게 — 바닥과 같은 색으로 녹지 않게
// (잿빛 변경 blood 는 바닥이 재색이 되어 뺐다 — 기본 빨강이 잘 보인다)
var HOT = { lava: '255,104,128', volcano: '255,104,128', nether: '255,92,84', palace: '255,92,84' };
var stripeC = {};
function stripeTex(col, ph) {      // 16×16 빗금 한 장(8박자) — 예고 칸 위를 흐른다. 칸마다 drawImage 한 번
  var key = col + ph, cv = stripeC[key], g, x, y;
  if (cv) return cv;
  cv = document.createElement('canvas'); cv.width = 16; cv.height = 16; g = cv.getContext('2d'); g.fillStyle = col;
  for (y = 0; y < 16; y++) for (x = 0; x < 16; x++) if (((x + y + ph) & 7) < 2) g.fillRect(x, y, 1, 1);
  return (stripeC[key] = cv);
}
// r8 gfx: 화면 안에 적의 예고 칸이 떠 있는가 — 그동안은 용병 잡담(game.js mercTalk)을 미룬다. 기술명·실패 사유(엔진 say)는 막지 않는다
function teleHostile(v) {
  var x0 = v.cam.x / 16 - 1, y0 = v.cam.y / 16 - 1, x1 = (v.cam.x + v.W / v.k) / 16, y1 = (v.cam.y + v.H / v.k) / 16, k, T, i, q;
  for (k in v.tele) { T = v.tele[k]; if (T.side !== 'enemy') continue; for (i = 0; i < T.tiles.length; i++) { q = T.tiles[i]; if (q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1) return true; } }
  return false;
}
// r26: 노린 적의 조준 꺾쇠 — 네 귀퉁이가 천천히 돌고 숨 쉰다. 머리 위에 작은 ▼ 가 1px 까딱인다
function reticle(g, cx, cy, big, t, still, topY) {
  var r = (big ? 13 : 9) + (still ? 0 : Math.sin(t * 6) * 0.8), a = still ? 0 : t * 1.6, L = big ? 5 : 4, i;
  g.save(); g.translate(cx, cy); g.rotate(a);
  for (var pass = 0; pass < 2; pass++) {
    g.fillStyle = pass ? '#ff4d6d' : 'rgba(27,22,38,.85)'; var o = pass ? 0 : 0.5, th = pass ? 1 : 2;
    for (i = 0; i < 4; i++) { g.fillRect(-r - o, -r - o, L + o, th); g.fillRect(-r - o, -r - o, th, L + o); g.rotate(Math.PI / 2); }
  }
  g.restore();
  var by = Math.round(topY - (still ? 0 : (Math.sin(t * 5) > 0 ? 1 : 0)));
  g.fillStyle = '#1b1626'; g.fillRect(cx - 3.5, by - 0.5, 7, 1); g.fillRect(cx - 2.5, by + 0.5, 5, 1); g.fillRect(cx - 1.5, by + 1.5, 3, 1);
  g.fillStyle = '#ff4d6d'; g.fillRect(cx - 2.5, by, 5, 0.75); g.fillRect(cx - 1.5, by + 0.75, 3, 0.75); g.fillRect(cx - 0.5, by + 1.5, 1, 0.75);
}
// r26: 붉은 가장자리 (64×64 한 장을 늘려 그린다) · 기술 색 번쩍임 · 해로운 기술 갈래
function redVignette() {
  var cv, g, gr;
  try { cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; g = cv.getContext('2d'); } catch (x) { return null; }
  gr = g.createRadialGradient(32, 32, 14, 32, 32, 46); gr.addColorStop(0, 'rgba(170,0,24,0)'); gr.addColorStop(0.55, 'rgba(170,0,24,.25)'); gr.addColorStop(1, 'rgba(170,0,24,.95)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return cv;
}
function markBrk(g, x, y, w, t, still) {      // 2.2.6 표식이 남은 적: 칸 네 모서리의 붉은 꺾쇠 (천천히 숨 쉰다)
  var p = still ? 0 : Math.round((Math.sin(t * 5) + 1) * 0.6), a = x - p, b = y - p, c = x + w - 1 + p, d = y + w - 1 + p;
  g.fillStyle = '#ff6a5a'; g.globalAlpha = 0.9;
  g.fillRect(a, b, 3, 1); g.fillRect(a, b, 1, 3); g.fillRect(c - 2, b, 3, 1); g.fillRect(c, b, 1, 3);
  g.fillRect(a, d, 3, 1); g.fillRect(a, d - 2, 1, 3); g.fillRect(c - 2, d, 3, 1); g.fillRect(c, d - 2, 1, 3);
  g.globalAlpha = 1;
}
function hexA(hex, a) { var h = String(hex).replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; var n = parseInt(h, 16); if (isNaN(n)) return 'rgba(255,255,255,' + a.toFixed(3) + ')'; return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + Math.max(0, a).toFixed(3) + ')'; }
var HOSTILE_FX = { slash: 1, thrust: 1, fire: 1, thunder: 1, quake: 1, dark: 1, wind: 1, arrowRain: 1, poison: 1, arrow: 1, water: 1, holy: 1, meteor: 1, fist: 1, kick: 1, palm: 1, shield: 1, charge: 1, dive: 1, hook: 1, mark: 1, frost: 1, curse: 1 };
var vigC = {};
function vigA(c, k) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (c[3] * k).toFixed(4) + ')'; }
function vignette(theme, season) {
  var v = VIG[theme] || [0.2, null, null], se = season != null && season >= 0 && season <= 3 && DS.seasonLand && DS.seasonLand(theme) ? season : -1, key = theme + ':' + se, cv = vigC[key], g, gr, e = v[3] || [10, 8, 22], S = se >= 0 ? VIG_SEA[se] : null, k = S ? 0.7 : 1;
  if (cv) return cv;
  try { cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; g = cv.getContext('2d'); } catch (x) { return null; }
  if (v[1] && v[2]) { gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, vigA(v[1], k)); gr.addColorStop(1, vigA(v[2], k)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }      // 지역의 빛깔: 위(먼 쪽)에서 아래(가까운 쪽)로
  if (S) { gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(' + S[0] + ',' + S[1] + ',' + S[2] + ',' + S[3] + ')'); gr.addColorStop(1, 'rgba(' + S[0] + ',' + S[1] + ',' + S[2] + ',' + S[4] + ')'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }      // 계절의 빛
  gr = g.createRadialGradient(32, 30, 14, 32, 32, 46); gr.addColorStop(0, 'rgba(' + e[0] + ',' + e[1] + ',' + e[2] + ',0)'); gr.addColorStop(1, 'rgba(' + e[0] + ',' + e[1] + ',' + e[2] + ',' + v[0] + ')');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return (vigC[key] = cv);
}
// 2.15 gfx: 화면 가득 늘여 그리는 작은 그림(지역의 빛 · 붉은 가장자리)은 화면 절반 크기로 한 번만 부드럽게 늘여 두고, 프레임마다는 보간 없이 그린다
//   (64×64 를 프레임마다 화면 가득 부드럽게 늘이는 것이 느린 기기에서 프레임의 큰 몫이었다 — 재 보니 보간 없는 그리기의 네댓 배). 그림 · 화면 크기가 바뀔 때만 다시 만든다
function fitSheet(V, src, slot) {
  var w = Math.max(1, Math.ceil(V.cv.width / 2)), h = Math.max(1, Math.ceil(V.cv.height / 2)), c = V[slot], g;
  if (c && c._of === src && c.width === w && c.height === h) return c;
  try {
    if (!c) c = document.createElement('canvas'); c.width = w; c.height = h; g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, w, h); c._of = src; V[slot] = c;
  } catch (x) { return src; }
  return c;
}
// 2.3.0 큰 몸: 화면의 자리(v.x · v.y)는 몸의 가운데 칸 (엔진의 u.x · u.y 는 왼쪽 위 칸) — 연출 · 숫자 · 카메라가 몸 한가운데에 선다
function fox(u) { return u && u.fw > 1 ? (u.fw - 1) / 2 : 0; }
function foy(u) { return u && u.fh > 1 ? (u.fh - 1) / 2 : 0; }
function fpBig(u) { return !!u && ((u.fw || 1) > 1 || (u.fh || 1) > 1); }
function View(cv) {
  this.cv = cv; this.g = cv.getContext('2d');
  this.sim = null; this.maps = null; this.mw = 0; this.mh = 0;
  this.vu = {}; this.parts = []; this.floats = []; this.projs = []; this.hfx = null; this.hfA = null; this.lines = []; this.rings = []; this.shapes = []; this.tele = {};
  this.lastAtk = {}; this.lastSkill = null; this.stop = 0; this.stopT = -9; this.flashA = 0; this.theme = null;
  this.lights = []; this.cam = { x: 0, y: 0 }; this.pan = { x: 0, y: 0 }; this.k = 2; this.dpr = 1; this.W = 0; this.H = 0;
  this.inset = { top: 0, bottom: 0 }; this.focus = null; this.sel = null; this.aim = null; this.mark = null; this.tgt = null;
  this.time = 0; this.shake = 0; this.pois = []; this.guide = null; this.snap = true; this.sfxT = {}; this.labels = null; this.decor = []; this.fallen = []; this.cer = {};
}
DS.View = View;
var V = View.prototype;

var MAPC = null;
// 8.3.1 땅 미리 굽기: 출전 창을 읽는 동안 그 싸움터의 땅을 한 장 구워 둔다. 「입장」을 누르면 굽느라 멈추지 않고 그대로 쓴다.
//   한 장만 쥐고, 쓰거나 창을 닫으면 놓는다. 줄 · 빛깔 · 계절 · 소품이 하나라도 다르면 쓰지 않고 새로 굽는다.
var WARM = null;
function warmKey(m) { return JSON.stringify([m.rows, m.theme || '', m.season == null ? null : m.season, m.seed, m.pois ? 1 : 0, m.decor || []]); }
function warmSeason(m) { if (m.season == null && DS.seasonNow && DS.seasonLand && DS.seasonLand(m.theme)) { var n = DS.seasonNow(); if (n != null) m.season = n; } return m; }
DS.mapWarm = function (s, sv) {
  if (!s || s.pit || s.stand || typeof document === 'undefined') return false;
  try {
    var b = DS.buildScenario(s, DS.partySpecs ? DS.partySpecs(sv).length : sv.party.length, sv.chars[sv.hero] ? sv.chars[sv.hero].cls : 'inf');
    if (s.id === 23 && s.boss === 'swarm' && !s.gen && b.decor && b.posts && DS.marketFronts) DS.marketFronts(b, sv);      // game.js startScenario 와 같은 손질
    var m = warmSeason({ rows: b.map, theme: b.theme, seed: s.id, decor: DS.ART === 'new' || DS.ART == null ? b.decor || [] : [] }), k = warmKey(m);
    if (WARM && WARM.k === k) return true;
    WARM = null; var c = DS.paintMap(m, 0); if (DS.w3On && DS.w3On(m) && !(c && c._w3)) return false;      // 땅 그림을 아직 읽는 중이면 쥐지 않는다 (읽기는 시작되었다)
    WARM = { k: k, c: c }; return true;
  } catch (x) { WARM = null; if (DS.DEBUG) throw x; return false; }
};
DS.mapWarmOff = function () { WARM = null; };
DS.mapWarmHas = function () { return !!WARM; };
function warmTake(m) { var w = WARM; WARM = null; if (!w) return null; DS.mapWarmHit = (DS.mapWarmHit || 0) + (w.k === warmKey(m) ? 1 : 0); return w.k === warmKey(m) ? w.c : null; }
V.setScene = function (sim, map) {
  this.sim = sim; this.map = map;
  if (map.season == null && DS.seasonNow && DS.seasonLand && DS.seasonLand(map.theme)) { var sn0 = DS.seasonNow(); if (sn0 != null) map.season = sn0; }      // 2.6 계절: 온화한 땅은 달력의 계절 빛깔로 굽는다 (tiles.js palOf)
  var mc = MAPC && MAPC.rows === map.rows && MAPC.season === map.season && MAPC.theme === map.theme ? MAPC : null;      // 2.13.0: 넓어진 들판은 굽는 데 네 배가 든다 — 마지막 들판 한 장을 쥐고 있다가 (시나리오 · 마을에서) 돌아오면 그대로 쓴다
  var peaks = sim && sim.fld && sim.fld.zone === 'starfall';
  this.maps = mc ? mc.maps : peaks ? [DS.tenPeaks.paint(map),null] : [warmTake(map) || DS.paintMap(map, 0), null];      // r4 hd: 2배 지도는 굽는 데 품이 들어, 물결 둘째 장은 장면이 뜬 뒤 쉴 때 굽는다 (그동안은 첫 장)
  if (peaks) this.maps[1] = this.maps[0];
  if (!mc && sim && sim.mode === 'zone') MAPC = { rows: map.rows, season: map.season, theme: map.theme, maps: this.maps };
  // r30: 둘째 장은 덩이 일감으로 쉴 때 조금씩 (한 번에 굽던 때는 장면이 뜨고 1.5초 뒤 300ms 넘게 멈췄다). 한 조각은 8ms 안쪽, 남으면 다음 쉼에
  var selfM = this, mapM = map, job = null, ric = typeof requestIdleCallback === 'function', bake = function (dl) {
    if (selfM.map !== mapM || selfM.maps[1]) return;
    try {
      if (!job) job = DS.paintMapJob ? DS.paintMapJob(mapM, 1, selfM.maps[0]) : { step: function () { job.cv = DS.paintMap(mapM, 1); job.done = true; return true; } };
      var t0 = performance.now();
      while (!job.step()) { if ((dl && dl.timeRemaining ? dl.timeRemaining() < 2 : false) || performance.now() - t0 > 8) break; }
      if (job.done) { selfM.maps[1] = job.cv; if (selfM.maps[0]) { selfM.maps[0]._src = null; selfM.maps[0]._keep = null; } return; }
    } catch (x) { selfM.maps[1] = null; if (selfM.maps[0]) selfM.maps[0]._src = null; return; }      // 둘째 장이 없으면 첫 장만 (물결이 멈출 뿐)
    if (ric) requestIdleCallback(bake, { timeout: 50 }); else setTimeout(bake, 20);
  };
  if (ric) requestIdleCallback(bake, { timeout: 1500 }); else setTimeout(bake, 400);
  this.mw = map.rows[0].length; this.mh = map.rows.length;
  this.vu = {}; this.parts = []; this.floats = []; this.projs = []; this.hfx = null; this.hfA = null; this.lines = []; this.rings = []; this.shapes = []; this.tele = {};
  this.luxs = []; this.luxAt = -9;
  this.lastAtk = {}; this.lastSkill = null; this.stop = 0; this.flashA = 0; this.theme = map.theme || null; this.hotC = HOT[this.theme] || null; this.hot = !!this.hotC;
  this.amb = []; var am = this.ambA = ambOf(this.theme, map.season), ai;      // 공기 입자는 장면마다 한 번만 만든다 (프레임마다 새로 만들지 않는다)
  for (ai = 0; am && ai < am[1]; ai++) this.amb.push({ x: Math.random(), y: Math.random(), s: Math.random() });
  this.pois = map.pois || []; this.shopSigns = []; this.bow = null; this.aim = null; this.mark = null; this.tgt = null; this.guide = null; this.pan = { x: 0, y: 0 }; this.snap = true;
  this.decor = map.decor || []; this.fallen = []; this.cer = {}; this.graves = []; this.dsUsed = {}; this.dq = []; this.dz = null; this.zk = 1; this.slowF = 1; this.finT = 0; this.cheer = null; this.lastSk = {}; this.spot = null;      // r16 fx: 오름 연출은 장면이 바뀌면 끝
  this.vig = vignette(this.theme, map.season);      // 2.15 gfx: 지역 · 계절의 빛깔까지 한 장에
  if (this.skReset) this.skReset();      // 2.7 기술 연출: 장면이 바뀌면 걸린 안무 · 그림 조각을 비운다
  // r7: 물(1)·용암(2) 칸 표 — 매 프레임 화면 안 칸만 훑는다. 광원 목록 비우기, 장면 전환(디더 페이드인) 시작
  this.lights = []; this.wet = null; this.wetN = 0; this.lavaN = 0;
  this.rain = []; for (ai = 0; RAIN[this.theme] && ai < RAIN[this.theme]; ai++) this.rain.push({ x: Math.random(), y: Math.random(), s: Math.random() });
  if (DS.TILE_CH) { var wy, wx, wk; this.wet = new Uint8Array(this.mw * this.mh);
    for (wy = 0; wy < this.mh; wy++) for (wx = 0; wx < this.mw; wx++) { wk = DS.TILE_CH[map.rows[wy][wx]]; if (wk === 'water' || wk === 'ford') { this.wet[wy * this.mw + wx] = 1; this.wetN++; } else if (wk === 'lava') { this.wet[wy * this.mw + wx] = 2; this.wetN++; this.lavaN++; } } }
  // 2.15 gfx 구름 그림자: 탁 트인 땅에서 지도 넓이에 맞춰 몇 장 (지도 자리 기준으로 천천히 흘러 한 바퀴 돈다). 굴 · 성 안(바닥 · 벽이 많은 지도)에는 없다
  this.clouds = null;
  if (CLOUD[this.theme] && this.mw * this.mh >= 200) {
    var inN = 0, cn = Math.max(1, Math.min(6, Math.round(this.mw * this.mh / 650))), cw0;
    if (DS.TILE_CH) for (ai = 0; ai < this.mh; ai++) { var rw = map.rows[ai], rj; for (rj = 0; rj < rw.length; rj++) if (rw[rj] === '_' || rw[rj] === '#') inN++; }
    if (inN < this.mw * this.mh * 0.25) for (this.clouds = [], ai = 0; ai < cn; ai++) { cw0 = 150 + Math.random() * 80; this.clouds.push({ x: (this.mw * 16 + 480) * (ai + Math.random() * 0.7) / cn - 240, y: this.mh * 16 * ((ai * 0.618 + Math.random() * 0.25) % 1) - cw0 * 0.3, w: cw0, h: cw0 * 0.62, k: ai % 3, v: 4.5 + Math.random() * 3 }); }
  }
  this.lowFx = false; this.ema = 0.016;
  this.trans = { t0: (typeof performance !== 'undefined' ? performance.now() : Date.now()) };
  var self = this;
  sim.units.forEach(function (u) { self.vu[u.id] = self.mkVu(u, true); });
  sim.ev = sim.ev.filter(function (e) { return e.t !== 'spawn'; });
  this.resize();
};
V.mkVu = function (u, instant) { var cx = u.x + fox(u), cy = u.y + foy(u); return { u: u, x: cx, y: cy, fx: cx, fy: cy, tx: cx, ty: cy, t: 1, dur: 1, flash: 0, lunge: null, hit: null, alpha: instant ? 1 : 0, dying: -1, dieDur: 0.4, bob: Math.random() * 6, fn: 0, fnT: -9, tn: 0, tnT: -9 }; };
V.resize = function () {
  var cw = this.cv.clientWidth || 360, ch = this.cv.clientHeight || 640;
  this.dpr = Math.min(3, window.devicePixelRatio || 1);
  this.cv.width = Math.round(cw * this.dpr); this.cv.height = Math.round(ch * this.dpr);
  this.W = cw; this.H = ch;
  var kb = Math.min(cw / (Math.min(this.mw || 12, 12.5) * 16), ch / (9.5 * 16));      // 2.2.1 까지의 배율 (폭 12.5칸 · 높이 9.5칸)
  var zo = DS.zoomOf ? DS.zoomOf() : 1, ins = this.inset || {}, kf = this.mw ? Math.min(cw / (this.mw * 16), Math.max(ch * 0.5, ch - (ins.top || 0) - (ins.bottom || 0)) / (this.mh * 16)) : 0;      // 2.2.2: 지도 보기(설정) — 보통은 가로·세로 1.3배 칸 · 단 지도 전체가 화면(위아래 판 사이)에 들어오는 배율보다 더 멀리 빼지는 않는다
  this.k0 = Math.max(kb / zo, Math.min(kb, kf)); this.kb = kb;      // 2.12.1: kb = 「가까이」 보기의 배율 (큰 기술 연출이 다가갈 곳)
  if (this.sim && this.sim.mode === 'town' && this.mw) {      // 2.6 마을: 지도가 위아래 판 사이를 꽉 채우고(세로 화면) 맹주를 따라 옆으로 민다 — 위아래의 빈 하늘을 메운다. 가로 화면은 폭을 채우고 위아래로 민다
    var kt = Math.max((ch - (ins.top || 0) - (ins.bottom || 0)) / (this.mh * 16), cw / (this.mw * 16));
    this.k0 = Math.max(this.k0, Math.min(kt, kb * 1.5));
  }
  this.k = this.k0 * (this.zk || 1);      // r16 fx: k0 = 바탕 배율, k = 죽음 연출의 줌을 곱한 배율
  this.snap = true;
};
V.sfx = function (name, arg) {
  var now = this.time; if (this.sfxT[name] && now - this.sfxT[name] < 0.07) return;
  this.sfxT[name] = now; DS.Audio.sfx(name, arg);
};
V.onScreen = function (tx, ty) {
  var x = tx * 16 - this.cam.x, y = ty * 16 - this.cam.y;
  return x > -32 && y > -32 && x < this.W / this.k + 32 && y < this.H / this.k + 32;
};
V.tileAt = function (cx, cy) {
  var r = this.cv.getBoundingClientRect();
  var fx = ((cx - r.left) / this.k + this.cam.x) / 16, fy = ((cy - r.top) / this.k + this.cam.y) / 16;
  return { x: Math.floor(fx), y: Math.floor(fy), fx: fx, fy: fy };      // 2.2.2: fx·fy — 칸 안의 자리 (멀리 볼 때 유닛을 조금 빗맞혀도 고른다)
};
// ───────── 2.12.1 큰 기술 연출: 삼합기 · 필살기 · 큰 보스의 비기를 쓰면 1배속으로 늦추고, 멀리 보고 있으면 그쪽으로 다가간다 (실제 시간) ─────────
//   spotSet({ id | ids | x,y, dur, want, hold }) — want: 「가까이」 보기 배율(kb)에 견준 바라는 배율 (1 = 가까이 보기만큼). 이미 그만큼 가까우면 줌은 없고 늦춤 · 따라가기만
//   hold: 끝을 spotEnd 가 알린다 (삼합기). 움직임 줄이기면 줌 없이
var SPOT = { zIn: 0.35, zOut: 0.45, max: 1.6, holdCap: 14 };
V.spotZ = function (want) { if (calmFx() || !this.kb || !this.k0) return 1; return Math.max(1, Math.min(SPOT.max, (want || 1) * this.kb / this.k0)); };
V.spotSet = function (o) {
  var S = this.spot; if (S && S.hold && !o.hold) return false;      // 삼합기가 도는 동안 다른 필살기가 끼어들지 않는다
  this.spot = { id: o.id, ids: o.ids, x: o.x, y: o.y, t: 0, dur: o.dur || 1.5, z: this.spotZ(o.want), cur: S ? S.cur : 1, hold: !!o.hold };
  return true;
};
V.spotMove = function (x, y, want) { var S = this.spot; if (!S) return; S.x = x; S.y = y; S.id = null; S.ids = null; if (want) S.z = Math.max(S.z, this.spotZ(want)); };
V.spotEnd = function (after) { var S = this.spot; if (S) { S.hold = false; S.dur = S.t + (after || 0) + SPOT.zOut; } };
V.spotTick = function (dt) {
  var S = this.spot; if (!S) return 1;
  S.t += dt; if (S.hold && S.t > SPOT.holdCap) this.spotEnd();
  var out = !S.hold && S.t >= S.dur - SPOT.zOut, tgt = out ? 1 : S.z;      // 바라는 배율로 부드럽게 다가가고, 끝날 때 부드럽게 물러난다
  S.cur += (tgt - S.cur) * Math.min(1, dt * (out ? 7 : 1 / SPOT.zIn * 2));
  if (!S.hold && S.t >= S.dur) { this.spot = null; return 1; }
  return S.cur;
};
V.spotFocus = function () {
  var S = this.spot, self = this; if (!S) return null;
  if (S.ids) { var n = 0, x = 0, y = 0; S.ids.forEach(function (id) { var w = self.vu[id]; if (w && w.dying < 0) { n++; x += w.x; y += w.y; } }); if (n) return { x: x / n, y: y / n }; }
  if (S.id != null) { var w = this.vu[S.id]; if (w) return w; }
  return S.x != null ? { x: S.x, y: S.y } : null;
};
V.spotOn = function () { return !!this.spot; };
V.screenOf = function (tx, ty) { return { x: (tx * 16 + 8 - this.cam.x) * this.k, y: (ty * 16 + 8 - this.cam.y) * this.k }; };
V.casting = function () { return teleHostile(this); };      // r8 gfx: 화면 안에 적 예고가 떠 있다 (game.js mercTalk 가 잡담을 미룰 때 본다)

// ── 연출 ──
V.burst = function (tx, ty, cols, n, o) {
  o = o || {};
  if (this.fxK < 1 && n > 1) n = Math.ceil(n * this.fxK);      // 2.2.5 설정 「효과: 가볍게」
  n = Math.min(n, PMAX - this.parts.length);
  var pool = this.pfree || (this.pfree = []), p;
  for (var i = 0; i < n; i++) {
    var a = Math.random() * Math.PI * 2, sp = (o.spd || 26) * (0.4 + Math.random() * 0.8);
    p = pool.length ? pool.pop() : {};
    p.x = tx * 16 + 8 + (Math.random() - 0.5) * (o.spread || 8); p.y = ty * 16 + 8 + (Math.random() - 0.5) * (o.spread || 8);
    p.vx = Math.cos(a) * sp * (o.flat ? 1 : 0.8); p.vy = Math.sin(a) * sp * 0.8 - (o.up || 0); p.g = o.grav == null ? 30 : o.grav;
    p.life = (o.life || 0.45) * (0.6 + Math.random() * 0.6); p.t = 0; p.c = cols[i % cols.length]; p.s = o.size || (Math.random() < 0.4 ? 2 : 1);
    p.k = partKind(p.c, o, i, this.lite ? 999 : this.parts.length);      // 2.15.0: 알갱이의 모양 (새 그림 모드 · 픽셀 모드 · 가볍게 · 붐빌 때는 0 = 사각형)
    this.parts.push(p);
  }
};
function floatW(t) { for (var i = 0, w = 0; i < t.length; i++) w += t.charCodeAt(i) > 0x2e80 ? 11.5 : 6.5; return w; }      // 화면 픽셀 어림 (12px 글자)
V.float = function (tx, ty, text, col, o) {
  o = o || {};
  var f = { x: tx * 16 + 8 + (o.dx || 0), y: ty * 16 - 2 + (o.dy || 0), text: named(String(text)), col: col, t: 0, life: (o.life || 0.9) * (o.num && this.spd >= 2 ? 0.7 : 1), num: !!o.num, big: !!o.big, small: !!o.small, delay: o.delay || 0, ow: o.ow || 0,
    s: o.s || 0, pk: o.pk || 0, vx: o.vx || 0, out: o.out || null, slow: !!o.slow, call: !!o.call, leg: o.leg || null, ico: o.ico || null };      // r26: s 크기 · pk 튀는 크기 · vx 옆으로 · slow 천천히 오름 · call 기술 외침 판
  if (!f.num) {      // 2.8.0: 같은 자리에 아직 떠 있는 글자(전리품 이름·말·별명)가 있으면 한 줄 위로 쌓는다 — 서로 포개져 읽히지 않던 것
    f.w = floatW(f.text);      // 2.14.0: 글자 너비(어림)로 견준다: 옆 칸의 긴 글자(「보호막 깨짐」 · 「게이지 −40」)끼리 옆으로 포개지던 것
    for (var k = 0, moved = true, kk = this.k || 2; moved && k < 6; k++) { moved = false;
      for (var j = 0; j < this.floats.length; j++) { var q = this.floats[j];
        if (q.num || q.t > q.life * 0.6 || !q.leg !== !f.leg) continue;      // 전설 말은 제 줄(숫자 · 외침보다 위)에서 저희끼리만 쌓는다
        if (Math.abs(q.x - f.x) < Math.max(28, ((q.w || 0) + f.w) / 2 / kk + 3) && Math.abs(q.y - f.y) < 9) { f.y = q.y - 10; moved = true; }
      } }
  }
  if (this.floats.length > 48) { for (var d = 0; d < this.floats.length; d++) if (!this.floats[d].big && !this.floats[d].call && !this.floats[d].leg) { this.floats.splice(d, 1); break; } }      // r26: 떠 있는 글자는 48개까지 (오래된 보통 숫자부터)
  this.floats.push(f);
  return f;
};
// 전리품이 떨어지는 연출 (game.js 의 showDrop 이 부른다): 아이콘이 튀어 올랐다 내려앉고, 희귀부터 등급색 빛기둥, 전설 장비는 금빛 큰 기둥
// icon: { kind: 'item'|'gear', id } (없으면 빛만)
V.lootFx = function (tx, ty, grade, icon) {
  grade = Math.max(1, Math.min(5, grade || 1));
  var bigL = !!(icon && icon.kind === 'gear' && grade >= 5), cv = null, col = bigL ? '#f6cf57' : (DS.GRADES[grade] || {}).col || '#ffffff';      // 2.1.0: 전설 장비가 금빛 큰 기둥
  try { cv = icon && DS.iconCanvas ? DS.iconCanvas(icon.kind === 'gear' ? 'gear' : 'item', icon.id) : null; } catch (x) { cv = null; }
  if (!this.onScreen(tx, ty)) return;
  if (grade <= 2 && !bigL && this.shapes.length > SMAX / 2) return;      // 3배속 사냥에서 흔한 것은 자리를 양보
  this.shape({ k: 'loot', x: tx, y: ty, dur: bigL ? 2.4 : grade >= 4 ? 1.9 : 1.4, cv: cv, c: col, gr: bigL ? 5 : grade, bigL: bigL, dx: Math.round((Math.random() - 0.5) * 10) });
  if (bigL || grade >= 4) { this.rings.push({ x: tx, y: ty, t: 0.1, dur: 0.5, c: col, r: bigL ? 18 : 12 }); this.flashA = Math.max(this.flashA, bigL ? 0.12 : 0.05); }
};
// ── r16 fx: 오름 연출 (레벨업·단 승급·공훈 계급·합일) — 그 유닛 위에서 바로 보인다 ──
// 시간은 실제 시간(frame 의 dt — 배속·히트스톱과 무관). 유닛마다 하나씩 돌고, 겹치면 합치거나(레벨업끼리: 글자만 새 레벨로) 줄을 선다(최대 3).
// 움직임 줄이기(prefers-reduced-motion)면 돌기·기둥·번쩍임 없이 빛과 글자만 짧게.
var CER = { lv: 0.85, promo: 1.6, rank: 0.75, fuse: 1.7 }, CER_RM = { lv: 0.5, promo: 0.9, rank: 0.5, fuse: 0.9 }, CER_SW = 0.8;      // CER_SW: 승급·합일에서 새 모습으로 바뀌는 순간(초)
function calmFx() { var GO = DS.gfxOpt || {}; if (GO.calm != null) return !!GO.calm; try { return !!(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (x) { return false; } }
DS.calmFx = calmFx;
// 2.2.2 지도 보기: 한 화면에 보이는 칸이 2.2.1 의 몇 배인가 (가로·세로 모두). 기본은 보통(1.3배)
DS.ZOOM = { near: 1, mid: 1.3, far: 1.55 };
DS.ZOOM_KEYS = [['near', '가깝게'], ['mid', '보통'], ['far', '멀리']];
DS.zoomOf = function () { var o = DS.G && DS.G.save && DS.G.save.opt, z = o && DS.ZOOM[o.zoom]; return z || DS.ZOOM.mid; };
V.cere = function (id, kind, o) {
  var v = this.vu[id]; if (!v || v.dying >= 0 || !CER[kind]) return false;
  if (!this.onScreen(v.x, v.y)) return false;      // 화면 밖이면 그리지 않는다 (승급 창도 기다리지 않는다)
  o = o || {}; var cm = calmFx(), c = { k: kind, t: 0, dur: (cm ? CER_RM : CER)[kind], calm: cm, lv: o.lv || 0, from: o.from || 0, to: o.to || 0, txt: o.txt || '', sub: o.sub || '', old: null, sw: false };
  if (kind === 'promo' || kind === 'fuse') { try { c.old = o.old || (DS.unitSpriteName ? DS.unitSpriteName(v.u) : null); } catch (x) { c.old = null; } }      // 바뀌기 전 모습 (바꾸는 순간까지 이 그림)
  var E = this.cer[id] || (this.cer[id] = { c: null, q: [] }), cur = E.c, j;
  if (!cur) { E.c = c; return true; }
  if (kind === 'lv' && (cur.k === 'lv' || cur.k === 'promo') && cur.t < cur.dur * 0.7) { cur.lv = Math.max(cur.lv, c.lv); return true; }      // 합치기: 같은 유닛이 잇달아 오르면 글자만 새 레벨
  if (kind === 'promo' && cur.k === 'lv' && cur.t < 0.3) { c.lv = Math.max(c.lv, cur.lv); E.c = c; return true; }      // 막 시작한 레벨업은 승급으로 바꿔 끼운다
  for (j = 0; j < E.q.length; j++) if (E.q[j].k === kind && kind !== 'rank') { E.q[j].lv = Math.max(E.q[j].lv, c.lv); if (c.to) E.q[j].to = c.to; return true; }
  if (kind === 'lv') for (j = 0; j < E.q.length; j++) if (E.q[j].k === 'promo') { E.q[j].lv = Math.max(E.q[j].lv, c.lv); return true; }
  if (E.q.length < 3) E.q.push(c);
  return true;
};
// 승급 창이 기다릴 시간(ms): 화면에서 승급·합일 연출이 아직 돌고 있으면 끝날 때까지 (줄 선 것까지)
V.cerHold = function () {
  var ms = 0, id, E, j, s;
  for (id in this.cer) { E = this.cer[id]; s = 0;
    if (E.c) s += (E.c.dur - E.c.t) * 1000; for (j = 0; j < E.q.length; j++) s += E.q[j].dur * 1000;
    if ((E.c && (E.c.k === 'promo' || E.c.k === 'fuse')) || E.q.some(function (q) { return q.k === 'promo' || q.k === 'fuse'; })) ms = Math.max(ms, s); }
  return Math.max(0, Math.round(ms));
};
V.cerTick = function (dt) {
  for (var id in this.cer) {
    var E = this.cer[id], c = E.c, v = this.vu[id];
    if (!c) { delete this.cer[id]; continue; }
    if (!v || v.dying >= 0) { delete this.cer[id]; continue; }
    c.t += dt;
    if ((c.k === 'promo' || c.k === 'fuse') && !c.sw && c.t >= (c.calm ? c.dur * 0.45 : CER_SW)) {      // 새 모습으로 바뀌는 순간: 번쩍, 불티, 소리
      c.sw = true; v.dnT = -9;
      if (!c.calm) { this.flashA = Math.max(this.flashA, 0.07); this.burst(v.x, v.y - 0.3, ['#ffe27a', '#fff6d0', '#ffffff', '#f6a93c'], c.k === 'fuse' ? 22 : 18, { spd: 46, up: 22, grav: 40, life: 0.75, spread: 6 }); this.rings.push({ x: v.x, y: v.y + 0.35, t: 0, dur: 0.45, c: '#fff6d0', r: 22 }); }
      this.light(v.x * 16 + 8, v.y * 16 + 4, c.calm ? 14 : 26, '#ffd75e', c.calm ? 0.35 : 0.7, 0.6);
      this.sfx(c.k === 'fuse' ? 'rare' : 'star');
    }
    if (c.k === 'rank' && !c.snd) { c.snd = true; this.sfx('star'); }
    if (c.t >= c.dur) { E.c = E.q.shift() || null; if (!E.c) delete this.cer[id]; }
  }
};
// 지금 그 유닛의 몸: sc = 가로 비율(음수면 뒤집힘 — 한 바퀴 빙글), glow = 흰빛으로 덮이는 정도, lift = 떠오르는 높이(px), old = 옛 모습을 그릴지
function cerPose(c) {
  var t = c.t, f = t / c.dur, sc = 1, glow = 0, lift = 0, p, e;
  if (c.k === 'lv') {
    if (!c.calm) { p = Math.max(0, Math.min(1, (t - 0.06) / 0.5)); e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p); sc = Math.cos(e * 6.2832); lift = Math.sin(p * Math.PI) * 2.5; }
    glow = Math.max(0, Math.sin(Math.min(1, t / 0.6) * Math.PI)) * 0.6;
  } else if (c.k === 'promo' || c.k === 'fuse') {
    var sw = c.calm ? c.dur * 0.45 : CER_SW;
    if (!c.calm) { p = Math.max(0, Math.min(1, (t - 0.1) / 1.0)); e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p); sc = Math.cos(e * 6.2832 * 3); lift = t < sw ? Math.min(1, t / 0.5) * 4 : Math.max(0, 4 * (1 - (t - sw) / 0.35)); }
    glow = t < sw ? Math.min(1, t / (sw * 0.85)) : Math.max(0, 1 - (t - sw) / 0.45);
  } else if (c.k === 'rank') glow = Math.max(0, Math.sin(Math.min(1, f * 1.6) * Math.PI)) * 0.35;
  return { sc: sc, glow: glow, lift: lift, old: (c.k === 'promo' || c.k === 'fuse') && !c.sw && c.old };
}
function cerDots(g, cx, cy, r, ry, n, a, col, sz, ph) { g.fillStyle = col; for (var i = 0; i < n; i++) { var an = i / n * 6.2832 + (ph || 0); g.globalAlpha = a * (i % 2 ? 0.6 : 1); g.fillRect(cx + Math.cos(an) * r - sz / 2, cy + Math.sin(an) * ry - sz / 2, sz, sz); } }
function cerStar(g, x, y, s, col) { g.fillStyle = col; g.fillRect(x - s, y - 0.25, s * 2, 0.5); g.fillRect(x - 0.25, y - s, 0.5, s * 2); if (s > 1.4) { g.fillStyle = '#ffffff'; g.fillRect(x - 0.5, y - 0.5, 1, 1); } }
// 빛기둥: 발밑에서 위로 옅어지는 띠 여러 칸 (가산 합성)
function cerPillar(g, cx, fy, h, w, a, col) {
  if (w <= 0.2 || a <= 0.01) return; var n = 10, sh = h / n;
  for (var i = 0; i < n; i++) { var q = 1 - i / n; g.globalAlpha = a * q * q; g.fillStyle = col; g.fillRect(cx - w, fy - (i + 1) * sh, w * 2, sh + 0.2); if (w > 1.6) { g.globalAlpha = a * q * q * 0.9; g.fillStyle = '#ffffff'; g.fillRect(cx - w * 0.35, fy - (i + 1) * sh, w * 0.7, sh + 0.2); } }
}
// 바닥·기둥·고리·불티 (지도 좌표, 유닛을 그린 뒤 그 위에 빛으로 얹는다)
V.drawCer = function (g, front) {      // front: false = 유닛 밑(기둥·바닥 고리 — 몸을 가리지 않게), true = 유닛 위(알갱이·감싸는 빛·별)
  var id, E, c, v, t, f, cx, fy, i, a, r;
  g.globalCompositeOperation = 'lighter';
  for (id in this.cer) {
    E = this.cer[id]; c = E.c; v = this.vu[id]; if (!c || !v) continue;
    t = c.t; f = t / c.dur; cx = v.x * 16 + 8; fy = v.y * 16 + 14; var big = !!v.u.big, hs = big ? 1.4 : 1;
    if (c.k === 'lv') {
      if (!c.calm) {
        var pw = t < 0.12 ? t / 0.12 * 5 : Math.max(0, 5 * (1 - (t - 0.12) / 0.7)), ph = Math.min(1, t / 0.18) * 46 * hs;
        if (!front) { cerPillar(g, cx, fy, ph, pw * 0.5 + 0.6, 0.55 * (1 - f * 0.6), '#ffd75e');
        r = 3 + Math.min(1, t / 0.4) * 10; cerDots(g, cx, fy, r * hs, r * 0.32 * hs, 18, 0.9 * (1 - f), '#ffe9a0', 0.75, t * 3); continue; }
        for (i = 0; i < 7; i++) { var mp = ((t * 1.3 + i * 0.37) % 1), mx = cx + Math.sin(i * 2.1 + t * 4) * 3.5; g.globalAlpha = (1 - mp) * (1 - f); g.fillStyle = i % 2 ? '#ffffff' : '#ffe27a'; g.fillRect(mx - 0.4, fy - 4 - mp * 30 * hs, 0.8, i % 3 ? 0.8 : 1.6); }
      } else if (front) { g.globalAlpha = 0.5 * (1 - f); g.drawImage(glowTex('#ffd75e'), cx - 10, fy - 18, 20, 20); }
    } else if (c.k === 'promo' || c.k === 'fuse') {
      var sw = c.calm ? c.dur * 0.45 : CER_SW, gold = c.k === 'fuse' ? '#ffcf4a' : '#ffd75e';
      if (!c.calm) {
        // 금빛 고리 둘이 발밑에서 퍼진다 (모으는 동안 한 번, 바뀌는 순간 한 번 크게)
        if (!front) {
        var r1 = Math.min(1, t / 0.7); cerDots(g, cx, fy, (4 + r1 * 16) * hs, (4 + r1 * 16) * 0.32 * hs, 28, 0.9 * (1 - r1 * 0.7), gold, 0.9, -t * 2);
        if (t > sw) { var r2 = Math.min(1, (t - sw) / 0.6); cerDots(g, cx, fy, (6 + r2 * 26) * hs, (6 + r2 * 26) * 0.34 * hs, 36, 1 - r2, '#fff6d0', 1, t); }
        var pw2 = t < sw ? 1 + t / sw * 2.5 : Math.max(0, 7 * (1 - (t - sw) / 0.55)), pa = t < sw ? 0.35 + t / sw * 0.3 : 0.75 * Math.max(0, 1 - (t - sw) / 0.7);
        cerPillar(g, cx, fy, 62 * hs, pw2, pa, gold); continue; }
        // 모이는 빛 알갱이 (바뀌기 전): 바깥에서 몸으로 빨려 든다
        if (t < sw) for (i = 0; i < 12; i++) { var gp = ((t * 1.6 + i / 12) % 1), ga = i * 0.5236 + t * 2.5, gr = (1 - gp) * 20 * hs; g.globalAlpha = Math.min(1, gp * 2) * 0.95; g.fillStyle = i % 3 ? gold : '#ffffff'; g.fillRect(cx + Math.cos(ga) * gr - 0.5, fy - 7 + Math.sin(ga) * gr * 0.6 - 0.5, 1, 1); }
        // 감싸는 빛: 몸 둘레에 도는 띠 (앞뒤로 도는 점 둘레)
        if (t < sw + 0.2) { var wa = Math.min(1, t / 0.3) * (t > sw ? 1 - (t - sw) / 0.2 : 1); for (i = 0; i < 16; i++) { var wq = i / 16 * 6.2832 + t * 9, wy = fy - 3 - i * 0.7 * hs; g.globalAlpha = wa * (Math.sin(wq) > 0 ? 1 : 0.35); g.fillStyle = i % 4 ? gold : '#ffffff'; g.fillRect(cx + Math.cos(wq) * 6 * hs - 0.5, wy, 1, 1); } }
        // 바뀐 뒤: 머리 위를 도는 작은 별 셋
        if (t > sw) { var sa = 1 - Math.max(0, (t - sw - 0.4) / (c.dur - sw - 0.4)); for (i = 0; i < 3; i++) { var st = t * 3 + i * 2.094; g.globalAlpha = Math.max(0, sa) * (0.6 + 0.4 * Math.sin(t * 14 + i)); cerStar(g, cx + Math.cos(st) * 8 * hs, fy - 20 * hs + Math.sin(st) * 2.5, 1.6, '#fff2b0'); } }
      } else if (front) { g.globalAlpha = 0.55 * (t < sw ? t / sw : 1 - (t - sw) / (c.dur - sw)); g.drawImage(glowTex(gold), cx - 13, fy - 24, 26, 26); }
    } else if (c.k === 'rank' && front) {
      // 공훈 계급: 머리 위에 작은 별이 반짝 (넷이 차례로)
      for (i = 0; i < 4; i++) { var rt = t - i * 0.08; if (rt <= 0) continue; var rs = Math.sin(Math.min(1, rt / 0.42) * Math.PI); if (rs <= 0) continue; g.globalAlpha = rs; cerStar(g, cx + [-6, 5, -2, 7][i] * hs, fy - [18, 21, 25, 16][i] * hs, 0.8 + rs * (i === 2 ? 1.8 : 1.1), i % 2 ? '#fff6d0' : '#ffe27a'); }
      g.globalAlpha = 0.35 * (1 - f); g.drawImage(glowTex('#ffe27a'), cx - 8, fy - 16, 16, 16);
    }
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
};
// 글자 (화면 좌표): 레벨업 「Lv 12」, 승급 띠 「4단 → 5단」, 계급 「정예」
V.drawCerText = function (g) {
  var k = this.k, id, E, c, v, s, x, y, a, t; txDp = this.dpr || 1;
  for (id in this.cer) {
    E = this.cer[id]; c = E.c; v = this.vu[id]; if (!c || !v) continue;
    t = c.t; s = this.screenOf(v.x, v.y); var top = s.y - (v.u.big ? 16 : 10) * k;
    if (c.k === 'lv' || c.k === 'rank') {
      var t0 = c.k === 'lv' ? 0.08 : 0.05; if (t < t0) continue; var q = (t - t0) / (c.dur - t0);
      a = q < 0.7 ? 1 : Math.max(0, 1 - (q - 0.7) / 0.3); y = top - 30 - Math.min(1, q * 2.5) * 8;
      var txt = c.k === 'lv' ? 'Lv ' + c.lv : '「' + c.txt + '」', sc = !c.calm && q < 0.12 ? 1 + (1 - q / 0.12) * 0.15 : 1;
      g.globalAlpha = a; g.save(); g.translate(s.x, y); g.scale(sc, sc); if (sc !== 1) g.imageSmoothingEnabled = true; label(g, txt, 0, 0, c.k === 'lv' ? '#ffe27a' : '#fff2b0', c.k === 'lv' ? 12 : 10); g.restore();
    } else {
      var sw = c.calm ? c.dur * 0.45 : CER_SW; if (t < sw - 0.05) continue;
      var bq = (t - sw + 0.05) / (c.dur - sw + 0.05), op = Math.min(1, bq / 0.14);
      a = bq > 0.82 ? Math.max(0, 1 - (bq - 0.82) / 0.18) : 1;
      var bt = c.k === 'fuse' ? '합일 · ' + c.to + '단' : c.from + '단 → ' + c.to + '단';
      g.font = cvFont(12); var tw = g.measureText(bt).width, bw = (tw + 30) * (c.calm ? 1 : op), bh = c.sub ? 32 : 20, bx = Math.max(bw / 2 + 4, Math.min(this.W - bw / 2 - 4, s.x)), by = Math.max(this.inset.top + bh, top - 30 - bh / 2 - (c.calm ? 0 : (1 - op) * 6));
      g.globalAlpha = a; g.fillStyle = 'rgba(20,16,30,.86)'; g.fillRect(Math.round(bx - bw / 2), Math.round(by - bh / 2), Math.round(bw), bh);
      g.fillStyle = '#f6cf57'; g.fillRect(Math.round(bx - bw / 2), Math.round(by - bh / 2), Math.round(bw), 1); g.fillRect(Math.round(bx - bw / 2), Math.round(by + bh / 2 - 1), Math.round(bw), 1);
      if (op >= 0.55 || c.calm) {
        g.fillStyle = '#f6cf57'; [-1, 1].forEach(function (d) { var ex = bx + d * (bw / 2 + 1); g.save(); g.translate(ex, by); g.rotate(Math.PI / 4); g.fillRect(-3, -3, 6, 6); g.fillStyle = '#1b1626'; g.fillRect(-1.5, -1.5, 3, 3); g.restore(); g.fillStyle = '#f6cf57'; });
        label(g, bt, bx, by + (c.sub ? -6 : 0.5), '#ffe9a0', 12);
        if (c.sub) label(g, c.sub, bx, by + 8, '#efe6d0', 10);
      }
    }
  }
  g.globalAlpha = 1;
};
// 모양 이펙트(베기 호·찌르기·번개·빛기둥·운석·불기둥·넋)는 parts 와 따로 shapes 에 담아 픽셀 사각형으로 그린다
V.shape = function (o) { if (this.shapes.length < SMAX) { o.t = -(o.d || 0); this.shapes.push(o); } };      // 2.2.5: d = 늦게 시작 (초)
// 화면만 잠깐 멈춘다(시뮬은 그대로 돈다). 3배속에서 끊기지 않게 0.3초에 한 번까지만.
V.hitStop = function (d) { if (this.time - this.stopT < 0.3) return; this.stopT = this.time; this.stop = d; };
function boltPts(x, y) {
  var pts = [], px = x * 16 + 8 + (Math.random() * 12 - 6), py = y * 16 - 62, ex = x * 16 + 8, ey = y * 16 + 9, i;
  pts.push([px, py]);
  for (i = 1; i < 6; i++) pts.push([ex + (px - ex) * (1 - i / 6) + (i % 2 ? 4 : -4) + Math.random() * 3, py + (ey - py) * i / 6]);
  pts.push([ex, ey]);
  return pts;
}
function meteorEnd(p) {
  this.burst(p.x, p.y, FXC.meteor, 12, { up: 30, grav: 100, spd: 44, life: 0.6, size: 2 });
  this.rings.push({ x: p.x, y: p.y, t: 0, dur: 0.35, c: '#ffd75e', r: 12 });
  this.shake = Math.max(this.shake, 0.4);
}
// 2.2.9 윗길(8단~)의 기술: 그 자리 위에 금빛 고리 · 빛 · 위로 오르는 불티를 덧그린다 (값싼 것만 — 칸이 많으면 가운데 몇 칸에만). 효과 「가볍게」면 고리 하나
V.grandFx = function (tiles, from, S) {
  var self = this, L = tiles || [], lite = !!self.lite, n = 0, cols = ['#ffe9a0', '#f6cf57', '#ffffff'];
  if (!L.length && from) L = [from];
  var step = Math.max(1, Math.ceil(L.length / (lite ? 2 : 5)));
  for (var i = 0; i < L.length; i += step) {
    var t = L[i]; if (!t || !self.onScreen(t[0], t[1])) continue;
    self.rings.push({ x: t[0], y: t[1], t: -0.06, dur: 0.5, c: cols[1], r: S.ult ? 18 : 14, w: 2 });
    if (!lite) { self.rings.push({ x: t[0], y: t[1], t: -0.16, dur: 0.45, c: cols[0], r: 9, rise: true }); self.burst(t[0], t[1], cols, S.ult ? 8 : 5, { up: 36, grav: -26, spd: 12, life: 0.75 }); }
    if (n++ < 3) self.light(t[0] * 16 + 8, t[1] * 16 + 8, S.ult ? 26 : 20, cols[1], 0.55, 0.5);
  }
  if (S.ult && !lite) self.flashA = Math.max(self.flashA || 0, 0.05);
};
V.fx = function (name, tiles, from) {
  var cols = FXC[name] || FXC.slash, self = this, n = 0;
  if (!this.fbHear || this.fbHear(tiles, from)) this.sfx(this.fbSnd ? this.fbSnd(name, tiles, FXS[name] || 'skill') : FXS[name] || 'skill');      // 2.14.0: 화면 밖 기술은 소리를 내지 않는다 · 넓은 기술은 더 큰 소리
  if (from) this.lastSkill = { x: from[0], y: from[1], t: this.time };
  (tiles || []).forEach(function (t) {
    if (n++ > 30 || !self.onScreen(t[0], t[1])) return;
    var x = t[0], y = t[1], a = from && (from[0] !== x || from[1] !== y) ? Math.atan2(y - from[1], x - from[0]) : 0.7;
    var lc = LIGHTC[name]; if (lc && n <= 12) self.light(x * 16 + 8, y * 16 + 8, lc[1], lc[0], lc[2], lc[3]);      // r7: 기술 자리에 빛
    switch (name) {
      case 'fire': self.shape({ k: 'flame', x: x, y: y, dur: 0.5 }); self.burst(x, y, cols, 7, { up: 34, grav: -20, life: 0.55, spread: 12 }); break;
      case 'water': self.burst(x, y, cols, 10, { up: 20, grav: 90, life: 0.5, spread: 12 }); self.rings.push({ x: x, y: y, t: 0, dur: 0.35, c: cols[0], r: 10 }); self.rings.push({ x: x, y: y, t: -0.1, dur: 0.35, c: cols[1], r: 6 }); break;
      case 'thunder': self.shape({ k: 'bolt', x: x, y: y, dur: 0.26, pts: boltPts(x, y) }); self.burst(x, y, cols, 6, { spd: 40, life: 0.25 }); self.flashA = Math.max(self.flashA, 0.07); break;
      case 'holy': self.shape({ k: 'pillar', x: x, y: y, dur: 0.4 }); self.burst(x, y, cols, 8, { up: 30, grav: -30, life: 0.6 }); break;
      case 'dark': self.burst(x, y, cols, 12, { spd: 18, grav: -15, life: 0.6, spread: 14 }); self.rings.push({ x: x, y: y, t: 0, dur: 0.4, c: cols[0], r: 9, inv: true }); break;
      case 'heal': case 'healDark': self.burst(x, y, cols, 8, { up: 26, grav: -30, spd: 8, life: 0.7, spread: 12 }); self.rings.push({ x: x, y: y, t: 0, dur: 0.45, c: cols[0], r: 8, rise: true }); break;
      case 'buffRed': case 'buffBlue': case 'buffGold': self.rings.push({ x: x, y: y, t: 0, dur: 0.5, c: cols[0], r: 10, rise: true }); self.burst(x, y, cols, 5, { up: 30, grav: -20, spd: 6, life: 0.6 }); break;
      case 'poison': self.burst(x, y, cols, 9, { up: 16, grav: -18, spd: 10, life: 0.8, spread: 14, size: 2 }); break;
      case 'quake': self.burst(x, y, cols, 9, { up: 40, grav: 160, spd: 30, life: 0.5, size: 2 }); self.rings.push({ x: x, y: y, t: 0, dur: 0.3, c: cols[2], r: 11 }); self.shake = Math.max(self.shake, 0.3); break;
      case 'meteor': self.shape({ k: 'meteor', x: x, y: y, dur: 0.2, end: meteorEnd }); break;
      case 'wind': self.burst(x, y, cols, 7, { spd: 50, grav: 0, life: 0.3, flat: true }); self.shape({ k: 'slash', x: x, y: y, a: a, s: n % 2 ? 1 : -1, dur: 0.22, c: '#cdd5e3', big: true }); break;
      case 'arrowRain': for (var i = 0; i < 3; i++) { var ox = Math.random() * 12 - 6; self.lines.push({ x0: x * 16 + 14 + ox, y0: y * 16 - 40 - i * 8, x1: x * 16 + 8 + ox, y1: y * 16 + 8, c: cols[0], life: 0.18 + i * 0.05, t: 0 }); } self.burst(x, y, cols, 3, { spd: 22, life: 0.2 }); break;
      case 'arrow':
        if (from) self.projs.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 5, x1: x * 16 + 8, y1: y * 16 + 6, t: 0, dur: 0.1, arrow: true });
        self.burst(x, y, cols, 4, { spd: 30, life: 0.2 }); break;
      case 'thrust': self.shape({ k: 'thrust', x: x, y: y, a: a, dur: 0.2, c: '#fff0a0', big: true }); self.burst(x, y, cols, 4, { spd: 30, life: 0.2 }); break;
      case 'fist':      // 2.2.5 연환권: 주먹 · 주먹 · 발 — 세 번의 작은 충격이 잇달아 (마지막이 가장 크다)
        for (var fj = 0; fj < 3; fj++) self.shape({ k: 'impact', x: x + (fj - 1) * 0.16, y: y - 0.12 * (fj % 2), dur: 0.2, c: fj === 2 ? '#ffffff' : cols[0], r: 5 + fj * 2, d: fj * 0.08 });
        self.shape({ k: 'slash', x: x, y: y, a: a, s: -1, dur: 0.2, c: cols[2], big: true, d: 0.16 });
        self.burst(x, y, cols, 6, { spd: 36, life: 0.25 }); break;
      case 'kick':      // 비연각: 큰 발차기 호 + 내려앉는 먼지 고리
        self.shape({ k: 'slash', x: x, y: y, a: a, s: 1, dur: 0.24, c: cols[1], big: true });
        self.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: cols[2], r: 9, d: 0.06 });
        self.rings.push({ x: x, y: y + 0.3, t: -0.05, dur: 0.35, c: '#d8c39a', r: 12 }); self.burst(x, y, cols, 7, { spd: 40, up: 10, life: 0.3 }); break;
      case 'palm':      // 기공장: 손바닥 앞에서 퍼지는 기의 물결 (두 겹 고리 · 흰 심)
        if (from) self.lines.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 6, x1: x * 16 + 8, y1: y * 16 + 7, c: cols[0], life: 0.16, t: 0, w: 3 });
        self.shape({ k: 'impact', x: x, y: y, dur: 0.28, c: cols[1], r: 10 });
        self.rings.push({ x: x, y: y, t: 0, dur: 0.4, c: cols[0], r: 16, w: 2 }); self.rings.push({ x: x, y: y, t: -0.08, dur: 0.35, c: cols[1], r: 9 });
        self.burst(x, y, cols, 9, { spd: 42, life: 0.35, flat: true }); break;
      case 'chi':      // 부동심: 기가 몸으로 모였다가 금빛 고리로 선다
        self.rings.push({ x: x, y: y, t: 0, dur: 0.45, c: cols[2], r: 18, inv: true, w: 2 }); self.rings.push({ x: x, y: y, t: -0.3, dur: 0.6, c: cols[0], r: 12, rise: true });
        self.burst(x, y, cols, 10, { up: 32, grav: -24, spd: 10, life: 0.8 }); break;
      // ── 2.2.6 병과마다 ──
      case 'shield':      // 방패 치기: 둔탁한 충격 둘 · 푸른 테
        self.shape({ k: 'impact', x: x, y: y, dur: 0.22, c: cols[1], r: 9 }); self.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: cols[0], r: 6, d: 0.06 });
        self.rings.push({ x: x, y: y, t: 0, dur: 0.3, c: cols[2], r: 12, w: 2 }); self.burst(x, y, cols, 6, { spd: 34, life: 0.22 }); break;
      case 'guard': case 'brace':      // 철벽 · 창벽: 몸으로 모이는 테 · 위로 서는 빛 (창벽은 사방으로 창끝)
        self.rings.push({ x: x, y: y, t: 0, dur: 0.4, c: cols[0], r: 15, inv: true, w: 2 }); self.rings.push({ x: x, y: y, t: -0.18, dur: 0.5, c: cols[1], r: 10, rise: true });
        if (name === 'brace') for (var bj = 0; bj < 4; bj++) self.shape({ k: 'thrust', x: x + DIRS4[bj][0] * 0.5, y: y + DIRS4[bj][1] * 0.5, a: Math.atan2(DIRS4[bj][1], DIRS4[bj][0]), dur: 0.22, c: cols[2], d: 0.08 });
        self.burst(x, y, cols, 6, { up: 26, grav: -18, spd: 8, life: 0.6 }); break;
      case 'cover': case 'ward':      // 수호 · 등불 가호: 쓰는 이에게서 대상까지 빛줄기 · 대상 둘레에 방패 테
        if (from && (from[0] !== x || from[1] !== y)) self.lines.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 6, x1: x * 16 + 8, y1: y * 16 + 6, c: cols[0], life: 0.2, t: 0, w: 2 });
        self.rings.push({ x: x, y: y, t: 0, dur: 0.45, c: cols[2], r: 11, w: 2 }); self.rings.push({ x: x, y: y, t: -0.1, dur: 0.5, c: cols[1], r: 7, rise: true });
        self.burst(x, y, cols, 6, { up: 22, grav: -20, spd: 8, life: 0.6 }); break;
      case 'sanct':      // 성역: 넓은 금빛 둥근 지붕
        self.rings.push({ x: x, y: y, t: 0, dur: 0.55, c: cols[0], r: 13, rise: true, w: 2 }); self.burst(x, y, cols, 4, { up: 30, grav: -26, spd: 6, life: 0.8 }); break;
      case 'charge':      // 돌파: 지나간 칸마다 금빛 흙먼지 · 찌르기
        self.shape({ k: 'thrust', x: x, y: y, a: a, dur: 0.18, c: cols[1], big: true, d: n * 0.03 }); self.burst(x, y, ['#d8c39a', cols[0]], 5, { up: 14, grav: 60, spd: 24, life: 0.4 }); break;
      case 'dive':      // 급강하: 위에서 내리꽂는 빛 · 흩어지는 깃
        self.lines.push({ x0: x * 16 + 8, y0: y * 16 - 26, x1: x * 16 + 8, y1: y * 16 + 6, c: cols[1], life: 0.14, t: 0, w: 2 });
        self.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: cols[0], r: 10, d: 0.04 }); self.rings.push({ x: x, y: y + 0.2, t: -0.04, dur: 0.32, c: cols[2], r: 13 });
        self.burst(x, y, ['#ffffff', '#cdd5e3'], 7, { spd: 30, up: 16, grav: 20, life: 0.5 }); break;
      case 'hook':      // 작살: 쇠사슬 줄 · 물방울
        if (from) self.lines.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 6, x1: x * 16 + 8, y1: y * 16 + 7, c: cols[0], life: 0.3, t: 0, w: 1, zig: true });
        self.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: cols[1], r: 7 }); self.burst(x, y, cols, 6, { up: 18, grav: 80, spd: 18, life: 0.45 }); break;
      case 'mark':      // 표식 사격: 화살 · 붉은 겨냥 테가 조여든다
        if (from) self.projs.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 5, x1: x * 16 + 8, y1: y * 16 + 6, t: 0, dur: 0.1, arrow: true });
        self.rings.push({ x: x, y: y, t: -0.06, dur: 0.4, c: cols[0], r: 14, inv: true, w: 2 }); self.burst(x, y, cols, 4, { spd: 28, life: 0.22 }); break;
      case 'frost':      // 얼음창: 날아가는 얼음 · 깨지는 조각
        if (from) self.lines.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 6, x1: x * 16 + 8, y1: y * 16 + 7, c: cols[0], life: 0.12, t: 0, w: 2 });
        self.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: '#ffffff', r: 8, d: 0.05 }); self.rings.push({ x: x, y: y, t: -0.05, dur: 0.35, c: cols[2], r: 10 });
        self.burst(x, y, cols, 9, { spd: 40, up: 10, grav: 70, life: 0.45, size: 2 }); break;
      case 'curse':      // 저주: 보랏빛 테가 조여들고 검은 기운이 오른다
        self.rings.push({ x: x, y: y, t: 0, dur: 0.45, c: cols[0], r: 12, inv: true }); self.burst(x, y, cols, 7, { up: 16, grav: -24, spd: 8, life: 0.8, spread: 12 }); break;
      default:
        self.shape({ k: 'slash', x: x, y: y, a: a, s: n % 2 ? 1 : -1, dur: 0.22, c: cols[1] || '#fff0a0', big: true });
        self.burst(x, y, cols, 5, { spd: 36, life: 0.22 });
    }
    // 2.2.5: 보통 기술도 조금 더 — 맞는 칸마다 짧은 충격 빛과 불티 둘 (가볍게 · 느린 기기면 생략)
    if (!self.lite && HOSTILE_FX[name] && n <= 6) {
      self.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: cols[1] || cols[0], r: 9, d: 0.02 }); self.burst(x, y, ['#ffffff', cols[0]], 3, { spd: 38, up: 10, life: 0.32, size: 2 });
      if (n <= 3) self.rings.push({ x: x, y: y, t: -0.03, dur: 0.3, c: cols[0], r: 10 });
    }
  });
  // 2.2.5: 한 대상을 노린 기술은 쓰는 이에게서 대상까지 짧은 빛줄기
  if (!this.lite && from && tiles && tiles.length === 1 && HOSTILE_FX[name] && name !== 'palm' && name !== 'arrow' && name !== 'mark' && name !== 'hook' && name !== 'frost' && name !== 'charge' && name !== 'dive' && (Math.abs(tiles[0][0] - from[0]) + Math.abs(tiles[0][1] - from[1])) >= 1 && this.onScreen(tiles[0][0], tiles[0][1]))
    this.lines.push({ x0: from[0] * 16 + 8, y0: from[1] * 16 + 6, x1: tiles[0][0] * 16 + 8, y1: tiles[0][1] * 16 + 7, c: cols[0], life: 0.14, t: 0, w: 2 });
};
// ── 2.2.5 필살기: 쓰는 이 둘레만 밝게 (나머지는 잠깐 어둡게) · 병과 빛깔의 큰 고리와 불티 · 맞는 칸마다 충격 · 병과마다 다른 꼴 ──
//   멈춤은 짧게 (화면만, 0.06초) · 움직임 줄이기면 흔들림 · 멈춤 없이 빛만 · 「효과: 가볍게」 · 느린 기기면 알갱이를 줄인다
V.ultBlast = function (e, S, u) {
  var v = this.vu[u.id]; if (!v) return;
  var cm = this.calmN, q = this.lite ? 0.5 : 1, U = ULTFX[ultCls(S, u)] || ULTFX.inf, c = U.c, self = this, n = 0;
  var hostile = S.eff.some(function (x) { return x.t === 'dmg' || x.t === 'status' || (x.t === 'buff' && x.p < 0); }), tiles = e.tiles || [];
  this.ultDim = { t: 0, dur: cm ? 0.4 : 0.65, id: u.id }; this.ultHit = { id: u.id, t: this.time, c: c[0] };
  this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.38, c: c[1], r: 24, inv: true, w: 2 });
  this.rings.push({ x: v.x, y: v.y, t: -0.14, dur: 0.5, c: c[0], r: 30, w: 2 });
  this.burst(v.x, v.y, c, Math.round(16 * q), { spd: 48, up: 12, life: 0.6, size: 2 });
  this.light(v.x * 16 + 8, v.y * 16 + 6, 36, c[0], 0.8, 0.7);
  var far = null, fd = -1;
  tiles.forEach(function (t, i) {
    if (n >= 12 || !self.onScreen(t[0], t[1])) return; n++;
    var x = t[0], y = t[1], d = Math.min(0.3, i * 0.035), dd = Math.abs(x - v.x) + Math.abs(y - v.y);
    if (dd > fd) { fd = dd; far = t; }
    if (hostile) {
      self.shape({ k: 'impact', x: x, y: y, dur: 0.34, c: c[0], r: 11, d: d + 0.04 });
      self.rings.push({ x: x, y: y, t: -d, dur: 0.45, c: c[2], r: 17, w: 2 });
      if (i < 6) self.burst(x, y, c, Math.round(8 * q), { spd: 42, up: 14, life: 0.45 });
    } else {
      self.rings.push({ x: x, y: y, t: -d, dur: 0.6, c: c[0], r: 13, rise: true, w: 2 });
      if (i < 8) self.burst(x, y, c, Math.round(5 * q), { up: 34, grav: -26, spd: 8, life: 0.8 });
    }
    if (i >= 6) return;
    switch (U.k) {
      case 'shield':      // 2.2.6 보병: 맞는 칸마다 방패 충격 (막는 필살기는 아군 칸마다 푸른 방패 테)
        if (hostile) { self.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: c[1], r: 13, d: d }); self.shape({ k: 'slash', x: x, y: y, a: 0.75, s: 1, dur: 0.26, c: c[0], big: true, d: d + 0.05 }); }
        else self.rings.push({ x: x, y: y, t: -d, dur: 0.55, c: c[2], r: 11, w: 2, inv: true });
        break;
      case 'brace':      // 2.2.6 창병: 사방에서 창끝이 엇갈린다
        for (var bk = 0; bk < 4; bk++) self.shape({ k: 'thrust', x: x - DIRS4[bk][0] * 0.4, y: y - DIRS4[bk][1] * 0.4, a: Math.atan2(DIRS4[bk][1], DIRS4[bk][0]) + 0.6, dur: 0.24, c: bk % 2 ? c[1] : c[0], d: d + bk * 0.04 });
        break;
      case 'slash': if (hostile) { self.shape({ k: 'slash', x: x, y: y, a: 0.75, s: 1, dur: 0.26, c: c[1], big: true, d: d }); self.shape({ k: 'slash', x: x, y: y, a: -0.75, s: -1, dur: 0.26, c: c[0], big: true, d: d + 0.07 }); } break;
      case 'water': self.burst(x, y, c, Math.round(9 * q), { up: 46, grav: 140, spd: 16, life: 0.6, spread: 10 }); break;
      case 'arrow': for (var k = 0; k < 4; k++) { var ox = Math.random() * 14 - 7; self.lines.push({ x0: x * 16 + 16 + ox, y0: y * 16 - 50 - k * 9, x1: x * 16 + 8 + ox, y1: y * 16 + 8, c: k % 2 ? c[1] : c[0], life: 0.16 + k * 0.05, t: 0, w: 1 }); } break;
      case 'fist': if (i < 2) for (var j = 0; j < 5; j++) self.shape({ k: 'impact', x: x + (Math.random() - 0.5) * 0.6, y: y - 0.2 + (Math.random() - 0.5) * 0.5, dur: 0.18, c: j % 2 ? '#ffffff' : c[0], r: 6 + j, d: 0.05 + j * 0.06 }); break;
      case 'holy': self.shape({ k: 'pillar', x: x, y: y, dur: 0.5, d: d }); break;
      case 'dark': self.rings.push({ x: x, y: y, t: -d, dur: 0.5, c: c[1], r: 14, inv: true }); self.burst(x, y, c, Math.round(6 * q), { up: 20, grav: -40, spd: 8, life: 0.9, spread: 12 }); break;
    }
  });
  if (U.k === 'thrust' && far) { this.lines.push({ x0: v.x * 16 + 8, y0: v.y * 16 + 6, x1: far[0] * 16 + 8, y1: far[1] * 16 + 7, c: c[0], life: 0.26, t: 0, w: 4 }); this.lines.push({ x0: v.x * 16 + 8, y0: v.y * 16 + 6, x1: far[0] * 16 + 8, y1: far[1] * 16 + 7, c: '#ffffff', life: 0.18, t: 0, w: 1 }); }
  if (U.k === 'shield') for (var sw = 0; sw < 3; sw++) this.rings.push({ x: v.x, y: v.y, t: -sw * 0.1, dur: 0.55, c: sw % 2 ? c[1] : c[2], r: 20 + sw * 8, w: 2, inv: sw === 0 });      // 2.2.6 보병: 겹겹이 서는 방패 벽
  if (U.k === 'brace') { for (var bj = 0; bj < 8; bj++) { var ba = bj / 8 * 6.2832; this.lines.push({ x0: v.x * 16 + 8, y0: v.y * 16 + 6, x1: v.x * 16 + 8 + Math.cos(ba) * 26, y1: v.y * 16 + 6 + Math.sin(ba) * 16, c: bj % 2 ? c[1] : c[0], life: 0.3, t: 0, w: 1 }); } }      // 창병: 여덟 갈래 창끝
  if (U.k === 'wind') for (var w = 0; w < 3; w++) this.rings.push({ x: v.x, y: v.y, t: -w * 0.08, dur: 0.45, c: w % 2 ? c[1] : c[0], r: 22 + w * 10 });
  if (U.k === 'arcane') this.shape({ k: 'sigil', x: far ? far[0] : v.x, y: far ? far[1] : v.y, dur: 0.7, c: c[0], r: hostile ? 24 : 20 });
  if (U.k === 'fist' && !hostile) for (var r2 = 0; r2 < 3; r2++) this.rings.push({ x: v.x, y: v.y, t: -r2 * 0.1, dur: 0.5, c: r2 % 2 ? c[1] : c[2], r: 16 + r2 * 6, rise: true });
  if (!cm) { this.shake = Math.max(this.shake, hostile ? 0.3 : 0.18); this.hitStop(0.06); }
  this.flashA = Math.max(this.flashA, cm ? 0.04 : 0.1); this.flashC = c[0];
};
// 필살기의 어둠 (화면 좌표): 쓰는 이 둘레만 둥글게 밝고, 0.65초에 걸쳐 들어왔다 빠진다
V.drawUltDim = function (g) {
  var d = this.ultDim, v = d && this.vu[d.id]; if (!d) return;
  if (!DS.fxFreeze) d.t += this.rdt || 0.016; var f = d.t / d.dur;
  if (f >= 1 || !v) { this.ultDim = null; return; }
  var a = (f < 0.12 ? f / 0.12 : f < 0.5 ? 1 : 1 - (f - 0.5) / 0.5) * (this.calmN ? 0.25 : 0.55) * (this.lite ? 0.8 : 1), tex = spotTex();
  var sx = (v.x * 16 + 8 - this.cam.x) * this.k, sy = (v.y * 16 + 4 - this.cam.y) * this.k, R = 30 * this.k, W = this.W, H = this.H;
  // 조명 그림과 네 둘레의 경계를 같은 화면 픽셀에 맞춘다. 반 칸 어긋나면 가는 네모가 남는다.
  var dp = this.dpr || 1;
  sx = Math.round(sx * dp) / dp; sy = Math.round(sy * dp) / dp; R = Math.round(R * dp) / dp;
  g.globalAlpha = Math.max(0, a); g.fillStyle = 'rgb(6,4,12)';
  if (tex) {
    g.imageSmoothingEnabled = true; g.drawImage(tex, sx - R, sy - R, R * 2, R * 2); g.imageSmoothingEnabled = false;
    g.fillRect(0, 0, W, Math.max(0, sy - R)); g.fillRect(0, sy + R, W, Math.max(0, H - sy - R)); g.fillRect(0, sy - R, Math.max(0, sx - R), R * 2); g.fillRect(sx + R, sy - R, Math.max(0, W - sx - R), R * 2);
  } else g.fillRect(0, 0, W, H);
  g.globalAlpha = 1;
};
// 엔진 이벤트 → 연출
V.handle = function (evs) {
  if (DS.direction) DS.direction.read(this,evs);
  var self = this, sim = this.sim;
  // 2.6: 한 기술이 셋 이상에게 같은 가호를 걸면 글자는 쓴 이 머리 위에 한 번만 (「전군 방어↑」) — 유닛마다 뜨던 글자 더미를 걷는다
  var bi, be, bc = null, bg = null, bk, volley = null, hits = null;
  for (bi = 0; bi < evs.length; bi++) { be = evs[bi];
    // 이번 묶음의 실제 타격만 센다. 예고 칸, 빗나간 공격, 같은 사람의 다음 평타는 빼고 사건 원본은 그대로 둔다.
    if (be.t === 'skill' || be.t === 'ultPulse' || be.t === 'beat' || be.t === 'atk' || be.t === 'seqEnd') {
      // 분노의 창은 다섯 타를 한순간에 낸다. 쓰러진 뒤 옮겨 꽂은 자리도 화면용 사본에만 적는다.
      if (be.t === 'skill' && (be.sk === 'w_achilles' || be.sk === 'xu_w_achilles') && DS.bronze) {
        evs = evs.slice(); evs[bi] = DS.bronze.flurry(evs, bi);
      }
      var fx = (be.t === 'ultPulse' || be.t === 'beat' || (be.t === 'skill' && !be.qid)) && DS.SKFX && DS.SKFX[be.sk];
      volley = fx && fx.own ? { e: be, count: 0, tag: {}, delay: fx.numberDelay } : null;
    } else if (volley && be.t === 'hit' && be.by === volley.e.id && be.type !== 'reflect' && be.type !== 'poison' && be.type !== 'burn') {
      volley.count++; (hits || (hits = []))[bi] = volley;
    }
    if (be.t === 'skill') { bc = be.id; continue; }
    if (be.t !== 'buff' || !(be.p > 0) || be.s === 'shd' || !bc || !this.vu[bc]) continue;
    bk = bc + '|' + be.s; bg = bg || {}; (bg[bk] || (bg[bk] = [])).push(be);
  }
  if (bg) for (bk in bg) { if (bg[bk].length < 3) continue; try { this.buffAll(bk.split('|')[0], bk.split('|')[1], bg[bk]); } catch (x) {} }
  evs.forEach(function (e, i) { try {
    // 들판에서 같은 위인의 기술 이름이 바로 뒤에 이름판으로 나올 때만 한 번 덜 쓴다.
    if (e.t === 'say' && e.sk && DS.G && self === DS.G.view) {
      var next = evs[i+1], S = DS.SKILLS[e.sk], caster = self.vu[e.id];
      if (S && S.wi && S.ult && e.text === S.name && next && next.t === 'skill' &&
          next.id === e.id && next.sk === e.sk && caster && callsSkill(self, caster.u, e)) return;
    }
    self.handle1(e, sim, hits && hits[i]);
    // 소환 판정 뒤 병사가 화면에 생긴 순간에만 그 시전의 장비를 건넨다.
    if (e.t === 'spawn' && self.skLast) {
      var recruit = self.vu[e.id], origin = recruit && recruit.u.owner && self.skLast[recruit.u.owner];
      if (origin && origin.onSpawn) origin.onSpawn(origin, recruit, e);
    }
    // 즉시 기술은 따로 박자가 없으므로 같은 시전 직후의 판정만 읽는다.
    if (e.t === 'skill' && !e.qid && self.skLast) {
      var instant = self.skLast[e.id];
      if (instant && instant.e === e && instant.readInstant) instant.readInstant(instant, evs, i);
    }
    // 회피가 실제로 일어난 뒤에만 붉은 옷의 매듭을 풀고 되친 방향을 잇는다.
    if (e.t === 'miss' && self.vu[e.id] && self.vu[e.id].redTide && DS.redTide)
      DS.redTide.dodge(self, evs, i);
    // 장비에 남은 회피가 실제로 줄었는지는 그 장비가 확인한다.
    if (e.t === 'miss') {
      var wearer = self.vu[e.id];
      var gear = wearer && (wearer.prism && wearer.prism.a.guard === wearer.u._wDg ? wearer.prism : wearer.attire);
      if (gear && gear.onMiss && gear.epoch === self.wearEpoch) gear.onMiss(self, evs, i);
    }
    // 선녀의 마지막 타격 뒤에 실제로 회복하거나 날아오른 동료만 잇는다.
    if (e.t === 'beat' && e.last && self.skSeq && self.skSeq[e.qid] && self.skSeq[e.qid].silk)
      DS.silkGifts(self.skSeq[e.qid], evs, i);
    // 방어를 받은 동료와 실제로 체력이 오른 동료를 구별한다.
    if ((e.t === 'beat' || e.t === 'ultPulse') && self.skSeq) {
      var cast = self.skSeq[e.qid];
      if (cast && cast.herbs) DS.apothecary.gifts(cast, evs, i);
      if (cast && cast.oathGarden) DS.oathGarden.read(cast, evs, i);
      // 중간 타격도 읽는 기술은 시전할 때만 콜백을 붙인다. 뒤따른 회복·이동·소환 사건을 대조한다.
      if (cast && cast.readBeat) cast.readBeat(cast, evs, i);
    }
  } catch (x) { if (DS.loopErr) DS.loopErr(x, 'fx:' + e.t); } });      // r30: 사건 하나의 그림 오류가 나머지를 막지 않게
};
V.buffAll = function (cid, st, list) {
  var cv = this.vu[cid], cu = cv && cv.u, i, v, n = 0, sim = this.sim; if (!cu) return;
  for (i = 0; i < list.length; i++) { list[i]._agg = 1; v = this.vu[list[i].id]; if (v) (v.bfT || (v.bfT = {}))[st] = this.time; }
  if (!this.onScreen(cu.x, cu.y)) return;
  if (cv.baT && cv.baT[st] && this.time - cv.baT[st] < 3) return; (cv.baT || (cv.baT = {}))[st] = this.time;
  for (i = 0; i < sim.units.length; i++) if (sim.units[i].side === cu.side && !sim.units[i].dead) n++;
  this.float(cu.x + fox(cu), cu.y + foy(cu), (list.length >= n ? '전군 ' : '아군 ') + (BUFFTXT[st] || st) + '↑', '#f6cf57', { dy: -10, delay: 0.15, life: 1.2 });
};
// 밀리면 발을 버티고 미끄러진다. 같은 쪽으로 잇달아 맞을 때만 처음 자국에서 잇는다.
// 벽에 막힌 밀기에도 사건은 오므로 화면의 보간 위치가 아니라 앞서 정한 도착 칸과 비교한다.
function shove(v, e, x, y) {
  if (e.t!=='knock') return null;
  var dx=x-v.tx, dy=y-v.ty, a=v.skid;
  if (!dx && !dy) return a;
  var join=a && a.t<.32 && a.pull===!!e.pull && dx*a.dx+dy*a.dy>0 && dx*a.dy===dy*a.dx;
  return {x:join?a.x:v.x,y:join?a.y:v.y,dx:dx,dy:dy,pull:!!e.pull,t:0};
}
// 지나온 길에만 발자국 두 줄. 새 알갱이를 만들지 않고 땅에 그려 수치와 얼굴을 비워 둔다.
function skidMark(g,v) {
  var a=v.skid, dx=(v.x-a.x)*16, dy=(v.y-a.y)*16, len=Math.sqrt(dx*dx+dy*dy);
  if (len<3 || v.gone || v.u.tags && v.u.tags.indexOf('fly')>=0) return;
  var fade=Math.max(0,Math.min(1,(.62-a.t)/.38));
  g.save();
  g.translate(v.x*16+8,v.y*16+14); g.rotate(Math.atan2(dy,dx));
  g.globalAlpha=.58*fade; g.fillStyle='#342036';
  for (var i=-1;i<=1;i+=2) {
    var w=Math.min(80,len)*(i===1?1:.84);
    g.fillRect(-w,1.65*i-.6,w,1.2);
  }
  g.fillStyle=a.pull?'#86e2fa':'#ffe5a0'; g.globalAlpha=.82*fade;
  for (var d=3;d<len && d<80;d+=16) {
    g.fillRect(-d-1,1,2,.9); g.fillRect(-d-2,-2.4,2,.9);
  }
  if (v.t<1) {
    g.fillRect(-6,2.5,4,.8); g.fillRect(-8,-3.5,5,.8);
  }
  g.restore();
}
// 본편 11단 필살기는 위쪽 컷인에서 이름을 읽는다. 시전 외침과 타격 이름표 모두 같은 기준을 쓴다.
function callsSkill(view, u, e) {
  return u.side === 'ally' && u.role === 'cmd' && (e.id === view.sel || !u.auto) && !/^i_/.test(e.sk || '');
}
function fieldCutName(view, u, S) {
  return S && DS.G && view === DS.G.view && !u.shade && DS.ascUltJob(S);
}
V.handle1 = function (e, sim, volley) {
  var self = this;
  (function () {
    var v = e.id ? self.vu[e.id] : null, u = v && v.u, on = u && self.onScreen(u.x, u.y), ux = u ? u.x + fox(u) : 0, uy = u ? u.y + foy(u) : 0;
    if (u && u.sky && DS.skyArt) {
      if (e.t === 'move' || e.t === 'leap') DS.skyArt.walk(self, v, e);
      if (e.t === 'say' && DS.skyArt.move(e.sk)) return;      // 예고가 끝날 때까지 천마의 이름판에 기술을 띄운다
    }
    switch (e.t) {
      case 'spawn': u = sim.byId[e.id]; if (u) { ux = u.x + fox(u); uy = u.y + foy(u); self.vu[u.id] = self.mkVu(u, false); if (self.onScreen(u.x, u.y) && u.side === 'enemy' && sim.t > 1) { self.burst(ux, uy, FXC.dark, 8, { spd: 14 }); self.rings.push({ x: ux, y: uy, t: 0, dur: 0.35, c: '#b181e6', r: 9, inv: true }); self.sfx('spawn'); } } break;
      case 'move': if (v) { v.skid = null; v.fx = v.x; v.fy = v.y; v.tx = e.x + fox(u); v.ty = e.y + foy(u); v.t = 0; v.dur = e.dur; if (on && u.side === 'ally' && u.role === 'cmd' && Math.random() < 0.3) self.sfx('step'); } break;
      case 'leap': case 'knock': case 'blink':
        if (v) {
          var bx2 = e.x + fox(u), by2 = e.y + foy(u), bc2 = e.burrow ? FXC.quake : FXC.dark;
          v.skid = shove(v,e,bx2,by2);
          if (e.t === 'blink') { self.burst(v.x, v.y, bc2, 10, { spd: 20 }); v.x = bx2; v.y = by2; v.t = 1; v.tx = bx2; v.ty = by2; self.burst(bx2, by2, bc2, e.burrow ? 16 : 10, { spd: e.burrow ? 34 : 20, up: e.burrow ? 26 : 0 }); if (e.burrow) { self.rings.push({ x: bx2, y: by2, t: 0, dur: 0.4, c: '#d8c39a', r: 12 + fox(u) * 8 }); self.shake = Math.max(self.shake, 0.2); } if (on) self.sfx(e.burrow ? 'boom' : 'blink'); }
          else { v.fx = v.x; v.fy = v.y; v.tx = bx2; v.ty = by2; v.t = 0; v.dur = e.big ? 0.32 : 0.16; if (on && e.t === 'leap') self.sfx('leap'); if (e.big && on) { self.shake = Math.max(self.shake, 0.3); self.burst(bx2, by2 + foy(u), FXC.quake, 10, { up: 16, grav: 60, spd: 30, life: 0.5, spread: 16 }); } }
        } break;
      case 'atk':
        if (!v) break;
        var dx = e.tx - ux, dy = e.ty - uy, d = Math.max(1, Math.abs(dx) + Math.abs(dy));
        v.lunge = { dx: dx / d, dy: dy / d, t: 0 };
        if (e.tid) { var la = self.lastAtk[e.tid] || (self.lastAtk[e.tid] = { x: 0, y: 0, t: 0 }); la.x = ux; la.y = uy; la.t = self.time; }      // 맞은 쪽이 밀릴 방향
        if (!on) break;
        var ec = '#ffffff';
        if (u.enh > 0) {      // r11: 맞힐 때의 빛도 강화 단계 표(DS.ENH_FX)를 따른다 — +3 부터 한 단계마다 수·크기·고리가 는다
          var en2 = Math.max(1, DS.enhStep(u.enh) || Math.min(2, u.enh)), et = DS.enhTier(u.enh); ec = DS.enhColor(u.enh);      // 2.1.0: 빛의 세기는 빛 단계(+20 → 10)
          self.burst(e.tx, e.ty, [ec, '#ffffff'], 2 + en2, { spd: 26 + en2 * 4, life: 0.25 + en2 * 0.025, size: en2 >= 7 ? 2 : 1 });
          if (en2 >= 4) self.rings.push({ x: e.tx, y: e.ty, t: 0, dur: 0.3, c: ec, r: 6 + en2 });
          if (en2 >= 7) self.lines.push({ x0: ux * 16 + 8, y0: uy * 16 + 4, x1: e.tx * 16 + 8, y1: e.ty * 16 + 8, c: ec, life: 0.16, t: 0, w: en2 >= 9 ? 3 : 2 });
          if (en2 >= 10) self.shake = Math.max(self.shake, 0.12);
          if (en2 >= 11) v.esw = { t: self.time, a: Math.atan2(dy, dx), s: v.esn = -(v.esn || 1), x: e.tx, y: e.ty };      // +21 부터: 휘두른 자리의 잔상 (enhOver)
        }
        if (self.hfAtk && self.hfAtk(e, v, u, ec, ux, uy)) break;      // 사람마다의 평타 (hitfx.js). 아래는 옛 픽셀 그림 설정에서만
        if (e.kind === 'arrow') { self.projs.push({ x0: ux * 16 + 8, y0: uy * 16 + 5, x1: e.tx * 16 + 8, y1: e.ty * 16 + 6, t: 0, dur: 0.1, arrow: true }); self.sfx('arrow'); }
        else if (e.kind === 'bolt') { self.projs.push({ x0: ux * 16 + 8, y0: uy * 16 + 4, x1: e.tx * 16 + 8, y1: e.ty * 16 + 6, t: 0, dur: 0.14, c: u.fin === 'dawn' ? '#ffe9a8' : u.side === 'ally' ? '#c9a0ff' : '#ff6a8a' }); self.sfx('magic'); }
        else {
          var aa = Math.atan2(dy, dx);
          if (e.kind === 'thrust') self.shape({ k: 'thrust', x: e.tx, y: e.ty, a: aa, dur: 0.18, c: u.enh > 0 ? ec : '#f1ead9' });
          else self.shape({ k: 'slash', x: e.tx, y: e.ty, a: aa, s: v.sw = -(v.sw || 1), dur: 0.18, c: u.enh > 0 ? ec : (u.side === 'ally' ? '#fff0a0' : '#ffc0c8'), big: !!u.big });
          self.sfx(e.kind === 'thrust' ? 'slash' : 'punch');
        }
        break;
      case 'hit':
        if (!v) break;
        // 초고속 연타도 체력을 실제로 깎은 횟수와 합계만 한 자리에 쓴다.
        // 같은 대상이라도 다른 시전, 평타, 독 피해는 더하지 않는다.
        if (e.series && on) {
          var hitNum = self.floats.find(function(f){return f.series===e.series && f.victim===e.id;});
          if (!hitNum) {
            hitNum=self.float(ux,uy,e.sum,u.side==='ally'?'#ff8894':'#fff4cf',{num:true,big:true,s:1.38,pk:1.6,life:.8});
            hitNum.ult=true; hitNum.series=e.series; hitNum.victim=e.id;
          }
          hitNum.text=String(e.sum); hitNum.strikes=e.strikes; hitNum.t=Math.min(.12,hitNum.t);
          hitNum.x=ux*16+8; hitNum.y=uy*16-2;
          if (!e.heavy && self.time-hitNum.tap<.075) break;
          hitNum.tap=self.time;
          if (e.heavy) {hitNum.s=2; hitNum.pk=2.5;}
        }
        v.lastHt = e.type; v.flash = u.role === 'boss' ? 0.09 : 0.06;      // r8: 전신 흰 섬광을 절반으로 (3배속 난전의 흰 덩어리)
        // 밀림: 때린 쪽에서 멀어지는 방향 (엔진이 by 를 주면 그것을, 아니면 직전의 atk·기술에서)
        var src = e.by && sim.byId[e.by] ? sim.byId[e.by] : null, lh = self.lastAtk[u.id], kx = 0, ky = 0;
        if (src) { kx = ux - src.x - fox(src); ky = uy - src.y - foy(src); }
        else if (lh && self.time - lh.t < 0.5) { kx = ux - lh.x; ky = uy - lh.y; }
        else if (self.lastSkill && self.time - self.lastSkill.t < 0.5) { kx = ux - self.lastSkill.x; ky = uy - self.lastSkill.y; }
        var kd = Math.sqrt(kx * kx + ky * ky);
        if (e.type !== 'poison' && e.type !== 'burn') v.hit = kd > 0 ? { dx: kx / kd, dy: ky / kd, t: -0.3, k: e.crit ? 4 : 2.5 } : { dx: 0, dy: -1, t: 0, k: 1.5 };
        if (!on) break;
        if (e.heavy && !self.calmN && !calmFx() && self.lastHeavy!==self.time) {
          self.lastHeavy=self.time; self.hitStop(.05); self.shake=Math.max(.12,self.shake);
        }
        if (e.crit && self.takeBlow) self.takeBlow(v, 'crit', kx, ky);
        if (self.hfHit) self.hfHit(e, v);
        var ally = u.side === 'ally', fn = self.time - v.fnT < 0.5 ? v.fn + 1 : 0;      // 한 유닛에 숫자가 겹치지 않게 번갈아 비킨다
        v.fn = fn; v.fnT = self.time;
        // r26 숫자 v2: 색 = 누가 누구에게 (흰 = 보통 · 크림 = 고른 가문이 · 금 = 치명타 · 붉은 = 아군이 맞음 · 초록 = 독), 크기 = 무게. 튀었다가 호를 그리며 오른다
        var mineHit = !ally && !!e.by && e.by === self.sel;
        var ncol = e.crit ? '#ffd24a' : e.type === 'poison' ? '#9ccc3c' : e.type === 'burn' ? '#ff9a3c' : ally ? (self.hot ? '#ffe0e6' : '#ff5a6a') : mineHit ? '#fff3c4' : '#ffffff', lf = v.lastNum;      // r8: 붉은 땅에서는 아군 피해 숫자를 더 밝게 + 굵은 외곽선
        var nS = e.crit ? 2.5 : e.type === 'poison' || e.type === 'burn' ? 1 : mineHit ? 1.75 : 1.5, nP = e.crit ? 3.4 : e.type === 'poison' || e.type === 'burn' ? 1 : mineHit ? 2.4 : ally ? 2 : 2.1;
        var ultMark = u.arena ? self.vu[e.by] && self.vu[e.by].ultHit : !ally && self.ultHit;
        var uh = ultMark && e.by === ultMark.id && self.time - ultMark.t < 0.3;      // 2.2.5: 필살기가 맞힌 숫자는 크게 · 충격 빛
        var ovk = !!(e.over && mineHit), wkh = !ally && v.wkHit === self.time;      // 2.14.0: 넘치게 끝낸 한 방 · 맞물림이 터진 한 방은 숫자가 크다
        if (ovk) { nS *= 1.3; nP *= 1.4; if (!calmFx()) self.shake = Math.max(self.shake, 0.15); } else if (wkh && !e.crit) { nS *= 1.2; nP *= 1.3; }
        if (uh || e.heavy) { nS *= 1.4; nP *= 1.5; self.shape({ k: 'impact', x: ux, y: uy, dur: 0.26, c: ultMark && ultMark.c || '#ffd24a', r: u.big ? 12 : 9 }); }
        // 여럿을 동시에 맞혀도 숫자가 첫 동작을 가리지 않게 한다. 치명타와 한 명에게 꽂는 한 방은 크게.
        var compact = volley && volley.count > 1, hang = 0;
        if (compact) {
          nS = Math.min(nS, e.crit ? 1.8 : 1.38); nP = Math.min(nP, e.crit ? 2.1 : 1.58);
          if (!self.calmN && self.spd < 2 && volley.e.from && volley.delay) hang = volley.delay(v, volley.e.from);
        }
        if (uh && !e.crit) ncol = '#fff0b0';
        // 빠른 광역 연타는 새 타격에 맞춰 앞 수치를 걷는다. 다른 시전이나 치명타는 건드리지 않는다.
        var sequence = volley && volley.e.qid;
        if (compact && sequence && lf && lf.seq === sequence && lf.batch !== volley.tag && !lf.critical && !e.crit) {
          lf.t = Math.max(lf.t, lf.life * 0.87); fn = 0;
        }
        // 배속 중 같은 타격을 묶더라도 서로 다른 기술이나 평타와는 합치지 않는다.
        if (!e.series) {
          if (lf && (volley ? lf.batch === volley.tag : !lf.ult) && !e.crit && (!lf.big || uh) && lf.col === ncol && lf.t < (self.spd >= 2 ? 0.25 : 0.12) && self.floats.indexOf(lf) >= 0 && /^[0-9]+$/.test(lf.text) && typeof e.v === 'number') { lf.text = String(+lf.text + e.v); lf.t = Math.min(lf.t, 0.04); }
          else v.lastNum = self.float(ux, uy, e.crit ? e.v + '!' : e.v, ncol, { num: true, big: e.crit || uh || ovk, s: nS, pk: nP, delay: hang, vx: [0, -14, 14, -10, 10][fn % 5], out: e.crit ? '#5a2a00' : null, dx: [0, -4, 4, -2, 2][fn % 5] + Math.random() * 2 - 1, dy: -Math.min(fn, 3) * 5 - (compact ? 5 : 0), ow: self.hot && ally ? 0.75 : 0, life: e.crit ? 1.1 : 0.8 });
        }
        if (!e.series && volley && v.lastNum) {
          v.lastNum.ult = true; v.lastNum.seq = sequence; v.lastNum.critical = e.crit; v.lastNum.batch = volley.tag;
        }
        var firstPart = self.parts.length;
        self.burst(volley ? v.x : ux, volley ? v.y : uy, ['#ffffff', ally ? '#ff8a9a' : '#ffd75e'], e.crit ? 7 : 3, { spd: 30, life: 0.25 });
        if (volley && DS.ultfx) DS.ultfx.contact(self, firstPart, volley.e, v.x, v.y);
        if (!ally && e.by && e.by === self.sel && !e.crit) { self.combo = self.time - (self.comboT || -9) < 1.2 ? Math.min(4, (self.combo || 0) + 1) : 0; self.comboT = self.time; }      // r26: 고른 가문의 연타는 소리가 조금씩 오른다
        self.sfx(e.crit ? 'crit' : 'hit', !e.crit && !ally && e.by === self.sel ? Math.pow(2, (self.combo || 0) * 2 / 12) : 1);
        if (e.crit) v.barFlash = 0.08;
        if (e.crit) { self.shape({ k: 'impact', x: ux, y: uy, dur: 0.22, c: '#ffd24a', r: u.big ? 8 : 5 }); self.hitStop(0.045); if (u.role === 'boss') self.flashA = Math.max(self.flashA, 0.08); }      // r8: 화면 번쩍임은 보스가 치명타를 맞을 때만
        if (e.crit || u.role === 'cmd') self.shake = Math.max(self.shake, e.crit ? 0.18 : 0.08);
        break;
      case 'miss': case 'dodge':      // 엔진이 빗나감을 알려 주면: 옆으로 살짝 비키고 글자
        if (!v) break;
        if (self.hfMiss) self.hfMiss(e);
        v.hit = { dx: u.face < 0 ? 1 : -1, dy: 0, t: 0, k: 3 };
        if (on) { self.float(ux, uy, 'MISS', '#cdd5e3', { num: true, s: 1, pk: 1.3, vx: u.face < 0 ? 8 : -8, dy: -4, life: 0.7 }); self.sfx('miss'); }      // r26: 픽셀 글자 MISS, 옆으로 흘러간다
        break;
      case 'heal': if (on) { self.float(ux, uy, '+' + Math.round(e.v), '#7fe07a', { num: true, s: 1.5, pk: 2, slow: true, life: 1 }); } break;
      case 'mana': if (on) { self.float(ux, uy, '+' + Math.round(e.v), '#62b0ee', { num: true, s: 1.25, pk: 1.6, slow: true, life: 1 }); self.sfx('heal'); } break;
      case 'item': if (on) { self.burst(ux, uy, FXC.heal, 6, { up: 20, grav: -20, spd: 6 }); self.sfx(e.key === 'endo' ? 'buff' : 'heal'); if (e.key === 'endo') self.float(ux, uy, '기운초!', '#f6cf57', { life: 1 }); } break;
      case 'skill': if (self.lastSk) self.lastSk[e.id] = { fx: e.fx, sk: e.sk, t: self.time };
        var sg = false; if (self.skSkill) { try { sg = self.skSkill(e, v, u); } catch (x) { sg = false; if (DS.loopErr) DS.loopErr(x, 'skfx'); } }      // 2.7: 그 기술만의 연출이 있으면 그것으로 (skfx.js DS.SKFX) — 없으면 아래 공용 연출 그대로
        if (sg) { if (e.from) self.lastSkill = { x: e.from[0], y: e.from[1], t: self.time }; }
        else if (e.fall) { if (!self.fbHear || self.fbHear(e.tiles, e.from)) self.sfx('skill'); if (e.from) self.lastSkill = { x: e.from[0], y: e.from[1], t: self.time }; }      // 예고 낙하(제 연출 없음): 떨어질 때 공용 연출 (skEv 의 beat)
        else { self.fx(e.fx, e.tiles, e.from); if (DS.SKILLS && DS.SKILLS[e.sk] && DS.SKILLS[e.sk].grand) self.grandFx(e.tiles, e.from, DS.SKILLS[e.sk]); }
        if (v && on && !sg) { var cc = (FXC[e.fx] || FXC.slash)[0]; v.cast = { t: 0, c: cc }; self.light(v.x * 16 + 8, v.y * 16 + 6, 14, cc, 0.5, 0.45); }      // 2.2.9: 윗길 기술 · 필살기의 금빛 덧빛 (grandFx)
        var echo = DS.thirdEcho && DS.thirdEcho(self,u,e);
        var SU = DS.SKILLS && DS.SKILLS[e.sk];
        var showUlt = SU && SU.ult && u && (u.side === 'ally' || u.arena);      // 결투는 청·홍 모두 필살기 빛과 타격을 보인다
        if (!sg && showUlt && (on || u.role === 'cmd')) { try { self.ultBlast(e, SU, u); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'ultBlast'); } }      // 2.2.5 필살기 연출
        if (sg && showUlt) self.ultHit = { id: u.id, t: self.time, c: (FXC[e.fx] || FXC.slash)[0] };
        if (showUlt && u.arena && v) v.ultHit = self.ultHit;      // 동시에 쏘면 각자 자기 타격에 빛을 남긴다
        // r26: 내가 고른 가문(또는 수동 가문)의 기술은 더 무겁게 — 멈칫 · 흔들림 · 그 색의 번쩍임 · 머리 위 기술 이름 판
        if (v && on && callsSkill(self, u, e)) {
          var hostile = HOSTILE_FX[e.fx], cm = calmFx();
          if (!cm && !sg) { self.hitStop(hostile ? 0.05 : 0.03); self.shake = Math.max(self.shake, hostile ? 0.14 : 0.06); }      // 제 연출이 있는 기술은 멈칫 · 흔들림 · 번쩍임을 제 단계 예산으로 정한다
          if (!sg) { self.flashA = Math.max(self.flashA, (hostile ? 0.06 : 0.04) * (cm ? 0.5 : 1)); self.flashC = (FXC[e.fx] || FXC.slash)[0]; }
          if (SU && SU.name && !fieldCutName(self, u, SU)) self.float(ux, uy, (echo ? echo+' · ' : '')+SU.name, '#fff3c4', { dy: -14, life: 1, call: true });
        }
        break;
      case 'ride':
        if (DS.skfx && DS.skfx.awakeRide) DS.skfx.awakeRide(self,e);
        if (on) {
          var rc = e.kind==='save' ? '#84f5da' : e.kind==='bait' ? '#ffab8b' : '#ffdf85';
          self.float(ux, uy, DS.rideBook[e.kind].name, rc, {dy:-18, delay:.32, life:1.3});
          e.tiles.forEach(function(t) {
            self.rings.push({x:t[0],y:t[1],t:0,dur:.52,c:rc,r:7});
          });
          if (e.from[0]!==e.to[0] || e.from[1]!==e.to[1]) {
            var a=e.from;
            (e.kind==='turn' ? e.tiles.slice(0,e.tiles.findIndex(function(t){ return t[0]===e.to[0] && t[1]===e.to[1]; })+1) : [e.to]).forEach(function(b){
              self.lines.push({x0:a[0]*16+8,y0:a[1]*16+8,x1:b[0]*16+8,y1:b[1]*16+8,c:rc,life:.62,t:0,w:2});
              a=b;
            });
          }
        }
        break;
      case 'say': if (on && !fieldCutName(self, u, e.sk && DS.SKILLS[e.sk])) self.float(ux, uy, e.text, u.side === 'ally' ? '#fff3c4' : '#ffb0bc', { dy: -8, life: 1.1 }); break;
      case 'aura': if (v && on && (e.r || 2) < 2) { self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.4, c: '#9ef08a', r: 14 }); break; }      // 곁 1칸: 작은 고리만 (연환권마다 소리를 내지 않는다)
        if (v && on) { self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.55, c: '#9ef08a', r: (e.r || 2) * 15 }); self.rings.push({ x: v.x, y: v.y, t: -0.12, dur: 0.5, c: '#fff6d0', r: (e.r || 2) * 10 }); self.burst(v.x, v.y, ['#9ef08a', '#fff6d0'], 6, { up: 22, grav: -20, spd: 12, life: 0.7, spread: 20 }); self.sfx('heal'); } break;      // 2.2.5 기공: 둘레가 낫는다
      case 'tacShot':
        if (!v || !on || !DS.TAC_AIM[e.key]) break;
        var call=DS.TAC_AIM[e.key], dest=self.vu[e.tid], mate=self.vu[e.mate];
        var tx=dest ? dest.x : e.x, ty=dest ? dest.y : e.y;
        self.float(ux,uy,call[2],call[3],{dy:-12,life:1.15,call:true});
        self.rings.push({x:tx,y:ty,t:0,dur:.58,c:call[3],r:11,inv:true});
        if (mate && mate!==v) self.rings.push({x:mate.x,y:mate.y,t:0,dur:.46,c:call[3],r:8});
        if (!self.lite && !calmFx()) self.lines.push({x0:v.x*16+8,y0:v.y*16+7,x1:tx*16+8,y1:ty*16+7,c:call[3],life:.32,t:0,w:1});
        break;
      case 'second':
        if (!v || !on || !(e.kinArt || DS.SECOND[e.wi])) break;
        var gift=e.kinArt || DS.SECOND[e.wi], tint=e.help?'#8ff3d0':'#ffd48a';
        if (u.role==='cmd' || u.id===self.sel || e.kinArt && !self.lite) self.float(ux,uy,gift.name,tint,{dy:-21,delay:0.08,life:1.15,s:1});
        e.ids.forEach(function (id) {
          var to=self.vu[id]; if (!to) return;
          var x=to.x*16+8, y=to.y*16+6;
          if (!self.lite && to!==v) self.lines.push({x0:v.x*16+8,y0:v.y*16+6,x1:x,y1:y,c:tint,life:0.22,t:0,w:1,zig:gift.act==='spark'});
          if (gift.act==='double' && !self.lite) {
            for (var k=-1;k<=1;k+=2) self.lines.push({x0:x-8*k,y0:y-8,x1:x+8*k,y1:y+8,c:tint,life:k>0?0.32:0.18,t:0,w:2});
          } else self.rings.push({x:to.x,y:to.y,t:0,dur:0.38,c:tint,r:9,rise:e.help,inv:!e.help});
        });
        break;
      case 'mend':      // 2.2.5 기 전하기: 쓰는 이에게서 다친 아군까지 옅은 초록 기 줄기 · 그 자리에 작은 고리 (2.2.6: 등불은 금빛 · 생기 나눔은 자줏빛)
        var mv2 = self.vu[e.tid]; if (!v || !mv2 || !(on || self.onScreen(mv2.u.x, mv2.u.y))) break;
        if (DS.skfx && DS.skfx.cadenceMend) DS.skfx.cadenceMend(self,e,mv2);
        var mc = e.ward ? ['#ffe0a0', '#ffd27a'] : e.dark ? ['#d2a8ff', '#b181e6'] : ['#b6f5a0', '#9ef08a'];
        if (mv2 !== v) self.lines.push({ x0: v.x * 16 + 8, y0: v.y * 16 + 6, x1: mv2.x * 16 + 8, y1: mv2.y * 16 + 6, c: mc[0], life: 0.22, t: 0, w: 1, zig: !self.lite });
        self.rings.push({ x: mv2.x, y: mv2.y, t: 0, dur: 0.4, c: mc[1], r: 8, rise: true }); break;
      case 'shd':      // 2.2.6 보호막이 받아 낸 피해: 옅은 푸른 숫자 (작게) · 다 깨지면 조각
        if (!v || !on) break;
        if (v.vow && v.vow.shd===u.buffs.shd && !e.end) v.vow.block=self.gclk;
        if (v.shelter && v.shelter.shd && v.shelter.shd===u.buffs.shd && !e.end) v.shelter.block=self.gclk;
        if (self.takeBlow && (!e.repeated || e.end)) self.takeBlow(v, e.end ? 'break' : 'block');
        if (u.role === 'cmd' && self.time - (v.shdT || -9) > 0.9) { v.shdT = self.time; self.float(ux, uy, '막음 ' + e.v, '#bfe8ff', { dy: -12, life: 0.7, s: 1 }); }      // 가주만 · 0.9초에 한 번 (난전에서 글자가 쌓이지 않게)
        if (e.end && self.fbShdBreak) self.fbShdBreak(v, u, ux, uy);      // 2.14.0: 조각 · 고리 · (가주) 글자와 소리
        else if (e.end) { self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#d6ecff', r: 10 }); self.burst(v.x, v.y, ['#d6ecff', '#ffffff'], 5, { spd: 30, life: 0.3 }); }
        break;
      case 'weak':      // 2.2.6 맞물림 (둔화 · 화상 · 젖음 · 표식을 노린 기술): 금빛 「약점」
        if (!v || !on) break;
        if (self.fbWeak) { self.fbWeak(e, v, u, ux, uy); break; }      // 2.14.0: 그 상태 빛깔의 충격 · 고리 · 소리 (skfx_fb.js)
        if (self.time - (v.wkT || -9) < 1.2) break;
        v.wkT = self.time; self.float(ux, uy, '약점', '#ffd75e', { dy: -14, life: 0.7 }); break;
      case 'chain':      // 2.2.6 연쇄 번개: 맞은 적에서 다음 적으로 번개 줄기
        var ca = self.vu[e.a], cb = self.vu[e.b]; if (!ca || !cb || !(self.onScreen(cb.u.x, cb.u.y))) break;
        if (self.skChain && self.skChain(e)) break;      // 2.7: 그 기술만의 연쇄 연출 (skfx.js)
        self.lines.push({ x0: ca.x * 16 + 8, y0: ca.y * 16 + 6, x1: cb.x * 16 + 8, y1: cb.y * 16 + 6, c: '#fff0a0', life: 0.2, t: 0, w: 1, zig: true });
        self.shape({ k: 'bolt', x: cb.x, y: cb.y, dur: 0.2, pts: boltPts(cb.x, cb.y) }); if (!self.lite) self.light(cb.x * 16 + 8, cb.y * 16 + 6, 14, '#cfe6ff', 0.4, 0.2); break;
      case 'ctr':      // 2.2.5 되치기 (부동심)
        var tv = self.vu[e.tid]; if (!v || !on) break;
        if (tv) self.shape({ k: 'impact', x: tv.x, y: tv.y, dur: 0.22, c: '#ffd28a', r: 8 });
        if (!e.g && tv && v.attire && v.attire.buff && v.attire.buff===u.buffs.ctr)
          v.attire.riposte={at:self.gclk,dx:tv.x-v.x,dy:tv.y-v.y};
        if (!e.g && self.time - (v.ctrT || -9) > 1.5) { v.ctrT = self.time; self.float(ux, uy, '되치기', '#ffd28a', { dy: -10, life: 0.8 }); }
        v.lunge = tv ? { dx: Math.sign(tv.x - v.x) || 0, dy: Math.sign(tv.y - v.y) || 0, t: 0 } : v.lunge; self.sfx('punch'); break;
      case 'cast': self.tele[e.tid] = { tiles: e.tiles, dur: e.dur, t: 0, side: e.side, big: !!(u && fpBig(u)), uid: e.id }; if (on || !self.fbHear || self.fbHear(e.tiles, null)) self.sfx(self.fbHear && ((e.tiles || []).length >= 9 || (u && u.role === 'boss')) && DS.Audio.has && DS.Audio.has('warnBig') ? 'warnBig' : 'warn');      // 2.14.0: 화면 밖 예고는 조용히 · 넓은 예고와 보스는 낮고 굵은 소리
        if (u && fpBig(u) && on && !self.lite) self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.45, c: '#ff6a7a', r: 10 + Math.max(fox(u), foy(u)) * 14 }); break;      // 2.3.0: 큰 몸의 예고는 몸에서 붉은 고리가 한 번 퍼진다
      case 'castEnd': if (e.cancel && self.fbCut) self.fbCut(self.tele[e.tid], sim); delete self.tele[e.tid]; break;
      case 'buff': case 'status':
        if (!on) break;
        if (e._agg) break;      // 2.6: 쓴 이 머리 위의 한 줄이 대신한다 (V.buffAll)
        if (u.role === 'merc' && e.t === 'buff') break;      // 2.6: 가문원마다 뜨는 버프 글자는 1배속에서도 생략 (전엔 2배속에서만)
        if (e.t === 'buff' && e.s === 'shd' && u.role !== 'cmd') break;      // 2.2.6: 보호막 글자는 가주에게만 (테가 이미 보인다)
        if (e.t === 'buff' && e.p > 0 && v.bfT && v.bfT[e.s] && self.time - v.bfT[e.s] < 3) break;      // 같은 가호가 3초 안에 다시 걸리면 글자는 한 번만 (호령이 겹칠 때)
        if (e.t === 'buff' && e.p > 0) (v.bfT || (v.bfT = {}))[e.s] = self.time;      // r36: 가장 빠른 배속(2): 용병마다 뜨는 버프 글자는 생략 (고리 연출은 기술 쪽에서 이미 나온다)
        if (e.t === 'status' && self.fbStatus && self.fbStatus(e, v, u)) break;      // 2.14.0: 다시 걸린 같은 상태는 4초에 한 번 · 여럿에게 건 같은 상태는 한 줄로
        var tn = self.time - v.tnT < 0.8 ? v.tn + 1 : 0;      // 글자도 한 줄씩 위로 쌓는다
        v.tn = tn; v.tnT = self.time;
        if (e.t === 'buff') self.float(ux, uy, (BUFFTXT[e.s] || e.s) + (e.p > 0 ? '↑' : '↓'), e.p > 0 ? '#f6cf57' : '#b181e6', { dy: -4 - Math.min(tn, 3) * 6, delay: 0.15 });
        else { var stN = DS.STATUS[e.s] ? DS.STATUS[e.s].name : e.s, stF = self.float(ux, uy, stN + (e.half ? ' (짧게)' : ''), STC[e.s] || '#62b0ee', { dy: -4 - Math.min(tn, 3) * 6, delay: 0.15 }); if (self.fbStNew && !e.half) self.fbStNew(e, u, stF, stN); }      // 2.14.0: 보스는 상태가 절반만 간다고 알린다
        break;
      case 'aggro':
        if (!on) break;
        if (u.maLord && self.bark) self.bark(u.id,DS.tenPeaks.lords[u.maLord-1].taunt,1.7);
        self.float(ux, uy, '!', '#ff4d6d', { dy: -6, life: 0.7, num: true, big: true });
        if (u.role === 'boss' && !u.fake) { self.shake = Math.max(self.shake, 0.35); self.rings.push({ x: ux, y: uy, t: 0, dur: 0.5, c: '#ff4d6d', r: 16 }); self.rings.push({ x: ux, y: uy, t: -0.12, dur: 0.5, c: '#ffd0d6', r: 22 }); self.sfx('bossIn'); }
        break;
      case 'die':
        if (!v) break;
        if (e.flee) { v.dying = v.dieDur = e.fade || 0.25; v.flee = true; break; }      // 2.5.0: 그림자는 천천히 걷힌다 (e.fade)
        var bossDie = u.role === 'boss' && !u.fake, mine = u.side === 'ally';
        v.dying = v.dieDur = bossDie ? 1.1 : mine ? 0.7 : 0.45;
        if (bossDie) { v.boom = 0.01; self.shake = Math.max(self.shake, 0.5); self.flashA = Math.max(self.flashA, 0.1); }
        if (on) {
          self.burst(v.x, v.y, ['#ffffff', '#cdd5e3', '#8f9ab3'], bossDie ? 16 : 10, { spd: 34, up: 20, life: 0.5 }); self.sfx('die');
          if (mine) self.shape({ k: 'soul', x: v.x, y: v.y, dur: 0.9, c: u.role === 'merc' && u.grade ? DS.GRADES[u.grade].col : '#cdd5e3' });      // 넋이 떠오른다
          if (mine && u.role === 'cmd' && self.fallen.length < 12) self.fallen.push({ id: u.id, x: Math.round(v.x), y: Math.round(v.y), c: DS.FLAG[u.cls] || '#f6cf57', t: self.time });      // r8: 지휘관이 쓰러진 칸에 깃발이 남는다 (장면이 끝날 때까지)
          if (mine || bossDie) self.hitStop(bossDie ? 0.09 : 0.05);
          if (!mine && self.fbKill) self.fbKill(e, v, u, sim);      // 2.14.0: 내 손으로 끝냈다
          if (!mine && DS.LUX && self.luxKill) self.luxKill(v.x, v.y, bossDie);      // 4.1.0 고급: 쓰러뜨린 자리에 작은 별 하나
        }
        break;
      case 'taunt':      // 엔진(2차): 방패 용병의 도발
        if (!v || !on) break;
        if (!e.g) self.float(ux, uy, '도발!', '#ff8a5a', { dy: -10, life: 0.9 });      // 빗장(전설)의 도발은 「빗장 걸기」가 대신 말한다
        self.rings.push({ x: ux, y: uy, t: 0, dur: 0.4, c: '#ff6a5a', r: 14 }); self.rings.push({ x: ux, y: uy, t: -0.1, dur: 0.4, c: '#ffd0c0', r: 22 });
        self.sfx('taunt');
        break;
      case 'phase': self.shake = 0.6; self.flashA = Math.max(self.flashA, 0.1); self.sfx('phase'); break;
      case 'hazard': if (on) self.sfx(e.k === 'fire' ? 'fire' : e.k === 'frost' ? 'frost' : 'poison'); break;      // 2.3.0 땅의 위험 (그림은 drawGround 가 엔진의 sim.hz 를 읽는다)
      case 'enrage':      // 2.3.0 격노: 붉은 고리 셋 · 붉은 번쩍임 · 흔들림 (몸은 drawBig 이 붉게 숨 쉬게)
        if (!v) break;
        var er = 14 + Math.max(fox(u), foy(u)) * 16;
        self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.6, c: '#ff3a4a', r: er }); self.rings.push({ x: v.x, y: v.y, t: -0.15, dur: 0.6, c: '#ffd0d6', r: er + 10 });
        if (!self.lite) self.rings.push({ x: v.x, y: v.y, t: -0.3, dur: 0.7, c: '#ff3a4a', r: er + 22 });
        self.burst(v.x, v.y, ['#ff3a4a', '#ffd0d6', '#2b1018'], self.lite ? 10 : 20, { spd: 50, up: 18, life: 0.7, spread: 10 + fox(u) * 12 });
        if (!calmFx()) { self.shake = Math.max(self.shake, 0.6); self.hitStop(0.1); }
        self.flashA = Math.max(self.flashA, 0.12); self.flashC = '#ff3a4a'; self.sfx('phase');
        break;
      case 'bossUlt':      // 2.3.0 큰 보스의 비기: 어둠과 흔들림 (컷인은 game.js)
        if (!v) break;
        self.ultDim = { id: e.id, t: 0, dur: 1.1 };
        if (!calmFx()) self.shake = Math.max(self.shake, 0.45);
        self.light(v.x * 16 + 8, v.y * 16 + 4, 40, '#ff6a5a', 0.8, 1.2); self.sfx('bossIn');
        break;
      case 'split': if (on) { self.burst(ux, uy, ['#9ccc3c', '#6ab85a', '#d6ffb0'], 12, { spd: 36, up: 14, life: 0.5 }); self.rings.push({ x: ux, y: uy, t: 0, dur: 0.35, c: '#9ccc3c', r: 12 }); self.float(ux, uy, '갈라진다', '#b6f5a0', { dy: -10, life: 0.8 }); } break;
      case 'wiWish': if (DS.lampWishes) DS.lampWishes(self, e); break;
      case 'ultPulse': case 'beat': case 'mark': case 'seqEnd': case 'zone': case 'zoneTick': case 'zoneEnd': if (self.skEv) self.skEv(e, v, u); break;      // 2.7 여러 박자 · 예고 낙하 · 남는 자리 (skfx.js)
      case 'gearfx': self.legFx(e, v, u, on, sim); break;
      case 'gauge': case 'resist': case 'healFull': case 'cleanse': case 'statusEnd': case 'buffEnd': if (self.fb) self.fb(e, v, u, on, ux, uy, sim); break;      // 2.14.0 싸움 알림 (skfx_fb.js)      // 전설 느낌 (V.legFx)
      case 'auraFx': if (on && v && !self.lite && self.time - (v.auT || -9) > 2.5) { v.auT = self.time; self.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.5, c: STC[e.s] || '#9ccc3c', r: 10 + (e.r || 1) * 10 }); } break;
    }
  })();
};

// ── 전설 느낌: 전설이 일할 때 (엔진 'gearfx') 그 자리에 짧은 말 · 작은 빛 · 소리 ──
//   LEGW: 칸 → [말, 빛깔, 소리, 자리('u' 든 이 · 't' 맞은 이 · 'x' 쓰러진 자리), 그림, 쉼(초)]
//   쉼: 같은 사람의 같은 칸은 처음 한 번 보이고, 그 뒤로는 쉼마다 한 번 (그 사이에는 작은 빛만). 늘 걸린 칸(달 · 갈기 · 달아오름 …)은 엔진이 바뀔 때에만 낸다
//   싸움마다 처음 일하면 그 전설의 그림이 말 위에 잠깐 뜬다. 움직임 줄이기(calm)면 흔들림 · 번쩍임 없이, 가볍게(lite)면 알갱이를 줄이고 고리를 뺀다
var LEGW = {
  critTwin: ['두 번 물기', '#9ef08a', 'slash', 't', 'twin', 2], grind: ['빻기', '#e8d6a8', 'punch', 't', 'dust', 2], quake: ['땅울림', '#e8d6a8', 'quakeHit', 'u', 'quake', 2],
  shed: ['허물 벗기', '#c8f5b0', 'swoosh', 'u', 'flake', 2], knock: ['밀쳐냄', '#8fd0ff', 'water', 't', 'splash', 2.5], critChain: ['번개 사슬', '#cfe6ff', 'zap', 't', 'zap', 2],
  counter: ['되받기', '#ffd28a', 'kick', 'u', 'impact', 2.5], undying: ['안개', '#e6ecf4', 'blink', 'u', 'fog', 0], shieldLow: ['비늘', '#bfe8ff', 'ward', 'u', 'ward', 0],
  markHit: ['표식', '#ff9a8a', 'arrow', 't', 'mark', 2.5], killBlast: ['용암 터짐', '#ffa24a', 'emberPop', 'x', 'blast', 1.5], burnHit: ['노릇노릇', '#ffb35a', 'fire', 't', 'ember', 2.5],
  healCrit: ['치고 고침', '#9ef08a', 'heal', 'u', 'heal', 2.5], ultCleanse: ['모래 털기', '#f0d49a', 'wind', 'u', 'sand', 0], flour: ['밀가루', '#f4efe2', 'swoosh', 't', 'flour', 3],
  firstHit: ['첫 칼', '#ffe27a', 'star', 't', 'spark', 3], toll: ['통행세', '#f6cf57', 'coin', 'u', 'coin', 3], sunder: ['갑옷 깨기', '#d6dcea', 'shield', 't', 'chip', 3],
  banner: ['깃발 아래', '#f6cf57', 'shout', 'u', 'banner', 0], stackHit: ['연타', '#ffb35a', 'arrow', 't', 'spark', 3], hitGauge: ['바람 탐', '#e6f6ff', 'wind', 'u', 'gust', 2.5],
  mpRefund: ['마나 그대로', '#8fc8ff', 'ready', 'u', 'mana', 2.5], far: ['먼 과녁', '#bfe8ff', 'arrow', 't', 'spark', 3], mpDmg: ['불씨 가득', '#ffa24a', 'emberPop', 'u', 'ember', 3],
  killMp: ['다시 붙음', '#ffd27a', 'heal', 'u', 'glow', 2], killHp: ['다시 붙음', '#ffd27a', 'heal', 'u', 'glow', 2], cover: ['덮어 줌', '#9fd0ff', 'guard', 't', 'ward', 3],
  capHit: ['안 깨짐', '#d6dcea', 'shield', 'u', 'chip', 3], tauntT: ['빗장 걸기', '#ff9a6a', 'taunt', 'u', 'none', 0], guardAlly: ['대신 맞기', '#ffd0a0', 'shieldUp', 'u', 'link', 3],
  killQuick: ['사냥 걸음', '#ece4d4', 'swoosh', 'u', 'gust', 2.5], stand: ['돌처럼', '#d0c8b8', 'wallUp', 'u', 'stone', 0], gaugeSap: ['파리 떼', '#b6dc5a', 'poison', 't', 'flies', 3],
  hurtGauge: ['맞으며 큼', '#ffe27a', 'tab', 'u', 'spark', 3], wash: ['물빛 씻김', '#8fd0ff', 'water', 'u', 'wash', 0], manaShield: ['마나로 받기', '#7fbff0', 'ward', 'u', 'mana', 3],
  chillBack: ['곱은 손', '#d6fbff', 'frost', 't', 'frost', 2.5], rampUp: ['달아오름', '#ffa24a', 'emberPop', 'u', 'ember', 0], giant: ['큰 놈이다', '#ffb35a', 'shout', 'u', 'spark', 3],
  moonPhase: ['보름달', '#fff3c4', 'star', 'u', 'moon', 0],
  // 2.1.0 부터의 전설 칸
  killDrain: ['한 모금', '#ff8a9a', 'heal', 'u', 'drain', 2], pierce: ['꿰뚫기', '#f4efe2', 'arrow', 't', 'spark', 2.5], splash: ['불티', '#ffb35a', 'emberPop', 't', 'ember', 2.5],
  echo: ['메아리', '#d2b4ff', 'chant', 'u', 'echo', 0], exec: ['마무리', '#ff8a9a', 'slash', 't', 'spark', 3], critX: ['매운 한 발', '#ffd24a', 'star', 't', 'spark', 2.5],
  goldUp: ['저울 덤', '#f6cf57', 'coin', 'u', 'coin', 2.5], healUp: ['후한 손', '#9ef08a', 'chant', 'u', 'heal', 2.5], slay: ['종소리', '#fff0a0', 'holy', 't', 'holy', 3],
  reflect: ['되갚음', '#cfe3ff', 'shield', 'u', 'impact', 3], lone: ['홀로 선다', '#e8d6a8', 'guard', 'u', 'stone', 0], killGauge: ['쉼 없이', '#ffe27a', 'leap', 'u', 'gust', 2.5],
  eva: ['사라짐', '#d2b4ff', 'blink', 'u', 'fog', 2.5], immune: ['안 묻음', '#d6fbff', 'miss', 'u', 'wash', 3], pair: ['짝이 곁에', '#ffe0a0', 'star', 'u', 'glow', 0],
  // 2.14.0
  fightGauge: ['먼저 물기', '#ffe27a', 'leap', 'u', 'gust', 0], killRally: ['함께 함성', '#f6cf57', 'shout', 'u', 'banner', 2.5], itemUp: ['약초 솜씨', '#9ef08a', 'heal', 'u', 'heal', 2.5],
  restGauge: ['단잠', '#e6f6ff', 'wind', 'u', 'glow', 0], seal: ['묵묵히', '#d6dcea', 'guard', 'u', 'none', 0]
};
DS.LEG_WORD = LEGW;
var LEG_LIVE = 8;      // 한 화면에 떠 있는 전설 말은 이만큼까지 (넘치면 작은 빛만)
var legByKey = null;      // 칸 → 그 칸을 지닌 전설 (든 사람의 장비를 모를 때만: 적 영웅 · 무술대회)
function legOfKey(k) {
  if (!legByKey) { legByKey = {}; var U = DS.UNIQ || {}, c, l, e; for (c in U) for (l in U[c]) { e = U[c][l].x && U[c][l].x.eng; if (e) for (var q in e) if (!legByKey[q]) legByKey[q] = c + '.' + l; } }
  return legByKey[k] || null;
}
// 그 칸을 준 장비 (든 사람의 무기 · 방어구 가운데). 전설이면 그 그림을 띄운다
function legGear(u, k) {
  var S = DS.G && DS.G.save, ch = u && u.ch != null && S && S.chars ? S.chars[u.ch] : null, ids = ch ? [ch.w, ch.a] : [], i, g;
  if (k === 'killHp') k = 'killMp';
  for (i = 0; i < ids.length; i++) { g = ids[i] && DS.gear ? DS.gear(ids[i]) : null; if (g && g.fx && g.fx.eng && (g.fx.eng[k] || (k === 'killMp' && g.fx.eng.killHp))) return g.grade >= 5 ? ids[i] : null; }
  return ch ? null : legOfKey(k);
}
V.legFx = function (e, v, u, on, sim) {
  var W = LEGW[e.k], self = this; if (!W || !v || !u) return;
  var st = this.legStat || (this.legStat = { shown: {}, muted: {}, log: [] });
  var tv = e.tid != null ? this.vu[e.tid] : null, at = W[3] === 't' && tv ? tv : v, ax, ay;
  if (W[3] === 'x' && e.x != null) { ax = e.x; ay = e.y; } else { ax = at.x; ay = at.y; }
  if (!(on || this.onScreen(ax, ay))) return;
  var word = W[0], col = W[1], snd = W[2], kind = W[4], gap = W[5], lite = !!this.lite, calm = this.calmN;
  var page = sim && sim.forgeBook && sim.forgeBook[e.id];
  if (page && page[e.k] && page[e.k].grain) { word = page[e.k].grain.name; col = '#86ffe0'; }
  if (e.k === 'moonPhase' && !e.v) { word = '그믐달'; col = '#c4ccff'; snd = 'runeTick'; }
  if (e.k === 'rampUp') { if (e.v >= 6) { word = '불주먹'; snd = 'fireRoar'; } else if (e.v !== 1) word = ''; }      // 달아오름: 처음 · 가득 찼을 때만 말
  if (e.k === 'stackHit' && e.v < 5 && e.v !== 1) word = '';      // 연타: 처음 붙을 때 · 다섯 번이 찼을 때
  if (e.k === 'sunder' && e.v === 5) word = '갑옷 부숨';
  // 그 사람 · 그 칸의 쉼
  // 첫 화면에서 장비 발동이 전투 표시보다 빠르면 두 번호가 모두 비어 있다.
  if (v.lgFid !== this.lgFight || !v.lgT || !v.lgF) { v.lgFid = this.lgFight; v.lgT = {}; v.lgF = {}; }
  var last = v.lgT[e.k], first = !v.lgF[e.k], live = 0, i;
  for (i = 0; i < this.floats.length; i++) if (this.floats[i].leg) live++;
  var show = !!word && (last == null || this.time - last >= Math.max(0.4, gap)) && (live < LEG_LIVE || first);
  var q = calm ? 0.6 : 1, x = ax, y = ay;
  if (!show) {      // 쉬는 동안: 알갱이 둘 (가볍게면 그마저 없이)
    if (!lite) this.burst(x, y, [col, '#ffffff'], 2, { spd: 18, up: 10, life: 0.3 });
    st.muted[e.k] = (st.muted[e.k] || 0) + 1; return;
  }
  v.lgT[e.k] = this.time; v.lgF[e.k] = 1;
  st.shown[e.k] = (st.shown[e.k] || 0) + 1; st.log.push({ k: e.k, id: e.id, w: word, t: this.time, first: first }); if (st.log.length > 60) st.log.shift();
  var ico = null; if (first) { try { var gid = legGear(u, e.k); ico = gid && DS.iconCanvas ? DS.iconCanvas('gear', gid) : null; } catch (er) { ico = null; } }
  var busy = 0, fq; for (i = 0; i < this.floats.length; i++) { fq = this.floats[i]; if (!fq.num && !fq.leg && fq.t < fq.life * 0.6 && Math.abs(fq.x - (x * 16 + 8)) < 28 && Math.abs(fq.y - (y * 16 - 2)) < 30) busy++; }
  this.float(x, y, word, col, { leg: e.k, ico: ico, life: ico ? 1.6 : 1.3, dy: -10, delay: busy >= 2 ? 0.7 : 0 });      // 필살기 이름 판 · 가호 글자가 몰려 있으면 한 박자 뒤에
  // 그림: 그 칸의 결에 맞는 작은 빛
  var R = function (r, c, d, o2) { if (!lite) self.rings.push({ x: x, y: y, t: d || 0, dur: 0.4, c: c || col, r: r, rise: !!o2, inv: o2 === 'inv' }); };
  var B = function (cs, n, o2) { self.burst(x, y, cs, Math.max(1, Math.round(n * q)), o2); };
  switch (kind) {
    case 'twin': this.shape({ k: 'slash', x: x, y: y, a: 0.7, s: 1, dur: 0.2, c: col }); this.shape({ k: 'slash', x: x, y: y, a: -0.7, s: -1, dur: 0.2, c: '#ffffff', d: 0.08 }); B([col, '#ffffff'], 5, { spd: 30, life: 0.3 }); break;
    case 'dust': case 'stone': B(['#e8d6a8', '#a8754a', '#ffffff'], 7, { up: 20, grav: 90, spd: 24, life: 0.5 }); R(10, '#e8d6a8'); break;
    case 'quake': B(FXC.quake, 10, { up: 36, grav: 150, spd: 32, life: 0.5, size: 2, spread: 20 }); R(14, '#e8d6a8'); R(22, '#a8754a', -0.1); if (!calm) this.shake = Math.max(this.shake, 0.22); break;
    case 'flake': B(['#c8f5b0', '#7fcf6a', '#ffffff'], 8, { up: 14, grav: 40, spd: 22, life: 0.6, spread: 12 }); R(11, col, 0, true); break;
    case 'splash': B(FXC.water, 8, { up: 24, grav: 120, spd: 20, life: 0.45 }); R(10, '#d6fbff'); break;
    case 'zap': this.shape({ k: 'bolt', x: x, y: y, dur: 0.2, pts: boltPts(x, y) }); B(['#cfe6ff', '#ffffff'], 5, { spd: 40, life: 0.22 }); if (!lite) this.light(x * 16 + 8, y * 16 + 6, 16, '#cfe6ff', 0.45, 0.25); break;
    case 'impact': this.shape({ k: 'impact', x: x, y: y, dur: 0.22, c: col, r: 8 }); B([col, '#ffffff'], 4, { spd: 26, life: 0.25 }); break;
    case 'fog': B(['#e6ecf4', '#b6c0d4', '#8f9ab3'], 10, { up: 10, grav: -12, spd: 12, life: 0.8, spread: 14 }); R(12, '#e6ecf4', 0, 'inv'); break;
    case 'ward': R(10, '#d6ecff'); R(14, col, -0.1); B(['#d6ecff', '#ffffff'], 5, { up: 16, grav: -10, spd: 10, life: 0.5 }); break;
    case 'mark': R(12, '#ff6a5a', 0, 'inv'); R(8, '#ffd0c0', -0.08, 'inv'); break;
    case 'blast': this.shape({ k: 'flame', x: x, y: y, dur: 0.45 }); B(FXC.fire, 10, { up: 30, grav: -10, spd: 30, life: 0.5, spread: 12 }); R(16, '#ff9a3c'); if (!calm) this.shake = Math.max(this.shake, 0.15); if (!lite) this.light(x * 16 + 8, y * 16 + 8, 20, '#ff8a2a', 0.5, 0.4); break;
    case 'ember': B(['#ffb35a', '#ffd75e', '#d9442b'], 6, { up: 26, grav: -24, spd: 10, life: 0.6, spread: 10 }); break;
    case 'heal': B(FXC.heal, 6, { up: 22, grav: -26, spd: 8, life: 0.6, spread: 12 }); R(9, '#9ef08a', 0, true); break;
    case 'sand': B(['#f0d49a', '#c8a060', '#ffffff'], 10, { spd: 36, grav: 30, life: 0.55, spread: 18, flat: true }); R(20, '#f0d49a'); break;
    case 'flour': B(['#ffffff', '#f4efe2', '#e0d8c4'], 9, { up: 10, grav: -6, spd: 16, life: 0.7, spread: 12 }); break;
    case 'spark': B([col, '#ffffff'], 5, { spd: 30, up: 6, life: 0.3 }); break;
    case 'coin': B(['#f6cf57', '#fff6d0', '#c89a2a'], 5, { up: 30, grav: 80, spd: 14, life: 0.5 }); break;
    case 'chip': B(['#d6dcea', '#8f9ab3', '#ffffff'], 6, { spd: 34, grav: 60, life: 0.35, size: 2 }); break;
    case 'banner': B(['#f6cf57', '#fff6d0'], 8, { up: 30, grav: -20, spd: 10, life: 0.8, spread: 16 }); R(24, '#f6cf57'); R(16, '#fff6d0', -0.12); break;
    case 'gust': B(['#ffffff', '#cdd5e3'], 6, { spd: 44, grav: 0, life: 0.3, flat: true }); break;
    case 'mana': B(['#62b0ee', '#d6ecff', '#ffffff'], 6, { up: 20, grav: -20, spd: 8, life: 0.55 }); R(9, '#62b0ee', 0, true); break;
    case 'glow': B(['#ffd27a', '#fff6d0'], 6, { up: 18, grav: -22, spd: 8, life: 0.7 }); if (!lite) this.light(x * 16 + 8, y * 16 + 6, 14, '#ffd27a', 0.4, 0.5); break;
    case 'link': if (tv && tv !== v) this.lines.push({ x0: v.x * 16 + 8, y0: v.y * 16 + 6, x1: tv.x * 16 + 8, y1: tv.y * 16 + 6, c: '#ffd0a0', life: 0.25, t: 0, w: 1 }); R(9, '#ffd0a0'); break;
    case 'flies': B(['#1b1626', '#3a3048', '#b6dc5a'], 7, { spd: 22, grav: -4, life: 0.7, spread: 14 }); break;
    case 'wash': B(FXC.water, 7, { up: 16, grav: -18, spd: 10, life: 0.6, spread: 12 }); R(11, '#8fd0ff', 0, true); break;
    case 'frost': B(FXC.frost, 6, { spd: 26, grav: 40, life: 0.4 }); break;
    case 'moon': B(e.v ? ['#fff3c4', '#ffffff'] : ['#c4ccff', '#7a86c8'], 7, { up: 24, grav: -14, spd: 8, life: 0.8, spread: 14 }); R(13, e.v ? '#fff3c4' : '#c4ccff', 0, true); break;
    case 'drain': B(['#ff8a9a', '#e0525e'], 6, { up: 18, grav: -20, spd: 10, life: 0.55 }); break;
    case 'echo': R(10, '#d2b4ff'); R(16, '#d2b4ff', -0.12); R(22, '#e6d4ff', -0.24); break;
    case 'holy': this.shape({ k: 'pillar', x: x, y: y, dur: 0.3 }); B(['#ffffff', '#fff0a0'], 5, { up: 26, grav: -26, life: 0.5 }); break;
  }
  if (snd) this.sfx(snd);
};

// ── 한 프레임 ──
V.frame = function (dt, evs) {
  this.time += dt;
  this.calmN = calmFx();      // r26: 움직임 줄이기 (프레임마다 한 번만 읽는다)
  if (this.sim && !!this.sim.combat !== this._lgC) { this._lgC = !!this.sim.combat; if (this._lgC) this.lgFight = (this.lgFight || 0) + 1; }      // 전설 느낌: 싸움마다 처음 일한 전설은 그림도 띄운다
  var fxl = DS.fxLite(); this.fxK = fxl ? 0.55 : 1; this.lite = fxl || this.lowFx;      // 2.2.5 설정 「효과」 (가볍게: 알갱이 절반 남짓 · 덧그림 없이) · 느린 기기(lowFx)는 덧그림만 줄인다
  // r7: 프레임이 꾸준히 늦으면(평균 28ms↑, 중저가 폰) 이 장면 동안은 덧그림(빛·물비늘·비)을 끈다 — 켰다 껐다 하지 않게 장면 끝까지 유지
  this.ema = (this.ema || 0.016) * 0.97 + dt * 0.03; if (!this.lowFx && this.ema > 0.028 && this.time > 3) this.lowFx = true;
  var Gs = DS.G && DS.G.save; this.spd = this.pace || (this.liveDuel ? 1 : DS.spdOf(Gs && Gs.opt && Gs.opt.speed));      // 결투와 무술대회는 지정한 빠르기에 본편 배속을 덧붙이지 않는다
  if (this.spot) this.spd = Math.min(this.spd, 1);      // 2.12.1: 큰 기술 동안은 1배속 (game.js 가 엔진도 1배로 묶는다)
  this.spdV = Math.max(Math.min(1, this.pace || 1), Math.min(2, this.spd));      // 1.0.4: 화면의 걸음·예고도 배속을 따른다 (전에는 걸음 그림이 늘 1배속이라 필드에서 배속이 안 먹는 것처럼 보였다)
  if (this.skClock) this.skClock();      // 2.7 기술 연출의 게임 시계 (사건을 받기 전에)
  if (evs && evs.length) this.handle(evs);
  if (this.time - (this.seaT || 0) > 1) { this.seaT = this.time; try { this.seasonTick(); } catch (x) {} }      // 2.6 계절
  if (this.cer) this.cerTick(dt);      // r16 fx: 오름 연출은 실제 시간 (히트스톱·배속과 무관)
  var rnow = typeof performance !== 'undefined' ? performance.now() : Date.now(); this.rdt = this.rLast ? Math.max(0, Math.min(0.1, (rnow - this.rLast) / 1000)) : dt; this.rLast = rnow;      // r30: 참 실제 시간 (dt 는 0.05 로 잘려 느린 폰에서 연출이 늘어졌다)
  if (this.k0) { var zDz = this.dzTick ? this.dzTick(this.rdt) : 1, zSp = this.spotTick(this.rdt); this.k = this.k0 * Math.max(zDz, zSp); }      // r16 fx 죽음 연출의 줌 · 2.12.1 큰 기술의 줌 (둘 중 큰 쪽)      // r16 fx: 죽음 연출의 줌(실제 시간)
  var fdt = dt;      // 히트스톱 중에는 움직임·이펙트의 시간만 멈춘다
  if (this.stop > 0) { this.stop -= dt; fdt = 0; }
  if (DS.fxFreeze) fdt = 0;      // 2.2.5 시험용: 이펙트 시간을 멈춘다 (한가운데를 찍을 때)
  if (this.slowF && this.slowF < 1) fdt *= this.slowF;      // r16 fx: 죽음 연출 동안 세상이 느려진다 (장면 자체는 실제 시간)
  if (this.finT > 0) { this.finT -= this.rdt || dt; fdt *= this.finK || 0.3; }      // 4.2.0 마지막 일격 (finish.js): 실제 시간으로 잠깐
  if (this.skFrame) this.skFrame(fdt);      // 2.7 기술 연출: 때가 된 안무 · 그림 조각의 시간
  var id, v, i, k = this.k, g = this.g, sim = this.sim, guards;
  if (!sim) return;
  for (id in this.vu) {
    v = this.vu[id];
    if (v.redTide) {
      if (DS.redTide.active(this, v)) (guards || (guards = [])).push(v);
      else v.redTide = null;
    }
    if (v.skid && (v.skid.t += fdt * this.spdV) >= .62) v.skid = null;
    if (v.t < 1) {
      v.t = Math.min(1, v.t + fdt * this.spdV / Math.max(0.01, v.dur));
      // 밀려날 때는 처음이 빠르고 당길 때는 중심에 가까워지며 빨라진다. 도착 시각은 같다.
      var travel = !v.skid || this.calmN ? v.t : v.skid.pull ? v.t*v.t : v.t*(2-v.t);
      v.x = v.fx + (v.tx - v.fx) * travel; v.y = v.fy + (v.ty - v.fy) * travel;
    }
    if (v.flash > 0) v.flash -= fdt;
    if (v.alpha < 1 && v.dying < 0) v.alpha = Math.min(1, v.alpha + dt * 4);
    if (v.lunge) { v.lunge.t += fdt / 0.22; if (v.lunge.t >= 1) v.lunge = null; }
    if (v.hit) { v.hit.t += fdt / 0.16; if (v.hit.t >= 1) v.hit = null; }
    if (v.cast) { v.cast.t += fdt / 0.42; if (v.cast.t >= 1) v.cast = null; }
    if (v.ds && this.deathTick) this.deathTick(v, this.rdt);
    if (v.dying >= 0) {
      v.dying -= fdt; v.alpha = Math.max(0, Math.min(1, v.dying / v.dieDur * (v.flee ? 1 : 2.2)));
      if (v.boom && (v.boom -= fdt) <= 0 && v.dying > 0.15) {      // 보스는 여러 번 터지며 무너진다
        v.boom = 0.12; this.burst(v.x + Math.random() * 1.4 - 0.7, v.y - Math.random() * 0.9, ['#ffffff', '#ffd75e', '#ff9a3c'], 6, { spd: 40, life: 0.4, size: 2 });
        this.rings.push({ x: v.x + Math.random() - 0.5, y: v.y - Math.random() * 0.6, t: 0, dur: 0.25, c: '#ffd75e', r: 7 }); this.shake = Math.max(this.shake, 0.14);
      }
      if (v.dying <= 0) { if (v.boom) { this.burst(v.x, v.y, ['#ffffff', '#ffd75e', '#d9442b'], 18, { spd: 60, life: 0.6, size: 2 }); this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.5, c: '#ffffff', r: 22 }); this.flashA = Math.max(this.flashA, 0.12); this.sfx('boom'); } delete this.vu[id]; }
    }
  }
  // r8 gfx: 살아 있는 보스 목록 — 보스 곁(옆·바로 아래 칸)에 선 아군은 깃발·이름표를 접어 보스 몸이 가려지지 않게 한다
  var bl = this.bossL || (this.bossL = []); bl.length = 0;
  for (id in this.vu) { v = this.vu[id]; if (v.u.role === 'boss' && !v.u.fake && v.u.side === 'enemy' && v.dying < 0) bl.push(v); }
  // 카메라
  var vw = this.W / k, vh = this.H / k, it = this.inset.top / k, ib = this.inset.bottom / k, f = this.vu[this.focus];
  var tx = this.cam.x, ty = this.cam.y;
  var dzf = this.dzFocus ? this.dzFocus() : null; if (dzf) { f = dzf; }      // r16 fx: 죽음 연출 — 그 사람 쪽으로
  var spf = dzf ? null : this.spotFocus(); if (spf) { f = spf; dzf = spf; }      // 2.12.1: 큰 기술 — 쓰는 쪽 · 떨어지는 곳으로 (손으로 민 화면은 잠깐 무시)
  if (f) { tx = f.x * 16 + 8 - vw / 2 + (dzf ? 0 : this.pan.x); ty = f.y * 16 + 8 - (it + (vh - it - ib) / 2) + (dzf ? 0 : this.pan.y); }
  var mw = this.mw * 16, mh = this.mh * 16;
  tx = mw <= vw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, tx));
  var xt = 0; for (i = 0; i < bl.length; i++) if (fpBig(bl[i].u) && bl[i].u.y < 6) { var b6 = DS.mon6 && DS.mon6.BIG6[bl[i].u.type]; xt = Math.max(xt, 56 / k, b6 ? Math.min(64, 70 / k + (b6.up || 0) - bl[i].u.y * 16) : 0); }      // 2.3.0: 큰 보스가 지도 위쪽에 있으면 보스 막대 밑으로 머리까지 보이게 위로 조금 더 올라갈 수 있다 (6.0: 새 큰 그림은 솟은 머리만큼 더. 훈수 카드에 머리가 가리지 않게)
  var fcy = this.fin && DS.finCam && !dzf ? DS.finCam(this) : null; if (this.fin && DS.finSky) xt = Math.max(xt, DS.finSky(this));      // 32화 마지막 싸움 (finalstage.js): 하늘과 뒷줄이 한눈에 드는 무대. 큰 기술의 줌이 먼저다
  ty = fcy != null ? fcy + this.pan.y : (mh + it + ib) <= vh ? -it - (vh - it - ib - mh) / 2 : Math.max(-it - xt, Math.min(mh - vh + ib, ty));
  if (this.snap) { this.cam.x = tx; this.cam.y = ty; this.snap = false; }
  else { var a = Math.min(1, dt * 8); this.cam.x += (tx - this.cam.x) * a; this.cam.y += (ty - this.cam.y) * a; }
  var sx = 0, sy = 0;
  if (this.shake > 0 && calmFx()) this.shake = 0;      // 움직임 줄이기에서는 맞는 흔들림도 없다
  if (this.shake > 0) { this.shake -= dt; sx = (Math.random() - 0.5) * 3 * Math.min(1, this.shake * 4); sy = (Math.random() - 0.5) * 3 * Math.min(1, this.shake * 4); }
  if (this.fin) sx = 0;      // 32화 마지막 싸움에는 좌우 떨림이 없다 (주인 결정)
  var s = this.dpr * k, ox = -Math.round((this.cam.x + sx) * s), oy = -Math.round((this.cam.y + sy) * s);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0d0b16'; g.fillRect(0, 0, this.cv.width, this.cv.height);
  g.imageSmoothingEnabled = false;
  g.setTransform(s, 0, 0, s, ox, oy);
  var mp0 = this.maps[Math.floor(this.time * 2) % 2] || this.maps[0];
  if (mp0 && mp0._w3) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; }      // 5.0: 3D 세계는 고운 그림이라 부드럽게 줄이고 늘린다 (픽셀 그림은 그대로 또렷하게)
  g.drawImage(mp0, 0, 0, this.mw * 16, this.mh * 16);
  if (mp0._peaks) DS.tenPeaks.air(this,g,mp0._peaks);
  g.imageSmoothingEnabled = false;
  var GO = DS.gfxOpt || {};
  var rich = !this.lowFx || GO.force;
  if (GO.water !== 0 && rich) this.drawWater(g);
  this.drawAmbient(g, dt);
  if (this.drawStageVista) this.drawStageVista(g, dt);
  if (this.stageLights) this.stageLights(g, rich && GO.light !== 0, fdt);
  this.drawGround(g);
  if (sim.hz && sim.hz.length) this.drawHazard(g);      // 2.3.0 땅의 위험
  if (this.hfx) this.hfDraw(g, 0, 0);      // 평타가 땅에 남기는 금
  if (this.skDraw) this.skDraw(g, 0);      // 2.7 기술 연출: 땅의 겹 (남는 자리 · 마법진 · 갈라진 금 · 잔상)
  if (this.fin && this.drawFin) { try { this.drawFin(g, 0, fdt); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'fin0'); } }      // 2.9 마지막 싸움: 밤의 바닥 · 무릎 꿇은 김철수 · 옮겨 설 자리 · 새벽빛 (final.js)
  if (this.graves && this.graves.length && this.drawGraves) this.drawGraves(g, dt);
  // 유닛 (아래쪽이 나중에)
  var list = [], cx0 = this.cam.x / 16 - 5, cy0 = this.cam.y / 16 - 5, cx1 = (this.cam.x + vw) / 16 + 4, cy1 = (this.cam.y + vh) / 16 + 5;
  for (id in this.vu) { v = this.vu[id]; if (v.u.role === 'rope') continue; if (!v.ds && (v.x < cx0 || v.x > cx1 || v.y < cy0 || v.y > cy1)) continue; if (v.skid && !this.lite && !this.calmN) skidMark(g,v); list.push(v); }      // 2.13.0: 넓어진 들판 — 화면 밖 유닛은 그리지 않는다 (둘레 네다섯 칸은 남겨 큰 몸 · 깃발이 잘리지 않게)
  for (i = 0; i < this.decor.length; i++) list.push({ decor: this.decor[i], y: this.decor[i].y, x: this.decor[i].x });
  // 5.0: 건물 · 명소 뒤에 선 유닛은 그 건물에 가려진다 (지붕 위에 선 것처럼 보이지 않게). 다만 아주 가리지는 않고 비쳐 보이게 반투명으로 덮는다
  var occL = mp0 && mp0._w3occ, on0 = list.length;
  if (occL && occL.length) for (var oi = 0; oi < occL.length; oi++) {
    var oc = occL[oi], hit = false;
    if (oc.bx1 < this.cam.x - 8 || oc.bx0 > this.cam.x + vw + 8 || oc.by1 < this.cam.y - 8 || oc.by0 > this.cam.y + vh + 8) continue;
    for (var oj = 0; oj < on0 && !hit; oj++) { var ou = list[oj], ux = ou.x * 16, uy = ou.y * 16; if (ou.y < oc.front && ux + 14 > oc.bx0 && ux + 2 < oc.bx1 && uy + 15 > oc.by0 && uy - 8 < oc.by1) hit = true; }
    if (hit) list.push({ occ: sim.mode === 'town' || sim.mode === 'zone' ? occNow(g, oc, s, ox, oy) : oc, y: oc.front - 0.01, x: -1 });
  }
  if (mp0 && mp0._w3tall && DS.w3TallAt) for (var tj = 0; tj < on0; tj++) {      // 5.0: 바로 아랫칸의 나무 · 산 · 기둥 머리가 유닛의 발치를 살짝 가린다
    var tu = list[tj]; if (tu.decor || !tu.u || tu.u.fh > 1) continue;
    var tl = DS.w3TallAt(mp0, Math.round(tu.x), Math.round(tu.y) + 1); if (tl) list.push({ tall: tl, y: tu.y + 0.004, x: tu.x + 0.001 });
  }
  list.sort(function (a, b) { return (a.u && a.u.fh > 1 ? a.y + (a.u.fh - 1) / 2 : a.y) - (b.u && b.u.fh > 1 ? b.y + (b.u.fh - 1) / 2 : b.y) || a.x - b.x; });      // 2.3.0: 큰 몸은 맨 아랫줄로 줄 선다
  if (DS.TOON !== false) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; }      // r13 toon: 카툰 그림(4배 굽기)은 매끈하게 줄여 그린다 — 지도·글자·점 효과는 그대로 픽셀
  if (this.cer) for (var cid0 in this.cer) { this.drawCer(g, false); break; }      // r16 fx: 오름 연출의 기둥·고리는 유닛 밑에
  for (i = 0; i < list.length; i++) { if (list[i].occ || list[i].tall) { var oq = list[i].occ || list[i].tall; g.globalAlpha = list[i].occ ? 0.66 : 0.36; if (oq.flip) { g.save(); g.translate(oq.cx * 2, 0); g.scale(-1, 1); g.drawImage(oq.cv, oq.x, oq.y, oq.w, oq.h); g.restore(); } else g.drawImage(oq.cv, oq.x, oq.y, oq.w, oq.h); g.globalAlpha = 1; } else if (list[i].decor) this.drawDecor(g, list[i].decor); else this.drawUnit(g, list[i]); }
  g.imageSmoothingEnabled = false;
  if (this.ultDim) { g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); this.drawUltDim(g); g.setTransform(s, 0, 0, s, ox, oy); }      // 2.2.5 필살기의 어둠 — 유닛 위, 이펙트 아래
  if (this.ultNums) this.ultNums.length = 0;
  this.drawFx(g, fdt);
  if (this.skDraw) this.skDraw(g, 1);      // 2.7 기술 연출: 공중의 겹
  if (guards) for (i = 0; i < guards.length; i++) DS.redTide.draw(g, this, guards[i]);
  if (this.sim && this.sim.sq) {
    for (i=0;i<this.sim.sq.length;i++) {
      var cast=this.sim.sq[i], body=this.vu[cast.u.id];
      if (!body || !cast.tempo || !cast.tempo.channel || cast.cut) continue;
      var bx=Math.round(body.x*16), by=Math.round(body.y*16+14);
      var left=1-cast.t/(cast.d0+cast.at[cast.n-1]);
      g.fillStyle='#13152b';g.fillRect(bx-1,by,18,3);
      g.fillStyle=cast.tempo.heal?'#97ffc3':'#78edff';g.fillRect(bx,by+1,Math.ceil(16*left),1);
    }
  }
  if (this.ultNums && this.ultNums.length) {
    for (i = 0; i < this.ultNums.length; i++) {
      var num = this.ultNums[i]; g.globalAlpha = num.numAlpha;
      if (num.strikes) {
        var hits = DS.LUX && DS.ART !== 'pixel' && DS.numSmooth !== false ? num.strikes+'타' : '×'+num.strikes;
        drawNum(g,hits,num.numX,num.numY-4.15*num.numScale,1.07,'#79f8ff','#152137');
      }
      drawNum(g, num.text, num.numX, num.numY + (num.strikes?4:0) - num.numScale * 2.5, num.numScale, num.numInk, num.out || '#1b1626', num.ow || 0);
    }
    g.globalAlpha = 1;
  }
  if (this.fin && this.drawFin) { try { this.drawFin(g, 1, fdt); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'fin1'); } }      // 2.9: 어스름의 사슬
  if (this.cer) for (var cid in this.cer) { this.drawCer(g, true); break; }
  if (this.lights && GO.light !== 0 && rich) this.drawLights(g, fdt); else if (this.lights) this.lights.length = 0;
  if (this.sim && this.sim.rear && (this.sim.rear.until>this.sim.t || this.sim.rear.sign>this.sim.t)) DS.rearDraw(this,g);
  if (this.sim && this.sim.relayLight) DS.relayDraw(this,g);
  if (this.thirdLight) DS.thirdDraw(this,g);
  if (this.sim && this.sim.duet) DS.duetDraw(this,g);
  if (this.aim && this.aim.help) DS.triageDraw(this,g,this.aim.help);
  // 화면 좌표 글자
  g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  if (this.vig) { var vgS = GO.fit === 0 ? this.vig : fitSheet(this, this.vig, 'vigS'); g.imageSmoothingEnabled = vgS === this.vig; g.drawImage(vgS, 0, 0, this.W, this.H); g.imageSmoothingEnabled = false; }      // 지역의 빛 (한 장 · 2.15 gfx: 미리 늘여 둔 것을 보간 없이)
  if (this.flashA > 0.12) this.flashA = 0.12;      // r8: 번쩍임 상한 — 3배속에서 겹쳐 깜빡이지 않게
  if (this.flashA > 0) { g.fillStyle = this.flashC ? hexA(this.flashC, this.flashA) : 'rgba(255,255,255,' + this.flashA.toFixed(3) + ')'; g.fillRect(0, 0, this.W, this.H); this.flashA -= dt * 1.6; if (this.flashA <= 0) this.flashC = null; }      // 치명타·번개의 번쩍임 (r26: 내 기술은 그 색으로)
  if (this.skDraw) this.skDraw(g, 2);      // 2.7 기술 연출: 화면의 겹 (줄기 · 빛 물듦)
  var lo = this.lowHp || 0;      // r26: 고른 대장이 위태로우면 가장자리가 붉게 「쿵쿵」 뛴다 (1.25Hz · 움직임 줄이기면 멈춘 붉은 테)
  if (lo > 0) {
    if (!this.redVig) this.redVig = redVignette();
    if (this.redVig) {
      var ph = (this.time * 1.25) % 1, beat = Math.exp(-ph * 10) + (ph > 0.2 ? 0.6 * Math.exp(-(ph - 0.2) * 10) : 0), cmv = calmFx();
      g.globalAlpha = cmv ? 0.32 * lo : (0.22 + 0.3 * Math.min(1, beat)) * lo;
      var rvS = GO.fit === 0 ? this.redVig : fitSheet(this, this.redVig, 'redS'); g.imageSmoothingEnabled = rvS === this.redVig; g.drawImage(rvS, 0, 0, this.W, this.H); g.imageSmoothingEnabled = false; g.globalAlpha = 1;
      if (lo > 0.5 && this.lastPh != null && ph < this.lastPh && (this.beats || 0) < 8) { this.beats = (this.beats || 0) + 1; this.sfx('heart'); }
      this.lastPh = ph;
    }
  } else if (this.beats && this.sim) { var me0 = this.sim.byId[this.sel]; if (!me0 || me0.hp > me0.mhp * 0.5) this.beats = 0; }
  if (this.fin && this.drawFin) { try { this.drawFin(g, 2, dt); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'fin2'); } }      // 2.9: 밤의 가장자리 · 새벽빛
  if (this.std && this.drawStand) { try { this.drawStand(g, dt); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'stand'); } }      // 2.8 마지막 물결: 어두워지는 하늘 · 쓰러짐 · 심장 (stand.js)
  if (this.drawBarks && this.barks && this.barks.length) { try { this.drawBarks(g); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'barks'); } }      // r32 전투 대사
  if (this.drawDeathOver && (this.dzVig > 0.01 || this.dz || this.time - (this.dsSeen == null ? -9 : this.dsSeen) < 0.2)) { try { this.drawDeathOver(g); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'deathOver'); } }      // r30: 죽음 연출의 어두운 테두리·말풍선
  this.drawText(g, dt);
  if (this.fin && DS.finStage) { try { DS.finStage.over(g, this); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'finOver'); } }      // 32화: 줄 든 사람들의 말풍선은 이름표보다 위에
  if (this.cer) for (var cid2 in this.cer) { this.drawCerText(g); break; }
  if (this.trans) this.drawTrans(g);
};
// r7 비: 반 픽셀 사선 빗줄기(카메라 따라 시차) + 땅에 튀는 물방울. 개수 고정.
V.drawRain = function (g, dt) {
  var ps = this.rain, vw = this.W / this.k, vh = this.H / this.k, cx = this.cam.x, cy = this.cam.y, t = this.time, i, p, x, y;
  g.fillStyle = '#c8dcff';
  for (i = 0; i < ps.length; i++) {
    p = ps[i]; p.y += dt * (0.9 + p.s * 0.5); p.x -= dt * 0.18;
    x = p.x - cx / vw * 0.3; y = p.y - cy / vh * 0.3; x -= Math.floor(x); y -= Math.floor(y);
    var X = Math.round((cx + x * (vw + 20) - 10) * 2) / 2, Y = Math.round((cy + y * (vh + 20) - 10) * 2) / 2;
    if (p.s < 0.3) {      // 물방울 튀김: 제자리에서 짧게 반짝
      var ph = (t * 1.7 + p.s * 10) % 1; if (ph > 0.3) continue;
      g.globalAlpha = 0.6 * (1 - ph / 0.3); g.fillRect(X - 1 - ph * 3, Y, 0.5, 0.5); g.fillRect(X + 1 + ph * 3, Y, 0.5, 0.5); g.fillRect(X, Y - 0.5 - ph * 2, 0.5, 0.5);
      continue;
    }
    g.globalAlpha = 0.4 + p.s * 0.35; g.fillRect(X, Y, 0.5, 3); g.fillRect(X - 0.5, Y + 3, 0.5, 2.5);
  }
  g.globalAlpha = 1;
};
// r7 장면 전환: 0.45초 동안 4×4 베이어 무늬로 가운데부터 픽셀 단위로 걷힌다 (실제 시간 — 배속과 무관)
V.drawTrans = function (g) {
  var now = typeof performance !== 'undefined' ? performance.now() : Date.now(), p = (now - this.trans.t0) / 450;
  if (p >= 1 || p < 0) { this.trans = null; return; }
  var c = this.lowFx ? 10 : 6, W = this.W, H = this.H, cols = Math.ceil(W / c), rows = Math.ceil(H / c), x, y, i, md = Math.sqrt(cols * cols + rows * rows) / 2;
  // r30: 칸 7~9천 개를 fillRect 로 매 프레임 그리던 것을 — 문턱 표는 한 번 셈하고, 작은 그림(칸 = 1px)에 찍어 한 번에 늘여 그린다
  var T = this.transT;
  if (!T || T.cols !== cols || T.rows !== rows) {
    T = this.transT = { cols: cols, rows: rows, th: new Float32Array(cols * rows), cv: null, img: null };
    for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) { var dx = x - cols / 2, dy = y - rows / 2; T.th[y * cols + x] = BAY4[(x & 3) + (y & 3) * 4] / 16 * 0.35 + Math.sqrt(dx * dx + dy * dy) / md * 0.65; }      // 가운데부터 둥글게, 가장자리는 디더로
    try { T.cv = document.createElement('canvas'); T.cv.width = cols; T.cv.height = rows; T.img = T.cv.getContext('2d').createImageData(cols, rows); } catch (e) { T.cv = null; }
  }
  if (T.cv && T.img) {
    var d32 = new Uint32Array(T.img.data.buffer), on = 0xff160b0d, th = T.th;      // #0d0b16 (리틀 엔디언 ABGR)
    for (i = 0; i < th.length; i++) d32[i] = th[i] >= p ? on : 0;
    T.cv.getContext('2d').putImageData(T.img, 0, 0);
    var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false; g.drawImage(T.cv, 0, 0, cols * c, rows * c); g.imageSmoothingEnabled = sm;
    return;
  }
  g.fillStyle = '#0d0b16';
  for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) if (T.th[y * cols + x] >= p) g.fillRect(x * c, y * c, c, c);
};
// 2.15 gfx 구름 그림자 · 부드러운 안개: 둥근 빛덩이 몇 개를 겹쳐 구운 작은 그림 (구름 128×80 세 가지 · 안개 자락 96×32). 화면 가득 까는 무늬는 쓰지 않는다
var blobC = {};
function blobTex(col, kind) {
  var key = col + kind, cv = blobC[key], g, gr, i, wisp = kind === 3, W = wisp ? 96 : 128, H = wisp ? 32 : 80, n = wisp ? 4 : 5, sd = 7 + kind * 131;
  if (cv) return cv;
  function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
  cv = document.createElement('canvas'); cv.width = W; cv.height = H; g = cv.getContext('2d');
  for (i = 0; i < n; i++) {
    var rx = W * (wisp ? 0.2 + rnd() * 0.08 : 0.2 + rnd() * 0.1), ry = H * (wisp ? 0.3 + rnd() * 0.16 : 0.28 + rnd() * 0.18), bx = rx + (W - rx * 2) * (i + rnd() * 0.6) / (n - 0.4), by = ry + (H - ry * 2) * rnd();
    g.save(); g.translate(bx, by); g.scale(rx / 32, ry / 32); gr = g.createRadialGradient(0, 0, 0, 0, 0, 32);
    gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(0.45, 'rgba(255,255,255,.34)'); gr.addColorStop(0.75, 'rgba(255,255,255,.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(-32, -32, 64, 64); g.restore();
  }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, W, H);
  return (blobC[key] = cv);
}
var CLOUD = { grass: 0.15, meadow: 0.15, lake: 0.14, highland: 0.15, ruins: 0.13, coast: 0.13, isle: 0.13, desert: 0.11, canyon: 0.11, sky: 0.1, snow: 0.09, war: 0.1 };      // 구름 그림자가 지나가는 탁 트인 땅 (값 = 가장 짙은 곳의 어둠). 어두운 땅 · 굴 속에는 없다
// 지역의 공기: 꽃가루·모래바람·안개와 반딧불·떠오르는 빛·재·불티·눈. 화면 기준으로 돌고, 카메라를 따라 조금 밀린다(시차).
V.drawAmbient = function (g, dt) {
  var GO = DS.gfxOpt || {}, soft = (!this.lowFx || GO.force) && !DS.fxLite() && DS.ART !== 'pixel';      // 2.15 gfx: 구름 그림자 · 부드러운 안개는 넉넉한 기기의 새 그림에서만 (가볍게 · 느린 기기 · 픽셀 그림은 예전 그대로)
  if (soft && this.clouds && GO.cloud !== 0) {
    var cl = this.clouds, ci, c0, mwp = this.mw * 16, vw0 = this.W / this.k, vh0 = this.H / this.k, ca = (CLOUD[this.theme] || 0.1) * (this.map && this.map.season === 3 ? 0.75 : 1);
    for (ci = 0; ci < cl.length; ci++) {
      c0 = cl[ci]; if (!this.calmN) { c0.x += dt * c0.v; if (c0.x > mwp + 240) c0.x -= mwp + 480; }
      if (c0.x + c0.w < this.cam.x || c0.x > this.cam.x + vw0 || c0.y + c0.h < this.cam.y || c0.y > this.cam.y + vh0) continue;      // 화면 안에 걸친 것만
      g.globalAlpha = ca; g.drawImage(blobTex('#0e1630', c0.k), c0.x, c0.y, c0.w, c0.h);
    }
    g.globalAlpha = 1;
  }
  if (this.rain && this.rain.length && (!this.lowFx || (DS.gfxOpt || {}).force)) this.drawRain(g, dt);
  var A = this.ambA || AMB[this.theme], ps = this.amb;
  if (!A || !ps || !ps.length) return;
  var kind = A[0], cols = A[2], t = this.time, vw = this.W / this.k, vh = this.H / this.k, cx = this.cam.x, cy = this.cam.y, i, p, x, y, w, h, a, c;
  for (i = 0; i < ps.length; i++) {
    p = ps[i]; w = 1; h = 1; c = cols[i % cols.length]; x = p.x; y = p.y;
    switch (kind) {
      case 'drift': p.x += dt * (0.02 + p.s * 0.02); p.y += dt * (0.012 + p.s * 0.012); x += Math.sin(t * 1.3 + p.s * 40) * 0.02; a = 0.4 + 0.3 * Math.sin(t * 2 + p.s * 30); if (p.s > 0.8) w = 2; break;
      case 'sand': p.x += dt * (0.45 + p.s * 0.4); p.y += dt * 0.03; w = 3 + (p.s * 4 | 0); a = 0.32; break;
      case 'fog':
        if (i < 7) { p.x += dt * (0.012 + p.s * 0.012); w = 34 + (p.s * 26 | 0); h = 5 + (p.s * 5 | 0); a = 0.13 + 0.05 * Math.sin(t * 0.7 + p.s * 20); c = cols[0]; }
        else { p.x += dt * 0.01 * Math.sin(t * 0.6 + p.s * 9); p.y += dt * 0.008 * Math.cos(t * 0.5 + p.s * 7); a = Math.max(0, Math.sin(t * 1.6 + p.s * 30)) * 0.85; c = cols[1]; }
        break;
      case 'mote': p.y -= dt * (0.015 + p.s * 0.02); x += Math.sin(t + p.s * 20) * 0.01; a = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.7 + p.s * 20)); if (p.s > 0.75) h = 2; break;
      case 'ember': p.y -= dt * (0.06 + p.s * 0.09); x += Math.sin(t * 2 + p.s * 30) * 0.015; a = 0.6 + 0.4 * Math.sin(t * 9 + p.s * 50); if (p.s > 0.5) h = 2; if (p.s > 0.9) w = 2; break;
      case 'petal': p.y += dt * (0.03 + p.s * 0.03); p.x += dt * (0.018 + p.s * 0.02); x += Math.sin(t * 1.6 + p.s * 40) * 0.025; a = 0.75; w = 2; if (Math.sin(t * 5 + p.s * 60) > 0) { w = 1; h = 2; } break;      // 2.6 봄: 꽃잎이 뒤집히며 내린다
      case 'leaf': p.y += dt * (0.045 + p.s * 0.04); p.x += dt * (0.03 + p.s * 0.03); x += Math.sin(t * 1.2 + p.s * 40) * 0.04; a = 0.85; w = 2; h = 2; if (Math.sin(t * 4 + p.s * 60) > 0.3) { w = 3; h = 1; } break;      // 2.6 가을: 낙엽이 흔들리며 떨어진다
      case 'ash': p.y += dt * (0.025 + p.s * 0.03); p.x += dt * 0.012; x += Math.sin(t * 0.9 + p.s * 20) * 0.015; a = 0.5; break;
      default: p.y += dt * (0.05 + p.s * 0.06); x += Math.sin(t * 1.1 + p.s * 25) * 0.02; a = 0.8; if (p.s > 0.7) { w = 2; h = 2; }      // 눈
    }
    x -= cx / vw * 0.6; y -= cy / vh * 0.6; x -= Math.floor(x); y -= Math.floor(y);      // 화면을 한 바퀴 도는 좌표
    if (a <= 0.02) continue;
    if (soft && kind === 'fog' && i < 7) { w = Math.min(w * 2.6, vw * 0.5); g.globalAlpha = a * 2; g.drawImage(blobTex(c, 3), cx + (x * 1.4 - 0.35) * vw, cy + (y * 1.2 - 0.1) * vh - h * 1.2, w, h * 3.4); continue; }      // 2.15 gfx: 안개 띠는 네모 대신 부드러운 자락
    g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(cx + (x * 1.4 - 0.35) * vw), Math.round(cy + (y * 1.2 - 0.1) * vh), w, h);
  }
  g.globalAlpha = 1;
};
V.drawGround = function (g) {
  var t = this.time, self = this, id, i, p;
  // 출구 화살표, 입구 표시
  for (i = 0; i < this.pois.length; i++) {
    p = this.pois[i];
    if (p.t === 'exit') {
      var dx = p.side === 'E' ? 1 : p.side === 'W' ? -1 : 0, dy = p.side === 'S' ? 1 : p.side === 'N' ? -1 : 0, ph = (t * 2) % 1;
      g.fillStyle = 'rgba(255,240,160,' + (0.9 - ph * 0.6) + ')';
      p.tiles.forEach(function (q) {
        var cx = q[0] * 16 + 8 + dx * (ph * 5 - 2), cy = q[1] * 16 + 8 + dy * (ph * 5 - 2);
        if (DS.blOn && DS.blOn()) {      // 고급 차림: 계단꼴 대신 매끈한 갈매기 화살표
          g.save(); g.translate(cx, cy); g.rotate(dx ? (dx > 0 ? 0 : Math.PI) : dy > 0 ? Math.PI / 2 : -Math.PI / 2);
          g.beginPath(); g.moveTo(-2.6, -3.6); g.lineTo(0.4, -3.6); g.lineTo(3.4, 0); g.lineTo(0.4, 3.6); g.lineTo(-2.6, 3.6); g.lineTo(0.2, 0); g.closePath(); g.fill(); g.restore();
        } else if (dx) { g.fillRect(cx - dx * 2, cy - 3, 2, 6); g.fillRect(cx, cy - 2, 2, 4); g.fillRect(cx + dx * 2, cy - 1, 2, 2); }
        else { g.fillRect(cx - 3, cy - dy * 2, 6, 2); g.fillRect(cx - 2, cy, 4, 2); g.fillRect(cx - 1, cy + dy * 2, 2, 2); }
      });
    } else if (p.t === 'gate' || p.t === 'dungeon' || p.t === 'shop') {
      var st = p.state || 'open';
      if (p.t === 'shop' && p.kind === 'house') continue;
      g.fillStyle = st === 'next' ? 'rgba(246,207,87,' + (0.35 + 0.25 * Math.sin(t * 5)) + ')' : st === 'lock' ? 'rgba(20,16,30,.45)' : 'rgba(255,255,255,' + (0.12 + 0.08 * Math.sin(t * 3)) + ')';
      if (p.t === 'shop' && DS.blOn && DS.blOn() && g.roundRect) { g.beginPath(); g.roundRect(p.x * 16 + 2, p.y * 16 + 1, 12, 13, 5); g.fill(); }
      else g.fillRect(p.x * 16 + 1, p.y * 16 + 1, 14, 14);
    }
  }
  // r8 gfx: 쓰러진 지휘관의 깃발 — 그 칸 바닥에 누운 깃대와 깃폭 (다시 일어나면 사라진다)
  for (i = 0; i < this.fallen.length; i++) {
    var fl = this.fallen[i], fu = this.sim && this.sim.byId ? this.sim.byId[fl.id] : null, fa = Math.min(1, (t - fl.t - 0.5) / 0.4), fx = fl.x * 16, fy = fl.y * 16, fj;
    if ((fu && !fu.dead) || fa <= 0) continue;
    g.globalAlpha = fa * 0.3; g.fillStyle = '#000000'; g.fillRect(fx + 2, fy + 14, 12, 1);
    g.globalAlpha = fa; g.fillStyle = '#1b1626'; g.fillRect(fx + 7.5, fy + 10.5, 7, 4.5);
    g.fillStyle = fl.c; g.fillRect(fx + 8, fy + 11, 6, 3.5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(fx + 8, fy + 13.5, 6, 1); g.fillRect(fx + 10, fy + 11, 1, 3);
    g.fillStyle = '#1b1626'; for (fj = 0; fj < 12; fj++) g.fillRect(fx + 2 + fj, fy + 13 - Math.floor(fj / 4), 1, 1);
    g.fillStyle = '#f6cf57'; g.fillRect(fx + 14, fy + 10, 1, 1);
    g.globalAlpha = 1;
  }
  // 예고 기술
  if (this.sim && this.sim.sky && DS.skyArt) DS.skyArt.ground(this, g);
  for (id in this.tele) {
    var T = this.tele[id]; T.t = Math.min(T.dur, T.t + (this.spdV || 1) / 60);
    if (this.sim && this.sim.sky && DS.skyArt && DS.skyArt.warn(this, g, T)) continue;
    var pr = T.t / T.dur, hostile = T.side === 'enemy', hotW = hostile && this.hot, tk, tq, tx0, ty0, te, tm;
    // r8 gfx: 범위 바깥 변에 밝은 윤곽선, 안에는 흐르는 빗금 — 채움 색이 바닥과 섞여도(붉은 땅·풀밭·물) 모양이 남는다. 붉은·보랏빛 땅은 호박빛
    if (!T.edge) {      // 칸마다 「이웃이 범위 밖인 변」을 한 번만 셈한다 (1 위 · 2 아래 · 4 왼 · 8 오른)
      var tset = {}; T.edge = [];
      for (tk = 0; tk < T.tiles.length; tk++) tset[T.tiles[tk][0] + ',' + T.tiles[tk][1]] = 1;
      for (tk = 0; tk < T.tiles.length; tk++) { tq = T.tiles[tk]; T.edge.push((tset[tq[0] + ',' + (tq[1] - 1)] ? 0 : 1) | (tset[tq[0] + ',' + (tq[1] + 1)] ? 0 : 2) | (tset[(tq[0] - 1) + ',' + tq[1]] ? 0 : 4) | (tset[(tq[0] + 1) + ',' + tq[1]] ? 0 : 8)); }
    }
    var tfill = !hostile ? 'rgba(120,200,255,' + (0.2 + 0.2 * pr) + ')' : hotW ? 'rgba(' + this.hotC + ',' + (0.3 + 0.3 * pr + 0.1 * Math.sin(t * 16)) + ')' : 'rgba(255,50,80,' + (0.22 + 0.3 * pr + 0.1 * Math.sin(t * 16)) + ')';
    var tstripe = hostile && typeof document !== 'undefined' ? stripeTex(hotW ? '#fff6d0' : '#ffd9c0', 7 - (Math.floor(t * 12) & 7)) : null;
    for (tk = 0; tk < T.tiles.length; tk++) {
      tq = T.tiles[tk]; tx0 = tq[0] * 16; ty0 = tq[1] * 16; te = T.edge[tk];
      g.fillStyle = tfill; g.fillRect(tx0, ty0, 16, 16);
      if (T.big && pr > 0.72 && (Math.floor(t * 14) & 1)) { g.fillStyle = 'rgba(255,240,230,.2)'; g.fillRect(tx0, ty0, 16, 16); }      // 2.3.0 큰 보스: 떨어지기 직전 하얗게 깜빡인다
      if (tstripe) { g.globalAlpha = 0.2 + 0.25 * pr; g.drawImage(tstripe, tx0, ty0); g.globalAlpha = 1; }
      if (te) {
        g.fillStyle = 'rgba(27,22,38,.6)';
        if (te & 1) g.fillRect(tx0, ty0 + 1, 16, 0.5); if (te & 2) g.fillRect(tx0, ty0 + 14.5, 16, 0.5); if (te & 4) g.fillRect(tx0 + 1, ty0, 0.5, 16); if (te & 8) g.fillRect(tx0 + 14.5, ty0, 0.5, 16);
        g.fillStyle = hostile ? '#fff2b0' : '#dff0ff';      // 적 = 따뜻한 노랑 윤곽, 아군 = 푸른 흰빛 (붉은 땅에서도 같은 약속)
        if (te & 1) g.fillRect(tx0, ty0, 16, 1); if (te & 2) g.fillRect(tx0, ty0 + 15, 16, 1); if (te & 4) g.fillRect(tx0, ty0, 1, 16); if (te & 8) g.fillRect(tx0 + 15, ty0, 1, 16);
      }
      g.fillStyle = hostile ? 'rgba(255,220,120,.9)' : 'rgba(220,240,255,.9)';
      tm = 7 * (1 - pr);
      g.fillRect(tx0 + tm, ty0 + tm, 16 - tm * 2, 1); g.fillRect(tx0 + tm, ty0 + 15 - tm, 16 - tm * 2, 1); g.fillRect(tx0 + tm, ty0 + tm, 1, 16 - tm * 2); g.fillRect(tx0 + 15 - tm, ty0 + tm, 1, 16 - tm * 2);
    }
  }
  // 기술 조준
  if (this.aim) {
    g.fillStyle = 'rgba(95,196,214,.22)';
    (this.aim.range || []).forEach(function (q) { g.fillRect(q[0] * 16, q[1] * 16, 16, 16); });
    var aim = this.aim.wind;
    if (aim) {
      // 발밑이 험하거나 붉은 장판이 깔려도 기술의 바깥 선과 중심을 읽을 수 있게 한다.
      var ink = aim.far || aim.near ? '#efac9b' : aim.mark ? '#ffe398' : '#a5ffed', cells = {};
      aim.tiles.forEach(function (q) { cells[q[0] + ',' + q[1]] = true; });
      aim.tiles.forEach(function (q) {
        var x = q[0], y = q[1], l = x * 16, h = y * 16;
        g.fillStyle = aim.mark ? 'rgba(255,174,58,.36)' : 'rgba(60,223,191,.3)';
        g.fillRect(l, h, 16, 16);
        for (var i = 2; i >= 1; i--) {
          g.fillStyle = i === 2 ? 'rgba(28,20,37,.8)' : ink;
          if (!cells[(x-1) + ',' + y]) g.fillRect(l, h, i, 16);
          if (!cells[(x+1) + ',' + y]) g.fillRect(l+16-i, h, i, 16);
          if (!cells[x + ',' + (y-1)]) g.fillRect(l, h, 16, i);
          if (!cells[x + ',' + (y+1)]) g.fillRect(l, h+16-i, 16, i);
        }
      });
      bracket(g, aim.x * 16 + 2, aim.y * 16 + 2, 12, 12, ink, 4);
    } else {
      g.fillStyle = 'rgba(246,207,87,.4)';
      (this.aim.area || []).forEach(function (q) { g.fillRect(q[0] * 16 + 1, q[1] * 16 + 1, 14, 14); });
    }
  }
  if (this.mark) {
    this.mark.t += 1 / 60;
    var a = Math.max(0, 1 - this.mark.t / 1.2), r = 3 + (this.mark.t * 10) % 5;
    g.fillStyle = 'rgba(255,255,255,' + a * 0.8 + ')';
    var mx = this.mark.x * 16 + 8, my = this.mark.y * 16 + 8;
    g.fillRect(mx - r, my - r, 2, 1); g.fillRect(mx + r - 1, my - r, 2, 1); g.fillRect(mx - r, my + r, 2, 1); g.fillRect(mx + r - 1, my + r, 2, 1); g.fillRect(mx - 1, my - 1, 2, 2);
    if (a <= 0) this.mark = null;
  }
};
function bracket(g, x, y, w, h, c, n) {
  g.fillStyle = c; n = n || 4;
  g.fillRect(x, y, n, 1); g.fillRect(x, y, 1, n); g.fillRect(x + w - n, y, n, 1); g.fillRect(x + w - 1, y, 1, n);
  g.fillRect(x, y + h - 1, n, 1); g.fillRect(x, y + h - n, 1, n); g.fillRect(x + w - n, y + h - 1, n, 1); g.fillRect(x + w - 1, y + h - n, 1, n);
}
// 2.6: 마을 사람은 두 자리(d.x · d.ax) 사이를 6~10초마다 오간다 (걷는 0.7초 동안 두 박자로 통통) · 서 있을 때는 두 장짜리 숨쉬기
// 중앙시장. 지나온 초소의 마지막 적이 쓰러지면 가게에서 두 번 답하고 문을 연다.
// 기존 소품 자리만 쓴다. 전투 판정과 별도로 화면에서만 시간을 재고, 즉시 보기에서는 열린 모습으로 그린다.
DS.marketFronts = function (b, sv) {
  var pack=false;
  b.decor.forEach(function(d){
    var i=-1;
    for(var j=0;j<b.posts.length && b.posts[j][1]>d.y;j++)i=j;
    if(i>=0 && b.units.some(function(u){return u.grp==='g'+i;})){
      d.shopGuard='g'+i;
      d.pack=pack;
    }
  });
};
V.drawStall = function (g,d) {
  if(d.openAt==null && !this.sim.units.some(function(u){return !u.dead && u.grp===d.shopGuard;}))d.openAt=this.time;
  var open=d.openAt!=null, elapsed=open?(this.calmN?2:this.time-d.openAt):0;
  var up=Math.min(1,Math.max(0,(elapsed-.21)*2.7)), ink='#241d35', hot='#ffd886';
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
  g.save();
  g.translate(16*d.x+8,16*d.y+15);
  box(-9,-1,18,2,'#18132e66');
  box(-8,-15,16,15,ink);
  box(-7,-13,14,12,'#935044');
  box(-6,-12,12,11,open?'#ffc866':'#313042');
  if(open){
    box(-5,-10,10,7,'#ffe7a5');
    box(-3,-3,6,2,'#315565');box(-2,-8,4,5,ink);box(-1.5,-7,3,3,'#ffc191');
    box(-1,-6,.5,.75,ink);box(1,-6,.5,.75,ink);
    box(2,-5,1.5,2,'#315565');box(3,-6,1.5,2,'#ffc191');
  }
  var closed=Math.ceil(10*(1-up));
  box(-6,-11,12,closed,'#57435a');
  for(var j=0;j<closed;j+=2)box(-6,-11+j,12,.6,'#9990a0');
  if(!open){box(-2,-8,4,4,'#a63439');box(-1,-7,2,2,'#ff9e71');}
  if(d.pack) {
    box(-6,-8,1,7,'#d99756');box(-8,-7,1,7,'#d99756');box(-8,-5,3,1,'#fdca79');box(-9,-9,5,1,'#fdca79');
  }else{
    box(-8,-11,3,5,ink);box(-7.5,-10,2,3,open?hot:'#bc5048');
  }
  box(-9,-16,18,5,ink);
  for(j=0;j<7;j++){
    box(-8.75+2.5*j,-15.5,2.5,4,j%2?'#ffc370':'#c14f36');
    box(-8.5+2.5*j,-12,2,1.5,j%2?'#ffe3ad':'#ed7840');
  }
  if(open && elapsed<.76)for(j=0;j<2;j++){
    var t=(elapsed-.22*j)*2;
    if(t<0||t>=1)continue;
    g.save();g.globalAlpha*=1-t;g.beginPath();g.arc(0,-6,9+t*6,3.52,5.9);g.strokeStyle=hot;g.lineWidth=1;g.stroke();g.restore();
  }
  g.restore();
};
// 가림 겹을 지금 화면의 빛깔로: 밤이나 노을, 붉은 달에는 땅과 함께 물든 건물을 그대로 떠서 쓴다 (사람이 뒤에 선 건물만 대낮처럼 밝아지던 것)
function occNow(g, oc, s, ox, oy) {
  var x0 = Math.max(0, Math.floor(oc.x * s + ox)), y0 = Math.max(0, Math.floor(oc.y * s + oy)), x1 = Math.min(g.canvas.width, Math.ceil((oc.x + oc.w) * s + ox)), y1 = Math.min(g.canvas.height, Math.ceil((oc.y + oc.h) * s + oy)), w = x1 - x0, h = y1 - y0;
  if (w < 2 || h < 2) return oc;
  var c = oc.now || (oc.now = document.createElement('canvas')); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  var k = c.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'copy'; k.drawImage(g.canvas, x0, y0, w, h, 0, 0, w, h);
  k.globalCompositeOperation = 'destination-in'; k.setTransform(s, 0, 0, s, ox - x0, oy - y0); if (oc.flip) { k.translate(oc.cx * 2, 0); k.scale(-1, 1); } k.drawImage(oc.cv, oc.x, oc.y, oc.w, oc.h);
  return { cv: c, x: (x0 - ox) / s, y: (y0 - oy) / s, w: w / s, h: h / s };
}
V.drawDecor = function (g, d) {
  if(d.shopGuard)return this.drawStall(g,d);
  var x = d.x, flip = d.flip, hop = 0, t = this.time;
  if (d.ax != null && !this.calmN) {
    var P = 6 + ((d.x * 7 + d.y * 13) % 5), ph = t + d.x * 1.7 + d.y, cyc = Math.floor(ph / P), f = cyc > 0 ? (ph - cyc * P) / 0.7 : 1, at = cyc % 2 ? d.ax : d.x, from = cyc % 2 ? d.x : d.ax;
    if (f < 1) { x = from + (at - from) * f; hop = Math.abs(Math.sin(f * Math.PI * 2)) * 1.5; flip = at < from; } else x = at;
    if (d.poi) d.poi.dx = x - d.x;
  }
  if (d.sprite === 'pole' && this.drawPole) return this.drawPole(g, d);      // 2.6.0: 마을 한가운데의 깃대 (stage.js)
  var cv = DS.spriteCanvas(d.sprite, null, { flip: flip, hd: 1 });
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x * 16 + 4.5, d.y * 16 + 12.5, 7, 0.5); g.fillRect(x * 16 + 3, d.y * 16 + 13, 10, 2); g.fillRect(x * 16 + 4.5, d.y * 16 + 15, 7, 0.5);
  if (cv.art) {      // 2.15.0 생기: 새 그림의 마을 사람은 발밑을 축으로 숨 쉰다 (두 장짜리 들썩임 대신 · 움직임 줄이기면 가만히)
    var lw = lwOf(cv), nb = this.calmN || d.still ? 0 : hop ? 0.9 * hop : Math.sin(t * 2.2 + d.x * 1.7 + d.y), nw = lw * (1 - 0.015 * nb), nh = lw * (1 + 0.025 * nb);
    g.drawImage(cv, x * 16 + (lw - nw) / 2, d.y * 16 - 2 - hop + (lw - nh) * 0.96, nw, nh); return;
  }
  g.drawImage(cv, x * 16, d.y * 16 - 2 - hop + (hop ? 0 : (Math.floor(t * 1.4 + d.x * 0.37) & 1) ? -1 : 0), lwOf(cv), lwOf(cv));
};
// 2.6 계절이 바뀌면(들판 · 마을에서, 싸움 밖일 때) 지도를 그 계절 빛깔로 다시 굽고 공기도 바꾼다
V.seasonTick = function () {
  var m = this.map, sim = this.sim; if (!m || !sim || sim.mode === 'scn' || sim.combat || !DS.seasonNow || !DS.seasonLand || !DS.seasonLand(m.theme)) return;
  var se = DS.seasonNow(); if (se == null || se === m.season) return;
  m.season = se;
  try { this.maps = [DS.paintMap(m, 0), null]; } catch (x) { return; }
  if (MAPC && MAPC.rows === m.rows) MAPC = sim.mode === 'zone' ? { rows: m.rows, season: m.season, theme: m.theme, maps: this.maps } : null;      // 2.13.0: 계절이 바뀌었으면 쥔 장도 새 장으로
  var self = this, tok = (this.bakeTok = (this.bakeTok || 0) + 1);
  setTimeout(function () { if (self.map !== m || self.bakeTok !== tok || self.maps[1]) return; try { self.maps[1] = DS.paintMap(m, 1, self.maps[0]); if (self.maps[0]) { self.maps[0]._src = null; self.maps[0]._keep = null; } } catch (x) { self.maps[1] = null; } }, 700);
  this.vig = vignette(this.theme, se);      // 2.15 gfx: 계절의 빛깔도 함께 바뀐다
  var am = this.ambA = ambOf(this.theme, se), ai; this.amb = [];
  for (ai = 0; am && ai < am[1]; ai++) this.amb.push({ x: Math.random(), y: Math.random(), s: Math.random() });
};
// 4.1.0 고급: 그림 느낌을 바꾸면 지금 지도를 다시 굽는다 (계절 바뀜과 같은 길)
V.repaint = function () {
  var m = this.map, sim = this.sim; if (!m) return;
  try { this.maps = [DS.paintMap(m, 0), null]; } catch (x) { return; }
  if (MAPC && MAPC.rows === m.rows) MAPC = sim && sim.mode === 'zone' ? { rows: m.rows, season: m.season, theme: m.theme, maps: this.maps } : null; else MAPC = null;
  var self = this, tok = (this.bakeTok = (this.bakeTok || 0) + 1);
  setTimeout(function () { if (self.map !== m || self.bakeTok !== tok || self.maps[1]) return; try { self.maps[1] = DS.paintMap(m, 1, self.maps[0]); if (self.maps[0]) { self.maps[0]._src = null; self.maps[0]._keep = null; } } catch (x) { self.maps[1] = null; } }, 300);
};
DS.luxViewFlush = function () { TXC = {}; txN = 0; MAPC = null; var vw = DS.G && DS.G.view; if (vw && vw.repaint) vw.repaint(); };
// 4.1.0 고급: 적을 쓰러뜨린 자리에 가는 별 하나와 금빛 고리. 한꺼번에 셋까지, 0.16초에 하나 (우두머리는 늘, 더 크게)
V.luxKill = function (x, y, boss) {
  var P = this.luxs || (this.luxs = []), now = this.time || 0;
  if (!boss && (P.length >= 3 || now - (this.luxAt || -9) < 0.16)) return;
  this.luxAt = now; this.luxN = (this.luxN || 0) + 1;
  P.push({ x: x * 16 + 8, y: y * 16 + 3, t: 0, life: boss ? 0.85 : 0.48, k: boss ? 1 : 0, s: boss ? 1.7 : 1, r: ((this.luxN * 37) % 7 - 3) * 0.05 });
};
V.drawLux = function (g, dt) {
  var P = this.luxs, i, p, cv, a, f, sc, w, al;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  for (i = P.length - 1; i >= 0; i--) {
    p = P[i]; p.t += dt; if (p.t >= p.life) { P.splice(i, 1); continue; }
    try { cv = DS.luxStar(p.k); } catch (x) { cv = null; } if (!cv) continue;
    a = p.t; f = a / p.life; sc = this.calmN ? 0.9 : f < 0.22 ? 0.35 + (f / 0.22) * 0.75 : 1.1 - (f - 0.22) * 0.35;
    w = 30 * p.s * sc; al = f > 0.55 ? Math.max(0, (1 - f) / 0.45) : 1;
    g.globalAlpha = al;
    g.save(); g.translate(p.x, p.y); g.rotate(p.r + (this.calmN ? 0 : f * 0.5)); g.drawImage(cv, -w / 2, -w / 2, w, w); g.restore();
    if (!this.calmN) { g.globalAlpha = al * 0.7; g.strokeStyle = '#d8c69a'; g.lineWidth = 0.6; g.beginPath(); g.arc(p.x, p.y, (5 + f * 13) * p.s, 0, 6.2832); g.stroke(); }
  }
  g.globalAlpha = 1; g.imageSmoothingEnabled = false;
};
var shadowC = null;
function softShadow() {      // r13 toon: 가운데가 짙고 가장자리로 흐려지는 타원 그림자 한 장 (64×24)
  if (shadowC) return shadowC;
  var cv = document.createElement('canvas'); cv.width = 64; cv.height = 24; var g = cv.getContext('2d');
  g.setTransform(1, 0, 0, 24 / 64, 0, 0); var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(20,14,34,.55)'); gr.addColorStop(0.55, 'rgba(20,14,34,.38)'); gr.addColorStop(0.85, 'rgba(20,14,34,.12)'); gr.addColorStop(1, 'rgba(20,14,34,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return (shadowC = cv);
}
function lwOf(cv) { return cv.lw || cv.width / 2; }      // r13 toon: 구운 그림의 논리 폭 (카툰 4배·이전 2배 어느 쪽이든)
// 스프라이트를 위·아래 두 토막으로 그린다: 숨쉬기(윗몸이 1px 내려앉는다), 쓰러질 때는 바닥 쪽으로 납작해진다
var curPose = '';      // r14: 지금 그리는 유닛의 자세 (빛무리 윤곽이 같은 자세를 쓴다)
function blit(g, cv, x, y, w, h, breath, sq, lean) {
  if (sq < 1) { var hh = Math.max(1, Math.round(h * sq)); g.drawImage(cv, x, y + h - hh, w, hh); return; }
  if (!breath && !lean) { g.drawImage(cv, x, y, w, h); return; }
  if (cv.art) { if (breath) g.drawImage(cv, x - 0.15, y + 0.6, w + 0.3, h - 0.6); else g.drawImage(cv, x + (lean || 0) * 0.5, y, w, h); return; }      // r14 새 그림: 숨은 몸 전체를 살짝 눌러(자르는 줄 없이), 기울기는 자세 그림이 맡는다
  var sh = cv.height, cut = Math.round(sh * 0.69), dh = Math.round(h * cut / sh);
  g.drawImage(cv, 0, cut, cv.width, sh - cut, x, y + dh, w, h - dh);
  g.drawImage(cv, 0, 0, cv.width, cut, x + (lean || 0), y + (breath ? 1 : 0), w, dh);      // r7: lean = 윗몸이 앞(공격)·뒤(피격)로 기운다
}
// ── r7 빛: 4×4 베이어 디더로 구운 둥근 광원 (색마다 한 장), 'lighter' 로 얹는다 ──
var BAY4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], glowC = {};
function glowTex(col) {
  var soft = DS.ART !== 'pixel', gk = soft ? '~' + col : col;      // 2.15 gfx: 새 그림에서는 매끈한 둥근 빛 (96px, 가운데에서 가장자리로 고르게 스러진다 — 밝기의 합은 예전 디더와 같다. 넉넉한 크기라 보간 없이 늘여도 곱다). 픽셀 그림은 예전 디더 그대로
  if (glowC[gk]) return glowC[gk];
  var cv = document.createElement('canvas'), g, x, y;
  if (soft) {
    cv.width = cv.height = 96; g = cv.getContext('2d'); var gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (x = 0; x <= 8; x++) gr.addColorStop(x / 8, 'rgba(255,255,255,' + ((1 - x / 8) * (1 - x / 8)).toFixed(3) + ')');
    g.fillStyle = gr; g.fillRect(0, 0, 96, 96); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 96, 96);
    return (glowC[gk] = cv);
  }
  cv.width = cv.height = 24; g = cv.getContext('2d');
  for (y = 0; y < 24; y++) for (x = 0; x < 24; x++) {
    var d = Math.sqrt((x - 11.5) * (x - 11.5) + (y - 11.5) * (y - 11.5)) / 12; if (d >= 1) continue;
    var v = (1 - d) * (1 - d) * 4, lv = Math.floor(v + BAY4[(x & 3) + (y & 3) * 4] / 16); if (lv <= 0) continue;      // 네 단계 띠를 디더로 섞는다
    g.globalAlpha = Math.min(1, lv / 4); g.fillStyle = col; g.fillRect(x, y, 1, 1);
  }
  return (glowC[gk] = cv);
}
V.light = function (x, y, r, col, a, life) { if (this.lights.length < 40) this.lights.push({ x: x, y: y, r: r, c: col, a: a, t: 0, life: life || 0.4 }); };
var RAIN = { styx: 34, swamp: 30, rot: 26, jungle: 22 };      // r7 비: 지역별 빗줄기 수 (3배속에서도 같은 수)
var DARK = { styx: 1, nether: 1, blood: 1, lava: 1, tomb: 1, palace: 1, swamp: 1, rot: 1, plague: 1, moon: 1 };
var LPALE = { desert: 0.75, canyon: 0.85, snow: 0.65, sky: 0.78, coast: 0.9, isle: 0.9 };      // 2.15 gfx: 밝은 땅(모래 · 눈)에서는 더하는 빛을 조금 낮춘다 (하얗게 날아가지 않게)
V.drawLights = function (g, dt) {
  var L = this.lights, i, p, t = this.time, vw = this.W / this.k, vh = this.H / this.k, cx = this.cam.x, cy = this.cam.y, n = 0;
  var soft = DS.ART !== 'pixel', lk = soft ? LPALE[this.theme] || 1 : 1;      // 매끈한 빛도 예전과 같은 수의 작은 덧그림 (보간 없이 — 그리는 값이 같다)
  g.globalCompositeOperation = 'lighter';
  for (i = L.length - 1; i >= 0; i--) {
    p = L[i]; p.t += dt; if (p.t >= p.life) { L.splice(i, 1); continue; }
    var f = p.t / p.life, a = p.a * (f < 0.15 ? f / 0.15 : 1 - (f - 0.15) / 0.85), r = p.r * (0.85 + 0.15 * Math.min(1, f * 4));
    g.globalAlpha = Math.max(0, a) * lk;
    if (soft) g.drawImage(glowTex(p.c), p.x - r, p.y - r, r * 2, r * 2); else g.drawImage(glowTex(p.c), Math.round(p.x - r), Math.round(p.y - r), Math.round(r * 2), Math.round(r * 2));
  }
  // 어두운 지역: 관문·가게 횃불이 깜빡이고, 화면 안 용암 칸이 은은히 빛난다
  if (DARK[this.theme]) for (i = 0; i < this.pois.length && n < 12; i++) {
    p = this.pois[i]; if (!(p.t === 'gate' || p.t === 'dungeon' || p.t === 'shop')) continue;
    var lx = p.x * 16 + 8, ly = p.y * 16 + 2; if (lx < cx - 40 || ly < cy - 40 || lx > cx + vw + 40 || ly > cy + vh + 40) continue;
    var fl = 0.5 + 0.12 * Math.sin(t * 9 + i) + 0.08 * Math.sin(t * 23 + i * 3); n++;
    g.globalAlpha = fl * 0.55; g.drawImage(glowTex('#ff9a3c'), lx - 22, ly - 22, 44, 44);
    g.globalAlpha = fl * 0.5; g.drawImage(glowTex('#ffe08a'), lx - 9, ly - 9, 18, 18);
  }
  if (DARK[this.theme]) for (var lid in this.vu) {      // 어두운 지역: 지휘관 둘레에 등불 같은 따뜻한 빛
    var lv = this.vu[lid], lu = lv.u; if (lu.side !== 'ally' || lu.role !== 'cmd' || lv.dying >= 0) continue;
    var ux = lv.x * 16 + 8, uy = lv.y * 16 + 8; if (ux < cx - 40 || uy < cy - 40 || ux > cx + vw + 40 || uy > cy + vh + 40) continue;
    g.globalAlpha = 0.2 + 0.03 * Math.sin(t * 3 + lv.bob); g.drawImage(glowTex('#ffd89a'), Math.round(ux - 22), Math.round(uy - 22), 44, 44);
  }
  if (this.wet && this.lavaN) {
    var x0 = Math.max(0, Math.floor(cx / 16)), y0 = Math.max(0, Math.floor(cy / 16)), x1 = Math.min(this.mw - 1, Math.ceil((cx + vw) / 16)), y1 = Math.min(this.mh - 1, Math.ceil((cy + vh) / 16)), x, y, m = 0;
    for (y = y0; y <= y1 && m < 6; y++) for (x = x0; x <= x1 && m < 6; x++) if (this.wet[y * this.mw + x] === 2 && ((x * 7 + y * 13) % 4 === 0)) {
      m++; g.globalAlpha = 0.14 + 0.06 * Math.sin(t * 2 + x + y * 2); g.drawImage(glowTex('#ff6a2a'), x * 16 - 8, y * 16 - 8, 32, 32);
    }
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
};
// ── 2.15 gfx 물 · 용암의 겉: 4배로 구운 작은 그림 몇 장 (빛줄 · 용암 결 · 거품 · 터짐) ──
var surfC = {};
function surfTex(k) {
  var cv = surfC[k], g, gr, i; if (cv) return cv;
  cv = document.createElement('canvas'); g = cv.getContext('2d');
  if (k === 'glint') {      // 물비늘: 가운데가 밝고 양끝이 가늘게 스러지는 빛줄 (24×3 칸 픽셀)
    cv.width = 96; cv.height = 12; g = cv.getContext('2d');
    gr = g.createLinearGradient(0, 0, 96, 0); gr.addColorStop(0, 'rgba(226,244,255,0)'); gr.addColorStop(0.5, 'rgba(226,244,255,.85)'); gr.addColorStop(1, 'rgba(226,244,255,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(48, 6, 48, 3.4, 0, 0, 6.2832); g.fill();
    gr = g.createLinearGradient(20, 0, 76, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(48, 5.4, 28, 1.5, 0, 0, 6.2832); g.fill();
  } else if (k === 'vein') {      // 용암 결: 굽이치는 밝은 줄 (28×6)
    cv.width = 112; cv.height = 24; g = cv.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round';
    gr = g.createLinearGradient(0, 0, 112, 0); gr.addColorStop(0, 'rgba(255,140,40,0)'); gr.addColorStop(0.3, 'rgba(255,140,40,.6)'); gr.addColorStop(0.7, 'rgba(255,140,40,.6)'); gr.addColorStop(1, 'rgba(255,140,40,0)');
    g.strokeStyle = gr; g.lineWidth = 7; g.beginPath(); for (i = 0; i <= 14; i++) g.lineTo(8 + i * 96 / 14, 12 + Math.sin(i * 0.9) * 5); g.stroke();
    gr = g.createLinearGradient(0, 0, 112, 0); gr.addColorStop(0.1, 'rgba(255,226,130,0)'); gr.addColorStop(0.5, 'rgba(255,226,130,.9)'); gr.addColorStop(0.9, 'rgba(255,226,130,0)');
    g.strokeStyle = gr; g.lineWidth = 2.4; g.beginPath(); for (i = 0; i <= 14; i++) g.lineTo(8 + i * 96 / 14, 12 + Math.sin(i * 0.9) * 5); g.stroke();
  } else if (k === 'bub') {      // 용암 거품: 둥근 방울 + 밝은 점
    cv.width = cv.height = 24; g = cv.getContext('2d');
    g.fillStyle = '#c8501e'; g.beginPath(); g.arc(12, 12, 11, 0, 6.2832); g.fill(); g.fillStyle = '#ff9a3c'; g.beginPath(); g.arc(12, 11.4, 9.4, 0, 6.2832); g.fill();
    g.fillStyle = '#ffd75e'; g.beginPath(); g.arc(8.6, 8, 3, 0, 6.2832); g.fill();
  } else {      // 터지는 거품: 옆으로 퍼지는 고리
    cv.width = 32; cv.height = 20; g = cv.getContext('2d'); g.strokeStyle = 'rgba(255,215,94,.95)'; g.lineWidth = 2.6; g.beginPath(); g.ellipse(16, 10, 13, 7, 0, 0, 6.2832); g.stroke();
  }
  return (surfC[k] = cv);
}
function surfHash(a, b) { var h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) | 0; h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); return (h ^ (h >>> 15)) >>> 0; }
// 가로로 이어진 물 · 용암 칸을 한 줄기로 묶고, 줄기마다 빛줄 몇 개가 천천히 흘러간다 (물가에서 2px 안쪽 — 물가 그림을 건드리지 않는다). 품은 화면 안의 물 넓이를 따른다
function surfDraw(V, g, x0, y0, x1, y1) {
  var t = V.time, wet = V.wet, mw = V.mw, calm = V.calmN, lr = V.surfL || (V.surfL = []), ln = 0, n = 0, sm0 = g.imageSmoothingEnabled, sq0 = g.imageSmoothingQuality;
  var x, y, w, xa, xb, a0, a1, hy, off, j, j1, h, len, X, e, al, i, G = surfTex('glint'), P = 30, ga = DARK[V.theme] ? 0.42 : 0.6;      // 어두운 땅의 물은 빛줄을 낮춘다 (검은 물 위에서 너무 튀지 않게)
  if (x0 > 0) x0--; if (x1 < mw - 1) x1++;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low';
  for (y = y0; y <= y1; y++) {
    x = x0;
    while (x <= x1) {
      w = wet[y * mw + x]; if (!w) { x++; continue; }
      xa = x; do { x++; } while (x <= x1 && wet[y * mw + x] === w); xb = x;
      if (w === 2) { lr[ln++] = y; lr[ln++] = xa; lr[ln++] = xb; continue; }
      if (n >= 96) continue;
      a0 = xa * 16 + 2; a1 = xb * 16 - 2; hy = surfHash(y, 7); off = (calm ? 0 : t * (3.5 + (hy & 3))) + (hy >> 4 & 63); j1 = Math.floor((a1 - off) / P);
      for (j = Math.floor((a0 - off) / P); j <= j1; j++) {
        h = surfHash(j, y); if (h & 1) continue;
        len = 12 + (h >> 1 & 7) * 2; X = j * P + off + (h >> 4 & 15); e = Math.min(X - len / 2 - a0, a1 - X - len / 2); if (e <= 0) continue;
        al = (0.5 + 0.5 * Math.sin(t * (0.9 + (h >> 8 & 7) * 0.12) + (h >> 11 & 63))) * Math.min(1, e / 8) * ga; if (al < 0.05) continue;
        g.globalAlpha = al; g.drawImage(G, X - len / 2, y * 16 + 3 + (h >> 17 & 7), len, 1.4 + len / 22); n++;
      }
    }
  }
  if (ln) {      // 용암: 굽이치는 밝은 결이 숨 쉬듯 밝아졌다 어두워지며 기어간다 (더하는 빛) + 둥근 거품
    var Vn = surfTex('vein'), Bb = surfTex('bub'), Pp = surfTex('pop'), ph, bx, by, r;
    g.globalCompositeOperation = 'lighter'; P = 44;
    for (i = 0; i < ln && n < 150; i += 3) {
      y = lr[i]; a0 = lr[i + 1] * 16 + 2; a1 = lr[i + 2] * 16 - 2; hy = surfHash(y, 13); off = (calm ? 0 : t * (1.2 + (hy & 3) * 0.5)) + (hy >> 4 & 63); j1 = Math.floor((a1 - off) / P);
      for (j = Math.floor((a0 - off) / P); j <= j1; j++) {
        h = surfHash(j, y + 977); if ((h & 3) === 0) continue;
        len = 20 + (h >> 2 & 7) * 2; X = j * P + off + (h >> 5 & 15); e = Math.min(X - len / 2 - a0, a1 - X - len / 2); if (e <= 0) continue;
        al = (0.34 + 0.26 * Math.sin(t * (1.2 + (h >> 9 & 7) * 0.15) + (h >> 12 & 63))) * Math.min(1, e / 8); if (al < 0.05) continue;
        g.globalAlpha = al; g.drawImage(Vn, X - len / 2, y * 16 + 2 + (h >> 18 & 7), len, len * 0.22); n++;
      }
    }
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < ln; i += 3) for (y = lr[i], x = lr[i + 1]; x < lr[i + 2]; x++) {
      h = ((x * 73856093) ^ (y * 19349663)) >>> 0; if (h & 1) continue;
      ph = (t * 0.6 + (h & 255) / 255) % 1; bx = x * 16 + 3 + (h >> 4 & 7); by = y * 16 + 4 + (h >> 7 & 7);
      if (ph < 0.75) { r = 0.7 + ph * 1.9; g.globalAlpha = 1; g.drawImage(Bb, bx - r, by - r, r * 2, r * 2); }
      else { r = 2.4 + (ph - 0.75) * 9; g.globalAlpha = 1 - (ph - 0.75) * 4; g.drawImage(Pp, bx - r, by - r * 0.62, r * 2, r * 1.24); }
    }
  }
  g.globalAlpha = 1; g.imageSmoothingEnabled = sm0; if (sq0) g.imageSmoothingQuality = sq0;
}
// ── r7 물·용암 움직임: 지도는 다시 굽지 않고, 화면 안 물/용암 칸에만 흘러가는 물비늘·부풀다 터지는 거품을 얹는다 ──
V.drawWater = function (g) {
  if (!this.wet || !this.wetN) return;
  var t = this.time, vw = this.W / this.k, vh = this.H / this.k, cx = this.cam.x, cy = this.cam.y;
  var x0 = Math.max(0, Math.floor(cx / 16)), y0 = Math.max(0, Math.floor(cy / 16)), x1 = Math.min(this.mw - 1, Math.ceil((cx + vw) / 16)), y1 = Math.min(this.mh - 1, Math.ceil((cy + vh) / 16)), x, y, w, h, q, ph;
  if (DS.ART !== 'pixel') { surfDraw(this, g, x0, y0, x1, y1); return; }      // 2.15 gfx: 새 그림은 줄기마다 흘러가는 빛줄 · 용암 결 (픽셀 그림은 아래의 예전 물비늘 그대로)
  for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) {
    w = this.wet[y * this.mw + x]; if (!w) continue;
    h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    if (w === 1) {      // 물: 반 픽셀 물비늘 두 줄이 천천히 흘러가며 깜빡인다
      g.fillStyle = 'rgba(225,245,255,.6)';
      for (q = 0; q < 2; q++) { ph = (t * (3 + q) + (h >> (q * 4) & 15)) % 16; var a = Math.sin(t * 2.2 + (h & 31) + q * 2); if (a < 0.1) continue; g.globalAlpha = a; g.fillRect(x * 16 + ph - 1, y * 16 + 3 + ((h >> 8) & 7) + q * 5, ph > 12 ? 16 - ph : 3.5, 0.5); }
      g.globalAlpha = 1;
    } else {      // 용암: 거품이 부풀다 터진다 (칸 둘 중 하나에만)
      if (h & 1) continue;
      ph = (t * 0.6 + (h & 255) / 255) % 1; var bx = x * 16 + 3 + (h >> 4 & 7), by = y * 16 + 4 + (h >> 7 & 7);
      if (ph < 0.75) { var r = 0.5 + Math.round(ph * 2) * 0.5; g.fillStyle = '#ff9a3c'; g.fillRect(bx - r + 0.5, by - r, r * 2 - 1, r * 2); g.fillRect(bx - r, by - r + 0.5, r * 2, r * 2 - 1); g.fillStyle = '#ffd75e'; g.fillRect(bx - r + 0.5, by - r + 0.5, 0.5, 0.5); }      // 둥근 거품: 귀를 깎은 네모 + 밝은 점
      else { var r2 = 2 + (ph - 0.75) * 8; g.fillStyle = 'rgba(255,215,94,' + (1 - (ph - 0.75) * 4).toFixed(2) + ')'; g.fillRect(bx - r2, by, 0.5, 0.5); g.fillRect(bx + r2, by, 0.5, 0.5); g.fillRect(bx, by - r2 * 0.6, 0.5, 0.5); g.fillRect(bx - r2 * 0.7, by - r2 * 0.5, 0.5, 0.5); g.fillRect(bx + r2 * 0.7, by - r2 * 0.5, 0.5, 0.5); }
    }
  }
};
DS.gfxWorld = { vignette: vignette, glowTex: glowTex, blobTex: blobTex, surfTex: surfTex, VIG: VIG, CLOUD: CLOUD };      // 시험용 (tools/t_gfx2.js)
// r8 gfx: 보스 곁인가 — 좌우 한 칸, 위로 반 칸 ~ 아래로 down 칸 (아래쪽에 선 유닛의 깃발·이름표가 보스 몸 위로 올라온다)
function byBoss(view, v, down) {
  var b = view.bossL, i, dx, dy; if (!b) return false;
  for (i = 0; i < b.length; i++) { var bu = b[i].u, hx = fox(bu), hy = foy(bu); dx = v.x - b[i].x; dy = v.y - b[i].y; if (dx > -1.6 - hx && dx < 1.6 + hx && dy > -0.6 - hy && dy < down + hy) return true; }
  return false;
}
// r8 gfx: 보스 표식 — 체력 막대 위의 뿔 달린 붉은 왕관 (난전에서 「저게 보스」가 글자 없이 읽히게). 붉은 땅에서는 금빛
function bossMark(g, x, y, t, hot) {
  var K = '#1b1626', c1 = hot ? '#ffd75e' : '#ff4d6d', c2 = hot ? '#fff6d0' : '#ffd0d6', up = Math.sin(t * 4) > 0 ? 0 : 1;
  y += up;
  g.fillStyle = K; g.fillRect(x - 1, y + 1, 11, 6); g.fillRect(x - 1, y - 1, 3, 3); g.fillRect(x + 3, y - 2, 3, 4); g.fillRect(x + 7, y - 1, 3, 3);
  g.fillStyle = c1; g.fillRect(x, y + 2, 9, 4); g.fillRect(x, y, 1, 2); g.fillRect(x + 4, y - 1, 1, 3); g.fillRect(x + 8, y, 1, 2);
  g.fillStyle = c2; g.fillRect(x, y + 2, 9, 1); g.fillRect(x + 4, y + 3, 1, 2);
  g.fillStyle = K; g.fillRect(x + 2, y + 4, 1, 1); g.fillRect(x + 6, y + 4, 1, 1);
}
var MARK_Y = 1;
// 용병 등급 표식: 등급이 오를수록 모양이 커지고 달라진다 (점 → 막대 → 마름모 → 큰 마름모 → 빛나는 별)
function gradeMark(g, x, y, gr, col, t) {
  var K = '#1b1626';
  g.fillStyle = K;
  if (gr <= 1) { g.fillRect(x, y + 1, 4, 4); g.fillStyle = col; g.fillRect(x + 1, y + 2, 2, 2); return; }
  if (gr === 2) { g.fillRect(x, y, 4, 5); g.fillStyle = col; g.fillRect(x + 1, y + 1, 2, 3); return; }
  if (gr === 3) { g.fillRect(x, y, 5, 5); g.fillStyle = col; g.fillRect(x + 2, y + 1, 1, 3); g.fillRect(x + 1, y + 2, 3, 1); return; }
  g.fillRect(x, y - 1, 5, 7); g.fillRect(x - 1, y, 7, 5);
  g.fillStyle = col; g.fillRect(x + 2, y, 1, 5); g.fillRect(x, y + 2, 5, 1); g.fillRect(x + 1, y + 1, 3, 3);
  g.fillStyle = '#ffffff'; g.fillRect(x + 2, y + 2, 1, 1);
  if (gr >= 5 && Math.sin(t * 6) > 0) { g.fillRect(x + 2, y - 1, 1, 1); g.fillRect(x + 2, y + 5, 1, 1); g.fillRect(x - 1, y + 2, 1, 1); g.fillRect(x + 5, y + 2, 1, 1); }
}
// 큰 용병(인구 2) 휘장: 몸집에 맞는 방패꼴. 등급이 오를수록 무늬가 늘고(띠 → 갈매기 → 별 → 왕관 별), 전설은 반짝인다
function bigMark(g, x, y, gr, col, t) {
  var K = '#1b1626';
  g.fillStyle = K; g.fillRect(x, y, 7, 6); g.fillRect(x + 1, y + 6, 5, 1); g.fillRect(x + 2, y + 7, 3, 1); g.fillRect(x + 3, y + 8, 1, 1);
  g.fillStyle = col; g.fillRect(x + 1, y + 1, 5, 5); g.fillRect(x + 2, y + 6, 3, 1); g.fillRect(x + 3, y + 7, 1, 1);
  g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 1, y + 1, 5, 1);
  g.fillStyle = gr >= 4 ? '#ffffff' : K;
  if (gr === 2) g.fillRect(x + 2, y + 3, 3, 1);
  else if (gr === 3) { g.fillRect(x + 2, y + 3, 1, 1); g.fillRect(x + 3, y + 4, 1, 1); g.fillRect(x + 4, y + 3, 1, 1); }
  else if (gr >= 4) { g.fillRect(x + 3, y + 2, 1, 3); g.fillRect(x + 2, y + 3, 3, 1); }
  if (gr >= 5) {
    g.fillStyle = K; g.fillRect(x + 1, y - 3, 5, 3); g.fillStyle = '#f6cf57'; g.fillRect(x + 2, y - 1, 3, 1); g.fillRect(x + 2, y - 2, 1, 1); g.fillRect(x + 4, y - 2, 1, 1);
    if (Math.sin(t * 5) > 0.2) { g.fillStyle = '#ffffff'; g.fillRect(x - 1, y + 2, 1, 1); g.fillRect(x + 7, y + 4, 1, 1); g.fillRect(x + 3, y - 4, 1, 1); }
  }
}
// 필드 정예 무리 (기획 2.8: u.elite 우두머리 · u.eliteCrew 졸개): 우두머리는 해골 왕관, 졸개는 작은 주황 갈매기
function eliteMark(g, x, y, lead, t) {
  var K = '#1b1626';
  if (lead) {
    g.fillStyle = K; g.fillRect(x - 1, y - 3, 9, 10);
    g.fillStyle = '#f6cf57'; g.fillRect(x, y - 2, 7, 2); g.fillRect(x, y - 3, 1, 1); g.fillRect(x + 3, y - 3, 1, 1); g.fillRect(x + 6, y - 3, 1, 1);      // 왕관
    g.fillStyle = '#efe6d0'; g.fillRect(x + 1, y, 5, 4); g.fillRect(x + 2, y + 4, 3, 2);      // 해골
    g.fillStyle = K; g.fillRect(x + 2, y + 1, 1, 2); g.fillRect(x + 4, y + 1, 1, 2); g.fillRect(x + 3, y + 5, 1, 1);
    if (Math.sin(t * 6) > 0.4) { g.fillStyle = '#ffffff'; g.fillRect(x + 7, y - 4, 1, 1); }
  } else {
    g.fillStyle = K; g.fillRect(x, y, 5, 4); g.fillStyle = '#ff9a3c'; g.fillRect(x + 1, y + 1, 1, 1); g.fillRect(x + 2, y + 2, 1, 1); g.fillRect(x + 3, y + 1, 1, 1);
  }
}
// ════════ r11 gfx: 강화 빛 단계 표 (+3 ~ +10) — 화면 어디서나 이 한 표를 쓴다 ════════
// 2차: 칼날 색이 아니라 「몸 둘레」로 이웃 단계가 갈린다. 실제 배율(유닛 한 칸 ≈ 20 css px)에서 보이도록 크게 — 한 단계 오를 때마다 새 표시가 하나씩 붙는다.
//  +3 은빛 점 고리·옅은 윤곽(고정) → +4 실선 고리·짙은 윤곽·도는 빛 둘 → +5 몸 뒤 빛무리·발밑 웅덩이·퍼지는 물결(맥박 시작) → +6 오르는 불티
//  → +7 겹고리·두꺼운 윤곽·날끝 불꽃 → +8 양옆 빛살 2줄·도는 빛 → +9 번개·도는 마디·빛살 4줄 → +10 흰 빛무리·무지개 고리·빛살 6줄·반짝임
//  그리고 단계마다 빛무리 크기(aura)·밝기, 맥박(pulse Hz), 불티 수·빠르기, 고리 지름이 고르게 커진다.
// 색은 유니크(보라 #b181e6)·전설(금 #f0b64a)과 겹치지 않게: 은 → 하늘 → 청 → 에메랄드 → 연두 → 홍 → 도화 → 여명(무지개)
DS.ENH_FX = {
  //  ring: 1 점 고리 · 2 실선 · 3 겹고리 · 4 겹고리+도는 마디 / rr 고리 반지름 / floor 발밑 웅덩이 / halo 몸 윤곽 두께(0·1·2)·haloA / aura 몸 뒤 빛무리 반지름·auraA
  //  pulse 맥박 Hz(0 = 고정) / sparks 불티 수·spd 오르는 빠르기 / motes 도는 빛 / pillar 몸 양옆 빛살 줄 수
  3: { c: '#f2f8ff', name: '은빛 고리', glow: 0.8, ring: 1, rr: 8.5, floor: 0, halo: 1, haloA: 0.5, aura: 0, auraA: 0, pulse: 0, motes: 0, sparks: 0, spd: 0, pillar: 0 },
  4: { c: '#7fdcff', name: '하늘 윤곽', glow: 0.7, ring: 2, rr: 9, floor: 0, halo: 1, haloA: 1, aura: 0, auraA: 0, pulse: 0, motes: 2, sparks: 0, spd: 0, pillar: 0 },
  5: { c: '#4a72ff', name: '푸른 맥박', glow: 0.75, ring: 2, rr: 10, floor: 0.45, halo: 1, haloA: 0.9, aura: 9, auraA: 0.46, pulse: 0.8, motes: 2, sparks: 0, spd: 0, pillar: 0 },
  6: { c: '#2fe887', name: '에메랄드 불티', glow: 0.8, ring: 2, rr: 10, floor: 0.5, halo: 1, haloA: 0.95, aura: 10.5, auraA: 0.5, pulse: 1.2, motes: 3, sparks: 6, spd: 0.55, pillar: 0 },
  7: { c: '#cfff3a', name: '연두 불꽃', glow: 0.85, ring: 3, rr: 11, floor: 0.5, halo: 2, haloA: 0.85, aura: 12, auraA: 0.54, pulse: 1.6, motes: 3, sparks: 10, spd: 0.8, pillar: 0, flame: 1 },
  8: { c: '#ff4a5e', name: '홍염 빛살', glow: 0.9, ring: 3, rr: 11.5, floor: 0.55, halo: 2, haloA: 0.95, aura: 13.5, auraA: 0.56, pulse: 2.1, motes: 4, sparks: 14, spd: 1.05, pillar: 2, flame: 1 },
  9: { c: '#ff6ad2', name: '도화 번개', glow: 0.95, ring: 4, rr: 12, floor: 0.6, halo: 2, haloA: 1, aura: 15, auraA: 0.6, pulse: 2.8, motes: 6, sparks: 19, spd: 1.35, pillar: 4, flame: 1, bolt: 1 },
  10: { c: '#fff6e4', name: '여명 백광', glow: 1, ring: 4, rr: 13, floor: 0.65, halo: 2, haloA: 1, aura: 17, auraA: 0.72, pulse: 3.6, motes: 8, sparks: 26, spd: 1.6, pillar: 6, flame: 1, bolt: 1, prism: 1 },
  // +20 너머 (부서지지 않는 장비만 닿는다): 몸 둘레는 +20 보다 조금만 세고, 달라지는 것은 무기다. over = 잔상의 세기 (enhGhost · enhOver)
  11: { c: '#ff8a1e', c2: '#ffe68a', name: '작열', over: 1, glow: 1, ring: 4, rr: 13, floor: 0.7, halo: 2, haloA: 1, aura: 18, auraA: 0.74, pulse: 3.2, motes: 8, sparks: 22, spd: 1.7, pillar: 6, flame: 1, bolt: 1 },
  12: { c: '#b25cff', c2: '#6ff0ff', name: '자전', over: 2, glow: 1, ring: 4, rr: 13.5, floor: 0.72, halo: 2, haloA: 1, aura: 19, auraA: 0.76, pulse: 3.6, motes: 9, sparks: 24, spd: 1.8, pillar: 8, flame: 1, bolt: 1 },
  13: { c: '#fff2c4', c2: '#ffffff', name: '천상', over: 3, glow: 1, ring: 4, rr: 14, floor: 0.78, halo: 2, haloA: 1, aura: 20, auraA: 0.8, pulse: 4, motes: 10, sparks: 28, spd: 1.9, pillar: 8, flame: 1, bolt: 1, prism: 1 }
};
DS.enhStep = function (n) { n = +n || 0; return n >= 30 ? 13 : n >= 25 ? 12 : n >= 21 ? 11 : n >= 20 ? 10 : n >= 3 ? Math.min(9, 3 + Math.floor((n - 3) * 6 / 16)) : 0; };      // 0 = 빛 없음(+0~+2) · 2.1.0: 끝이 +20 이라 +3~+19 를 빛 3~9 단계에 고르게 펴고 +20 이 여명 백광
DS.enhColor = function (n) { var f = DS.ENH_FX[DS.enhStep(n)]; return f ? f.c : (n > 0 ? '#dff0ff' : '#efe6d0'); };
DS.enhClass = function (n) { n = +n || 0; return 'en en' + (DS.enhTier ? DS.enhTier(n) : 0) + (n >= 3 ? ' ex' + DS.enhStep(n) : ''); };      // 이름·띠용 클래스 (style.css r11 블록의 .ex3~.ex13)
// 무지개는 12색 hex 표 (hsl 문자열은 굽기의 rgb() 가 못 읽어 윤곽이 검게 나왔다 — 2차에서 고침)
var PRISM = (function () { var o = [], i; for (i = 0; i < 12; i++) { var h = i / 12, f = function (n) { var k = (n + h * 12) % 12, v = 0.78 - 0.22 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(v * 255).toString(16)).slice(-2); }; o.push('#' + f(0) + f(8) + f(4)); } return o; })();
function prism(t, k) { return PRISM[Math.floor((((t * 0.35 + (k || 0)) % 1) + 1) % 1 * 12) % 12]; }
function tintMask(m, col) {
  var c = m._tc || (m._tc = {}); if (c[col]) return c[col];
  var cv = document.createElement('canvas'); cv.width = m.width; cv.height = m.height; var g = cv.getContext('2d');
  g.drawImage(m, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height);
  return (c[col] = cv);
}
function maskBox(m) {
  if (m._bb) return m._bb;
  var d = m.getContext('2d').getImageData(0, 0, m.width, m.height).data, x, y, b = { x0: 1e4, y0: 1e4, x1: -1, y1: -1, tx: 0, ty: 1e4 };
  for (y = 0; y < m.height; y++) for (x = 0; x < m.width; x++) if (d[(y * m.width + x) * 4 + 3] > 96) { if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) { b.y0 = y; b.tx = x; b.ty = y; } if (y > b.y1) b.y1 = y; }
  var f = m.lw ? m.lw * 2 / m.width : 1;      // r13 toon: 4배 마스크도 2배 격자 좌표로 (부르는 쪽은 /2 로 논리 좌표)
  if (f !== 1) for (var k in b) b[k] = b[k] * f;
  return (m._bb = b);
}
function pz(F, t, v) { return F.pulse ? 0.5 + 0.5 * Math.sin(t * F.pulse * 6.2832 + v.bob) : 1; }
// 고리·빛 웅덩이·빛무리는 색·크기마다 한 장 구워 drawImage 한 번 (2배 격자) — 프레임마다 점을 수십 개 찍지 않는다
var ringC = {};
function ringTex(col, rx, ry, cnt, sz, a0, a1, thick, floor) {
  var key = col + rx + '|' + ry + '|' + cnt + '|' + sz + '|' + a0 + '|' + a1 + '|' + thick + '|' + (floor || 0); if (ringC[key]) return ringC[key];
  var W = Math.ceil(rx + 3) * 4, H = Math.ceil(ry + 3) * 4, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d'), i, cx = W / 4, cy = H / 4;
  g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = col;
  if (floor) for (var yy = -ry; yy <= ry; yy += 0.5) { var hw = rx * 0.85 * Math.sqrt(Math.max(0, 1 - yy * yy / (ry * ry))); g.globalAlpha = floor * (1 - Math.abs(yy) / (ry + 0.5)); g.fillRect(Math.round((cx - hw) * 2) / 2, cy + yy, Math.round(hw * 4) / 2, 0.5); }
  else for (var k = 0; k <= thick; k++) for (i = 0; i < cnt; i++) { var ang = i / cnt * 6.2832; var al = a0 + (a1 - a0) * (Math.sin(ang) * 0.5 + 0.5); if (k === thick) { g.fillStyle = '#13111f'; g.globalAlpha = al * 0.45; } else { g.fillStyle = col; g.globalAlpha = al; } g.fillRect(Math.round((cx + Math.cos(ang) * rx) * 2) / 2 - sz / 2, Math.round((cy + Math.sin(ang) * ry) * 2) / 2 + k * 0.5, sz, 0.5); }      // 마지막 줄은 어두운 그늘 (밝은 흙길에서도 고리가 보이게)
  cv._cx = cx; cv._cy = cy; return (ringC[key] = cv);
}
// 몸 뒤 빛무리: 픽셀 띠 4겹(부드러운 원이 아니라 계단) — 반지름이 단계마다 1.5 씩 커진다
function auraTex(col, r) {
  var key = 'A' + col + r; if (ringC[key]) return ringC[key];
  var R = Math.ceil(r), W = R * 4 + 4, cv = document.createElement('canvas'); cv.width = cv.height = W; var g = cv.getContext('2d'), x, y, c = W / 2;
  if (DS.TOON !== false) {      // r13 toon: 계단 띠 대신 부드러운 빛무리 (가운데 밝고 가장자리로 스러진다)
    var gr = g.createRadialGradient(c, c, 0, c, c, r * 2);
    gr.addColorStop(0, col); gr.addColorStop(0.3, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.globalAlpha = 0.85; g.fillRect(0, 0, W, W);
    cv._cx = c / 2; cv._cy = c / 2; return (ringC[key] = cv);
  }
  g.fillStyle = col;
  for (y = 0; y < W; y++) for (x = 0; x < W; x++) {
    var dx = (x + 0.5 - c) / 2, dy = (y + 0.5 - c) / 2 * 0.9, d = Math.sqrt(dx * dx + dy * dy) / r; if (d >= 1) continue;
    var lv = d < 0.35 ? 1 : d < 0.6 ? 0.7 : d < 0.82 ? 0.42 : ((x + y) & 1) ? 0.22 : 0;      // 바깥 띠는 바둑 디더
    if (!lv) continue; g.globalAlpha = lv; g.fillRect(x, y, 1, 1);
  }
  cv._cx = c / 2; cv._cy = c / 2; return (ringC[key] = cv);
}
function ringAt(g, tex, cx, cy, sc) { var w = tex.width / 2 * (sc || 1), h = tex.height / 2 * (sc || 1); g.drawImage(tex, cx - tex._cx * (sc || 1), cy - tex._cy * (sc || 1), w, h); }
// 뒤 층: 빛기둥·빛무리·발밑 웅덩이·고리·물결·몸 윤곽 빛 (몸보다 먼저)
function enhBack(g, v, u, F, n, X, Y, sprN, flip, step, t) {
  var a = v.alpha, p = pz(F, t, v), col = F.prism ? prism(t) : F.c, cx = X + 8, cy = Y + 15, rx = F.rr, ry = Math.round(F.rr * 0.34 * 2) / 2;
  if (F.pillar) {      // 빛살 (+8~): 발밑에서 몸 양옆으로 솟는 빛줄기 — 줄 수·높이가 단계마다 는다 (머리 위는 이름표가 가리므로 옆으로)
    var nr = F.pillar, ri2;
    for (ri2 = 0; ri2 < nr; ri2++) {
      var side = ri2 % 2 ? 1 : -1, ox = side * (5 + (ri2 >> 1) * 2), ph2 = ((t * (0.7 + F.pulse * 0.2) + ri2 * 0.37 + v.bob) % 1 + 1) % 1, rh = (7 + nr * 1.5) * (0.4 + 0.6 * Math.sin(ph2 * Math.PI));
      g.globalAlpha = a * 0.5 * Math.sin(ph2 * Math.PI); g.fillStyle = F.prism ? prism(t, ri2 / nr) : col; g.fillRect(cx + ox - 0.5, cy - rh, 1, rh);
      g.globalAlpha = a * 0.9 * Math.sin(ph2 * Math.PI); g.fillStyle = '#ffffff'; g.fillRect(cx + ox - 0.5, cy - rh, 1, 1);
    }
  }
  if (F.aura) {      // 몸 뒤 빛무리 (+5~): 크기·밝기 증가, 맥박으로 숨 쉰다
    var ar = F.aura * (0.9 + 0.1 * p); g.globalAlpha = a * F.auraA * (0.6 + 0.4 * p);
    ringAt(g, auraTex(F.c, F.aura), cx, Y + 9, ar / F.aura);
  }
  if (F.floor) { g.globalAlpha = a * (0.55 + 0.45 * p); ringAt(g, ringTex(col, rx, ry, 0, 0, 0, 0, 0, F.floor), cx, cy); }
  if (F.ring === 1) { g.globalAlpha = a; ringAt(g, ringTex(col, rx, ry, 12, 2, 1, 1, 2), cx, cy); }      // 끊긴 고리 (고정, 굵은 마디) — +2 와 갈리는 첫 표시
  else if (F.ring >= 2) {
    g.globalAlpha = a * (0.8 + 0.2 * p); ringAt(g, ringTex(col, rx, ry, 56, 1, 0.8, 1, 2), cx, cy);      // 실선 고리
    if (F.ring >= 3) { g.globalAlpha = a * (0.65 + 0.35 * p); ringAt(g, ringTex(col, rx + 3, ry + 1, 60, 1, 0.55, 0.9, 2), cx, cy); }      // 겹고리
    if (F.ring >= 4) { g.globalAlpha = a; g.fillStyle = '#ffffff'; for (var ri = 0; ri < 6; ri++) { var ra = ri / 6 * 6.2832 + t * 2.4; g.fillRect(Math.round((cx + Math.cos(ra) * (rx + 3)) * 2) / 2 - 1, Math.round((cy + Math.sin(ra) * (ry + 1)) * 2) / 2 - 0.5, 2, 1.5); } }      // 도는 마디
  }
  if (F.pulse) { var rp = ((t * F.pulse * 0.6 + v.bob) % 1 + 1) % 1; g.globalAlpha = a * (1 - rp); ringAt(g, ringTex(col, rx, ry, 48, 1, 0.9, 1, 2), cx, cy, 1 + rp * 0.7); }      // 발밑에서 퍼지는 물결 — 맥박과 같은 박자
  if (F.halo) {      // 몸 윤곽 빛: 두께·세기·맥박이 단계마다 다르다
    var ac = DS.spriteCanvas(sprN, null, { flip: flip, tint: F.prism ? prism(t, 0.5) : col, hd: 1, step: step, pose: curPose }), o = F.halo > 1 ? 1 : 0.5;
    g.globalAlpha = a * F.haloA * (F.pulse ? 0.45 + 0.55 * p : 1);
    g.drawImage(ac, X - o, Y, 16, 16); g.drawImage(ac, X + o, Y, 16, 16); g.drawImage(ac, X, Y - o, 16, 16); g.drawImage(ac, X, Y + o, 16, 16);
    if (F.halo > 1) { g.globalAlpha *= 0.55; g.drawImage(ac, X - 1.5, Y, 16, 16); g.drawImage(ac, X + 1.5, Y, 16, 16); g.drawImage(ac, X, Y - 1.5, 16, 16); }
  }
  g.globalAlpha = a;
}
// 앞 층: 무기 빛·도는 빛·불티·불꽃·번개 (몸 다음)
function enhFront(g, v, u, F, n, X, Y, m, flip, t) {
  var a = v.alpha, p = pz(F, t, v), col = F.prism ? prism(t) : F.c, i, tx, ty, bb = null;
  if (m) {
    bb = maskBox(m); tx = X + bb.tx / 2; ty = Y + bb.ty / 2;
    var tm = tintMask(m, col);
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = a * F.glow * (F.pulse ? 0.45 + 0.55 * p : 1) * (F.over ? 0.6 : 1); g.drawImage(tm, X, Y, 16, 16);      // +21 부터는 잔상이 곁에 있어 무기 본디 모양을 덜 태운다
    g.globalAlpha *= 0.5; g.drawImage(tm, X - 0.5, Y, 16, 16); g.drawImage(tm, X + 0.5, Y, 16, 16); g.drawImage(tm, X, Y - 0.5, 16, 16);
    g.globalCompositeOperation = 'source-over';
  } else { tx = X + (flip ? 3 : 13); ty = Y + 2; g.globalAlpha = a * F.glow * p; g.fillStyle = col; g.fillRect(tx - 0.5, ty, 1, 7); }
  var wx0 = bb ? X + bb.x0 / 2 : tx - 1, wx1 = bb ? X + bb.x1 / 2 : tx + 1, wy0 = bb ? Y + bb.y0 / 2 : ty, wy1 = bb ? Y + bb.y1 / 2 : ty + 8;
  for (i = 0; i < F.motes; i++) {      // 몸 둘레를 도는 빛
    var ang = t * (1.4 + n * 0.18) + i * 6.2832 / F.motes + v.bob, er = 7 + n * 0.3;
    g.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 8 + i * 2)); g.fillStyle = i % 3 === 2 ? '#ffffff' : (F.prism ? prism(t, i / F.motes) : col);
    g.fillRect(Math.round((X + 8 + Math.cos(ang) * er) * 2) / 2 - 0.5, Math.round((Y + 8 + Math.sin(ang) * er * 0.55) * 2) / 2 - 0.5, 1.5, 1.5);
  }
  for (i = 0; i < F.sparks; i++) {      // 몸 둘레에서 오르는 불티 — 수와 빠르기가 단계마다 는다
    var ph = ((t * F.spd + i * 0.618 + v.bob) % 1 + 1) % 1, fx = ((i * 0.37) % 1), useW = i % 3 === 0 && bb;
    var sx = useW ? wx0 + (wx1 - wx0) * fx : X - 1 + fx * 18, sy = (useW ? wy0 + (wy1 - wy0) * 0.4 : Y + 14) - ph * (10 + n * 1.2) + Math.sin(t * 3 + i) * 0.3;
    sx += Math.sin(t * 2 + i * 1.7) * 0.8;
    g.globalAlpha = a * (1 - ph); g.fillStyle = ph < 0.2 ? '#ffffff' : (F.prism ? prism(t, fx) : col);
    g.fillRect(Math.round(sx * 2) / 2, Math.round(sy * 2) / 2, n >= 9 ? 1.5 : 1, n >= 8 ? 2 : 1.5);
  }
  var tp = ((t * (0.5 + n * 0.08) + v.bob * 0.3) % 1 + 1) % 1;      // 날끝 반짝임 (모든 단계, 단계가 오를수록 자주·크게) — +3 의 정지한 고리에 생기를 더한다
  if (tp < 0.3) { var s3 = (tp < 0.15 ? 1 : 0.5) * (1 + (n >= 7 ? 0.5 : 0)); g.globalAlpha = a * (1 - tp / 0.3); g.fillStyle = '#ffffff'; g.fillRect(tx - s3, ty - 0.5, s3 * 2 + 0.5, 0.5); g.fillRect(tx - 0.25, ty - 0.5 - s3, 0.5, s3 * 2 + 0.5); }
  if (F.flame) {      // 날끝 불꽃
    for (i = 0; i < 3 + (n >= 9 ? 2 : 0); i++) { var fl = (Math.sin(t * 17 + i * 2.1) + 1) * 0.5; g.globalAlpha = a * (0.6 + 0.4 * fl); g.fillStyle = i === 0 ? '#ffffff' : col; g.fillRect(Math.round((tx - 0.5 + (i % 3 - 1) * 0.5) * 2) / 2, Math.round((ty - 0.5 - i * 0.5 - fl) * 2) / 2, 0.5, 0.5 + fl * 0.5); }
  }
  if (F.bolt && ((t * 1.6 + v.bob) % 1) < 0.16) {      // 번개: 무기 끝에서 바깥으로 지그재그
    g.globalAlpha = a; g.fillStyle = '#ffffff'; var bx = tx, by = ty, d = flip ? -1 : 1;
    for (i = 0; i < 7; i++) { bx += d * 0.5 * (i % 2 ? 1 : 2); by += (i % 2 ? -0.5 : 1); g.fillRect(Math.round(bx * 2) / 2, Math.round(by * 2) / 2, 0.5, 0.5); }
  }
  if (F.prism) {      // +10: 네 갈래 반짝임 셋
    for (i = 0; i < 3; i++) { var sp = ((t * 0.8 + i / 3) % 1); if (sp > 0.6) continue; var s2 = sp < 0.3 ? 1.5 : 1, cx = X + 8 + Math.cos(i * 2.1) * 8, cy = Y + 6 + Math.sin(i * 2.1) * 5;
      g.globalAlpha = a * (1 - sp / 0.6); g.fillStyle = '#ffffff'; g.fillRect(cx - s2, cy, s2 * 2 + 0.5, 0.5); g.fillRect(cx, cy - s2, 0.5, s2 * 2 + 0.5); }
  }
  g.globalAlpha = a;
}
// ── +21 부터의 잔상 ──
// 무기 그림(마스크) 한 장을 색만 바꿔 여러 번 겹친다. 새 그림을 굽지 않으므로 어떤 무기를 들어도 제 모양대로 남는다.
//   enhGhost: 몸 뒤. 걸은 자리에 무기가 남았다가 스러진다.
//   enhOver : 몸 앞. 가만히 있을 때는 무기가 혼자 한 번씩 크게 휘둘리고(환영), 때리면 그 방향으로 부채꼴 잔상과 초승달이 지나간다.
// 움직임 줄이기 · 가벼운 화면에서는 걸은 자리와 환영을 쉬고 때린 순간만 짧게 남긴다.
var GHOST_GAP = 0.045, GHOST_LIFE = 0.42;
function ghostCol(F, i, t) { return F.prism ? prism(t, i * 0.13) : i % 2 ? F.c2 : F.c; }
// 무기가 칠해진 네모만 그린다 (128칸 그림 전체를 여러 번 겹치면 느리다)
function part(g, m, col, X, Y) { var b = maskBox(m), k = m.width / 32, im = tintMask(m, col), x = Math.max(0, b.x0 - 1), y = Math.max(0, b.y0 - 1), w = Math.min(32, b.x1 + 2) - x, h = Math.min(32, b.y1 + 2) - y; if (w > 0 && h > 0) g.drawImage(im, x * k, y * k, w * k, h * k, X + x / 2, Y + y / 2, w / 2, h / 2); }
function spun(g, m, col, X, Y, px, py, a, k) { g.save(); g.translate(px, py); g.rotate(a); if (k !== 1) g.scale(k, k); part(g, m, col, X - px, Y - py); g.restore(); }
// 쥔 자리: 무기 그림의 아래쪽, 몸에 가까운 끝
function gripOf(m, X, Y) { var b = maskBox(m); return { x: X + (Math.abs(b.x0 / 2 - 8) < Math.abs(b.x1 / 2 - 8) ? b.x0 : b.x1) / 2, y: Y + (b.y0 + (b.y1 - b.y0) * 0.8) / 2, r: Math.max(6, (b.y1 - b.y0) / 2) }; }
// 등 뒤에 날개처럼 펼쳐진 무기의 잔상: +21 두 자루, +25 네 자루, +30 여섯 자루. 천천히 숨 쉬고, 때리면 활짝 벌어진다
// 권갑은 손에 붙어 있어 따로 떼어 낸 무기 그림이 없다. 장비 그림에서 본을 떠 손 앞에 둔다
var iconM = {};
function handMask(spn, flip) {
  var w = /[#,]w=([A-Za-z0-9_.]+)/.exec(spn), k = w && w[1] + (flip ? '<' : ''); if (!w) return null; if (iconM[k] !== undefined) return iconM[k];
  var im = DS.iconCanvas && DS.iconCanvas('gear', w[1]); if (!im) return (iconM[k] = null);
  var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128; c.lw = 16; c.hand = 1; if (flip) { g.translate(128, 0); g.scale(-1, 1); } g.drawImage(im, 72, 50, 44, 44); return (iconM[k] = c);
}
// 주먹처럼 작은 무기는 크게 키워 몸 바깥에 띄운다
function enhWings(g, v, F, X, Y, m, t, still) {
  var gp = gripOf(m, X, Y), mb = maskBox(m), wl = Math.max(1, (mb.y1 - mb.y0) / 2), big = Math.max(1.12, Math.min(m.hand ? 1.12 : 2.1, 8 / wl)), out = Math.max(0, Math.min(5, (6.2 - wl) * 2)), i, side, k, b = still ? 0 : Math.sin(t * 1.9 + v.bob), sw = v.esw, open = sw && t >= sw.t && t - sw.t < 0.46 ? Math.sin((t - sw.t) / 0.46 * Math.PI) : 0;
  g.save(); g.imageSmoothingQuality = 'low';
  for (i = F.over - 1; i >= 0; i--) for (side = -1; side <= 1; side += 2) {
    k = 0.62 + i * 0.5 + b * 0.05 * (i + 1) + open * 0.18;
    for (var e = 1; e >= 0; e--) {
      g.save(); g.translate(X + 8, Y + 11); g.rotate(side * (k + e * 0.1)); g.translate(0, -4.5 - out - open * 2 - (i % 2 ? 0 : b * 0.4)); if (side < 0) g.scale(-1, 1); g.scale(big, big);
      g.globalAlpha = v.alpha * (e ? 0.3 : 0.74 - i * 0.1) * (still ? 0.8 : 0.9 + 0.1 * b); part(g, m, e ? F.prism ? prism(t, 0.3 + i * 0.2) : F.c2 : ghostCol(F, i * 2, t), X - gp.x, Y - gp.y);
      if (!e) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.3; part(g, m, '#ffffff', X - gp.x, Y - gp.y); }
      g.restore();
    }
  }
  g.restore();
}
function enhGhost(g, v, F, X, Y, m, t) {
  var L = v.wgh || (v.wgh = []), last = L[L.length - 1], i, e, k;
  if (last && (t < last.t || Math.abs(X - last.x) + Math.abs(Y - last.y) > 48)) { L.length = 0; last = null; }      // 시각이 되감겼거나(새 지도) 순간이동
  if (!last || (t - last.t >= GHOST_GAP && (X !== last.x || Y !== last.y))) { L.push({ x: X, y: Y, t: t, m: m }); if (L.length > 11) L.shift(); }
  while (L.length && t - L[0].t > GHOST_LIFE) L.shift();
  if (L.length < 2) return;
  g.save(); g.imageSmoothingQuality = 'low';
  for (i = 0; i < L.length; i++) {
    e = L[i]; if (e.x === X && e.y === Y) continue; k = 1 - (t - e.t) / GHOST_LIFE; if (k <= 0) continue;
    g.globalAlpha = v.alpha * Math.pow(k, 0.8) * (0.62 + 0.1 * F.over); part(g, e.m, ghostCol(F, i, t), e.x, e.y);
  }
  g.restore();
}
function crescent(g, x, y, r, a, span, w, col, al) {      // 양 끝이 가는 초승달 한 획: 바깥 호와, 중심을 뒤로 물린 안쪽 호
  if (al <= 0 || span <= 0.05) return; var i, n = 12, th, rr;
  g.globalAlpha = al; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, a - span, a + span);
  for (i = n; i >= 0; i--) { th = a - span + 2 * span * i / n; rr = r - w * Math.pow(Math.sin(i / n * Math.PI), 0.8); g.lineTo(x + Math.cos(th) * rr, y + Math.sin(th) * rr); }
  g.fill();
}
// 부채꼴로 남는 무기: 뒤의 것부터 흐리고 짙게, 맨 앞은 희게
function fan(g, m, F, X, Y, gp, n, k0, gap, from, to, sgn, sc, al, t) {
  for (var i = n; i >= 0; i--) { var k = k0 - i * gap; if (k < 0) continue; g.globalAlpha = al * (i ? 0.85 * (1 - i / (n + 1)) + 0.08 : 0.95); spun(g, m, i ? ghostCol(F, i, t) : '#fffdf2', X, Y, gp.x, gp.y, sgn * (from + (to - from) * k), sc); }
}
function enhOver(g, v, F, X, Y, m, flip, t, still) {
  var s = flip ? -1 : 1, i, q, a, gp = m && gripOf(m, X, Y), sw = v.esw, age = sw ? t - sw.t : 9, on = age >= 0 && age < 0.46;
  if (sw && !on) v.esw = null;
  if (!on && still) return;
  g.save(); g.imageSmoothingQuality = 'low';
  if (on) {
    var hit = 1 - Math.pow(1 - Math.min(1, age / 0.17), 3), fade = age < 0.17 ? 1 : 1 - (age - 0.17) / 0.29, cx = X + 8, cy = Y + 8, n = still ? 1 : 1 + F.over;
    for (i = n; i >= 0; i--) {      // 뒤따르는 초승달: 늦게 나온 것일수록 안쪽에서 흐리다
      var lag = Math.max(0, Math.min(1, hit * 1.25 - i * 0.2)), r = 15.5 + F.over * 0.8 - i * 2.6, sp = 0.95 * lag;
      crescent(g, cx, cy, r, sw.a, sp, 2.5 - i * 0.3, ghostCol(F, i, t), v.alpha * fade * (0.85 - i * 0.17));
      if (!i) crescent(g, cx, cy, r, sw.a, sp * 0.9, 1, '#ffffff', v.alpha * fade * 0.9);
    }
    if (m && !still) fan(g, m, F, X, Y, gp, 4 + F.over, hit, 0.12, sw.s > 0 ? -0.7 : 1.7, sw.s > 0 ? 1.7 : -0.7, s, 1.4, v.alpha * fade, t);
    if (sw.x != null) {      // 맞은 자리: 엇갈린 베인 자국이 잠깐 남는다
      var hx = sw.x * 16 + 8, hy = sw.y * 16 + 8, cr = F.over > 1 ? 2 : 1, ln = (6 + F.over * 1.5) * hit;
      for (i = 0; i < cr; i++) { a = sw.a + (i ? -0.7 : 0.7) * sw.s + Math.PI / 2; g.save(); g.translate(hx, hy); g.rotate(a); g.globalAlpha = v.alpha * fade * 0.85; g.fillStyle = ghostCol(F, i, t); g.beginPath(); g.moveTo(-ln, 0); g.lineTo(0, -1.1); g.lineTo(ln, 0); g.lineTo(0, 1.1); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-ln * 0.8, 0); g.lineTo(0, -0.4); g.lineTo(ln * 0.8, 0); g.lineTo(0, 0.4); g.fill(); g.restore(); }
    }
  } else if (m) {      // 환영 한 번 (세질수록 자주). 사이사이에는 무기 둘레로 두 겹이 일렁인다
    var per = 2.6 - F.over * 0.4, ph = (((t + v.bob) % per) + per) % per, dur = 0.7;
    if (ph < dur) { q = ph / dur; fan(g, m, F, X, Y, gp, 3 + F.over, q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2, 0.11, -0.5, 1.75, s, 1.35, v.alpha * Math.pow(Math.sin(q * Math.PI), 0.7), t); }
    else for (i = 2; i >= 1; i--) { g.globalAlpha = v.alpha * (0.5 - i * 0.14); spun(g, m, ghostCol(F, i, t), X, Y, gp.x, gp.y, s * (i === 1 ? 1 : -1) * (0.16 + 0.1 * Math.sin(t * 3.1 + i)) * (1 + F.over * 0.25), 1.1 + F.over * 0.04); }
  }
  g.restore(); g.globalAlpha = v.alpha;
}
// 전설 무기: 금빛이 아니라 그 장비 고유의 보석빛이 날을 따라 천천히 흐른다 (강화 빛과 따로)
function legendGlint(g, v, m, X, Y, t) {
  var bb = maskBox(m), ph = ((t * 0.5 + v.bob) % 1.6); if (ph > 1) return;
  var y = Y + (bb.y0 + (bb.y1 - bb.y0) * ph) / 2;
  g.save(); g.beginPath(); g.rect(X, y - 0.5, 16, 1); g.clip(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = v.alpha * 0.7 * Math.sin(ph * Math.PI); g.drawImage(tintMask(m, '#fff6d0'), X, Y, 16, 16); g.restore();
}

// ════════ r11 gfx: 가문 문장 — DS.crest(집 이름 또는 수) 하나로 정해진다. 문패(성)가 바뀌면 문장도 바뀐다 ════════
var CR_T = ['#f6cf57', '#e9e2d0'], CR_C = ['#c0303a', '#3572b8', '#3f8f4c', '#2b2440', '#7446ad', '#d0682a'];      // 금속 둘(금·은) · 색 여섯 — 금속 위에 색, 색 위에 금속
var CHARGE = {
  star: ['..x..', '.xxx.', 'xxxxx', '.xxx.', '.x.x.'], tower: ['x.x.x', 'xxxxx', '.xxx.', '.x.x.', '.xxx.'], moon: ['.xxx.', 'xx...', 'x....', 'xx...', '.xxx.'],
  key: ['.xx..', 'x..x.', '.xx..', '..x..', '..xx.'], sword: ['..x..', '..x..', '..x..', 'xxxxx', '..x..'], tree: ['.xxx.', 'xxxxx', '.xxx.', '..x..', '.xxx.'],
  wave: ['.....', 'x.x.x', '.x.x.', 'x.x.x', '.x.x.'], flame: ['..x..', '.xx..', '.xxx.', 'xxxxx', '.xxx.'], crown: ['x.x.x', 'xxxxx', 'xxxxx', '.....', '.....'],
  bird: ['x...x', 'xx.xx', '.xxx.', '..x..', '.x.x.'], sun: ['x.x.x', '.xxx.', 'xxxxx', '.xxx.', 'x.x.x'], bell: ['..x..', '.xxx.', '.xxx.', 'xxxxx', '..x..'],
  leaf: ['...xx', '..xxx', '.xxx.', 'xxx..', 'x....'], axe: ['.xx..', 'xxxx.', '.xxx.', '..x..', '..x..'], fish: ['.....', 'x.xx.', 'xxxxx', 'x.xx.', '.....'], horse: ['..xx.', '.xxx.', 'xxx..', '.xx..', '.x.x.']
};
var CH_K = Object.keys(CHARGE);
function strHash(s) { s = String(s == null ? '' : s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
DS.crest = function (key) {
  var h = strHash(key), m = CR_T[h & 1], c = CR_C[(h >>> 1) % 6], c2 = CR_C[((h >>> 1) % 6 + 1 + ((h >>> 4) % 5)) % 6], inv = (h >>> 7) & 1;
  return { key: String(key), field: inv ? m : c, charge: inv ? c : m, field2: c2, div: ['plain', 'pale', 'chief', 'bend', 'plain', 'border'][(h >>> 8) % 6], ch: CH_K[(h >>> 11) % CH_K.length], shape: (h >>> 15) % 3 };
};
var crestC = {};
DS.crestCanvas = function (key, px) {      // 방패 문장 그림 (14×14 격자를 1px 외곽선으로, px 배). 아이콘·가계도·마을 깃발이 쓴다
  px = px || 2; var ck = key + '|' + px; if (crestC[ck]) return crestC[ck];
  var C = DS.crest(key), cv = document.createElement('canvas'); cv.width = cv.height = 14 * px; var g = cv.getContext('2d'), x, y, K = '#1b1626';
  function inside(x, y) { if (x < 1 || x > 12 || y < 1 || y > 12) return false; if (C.shape === 0) return y < 8 || Math.abs(x - 6.5) < (13 - y) * 0.9; if (C.shape === 1) return (x - 6.5) * (x - 6.5) + (y - 6.5) * (y - 6.5) < 34; return y < 11 || (y === 11 && x !== 6 && x !== 7) || (y === 12 && (x < 4 || x > 9)); }
  for (y = 0; y < 14; y++) for (x = 0; x < 14; x++) {
    var on = inside(x, y), edge = !on && (inside(x - 1, y) || inside(x + 1, y) || inside(x, y - 1) || inside(x, y + 1));
    if (!on && !edge) continue;
    var col = edge ? K : C.field;
    if (on) { if (C.div === 'pale' && x >= 7) col = C.field2; else if (C.div === 'chief' && y <= 4) col = C.field2; else if (C.div === 'bend' && x - y > 1) col = C.field2; else if (C.div === 'border' && !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1))) col = C.charge; }
    g.fillStyle = col; g.fillRect(x * px, y * px, px, px);
  }
  var P = CHARGE[C.ch], ox = 4, oy = C.div === 'chief' ? 5 : 4;
  for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) if (P[y][x] === 'x') { g.fillStyle = C.charge; g.fillRect((ox + x) * px, (oy + y) * px, px, px); }
  g.fillStyle = 'rgba(255,255,255,.28)'; for (x = 2; x < 12; x++) if (inside(x, 1)) g.fillRect(x * px, px, px, Math.max(1, px >> 1));
  return (crestC[ck] = cv);
};
DS.crestHtml = function (key, size) { try { return '<img class="gfx-crest px" alt="" src="' + DS.crestCanvas(key, 2).toDataURL() + '" style="width:' + (size || 28) + 'px;height:' + (size || 28) + 'px;image-rendering:pixelated">'; } catch (e) { return ''; } };
// 유닛의 가문 키: 4.0 칸 u.house(문패) → 지휘관 가계도의 성(sn) → 가문 이름(lin.sur) → 병과 기본
DS.unitHouse = function (u) {
  if (u.house) return u.house;
  var S = DS.G && DS.G.save, ch = S && S.chars && u.ch != null ? S.chars[u.ch] : null;
  if (!ch) return null;
  var L = S.lin, p = ch.pid && L && L.P ? L.P[ch.pid] : null;
  return (ch.id === S.hero && L && L.sur) || (p && p.sn) || (DS.LIN_HOUSE && DS.LIN_HOUSE[ch.cls]) || null;
};
// 등 뒤 깃발 한 장(2배 격자)을 굽는다: 병과 색 바탕 + 가문 문장(작게) + 제비꼬리. 바람 두 장(wv)
var flagC = {};
// 1.0.4: 등 깃발의 문장도 메뉴·카드와 같은 가문마크(DS.houseCrest)로 — 병과(cls)로 정한다. 그림은 처음 한 번 비동기로 굽고, 다 구워지면 깃발을 다시 굽는다
var flagMk = {};
function flagMark(cls, lord) {
  var k = cls + (lord ? 'L' : ''); if (flagMk[k] !== undefined) return flagMk[k];
  flagMk[k] = null; if (!DS.houseCrest || typeof Image === 'undefined') return null;
  try { var im = new Image(); im.onload = function () { flagMk[k] = im; for (var q in flagC) if (q.indexOf('|' + k + '|') >= 0) delete flagC[q]; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(DS.houseCrest(cls, 32, { lord: lord }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); } catch (e) {}
  return null;
}
function flagCanvas(col, house, mst, wv, cls, lord) {
  var key = col + '|' + house + '|' + (mst ? 1 : 0) + wv + '|' + (cls ? cls + (lord ? 'L' : '') : '') + '|'; if (flagC[key]) return flagC[key];
  var MK = cls ? flagMark(cls, lord) : null;
  var fw = (mst ? 8 : 6) * 2, fh = (mst ? 6 : 4) * 2, cv = document.createElement('canvas'); cv.width = fw + 2; cv.height = fh + 4; var g = cv.getContext('2d'), x, y, K = '#1b1626';
  var C = house ? DS.crest(house) : null, ow = fw >> 1;
  for (y = 0; y < fh; y++) for (x = 0; x < fw; x++) {
    var yy = y - (x < ow ? 0 : wv), notch = x < 2 && Math.abs(y - fh / 2 + 0.5) < (2 - x) * 1.2;      // 깃대에서 먼 쪽(왼쪽)이 제비꼬리
    if (yy < 0 || notch) continue;
    g.fillStyle = col; g.fillRect(x + 1, yy + 1, 1, 1);
  }
  // 외곽선 1px (그린 칸 둘레)
  var d = g.getImageData(0, 0, cv.width, cv.height), D = d.data, W = cv.width, H = cv.height, out = [];
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var i = (y * W + x) * 4; if (D[i + 3]) continue; if ((x > 0 && D[i - 1]) || (x < W - 1 && D[i + 7]) || (y > 0 && D[i - W * 4 + 3]) || (y < H - 1 && D[i + W * 4 + 3])) out.push(x, y); }
  g.fillStyle = K; for (x = 0; x < out.length; x += 2) g.fillRect(out[x], out[x + 1], 1, 1);
  g.fillStyle = 'rgba(0,0,0,.22)'; for (x = 0; x < fw; x++) g.fillRect(x + 1, fh - (x < ow ? 0 : -wv), 1, 1);
  g.fillStyle = 'rgba(255,255,255,.3)'; for (x = 2; x < fw; x++) g.fillRect(x + 1, 1 + (x < ow ? 0 : wv), 1, 1);
  if (MK) {      // 1.0.4: 가문마크 그림을 깃발 가운데에
    var msz = mst ? 9 : 7, mx = (fw >> 1) + 1 - (msz >> 1), my = (fh >> 1) + 1 - (msz >> 1) + (wv && mx >= ow ? 1 : 0);
    g.imageSmoothingEnabled = true; g.drawImage(MK, mx, my - 1, msz, msz + 1);
  } else if (C && !cls) {      // 문장: 가운데에 방패 바탕(문장 바탕색) + 무늬(5×5 → 깃발이 작으면 3×3 줄임)
    var P = CHARGE[C.ch], cx = (fw >> 1) + 1 - (mst ? 3 : 2), cy = (mst ? 3 : 2) + (wv && cx >= ow ? 1 : 0), sz = mst ? 7 : 5;
    g.fillStyle = K; g.fillRect(cx - 1, cy - 1, sz + 2, sz + 2); g.fillStyle = C.field; g.fillRect(cx, cy, sz, sz);
    g.fillStyle = C.charge;
    if (mst) { for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) if (P[y][x] === 'x') g.fillRect(cx + 1 + x, cy + 1 + y, 1, 1); }
    else for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) if (P[y][x] === 'x' && (x + y) % 1 === 0) g.fillRect(cx + x, cy + y, 1, 1);
  }
  if (mst) { g.fillStyle = '#f6cf57'; for (x = 2; x < fw; x++) g.fillRect(x + 1, 1 + (x < ow ? 0 : wv), 1, 1); }
  return (flagC[key] = cv);
}
// 상태 표식(체력 막대 왼쪽 위 작은 그림): 비탄(빗방울 셋) · 노년(지팡이)
function moodMark(g, x, y, k, t) {
  var K = '#1b1626';
  if (k === 'grief') { var dy = (Math.floor(t * 3) % 3) * 0.5; g.fillStyle = K; g.fillRect(x - 0.5, y - 0.5, 5, 3); g.fillStyle = '#8a94b8'; g.fillRect(x, y, 4, 2); g.fillStyle = '#9fd0ff'; g.fillRect(x + 0.5, y + 2.5 + dy, 0.5, 1); g.fillRect(x + 2, y + 3 + dy, 0.5, 1); g.fillRect(x + 3.5, y + 2.5 + dy, 0.5, 1); }
  else if (k === 'elder') { g.fillStyle = K; g.fillRect(x + 0.5, y - 0.5, 3, 1.5); g.fillRect(x + 1.5, y, 1.5, 5.5); g.fillStyle = '#d8c39a'; g.fillRect(x + 1, y, 2, 0.5); g.fillRect(x + 2, y, 0.5, 5); }
}
function moodOf(u) {
  if (u.mood) return u.mood;      // 4.0 칸이 있으면 그대로 ('grief' | 'elder')
  var S = DS.G && DS.G.save, e = S && S.chars && u.ch != null ? S.chars[u.ch] : null;
  if (!e && S && u.mid != null && S.mercs) for (var i = 0; i < S.mercs.length; i++) if (S.mercs[i].id === u.mid) { e = S.mercs[i]; break; }
  if (!e) return null;
  if (e.gr && e.gr.k === 'grief') return 'grief';
  if (e.eld) return 'elder';
  return null;
}
// r16 fx: 오름 연출 중의 몸 — 가로로 눌렀다 뒤집어 한 바퀴 빙글(sc), 금빛 윤곽과 흰빛으로 감싼다(glow)
function cerBody(g, cv, x, y, w, cp, spn, pal, flip, step, pose, alpha) {
  var cx = x + w / 2, sc = Math.max(0.08, Math.abs(cp.sc));
  g.save(); g.translate(cx, 0); g.scale(sc, 1); g.translate(-cx, 0);
  if (cp.glow > 0.05) { var oc = DS.spriteCanvas(spn, pal, { flip: flip, tint: '#ffd75e', hd: 1, step: step, pose: pose }); g.globalAlpha = alpha * Math.min(1, cp.glow * 1.3) * 0.85; g.drawImage(oc, x - 1, y, w, w); g.drawImage(oc, x + 1, y, w, w); g.drawImage(oc, x, y - 1, w, w); g.drawImage(oc, x, y + 1, w, w); }
  g.globalAlpha = alpha; g.drawImage(cv, x, y, w, w);
  if (cp.glow > 0.01) { var wc = DS.spriteCanvas(spn, pal, { flip: flip, tint: '#fff8e0', hd: 1, step: step, pose: pose }); g.globalAlpha = alpha * Math.min(1, cp.glow); g.drawImage(wc, x, y, w, w); }
  g.restore(); g.globalAlpha = alpha;
}
function tzOf(w, id) { var o = w.vu[id], z = o && o.bz || 1; return z > 1 ? z : 1 + (z - 1) * 0.6; }      // 이름표는 그 사람의 키를 따라간다 (작은 사람은 조금만 내린다)
V.drawUnit = function (g, v) {
  if (v.ds && this.drawDeath) { this.drawDeath(g, v); return; }      // r16 fx: 죽음 장면
  if (v.gone) return;
  if (v.u.shade) {      // 추모등은 부대의 깃대와 같은 금빛으로, 바람에 불꽃과 술이 살짝 흔들린다.
    var still = this.lite || (DS.calmOn && DS.calmOn()), phase = still ? 0 : this.time * 3 + v.bob;
    var flame = Math.sin(phase), swing = still ? 0 : Math.round(Math.sin(phase * .7));
    g.save();
    g.translate(Math.round(v.x*16+8), Math.round(v.y*16+6+flame));
    g.globalAlpha = v.alpha * (.65 + .12*flame);
    g.drawImage(glowTex('#ffb649'), -16, -16, 32, 32);
    g.globalAlpha = v.alpha;
    g.fillStyle='#44263a'; g.fillRect(-2,-9,4,3); g.fillRect(-5,-7,10,13); g.fillRect(-6,-5,12,9);
    g.fillStyle='#ffc85c'; g.fillRect(-1,-8,2,1); g.fillRect(-4,-6,8,1); g.fillRect(-4,4,8,1);
    g.fillStyle='#de563c'; g.fillRect(-5,-4,10,7); g.fillRect(-1,6,2,2); g.fillRect(swing-1,8,2,2);
    g.fillStyle='#ffaf42'; g.fillRect(-4,-4,8,7);
    g.fillStyle='#fff5b6'; g.fillRect(-3,-4,6,7);
    g.fillStyle='#ed7827'; g.fillRect(-2,-1,4,3); g.fillRect(-1,-2,2,1); g.fillRect(swing,-3,1,1);
    g.fillStyle='#fffeeb'; g.fillRect(0,0,1,2); g.fillRect(-4,-6,3,1);
    g.restore();
    return;
  }
  if (v.u.std === 'h' && !(v.ds)) { var ha = v.alpha, hx = v.x * 16 + 8, hy = v.y * 16 + 7; g.globalAlpha = ha * (0.45 + 0.15 * Math.sin(this.time * 3 + v.bob)); g.drawImage(glowTex('#9a4dff'), hx - 14, hy - 14, 28, 28); g.globalAlpha = ha; }      // 2.9.1 이름 잃은 영웅: 발밑에 어스름빛
  if (v.u.gp && v.u.side === 'enemy' && !(v.dying >= 0)) {      // 2.14.0 금빛 무리: 몸 둘레의 금빛과 반짝이 둘 (무리 하나뿐이라 싸다)
    var gpa = v.alpha, gpx = v.x * 16 + 8, gpy = v.y * 16 + 8, gpt = this.time * 3 + v.bob;
    g.globalAlpha = gpa * (0.62 + 0.2 * Math.sin(gpt * 1.4)); g.drawImage(glowTex('#ffd84a'), gpx - 15, gpy - 15, 30, 30);
    g.globalAlpha = gpa * (0.5 + 0.5 * Math.sin(gpt * 2)); g.fillStyle = '#fffbe0'; g.fillRect(Math.round(gpx + Math.cos(gpt) * 8), Math.round(gpy - 3 + Math.sin(gpt) * 6), 1, 1);
    g.globalAlpha = gpa * (0.5 + 0.5 * Math.cos(gpt * 2)); g.fillRect(Math.round(gpx - Math.cos(gpt) * 8), Math.round(gpy - 3 - Math.sin(gpt) * 6), 1, 1);
    g.globalAlpha = gpa;
  }
  if (fpBig(v.u) && this.drawBig) { this.drawBig(g, v); return; }      // 2.3.0 큰 몸 (art5 · 아래 V.drawBig)
  var u = v.u, t = this.time, px = v.x * 16, py = v.y * 16;
  if (px - this.cam.x < -40 || py - this.cam.y < -40 || px - this.cam.x > this.W / this.k + 40 || py - this.cam.y > this.H / this.k + 40) return;
  var sp = DS.unitSprite(u), big = !!u.big, fly = u.tags && u.tags.indexOf('fly') >= 0;
  var cmd = u.side === 'ally' && u.role === 'cmd', merc = u.side === 'ally' && u.role !== 'cmd' && u.role !== 'shade', boss = u.role === 'boss' && !u.fake;      // 2.5.0: 그림자는 가주 크기로
  // r11 gfx: 아군은 옷차림(장비·나이)을 입힌 이름 — 1초에 한 번만 다시 읽는다. bearer = 깃발을 든 사람(4.0 u.flag, 없으면 지휘관)
  var spn = sp[0]; if ((u.side === 'ally' || u.arSide) && !sp[1] && DS.unitSpriteName) { if (!v.dn || t - v.dnT > 1) { try { v.dn = DS.unitSpriteName(u.arSide ? Object.assign(Object.create(u), { side: 'ally' }) : u); } catch (e0) { v.dn = sp[0]; } v.dnT = t; } spn = v.dn; }
  var BZ = v.bz = DS.wiBodyOf ? DS.wiBodyOf(spn) : 1;      // 6.6.0 덩치 (bodysize.js)
  var wear = v.attire && DS.ultMotion.worn(this, v);
  if (wear && wear.size) BZ = v.bz = BZ * wear.size(wear.a, v, this);
  var bearer = u.flag != null ? !!u.flag : cmd;
  var lx = 0, ly = 0, K = '#1b1626';
  if (v.lunge) { var q = Math.sin(v.lunge.t * Math.PI) * 4; lx = v.lunge.dx * q; ly = v.lunge.dy * q; }
  if (v.hit && v.hit.t > 0) { var hq = Math.sin(Math.min(1, v.hit.t) * Math.PI) * v.hit.k; lx += v.hit.dx * hq; ly += v.hit.dy * hq; }      // 맞고 밀린다
  if (v.skp) { lx += v.skp.ox; ly += v.skp.oy; }      // 2.7 기술 연출의 몸짓 (skfx.js c.pose)
  var bob = fly ? Math.round(Math.sin(t * 4 + v.bob) * 1.5) - 3 : (v.t < 1 && !v.skid ? -Math.abs(Math.sin(v.t * Math.PI)) * 1.5 : 0);
  var dq = v.dying >= 0 && !v.flee ? 1 - v.dying / v.dieDur : -1;      // 쓰러지는 중: 0 → 1
  if (this.cheer != null && u.side === 'ally' && !u.dead && dq < 0 && !fly && v.t >= 1) { var ct = t - this.cheer - (v.bob % 1) * 0.3; if (ct > 0 && ct < 0.9) bob -= Math.abs(Math.sin(ct * Math.PI / 0.45)) * (ct < 0.45 ? 4 : 2.5); }      // 4.2.0 이긴 뒤의 환호 (finish.js): 살아남은 아군이 두 번 폴짝
  if (dq >= 0 && boss) lx += Math.random() * 2 - 1;
  g.globalAlpha = v.alpha * (u.fakeGhost ? 0.6 : 1);
  g.fillStyle = 'rgba(0,0,0,.3)';
  if (DS.TOON !== false) { var shT = softShadow(); g.globalAlpha = v.alpha * (u.fakeGhost ? 0.6 : 1) * (fly ? 0.6 : 1); if (big) g.drawImage(shT, px - 2.5, py + 11, 21, 7.5); else g.drawImage(shT, px + 1.5, py + 11.5, 13, 5); g.globalAlpha = v.alpha * (u.fakeGhost ? 0.6 : 1); }      // r13 toon: 부드러운 발밑 그림자 (구운 한 장)
  else if (big) { g.fillRect(px + 1, py + 12.5, 14, 0.5); g.fillRect(px - 1, py + 13, 18, 3); g.fillRect(px + 2, py + 16, 12, 1); g.fillRect(px + 4, py + 17, 8, 0.5); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(px + 2, py + 13.5, 12, 2); }
  else { g.fillRect(px + 4.5, py + 12.5, 7, 0.5); g.fillRect(px + 3, py + 13, 10, 2); g.fillRect(px + 4.5, py + 15, 7, 0.5); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(px + 5, py + 13.5, 6, 1); }      // r4 hd: 반 픽셀로 둥근 그림자, 발밑은 한 단계 짙게
  if (boss && dq < 0) {      // 보스: 발밑의 색 원 + 도는 기운 (r8: 원 그림자를 깔아 난전에서도 자리가 보이게, 붉은 땅에서는 금빛)
    var bcol = this.hot ? '#ffd75e' : '#ff4d6d';
    if (artNew()) { g.globalAlpha = v.alpha * (this.calmN ? 0.9 : 0.8 + 0.15 * Math.sin(t * 3)); decalDraw(g, 'boss', bcol, px + 8, py + 14.5, 15.5, 5.8); bossTeeth(g, bcol, px + 8, py + 14.5, 15.5, 5.8, this.calmN ? 0 : t * 0.5); } else {      // 2.15.0: 룬 고리 한 장 + 천천히 도는 이빨 (점 서른 개 대신)
    g.fillStyle = bcol; g.globalAlpha = v.alpha * (0.2 + 0.07 * Math.sin(t * 3));
    g.fillRect(px - 2, py + 11, 20, 1); g.fillRect(px - 5, py + 12, 26, 1); g.fillRect(px - 6, py + 13, 28, 3); g.fillRect(px - 5, py + 16, 26, 1); g.fillRect(px - 2, py + 17, 20, 1);
    g.globalAlpha = v.alpha * 0.75; g.fillRect(px - 2, py + 10.5, 20, 0.5); g.fillRect(px - 2, py + 18, 20, 0.5); g.fillRect(px - 7, py + 13, 0.5, 3); g.fillRect(px + 22.5, py + 13, 0.5, 3);
    g.fillRect(px - 5, py + 11.5, 3, 0.5); g.fillRect(px + 18, py + 11.5, 3, 0.5); g.fillRect(px - 5, py + 17, 3, 0.5); g.fillRect(px + 18, py + 17, 3, 0.5); g.fillRect(px - 6, py + 12.5, 1, 0.5); g.fillRect(px + 21, py + 12.5, 1, 0.5); g.fillRect(px - 6, py + 16, 1, 0.5); g.fillRect(px + 21, py + 16, 1, 0.5);
    for (var bi = 0; bi < 10; bi++) { var ba = t * 1.4 + bi * 0.6283; g.globalAlpha = v.alpha * (0.4 + 0.3 * Math.sin(t * 4 + bi)); g.fillRect(Math.round(px + 8 + Math.cos(ba) * 13), Math.round(py + 14 + Math.sin(ba) * 4), bi % 3 ? 1 : 2, 1); }
    }
    g.globalAlpha = v.alpha;
  }
  var bp = Math.sin(t * 5) > 0 ? 1 : 0;      // 고른 유닛·노린 적의 테두리가 숨 쉬듯 벌어졌다 오므라든다
  // r26: 고른 유닛 = 발밑에 숨 쉬는 금빛 점 고리 (겨누는 동안만 테두리도) · 노린 적 = 도는 붉은 조준 꺾쇠 + 머리 위 작은 ▼
  if (u.id === this.sel && dq < 0) {
    var rs = this.calmN ? 1 : 1 + 0.07 * Math.sin(t * 5), rx = (big ? 12 : 7.5) * rs, ry = (big ? 4 : 3) * rs, sa0 = this.calmN ? 0 : t * 1.4;
    if (artNew()) { g.globalAlpha = v.alpha * (0.86 + 2 * (rs - 1)); decalDraw(g, 'sel', '#f6cf57', px + 8, py + 14, big ? 12.8 : 8.3, big ? 4.5 : 3.5); g.globalAlpha = v.alpha; } else {      // 2.15.0: 금빛 고리 한 장 (점 열여덟 개 대신 · 크기는 그대로 두고 밝기로 숨 쉰다)
    g.fillStyle = '#1b1626'; g.globalAlpha = v.alpha * 0.5; g.fillRect(px + 8 - rx, py + 14 + ry, rx * 2, 0.5);
    g.fillStyle = '#f6cf57';
    for (var si = 0; si < 18; si++) { var sa = si / 18 * 6.2832 + sa0; g.globalAlpha = v.alpha * (si % 3 ? 0.55 : 1); g.fillRect(Math.round((px + 8 + Math.cos(sa) * rx) * 2) / 2 - 0.5, Math.round((py + 14 + Math.sin(sa) * ry) * 2) / 2 - 0.25, si % 3 ? 1 : 1.5, si % 3 ? 0.5 : 1); }
    }
    g.globalAlpha = v.alpha;
    if (this.aim) bracket(g, px - 1 - bp, py - 1 - bp, 18 + bp * 2, 18 + bp * 2, '#f6cf57', 5);
  }
  else if (u.id === (this.aim && this.aim.wind ? this.aim.wind.mark : this.tgt) && dq < 0) reticle(g, px + 8, py + 8 - (big ? 4 : 0), big, t, this.calmN, py - (big ? 13 : 5) + (fly ? -3 : 0) - 7);
  // 발치만 짚어 체력과 붉은 위험 표시는 가리지 않는다.
  var marks = this.aim ? this.aim.wind && this.aim.wind.ids : this.bow;
  if (dq < 0 && marks && marks.indexOf(u.id) >= 0) {
    g.fillStyle = '#38213a';
    g.fillRect(px, py + 12, 4, 5); g.fillRect(px + 12, py + 12, 4, 5);
    g.fillRect(px + 3, py + 14, 10, 3);
    g.fillStyle = '#ffda65';
    g.fillRect(px + 1, py + 13, 2, 3); g.fillRect(px + 13, py + 13, 2, 3);
    g.fillRect(px + 3, py + 15, 10, 1);
    g.fillStyle = '#fff6c6'; g.fillRect(px + 7, py + 14, 2, 2);
  }
  if (cmd && (bearer || u.id === this.sel)) { g.fillStyle = u.id === this.sel ? '#f6cf57' : '#5fc4d6'; g.fillRect(px + 4, py + 15, 8, 1); }
  else if (merc && big && u.grade >= 3 && dq < 0) {      // 큰 용병(희귀 이상): 발밑에 등급색 타원 — 영웅은 숨 쉬고, 전설은 빛이 돈다
    var gc = DS.GRADES[u.grade].col, ga, gi;
    if (artNew()) { g.globalAlpha = v.alpha * (u.grade >= 4 ? 0.6 + 0.25 * Math.sin(t * 4 + v.bob) : 0.55); decalDraw(g, 'grade', gc, px + 8, py + 14, 12.5, 3.8); if (u.grade >= 5) { g.globalAlpha = v.alpha; g.fillStyle = '#ffffff'; orbitDots(g, px + 8, py + 14, 12.3, 3.74, t * 2.2, 1, 1.1); orbitDots(g, px + 8, py + 14, 12.3, 3.74, t * 2.2 - 0.2, 1, 0.7); } } else      // 2.15.0: 등급 빛깔 고리 한 장 (전설은 고리를 도는 흰 빛)
    for (gi = 0; gi < 20; gi++) {
      ga = gi / 20 * 6.2832; g.globalAlpha = v.alpha * (u.grade >= 4 ? 0.45 + 0.25 * Math.sin(t * 4 + v.bob) : 0.4);
      if (u.grade >= 5 && Math.abs(((gi / 20 - t * 0.35) % 1 + 1) % 1 - 0.5) < 0.1) { g.globalAlpha = v.alpha; g.fillStyle = '#ffffff'; } else g.fillStyle = gc;
      g.fillRect(Math.round(px + 8 + Math.cos(ga) * 12), Math.round(py + 14 + Math.sin(ga) * 3.5), 1, 1);
    }
    g.globalAlpha = v.alpha;
  }
  else if ((u.elite != null || u.nmk || u.pitElite) && u.side === 'enemy' && dq < 0) {      // 5.1.0: 갱도 「정예의 층」의 정예도 같은 표시      // 정예 우두머리: 발밑을 도는 금빛·주황 기운 (2.16.0: 숙적은 붉은 고리)
    if (artNew()) { g.globalAlpha = v.alpha * (this.calmN ? 0.9 : 0.75 + 0.2 * Math.sin(t * 5)); decalDraw(g, 'elite', u.nmk ? '#ff4d6d' : '#f6cf57', px + 8, py + 14, big ? 13.5 : 9.5, 3.4); } else      // 2.15.0: 끊긴 금빛 고리 한 장
    for (var ei2 = 0; ei2 < 12; ei2++) { var ea2 = t * 1.8 + ei2 * 0.5236; g.globalAlpha = v.alpha * (0.45 + 0.35 * Math.sin(t * 5 + ei2)); g.fillStyle = u.nmk ? (ei2 % 3 ? '#ff4d6d' : '#ffc2cc') : ei2 % 3 ? '#ff9a3c' : '#f6cf57'; g.fillRect(Math.round(px + 8 + Math.cos(ea2) * (big ? 13 : 9)), Math.round(py + 14 + Math.sin(ea2) * 3), ei2 % 4 ? 1 : 2, 1); }
    g.globalAlpha = v.alpha;
  }
  else if (u.eliteCrew != null && u.side === 'enemy' && dq < 0) { g.fillStyle = 'rgba(255,154,60,.8)'; g.fillRect(px + 4, py + 15, 8, 1); }
  else if (u.side === 'enemy' && u.aggro && !boss && dq < 0 && !big) { g.fillStyle = 'rgba(255,77,109,.7)'; g.fillRect(px + 5, py + 15, 6, 1); }      // 싸우는 적: 발밑 붉은 밑줄 (난전에서 피아 구분)
  else if (merc && u.grade >= 4 && dq < 0) {      // 영웅·전설 용병: 발밑에 등급색 빛, 전설은 도는 반짝임
    g.fillStyle = DS.GRADES[u.grade].col; g.globalAlpha = v.alpha * (0.5 + 0.35 * Math.sin(t * 5 + v.bob)); g.fillRect(px + 4, py + 15, 8, 1);
    if (u.grade >= 5) { var ta = t * 2.2 + v.bob; g.fillRect(Math.round(px + 8 + Math.cos(ta) * 7), Math.round(py + 7 + Math.sin(ta) * 5), 1, 1); g.fillStyle = '#ffffff'; g.fillRect(Math.round(px + 8 - Math.cos(ta) * 7), Math.round(py + 7 - Math.sin(ta) * 5), 1, 1); }
    g.globalAlpha = v.alpha;
  }
  var white = v.flash > 0 || (dq >= 0 && (boss ? Math.floor(t * 18) % 2 === 0 : dq < 0.3));
  // r7 프레임: 칸 사이를 걷는 동안 발을 번갈아 들고(2프레임), 공격 앞부분엔 윗몸이 앞으로, 맞으면 뒤로 젖혀진다
  var step = (v.t < 1 && !v.skid && !fly && dq < 0 && !white) ? ((((Math.round(v.tx) + Math.round(v.ty)) & 1) ^ (v.t < 0.5 ? 1 : 0)) ? 1 : 2) : 0;
  var lean = dq >= 0 || u.fin === 'dawn' ? 0 : v.lunge && v.lunge.t < 0.7 ? (v.lunge.dx > 0.3 ? 1 : v.lunge.dx < -0.3 ? -1 : (u.face < 0 ? -1 : 1)) : (v.hit && v.hit.t > 0 && v.hit.dx ? (v.hit.dx > 0 ? 1 : -1) : 0);
  var pose = DS.ART === 'new' ? (dq >= 0 || u.fin === 'dawn' ? '' : v.lunge && v.lunge.t < 0.7 ? 'atk' : v.hit && v.hit.t > 0 ? 'hit' : v.cast && v.cast.t < 0.8 ? 'cast' : '') : '';      // r14 새 그림: 공격·피격·시전 자세 그림
  if (v.skid && v.t<1 && !fly && dq<0 && u.fin!=='dawn' && !this.calmN) {
    lean = Math.sign(v.skid.dx);
    if (DS.ART==='new') pose='hit';
  }
  var act = boss && dq < 0 && DS.bossAction && DS.bossAction(this, v, pose);
  if (act) pose = act.pose;
  if (pose) { step = 0; } curPose = pose;
  var CE = this.cer && this.cer[u.id], cp = CE && CE.c && dq < 0 && !white ? cerPose(CE.c) : null, cpOn = !!(cp && (cp.sc < 0.999 || cp.glow > 0.01)), cflip = (u.face < 0) !== !!(cp && cp.sc < 0);      // r16 fx: 오름 연출 중의 몸 (돌기·빛·옛 모습)
  if (cp) { if (cp.old) spn = cp.old; bob -= cp.lift; if (cp.sc < 0.999) { step = 0; lean = 0; } }
  if (DS.heroActName && dq < 0 && !cpOn && !white && !big && u.fin !== 'dawn') spn = DS.heroActName(spn, v, t, pose, step, this);
  var cv = DS.spriteCanvas(spn, sp[1], { flip: cflip, tint: white ? '#ffffff' : null, hd: 1, step: step, pose: pose, rim: !white && u.side === 'enemy' ? (this.hot ? 'e' : DARK[this.theme] && DS.ART === 'new' ? 'd' : undefined) : undefined });      // r8: 붉은·보랏빛 땅의 적은 밝은 윗 테
  if (v.cast && dq < 0) {      // r7 시전: 발밑에 도는 작은 마법진, 몸이 반 픽셀 떠오른다
    var cf = v.cast.t, ca = v.alpha * (cf < 0.2 ? cf / 0.2 : 1 - (cf - 0.2) / 0.8), cr = big ? 12 : 8, ci;
    g.fillStyle = v.cast.c;
    if (artNew()) { g.globalAlpha = ca; decalDraw(g, 'cast', v.cast.c, px + 8, py + 14, cr + 0.5, (cr + 0.5) * 0.37); g.fillStyle = '#ffffff'; orbitDots(g, px + 8, py + 14, cr + 0.5, (cr + 0.5) * 0.37, t * 5, 3, 0.7); } else {      // 2.15.0: 마법진 한 장 + 도는 빛 셋
    for (ci = 0; ci < 16; ci++) { var cang = ci / 16 * 6.2832 + t * 5; g.globalAlpha = ca * (ci % 2 ? 0.55 : 0.95); g.fillRect(px + 8 + Math.cos(cang) * cr - 0.25, py + 14 + Math.sin(cang) * cr * 0.35 - 0.25, ci % 4 ? 0.5 : 1, 0.5); }
    g.globalAlpha = ca * 0.7; g.fillRect(px + 8 - cr * 0.5, py + 14, cr, 0.5);
    }
    g.globalAlpha = v.alpha; bob -= Math.sin(Math.min(1, cf) * Math.PI) * 1;
  }
  if (bearer && !byBoss(this, v, 1.6)) {      // r11: 깃발을 든 사람은 등에 깃발 — 병과 색 바탕에 가문 문장, 마스터(8단~)는 금테 큰 깃발 (보스 곁에서는 접는다). 따르는 이는 깃발 없이
    var mst = u.tier >= 8, fw = mst ? 8 : 6, fh = mst ? 6 : 4, ph = mst ? 15 : 13;
    var fx0 = Math.round(px + lx) + (u.face < 0 ? 14 : 1), fy0 = Math.round(py - (ph - 2) + ly + bob), wv = Math.sin(t * 6 + v.bob) > 0 ? 1 : 0, fd = u.face < 0 ? -1 : 1;
    var fcls = DS.CLASSES[u.cls] ? u.cls : null, fc = u.flagCol || DS.FLAG[u.cls] || '#f6cf57', hk = v.hk !== undefined && t - v.dnT < 1.01 ? v.hk : (v.hk = DS.unitHouse ? DS.unitHouse(u) : null);
    g.fillStyle = K; g.fillRect(fx0, fy0, 1, ph);
    g.fillStyle = '#8a5a36'; g.fillRect(fx0 + 0.25, fy0 + 0.5, 0.5, ph - 1);
    var fcv = flagCanvas(fc, hk || '', mst, wv, fcls, !!u.hero), fwW = fcv.width / 2, fhW = fcv.height / 2;
    if (fd > 0) g.drawImage(fcv, fx0 - fw - 0.5, fy0 - 0.5, fwW, fhW);
    else { g.save(); g.translate(fx0 + 1 + fw + 0.5, fy0 - 0.5); g.scale(-1, 1); g.drawImage(fcv, 0, 0, fwW, fhW); g.restore(); }
    if (mst) { g.fillStyle = K; g.fillRect(fx0 - 1, fy0 - 3, 3, 2); g.fillStyle = '#f6cf57'; g.fillRect(fx0 - 0.5, fy0 - 2.5, 2, 1); g.fillStyle = '#fff6d0'; g.fillRect(fx0, fy0 - 3, 1, 0.5); }
    if (u.hero) { g.fillStyle = '#fff6d0'; g.fillRect(fx0, fy0 - 1, 1, 1); }
  }
  var en = cmd ? (u.enh || 0) : 0, EF = DS.ENH_FX[DS.enhStep(en)] || null, sX = Math.round(px + lx), sY = Math.round(py - 2 + ly + bob);
  if (act) { g.save(); act.body(g, px + 8, py + 15); }
  var kick = v.react && this.bodyResponse && this.bodyResponse(g, v, px + 8, py + 14, dq >= 0 || cpOn);
  var live = !!(cv && cv.art) && !this.calmN && dq < 0 && !cpOn;      // 2.15.0 생기: 새 그림은 발밑을 축으로 숨 쉬고(이어지는 움직임), 내려앉을 때 눌리고, 내디딜 때 늘어난다 (움직임 줄이기면 끈다). 몸에 붙는 윤곽 · 무기 빛도 같이 움직이게 변환으로 감싼다 — 막대 · 표식은 그 밖
  if (live) liveOf(v, t, fly, boss);
  var BX = (live ? LVX : 1) * BZ, BY = (live ? LVY : 1) * BZ;
  if (live || BZ !== 1) { g.save(); g.transform(BX, 0, 0, BY, (px + lx + 8) * (1 - BX), (py + ly + bob + 14) * (1 - BY)); }
  var eStill = EF && EF.over ? this.calmN || this.lowFx || DS.fxLite() : false;
  var gm0 = EF && EF.over && dq < 0 && !white && !big && !merc && !cpOn ? DS.spriteCanvas(spn, null, { flip: u.face < 0, hd: 1, step: step, mask: 1, pose: pose }) || handMask(spn, u.face < 0) : null;
  if (gm0 && !eStill) enhGhost(g, v, EF, sX, sY, gm0, t);
  if (EF && dq < 0 && !white && !big && !merc && !cpOn) enhBack(g, v, u, EF, Math.min(10, en), sX, sY, spn, u.face < 0, step, t);
  if (gm0) {      // 날개는 늘 선 자세의 무기로 그린다 (때리고 맞는 동안의 무기는 누워 있다). 선 자세일 때 본을 떠 둔다
    if ((!v.wst || v.wst.n !== spn) && !pose && !v.lunge && !v.hit && !v.cast) v.wst = { n: spn, m: DS.spriteCanvas(spn, null, { hd: 1, step: 0, mask: 1, pose: '' }) || handMask(spn, false) };
    if (v.wst && v.wst.m) enhWings(g, v, EF, sX, sY, v.wst.m, t, eStill);
  }
  var breath = !(cv && cv.art) && v.t >= 1 && !v.lunge && !fly && dq < 0 && !cpOn && Math.sin(t * 2.4 + v.bob * 2) > 0.35;
  if ((u.elite != null || u.gp || u.nmk || u.pitElite || u.pitRare) && u.side === 'enemy' && dq < 0 && !white && !big) {      // 정예 우두머리: 주황 윤곽이 숨 쉰다 (금빛 무리는 금빛 윤곽)
    var ec2 = DS.spriteCanvas(spn, sp[1], { flip: u.face < 0, tint: u.nmk ? '#ff4d6d' : u.elite != null || u.pitElite ? '#ff9a3c' : '#ffd84a', hd: 1, step: step, pose: pose }), ex2 = Math.round(px + lx), ey2 = Math.round(py - 2 + ly + bob), ew2 = lwOf(ec2);
    g.globalAlpha = v.alpha * (0.4 + 0.25 * Math.sin(t * 4)); if (ec2.art) g.drawImage(rimOf(ec2), ex2 - 1, ey2 - 1, ew2 + 2, ew2 + 2); else { g.drawImage(ec2, ex2 - 1, ey2, ew2, ew2); g.drawImage(ec2, ex2 + 1, ey2, ew2, ew2); g.drawImage(ec2, ex2, ey2 - 1, ew2, ew2); g.drawImage(ec2, ex2, ey2 + 1, ew2, ew2); } g.globalAlpha = v.alpha;      // 2.15.0: 새 그림은 미리 부풀린 테 한 장
  }
  // 같은 발밑에서 뒤와 앞을 나눠 그린다. 피격, 걸음, 몸집을 따라가고 체력 글씨는 마지막에 둔다.
  var borrowed = v.borrowed && DS.ultMotion.worn(this, v, 'borrowed');
  var shelter = v.shelter && DS.ultMotion.worn(this, v, 'shelter');
  var bark = v.bark && DS.ultMotion.worn(this, v, 'bark');
  var dressed = (wear || borrowed || v.traces || shelter || bark) && !cpOn && !white && dq < 0, clad = dressed && wear;
  var clothScale = dressed ? (big ? (merc ? 1.32 : 1.5) : merc ? 13/16 : 1) : 1;
  if (dressed && borrowed) DS.ultMotion.dress(g, borrowed, v, this, sX+8, sY+16, false, spn, pose, step, clothScale);
  if (clad) DS.ultMotion.dress(g, wear, v, this, sX+8, sY+16, false, spn, pose, step, clothScale);
  if (dressed && shelter) DS.ultMotion.dress(g, shelter, v, this, sX+8, sY+16, false, spn, pose, step, clothScale);
  if (dressed && bark) DS.ultMotion.dress(g, bark, v, this, sX+8, sY+16, false, spn, pose, step, clothScale);
  var sq = dq >= 0.3 && !boss ? 1 - (dq - 0.3) / 0.7 * 0.8 : 1;
  if (big) {
    var bs = merc ? 0.88 : 1, bx0 = Math.round(px - 4 + lx + 12 * (1 - bs)), by0 = Math.round(py - 9 + ly + bob + 24 * (1 - bs));
    if (merc && u.grade >= 4 && dq < 0 && !white) {      // 영웅·전설 큰 용병: 등급색 윤곽이 은은히 빛난다
      var oc = DS.spriteCanvas(sp[0], sp[1], { flip: u.face < 0, tint: DS.GRADES[u.grade].col, hd: 1, step: step, pose: pose });
      g.globalAlpha = v.alpha * (0.35 + 0.2 * Math.sin(t * 3 + v.bob));
      if (oc.art) g.drawImage(rimOf(oc), bx0 - 1, by0 - 1, 24 * bs + 2, 24 * bs + 2); else {
      blit(g, oc, bx0 - 1, by0, 24 * bs, 24 * bs, breath, sq); blit(g, oc, bx0 + 1, by0, 24 * bs, 24 * bs, breath, sq); blit(g, oc, bx0, by0 - 1, 24 * bs, 24 * bs, breath, sq); blit(g, oc, bx0, by0 + 1, 24 * bs, 24 * bs, breath, sq);
      }
      g.globalAlpha = v.alpha;
    }
    if (cpOn) cerBody(g, cv, bx0, by0, 24 * bs, cp, spn, sp[1], cflip, step, pose, v.alpha); else
    blit(g, cv, bx0, by0, 24 * bs, 24 * bs, breath, sq, lean);
  }
  else if (merc) { if (cpOn) cerBody(g, cv, Math.round(px + lx) + 1.5, Math.round(py - 2 + ly + bob) + 3, 13, cp, spn, sp[1], cflip, step, pose, v.alpha); else blit(g, cv, Math.round(px + lx) + 1.5, Math.round(py - 2 + ly + bob) + 3, 13, 13, breath, sq, lean); }      // 용병은 조금 작게
  else if (cpOn) cerBody(g, cv, sX, sY, lwOf(cv), cp, spn, sp[1], cflip, step, pose, v.alpha);      // r16 fx: 도는 동안은 무기 빛을 쉰다 (자리가 어긋난다)
  else {
    blit(g, cv, sX, sY, lwOf(cv), lwOf(cv), breath, sq, lean);
    if (cmd && dq < 0 && !white && sq >= 1 && ((!breath && !lean) || pose)) {      // r11: 무기 빛 (몸 위) — 숨·기울기 프레임에는 무기 자리가 어긋나므로 쉰다 (짧다)
      var wm = DS.spriteCanvas(spn, null, { flip: u.face < 0, hd: 1, step: step, mask: 1, pose: pose });
      if (EF) enhFront(g, v, u, EF, Math.min(10, en), sX, sY, wm, u.face < 0, t);
      if (EF && EF.over) enhOver(g, v, EF, sX, sY, wm || gm0, u.face < 0, t, eStill);
      if (wm && v.leg) legendGlint(g, v, wm, sX, sY, t);
    } else if (EF && cmd && dq < 0 && !white) enhFront(g, v, u, EF, Math.min(10, en), sX, sY + (breath ? 1 : 0), null, u.face < 0, t);
  }
  if (clad) DS.ultMotion.dress(g, wear, v, this, sX+8, sY+16, true, spn, pose, step, clothScale);
  if (dressed && shelter) DS.ultMotion.dress(g, shelter, v, this, sX+8, sY+16, true, spn, pose, step, clothScale);
  if (dressed && bark) DS.ultMotion.dress(g, bark, v, this, sX+8, sY+16, true, spn, pose, step, clothScale);
  if (dressed && v.traces) DS.ultMotion.drawTraces(g,v,this,sX+8,sY+16,spn,pose,step,clothScale);
  if (this.lightOnBody && dq < 0 && !white && !cpOn) {
    if (big) this.lightOnBody(g,v,cv,bx0,by0,24*bs,24*bs,breath,lean);
    else if (merc) this.lightOnBody(g,v,cv,sX+1.5,sY+3,13,13,breath,lean);
    else this.lightOnBody(g,v,cv,sX,sY,lwOf(cv),lwOf(cv),breath,lean);
  }
  if (live || BZ !== 1) g.restore();
  if (kick) g.restore();
  if (act) g.restore();
  // 체력·틱
  if (v.dying < 0) {
    var top = py - (big ? 13 : 5) + (fly ? -3 : 0) - Math.round(19 * (BZ - 1) * 2) / 2, w = big ? 22 : 14, x0 = px + 8 - w / 2, hp = Math.max(0, u.hp / u.mhp);
    if (!this.aim && u.side === 'enemy' && DS.forgeTip(this.sim,this.sel,u)) DS.forgeDraw(g,x0-3,top+1);
    // 용병의 체력바는 다쳤거나 싸우는 중에만 — 멀쩡히 걸어 다닐 때는 등급 표식만 머리 위에
    var show = u.side === 'ally' ? (cmd || hp < 1) : (u.aggro || hp < 1);      // 2.8: 멀쩡한 용병은 싸움 중에도 등급 표식만 (난전에서 막대 더미가 줄어든다)
    var n = 0, k;
    if (show) {
      g.fillStyle = K; g.fillRect(x0 - 1, top - 1, w + 2, cmd ? 5 : 4);
      g.fillStyle = u.side === 'ally' ? (hp > 0.35 ? '#7fcf6a' : '#f0b64a') : '#e0525e'; g.fillRect(x0, top, Math.ceil(w * hp), 2);
      // r26: 깎인 만큼 흰 잔상이 남았다가 0.35초 뒤 따라 줄어든다 · 치명타를 맞으면 막대가 한 번 하얗게
      if (v.hpL == null || hp >= v.hpL) { v.hpL = hp; v.hpHit = t; } else if (t - v.hpHit > 0.35) v.hpL = Math.max(hp, v.hpL - (t - (v.hpLt || t)) * 0.9);
      v.hpLt = t;
      if (v.hpL > hp + 0.002) { g.fillStyle = '#ffffff'; g.fillRect(x0 + Math.ceil(w * hp), top, Math.max(0.5, Math.ceil(w * v.hpL) - Math.ceil(w * hp)), 2); }
      if (v.barFlash > 0) { v.barFlash -= 1 / 60; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x0, top, w, 2); }
      if (cmd) { g.fillStyle = '#f6cf57'; g.fillRect(x0, top + 2, Math.ceil(w * u.gauge / 100), 1); g.fillStyle = '#62b0ee'; if (u.mmp) g.fillRect(x0, top + 3, Math.ceil(w * u.mp / u.mmp), 1); }
      else if (u.aggro) { g.fillStyle = '#f6cf57'; g.fillRect(x0, top + 2, Math.ceil(w * u.gauge / 100), 1); }
      if (this.fbPips) n = this.fbPips(g, u, v, x0, top, w, t);      // 2.14.0: 상태는 모양이 있는 표시로 (skfx_fb.js)
      else {
      for (k in u.buffs) { g.fillStyle = u.buffs[k].p < 0 ? '#b181e6' : k === 'atk' ? '#ff6a7a' : k === 'def' ? '#62b0ee' : '#f6cf57'; g.fillRect(x0 + n * 3, top - 4, 2, 2); n++; }
      for (k in u.st) { g.fillStyle = STC[k] || '#9fe8ec'; g.fillRect(x0 + n * 3, top - 4, 2, 2); n++; }
      }
      if (u.buffs.shd && u.buffs.shd.p > 0) { g.fillStyle = '#d6ecff'; g.fillRect(x0, top - 1, Math.max(1, Math.min(w, Math.ceil(w * u.buffs.shd.p / u.mhp))), 1); }      // 2.2.6 보호막: 막대 위 흰 줄 (남은 양만큼)
    }
    if (u.nmk && u.side === 'enemy' && DS.nemMark) DS.nemMark(g, show ? x0 - 10 : px + 4, show ? top - 3 : top - 4, u, t + v.bob);      // 2.16.0: 숙적의 표식 (nemesis.js)
    else if (u.side === 'enemy' && ((u.elite != null || u.pitElite) || u.eliteCrew != null)) eliteMark(g, (u.elite != null || u.pitElite) ? (show ? x0 - 10 : px + 4) : (show ? x0 - 6 : px + 6), (u.elite != null || u.pitElite) ? (show ? top - 3 : top - 4) : (show ? top - 2 : top - 1), (u.elite != null || u.pitElite), t + v.bob);
    if (u.role === 'merc' && u.grade) {
      // r8 gfx: 등급 표식은 머리 위가 아니라 자기 칸 안 왼쪽(어깨 높이) — 윗칸 유닛의 발도, 왼칸 유닛의 몸도 덮지 않고, 아랫칸 유닛의 체력 막대 띠(py+10~15)보다 위라 가려지지도 않는다
      if (big) bigMark(g, px - 1, py + 4, u.grade, DS.GRADES[u.grade].col, t + v.bob);
      else gradeMark(g, px + 1, py + MARK_Y, u.grade, DS.GRADES[u.grade].col, t + v.bob);
    }
    if (boss && u.pro !== 'king') bossMark(g, px + 4, top - 9 - (n ? 6 : 0), t, this.hot);      // 상태 표시(7픽셀) 위로 비켜 앉는다
    if (u.side === 'enemy' && u.aggro && this.fbTell) this.fbTell(g, u, v, px - (big ? 4 : 0), py - (big ? 8 : 0), big ? 24 : 16, big ? 24 : 16, t);      // 2.14.0: 예고 없이 나가는 기술이 준비됐다
    if (u.st && u.st.mark) markBrk(g, px, py - (big ? 8 : 0), big ? 24 : 16, t + v.bob, this.calmN);      // 2.2.6 표식: 붉은 꺾쇠 넷
    if (u.side === 'ally' && !big) { if (!v.mdT || t - v.mdT > 1) { v.md = moodOf(u); v.mdT = t; if (cmd) { var wg = DS.unitDress ? DS.unitDress(u) : null, wgG = wg && wg.w && DS.gear ? DS.gear(wg.w) : null; v.leg = !!(wgG && wgG.grade >= 5); } } if (v.md) moodMark(g, x0 - 6, top - 1, v.md, t + v.bob); }      // r11: 비탄·노년 표식      // 버프·상태 점이 셋째부터 표식 자리에 닿는다 — 그때는 표식을 한 줄 올린다
  }
  g.globalAlpha = 1;
};
// ── 2.3.0 큰 몸 (여러 칸): 몸 크기 그대로 그린 큰 그림(art5 DS.bigCanvas), 발밑 그림자 · 보스 테 · 고른 표시 · 체력 막대가 몸 폭에 맞는다 ──
// 큰 그림을 지금 배율로 미리 줄여 둔 한 장 (6배로 구운 큰 캔버스를 매 프레임 고품질로 줄여 그리면 느린 폰에서 무겁다). 배율이 바뀌면 다시
function preScaled(cv, sc) {
  if (!cv || !(sc > 0)) return cv;
  if (cv._ps && Math.abs(cv._psS - sc) < 0.01) return cv._ps;
  try { var w = Math.max(1, Math.round(cv.lw * sc)), h = Math.max(1, Math.round(cv.lh * sc)), c = document.createElement('canvas'); c.width = w; c.height = h; var g2 = c.getContext('2d'); g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = 'high'; g2.drawImage(cv, 0, 0, w, h); cv._ps = c; cv._psS = sc; return c; } catch (x) { return cv; }
}
V.drawBig = function (g, v) {
  var u = v.u, t = this.time, W = u.fw || 1, H = u.fh || 1, ax = (v.x - fox(u)) * 16, ay = (v.y - foy(u)) * 16, fwP = W * 16, fhP = H * 16;
  if (ax + fwP - this.cam.x < -56 || ay + fhP - this.cam.y < -24 || ax - this.cam.x > this.W / this.k + 56 || ay - this.cam.y > this.H / this.k + 80) return;
  var boss = u.role === 'boss' && !u.fake, fly = u.tags && u.tags.indexOf('fly') >= 0, lite = this.lite, K = '#1b1626', i;
  var lx = 0, ly = 0;
  if (v.lunge) { var q = Math.sin(v.lunge.t * Math.PI) * 5; lx = v.lunge.dx * q; ly = v.lunge.dy * q; }
  if (v.hit && v.hit.t > 0) { var hq = Math.sin(Math.min(1, v.hit.t) * Math.PI) * v.hit.k * 0.45; lx += v.hit.dx * hq; ly += v.hit.dy * hq; }
  var dq = v.dying >= 0 && !v.flee ? 1 - v.dying / v.dieDur : -1;
  if (dq >= 0) { lx += Math.random() * 3 - 1.5; ly += Math.random() * 1.2; }
  var bob = fly ? Math.round(Math.sin(t * 3 + v.bob) * 2) - 3 : 0, cx = ax + fwP / 2;
  // 발밑: 몸이 덮는 칸 전체에 부드러운 그림자
  var shT = softShadow(); g.globalAlpha = v.alpha * (fly ? 0.5 : 0.85);
  var shH = Math.max(9, fhP * 0.72); g.drawImage(shT, ax - 4, ay + fhP - shH + 1, fwP + 8, shH);
  if (u.sky && DS.skyArt) {
    DS.skyArt.body(this, g, v, cx, ay + fhP, lx, ly, dq);
    g.globalAlpha = 1;
    if (dq < 0 && (u.id === this.tgt || u.st && u.st.mark)) bracket(g, ax - 1, ay - 1, fwP + 2, fhP + 2, '#ff6a5a', 6);
    if (dq < 0 && u.aggro && this.fbTell) this.fbTell(g, u, v, ax, ay, fwP, fhP, t);
    return;
  }
  if (boss && dq < 0 && u.pro !== 'king') {      // 보스 테: 몸 둘레를 도는 점선 (붉은 땅에서는 금빛) · 격노하면 붉은 바닥이 숨 쉰다
    var bc = this.hot ? '#ffd75e' : '#ff4d6d', per = 2 * (fwP + fhP) + 8, N = Math.round(per / 3), off = (t * 9) % 3;
    if (u.enraged || u.stdE) { g.globalAlpha = v.alpha * (0.14 + 0.1 * Math.sin(t * 7)); g.fillStyle = '#ff2a3a'; g.fillRect(ax + 1, ay + 1, fwP - 2, fhP - 2); }
    g.fillStyle = u.enraged || u.stdE ? '#ff2a3a' : bc;
    if (artNew()) { g.globalAlpha = v.alpha * (this.calmN ? 0.9 : 0.8 + 0.15 * Math.sin(t * 3)); var bc2 = u.enraged || u.stdE ? '#ff2a3a' : bc, bry = Math.max(7, fhP * 0.31) + 2; decalDraw(g, 'boss', bc2, cx, ay + fhP * 0.66 + 1, fwP / 2 + 8, bry); bossTeeth(g, bc2, cx, ay + fhP * 0.66 + 1, fwP / 2 + 8, bry, this.calmN ? 0 : t * 0.4); } else      // 2.15.0: 발밑의 룬 고리 한 장 + 천천히 도는 이빨 (둘레를 도는 점 대신)
    for (i = 0; i < N; i++) {
      var d = (i * 3 + off) % per, px2, py2, x0 = ax - 1, y0 = ay - 1, w0 = fwP + 2, h0 = fhP + 2;
      if (d < w0) { px2 = x0 + d; py2 = y0; } else if (d < w0 + h0) { px2 = x0 + w0; py2 = y0 + d - w0; } else if (d < 2 * w0 + h0) { px2 = x0 + w0 - (d - w0 - h0); py2 = y0 + h0; } else { px2 = x0; py2 = y0 + h0 - (d - 2 * w0 - h0); }
      g.globalAlpha = v.alpha * (0.35 + 0.35 * Math.sin(t * 4 + i * 0.7)); g.fillRect(Math.round(px2 * 2) / 2 - 0.5, Math.round(py2 * 2) / 2 - 0.5, 1, 1);
    }
  }
  g.globalAlpha = v.alpha;
  var bp = Math.sin(t * 5) > 0 ? 1 : 0;
  if (u.id === this.sel && dq < 0) bracket(g, ax - 1 - bp, ay - 1 - bp, fwP + 2 + bp * 2, fhP + 2 + bp * 2, '#f6cf57', 6);
  else if (u.id === this.tgt && dq < 0) { bracket(g, ax - 2 - bp, ay - 2 - bp, fwP + 4 + bp * 2, fhP + 4 + bp * 2, '#ff4d6d', 7); reticle(g, cx, ay + fhP / 2, true, t, this.calmN, ay - 12); }
  // 몸
  var pose = DS.ART === 'new' ? (dq >= 0 ? '' : v.lunge && v.lunge.t < 0.7 ? 'atk' : v.hit && v.hit.t > 0 ? 'hit' : v.cast && v.cast.t < 0.8 ? 'cast' : '') : '';
  var white = v.flash > 0 || (dq >= 0 && Math.floor(t * 18) % 2 === 0), flip = u.face < 0, edge = white && u.fin === 'king'; if (edge) white = false;      // 32화의 왕은 온몸이 하얘지지 않는다. 가장자리만 밝다
  var act = boss && dq < 0 && DS.bossAction && DS.bossAction(this, v, pose);
  if (act) pose = act.pose;
  var cv = DS.bigCanvas ? DS.bigCanvas(u, { pose: pose, flip: flip, tint: white ? '#ffffff' : null }) : null;
  var dx0, dy0, cw, ch, top;
  if (cv) {
    dx0 = Math.round(ax + lx) - cv.ox; dy0 = Math.round(ay + ly + bob) - cv.oy; cw = cv.lw; ch = cv.lh; top = dy0 + (cv.pad || 0);
    var live = !this.calmN && !lite && dq < 0;      // 2.15.0 생기: 큰 몸은 느리게 들썩인다 (발밑이 축 · 가볍게와 느린 기기에서는 끈다 — 미리 줄여 둔 그림을 그대로 찍는 쪽이 싸다)
    if (live) { liveOf(v, t, fly, true); g.save(); g.transform(LVX, 0, 0, LVY, (cx + lx) * (1 - LVX), (ay + fhP + ly + bob - 2) * (1 - LVY)); }
    if (act && live) act.body(g, cx + lx, ay + fhP + ly + bob - 2);
    if ((u.enraged || u.stdE) && !white && dq < 0) {      // 격노 · 2.9.1 마지막 물결의 광폭: 붉은 윤곽이 숨 쉰다 (가볍게: 한 겹)
      var rc = preScaled(DS.bigCanvas(u, { pose: pose, flip: flip, tint: '#ff3a4a' }), this.k * this.dpr);
      if (rc) { g.globalAlpha = v.alpha * (0.45 + 0.25 * Math.sin(t * 6)); g.drawImage(rc, dx0 - 1.5, dy0 - 1.5, cw + 3, ch + 2); if (!lite) { g.globalAlpha *= 0.5; g.drawImage(rc, dx0 - 2.5, dy0 - 2.5, cw + 5, ch + 3); } }      // 한두 겹 (큰 그림을 네 번 그리면 느린 폰에서 무겁다)
    }
    if (edge && dq < 0) { var ec = preScaled(DS.bigCanvas(u, { pose: pose, flip: flip, tint: '#f4ecff' }), this.k * this.dpr); if (ec) { g.globalAlpha = v.alpha * 0.85; g.drawImage(ec, dx0 - 1.6, dy0 - 1.6, cw + 3.2, ch + 2.2); } }
    g.globalAlpha = v.alpha;
    var sq = dq >= 0.35 ? 1 - (dq - 0.35) / 0.65 * 0.5 : 1, pcv = preScaled(cv, this.k * this.dpr);
    if (sq < 1) { var hh = ch * sq; g.drawImage(pcv, dx0, dy0 + ch - hh, cw, hh); } else g.drawImage(pcv, dx0, dy0, cw, ch);
    if (act && act.sun && !white) act.sun(g, dx0, dy0, cw, ch, flip);
    if (this.lightOnBody && !white && dq < 0) this.lightOnBody(g,v,cv,dx0,dy0,cw,ch);
    if (live) g.restore();
  } else {      // 그림이 없으면 옛 큰 그림을 몸 폭으로 늘려 그린다
    var sp = DS.unitSprite(u), oc = DS.spriteCanvas(sp[0], sp[1], { flip: flip, tint: white ? '#ffffff' : null, hd: 1 }), sw = fwP + 8;
    dx0 = Math.round(ax + lx - 4); dy0 = Math.round(ay + fhP - sw + ly + bob - 2); cw = ch = sw; top = dy0 + sw * 0.15;
    g.drawImage(oc, dx0, dy0, sw, sw);
  }
  if (v.cast && dq < 0) {      // 시전: 몸 둘레 큰 마법진
    var cf = v.cast.t, ca = v.alpha * (cf < 0.2 ? cf / 0.2 : 1 - (cf - 0.2) / 0.8), rx = fwP / 2 + 6, ry = Math.max(5, fhP * 0.32);
    g.fillStyle = v.cast.c;
    if (artNew()) { g.globalAlpha = ca; decalDraw(g, 'cast', v.cast.c, cx, ay + fhP - ry * 0.6, rx, ry); g.fillStyle = '#ffffff'; orbitDots(g, cx, ay + fhP - ry * 0.6, rx, ry, t * 4, 4, 0.9); } else
    for (i = 0; i < 24; i++) { var an = i / 24 * 6.2832 + t * 4; g.globalAlpha = ca * (i % 2 ? 0.55 : 0.95); g.fillRect(cx + Math.cos(an) * rx - 0.5, ay + fhP - ry * 0.6 + Math.sin(an) * ry - 0.25, i % 3 ? 1 : 1.5, 0.75); }
    g.globalAlpha = v.alpha;
  }
  // 체력 막대 (몸 폭)
  if (v.dying < 0) {
    var bw = Math.max(24, Math.min(fwP + 8, 64)), x0 = cx - bw / 2, by = Math.max(top - 6, dy0 - 2), hp = Math.max(0, u.hp / u.mhp), n = 0, k2;
    if (!this.aim && u.side === 'enemy' && DS.forgeTip(this.sim,this.sel,u)) DS.forgeDraw(g,x0-3,by+1);
    var show = u.side === 'ally' || u.aggro || hp < 1;
    if (show) {
      g.fillStyle = K; g.fillRect(x0 - 1, by - 1, bw + 2, 5);
      g.fillStyle = u.side === 'ally' ? '#7fcf6a' : u.enraged || u.stdE ? '#ff2a3a' : '#e0525e'; g.fillRect(x0, by, Math.ceil(bw * hp), 2);
      if (v.hpL == null || hp >= v.hpL) { v.hpL = hp; v.hpHit = t; } else if (t - v.hpHit > 0.35) v.hpL = Math.max(hp, v.hpL - (t - (v.hpLt || t)) * 0.9);
      v.hpLt = t;
      if (v.hpL > hp + 0.002) { g.fillStyle = '#ffffff'; g.fillRect(x0 + Math.ceil(bw * hp), by, Math.max(0.5, Math.ceil(bw * v.hpL) - Math.ceil(bw * hp)), 2); }
      if (u.enr && !u.enraged) { g.fillStyle = '#ffd0d6'; g.fillRect(Math.round(x0 + bw * u.enr.th), by - 1, 1, 4); }      // 격노 문턱
      if (u.aggro) { g.fillStyle = '#f6cf57'; g.fillRect(x0, by + 2, Math.ceil(bw * u.gauge / 100), 1); }
      if (this.fbPips) n = this.fbPips(g, u, v, x0, by, bw, t);
      else {
      for (k2 in u.buffs) { g.fillStyle = u.buffs[k2].p < 0 ? '#b181e6' : k2 === 'atk' ? '#ff6a7a' : k2 === 'def' ? '#62b0ee' : '#f6cf57'; g.fillRect(x0 + n * 3, by - 4, 2, 2); n++; }
      for (k2 in u.st) { g.fillStyle = STC[k2] || '#9fe8ec'; g.fillRect(x0 + n * 3, by - 4, 2, 2); n++; }
      }
      if (u.buffs.shd && u.buffs.shd.p > 0) { g.fillStyle = '#d6ecff'; g.fillRect(x0, by - 1, Math.max(1, Math.min(bw, Math.ceil(bw * u.buffs.shd.p / u.mhp))), 1); }
    }
    if (boss && u.pro !== 'king') bossMark(g, cx - 4.5, by - 9 - (n ? 6 : 0), t, this.hot);
    if (u.side === 'enemy' && u.aggro && this.fbTell) this.fbTell(g, u, v, ax, ay, fwP, fhP, t);
    if (u.st && u.st.mark) bracket(g, ax - 1, ay - 1, fwP + 2, fhP + 2, '#ff6a5a', 4);
  }
  g.globalAlpha = 1;
};
// 2.3.0 땅의 위험 (엔진 sim.hz): 불길 · 독웅덩이 · 서리 · 어둠 — 칸마다 바탕 한 장 + 일렁이는 점 몇 개 (가볍게면 바탕만). 사라지기 전 1초는 옅어진다
var HZC = { fire: ['rgba(255,110,40,', '#ffd75e', '#ff6a2a'], poison: ['rgba(120,200,60,', '#d6ff8a', '#7ab83a'], frost: ['rgba(140,210,255,', '#ffffff', '#9fe8ec'], dark: ['rgba(140,80,200,', '#e0c8ff', '#7446ad'] };
V.drawHazard = function (g) {
  var hz = this.sim && this.sim.hz; if (!hz || !hz.length) return;
  var t = this.time, x0 = this.cam.x / 16 - 1, y0 = this.cam.y / 16 - 1, x1 = (this.cam.x + this.W / this.k) / 16 + 1, y1 = (this.cam.y + this.H / this.k) / 16 + 1, lite = this.lite, i, h, C, a, px, py, k;
  for (i = 0; i < hz.length; i++) {
    h = hz[i]; if (h.x < x0 || h.x > x1 || h.y < y0 || h.y > y1) continue;
    C = HZC[h.k] || HZC.fire; a = Math.min(1, h.t) * (h.side === 'ally' ? 0.6 : 1); px = h.x * 16; py = h.y * 16;      // 5.1.0: 바닥이 낸 위험(env)도 적의 것처럼 또렷하게
    if (h.side === 'env') { g.fillStyle = 'rgba(14,8,26,' + 0.22 * a + ')'; g.fillRect(px + 1, py + 1, 14, 14); a *= 1.9; }      // 5.1.0: 바닥의 위험은 어두운 밑칠을 깔아 늪 위의 독 · 눈 위의 서리도 보이게
    g.fillStyle = C[0] + (0.2 + 0.08 * Math.sin(t * 5 + i)) * a + ')'; g.fillRect(px + 1, py + 1, 14, 14);
    g.fillStyle = C[0] + 0.5 * a + ')'; g.fillRect(px + 1, py + 1, 14, 1); g.fillRect(px + 1, py + 14, 14, 1); g.fillRect(px + 1, py + 2, 1, 12); g.fillRect(px + 14, py + 2, 1, 12);
    if (lite) continue;
    for (k = 0; k < 3; k++) {
      var ph = (t * (h.k === 'frost' ? 0.6 : 1.4) + k * 0.33 + (h.x * 7 + h.y * 3) * 0.13) % 1, qx = px + 3 + ((k * 5 + h.x * 3 + h.y) % 10), qy = py + 13 - ph * (h.k === 'poison' ? 6 : 10);
      g.globalAlpha = a * (1 - ph); g.fillStyle = k % 2 ? C[1] : C[2]; g.fillRect(qx, qy, k === 1 ? 1.5 : 1, k === 1 ? 1.5 : 1);
    }
    g.globalAlpha = 1;
  }
};
// ════════ 2.15.0 gfx3: 매끈한 이펙트 그림 ════════
// 새 그림 모드(DS.ART === 'new')에서는 고리 · 충격 별 · 알갱이 · 발밑 표식을 한 번 구워 두고 drawImage 한 번으로, 베기 호 · 찌르기 줄기는 꼴을 채워 그린다 (프레임마다 점을 수십 개 찍지 않는다).
// 결은 카툰 그대로: 두 빛깔 채움 + 어두운 테 (흐린 네온이 아니다). 'lighter' 는 불 · 금빛 · 번개 빛깔에만, 그것도 어두운 땅에서만 (밝은 풀밭 · 모래에서는 더한 빛이 빛깔을 바꾸고 하얗게 날린다). 픽셀 모드는 옛 픽셀 그림 그대로.
// 느린 기기(lowFx 가 걸린 판)에서는 이펙트만 옛 픽셀 그림으로 돌아간다: 재어 보니 소프트웨어로 칠하는 기기에서는 구운 그림 · 매끈한 획이 사각형보다 호출은 훨씬 적어도 칠하는 값이 더 들었다 (기술 한 번에 프레임마다 0.1 ~ 1ms, 4배 느린 기기 기준). 발밑 표식과 몸의 생기는 값이 같거나 싸서 그대로 둔다
var fxLow = false;
function fxSm() { return DS.ART === 'new' && !fxLow; }
function artNew() { return DS.ART === 'new'; }
var SPR = {}, sprN = 0, c3C = {}, addC = {}, fxGlow = false, addL = [], INK6 = 'rgba(27,22,38,.62)';
var sprA = 0;      // 구운 그림의 넓이 합 (넘치면 비우고 다시 굽는다)
function sprC(w, h) { if (sprN > 700 || sprA > 5e6) { SPR = {}; sprN = 0; sprA = 0; } var c = document.createElement('canvas'); c.width = w; c.height = h || w; sprN++; sprA += w * (h || w); return c; }
function c3(col) {
  var v = c3C[col], m, s, n; if (v) return v;
  if ((m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(col))) { s = m[1]; if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2]; n = parseInt(s, 16); v = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  else if ((m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(col))) v = [+m[1], +m[2], +m[3]];
  else v = [255, 255, 255];
  return (c3C[col] = v);
}
function cA(c, a) { return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')'; }
function tone(c, f) { var t = f >= 0 ? [255, 250, 236] : [27, 22, 38], k = Math.abs(f); return [c[0] + (t[0] - c[0]) * k, c[1] + (t[1] - c[1]) * k, c[2] + (t[2] - c[2]) * k]; }
// 불 · 금빛 · 번개 빛깔인가: 밝고 따뜻하며(빨강 ≥ 초록 ≥ 파랑) 짙은 빛깔만. 흰빛 · 크림빛 · 붉은 피 빛깔은 테 있는 보통 그림으로
function fxAdd(col) {
  var v = addC[col]; if (v !== undefined) return v;
  var c = c3(col), mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]);
  return (addC[col] = mx >= 200 && c[0] >= c[1] && c[1] >= c[2] - 10 && (mx - mn) / mx >= 0.45);
}
// 구운 그림은 화면 크기에 가깝게 굽고 거르지 않고(가장 가까운 점) 찍는다. 재어 보니(4배 느린 기기) 거르며 늘린 고리 한 장은 127㎲, 안 거른 한 장은 22㎲, 점 스물넷은 35㎲ 였고, 돌려 찍는 그림은 그 여섯 배였다 — 그래서 돌리지 않는다
var fxSc = 4, fxQ = 32;      // 지도 1px 이 화면 몇 px 인가 (V.drawFx 가 프레임마다 잰다) · 그 여덟 배의 어림 (알갱이 그림의 열쇠)
function mipOf(d) { return d <= 22 ? 16 : d <= 44 ? 32 : d <= 88 ? 64 : d <= 176 ? 128 : 256; }
// 고리: 굵기 네 가지(반지름에 견준 몫) × 크기 몇 가지를 색마다 한 장. 그릴 때 늘려 타원으로
var RINGW = [0.32, 0.18, 0.125, 0.085];
function ringSpr(col, cls, add, S) {
  var key = 'R' + cls + (add ? 'a' : 'n') + S + col, cv = SPR[key]; if (cv) return cv;
  var R = S * 0.4, w = Math.max(1.2, R * RINGW[cls]), c = c3(col), g; cv = sprC(S); g = cv.getContext('2d');
  function ring(r, lw, st) { g.beginPath(); g.arc(S / 2, S / 2, r, 0, 6.2832); g.lineWidth = lw; g.strokeStyle = st; g.stroke(); }
  if (add) { ring(R, w + S * 0.085, cA(c, 0.16)); ring(R, w, cA(tone(c, -0.32), 1)); ring(R - w * 0.08, w * 0.42, cA(c, 0.7)); }
  else { ring(R, w + Math.max(1.4, S * 0.034), INK6); ring(R, w, cA(c, 1)); ring(R - w * 0.2, w * 0.36, cA(tone(c, 0.6), 1)); }
  return (SPR[key] = cv);
}
function ringDraw(g, col, cx, cy, rx, ry, thick) {
  var q = (thick ? 2.4 : 1.5) / Math.max(0.5, rx), cls = q >= 0.25 ? 0 : q >= 0.15 ? 1 : q >= 0.105 ? 2 : 3, add = fxGlow && fxAdd(col), d = rx * 2.5 * fxSc;
  if (g.globalAlpha > 0.84) g.globalAlpha = 1;      // 거의 또렷하면 또렷하게 (옅게 찍는 그림은 훨씬 비싸다 — 부른 쪽이 알파를 다시 맞춘다)
  if (add) g.globalCompositeOperation = 'lighter';
  if (d > 300) {      // 큰 고리는 그림 한 장이 덮는 넓이가 커서(거의 빈 네모) 획으로 긋는다: 어두운 테 + 빛깔
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 6.2832);
    if (!add) { g.lineWidth = (thick ? 2.4 : 1.5) + 0.9; g.strokeStyle = INK6; g.stroke(); }
    g.lineWidth = thick ? 2.4 : 1.5; g.strokeStyle = col; g.stroke();
  } else g.drawImage(ringSpr(col, cls, add, mipOf(d)), cx - rx * 1.25, cy - ry * 1.25, rx * 2.5, ry * 2.5);
  if (add) g.globalCompositeOperation = 'source-over';
}
// 가는 고리 (기술의 마법진 · 점 고리 자리): 지금의 fillStyle 빛깔로 테 없는 한 줄. 작은 것은 구운 한 장(점 고리보다 싸다), 큰 것은 false 를 돌려 부른 쪽이 획으로 긋게 한다
var THINW = [0.11, 0.07, 0.045, 0.028];
function thinRing(g, cx, cy, rx, ry, w) {
  var d = rx * 2.2 * fxSc, col = g.fillStyle, q, cls, S, key, cv, c;
  if (d > 176 || typeof col !== 'string' || col.charAt(0) !== '#') return false;      // 반투명 빛깔(rgba)은 굽지 않는다 (옅기마다 한 장이 되지 않게)
  q = w / Math.max(0.5, rx); cls = q >= 0.09 ? 0 : q >= 0.057 ? 1 : q >= 0.036 ? 2 : 3; S = mipOf(d); key = 'E' + cls + S + col; cv = SPR[key];
  if (!cv) { cv = SPR[key] = sprC(S); c = cv.getContext('2d'); c.beginPath(); c.arc(S / 2, S / 2, S / 2.2, 0, 6.2832); c.lineWidth = Math.max(1.1, S / 2.2 * THINW[cls]); c.strokeStyle = col; c.stroke(); }
  g.drawImage(cv, cx - rx * 1.1, cy - ry * 1.1, rx * 2.2, ry * 2.2); return true;
}
// 충격 별: 네 갈래 큰 별 + 비스듬한 작은 별 + 흰 심
function starSpr(col, S) {
  var key = 'S' + S + col, cv = SPR[key]; if (cv) return cv;
  cv = sprC(S); var g = cv.getContext('2d'), c = c3(col); g.scale(S / 64, S / 64);
  function star(R, r, rot) { g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * 0.7854 + rot, q = i % 2 ? r : R; if (i) g.lineTo(32 + Math.cos(a) * q, 32 + Math.sin(a) * q); else g.moveTo(32 + Math.cos(a) * q, 32 + Math.sin(a) * q); } g.closePath(); }
  g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = INK6;
  star(15, 4.6, 0.7854); g.stroke(); star(28, 5.4, 0); g.stroke();
  star(15, 4.6, 0.7854); g.fillStyle = cA(tone(c, -0.12), 1); g.fill(); star(28, 5.4, 0); g.fillStyle = cA(c, 1); g.fill();
  star(15, 3.2, 0); g.fillStyle = '#ffffff'; g.fill();
  return (SPR[key] = cv);
}
function starDraw(g, col, cx, cy, r) { var k = 32 / 28 * r; g.drawImage(starSpr(col, mipOf(k * 2 * fxSc)), cx - k, cy - k, k * 2, k * 2); }
// 베기 호: 머리가 먼저 돌고 꼬리가 따라 지워지는 여섯 장면의 꼴을 한 번 셈해 두고(오른쪽을 보는 시계 방향 호), 그릴 때 방향만큼 돌려 세 번 채운다: 어두운 테 · 빛깔 · 흰 날. (돌려 찍는 그림보다 싸고 어느 방향이든 또렷하다)
var SLN = 6, SLG = [null, null];
function slashGeo(big) {
  var G = SLG[big ? 1 : 0], R = big ? 10 : 8, N = 9, fi; if (G) return G; G = SLG[big ? 1 : 0] = [];
  for (fi = 0; fi < SLN; fi++) {
    var f = (fi + 0.5) / SLN, head = Math.min(1, f * 2.4), tail = f > 0.4 ? (f - 0.4) / 0.6 : 0, TH = (big ? 3.6 : 2.8) * (1 - tail * 0.4);
    if (head - tail < 0.04) { G.push(null); continue; }
    var blade = function (u0, k0, k1, e) {      // u0 부터 머리까지, 바깥 반지름에서 두께의 k0 ~ k1 몫 사이 (e = 테의 너비)
      var P = [], j, u, a, th, r;
      for (j = 0; j <= N; j++) { u = u0 + (1 - u0) * j / N; a = (tail + (head - tail) * u) * 2.6 - 1.3; th = TH * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.5)), 0.75); r = R - th * k0 + e * Math.min(1, th / 0.7); P.push(Math.cos(a) * r, Math.sin(a) * r); }
      for (j = N; j >= 0; j--) { u = u0 + (1 - u0) * j / N; a = (tail + (head - tail) * u) * 2.6 - 1.3; th = TH * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.5)), 0.75) * (u0 ? Math.min(1, (u - u0) / 0.25) : 1); r = R - th * k1 - e * Math.min(1, th / 0.7); P.push(Math.cos(a) * r, Math.sin(a) * r); }
      return P;
    };
    G.push([blade(0, 0, 1, 0.45), blade(0, 0, 1, 0), blade(0.3, 0.1, 0.6, 0)]);
  }
  return G;
}
function polyRot(g, P, cx, cy, ca, sa, s) { var i, x, y; g.beginPath(); for (i = 0; i < P.length; i += 2) { x = P[i]; y = P[i + 1] * s; if (i) g.lineTo(cx + x * ca - y * sa, cy + x * sa + y * ca); else g.moveTo(cx + x * ca - y * sa, cy + x * sa + y * ca); } g.closePath(); }
function slashDraw(g, col, cx, cy, a, s, big, f) {
  var G = slashGeo(big)[Math.min(SLN - 1, Math.floor(f * SLN))], ca = Math.cos(a), sa = Math.sin(a); if (!G) return;
  s = s < 0 ? -1 : 1;
  polyRot(g, G[0], cx, cy, ca, sa, s); g.fillStyle = INK6; g.fill();
  polyRot(g, G[1], cx, cy, ca, sa, s); g.fillStyle = col; g.fill();
  polyRot(g, G[2], cx, cy, ca, sa, s); g.fillStyle = '#ffffff'; g.fill();
}
// 찌르기 줄기: 가는 꼬리에서 흰 촉으로 (연 꼴 셋: 어두운 테 · 빛깔 · 흰 촉)
function kite(g, x, y, ux, uy, L, m, hw) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + ux * m - uy * hw, y + uy * m + ux * hw); g.lineTo(x + ux * L, y + uy * L); g.lineTo(x + ux * m + uy * hw, y + uy * m - ux * hw); g.closePath(); }
function thrustDraw(g, col, x, y, ux, uy, L, hw) {
  kite(g, x - ux * 0.7, y - uy * 0.7, ux, uy, L + 1.4, L * 0.7 + 0.7, hw + 0.42); g.fillStyle = INK6; g.fill();
  kite(g, x, y, ux, uy, L, L * 0.7, hw); g.fillStyle = col; g.fill();
  kite(g, x + ux * L * 0.44, y + uy * L * 0.44, ux, uy, L * 0.53, L * 0.28, hw * 0.46); g.fillStyle = '#ffffff'; g.fill();
}
// 알갱이: 색 · 모양마다 여섯 칸짜리 한 줄 (칸 = 남은 시간의 단계: 갈수록 작아지고 옅어진다 — 크기와 옅기를 구워 두어 그릴 때는 늘리지도 알파를 바꾸지도 않는다). 화면 크기 그대로 구워 한 칸씩 찍는다.
// 모양: dot 둥근 점 · mote 빛 방울 · ember 불티 · spark 반짝임 · shard 조각 · leaf 잎 · puff 연기. 어두운 땅의 ember · spark 는 'lighter' 로 한데 모아 그린다
var PSN = 6;
function partArt(g, c, kind) {      // 20×20 칸에 한 알
  var i, a, q;
  function disc(x, y, r, st) { g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = st; g.fill(); }
  switch (kind) {
    case 'ember': disc(10, 10, 8.4, cA(c, 0.16)); disc(10, 10, 5.6, cA(c, 0.5)); disc(10, 10, 3.6, cA(c, 1)); disc(10, 10, 1.8, cA(tone(c, 0.75), 1)); break;
    case 'mote': disc(10, 10, 7.6, cA(c, 0.2)); disc(10, 10, 4.4, cA(c, 1)); disc(9, 9, 1.9, cA(tone(c, 0.7), 1)); break;
    case 'spark': g.beginPath(); for (i = 0; i < 8; i++) { a = i * 0.7854; q = i % 2 ? 2.2 : 9.4; if (i) g.lineTo(10 + Math.cos(a) * q, 10 + Math.sin(a) * q); else g.moveTo(10 + q, 10); } g.closePath(); g.fillStyle = cA(c, 1); g.fill(); disc(10, 10, 2.2, cA(tone(c, 0.8), 1)); break;
    case 'shard': case 'shard2': g.beginPath(); g.moveTo(4, 14.5); g.lineTo(8.6, 3.4); g.lineTo(16, 7.4); g.lineTo(11.4, 16.6); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 2.2; g.strokeStyle = INK6; g.stroke(); g.fillStyle = cA(c, 1); g.fill();
      g.beginPath(); g.moveTo(8.6, 3.4); g.lineTo(16, 7.4); g.lineTo(10.6, 9.4); g.closePath(); g.fillStyle = cA(tone(c, 0.5), 1); g.fill(); break;
    case 'leaf': case 'leaf2': g.beginPath(); g.moveTo(3.4, 16.6); g.quadraticCurveTo(3.4, 4.4, 16.4, 3.4); g.quadraticCurveTo(15.6, 15.6, 3.4, 16.6); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 1.8; g.strokeStyle = INK6; g.stroke(); g.fillStyle = cA(c, 1); g.fill();
      g.beginPath(); g.moveTo(5, 15); g.quadraticCurveTo(9, 9, 14.6, 5.2); g.lineWidth = 1; g.strokeStyle = cA(tone(c, 0.55), 1); g.stroke(); break;
    case 'puff': disc(10, 10.4, 8.4, cA(c, 0.26)); disc(8.6, 9, 5.4, cA(c, 0.34)); disc(12.4, 11.4, 4, cA(tone(c, 0.3), 0.3)); break;
    default: disc(10, 10, 6.3, INK6); disc(10, 10, 4.9, cA(c, 1)); disc(8.7, 8.7, 2, cA(tone(c, 0.6), 1));
  }
}
function partStrip(col, kind, s) {
  var key = 'P' + kind + s + '@' + fxQ + col, cv = SPR[key]; if (cv) return cv;
  var D = kind === 'ember' || kind === 'spark' ? s * 1.7 + 1.6 : s * 1.5 + 1.2, C = Math.ceil(D * 1.25 * fxSc) + 2, c = c3(col), flip = kind === 'shard2' || kind === 'leaf2', tc = document.createElement('canvas'), tg, g, i, pq, d, k;
  cv = sprC(C * PSN, C); g = cv.getContext('2d'); tc.width = tc.height = C; tg = tc.getContext('2d');
  for (i = 0; i < PSN; i++) {      // 한 칸을 따로 그려 그 칸의 옅기로 옮긴다 (겹친 테와 몸이 함께 옅어지게)
    pq = 1 - (i + 0.5) / PSN; d = D * (0.55 + 0.7 * pq) * fxSc; k = d / 20;
    tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, C, C); tg.setTransform(flip ? -k : k, 0, 0, k, (C - d) / 2 + (flip ? d : 0), (C - d) / 2); partArt(tg, c, kind);
    g.globalAlpha = Math.min(1, pq * 1.6); g.drawImage(tc, i * C, 0);
  }
  cv._c = C; cv._q = fxQ; cv._col = col; cv._k = kind; cv._s = s; cv._w = C / fxSc;
  return (SPR[key] = cv);
}
// 알갱이의 모양 고르기 (V.burst · skfx 의 c.spray 가 부른다 · crowd = 지금 떠 있는 알갱이 수): 위로 오르면 불티 · 빛 방울, 불 빛깔은 불티와 반짝임, 무거운 조각은 모난 조각, 풀빛은 잎, 어두운 빛은 연기
function partKind(col, o, i, crowd) {
  if (!fxSm()) return 0;
  if (crowd >= 150 || (crowd >= 72 && i % 3)) return 0;      // 이미 붐비면(또는 「효과: 가볍게」) 새 알갱이는 값싼 점으로: 모양 있는 알갱이는 한 프레임에 백 남짓까지
  if (o && o.kind) return o.kind;
  var add = fxGlow && fxAdd(col), c = c3(col), gv = o && o.grav != null ? o.grav : 30;
  if (gv < 0) return fxAdd(col) ? 'ember' : 'mote';
  if (add) return i % 3 === 2 ? 'spark' : 'ember';
  if (c[1] > c[0] + 24 && c[1] > c[2] + 24 && gv < 60) return i & 1 ? 'leaf' : 'leaf2';
  if (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 < 96) return 'puff';
  if (gv >= 60 || (o && o.size >= 2)) return i & 1 ? 'shard' : 'shard2';
  return 'dot';
}
// 발밑 표식 (보스 룬 고리 · 정예 고리 · 고른 유닛의 금빛 고리 · 등급 고리 · 시전 마법진): 눕힌 타원을 화면 크기 그대로 구워 한 장으로 찍는다 (돌리지 않는다 — 도는 것은 값싼 이빨 · 점으로 따로)
function decalSpr(kind, col, W, H) {
  var key = 'D' + kind + W + 'x' + H + col, cv = SPR[key]; if (cv) return cv;
  var c = c3(col), g, i, a, h = 64, L = cA(tone(c, 0.6), 1);
  cv = sprC(W, H); g = cv.getContext('2d'); g.scale(W / 128, H / 128); g.lineJoin = 'round';
  function ring(r, lw, st, dash) { g.beginPath(); g.arc(h, h, r, 0, 6.2832); g.lineWidth = lw; g.strokeStyle = st; if (dash) g.setLineDash(dash); g.stroke(); if (dash) g.setLineDash([]); }
  function disc(x, y, r, st) { g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = st; g.fill(); }
  switch (kind) {
    case 'boss': disc(h, h, 55, cA(c, 0.17)); ring(56, 6.4, INK6); ring(56, 3.6, cA(c, 1)); ring(57, 1.2, L); ring(41, 1.6, cA(c, 0.85)); break;      // 룬 이빨은 bossTeeth 가 돌려 그린다
    case 'elite':
      ring(54, 9, INK6, [33.4, 9]); ring(54, 5.6, cA(c, 1), [33.4, 9]); ring(43, 2.6, 'rgba(255,154,60,.95)');
      for (i = 0; i < 8; i++) { a = i * 0.7854 + 0.05; g.save(); g.translate(h + Math.cos(a) * 54, h + Math.sin(a) * 54); g.rotate(a + 0.7854); g.fillStyle = '#fff0b0'; g.fillRect(-3, -3, 6, 6); g.restore(); }
      break;
    case 'sel':
      ring(53, 12.4, INK6); ring(53, 8.4, cA(c, 1)); ring(50, 1.8, cA(tone(c, -0.3), 1));
      for (i = 0; i < 2; i++) { g.beginPath(); g.arc(h, h, 55.4, i * 3.1416 + 3.5, i * 3.1416 + 4.9); g.lineWidth = 2.6; g.strokeStyle = L; g.lineCap = 'round'; g.stroke(); }
      for (i = 0; i < 4; i++) { a = i * 1.5708 + 0.7854; disc(h + Math.cos(a) * 53, h + Math.sin(a) * 53, 7, 'rgba(27,22,38,.8)'); disc(h + Math.cos(a) * 53, h + Math.sin(a) * 53, 4.8, '#fff6d0'); }
      break;
    case 'cast':
      ring(54, 3.4, cA(c, 1), [11, 6]); ring(40, 2, cA(c, 0.8), [5, 7]);
      for (i = 0; i < 4; i++) { a = i * 1.5708; g.save(); g.translate(h + Math.cos(a) * 47, h + Math.sin(a) * 47); g.rotate(a + 0.7854); g.fillStyle = L; g.fillRect(-3, -3, 6, 6); g.restore(); }
      break;
    default: ring(55, 6, INK6); ring(55, 3.4, cA(c, 1)); ring(56, 1.1, L);      // 'grade': 등급 빛깔의 가는 고리
  }
  return (SPR[key] = cv);
}
// rx · ry = 고리(그림의 56/64 자리)의 반지름. qz = 크기가 움직이는 표식(커지는 마법진)은 크기를 단계로 어림해 굽는 장수를 줄인다. 유닛을 그리는 동안은 거르기가 켜져 있어 잠깐 끈다
function decalDraw(g, kind, col, cx, cy, rx, ry, qz) {
  var w = rx * 2.2857, hh = ry * 2.2857, W = w * fxSc, s0 = g.imageSmoothingEnabled, s;
  W = Math.max(8, qz ? Math.round(Math.pow(2, Math.ceil(Math.log(W) / 0.17329) * 0.25)) : Math.round(W));
  s = decalSpr(kind, col, W, Math.max(4, Math.round(W * ry / rx)));
  if (s0) g.imageSmoothingEnabled = false;
  g.drawImage(s, cx - w / 2, cy - hh / 2, w, hh);
  if (s0) g.imageSmoothingEnabled = true;
}
// 보스 고리의 룬 이빨 여덟 (한 길, 한 번 채움) + 사이의 밝은 점 여덟: 고리를 따라 천천히 돈다
function bossTeeth(g, col, cx, cy, rx, ry, rot) {
  var i, a, ca, sa, kx = rx / 56, ky = ry / 56, d = Math.max(0.5, rx * 0.045);
  g.beginPath();
  for (i = 0; i < 8; i++) { a = rot + i * 0.7854; ca = Math.cos(a); sa = Math.sin(a); g.moveTo(cx + (53 * ca + 4.6 * sa) * kx, cy + (53 * sa - 4.6 * ca) * ky); g.lineTo(cx + 43.6 * ca * kx, cy + 43.6 * sa * ky); g.lineTo(cx + (53 * ca - 4.6 * sa) * kx, cy + (53 * sa + 4.6 * ca) * ky); g.closePath(); }
  g.fillStyle = col; g.fill();
  g.fillStyle = '#fff6d0'; for (i = 0; i < 8; i++) { a = rot + i * 0.7854 + 0.3927; g.fillRect(cx + Math.cos(a) * 48 * kx - d / 2, cy + Math.sin(a) * 48 * ky - d / 2, d, d); }
}
// 고리를 따라 도는 작은 점 n 개 (지금의 fillStyle)
function orbitDots(g, cx, cy, rx, ry, a, n, s) { for (var i = 0; i < n; i++) { var q = a + i * 6.2832 / n; g.fillRect(cx + Math.cos(q) * rx - s / 2, cy + Math.sin(q) * ry - s / 2, s, s); } }
// 물든 그림(한 빛깔)을 한 픽셀 부풀린 테 한 장: 윤곽을 네 번 그리던 것을 한 번에 (그 물든 그림에 붙여 둔다)
function rimOf(tc) {
  if (tc._rim) return tc._rim;
  var m = Math.max(1, Math.round(tc.width / lwOf(tc))), W = tc.width + m * 2, cv = document.createElement('canvas'), g; cv.width = cv.height = W; g = cv.getContext('2d');
  g.drawImage(tc, 0, m); g.drawImage(tc, m * 2, m); g.drawImage(tc, m, 0); g.drawImage(tc, m, m * 2);
  cv.lw = lwOf(tc) + 2; return (tc._rim = cv);
}
// 몸의 생기: 발밑을 축으로 한 가로 · 세로 배율 (숨 · 걸음 · 내려앉기 · 달려들기 · 맞음). 같은 그림을 같은 한 번의 drawImage 로 그리고 그릴 네모만 바뀐다. slow = 보스 · 큰 몸의 느린 숨
var LVX = 1, LVY = 1;
function liveOf(v, t, fly, slow) {
  var sx = 1, sy = 1, q, e;
  if (v.t < 1) { v.lvM = 1; if (!fly) { q = Math.sin(v.t * Math.PI); sy += 0.05 * q; sx -= 0.03 * q; } }      // 발을 떼면 길어지고
  else if (v.lvM) { v.lvM = 0; v.lvT = t; }
  if (v.lvT != null && !fly) { e = t - v.lvT; if (e < 0.32 && e >= 0) { q = Math.exp(-e * 15) * Math.cos(e * 21) * (slow ? 0.07 : 0.11); sy -= q; sx += q * 0.7; } else v.lvT = null; }      // 내려앉으며 눌렸다 되튄다
  if (v.lunge) { q = Math.sin(Math.min(1, v.lunge.t) * Math.PI); if (Math.abs(v.lunge.dx) >= Math.abs(v.lunge.dy)) { sx += 0.12 * q; sy -= 0.06 * q; } else { sy += 0.1 * q; sx -= 0.05 * q; } }      // 달려드는 쪽으로 늘어난다
  else if (v.hit && v.hit.t > 0) { q = Math.sin(Math.min(1, v.hit.t) * Math.PI); sy -= 0.12 * q; sx += 0.08 * q; }      // 맞으면 잠깐 납작
  else if (v.t >= 1 && !fly) { q = Math.sin(t * (slow ? 1.3 : 2.4) + v.bob * 2); sy += (slow ? 0.03 : 0.025) * q; sx -= (slow ? 0.018 : 0.015) * q; }      // 숨
  LVX = sx; LVY = sy;
}
// 픽셀 선: 지도 좌표의 사각형으로 찍는다 (캔버스 선은 번져서 픽셀 그림과 결이 달랐다) · 2.15.0: 새 그림 모드의 비스듬한 선은 매끈한 한 획 (사각형 수십 개 대신 stroke 한 번)
function pxLine(g, x0, y0, x1, y1, w) {
  if (fxSm() && Math.abs(x1 - x0) > 0.5 && Math.abs(y1 - y0) > 0.5) { w = w || 1; g.beginPath(); g.moveTo(x0 + w / 2, y0 + w / 2); g.lineTo(x1 + w / 2, y1 + w / 2); g.lineWidth = w; g.lineCap = 'round'; g.strokeStyle = g.fillStyle; g.stroke(); return; }
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); w = w || 1;
  if (x0 === x1) { g.fillRect(x0, Math.min(y0, y1), w, Math.abs(y1 - y0) + w); return; }
  if (y0 === y1) { g.fillRect(Math.min(x0, x1), y0, Math.abs(x1 - x0) + w, w); return; }
  var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy, n = 0, e2;
  while (n++ < 160) {
    g.fillRect(x0, y0, w, w);
    if (x0 === x1 && y0 === y1) break;
    e2 = 2 * err;
    if (e2 > -dy) { err -= dy; x0 += sx; }
    if (e2 < dx) { err += dx; y0 += sy; }
  }
}
DS.VX = { pxLine: pxLine, hexA: hexA, FXC: FXC, boltPts: boltPts, sm: fxSm, ring: ringDraw, star: starDraw, thin: thinRing, pkind: partKind, decal: decalSpr, decalDraw: decalDraw, stat: function () { return { n: sprN, area: sprA, scale: fxSc, keys: Object.keys(SPR) }; } };      // 2.7 기술 연출 틀(skfx.js)이 빌려 쓴다
function drawShape(g, p, f, time) {
  var cx = p.x * 16 + 8, cy = p.y * 16 + 8, i, j, q, a, r, w, x, y;
  switch (p.k) {
    case 'slash':      // 초승달 호: 머리가 먼저 돌고 꼬리가 따라 지워진다
      if (fxSm()) {      // 2.15.0: 매끈한 호 (여섯 장면 가운데 하나 · 세 번 채움)
        if (f > 0.75) g.globalAlpha = (1 - f) / 0.25; slashDraw(g, p.c, cx - Math.cos(p.a) * 5, cy - 1 - Math.sin(p.a) * 5, p.a, p.s, p.big, f); g.globalAlpha = 1;
        break;
      }
      var R = p.big ? 10 : 8, N = p.big ? 16 : 12, head = Math.min(1, f * 2.4), tail = f > 0.4 ? (f - 0.4) / 0.6 : 0;
      x = cx - Math.cos(p.a) * 5; y = cy - 1 - Math.sin(p.a) * 5;
      for (j = 0; j <= N; j++) {
        q = j / N; if (q > head || q < tail) continue;
        a = p.a + p.s * (q * 2.6 - 1.3); w = q > 0.2 && q < 0.85 ? 2 : 1;
        g.fillStyle = q > head - 0.25 ? '#ffffff' : p.c;
        g.fillRect(Math.round(x + Math.cos(a) * R - w / 2), Math.round(y + Math.sin(a) * R * 0.85 - w / 2), w, w);
        if (p.big && w === 2) g.fillRect(Math.round(x + Math.cos(a) * (R - 3)), Math.round(y + Math.sin(a) * (R - 3) * 0.85), 1, 1);
      }
      break;
    case 'thrust':
      var ux = Math.cos(p.a), uy = Math.sin(p.a), h = Math.min(1, f * 3), tl = f > 0.35 ? (f - 0.35) / 0.65 : 0;
      if (fxSm()) {      // 2.15.0: 매끈한 줄기 (연 꼴 셋)
        var tL = 15 * h - 14 * tl; if (tL < 0.6) break;
        thrustDraw(g, p.c, cx - ux * (11 - 14 * tl), cy - 2 - uy * (11 - 14 * tl), ux, uy, tL, p.big ? 1.25 : 0.9);
        break;
      }
      g.fillStyle = p.c; pxLine(g, cx - ux * (11 - 14 * tl), cy - 2 - uy * (11 - 14 * tl), cx - ux * (11 - 15 * h), cy - 2 - uy * (11 - 15 * h), p.big ? 2 : 1);
      g.fillStyle = '#ffffff'; g.fillRect(Math.round(cx - ux * (11 - 15 * h)) - 1, Math.round(cy - 2 - uy * (11 - 15 * h)) - 1, 2, 2);
      break;
    case 'impact':
      if (fxSm()) { g.globalAlpha = 1 - f * f; starDraw(g, p.c, cx, cy - 1, (2.6 + f * (p.r || 5)) * (f < 0.2 ? 0.7 + f * 1.5 : 1)); g.globalAlpha = 1; break; }      // 2.15.0: 구운 별 한 장
      r = Math.round(2 + f * (p.r || 5)); cy -= 1; g.globalAlpha = 1 - f * f; g.fillStyle = p.c;
      g.fillRect(cx - r, cy, r * 2 + 1, 1); g.fillRect(cx, cy - r, 1, r * 2 + 1);
      j = Math.round(r * 0.6); g.fillRect(cx - j, cy - j, 1, 1); g.fillRect(cx + j, cy - j, 1, 1); g.fillRect(cx - j, cy + j, 1, 1); g.fillRect(cx + j, cy + j, 1, 1);
      if (f < 0.4) { g.fillStyle = '#ffffff'; g.fillRect(cx - 1, cy - 1, 3, 3); }
      g.globalAlpha = 1;
      break;
    case 'bolt':
      g.globalAlpha = (f < 0.55 ? 1 : (1 - f) / 0.45) * (Math.floor(f * 9) % 3 === 1 ? 0.45 : 1);
      if (fxSm()) {      // 한 길로 두 번 긋는다: 노란 몸 · 흰 심 (번개는 빛이라 어두운 테를 두르지 않는다)
        g.beginPath(); g.moveTo(p.pts[0][0] + 0.5, p.pts[0][1] + 0.5); for (i = 1; i < p.pts.length; i++) g.lineTo(p.pts[i][0] + 0.5, p.pts[i][1] + 0.5);
        g.lineJoin = 'miter'; g.lineCap = 'round'; g.lineWidth = 3.6; g.strokeStyle = '#ffe76a'; g.stroke(); g.lineWidth = 1.3; g.strokeStyle = '#ffffff'; g.stroke();
        g.globalAlpha = 1; break;
      }
      for (j = 0; j < 2; j++) {
        g.fillStyle = j ? '#ffffff' : '#ffe76a';
        for (i = 1; i < p.pts.length; i++) pxLine(g, p.pts[i - 1][0] - (j ? 0 : 1), p.pts[i - 1][1], p.pts[i][0] - (j ? 0 : 1), p.pts[i][1], j ? 1 : 3);
      }
      g.globalAlpha = 1;
      break;
    case 'pillar':
      w = Math.max(1, Math.round(7 * (1 - f))); g.globalAlpha = 0.7 * (1 - f * 0.5); g.fillStyle = '#fff6c8';
      g.fillRect(cx - w, cy - 72, w * 2, 78);
      g.fillStyle = '#ffffff'; g.globalAlpha = 1 - f * 0.4; r = Math.max(1, w - 3);
      g.fillRect(cx - r, cy - 72, r * 2, 78); g.fillRect(cx - w - 2, cy + 5, w * 2 + 4, 1);
      g.globalAlpha = 1;
      break;
    case 'meteor':
      x = cx + 34 * (1 - f); y = cy - 70 * (1 - f);
      for (j = 4; j >= 1; j--) { g.fillStyle = j > 2 ? '#d9442b' : '#ff9a3c'; w = 4 - (j >> 1); g.fillRect(Math.round(x + j * 4), Math.round(y - j * 8), w, w); }
      g.fillStyle = '#7a1f1f'; g.fillRect(Math.round(x) - 3, Math.round(y) - 3, 6, 6); g.fillStyle = '#ffd75e'; g.fillRect(Math.round(x) - 2, Math.round(y) - 1, 3, 3);
      break;
    case 'flame':      // 불기둥: 세 갈래 불꽃이 넘실거리다 잦아든다
      for (j = 0; j < 3; j++) {
        var hh = Math.round((7 + 4 * Math.sin(time * 22 + j * 2.1 + p.x)) * (1 - f * f) * (j === 1 ? 1.3 : 1)), bx = cx - 5 + j * 4;
        for (i = 0; i < hh; i++) { w = Math.max(1, Math.round((j === 1 ? 4 : 3) * (1 - i / hh))); g.fillStyle = i < hh * 0.35 ? '#ffd75e' : i < hh * 0.7 ? '#ff9a3c' : '#d9442b'; g.fillRect(bx - (w >> 1) + 1, cy + 5 - i, w, 1); }
      }
      break;
    case 'loot':      // 전리품: 0~.22 튀어 오름 · ~.8 내려앉아 반짝임(빛기둥) · 끝에 떠오르며 사라짐
      var lx = cx + p.dx * Math.min(1, f / 0.22), up = f < 0.22 ? Math.sin(f / 0.22 * Math.PI) * 14 : f < 0.8 ? Math.abs(Math.sin(time * 4 + p.x)) * 1.5 : (f - 0.8) / 0.2 * 10, ly = cy + 3 - up, la = f < 0.8 ? 1 : 1 - (f - 0.8) / 0.2;
      if (p.gr >= 3 && f > 0.15) {      // 빛기둥
        var bh = p.bigL ? 80 : p.gr >= 4 ? 52 : 34, bw = p.bigL ? 3 : p.gr >= 4 ? 2 : 1, ba = Math.min(1, (f - 0.15) * 6) * la;
        for (i = 0; i < bh; i += 2) { g.globalAlpha = ba * (1 - i / bh) * (p.bigL ? 0.75 : 0.55); g.fillStyle = i < 6 ? '#ffffff' : p.c; g.fillRect(Math.round(lx) - bw, Math.round(cy + 6 - i), bw * 2, 2); }
        if (p.gr >= 4) for (j = 0; j < (p.bigL ? 6 : 3); j++) { q = (time * 0.9 + j / (p.bigL ? 6 : 3)) % 1; g.globalAlpha = ba * (1 - q); g.fillStyle = j % 2 ? '#ffffff' : p.c; g.fillRect(Math.round(lx + Math.sin(time * 5 + j * 2) * (4 + bw)), Math.round(cy + 4 - q * bh * 0.8), 1, 1); }
      }
      g.globalAlpha = la * 0.35; g.fillStyle = '#000000'; g.fillRect(Math.round(lx) - 4, Math.round(cy) + 6, 8, 1);
      g.globalAlpha = la;
      if (p.cv) g.drawImage(p.cv, Math.round(lx) - 7, Math.round(ly) - 11, 14, 14);
      else { g.fillStyle = '#1b1626'; g.fillRect(Math.round(lx) - 3, Math.round(ly) - 5, 6, 6); g.fillStyle = p.c; g.fillRect(Math.round(lx) - 2, Math.round(ly) - 4, 4, 4); }
      if (p.gr >= 3 && f > 0.22 && f < 0.8 && Math.sin(time * 7 + p.x) > 0.6) { g.fillStyle = '#ffffff'; g.fillRect(Math.round(lx) + 4, Math.round(ly) - 10, 1, 1); g.fillRect(Math.round(lx) + 3, Math.round(ly) - 11, 3, 1); g.fillRect(Math.round(lx) + 4, Math.round(ly) - 12, 1, 3); }
      g.globalAlpha = 1;
      break;
    case 'sigil':      // 2.2.5 법사의 필살기: 도는 마법진 (점 고리 + 마주 도는 빛 여섯)
      r = (p.r || 18) * (0.55 + 0.45 * Math.min(1, f * 3)); g.globalAlpha = f < 0.7 ? 0.9 : (1 - f) / 0.3 * 0.9; g.fillStyle = p.c;
      if (fxSm()) { decalDraw(g, 'cast', p.c, cx, cy + 2, r, r * 0.55, 1); decalDraw(g, 'grade', p.c, cx, cy + 2, r * 0.66, r * 0.66 * 0.55, 1); g.fillStyle = '#ffffff'; orbitDots(g, cx, cy + 2, r * 0.83, r * 0.83 * 0.55, -time * 2.6, 6, 1); g.globalAlpha = 1; break; }      // 2.15.0: 구운 마법진 두 장 + 마주 도는 빛 여섯
      for (j = 0; j < 28; j++) { a = j / 28 * 6.2832 + time * 2.6; g.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + 2 + Math.sin(a) * r * 0.55), 1, 1); }
      for (j = 0; j < 18; j++) { a = j / 18 * 6.2832 - time * 3.4; g.fillRect(Math.round(cx + Math.cos(a) * r * 0.66), Math.round(cy + 2 + Math.sin(a) * r * 0.66 * 0.55), 1, 1); }
      g.fillStyle = '#ffffff'; for (j = 0; j < 6; j++) { a = j / 6 * 6.2832 + time * 4; g.fillRect(Math.round(cx + Math.cos(a) * r * 0.83) - 1, Math.round(cy + 2 + Math.sin(a) * r * 0.83 * 0.55) - 1, 2, 2); }
      g.globalAlpha = 1;
      break;
    case 'soul':
      y = Math.round(cy - 6 - f * 16); x = cx + Math.round(Math.sin(f * 9) * 2); g.globalAlpha = (1 - f) * 0.9; g.fillStyle = p.c;
      g.fillRect(x - 1, y - 2, 3, 3); g.fillRect(x, y + 1, 1, 2); g.fillStyle = '#ffffff'; g.fillRect(x, y - 1, 1, 1);
      g.globalAlpha = 1;
      break;
  }
}
// 새로 맞은 수치는 원래 자리에 남기고, 그 자리를 덮는 앞선 수치만 띄운다.
// 움직임이 달라져도 아래로 튀지 않게 한 번 벌린 간격을 유지한다.
function drawFloatNum(v, g, i, p, x, y, sc, col) {
  var mid = y + sc * 2.5, preview = v.skillPreview && p.ult;
  p.numW = (4 * p.text.length + 1) * sc; p.numH = 7 * sc;
  if (p.strikes) { p.numH+=10; p.numW=Math.max(p.numW,21); }
  // 짧은 시연 창에서도 마지막 타수와 합계를 함께 남긴다. 화면이 흔들릴 때를 위해 두 픽셀 비운다.
  var top = v.cam.y + v.inset.top / v.k + p.numH / 2 + (preview ? 2 : 0), limit = Math.max(top, mid - 36);
  var left = v.cam.x + p.numW / 2, right = v.cam.x + v.W / v.k - p.numW / 2;
  var cx = x + (p.numSlide || 0), cy = mid - (p.numLift || 0);
  if (v.placeNumber) {
    v.placeNumber(i, p, x, mid, left, right, limit);
    cx = p.numX; cy = p.numY;
  } else if ((preview || mid >= top - 16) && x >= v.cam.x && x <= v.cam.x + v.W / v.k) {
    // 위쪽 판 바로 아래에서만 옆으로 자리를 내준다.
    cy = Math.max(limit, cy); cx = Math.max(left, Math.min(right, cx));
    for (var j = v.floats.length - 1; j > i; j--) {
      var q = v.floats[j]; if (!q.numW || q.t >= q.life * .7) continue;
      var dy = (p.numH + q.numH) / 2 + 1, dx = (p.numW + q.numW) / 2 + 1;
      if (Math.abs(cx - q.numX) >= dx || Math.abs(cy - q.numY) >= dy) continue;
      if (q.numY - dy >= limit) cy = q.numY - dy;
      else if (q.numX - dx >= left && (cx <= q.numX || q.numX + dx > right)) cx = q.numX - dx;
      else if (q.numX + dx <= right) cx = q.numX + dx;
    }
  }
  p.numX = cx; p.numY = cy; p.numSlide = cx - x; p.numLift = Math.max(0, mid - cy);
  // 숫자 자리는 다른 타격과 함께 정하고 큰 그림 위에 한 번만 쓴다.
  if (p.ult) {
    p.numInk = col; p.numScale = sc; p.numAlpha = g.globalAlpha;
    (v.ultNums || (v.ultNums = [])).push(p);
    return;
  }
  drawNum(g, p.text, cx, cy - sc * 2.5, sc, col, p.out || '#1b1626', p.ow || 0);
}
V.drawFx = function (g, dt) {
  fxLow = !!this.lowFx && !(DS.gfxOpt || {}).force;
  var i, p, f, sm = fxSm();      // 2.15.0: 새 그림 모드는 구운 그림으로 (아래 sm 갈래) · 픽셀 모드와 느린 기기는 옛 사각형 그대로
  fxGlow = !!(DARK[this.theme] || HOT[this.theme]); if (sm) { fxSc = g.getTransform().a || 4; fxQ = Math.round(fxSc * 8); }      // 구운 그림은 화면 크기에 맞춰 (거르지 않고 찍는다)
  for (i = this.rings.length - 1; i >= 0; i--) {
    p = this.rings[i]; p.t += dt; f = p.t / p.dur;
    if (f >= 1) { this.rings.splice(i, 1); continue; }
    if (f < 0) continue;
    var r = p.inv ? p.r * (1 - f) + 2 : p.r * f + 2, cx = p.x * 16 + 8, cy = p.y * 16 + 8 - (p.rise ? f * 10 : 0), rn = p.r > 14 ? 28 : 16, rw = p.w || 1;      // 2.2.5: 큰 고리는 점이 촘촘하고 두껍게(w)
    g.globalAlpha = 1 - f; g.fillStyle = p.c;
    if (sm) { g.globalAlpha = f < 0.5 ? 1 : (1 - f) * 2; ringDraw(g, p.c, cx, cy, r, r * 0.6, rw > 1); continue; }      // 또렷하게 퍼지다 끝에서 빨리 사라진다 (옅은 그림은 값이 두 배 넘게 든다)
    for (var a = 0; a < rn; a++) g.fillRect(Math.round(cx + Math.cos(a / rn * Math.PI * 2) * r - (rw - 1) / 2), Math.round(cy + Math.sin(a / rn * Math.PI * 2) * r * 0.6 - (rw - 1) / 2), rw, rw);
  }
  g.globalAlpha = 1;
  for (i = this.shapes.length - 1; i >= 0; i--) {
    p = this.shapes[i]; p.t += dt; f = p.t / p.dur;
    if (f >= 1) { this.shapes.splice(i, 1); if (p.end) p.end.call(this, p); continue; }
    if (f < 0) continue;      // 2.2.5: 늦게 시작하는 모양 (연타 · 잇단 충격)
    drawShape(g, p, f, this.time);
  }
  for (i = this.lines.length - 1; i >= 0; i--) {
    p = this.lines[i]; p.t += dt;
    if (p.t >= p.life) { this.lines.splice(i, 1); continue; }
    g.fillStyle = p.c; g.globalAlpha = 1 - p.t / p.life * 0.6;
    if (sm) {      // 2.15.0: 선 하나는 어두운 테 + 빛깔, 두 획 (꺾인 번개도 한 길로)
      var lw = p.w || 1, lo = lw / 2, lq;
      g.beginPath(); g.moveTo(p.x0 + lo, p.y0 + lo);
      if (p.zig) for (lq = 1; lq <= 5; lq++) g.lineTo((lq === 5 ? p.x1 : p.x0 + (p.x1 - p.x0) * lq / 5 + (lq % 2 ? 4 : -4)) + lo, p.y0 + (p.y1 - p.y0) * lq / 5 + lo); else g.lineTo(p.x1 + lo, p.y1 + lo);
      g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = lw + 1.2; g.strokeStyle = INK6; g.stroke(); g.lineWidth = lw; g.strokeStyle = p.c; g.stroke();
      continue;
    }
    if (p.zig) {
      var zx = p.x0, zy = p.y0, nx, ny;
      for (var z = 1; z <= 5; z++) { nx = z === 5 ? p.x1 : p.x0 + (p.x1 - p.x0) * z / 5 + (z % 2 ? 4 : -4); ny = p.y0 + (p.y1 - p.y0) * z / 5; pxLine(g, zx, zy, nx, ny, p.w || 1); zx = nx; zy = ny; }
    } else pxLine(g, p.x0, p.y0, p.x1, p.y1, p.w || 1);
  }
  g.globalAlpha = 1;
  for (i = this.projs.length - 1; i >= 0; i--) {
    p = this.projs[i]; p.t += dt * (this.spdV || 1); var pf = p.t / p.dur;
    if (pf >= 1) { this.projs.splice(i, 1); continue; }
    if (p.hf) continue;      // hitfx.js 가 그린다
    var x = p.x0 + (p.x1 - p.x0) * pf, y = p.y0 + (p.y1 - p.y0) * pf;
    if (p.arrow) {      // 날아가는 화살: 살대와 흰 촉
      var ux = p.x1 - p.x0, uy = p.y1 - p.y0, ul = Math.sqrt(ux * ux + uy * uy) || 1;
      g.fillStyle = '#a8754a'; pxLine(g, x - ux / ul * 5, y - uy / ul * 5, x, y, 1);
      g.fillStyle = '#ffffff'; g.fillRect(Math.round(x), Math.round(y), 1, 1); g.fillStyle = '#f1ead9'; g.fillRect(Math.round(x - ux / ul * 5), Math.round(y - uy / ul * 5), 1, 1);
    } else if (sm) { var os = partStrip(p.c, 'dot', 3), ow = os._w; g.drawImage(os, 0, 0, os._c, os._c, x - ow / 2, y - ow / 2, ow, ow); }      // 2.15.0: 둥근 알 한 장
    else { g.fillStyle = p.c; g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4); g.fillStyle = '#fff'; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2); }
  }
  if (this.hfx) this.hfDraw(g, dt, 1);      // 평타 (알갱이와 피해 숫자는 이 위에)
  var pl = this.parts, pool = this.pfree || (this.pfree = []);
  for (i = pl.length - 1; i >= 0; i--) {
    p = pl[i]; p.t += dt;
    if (p.t >= p.life) { pl[i] = pl[pl.length - 1]; pl.pop(); if (pool.length < PMAX) pool.push(p); continue; }      // 2.2.5: 끝에 것을 이 자리로 (splice 없이) · 다 쓴 것은 모아 둔다
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (sm && p.k) {      // 2.15.0: 모양 있는 알갱이 — 남은 시간의 단계에 맞는 칸 하나 (크기와 옅기는 구워져 있다). 불티 · 반짝임은 모아 두었다가 아래에서 'lighter' 로 한꺼번에
      if (p.k.facet != null) {
        if (!this.calmN && !this.lite) DS.ultfx.drawContact(g, p);
        continue;
      }
      var pi = (p.t / p.life * PSN) | 0, ps;
      if (pi >= PSN - 2) { ps = p.s * 0.4 + 0.5; g.globalAlpha = pi === PSN - 2 ? 0.4 : 0.14; g.fillStyle = p.c; g.fillRect(p.x + p.s / 2 - ps / 2, p.y + p.s / 2 - ps / 2, ps, ps); g.globalAlpha = 1; continue; }      // 꺼져 가는 마지막 두 단계는 작고 옅어 모양이 보이지 않는다: 값싼 점 하나로
      ps = p.st; if (!ps || ps._q !== fxQ || ps._col !== p.c || ps._k !== p.k || ps._s !== p.s) ps = p.st = partStrip(p.c, p.k, p.s);
      if (fxGlow && (p.k === 'ember' || p.k === 'spark')) { addL.push(p); continue; }
      g.drawImage(ps, pi * ps._c, 0, ps._c, ps._c, p.x + p.s / 2 - ps._w / 2, p.y + p.s / 2 - ps._w / 2, ps._w, ps._w); continue;
    }
    g.globalAlpha = Math.min(1, (1 - p.t / p.life) * 1.6); g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
  }
  if (addL.length) {
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < addL.length; i++) { p = addL[i]; var as = p.st; g.drawImage(as, ((p.t / p.life * PSN) | 0) * as._c, 0, as._c, as._c, p.x + p.s / 2 - as._w / 2, p.y + p.s / 2 - as._w / 2, as._w, as._w); }
    g.globalCompositeOperation = 'source-over'; addL.length = 0;
  }
  g.globalAlpha = 1;
  if (this.luxs && this.luxs.length) this.drawLux(g, dt);      // 4.1.0 고급: 별 반짝임 (숫자 아래)
  // 피해 숫자 (지도 좌표, 픽셀 숫자) — 뜨는 순간 한 치수 크게 튀었다가 제 크기로
  for (i = this.floats.length - 1; i >= 0; i--) {
    p = this.floats[i];
    if (p.delay > 0) { p.delay -= dt; continue; }
    p.t += dt;
    if (p.t >= p.life) { this.floats.splice(i, 1); continue; }
    if (!p.num) continue;
    if (p.s) {      // r26 숫자 v2: 크게 튀었다가(0.1초) 제 크기로 · 빠르게 솟고 천천히 흐른다 · 옆으로 살짝 (vx) · 끝 30% 에서 흐려진다
      var a = p.t, L = p.life, base = p.s * 0.9, pk = (p.pk || p.s) * 0.9, q = a < 0.1 ? (1 - a / 0.1) : 0, sc = this.calmN ? base : base + (pk - base) * q * q;
      var rise = p.slow ? Math.min(1, a / 0.6) * 9 + a * 3 : (1 - Math.pow(1 - Math.min(1, a / 0.35), 3)) * 11 + Math.max(0, a - 0.35) * 5;
      var fx = p.x + (this.calmN ? 0 : p.vx * Math.min(a, 0.35));
      g.globalAlpha = a > L * 0.7 ? Math.max(0, (L - a) / (L * 0.3)) : 1;
      drawFloatNum(this, g, i, p, Math.round(fx * 2) / 2, Math.round((p.y - 6 - rise) * 2) / 2 - (sc - base) * 2.5, sc, a < 0.05 && p.big ? '#ffffff' : p.col);
      continue;
    }
    var fy = p.y - 6 - Math.min(1, p.t * 3) * 8 - p.t * 4, pop = p.t < 0.07 ? 1 : 0;
    g.globalAlpha = Math.min(1, (p.life - p.t) * 4);
    drawFloatNum(this, g, i, p, Math.round(p.x), Math.round(fy) - pop * 2, p.big ? 2 : 1 + pop, pop && p.big ? '#ffffff' : p.col);      // 보통 숫자는 커졌다 줄고, 치명타는 흰빛으로 번쩍
  }
  g.globalAlpha = 1;
};
// 캔버스 글씨도 Galmuri 한 가족: 10px 이하는 Galmuri9 10px, 그 위는 Galmuri11 굵게 12px (설계 크기 밖으로 키우지 않는다)
function cvSize(size) { return (size || 12) <= 10 ? 10 : 12; }
function cvFont(size) {
  if (DS.LUX) return cvSize(size) === 10 ? '600 10.5px "TB Body B", sans-serif' : '600 12.5px "TB Body B", sans-serif';      // 4.5.0: 고급 차림에서는 지도 위 글자도 화면과 같은 매끈한 글꼴 (픽셀 글꼴이 3D 그림 옆에서 거칠어 보였다)
  return cvSize(size) === 10 ? '400 10px "TB Pixel 9", "TB Pixel 11", sans-serif' : '700 12px "TB Pixel 11", "TB Pixel 9", sans-serif';
}
DS.cvFont = cvFont;
// 지휘관 이름 판의 아랫줄(그 단의 병과 이름): 이름보다 작고 흐리게. 픽셀 글꼴은 10px 아래로 줄이면 뭉개져서 크기는 두고 빛깔만 흐리게 한다
var TAG_SUB = '#a7a1c2';
function cvFontSub() { return DS.LUX ? '600 9px "TB Body B", sans-serif' : cvFont(10); }      // 굵기는 이름과 같게 (같은 글꼴 파일이라 판을 굽기 전에 이미 와 있다)
function tagTtl(u) {
  var c = DS.CLASSES[u.cls]; if (!c || !c.tiers) return '';
  var sv = DS.G && DS.G.save, ch = u.ch != null && sv && sv.chars ? sv.chars[u.ch] : null;      // 위 초상 칩과 같은 줄을 읽는다 (싸우다 단이 올라도 둘이 같게)
  return ch && ch.cls === u.cls ? DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk) : DS.tierName(u.cls, u.tier || 1, u.tk);
}
// 2.15.0 글자 판: 글자 하나(테 두른 글자 · 황동 테 두른 어두운 판)를 작은 캔버스에 한 번 그려 두고, 프레임마다 그림 한 장으로 찍는다 (열쇠 = 꼴 · 크기 · 빛깔 · 글자).
//   꼴: 't' 테 두른 글자 · 'L' 전설 말(굵은 테) · 'p' 장소 · 출구 판(아랫줄 sub 까지 한 판에) · 'c' 기술 이름 판 · 'n' 지휘관 이름 판
//   글꼴이 아직 안 왔으면 굽지 않고 예전처럼 바로 그린다 (DS.txPlate = false 로 끄면 늘 예전 그리기).
var TXC = {}, txN = 0, txDp = 1, txFont = 0, TX_MAX = 260;
function txOn() {
  if (DS.txPlate === false || typeof document === 'undefined') return false;
  if (txFont) return true;
  try { if (!document.fonts || (document.fonts.check(cvFont(12)) && document.fonts.check(cvFont(10)))) txFont = 1; } catch (e) { txFont = 1; }
  return !!txFont;
}
function named(t) { return DS.founderText ? DS.founderText(t) : t; }      // 첫 용사의 이름을 적은 판이면 싸움터 글자도 그 이름으로 (founder.js)
function txSprite(text, col, size, kind, sub, subCol) {
  text = named(text);
  var pop = !!DS.LUX, key = kind + '|' + size + '|' + col + '|' + text + '|' + txDp + (sub ? '|' + sub + '|' + subCol : '') + (pop ? '|P' : ''), e = TXC[key];
  if (e) return e;
  if (txN >= TX_MAX) { TXC = {}; txN = 0; }      // 가득 차면 통째로 비운다 (다음 프레임에 쓰는 것만 다시 굽는다)
  var dp = txDp, fz = cvSize(size), cv = document.createElement('canvas'), g = cv.getContext('2d'), tw, sw = 0, w, h, pad, cy;
  g.font = cvFont(size); tw = g.measureText(text).width;
  if (sub) { g.font = cvFont(10); sw = g.measureText(sub).width; }
  if (kind === 'p') { pad = 6; w = Math.max(tw, sw - 2) + pad * 2; h = sub ? 33 : 20; }
  else if (kind === 'c') { w = tw + 18 + 6; h = 20 + 2; }
  else if (kind === 'n') { w = tw + 10; h = fz + 5; }
  else if (kind === 'n2') { g.font = cvFontSub(); sw = g.measureText(sub).width; w = Math.max(tw, sw) + 10; h = fz + 5 + 11; }      // 이름 밑에 작은 한 줄 (그 단의 병과 이름)
  else { pad = kind === 'L' ? 4 : 3; w = tw + pad * 2; h = fz + 8; }
  cv.width = Math.max(2, Math.ceil(w * dp / 2) * 2); cv.height = Math.max(2, Math.ceil(h * dp / 2) * 2); w = cv.width / dp; h = cv.height / dp;
  g = cv.getContext('2d'); g.scale(dp, dp); g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'miter'; g.miterLimit = 2;
  var px = function (v) { return Math.round(v * dp) / dp; }, tx = px((w - tw) / 2), one = Math.max(1, Math.round(dp)) / dp;
  cy = h / 2;
  if (kind === 'p') {
    // 메뉴 창과 같은 결: 어두운 판 · 위아래 황동 줄 · 옆은 짙은 황동 · 네 귀는 한 점씩 비운다
    g.fillStyle = pop ? 'rgba(11,11,13,.93)' : 'rgba(16,11,8,.9)'; g.fillRect(0, one, w, h - one * 2); g.fillRect(one, 0, w - one * 2, h);
    g.fillStyle = col === '#f6cf57' ? (pop ? '#e9dcb4' : '#f6cf57') : col === '#a7a1c2' ? '#7d7a8a' : pop ? '#cbb682' : '#c9a15a'; g.fillRect(one, 0, w - one * 2, one);
    g.fillStyle = col === '#a7a1c2' ? '#4c4858' : pop ? '#6f6243' : '#7a5a28'; g.fillRect(one, h - one, w - one * 2, one); g.fillRect(0, one, one, h - one * 2); g.fillRect(w - one, one, one, h - one * 2);
    g.fillStyle = 'rgba(255,236,190,.07)'; g.fillRect(one, one, w - one * 2, px(h * 0.42));
    cy = sub ? 10 : h / 2; g.font = cvFont(size);
    g.fillStyle = 'rgba(0,0,0,.85)'; g.fillText(text, tx, px(cy + 1)); g.fillStyle = col; g.fillText(text, tx, px(cy));
    if (sub) { g.font = cvFont(10); var sx = px((w - sw) / 2); g.fillStyle = 'rgba(0,0,0,.85)'; g.fillText(sub, sx, px(24 + 1)); g.fillStyle = subCol || '#a7a1c2'; g.fillText(sub, sx, px(24)); }
  } else if (kind === 'c') {
    var x0 = 3, pw = w - 6, y0 = 1, ph = 20;
    g.fillStyle = pop ? 'rgba(11,11,13,.94)' : 'rgba(14,10,7,.92)'; g.fillRect(x0, y0, pw, ph);
    g.fillStyle = pop ? '#cbb682' : '#dcb46a'; g.fillRect(x0, y0, pw, 1); g.fillRect(x0, y0 + ph - 1, pw, 1);
    g.fillStyle = pop ? '#6f6243' : '#6f5124'; g.fillRect(x0, y0 + 1, 1, ph - 2); g.fillRect(x0 + pw - 1, y0 + 1, 1, ph - 2);
    g.fillStyle = pop ? '#f3eee4' : '#f6c65a'; g.fillRect(x0 - 2, y0 + ph / 2 - 1.5, 3, 3); g.fillRect(x0 + pw - 1, y0 + ph / 2 - 1.5, 3, 3);
    g.font = cvFont(12); g.fillStyle = '#000'; g.fillText(text, tx, px(y0 + ph / 2 + 1.5)); g.fillStyle = col; g.fillText(text, tx, px(y0 + ph / 2 + 0.5));
  } else if (kind === 'n') {
    g.fillStyle = pop ? 'rgba(11,11,13,.78)' : 'rgba(16,11,8,.72)'; g.fillRect(one, 0, w - one * 2, h); g.fillRect(0, one, w, h - one * 2);
    g.fillStyle = sub === 'sel' ? (pop ? '#cbb682' : '#c9a15a') : pop ? 'rgba(203,182,130,.45)' : 'rgba(201,161,90,.45)'; g.fillRect(one * 2, h - one, w - one * 4, one);
    g.font = cvFont(size); g.fillStyle = 'rgba(0,0,0,.8)'; g.fillText(text, tx, px(cy + 1)); g.fillStyle = col; g.fillText(text, tx, px(cy));
  } else if (kind === 'n2') {      // 지휘관 이름 판 두 줄: 윗줄 이름, 아랫줄은 작고 흐린 병과 이름. subCol 이 'sel' 이면 고른 사람의 밝은 밑줄
    g.fillStyle = pop ? 'rgba(11,11,13,.78)' : 'rgba(16,11,8,.72)'; g.fillRect(one, 0, w - one * 2, h); g.fillRect(0, one, w, h - one * 2);
    g.fillStyle = subCol === 'sel' ? (pop ? '#cbb682' : '#c9a15a') : pop ? 'rgba(203,182,130,.45)' : 'rgba(201,161,90,.45)'; g.fillRect(one * 2, h - one, w - one * 4, one);
    cy = (fz + 5) / 2; g.font = cvFont(size); g.fillStyle = 'rgba(0,0,0,.8)'; g.fillText(text, tx, px(cy + 1)); g.fillStyle = col; g.fillText(text, tx, px(cy));
    g.font = cvFontSub(); g.fillStyle = 'rgba(0,0,0,.8)'; g.fillText(sub, px((w - sw) / 2), px(h - 6 + 1)); g.fillStyle = TAG_SUB; g.fillText(sub, px((w - sw) / 2), px(h - 6));
  } else {
    g.font = cvFont(size); g.lineWidth = kind === 'L' ? 3 : pop ? 2.5 : 2; g.strokeStyle = pop ? 'rgba(11,11,13,.96)' : kind === 'L' ? 'rgba(24,14,4,.95)' : 'rgba(20,16,30,.9)'; g.strokeText(text, tx, px(cy));
    g.fillStyle = col; g.fillText(text, tx, px(cy));
  }
  e = TXC[key] = { cv: cv, w: w, h: h, tw: tw, sw: sw, t: text, col: col, fz: fz, sub: (kind === 'p' || kind === 'n2') && sub ? sub : '', sc: kind === 'n2' ? TAG_SUB : subCol || '#a7a1c2', y1: kind === 'n2' ? (fz + 5) / 2 : 10, y2: kind === 'n2' ? h - 6 : 24 }; txN++;
  return e;
}
// 시험 · 검수 도구가 화면의 글자를 읽는 길: DS.txLog = function (글, 가운데 x, 가운데 y, 글 폭, 글 크기, 색) 을 걸어 두면 판을 찍을 때마다 부른다 (전에는 fillText 를 가로채 읽었다)
function txNote(e, x, y) {
  var f = DS.txLog; if (typeof f !== 'function') return;
  if (e.sub) { f(e.t, x, y - e.h / 2 + e.y1, e.tw, e.fz, e.col); f(e.sub, x, y - e.h / 2 + e.y2, e.sw, cvSize(10), e.sc); } else f(e.t, x, y, e.tw, e.fz, e.col);
}
function txDraw(g, e, x, y) { var dp = txDp; g.drawImage(e.cv, Math.round((x - e.w / 2) * dp) / dp, Math.round((y - e.h / 2) * dp) / dp, e.w, e.h); if (DS.txLog) txNote(e, x, y); }
DS.txStat = function () { var k, by = {}; for (k in TXC) by[k.charAt(0)] = (by[k.charAt(0)] || 0) + 1; return { n: txN, on: txOn(), dp: txDp, by: by }; };      // 시험용 (by: 꼴마다 구운 장 수)
function label(g, text, x, y, col, size, bg) {
  text = named(text);
  if (txOn()) { txDraw(g, txSprite(text, col, size, bg ? 'p' : 't'), x, y); return; }
  var dp = g.getTransform ? g.getTransform().a : 1; x = Math.round(x * dp) / dp; y = Math.round(y * dp) / dp;      // r4 hd: 글자를 장치 픽셀 격자에 맞춰 번지지 않게
  var fz = cvSize(size);
  g.font = cvFont(size); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (bg) { var w = g.measureText(text).width + 10; g.fillStyle = bg; g.fillRect(Math.round(x - w / 2), Math.round(y - fz * 0.8), Math.round(w), Math.round(fz * 1.6)); }
  else { g.lineWidth = 2; g.strokeStyle = 'rgba(20,16,30,.9)'; g.lineJoin = 'miter'; g.miterLimit = 2; g.strokeText(text, x, y); }
  g.fillStyle = col; g.fillText(text, x, y);
}
// r26: 기술 이름 판 — 금테 두른 어두운 판이 1.4배에서 내려앉고, 끝 30% 에서 흐려진다
function callPlate(g, p, x, y, W, still) {
  var a = p.t, L = p.life, sc = still || a >= 0.12 ? 1 : 1 + (1 - a / 0.12) * 0.4;
  if (txOn()) {      // 2.15.0: 판과 글자를 한 장으로 구워 두고 찍는다
    var e = txSprite(p.text, p.col || '#fff3c4', 12, 'c'), hw = (e.w - 6) / 2 + 4, ga = g.globalAlpha;
    x = Math.max(hw, Math.min(W - hw, x)); y -= Math.min(1, a / 0.2) * 4;
    g.globalAlpha = a > L * 0.7 ? Math.max(0, (L - a) / (L * 0.3)) : 1;
    if (sc === 1) txDraw(g, e, x, y);
    else { var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = true; g.drawImage(e.cv, x - e.w * sc / 2, y - e.h * sc / 2, e.w * sc, e.h * sc); g.imageSmoothingEnabled = sm; if (DS.txLog) txNote(e, x, y); }
    g.globalAlpha = ga; return;
  }
  g.save(); g.font = cvFont(12); var tw = g.measureText(p.text).width, w = tw + 18, hgt = 20;
  x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, x)); y -= Math.min(1, a / 0.2) * 4;
  g.globalAlpha = a > L * 0.7 ? Math.max(0, (L - a) / (L * 0.3)) : 1;
  g.translate(Math.round(x), Math.round(y)); if (sc !== 1) g.scale(sc, sc);
  g.fillStyle = 'rgba(14,10,7,.92)'; g.fillRect(-w / 2, -hgt / 2, w, hgt);
  g.fillStyle = '#dcb46a'; g.fillRect(-w / 2, -hgt / 2, w, 1); g.fillRect(-w / 2, hgt / 2 - 1, w, 1);
  g.fillStyle = '#6f5124'; g.fillRect(-w / 2, -hgt / 2 + 1, 1, hgt - 2); g.fillRect(w / 2 - 1, -hgt / 2 + 1, 1, hgt - 2);
  g.fillStyle = '#f6c65a'; g.fillRect(-w / 2 - 2, -1.5, 3, 3); g.fillRect(w / 2 - 1, -1.5, 3, 3);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(p.text, 0, 1.5); g.fillStyle = p.col || '#fff3c4'; g.fillText(p.text, 0, 0.5);
  g.restore();
}
// 전설 느낌의 말: 어두운 테 위에 그 칸의 빛깔, 양 끝에 반짝이는 금빛 마름모 · 밑에 펴지는 금줄 (피해 숫자 · 기술 이름 판과 다른 꼴). 숫자보다 높이 떠서 천천히 오른다
//   싸움에서 처음이면 그 전설의 그림이 말 위에 금테 작은 판으로 뜬다
function legLabel(g, p, x, y, W, calm) {
  var a = p.t, L = p.life, pop = calm || a >= 0.12 ? 0 : 1 - a / 0.12, grow = calm ? 1 : Math.min(1, a / 0.2);
  y = y - 46 - Math.min(1, a / 0.6) * 8 - a * 3;
  var le = txOn() ? txSprite(p.text, pop > 0.5 ? '#ffffff' : p.col, 12, 'L') : null, tw;
  if (le) tw = le.tw; else { g.font = cvFont(12); tw = g.measureText(p.text).width; }
  var hw = tw / 2 + 12; x = Math.max(hw, Math.min(W - hw, x));
  var dp = g.getTransform ? g.getTransform().a : 1; x = Math.round(x * dp) / dp; y = Math.round(y * dp) / dp;
  g.globalAlpha = a > L * 0.72 ? Math.max(0, (L - a) / (L * 0.28)) : 1;
  if (le) txDraw(g, le, x, y);      // 2.15.0: 글자는 구워 둔 한 장
  else {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'miter'; g.miterLimit = 2;
    g.lineWidth = 3; g.strokeStyle = 'rgba(24,14,4,.95)'; g.strokeText(p.text, x, y);
    g.fillStyle = pop > 0.5 ? '#ffffff' : p.col; g.fillText(p.text, x, y);
  }
  var uw = Math.round((tw + 8) * grow), tw2 = Math.sin(a * 14) > 0 ? 1 : 0;
  g.fillStyle = 'rgba(24,14,4,.9)'; g.fillRect(Math.round(x - uw / 2) - 1, Math.round(y + 7), uw + 2, 3);
  g.fillStyle = '#f0c050'; g.fillRect(Math.round(x - uw / 2), Math.round(y + 8), uw, 1);
  [-1, 1].forEach(function (sd) {      // 금빛 마름모 (번갈아 반짝)
    var dx = Math.round(x + sd * (tw / 2 + 7)), dy = Math.round(y);
    g.fillStyle = 'rgba(24,14,4,.9)'; g.fillRect(dx - 3, dy - 1, 7, 3); g.fillRect(dx - 1, dy - 3, 3, 7);
    g.fillStyle = (sd > 0) === !!tw2 ? '#fff6d0' : '#f0c050'; g.fillRect(dx - 2, dy, 5, 1); g.fillRect(dx, dy - 2, 1, 5);
  });
  if (p.ico) {
    var s = Math.round(18 * (1 + pop * 0.35)), ix = Math.round(x - s / 2), iy = Math.round(y - 11 - s - Math.min(1, a / 0.3) * 2);
    g.fillStyle = 'rgba(14,10,7,.9)'; g.fillRect(ix - 2, iy - 2, s + 4, s + 4);
    g.fillStyle = '#e8b54a'; g.fillRect(ix - 2, iy - 2, s + 4, 1); g.fillRect(ix - 2, iy + s + 1, s + 4, 1); g.fillRect(ix - 2, iy - 2, 1, s + 4); g.fillRect(ix + s + 1, iy - 2, 1, s + 4);
    var sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false; g.drawImage(p.ico, ix, iy, s, s); g.imageSmoothingEnabled = sm;
  }
  g.globalAlpha = 1;
}
// 2.14.0 들판 표시 (drawText 가 한 번 부른다). 둘 다 화면 안의 것만 그린다.
//   ① 쉬고 있는 무리의 발밑에 「3단 Lv2」 — 빛깔은 지금 부대에게 얼마나 센가 (흰 = 할 만하다 · 노랑 = 권장 미달 · 빨강 = 위험. 작은 지도의 점과 같은 규칙)
//   ② 화면 밖의 시나리오 입구 · 갱도: 그쪽 화면 가장자리에 작은 마름모와 번호 (길 안내 화살표가 가리키는 곳은 뺀다)
var packTxt = {};
// 화면 위에 떠 있는 것(작은 지도 · 우편 알림 · 삼합기 · 가로 화면의 정보 줄)의 자리. 0.4초에 한 번만 잰다: 가장자리 표시와 길 안내 화살표가 그 밑에 숨지 않게
var hudR = [], hudAt = 0;
function hudRects(V) {
  var now = Date.now(); if (now - hudAt < 400) return hudR;
  hudAt = now; hudR = [];
  if (typeof document === 'undefined' || !V.cv || !V.cv.getBoundingClientRect) return hudR;
  var c = V.cv.getBoundingClientRect(), ids = ['mini', 'giftBtn', 'trioBtn', 'info', 'onlChip'], i, e, r;
  for (i = 0; i < ids.length; i++) { e = document.getElementById(ids[i]); if (!e || e.hidden || !e.offsetWidth) continue; r = e.getBoundingClientRect(); hudR.push(r.left - c.left, r.top - c.top, r.right - c.left, r.bottom - c.top); }
  return hudR;
}
// 가장자리에 붙은 점 p 가 떠 있는 것 밑이면 가장자리를 따라 화면 가운데 쪽으로 민다 (side = 옆 가장자리의 점). 긴 띠 밑이면 띠 밖으로 뗀다
function hudSlide(V, p, side, pad) {
  var R = hudRects(V), i, n, along;
  for (n = 0; n < 2; n++) for (i = 0; i < R.length; i += 4) {
    if (p.x < R[i] - pad || p.x > R[i + 2] + pad || p.y < R[i + 1] - pad || p.y > R[i + 3] + pad) continue;
    along = side ? R[i + 3] - R[i + 1] < V.H * 0.5 : R[i + 2] - R[i] >= V.W * 0.5;      // true = 위아래로 민다
    if (along) p.y = p.y < V.H / 2 ? R[i + 3] + pad + 1 : R[i + 1] - pad - 1;
    else p.x = p.x < V.W / 2 ? R[i + 2] + pad + 1 : R[i] - pad - 1;
  }
  return p;
}
V.drawFieldMarks = function (g, boxes, arrow) {
  var k = this.k, W = this.W, top = this.inset.top + 12, bot = this.H - this.inset.bottom - 12, sv = DS.G && DS.G.save, pl = sv && DS.partyL ? DS.partyL(sv) : 0, P = {}, id, v, u, a, s, i, p, j;
  boxes = boxes || [];
  for (id in this.vu) {
    v = this.vu[id]; u = v.u;
    if (u.side !== 'enemy' || u.grp == null || (u.aggro && !u.gp) || u.dead || v.dying >= 0) continue;      // 금빛 무리는 싸우는 중에도 꼬리표를 단다
    a = P[u.grp]; if (!a) a = P[u.grp] = { x: 0, y: -1e9, n: 0, L: 0, gp: 0 };
    a.x += v.x; a.n++; if (v.y > a.y) a.y = v.y; if (u.L > a.L) a.L = u.L; if (u.gp) a.gp = 1; if (u.night) a.night = 1; if (u.blood) a.blood = 1;
  }
  g.font = cvFont(10);
  for (id in P) {
    a = P[id]; s = this.screenOf(a.x / a.n, a.y);
    if (s.x < 24 || s.x > W - 24 || s.y < top || s.y + 8 * k + 8 > bot) continue;
    var t = packTxt[a.L] || (packTxt[a.L] = DS.tierOfL(a.L) + '단 Lv' + DS.lvOfL(a.L));
    if (a.gp) t = '금빛 무리 ' + t;
    else if (a.blood) t = '붉은 달 ' + t;      // 5.8.0
    else if (a.night) t = '밤 ' + t;      // 5.7.0 밤 사냥: 밤에 나온 무리 (더 아프고 더 준다)
    // 장소 표지 · 이름표 · 먼저 놓인 꼬리표와 겹치면 한 줄씩 내린다 (세 줄을 내려도 겹치면 이번에는 그리지 않는다)
    var tw = g.measureText(t).width, ty = s.y + 8 * k + 8, hit = false, n;
    for (n = 0; n < 4; n++) {
      for (hit = false, j = 0; j < boxes.length; j += 3) if (Math.abs(boxes[j] - s.x) < (boxes[j + 2] + tw) / 2 + 3 && Math.abs(boxes[j + 1] - ty) < 14) { hit = true; break; }
      if (!hit) break;
      ty += 12;
    }
    if (hit || ty > bot + 6) continue;
    label(g, t, s.x, ty, a.gp ? '#ffd84a' : a.blood ? '#ff6b7d' : DS.packCol ? DS.packCol(a.L, pl) : '#e9e4d6', 10); boxes.push(s.x, ty, tw);
  }
  var gd = this.guide, put = arrow ? [arrow.x, arrow.y] : [], q, m;
  for (i = 0; i < this.pois.length; i++) {
    p = this.pois[i]; if (p.t !== 'gate' && p.t !== 'dungeon') continue;
    s = this.screenOf(p.x, p.y);
    if (s.x > 0 && s.x < W && s.y > top - 12 && s.y < bot + 12) continue;
    if (gd && gd.x === p.x && Math.abs(gd.y - p.y) <= 1) continue;
    var ex = Math.max(14, Math.min(W - 14, s.x)), ey = Math.max(top + 4, Math.min(bot - 4, s.y)), col = p.t === 'dungeon' ? '#b58cff' : p.state === 'next' ? '#ffe27a' : '#f0b64a';
    var side = s.x < 0 || s.x > W;      // 옆 가장자리면 번호를 안쪽 옆에, 위아래 가장자리면 안쪽 위아래에
    q = hudSlide(this, { x: ex, y: ey }, side, 12);      // 우편 알림 · 작은 지도 · 삼합기 · 정보 줄 밑에 숨지 않게
    var lx = 0, ly = 0, lw = p.ids ? p.ids.join('·').length * 7 + 4 : 0;
    for (n = 0; n < 6; n++) {      // 먼저 놓인 표시와 붙거나 번호가 장소 표지 · 꼬리표에 얹히면 가장자리를 따라 가운데 쪽으로 한 칸씩
      lx = Math.max(26, Math.min(W - 26, q.x + (side ? (q.x < W / 2 ? 16 : -16) : 0))); ly = q.y + (side ? 0 : q.y < (top + bot) / 2 ? 14 : -14);
      for (m = 0; m < put.length; m += 2) if (Math.abs(put[m] - q.x) < 30 && Math.abs(put[m + 1] - q.y) < 24) break;
      if (m >= put.length && lw) for (j = 0; j < boxes.length; j += 3) if (Math.abs(boxes[j] - lx) < (boxes[j + 2] + lw) / 2 + 2 && Math.abs(boxes[j + 1] - ly) < 13) { m = -1; break; }
      if (m >= put.length) break;
      if (side) q.y += q.y < (top + bot) / 2 ? 26 : -26; else q.x += q.x < W / 2 ? 32 : -32;
    }
    ex = q.x; ey = q.y; put.push(ex, ey);
    g.globalAlpha = 0.85;
    g.beginPath(); g.moveTo(ex, ey - 7); g.lineTo(ex + 7, ey); g.lineTo(ex, ey + 7); g.lineTo(ex - 7, ey); g.closePath(); g.fillStyle = '#14101e'; g.fill();
    g.beginPath(); g.moveTo(ex, ey - 5); g.lineTo(ex + 5, ey); g.lineTo(ex, ey + 5); g.lineTo(ex - 5, ey); g.closePath(); g.fillStyle = col; g.fill();
    if (p.ids) label(g, p.ids.join('·'), lx, ly, col, 10);
    g.globalAlpha = 1;
  }
};
// 지도 칸으로 벌린 글자도 화면을 축소하거나 가장자리에 모으면 다시 겹친다.
// 이미 그린 줄을 피해 위로 올리고, 천장에 닿으면 옆으로 비킨다. 먼저 뜬 말이
// 사라질 때 남은 말이 제자리로 튀지 않도록 그 말이 떠 있는 동안만 옮긴 거리를 둔다.
function floatSeat(v, boxes, p, x, y, half, tall) {
  if (v.placeLabel) return v.placeLabel(boxes, p, x, y, half, tall);
  var left = half + 1, right = v.W - left, top = v.inset.top + tall + 3, bottom = v.H - v.inset.bottom - tall - 3;
  var a = Math.max(left, Math.min(right, x + (p.seatX || 0))), b = Math.max(top, Math.min(bottom, y + (p.seatY || 0)));
  var dir = 0;
  for (var step = 0; step < 6; step++) {
    var above = b, lo = a, hi = a;
    for (var j = 0; j < boxes.length; j += 3) {
      var dx = boxes[j + 2] / 2 + half + 2;
      if (Math.abs(boxes[j] - a) >= dx - .01 || Math.abs(boxes[j+1] - b) >= tall + 10.99) continue;
      above = Math.min(above, boxes[j+1] - tall - 11);
      lo = Math.min(lo, boxes[j] - dx); hi = Math.max(hi, boxes[j] + dx);
    }
    if (above === b) break;
    if (above >= top && y - above < 80) b = above;
    else if (lo >= left && (dir < 0 || (!dir && (hi > right || a - lo < hi - a)))) { a = lo; dir = -1; }
    else if (hi <= right && dir >= 0) { a = hi; dir = 1; }
    else break;
  }
  if (a !== Math.max(left, Math.min(right, x))) p.seatX = a - x;
  if (b < y) p.seatY = b - y;
  boxes.push(a, b, half * 2);
  return {x:a,y:b};
}
V.drawText = function (g, dt) {
  var i, p, k = this.k, s, self = this, boxes = [], sv = this.vu[this.sel], ss = sv ? this.screenOf(sv.x, sv.y) : null;
  if (this.shopSigns) this.shopSigns.length = 0;
  var townSignTop = this.inset.top + 15;
  if (this.sim && this.sim.mode === 'town' && typeof document !== 'undefined') {
    if (this.W > this.H) townSignTop = 80;
    else if (this.W <= 480 && document.getElementById('wedtip')) townSignTop += 54;
  }
  txDp = this.dpr || 1; var plates = txOn();      // 2.15.0: 구워 둔 글자 판의 해상도
  for (i = 0; i < this.pois.length; i++) {
    p = this.pois[i];
    if (!p.label) continue;
    s = this.screenOf(p.lx != null ? p.lx : p.x, p.lyw != null && this.maps[0] && this.maps[0]._w3 ? p.lyw : p.ly != null ? p.ly : p.y);      // 5.0: 3D 세계에서는 입구 이름표를 명소 그림의 머리 위로 (그림을 가리지 않게)
    // 보이는 건물의 간판은 맨 위 부대 줄과 혼인 안내 아래로 내린다. 누르는 자리도 같은 만큼 옮긴다.
    if (p.t === 'shop' && s.y < townSignTop) {
      if (this.screenOf(p.x,p.by + 1).y < townSignTop) continue;
      s.y = townSignTop;
    }
    if (s.x < -20 || s.y < -30 || s.x > this.W + 20 || s.y > this.H + 30) continue;
    var pcol = p.state === 'lock' ? '#a7a1c2' : p.state === 'next' ? '#f6cf57' : '#efe6d0', pe = plates ? txSprite(p.label, pcol, 11, 'p', p.sub || '', p.state === 'next' ? '#fff3c4' : '#a7a1c2') : null, lw;
    if (pe) lw = pe.tw / 2 + 8; else { g.font = cvFont(11); lw = g.measureText(p.label).width / 2 + 8; }
    var lx = Math.max(pe ? pe.w / 2 + 1 : lw, Math.min(this.W - (pe ? pe.w / 2 + 1 : lw), s.x));
    if (pe) for (var hr = hudRects(this), hi = 0; hi < hr.length; hi += 4) {      // 작은 지도 · 우편 알림 밑에 반쯤 가리면 옆으로 비킨다 (긴 띠는 빼고)
      if (hr[hi + 2] - hr[hi] > this.W * 0.5 || s.y + 12 < hr[hi + 1] || s.y - 12 > hr[hi + 3] || lx + pe.w / 2 < hr[hi] || lx - pe.w / 2 > hr[hi + 2]) continue;
      var hl = hr[hi] - pe.w / 2 - 3, hx = hr[hi + 2] + pe.w / 2 + 3;
      if (hl >= pe.w / 2 + 1 && (lx - hl <= hx - lx || hx > this.W - pe.w / 2 - 1)) lx = hl; else if (hx <= this.W - pe.w / 2 - 1) lx = hx;
    }
    // 전민동 북쪽 출구 안내가 바로 옆 중앙광장 간판을 덮지 않게 한다.
    if (p.t === 'exit' && p.side === 'N' && this.shopSigns) {
      for (var si = 0; si < this.shopSigns.length; si++) {
        var sign = this.shopSigns[si];
        if (Math.abs(lx - sign.x) < lw + sign.w && Math.abs(s.y - sign.y) < sign.h + 11) {
          s.y = sign.y - sign.h - 12;
        }
      }
    }
    // 화면 끝에서 밀려난 간판도 실제로 보이는 자리에서 눌러 들어간다.
    if (p.t === 'shop' && this.shopSigns) this.shopSigns.push({ poi:p, x:lx, y:s.y+(p.sub?7:0), w:Math.max(22,lw), h:p.sub?18:14 });
    // 고른 지휘관이 표지 밑에 서 있으면 표지를 흐리게 — 부대가 가려지지 않게. 이름표는 표지를 피해 올라간다.
    if (ss && Math.abs(ss.x - lx) < lw + 6 * k && Math.abs(ss.y - s.y) < 9 * k) g.globalAlpha = 0.4;
    if (pe) {      // 2.15.0: 황동 테 두른 판 한 장 (아랫줄도 같은 판 안에: 테 두른 작은 글자가 겹쳐 보이던 것)
      txDraw(g, pe, lx, s.y + (p.sub ? 6.5 : 0)); g.globalAlpha = 1; boxes.push(lx, s.y, lw * 2 - 6);
      if (p.sub) boxes.push(lx, s.y + 14, Math.max(pe.sw, pe.tw) + 8);
      continue;
    }
    label(g, p.label, lx, s.y, pcol, 11, 'rgba(20,16,30,.78)');
    g.globalAlpha = 1; boxes.push(lx, s.y, lw * 2 - 6);
    if (p.sub) {      // 아랫줄도 화면 안에 (가장자리의 입구에서 「(다시 도전)」이 잘리던 것)
      g.font = cvFont(10);
      var sw = g.measureText(p.sub).width / 2 + 4, sx = Math.max(sw, Math.min(this.W - sw, s.x));
      label(g, p.sub, sx, s.y + 15, p.state === 'next' ? '#fff3c4' : '#a7a1c2', 10); boxes.push(sx, s.y + 15, sw * 2);
    }
  }
  // 피해 숫자는 먼저 그려진다. 기술과 이름표도 같은 픽셀 자리를 피한다.
  if (this.sim && this.sim.sky && DS.skyArt) DS.skyArt.tag(this, g, boxes, hudRects(this));
  if (!this.placeLabel) for (i = 0; i < this.floats.length; i++) {
    p = this.floats[i];
    if (p.num && p.t > 0 && p.t < p.life * .7 && p.numW) boxes.push((p.numX - this.cam.x) * k, (p.numY - this.cam.y) * k, p.numW * k);
  }
  for (i = 0; i < this.floats.length; i++) {
    p = this.floats[i]; if (p.num || p.delay > 0 || p.leg) continue;
    var x = (p.x - this.cam.x) * k, y = (p.y - this.cam.y) * k, seat;
    if (x < -40 || x > this.W + 40 || y < this.inset.top - 60 || y > this.H - this.inset.bottom + 60) continue;
    if (p.call) {
      var still = calmFx() || this.lowFx, rise = Math.min(1, p.t / .2) * 4;
      var sc = still || p.t >= .12 ? 1 : 1 + (1 - p.t / .12) * .4;
      g.font = cvFont(12);
      seat = floatSeat(this, boxes, p, x, y - 30 * Math.min(1.4, k / 2.4) - rise, (g.measureText(p.text).width / 2 + 13) * sc, 11 * sc);
      callPlate(g, p, seat.x, seat.y + rise, this.W, still); continue;
    }
    g.globalAlpha = Math.min(1, (p.life - p.t) * 4);
    var fs = p.small ? 10 : p.big ? 13 : 12;
    g.font = cvFont(fs);
    seat = floatSeat(this, boxes, p, x, y - 16 - Math.min(1, p.t * 3) * 12 - p.t * 6, g.measureText(p.text).width / 2 + 4, 8);
    label(g, p.text, seat.x, seat.y, p.col, fs);
  }
  for (i = 0; i < this.floats.length; i++) { p = this.floats[i]; if (p.leg && !(p.delay > 0)) legLabel(g, p, (p.x - this.cam.x) * k, (p.y - this.cam.y) * k, this.W, this.calmN); }      // 전설 느낌: 금줄 말 (다른 글자 위에)
  g.globalAlpha = 1;
  // 2.15.0: 말풍선(전투 대사 · 마지막 말, death.js bubble 과 같은 자리 셈)이 떠 있으면 그 밑에 깔리는 이름표는 그동안 그리지 않는다
  var bub = [], bi, bw0;
  if ((this.barks && this.barks.length) || this.dz) {
    g.font = cvFont(12);
    var addBub = function (wx, wy, text) { var bs = self.screenOf(wx, wy), w = Math.round(g.measureText(text).width + 18), hy = bs.y - 13 * k, x0 = Math.max(6, Math.min(self.W - w - 6, bs.x - w / 2)), y0 = Math.max(((self.inset && self.inset.top) || 0) + 6, hy - 31); bub.push(x0 - 2, y0 - 2, x0 + w + 2, y0 + 24); };
    if (this.barks) for (bi = 0; bi < this.barks.length; bi++) { bw0 = this.vu[this.barks[bi].id]; if (bw0 && !(bw0.dying >= 0)) addBub(bw0.x, bw0.y, this.barks[bi].text); }
    if (this.dz) for (var did in this.vu) { var dds = this.vu[did].ds; if (dds && dds.last && !dds.wait && !dds.brief) addBub(dds.x, dds.y, dds.last); }
  }
  var underBub = function (x, y, w) { for (var q = 0; q < bub.length; q += 4) if (x + w / 2 > bub[q] && x - w / 2 < bub[q + 2] && y + 7 > bub[q + 1] && y - 7 < bub[q + 3]) return true; return false; };
  // 지휘관 이름표
  // 클래스명은 길어서 붙어 선 지휘관끼리 겹친다 — 고른 지휘관이 먼저 자리를 잡고, 나머지는 겹치면 한 줄 위로 올린다
  var tags = [], ti, tj, tg;
  g.font = cvFont(10);
  for (var id in this.vu) {
    var vv = this.vu[id], uu = vv.u;
    if (uu.side !== 'ally' || uu.role !== 'cmd' || vv.dying >= 0) continue;
    // 싸움 중에는 기술과 피해 숫자가 머리 위로 뜨므로 고른 사람의 이름표를 발밑에 둔다.
    var fightN = !!(this.sim && this.sim.combat), nearB = byBoss(this, vv, 2.6);
    if ((fightN || nearB) && uu.id !== this.sel) continue;
    var ns = this.screenOf(vv.x, vv.y);
    if (ns.x < -20 || ns.y < this.inset.top - 10 || ns.x > this.W + 20 || ns.y > this.H - this.inset.bottom + 20) continue;
    var tx = uu.name + (uu.enh ? ' +' + uu.enh : '');
    var tw = g.measureText(tx).width, ttl = uu.id === this.sel ? tagTtl(uu) : '';      // 병과 이름은 고른 사람의 판에만 (들판에서 셋이 붙어 서면 두 줄 판 셋이 쌓여 어수선했다 · 싸움 중에는 본디 고른 사람의 판만 뜬다)
    if (ttl) { g.font = cvFontSub(); tw = Math.max(tw, g.measureText(ttl).width); g.font = cvFont(10); }
    var nx = Math.max(tw / 2 + 5, Math.min(this.W - tw / 2 - 5, ns.x)), th = ttl ? 26 : 15;
    var below = (nearB || fightN) && ns.y + 8 * k + 1 + th <= this.H - this.inset.bottom;
    // y 는 판의 한가운데. 두 줄 판은 머리 위에서는 위로, 발밑에서는 아래로 한 줄만큼 자란다 (몸을 더 가리지 않게)
    tags.push({ t: tx, s: ttl, h: th, x: nx, y: (below ? ns.y + 8 * k + 7 : ns.y - 8 * k - 20 - 19 * k * (tzOf(this, uu.id) - 1)) + (below ? 1 : -1) * (th - 15) / 2, low: below, w: tw, sel: uu.id === this.sel, col: uu.enh ? DS.enhColor(uu.enh) : (uu.id === this.sel ? '#f6cf57' : '#efe6d0') });
  }
  tags.sort(function (a, b) { return (b.sel ? 1 : 0) - (a.sel ? 1 : 0) || b.y - a.y; });
  for (ti = 0; ti < tags.length; ti++) {
    tg = tags[ti]; if (tg.low) continue;
    for (var lift = 0; lift < (tg.h > 15 ? 7 : 4); lift++) {
      for (tj = 0; tj < ti; tj++) if (Math.abs(tags[tj].x - tg.x) < (tags[tj].w + tg.w) / 2 + 8 && Math.abs(tags[tj].y - tg.y) < (tags[tj].h + tg.h) / 2 - 4) break;      // r8: 옆 이름표와 8px 은 떨어져야 한 낱말로 붙어 읽히지 않는다
      for (var bj = 0; tj === ti && bj < boxes.length; bj += 3) if (Math.abs(boxes[bj] - tg.x) < (boxes[bj + 2] + tg.w) / 2 + 2 && Math.abs(boxes[bj + 1] - tg.y) < tg.h / 2 + 7.5) tj = -1;      // 출구·가게 표지와도 겹치지 않게
      if (tj === ti) break;
      tg.y -= 12;
    }
  }
  for (ti = tags.length - 1; ti >= 0; ti--) {      // 2.15.0: 지휘관 이름은 작은 어두운 판 위에
    tg = tags[ti];
    if (!tg.s) { if (bub.length && underBub(tg.x, tg.y, tg.w + 10)) continue; if (plates) txDraw(g, txSprite(tg.t, tg.col, 10, 'n', tg.sel ? 'sel' : ''), tg.x, tg.y); else label(g, tg.t, tg.x, tg.y, tg.col, 10); boxes.push(tg.x, tg.y, tg.w); continue; }
    var ty1 = tg.y - tg.h / 2 + 7.5, ty2 = tg.y + tg.h / 2 - 6;      // 윗줄(이름) · 아랫줄(병과 이름)의 한가운데
    if (bub.length && (underBub(tg.x, ty1, tg.w + 10) || underBub(tg.x, ty2, tg.w + 10))) continue;
    if (plates) txDraw(g, txSprite(tg.t, tg.col, 10, 'n2', tg.s, tg.sel ? 'sel' : ''), tg.x, tg.y); else { label(g, tg.t, tg.x, ty1, tg.col, 10); label(g, tg.s, tg.x, ty2, TAG_SUB, 10); }
    boxes.push(tg.x, ty1, tg.w, tg.x, ty2, tg.w);
  }
  // 정예 우두머리 이름 (「외눈 가고일」): 머리 위에 주황 글자 — 필드에서 누가 현상금 대상인지 보이게
  g.font = cvFont(10);
  for (var eid in this.vu) {
    var evv = this.vu[eid], eu = evv.u;
    if ((eu.elite == null && !eu.nmk && !eu.maLord) || eu.side !== 'enemy' || evv.dying >= 0 || !eu.name) continue;
    var es = this.screenOf(evv.x, evv.y);
    if (es.x < -20 || es.y < this.inset.top + 10 || es.x > this.W + 20 || es.y > this.H - this.inset.bottom) continue;
    var enw = g.measureText(eu.name).width, eny = es.y - (eu.big ? 30 : 22) * k - 6, enl, enj;
    for (enl = 0; enl < 3; enl++) {      // 2.14.0: 「소굴」 같은 장소 표지 · 가주 이름표와 겹치면 한 줄 위로
      for (enj = 0; enj < boxes.length; enj += 3) if (Math.abs(boxes[enj] - es.x) < (boxes[enj + 2] + enw) / 2 + 2 && Math.abs(boxes[enj + 1] - eny) < 14) break;
      if (enj >= boxes.length) break;
      eny -= 13;
    }
    if (bub.length && underBub(es.x, eny, enw)) continue;
    if (plates) txDraw(g, txSprite(eu.name, eu.nmk ? '#ff8a9a' : '#ffb070', 10, 'n', ''), es.x, eny); else label(g, eu.name, es.x, eny, eu.nmk ? '#ff8a9a' : '#ffb070', 10);      // 2.15.0: 이름 판
    boxes.push(es.x, eny, enw);
  }
  for (var shid in this.vu) {      // 추모등 이름표
    var shv = this.vu[shid], shu = shv.u;
    if (!shu.shade || shu.side !== 'ally' || !shu.name || (shv.dying >= 0 && !shv.flee)) continue;
    var shs = this.screenOf(shv.x, shv.y);
    if (shs.x < -20 || shs.y < this.inset.top || shs.x > this.W + 20 || shs.y > this.H - this.inset.bottom + 20) continue;
    var sha1 = g.globalAlpha; g.globalAlpha = sha1 * Math.max(0, Math.min(1, shv.alpha == null ? 1 : shv.alpha));
    if (plates) txDraw(g, txSprite(shu.name, '#ffe2a1', 10, 'n', ''), shs.x, shs.y - 16 * k * 0.5 - 20); else label(g, shu.name, shs.x, shs.y - 16 * k * 0.5 - 20, '#ffe2a1', 10);
    g.globalAlpha = sha1;
  }
  // 용병 이름표: 고른 지휘관의 용병에게만(설정 G.view.mtag: 'sel' 기본 · 'all' · 'off'), 작게, 발밑에 등급색으로 — 지휘관 이름표(머리 위)와 자리가 갈린다
  var mt = this.mtag || 'sel';
  if (mt !== 'off' && (this.sel || mt === 'all')) {
    g.font = cvFont(9);
    var mtags = [], tg2 = 0;
    for (var mid in this.vu) {
      var mv = this.vu[mid], mu = mv.u;
      var mname = mu.mn || mu.name;
      if (mu.side !== 'ally' || mu.role !== 'merc' || mv.dying >= 0 || !mname || (mt === 'sel' && mu.owner !== this.sel)) continue;
      var ms = this.screenOf(mv.x, mv.y);
      if (ms.x < -20 || ms.y < this.inset.top || ms.x > this.W + 20 || ms.y > this.H - this.inset.bottom - 6) continue;
      mtags.push({ t: mname, x: ms.x, y: ms.y + 8 * k + (mu.big ? 7 : 5), w: g.measureText(mname).width, col: mu.grade ? DS.GRADES[mu.grade].col : '#cdd5e3' });
    }
    for (ti = 0; ti < mtags.length; ti++) {      // 둘이 붙어 서면 나중 것을 한 줄 아래로
      for (tj = 0, tg2 = 0; tj < ti && tg2 < 40; tj++) if (Math.abs(mtags[tj].x - mtags[ti].x) < (mtags[tj].w + mtags[ti].w) / 2 + 2 && Math.abs(mtags[tj].y - mtags[ti].y) < 9.5) { mtags[ti].y = mtags[tj].y + 10; tj = -1; tg2++; }      // 2.2.5: (y + 10) − y 가 부동소수로 10 에 못 미치면 같은 자리를 끝없이 되풀이해 화면이 멈췄다 — 9.5 로 견주고 40번에서 멈춘다
    }
    g.globalAlpha = this.sim && this.sim.combat ? 0.8 : 0.95;
    for (ti = 0; ti < mtags.length; ti++) { if (bub.length && underBub(mtags[ti].x, mtags[ti].y, mtags[ti].w)) continue; label(g, mtags[ti].t, mtags[ti].x, mtags[ti].y, mtags[ti].col, 9); boxes.push(mtags[ti].x, mtags[ti].y, mtags[ti].w); }
    g.globalAlpha = 1;
  }
  // 목표 방향 화살표의 자리 (화면 밖일 때): 먼저 정해 두고, 가장자리의 입구 표시가 그 자리를 비켜 앉게 한다
  var gs = null, gq = null, top = this.inset.top + 14, bot = this.H - this.inset.bottom - 14;
  if (this.guide) {
    gs = this.screenOf(this.guide.x, this.guide.y);
    if (!(gs.x > 14 && gs.x < this.W - 14 && gs.y > top && gs.y < bot)) gq = hudSlide(this, { x: Math.max(18, Math.min(this.W - 18, gs.x)), y: Math.max(top + 4, Math.min(bot - 4, gs.y)) }, gs.x <= 18 || gs.x >= this.W - 18, 14);      // 2.14.0: 작은 지도 · 우편 알림 밑에 숨지 않게
  }
  if (this.sim && this.sim.mode === 'zone') this.drawFieldMarks(g, boxes, gq);      // 2.14.0: 무리 레벨 꼬리표 · 화면 밖 입구 표시 (아래 새 함수)
  // 목표 방향 화살표
  if (this.guide) {
    s = gs;
    var bob = Math.sin(this.time * 6) * 3;
    g.fillStyle = '#f6cf57'; g.strokeStyle = '#1b1626'; g.lineWidth = 2;
    if (!gq) {
      g.beginPath(); g.moveTo(s.x, s.y - 20 + bob); g.lineTo(s.x - 7, s.y - 32 + bob); g.lineTo(s.x + 7, s.y - 32 + bob); g.closePath(); g.stroke(); g.fill();
    } else {
      var cx = this.W / 2, cy = (top + bot) / 2, ang = Math.atan2(s.y - cy, s.x - cx);
      var ex = gq.x, ey = gq.y;
      g.save(); g.translate(ex, ey); g.rotate(ang);
      g.beginPath(); g.moveTo(10 + bob, 0); g.lineTo(-4 + bob, -8); g.lineTo(-4 + bob, 8); g.closePath(); g.stroke(); g.fill(); g.restore();
    }
  }
};
})();

// ───────── 아이콘 (2.8) — 소모품·용병 물건·장비의 작은 픽셀 그림 ─────────
// 12×12 문자 격자(형판) + 색 묶음 → 바깥 테두리를 저절로 둘러 14×14 캔버스. 처음 쓸 때 한 번 그려 dataURL 을 CSS 규칙으로 꽂고 캐시한다.
// 형판의 1·2·3 은 그 아이콘의 주색·어두운 색·밝은 색, 나머지 글자는 DS.PAL (k 검정 w 흰색 o/O 나무 g/G 금 m/M 쇠 l/L 양피지 r/R 빨강 y 연노랑 t 주황 h/H 갈색 e 초록 u 파랑 p 보라 c 하늘).
(function () {
'use strict';
var T = {
  leaf: ['.........11.', '.......1131.', '.....113311.', '....1133112.', '...11331122.', '...1331122..', '..13311222..', '..1311222...', '..3112222...', '.o.22222....', '.o..........', 'o...........'],
  bomb: ['........y...', '.......g.y..', '......o.....', '.....oo.....', '....mMMm....', '..2111112...', '.211311112..', '.213111112..', '.211111112..', '.211111122..', '..2111122...', '...22222....'],
  pouch: ['....2..2....', '.....22.....', '....2112....', '....h22h....', '...211112...', '..21311112..', '.2131111112.', '.2311111112.', '.2111111122.', '.2111111122.', '..21111222..', '...222222...'],
  jar: ['....oooo....', '...oOOOOo...', '....2222....', '...211112...', '..21333112..', '.2133111112.', '.2131111112.', '.2111111112.', '.2111111122.', '..21111122..', '...222222...', '............'],
  flask: ['.....oo.....', '.....OO.....', '....wmmw....', '.....11.....', '.....11.....', '....1331....', '...133111...', '..13311111..', '..13111111..', '..11111112..', '...111122...', '....2222....'],
  horn: ['............', '............', '........3311', '.2.....33112', '.12...331122', '.112.3311g2.', '..11131g122.', '..2111g1122.', '...2211122..', '.....2222...', '............', '............'],
  feather: ['..........3.', '........3311', '.......33w12', '......33w112', '.....33w1122', '....33w1122.', '...33w1122..', '...3w1122...', '..3w1122....', '..w2222.....', '.w..........', 'w...........'],
  talisman: ['....o..o....', '.....oo.....', '...llllll...', '...l1111l...', '...l1ll1l...', '...l1111l...', '...ll11ll...', '...l1111l...', '...ll11ll...', '...llllll...', '...LlLlLL...', '....L..L....'],
  scroll: ['............', '.OoLLLLLLoO.', '.OolllllloO.', '..llllllll..', '..lLLLlLLl..', '..llllllll..', '..lLLlLL11..', '..llllll11..', '..lLLLl.1...', '.OolllllloO.', '.OoLLLLLLoO.', '............'],
  bell: ['.....22.....', '....2..2....', '.....11.....', '....1331....', '...133111...', '...131111...', '...131112...', '..13111112..', '..11111112..', '.2222222222.', '.....22.....', '.....kk.....'],
  campfire: ['.....y......', '....yt......', '....tty.....', '...ttyrt....', '...tyyttt...', '..ttyyytr...', '..rtyyyttr..', '...rttttr...', '.oO.rrrr.Oo.', '..oOo..oOo..', '...oOooOo...', '..oO....Oo..'],
  drum: ['.o........o.', '..o......o..', '...o.ll.o...', '..llllllll..', '.lLLLLLLLLl.', '.1l11l11l11.', '.11l11l11l1.', '.1l11l11l11.', '.11l11l11l1.', '.2222222222.', '..22222222..', '............'],
  whet: ['............', '............', '.......2222.', '.....221132.', '...22113312.', '.2211333112.', '.2113311122.', '.211111222..', '.2211222....', '..222.......', '............', '............'],
  shield: ['....2222....', '..22111122..', '.2113311112.', '.2131111112.', '213111gg1112', '211111gg1112', '211111111122', '.2111111122.', '.2111111122.', '..22111122..', '....2222....', '............'],
  sack: ['.....h......', '....hHh.....', '.....2......', '....2112....', '...211112...', '..21311112..', '.2131111112.', '.2311111112.', '.2111111122.', '.2111111122.', '.2211112222.', '..22222222..'],
  coinbag: ['.....h......', '....hHh.....', '.....2......', '....2112....', '...211112...', '..21311112..', '.2131111112.', '.2311gg1112.', '.211gyyg122.', '.2111gg1122.', '.22gg112222.', '.gyyg22222..'],
  boot: ['..222222....', '..213112....', '..gggggg....', '..211112....', '..211112....', '..211112....', '..2111122...', '..21111122..', '..211111122.', '..2111111122', '..hhhhhhhhhh', '............'],
  ticket: ['............', '............', '.1111111111.', '.1333333331.', '.13ww3w3331.', '..13333331..', '..133ww331..', '.1333333331.', '.1222222221.', '.1111111111.', '............', '............'],
  banner: ['.gg.........', '.oo1111111..', '.o13311111..', '.o1311111...', '.o111ww11...', '.o11wwww1...', '.o111ww11...', '.o1111111...', '.o11.111....', '.o1...11....', '.o..........', '.OO.........'],
  sword: ['.........33w', '........3312', '.......3312.', '......3312..', '.....3312...', '....3312....', '.g.3312.....', '..g312......', '...gg.......', '..o..g......', '.o..........', 'g...........'],
  spear: ['..........w3', '.........331', '........3312', '.......3122.', '......o22...', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'o...........', '............'],
  bow: ['....122.....', '...1..y2....', '..1....y2...', '..1.....y2..', '.1......y2..', '.1.......y2.', '.1.......y2.', '.1......y2..', '..1.....y2..', '..1....y2...', '...1..y2....', '....122.....'],
  mace: ['........2m2.', '.......2mmm2', '........2m2.', '.......o.2..', '......o.....', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'g...........', '............'],
  staff: ['.......c3...', '......c33c..', '......3113..', '.......33...', '.......o....', '......o.....', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'o...........'],
  plate: ['............', '.333....333.', '.3113333113.', '.2111331112.', '..21133112..', '..21111112..', '..21g11g12..', '..21111112..', '..22111122..', '..21111112..', '..22222222..', '............'],
  vest: ['............', '..hh....hh..', '.h11h..h11h.', '.h111hh111h.', '..h111111h..', '..h1o11o1h..', '..h111111h..', '..hoooooooh.', '..h111111h..', '..h111111h..', '..hhhhhhhh..', '............'],
  knuckle: ['............', '...33333....', '..3g3g3g3...', '..31111112..', '..311111112.', '..311111112.', '...21111112.', '....2111112.', '.....21112..', '.....2ggg2..', '.....22222..', '............'],      // 2.2.6 권갑: 주먹마디 돌기 · 손목 띠
  gi: ['............', '..11.33.11..', '.111.33.111.', '.1113..3111.', '..11.33.11..', '..111..111..', '..gggggggg..', '..11g11g11..', '..111..111..', '..11....11..', '..22....22..', '............'],      // 2.2.6 도복: 엇갈린 깃 · 띠
  robe: ['....3333....', '...3....3...', '...111111...', '..11111111..', '..111gg111..', '..11111111..', '..1111111...', '.11111111...', '.111111111..', '.1111111111.', '.2222222222.', '............'],
  rope: ['....2222....', '..22311122..', '.2311..1132.', '.231....132.', '.21......12.', '.21......12.', '.231....122.', '..2311.122..', '...22312....', '.....312....', '.....3122...', '......22....'],
  cloak: ['....2222....', '...211112...', '..21kkkk12..', '..21kkkk12..', '..211gg112..', '.2111111112.', '.2131111112.', '.2131111112.', '213111111112', '213111111112', '211111111112', '22.22.22.22.'],
  spur: ['............', '............', '............', '............', '.ggggggg....', 'g.......g.y.', 'g........yGy', 'g.......g.y.', '.ggggggg....', '............', '............', '............'],
  heart: ['............', '..222..222..', '.21132213312', '.213112111 2', '.211111111.2', '.21111111112', '..211111112.', '...2111112..', '....21112...', '.....212....', '......2.....', '............'],
  lantern: ['.....kk.....', '....k..k....', '....gggg....', '...gyyyyg...', '...gyttyg...', '...gytrtg...', '...gyttyg...', '...gyyyyg...', '...gyyyyg...', '....gggg....', '.....GG.....', '............'],
  drop: ['.....1......', '.....1......', '....131.....', '....131.....', '...13311....', '...131111...', '..1311111...', '..1311111...', '..1111112...', '...11122....', '....222.....', '............'],
  flame: ['.....y......', '.....y.....y', '....yty...t.', '....ttyy..t.', '...tttyyt.t.', '..ttrtyyytt.', '..trrttyytt.', '..trrrttyyt.', '..rrrrttttr.', '...rrrrrrr..', '....RRRRR...', '............'],
  wedge: ['............', '.33.........', '.3113.......', '.21113......', '.2111113....', '.211111113..', '.2111111111.', '.2211111122.', '..22222222..', '............', '............', '............'],
  door: ['...222222...', '..21111112..', '.2111111112.', '.2o11o11o12.', '.2o11o11o12.', '.2111111112.', '.2o11o11og2.', '.2o11o11o12.', '.2111111112.', '.2o11o11o12.', '.2222222222.', '............'],
  bowl: ['............', '............', '...ww..ww...', '....w..w....', '.3333333333.', '.1yyyyyyyy1.', '.1111111111.', '..11111111..', '..21111112..', '...222222...', '....2222....', '............'],
  hourglass: ['.oooooooooo.', '..o......o..', '..ly....yl..', '..lyyyyyyl..', '...lyyyyl...', '....lyyl....', '....lyyl....', '...l.yy.l...', '..l..yy..l..', '..lyyyyyyl..', '..o......o..', '.oooooooooo.'],
  fang: ['...w........', '...ww.......', '...lww......', '...llww.....', '...lllww....', '....llll....', '....Llll....', '.....Lll....', '.....LLl....', '......LL....', '......L.....', '............'],
  cog: ['.....22.....', '..2.2112.2..', '.2122112212.', '..21111112..', '.2113333112.', '2211322311 2', '2211322311.2', '.2113333112.', '..21111112..', '.2122112212.', '..2.2112.2..', '.....22.....'],
  ring: ['............', '.....cc.....', '....cwwc....', '....2cc2....', '...211112...', '..21....12..', '..1......1..', '..1......1..', '..21....12..', '...211112...', '....2222....', '............'],
  stinger: ['..........1.', '.........11.', '.........1..', '..2222..11..', '.211112.1...', '.2111112....', '..2111112...', '...22111.2..', '......2112..', '.......w2...', '........w...', '............'],
  coil: ['....2222....', '..22111122..', '.21133331112', '.2132222132.', '.212....212.', '.2132222132.', '..21333312..', '...222211...', '.......212..', '......2112..', '......w22...', '............'],
  glove: ['....1.1.1...', '...1111111..', '...11311111.', '...13111111.', '...1111111..', '..11111111..', '..1111111...', '..1111111...', '...11111....', '...22222....', '...2gg22....', '...22222....'],
  tag: ['..m.........', '...m........', '....m.......', '.....m......', '...222222...', '..21133112..', '..213k3112..', '..21111112..', '..21222112..', '..21111112..', '..21122212..', '...222222...'],
  knot: ['............', '.222....222.', '.2312..2132.', '.2113223112.', '.2111331112.', '.2222332222.', '....2112....', '...21..12...', '..21....12..', '..21....12..', '.21......12.', '.22......22.'],
  compass: ['....2222....', '..22333322..', '.2333r33332.', '.233rrr3332.', '2333rrr33332', '23333k333332', '2333MMM33332', '.233MMM3332.', '.23333M3332.', '.2333333332.', '..22333322..', '....2222....'],
  shard: ['......3.....', '.....331....', '.....3311...', '....33111...', '....31111...', '...331112...', '...311112...', '..3111122...', '..311122....', '..21122.....', '...222......', '............'],
  hat: ['.....11.....', '.....121....', '....1112....', '....11112...', '...1y11112..', '...1111112..', '..11111112..', '..1yy11112..', '.1111111112.', '222222222222', '.2222222222.', '............'],
  crown: ['............', '.g...g...g..', '.gg.ggg.gg..', '.gyggrggyg..', '.gggggggggg.', '.gyggyggyg..', '.ggggggggg..', '.GGGGGGGGG..', '............', '............', '............', '............'],
  box: ['............', '..22222222..', '.2333333332.', '.2111111112.', '.2222222222.', '.21111r1112.', '.2111rrr112.', '.21111r1112.', '.2111111112.', '.2111111112.', '.2222222222.', '............'],
  hand: ['....1.1.....', '...111111...', '...1111111..', '...11111111.', '1..11111111.', '11.1111111..', '.1111111111.', '..111111111.', '...1111111..', '....11111...', '.....111....', '............'],
  shade: ['....1111....', '...111111...', '..11w11w11..', '..11111111..', '..11111111..', '..1111111...', '...111111...', '...11111....', '....1111....', '...11.11....', '..11..11....', '..1...1.....'],
  saddle: ['............', '..2.......2.', '..21.....12.', '..2111111 2.', '..21111112..', '..21333112..', '.2113333112.', '.2111111112.', '..2g2222g2..', '...g....g...', '...gg...gg..', '............'],
  tassel: ['.....oo.....', '....o..o....', '.....oo.....', '....1331....', '....1111....', '...gggggg...', '...131111...', '...131111...', '..13111111..', '..11111111..', '..1.11.1.1..', '..1.1..1.1..'],
  // r8 gfx: 가문 화면용 — 관·혼인 고리·요람·가문 문장(깃대 방패)·지팡이(노년)
  memorial: ['............','....2222....','...211112...','..21111112..','..21131112..','..21131112..','..21131112..','..21111112..','..21111112..','.2222222222.','.2111111112.','.2222222222.'],
  rings: ['............', '...c........', '..111.......', '.1...1.333..', '1.....1...3.', '1....31....3', '1....31....3', '.1...3.....3', '..111.3...3.', '.......333..', '............', '............'],
  cradle: ['............', '.2222.......', '213312......', '2311.2......', '231.........', '231..www....', '21lwwwwwll12', '211111111112', '.2111111112.', '..22222222..', '.22......22.', '..22222222..'],
  fcrest: ['.2222222222.', '.2133333312.', '.21g1111112.', '.21gwww1112.', '.21gwwww112.', '.21gwww1112.', '.21g1111112.', '..2g111112..', '..21g11112..', '...211112...', '....2112....', '.....22.....'],
  cane: ['....2222....', '...21..12...', '...1....1...', '........1...', '.......12...', '......12....', '.....12.....', '....12......', '...12.......', '..12........', '.12.........', '.2..........'],
  gem: ['............', '...333333...', '..33111113..', '.3311111112.', '.2111111112.', '..21111112..', '...211112...', '....2112....', '.....22.....', '............', '............', '............']
};
// 색 묶음: [주색, 어두운 색, 밝은 색]
var C = {
  green: ['#79c267', '#3f8f4c', '#c8f0a0'], blue: ['#62b0ee', '#3572b8', '#d6ecff'], gold: ['#f6cf57', '#c08f2c', '#fff3c4'], ember: ['#f09a4a', '#b8642a', '#ffd9a8'],
  red: ['#e0525e', '#9c2f45', '#ffb0b8'], purple: ['#b181e6', '#7446ad', '#e6d4ff'], teal: ['#4cc0b0', '#2a7f78', '#c8f6ee'], ice: ['#9fe8ec', '#4f9fc0', '#ffffff'],
  steel: ['#cdd5e3', '#8f9ab3', '#ffffff'], iron: ['#8f9ab3', '#5b6480', '#cdd5e3'], stone: ['#a9a394', '#6f6a5c', '#d8d2c2'], bone: ['#efe6d0', '#b9ae96', '#ffffff'],
  wood: ['#a8754a', '#6f4a2c', '#d6a878'], leather: ['#8a5a36', '#5e3a22', '#b98a5e'], grey: ['#7d7a8a', '#4c4858', '#b8b4c4'], dark: ['#4c4060', '#2b2440', '#8a7aa8'],
  bomb: ['#57524a', '#36322d', '#8a857a'], poison: ['#9ccc3c', '#5a8a2a', '#dcf6a0'], violet: ['#8d6be0', '#5a3ea8', '#cdbaf6'], rot: ['#8a9a4a', '#566434', '#c8d48a'],
  paper: ['#e9e2d0', '#b9ae96', '#fffaf0'], white: ['#f4efe2', '#b9ae96', '#ffffff'], shadow: ['#3a3350', '#1b1626', '#6a5f88']
};
function P(t, c, ex) { return [t, c, ex || null]; }      // ex: 그 아이콘만 바꿀 글자 색 { g: '#…' }
var ICON = {
  item: {
    herb: P('leaf', 'green'), mana: P('leaf', 'blue'), endo: P('leaf', 'gold', { o: '#c08f2c' }), bomb: P('bomb', 'bomb'),
    smoke: P('pouch', 'grey', { h: '#cdd5e3' }), salve: P('jar', 'teal'), horn: P('horn', 'bone'), feather: P('feather', 'ice'), ward: P('talisman', 'blue'),
    recall: P('scroll', 'blue'), venom: P('jar', 'poison', { o: '#7446ad', O: '#4c2c7a' }), bell: P('bell', 'bone'), holyw: P('flask', 'white', { 1: '#fff3c4', 3: '#ffffff', 2: '#c8b070' }),
    camp: P('campfire', 'ember'), drum: P('drum', 'red'), frostj: P('jar', 'ice', { o: '#cdd5e3', O: '#8f9ab3' }), sc_bolt: P('scroll', 'gold'), sc_star: P('scroll', 'purple'),
    mg_whet: P('whet', 'stone'), mg_buckler: P('shield', 'wood'), mg_ration: P('sack', 'leather'), mg_boots: P('boot', 'leather'), mg_charm: P('talisman', 'red'), mg_plume: P('feather', 'red'),
    prot: P('talisman', 'gold'),      // 2.1.0 강화 보호 부적
    hush: P('pouch', 'shadow', { h: '#9fe8ec' }), flag: P('banner', 'green'), firepot: P('jar', 'ember', { o: '#57524a', O: '#36322d' }),      // 2.14.0 들판 물건
    mg_bell: P('bell', 'ice'), mg_pouch: P('pouch', 'green', { h: '#c08f2c' }), mg_fang: P('fang', 'bone'), mg_moss: P('gem', 'green')      // 2.14.0 부적 넷
  },
  gear: { sword: P('sword', 'steel'), lance: P('spear', 'steel'), bow: P('bow', 'wood'), wand: P('mace', 'steel', { m: '#f6cf57', 2: '#c08f2c' }), staff: P('staff', 'violet'), heavy: P('plate', 'steel'), light: P('vest', 'leather', { h: '#5e3a22' }), robe: P('robe', 'violet'), fist: P('knuckle', 'steel', { g: '#e0525e' }), gi: P('gi', 'white', { g: '#e0525e' }) },
  misc: { ticket: P('ticket', 'gold'), crest: P('banner', 'red'), gold: P('coinbag', 'leather'),
    memorial: P('memorial', 'wood'), rings: P('rings', 'gold'), cradle: P('cradle', 'wood'), fcrest: P('fcrest', 'red'), cane: P('cane', 'wood') }      // r8 가문 화면: DS.icon('misc', 'coffin'|'rings'|'cradle'|'fcrest'|'cane')
};
// 전설 손질: 전설마다 제 그림 (12×12 형판 · 색 묶음 · 덧칠). 열쇠 = 계열.형 — specOf · keyOf 가 전설이면 이 그림을 쓴다 (금빛 테두리는 등급이 그대로 준다)
var LEG = {
  'sword.grok': ['wood', ['........w.w.', '......w331w.', '.....w33111w', '....w3311112', '....3111112.', '...311112w..', '..31112.....', '..h112......', '.hhH2.......', 'hH..........', 'H...........', '............']],
  'sword.mire': ['iron', ['..........m.', '.........m.m', '..........m.', '.........o..', '........o...', '.......o....', '....2222....', '...213312...', '...2131e2...', '...2111e2...', '...2ee2e2...', '....2222....'], {'e': '#5a8a2a'}],
  'sword.kardan': ['ember', ['.........yt.', '........y3tT', '.......y3tT.', '......y3tT..', '.....y3tT...', '....y3tT....', '...y3tT.....', '.kk3tT......', '..kkT.......', '..Rk........', '.R..k.......', 'R...........'], {'k': '#3a3350'}],
  'sword.ignar': ['bone', ['...........w', '..........w1', '.........w12', '........w12.', '.......w12..', '......312...', '.....312....', '..t.312.....', '.tyt12......', '.tyyr2......', '..trr.......', '...r........']],
  'sword.asura': ['red', ['...........w', '.........gw3', '........w3k2', '.......w3k2g', '..g...w3k2..', '..gg.w3k2...', '...gt3k2....', '..gwtwg..gg.', '...gttggg...', '..g..g......', '.2..........', 'g...........'], {'k':'#452045','g':'#ffbb50','t':'#5bfff1'}],
  'sword.oath': ['steel', ['..........w3', '.........w31', '........w312', '.......w312.', '......w312..', '.....w312...', '..g.w312....', '...gu12.....', '....gg......', '...o..g.....', '..o.........', '.u..........']],
  'sword.thirst': ['steel', ['..........33', '.........331', '........3312', '.......3312.', '......3312..', '.....3r12...', '..R.3r12....', '...Rr2......', '....RR..r...', '...o..R.....', '..o.....r...', '.o..........']],
  'sword.blood': ['red', ['.........312', '........3112', '.......31k2.', '......3112..', '.....31k2...', '....3112....', '.kkk312.....', '..k312......', '...kk.......', '..R..k......', '.R..........', 'R...........'], {'k': '#262036'}],
  'sword.first': ['iron', ['..........3.', '.........331', '.........312', '........312.', '.......3112.', '......312...', '.....3112...', '..h.312.....', '...h12......', '....hh...MM.', '...o..h..Mo.', '..o.......o.']],
  'sword.sun': ['gold', ['..........w3', '.........w31', '........w312', '.......w312.', '......w312..', '.....w312...', '.t.tw312....', '..tyy12.....', '.tyyyt......', '..tyt.......', '.t..t.......', '............']],
  'lance.heron': ['steel', ['..........w3', '.........331', '........3312', '.......o22..', '......o.....', '.....o......', '....o.......', '...ohh......', '..ohgyh.....', '.o.hyyh.....', 'o...hh......', '............']],
  'lance.twin': ['bone', ['......w...w.', '......1w..1w', '......11..11', '.......1221.', '........22..', '.......o....', '......o.....', '.....o......', '....o.......', '...o........', '..ee........', '.eE.........']],
  'lance.volko': ['iron', ['.........33.', '........3313', '.......33..1', '......o32..2', '.....o......', '....o.......', '...o........', '..ol........', '.ol.l.......', 'ol...l......', '.....l......', '....l.......']],
  'lance.keeper': ['iron', ['...33113....', '..31...113..', '.31...o..13.', '.2...o....2.', '....o.......', '...o........', '..o.........', '.o..........', 'o...........', '............', '............', '............']],
  'lance.dawn': ['gold', ['..g.........', '..oyyyyt....', '..oyy3yytt..', '..oy333yt...', '..oyy3yyt...', '..otttttt...', '..ot..t.....', '..o.........', '..o.........', '..o.........', '..o.........', '..O.........']],
  'lance.moon': ['ice', ['........333.', '.......3...3', '..........13', '.........113', '........1132', '.......o222.', '......o.....', '.....o......', '....o.......', '...o........', '..o.........', '.o..........']],
  'lance.finish': ['steel', ['...........w', '..........w3', '.........w31', '........r12.', '.......rro..', '......rro...', '.....r.o....', '......o.....', '.....o......', '....o.......', '...o........', '..O.........']],
  'lance.wyrm': ['bone', ['..........w1', '.........w12', '........w12.', '.......1112.', '......1.2...', '.....1......', '....121.....', '...1........', '..121.......', '.1..........', '121.........', '............']],
  'bow.shara': ['ember', ['...rR.......', '....R2......', '....12y.....', '...12..y....', '..12....y...', '..1.....y...', '..12....y...', '..1.....y...', '..12....y...', '...12..y....', '....12y.....', '....22......']],
  'bow.hagen': ['wood', ['............', '.M........M.', '.mM......Mm.', '..mM....Mm..', '...myyyym...', '.1111331111.', '....1332....', '....12......', '....12..ll..', '....12..lk..', '.....22.ll..', '............'], {'m': '#cdd5e3', 'M': '#8f9ab3'}],
  'bow.harpy': ['wood', ['....12c.....', '...1..yc....', '..1....y....', '..1....yw...', '.c1....y....', 'cw1....yc...', '.c1....y....', '..1....yw...', '..1....y....', '...1..yc....', '....12c.....', '............']],
  'bow.pierce': ['wood', ['....122.....', '...1..y2....', '..1....y....', '..1....y....', '.1.....y....', 'mmmmmmmmmmmw', '.1.....y..w.', '.1.....y....', '..1....y....', '..1....y....', '...1..y2....', '....122.....'], {'m': '#cdd5e3'}],
  'bow.gale': ['teal', ['....123.....', '...1..y3....', '..1....y.c..', '..1....y..c.', '.1.....y.cc.', '.1.....y....', '.1.....y.c..', '.1.....y..c.', '..1....ycc..', '..1....y....', '...1..y3....', '....123.....']],
  'bow.final': ['wood', ['....122.....', '...1..y2....', '..1....y....', '..1....y....', '.1.....y....', '.1rrmmmmmmw.', '.1.....y....', '.1.....y....', '..1....y....', '..1....y....', '...1..y2....', '....122.....'], {'m': '#cdd5e3'}],
  'wand.tormak': ['bone', ['.......3....', '......31....', '.....312.1..', '.....1123...', '.....22113..', '......2222..', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'g...........']],
  'wand.king': ['gold', ['.......g.g.g', '.......ggggg', '.......gpg1g', '........ggg.', '.......2....', '......2.....', '.....1......', '....2.......', '...1........', '..2.........', '.g..........', 'g...........']],
  'wand.morga': ['iron', ['.....e..e...', '....e.ee.e..', '.....e..e...', '......mm....', '.....m..m...', '....221122..', '...2133112..', '...2e1e1e2..', '...2111112..', '....22222...', '.....2.2....', '............'], {'e': '#9ccc3c'}],
  'wand.scale': ['gold', ['.....oo.....', '..1111111...', '..2..o..2...', '.2.2.o.2.2..', '2...2o2...2.', '22222o22222.', '.....o......', '.....o......', '.....o......', '....111.....', '...13112....', '...22222....']],
  'wand.mercy': ['white', ['.....rr.rr..', '....r33r33r.', '....r3333rr.', '.....r33rr..', '......rrr...', '.......g....', '......o.....', '.....o......', '....o.......', '...o........', '..o.........', '.g..........'], {'r': '#ffb0b8', '3': '#ffffff'}],
  'wand.bell': ['gold', ['........22..', '.......2332.', '......231112', '.....2311112', '......211112', '.....o.2.2..', '....o...y...', '...o........', '..o.........', '.o..........', 'g...........', '............']],
  'staff.pippin': ['purple', ['........y...', '.y.....yyy..', '......yyyyy.', '.......yyy..', '....y.y.y.y.', '......P.....', '.....P......', '....P...y...', '...P........', '..P.........', '.P......y...', 'P...........']],
  'staff.orbel': ['paper', ['.........y..', '........yyy.', '.........y..', '........1...', '.......k1...', '.......1....', '......k1....', '......1.....', '.....k1.....', '.....1......', '....k1......', '....2.......'], {'k': '#5e3a22'}],
  'staff.apostle': ['dark', ['.......y....', '......yty...', '.....ytrty..', '.....trrrt..', '......2r2...', '......1.....', '.....1......', '....3.......', '...1........', '..1.........', '.1..........', '1...........']],
  'staff.echo': ['blue', ['...3333.....', '..3....3....', '.3..11..3...', '.3.1331.3...', '.3.1331.3...', '.3..11..3...', '..3.o..3....', '...3o33.....', '....o.......', '...o........', '..o.........', '.o..........']],
  'staff.lamp': ['wood', ['.....111....', '....1..1....', '......kk....', '.....gggg...', '....gyyyyg..', '....gytyyg..', '....gyttyg..', '.....gggg...', '....1..GG...', '...1........', '..1.........', '.2..........']],
  'staff.spark': ['ember', ['......t..y..', '...y..3t....', '.....3113...', '....t1yy1t..', '.....31132..', '..t...22..y.', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'o...........']],
  'heavy.bargan': ['iron', ['............', '.333....333.', '.3113333113.', '.2111331112.', '..2111t1112.', '..21tttt12..', '..21tyyt12..', '..21ttt112..', '..2111t112..', '..21111112..', '..22222222..', '............']],
  'heavy.warden': ['stone', ['............', '.333....333.', '.3113333113.', '.2111k31112.', '..2111k112..', '..211k1112..', '..21k11k12..', '..2111k112..', '..21k11112..', '..211k1112..', '..22222222..', '............'], {'k': '#6f6a5c'}],
  'heavy.gate': ['iron', ['............', '.333....333.', '.3113333113.', '.2111111112.', '.oooooooooo.', '.O21g11g12O.', '..211kk112..', '..211kk112..', '..2111k112..', '..21111112..', '..22222222..', '............']],
  'heavy.roen': ['steel', ['............', '.ggg....ggg.', '.g11333311g.', '.2111331112.', '..21rrrr12..', '..21rggr12..', '..21rggr12..', '..211rr112..', '..2111r112..', '..21111112..', '..2gggggg2..', '............']],
  'heavy.wyrm': ['bone', ['............', '.3w3....3w3.', '.3113333113.', '.2121121212.', '..21212121..', '..12121212..', '..21212121..', '..12121212..', '..21212121..', '..12121212..', '..22222222..', '............']],
  'heavy.mirror': ['steel', ['............', '.333....333.', '.3113333113.', '.2111111112.', '..21cccc12..', '..2cwwcc12..', '..2cwcccc2..', '..2ccccc12..', '..21cccc12..', '..21111112..', '..22222222..', '............']],
  'heavy.wall': ['stone', ['.3.3....3.3.', '.333....333.', '.3113333113.', '.2111111112.', '..22222222..', '..21121112..', '..22222222..', '..11211121..', '..22222222..', '..21121112..', '..22222222..', '............']],
  'heavy.elder': ['blue', ['............', '.333....333.', '.3113333113.', '.2111331112.', '..21111112..', '..2111g112..', '..211ggg12..', '..2111g112..', '..21111112..', '..21111112..', '..22222222..', '............']],
  'heavy.heal': ['green', ['............', '.333....333.', '.3113333113.', '.2131313112.', '..13131312..', '..31rr1r31..', '..1rrrrr12..', '..31rrr131..', '..131r1312..', '..31313131..', '..22222222..', '............']],
  'light.shewolf': ['grey', ['.3........3.', '.33......33.', '.3133..3313.', '.211133112..', '..2111111...', '..311w1w13..', '..21111112..', '..3111111...', '..21111112..', '..3112112...', '..2.2..2.2..', '............']],
  'light.tomb': ['stone', ['...tttttt...', '..tt3333tt..', '.tt311113tt.', '.t31h11h13t.', '..t311113t..', '..21h11h12..', '..21111112..', '..2hhhhhh2..', '..21111112..', '..21111112..', '..22222222..', '............'], {'t': '#c08f2c'}],
  'light.basil': ['green', ['............', '..33....33..', '.3123..3213.', '.21212212121', '..121212121.', '..212121212.', '..121212121.', '..212121212.', '..121212121.', '..212121212.', '..22222222..', '............']],
  'light.swarm': ['dark', ['.k..k...k...', '...........k', '..3.....3...', '.313...313..', '.3113.3113..', '.31113111p..', '.3111p1113..', '..311p113...', '..31p1p13...', '...31113....', '....222.....', '............'], {'k': '#1b1626', 'p': '#79c267'}],
  'light.young': ['leather', ['............', '...hh..hh...', '..h11hh11h..', '..h111111h..', '...h1111h...', '...h11g1h...', '...h1ggg1...', '...h11g1h...', '...h1111h...', '...hhhhhh...', '............', '............'], {'h': '#5e3a22'}],
  'light.trick': ['purple', ['....2222....', '...211112...', '..21dddd12..', '..21dddd12..', '..2y1g11y2..', '.211y11y112.', '.21y1111112.', '.211111y112.', '2111y1111y12', '21y1111y1112', '211111111112', '22.22.22.22.'], {'d': '#2b2440'}],
  'light.rage': ['red', ['............', '..hh....hh..', '.h11h..h11h.', '.h1k1hh1k1h.', '..hk11111h..', '..h1k1ww1h..', '..h11wkwh...', '..h11ww1kh..', '..h1111k1h..', '..h111111h..', '..hhhhhhhh..', '............'], {'h': '#5e3a22', 'k': '#262036'}],
  'light.post': ['leather', ['.....c......', '..hhcwc.hh..', '.h11hcch11h.', '.h111hh111h.', '..h1ll111h..', '..hl11l11h..', '..l1111l1h..', '.lllll11lh..', '.lLLLl111h..', '.llll1111h..', '..hhhhhhhh..', '............'], {'h': '#5e3a22'}],
  'robe.nuri': ['blue', ['....3333....', '...3....3...', '...111111...', '..11111111..', '..1cc1111c..', '..c11cc1c1..', '..1111111...', '.1cc11111c..', '.c11cc11c1..', '.1111111111.', '.2c22c22c22.', '............']],
  'robe.belmar': ['dark', ['....3333....', '...3....3...', '...111111...', '..11111111..', '..111rr111..', '..11rrrr11..', '..111rr11...', '.1111r1111..', '.111111111..', '.1111111111.', '.gggggggggg.', '............']],
  'robe.ilva': ['ice', ['.3333333333.', '.3w1w1w1w13.', '.1111111111.', '..11111111..', '..111w1111..', '..1w1w1w11..', '..11www111..', '..1w1w1w11..', '..111w1111..', '.1111111111.', '.2.2.2.2.2..', '............']],
  'robe.glacia': ['ice', ['....3333....', '...3....3...', '...1w11w1...', '..1w2112w1..', '..w211112w..', '..1w2112w1..', '..11w11w1...', '.1w2112w1...', '.w211112w1..', '.1w2112w111.', '.c2c2c2c2c..', '..c.c.c.c...']],
  'robe.ghost': ['white', ['....3333....', '...311113...', '..31k11k13..', '..3111111...', '..31111113..', '..3111111...', '.31111111...', '.311111113..', '.3111111113.', '.31111111131', '.31.31.31.3.', '..3..3..3...'], {'k': '#3a3350'}],
  'robe.star': ['shadow', ['....3333....', '...3....3...', '...111y11...', '..11111111..', '..1y111y11..', '..1111111...', '..11y11111..', '.1111111y1..', '.1y1111111..', '.11111y1111.', '.2222222222.', '............']],
  'robe.clear': ['teal', ['....3333....', '...3....3...', '...111111...', '..11111111..', '..1111w111..', '..111ww111..', '..11wwww1...', '.111wwww1...', '.1111ww111..', '.1111111111.', '.2222222222.', '............']],
  'robe.well': ['blue', ['....3333....', '...3.cc.3...', '...1c11c1...', '..111cc111..', '..1111c111..', '..1111111...', '..1ooooo1...', '.11o333o11..', '.111ooo111..', '.1111111111.', '.2222222222.', '............']],
  'fist.mill': ['stone', ['............', '...33333....', '..3k3k3k3...', '..31111112..', '..311k11112.', '..31111k112.', '...21k11112.', '....2111112.', '.....21112..', '.....2hhh2..', '.....22222..', '............'], {'k': '#6f6a5c'}],
  'fist.tide': ['blue', ['........c...', '...33333.c..', '..3w3w3w3...', '..31111112..', '..3cc1cc112.', '..3111111c2.', '...2cc1cc12.', '....2111112.', '.....2cc12..', '.....2www2..', '.....22222..', '............']],
  'fist.cloud': ['steel', ['.ww.....y...', 'w33w...yy...', '.ww33333y...', '..3g3g3gy...', '..311111y2..', '..311111112.', '...21111112.', '....2111112.', '.....21112..', '.....2uuu2..', '.....22222..', '............']],
  'fist.ember': ['red', ['......y.....', '...y3333t...', '..3y3y3y3...', '..31tt1112..', '..31ytt1112.', '..311tt1112.', '...21111112.', '....2111112.', '.....21112..', '.....2kkk2..', '.....22222..', '............'], {'k': '#262036'}],
  'gi.wind': ['white', ['............', '..11.33.11..', '.111.33.111.', '.1113..3111.', '..11.33.11..', '..111..111..', '..eeeeeeee..', '..11e11e11..', '..111..111..', 'c.11....11.c', '.c22....22c.', '............']],
  'gi.isle': ['grey', ['............', '..11.33.11..', '.111h33h111.', '.111h..h111.', '..11.hh.11..', '..111hh111..', '..1111h111..', '..11111111..', '..111..111..', '..11....11..', '..22....22..', '............'], {'h': '#6f4a2c'}],
  'gi.sand': ['ember', ['...llll.....', '..l11.3l11..', '.111.33.111.', '.1113..3111.', '..11.33.11..', '..111..111..', '..hhhhhhhh..', '..11h11h11..', '..111..111..', '..11....11..', '..22....22..', '............'], {'1': '#e0b878', '2': '#a8754a', '3': '#fff0c8', 'h': '#8a5a36'}],
  'gi.spire': ['shadow', ['............', '..11.33.11..', '.111.33.111.', '.1113..3111.', '..11.33.11..', '..111..111..', '..rrrrrrrr..', '..11r11r11..', '..111..1.1..', '..11....1...', '..2.2...22..', '............']],
  // 2.14.0 들판 보스의 전설 · 들판 전설
  'sword.ashw': ['grey', ['..........w3', '.........w31', '........w312', '.......3312.', '......3312..', '.m...3312...', '.mm.3312....', '.mMm312.....', '..mMk2......', '...kkmm.....', '..k..mMm....', '.k....mm....']],
  'lance.claw': ['red', ['.......33.33', '......31...1', '......1...12', '......12.12.', '.......122..', '......o2....', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'O...........']],
  'bow.scale': ['shadow', ['....132.....', '...1..y2....', '..3....y....', '..1....y....', '.3.....y....', '.1.....y.t..', '.3.....y....', '.1.....y....', '..3....y....', '..1....y....', '...1..y2....', '....132.....']],
  'bow.hunt': ['gold', ['....122.....', '...1..y2....', '..1....y....', '..1....y....', '.1.....y.rr.', '.1.....y.rr.', '.1.....y.gg.', '.1.....ygyyg', '..1....y.gg.', '..1....y....', '...1..y2....', '....122.....']],
  'wand.horn': ['stone', ['.....l...l..', '.....ll.ll..', '......2l2...', '.....21312..', '.....21112..', '......222...', '.....o......', '....o.......', '...o........', '..o.........', '.o..........', 'g...........']],
  'staff.lost': ['dark', ['.......u....', '......uUu...', '.....uU3Uu..', '.....uUUUu..', '......uuu...', '......1.....', '.....1......', '....1....u..', '...1........', '..1.........', '.1..........', '2...........']],
  'fist.crack': ['iron', ['............', '...33333....', '..3g3g3g3...', '..311k1112..', '..3111k1112.', '..311k11112.', '...211k1112.', '....21k1112.', '.....21k12..', '.....2ggg2..', '.....22222..', '............']],
  'fist.pack': ['leather', ['...w.w.w....', '...33333....', '..3w3w3w3...', '..31111112..', '..311111112.', '..31hhhh112.', '...21111112.', '....2111112.', '.....21112..', '.....2rrr2..', '.....22222..', '............'], {'h': '#5e3a22'}],
  'heavy.watch': ['teal', ['............', '.333....333.', '.3113333113.', '.2111111112.', '..21wwww12..', '..2wwkkww2..', '..21wwww12..', '..21111112..', '..21211212..', '..21111112..', '..22222222..', '............']],
  'heavy.coal': ['bomb', ['............', '.333....333.', '.3113333113.', '.2111t11112.', '..21t1r112..', '..211ty112..', '..21r1t112..', '..2t111r12..', '..211t1112..', '..21111112..', '..2rtrtrt2..', '............']],
  'light.wolf': ['dark', ['.3........3.', '.33......33.', '.3133..3313.', '.211133112..', '..2111111...', '..31k1r113..', '..21k11112..', '..3111111...', '..21111112..', '..3112112...', '..2.2..2.2..', '............']],
  'light.road': ['wood', ['.....yy.....', '..hh....hh..', '.h11h..h11h.', '.h111hh111h.', '..h111111h..', '..h11ll11h..', '..h1l11l1h..', '..hl1111lh..', '..hl1111lh..', '..h111111h..', '..hhhhhhhh..', '............'], {'h': '#5e3a22'}],
  'robe.moss': ['green', ['....3333....', '...3....3...', '...111111...', '..11E11111..', '..1111E111..', '..1E111111..', '..11111E1...', '.111E11111..', '.1E1111E11..', '.1111E11111.', '.2E22E22E22.', '............']]
};
LEG['sword.trueasura'] = LEG['sword.asura'];
ICON.leg = {}; for (var lk in LEG) { T['leg:' + lk] = LEG[lk][1]; ICON.leg[lk] = P('leg:' + lk, LEG[lk][0], LEG[lk][2] || null); }
var PAL0 = null, cache = {}, sheet = null, seq = 0;
function pal(spec) {
  var b = DS.PAL || {}, p = {}, k, c = C[spec[1]] || C.grey;
  if (!PAL0) { PAL0 = {}; for (k in b) PAL0[k] = b[k]; }
  for (k in PAL0) p[k] = PAL0[k];
  p['1'] = c[0]; p['2'] = c[1]; p['3'] = c[2];
  if (spec[2]) for (k in spec[2]) p[k] = spec[2][k];
  return p;
}
// 장비 그림의 재질: +0~3 쇠 · +4~7 강철 · +8~13 금테 · +14 부터 별빛 (g.mat, 유니크는 한 칸 위), 전설은 금. 천·가죽 갑옷은 색만 짙어진다
var GEAR_MAT = { iron: ['#8f9ab3', '#5b6480', '#cdd5e3'], steel: ['#cdd5e3', '#8f9ab3', '#ffffff'], gild: ['#e6e0d0', '#c08f2c', '#fff6d0'], star: ['#c9b8ff', '#7446ad', '#ffffff'], gold: ['#f6cf57', '#c08f2c', '#fff3c4'] };
function gearBand(g) { var m = g.mat || 1; return g.uniq ? 'gold' : m >= 8 ? 'star' : m >= 5 ? 'gild' : m >= 3 ? 'steel' : 'iron'; }      // 2.1.0: 단이 없다 — 강화할수록 빛깔이 오른다 (g.mat)
function gearSpec(g) {
  var b = ICON.gear[g.cat], band = gearBand(g), ex = {}, k, m = GEAR_MAT[band];
  if (b[2]) for (k in b[2]) ex[k] = b[2][k];
  if (b[1] === 'steel') { ex[1] = m[0]; ex[2] = m[1]; ex[3] = m[2]; }
  else if (band === 'gold' || band === 'star') { ex.g = band === 'gold' ? '#fff3c4' : '#e6d4ff'; ex.o = m[1]; }
  if (band === 'gild' || band === 'gold' || band === 'star') ex.g = band === 'star' ? '#e6d4ff' : '#f6cf57';
  return [b[0], b[1], ex];
}
function legKey(g) { var k = g && g.uniq ? g.cat + '.' + g.line : ''; return k && (ICON.leg[k] || g.pouch) ? k : ''; }      // 전설 손질: 그 전설만의 그림이 있으면 그 열쇠
function specOf(kind, id) {
  var I = ICON[kind] || {}, s = I[id];
  if (s) return s;
  if (kind === 'gear') { var g = DS.gear && DS.gear(id), lk = legKey(g); if (lk) return ICON.leg[lk]; if (g && ICON.gear[g.cat]) return gearSpec(g); }
  return null;
}
// 12×12 형판 → 14×14 캔버스 (빈칸 중 칠한 칸과 맞닿은 곳에 검은 테두리)
function paint(spec) {
  // 2.15.0: 벡터 그림이 있는 형판(소모품 · 부적 · 재화 · 가문 · 장비 칸)은 유닛 그림과 같은 선 · 두 톤으로 그린 것을 쓴다 (icons.js DS.ICON_VEC). 픽셀 그림 모드와 전설 고유 그림은 아래 픽셀 형판 그대로
  if (DS.ICON_VEC && DS.iconVec !== false && DS.ART !== 'pixel' && DS.TOON !== false && DS.ICON_VEC.has(spec[0])) { try { var vc = DS.ICON_VEC.draw(spec[0], pal(spec)); if (vc) return vc; } catch (ve) { /* 실패하면 픽셀 그림 */ } }
  var rows = T[spec[0]], p = pal(spec), cv = document.createElement('canvas'), g, x, y, ch, on = [], k = DS.PAL ? DS.PAL.k : '#1b1626';
  cv.width = 14; cv.height = 14; g = cv.getContext('2d');
  for (y = 0; y < 14; y++) { on.push([]); for (x = 0; x < 14; x++) { ch = (rows[y - 1] || '')[x - 1]; on[y].push(ch && ch !== '.' && ch !== ' ' && p[ch] ? ch : null); } }
  g.fillStyle = k;
  for (y = 0; y < 14; y++) for (x = 0; x < 14; x++) if (!on[y][x] && ((on[y - 1] && on[y - 1][x]) || (on[y + 1] && on[y + 1][x]) || on[y][x - 1] || on[y][x + 1])) g.fillRect(x, y, 1, 1);
  for (y = 0; y < 14; y++) for (x = 0; x < 14; x++) if (on[y][x]) { g.fillStyle = p[on[y][x]]; g.fillRect(x, y, 1, 1); }
  // r4 hd: 같은 형판을 2배(28×28)로 굽는다 — 스프라이트와 같은 손질(모서리 반 픽셀·안쪽 빛과 그늘). CSS 쪽은 background-size 로 크기를 정하므로 그대로 맞는다
  if (DS.hdBake) try {
    var rows2 = [];
    for (y = 0; y < 14; y++) { var rr = ''; for (x = 0; x < 14; x++) rr += on[y][x] ? (on[y][x] === 'k' ? 'K' : on[y][x]) : (((on[y - 1] && on[y - 1][x]) || (on[y + 1] && on[y + 1][x]) || on[y][x - 1] || on[y][x + 1]) ? 'k' : '.'); rows2.push(rr); }
    var cf = function (ch) { return ch === 'k' ? k : ch === 'K' ? p.k : p[ch]; };
    return DS.bakeRows && DS.HD2 !== false ? DS.bakeRows(rows2, 14, cf) : DS.hdBake(rows2, 14, cf, false);      // r11: 1px 외곽선
  } catch (e) { /* 실패하면 14×14 그대로 */ }
  return cv;
}
function keyOf(kind, id) { if (kind === 'crest') return 'crest:' + id; var g = kind === 'gear' && DS.gear ? DS.gear(id) : null, lk = legKey(g); return kind + ':' + (lk ? 'leg:' + lk : g ? g.cat + '.' + gearBand(g) : id); }      // 전설은 그 전설의 열쇠 (강화 단계 · 옵션과 상관없이 한 그림)
DS.iconCanvas = function (kind, id) {
  if (kind === 'crest' && DS.crestCanvas) { try { return DS.crestCanvas(id, 2); } catch (e) { return null; } }      // r11: 가문 문장 (DS.icon('crest', 집 이름))
  var key = keyOf(kind, id);
  if (cache[key] !== undefined) return cache[key] && cache[key].cv;
  if (DS.bellGift && typeof document !== 'undefined' && (key === 'gear:leg:' + DS.bellGift.id || key === 'gear:leg:' + DS.bellGift.trueId)) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 64;
    DS.bellNotice.art(cv.getContext('2d'),0,0,64,key === 'gear:leg:' + DS.bellGift.trueId);
    cache[key] = { cv: cv, cls: null }; return cv;
  }
  var s = specOf(kind, id); if (!s || !T[s[0]] || typeof document === 'undefined') { cache[key] = null; return null; }
  var rare = DS.asura && key === 'gear:leg:' + DS.asura.trueId;
  var blade = DS.asura && (rare || key === 'gear:leg:' + DS.asura.id);
  cache[key] = { cv: blade ? DS.asura.icon(rare) : paint(s), cls: null };
  return cache[key].cv;
};
// 등급(1 일반 … 5 전설): 테두리 색
DS.iconGrade = function (kind, id) {
  if (kind === 'gear') { var g = DS.gear && DS.gear(id); return g && g.grade ? g.grade : 1; }
  if (kind === 'item') {
    var it = DS.ITEMS && DS.ITEMS[id]; if (!it) return 1;
    if (['herb', 'mana', 'endo', 'bomb'].indexOf(id) >= 0) return 1;
    if (it.merc) return id === 'mg_plume' ? 3 : 2;
    if (it.forge) return 4;      // 강화 보호 부적
    return it.town ? 2 : (it.max === 1 ? 4 : 3);
  }
  return kind === 'misc' && id === 'crest' ? 5 : 2;
};
// 4.4.0: 소모품의 3D 렌더 (assets/bl/ic_*.webp). 가게 · 가방의 마나초 · 기운초는 예전처럼 푸른 잎 · 누런 잎 (아래 단추는 예전처럼 병)
var BL3_ITEM = { herb: 'ic-herb', mana: 'ic-it-mana', endo: 'ic-it-endo', camp: 'ic-it-camp', smoke: 'ic-it-smoke', drum: 'ic-it-drum', hush: 'ic-it-hush', flag: 'ic-it-flag', salve: 'ic-it-salve', horn: 'ic-it-horn', ward: 'ic-it-ward', firepot: 'ic-it-firepot' };
function bl3Of(kind, id) {
  var n = kind === 'item' ? BL3_ITEM[id] : kind === 'misc' && id === 'ticket' ? 'ic-ticket' : kind === 'misc' && id === 'gold' ? 'ic-coin' : '';
  if (kind === 'gear') {      // 4.5.0 장비: 계열마다 한 모델, 빛깔은 재질 단계(iron · steel · gild · star) (tools/blender/gear_*.py · gear_look.py)
    var g = DS.gear && DS.gear(id), lk = g ? legKey(g) : '';
    if (g && ICON.gear[g.cat] && !lk) n = 'gr-' + g.cat + '-' + gearBand(g);      // 전설은 저마다 제 그림이 있어 그대로 둔다 (한 모델에 빛깔만 바꾸면 서로 구분이 안 된다)
  }
  return n && DS.blHas && DS.blHas(n) ? n : '';
}
function cssClass(kind, id) {
  var key = keyOf(kind, id), cv = DS.iconCanvas(kind, id), e = cache[key];
  if (!cv || !e) return null;
  if (e.cls) return e.cls;
  try {
    if (!sheet) { var st = document.createElement('style'); st.id = 'gfxIcons'; document.head.appendChild(st); sheet = st.sheet; }
    e.cls = 'gi-' + (++seq);
    sheet.insertRule('.gi.' + e.cls + ' { background-image: url(' + cv.toDataURL() + '); }', sheet.cssRules.length);
    if (DS.asura && (key === 'gear:leg:' + DS.asura.id || key === 'gear:leg:' + DS.asura.trueId)) sheet.insertRule('#app .gi.' + e.cls + ' { image-rendering:auto }',sheet.cssRules.length);
    var b3 = bl3Of(kind, id); if (b3) sheet.insertRule('html.lux .gi.' + e.cls + ' { background-image: var(--bl-' + b3 + '); }', sheet.cssRules.length);      // 4.4.0: 3D 렌더가 있으면 고급 차림에서는 그것으로
  } catch (x) { e.cls = null; }
  return e.cls;
}
// 화면 쪽이 쓰는 함수: '<span class="ico gi g3 gi-7"></span>' — 그림이 없으면 지금처럼 첫 글자 네모 (등급색 테두리는 같다)
// kind: 'item' | 'gear' | 'misc'('ticket' 'crest' 'gold'). opt: { size: 픽셀(기본 32), grade: 등급 덮어쓰기, cls: 덧붙일 클래스 }
DS.iconHtml = function (kind, id, opt) {
  opt = opt || {};
  var gr = opt.grade || DS.iconGrade(kind, id), c = null, sz = opt.size && opt.size !== 32 ? ' style="width:' + opt.size + 'px;height:' + opt.size + 'px;background-size:' + (opt.size - 4) + 'px"' : '';
  try { c = cssClass(kind, id); } catch (x) { c = null; }
  if (c) return '<span class="ico gi g' + gr + ' ' + c + (opt.cls ? ' ' + opt.cls : '') + '"' + sz + '></span>';
  var nm = kind === 'item' && DS.ITEMS && DS.ITEMS[id] ? DS.ITEMS[id].name : String(id || '?');
  return '<span class="ico gi gtx g' + gr + (opt.cls ? ' ' + opt.cls : '') + '"' + sz + '>' + String(nm).charAt(0).replace(/[<>&"]/g, '') + '</span>';
};
// 화면이 아직 iconHtml 을 쓰지 않아도: 지금의 소모품 네모(<span class="ico i-키">)에 그림을 덧입힌다 (CSS 규칙만 꽂는다)
var GCOL = ['', '#4a4466', '#4f8a45', '#3f9aa8', '#9a70d8', '#f0b64a'];
DS.iconAutoCss = function () {
  if (typeof document === 'undefined' || !DS.ITEMS) return 0;
  var n = 0, k, cv;
  try {
    if (!sheet) { var st = document.createElement('style'); st.id = 'gfxIcons'; document.head.appendChild(st); sheet = st.sheet; }
    for (k in DS.ITEMS) {
      if (!/^[a-z0-9_]+$/i.test(k) || !(cv = DS.iconCanvas('item', k))) continue;
      var url = cv.toDataURL();
      sheet.insertRule('.ico.i-' + k + ' { width: 32px; height: 32px; flex: none; box-sizing: border-box; border: 2px solid ' + GCOL[DS.iconGrade('item', k)] + '; border-radius: 7px; background: #1a1629 url(' + url + ') center / 28px 28px no-repeat; image-rendering: ' + (DS.TOON !== false ? 'auto' : 'pixelated') + '; font-size: 0; color: transparent; }', sheet.cssRules.length);
      sheet.insertRule('.ico.i-' + k + '::after { content: none; }', sheet.cssRules.length);
      var b3 = bl3Of('item', k); if (b3) { sheet.insertRule('html.lux .ico.i-' + k + ' { background-image: var(--bl-' + b3 + '); }', sheet.cssRules.length); sheet.insertRule('html.lux .act.item[data-it="' + k + '"] .num::before { background-image: var(--bl-' + b3 + '); }', sheet.cssRules.length + 0); }
      sheet.insertRule('.act.item[data-it="' + k + '"] .num::before { content: ""; display: inline-block; width: 14px; height: 14px; margin: 0 3px -2px 0; background: url(' + url + ') center / 14px 14px no-repeat; image-rendering: ' + (DS.TOON !== false ? 'auto' : 'pixelated') + '; }', sheet.cssRules.length);      // 전투 아이템 버튼: 개수 앞에 작은 그림
      n++;
    }
  } catch (x) {}
  return n;
};
if (typeof document !== 'undefined') setTimeout(function () { DS.iconAutoCss(); }, 0);
// r13 toon: 창 속 초상(<i data-spr> → canvas.px)은 화면 쪽이 「굽힌 폭 ÷ 2」로 CSS 크기를 정한다 — 카툰 그림(4배)은 그 절반으로 바로잡고 매끈하게 그린다
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') (function () {
  function fix(c) {
    if (c.__tf || DS.TOON === false) return; c.__tf = 1;
    var X = DS.TOON_X || 4, w = c.width;
    if (DS.ART === 'new' && DS.artBustFor) {      // r14 새 그림: 논리 폭으로 크기를 바로잡고, 사람이면 가슴 위 큰 그림(초상)으로 바꿔 그린다
      var ab = DS.artBustFor(c);
      if (ab) {
        var sw0 = parseFloat(c.style.width), sh0 = parseFloat(c.style.height); if (!sw0) return;
        var k0 = 2 * ab.lw / w; c.style.width = sw0 * k0 + 'px'; c.style.height = sh0 * k0 + 'px'; c.style.imageRendering = 'auto'; c.classList.add('toon', 'art');
        if (ab.bust) { c.width = ab.bust.width; c.height = ab.bust.height; c.getContext('2d').drawImage(ab.bust, 0, 0); c.classList.add('bust'); }
        return;
      }
    }
    if (c.artSrc && c.artSrc.lw) { var w1 = parseFloat(c.style.width), h1 = parseFloat(c.style.height), k1 = 2 * c.artSrc.lw / w; if (w1) { c.style.width = w1 * k1 + 'px'; c.style.height = h1 * k1 + 'px'; c.style.imageRendering = 'auto'; c.classList.add('toon'); } return; }      // 7.8.1: 못 알아봐도 크기는 맞춘다
    if (w !== 16 * X && w !== 24 * X) return;
    var sw = parseFloat(c.style.width), sh = parseFloat(c.style.height); if (!sw) return;
    c.style.width = sw * 2 / X + 'px'; c.style.height = sh * 2 / X + 'px'; c.style.imageRendering = 'auto'; c.classList.add('toon');
  }
  function scan(n) { if (n.nodeType !== 1) return; if (n.tagName === 'CANVAS' && n.classList.contains('px')) fix(n); else if (n.querySelectorAll) { var l = n.querySelectorAll('canvas.px'); for (var i = 0; i < l.length; i++) fix(l[i]); } }
  function go() { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) scan(ms[i].addedNodes[j]); }).observe(document.documentElement, { childList: true, subtree: true }); }
  go();
  try { if (DS.TOON !== false) document.documentElement.classList.add('toon'); } catch (e) {}
})();
DS.iconOf = function (kind, id, grade) { return DS.iconHtml(kind, id, grade ? { grade: grade } : null); }; if (!DS.icon) DS.icon = DS.iconOf;      // r26: DS.icon 은 icons.js 의 SVG 아이콘 (옛 이름은 DS.iconOf)      // ui 팀 제안 이름 (같은 것)
DS.iconFlush = function () { cache = {}; };      // 그림 모드를 바꾼 뒤 다시 굽게 (시험 · DS.setArt)
DS.ICON_T = T; DS.ICON = ICON;      // 시험용 (모든 형판을 한 장에 그려 보는 도구가 쓴다)
})();

// ───────── 장면 그림 (2.8) — 타이틀 밤 풍경, 결과 창의 승리 그림, 맺음(엔딩) 새벽 ─────────
// 화면 쪽은 DS.titleArt(캔버스) 를 부르거나(없으면 옛 그림), DS.sceneArt('win'|'ending') 의 <img> HTML 을 끼운다.
(function () {
'use strict';
var TEN = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'], TEN_T = [2, 3, 3, 2, 3, 2, 2, 3, 2, 2], K = '#1b1626';
function sr(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
// 하늘: 띠마다 색, 띠 경계는 격자 무늬로 섞는다 (픽셀 그림의 그라데이션)
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function sky(g, W, top, bot, cols) {      // 4×4 격자 무늬(Bayer)로 띠와 띠 사이를 고르게 섞는다
  var n = cols.length, x, y, v, k;
  for (y = top; y < bot; y++) for (x = 0; x < W; x++) {
    v = (y - top) / (bot - top) * (n - 1) + BAYER[(x & 3) + (y & 3) * 4] / 16 - 0.5;
    k = Math.max(0, Math.min(n - 1, Math.round(v))); g.fillStyle = cols[k]; g.fillRect(x, y, 1, 1);
  }
}
function ridge(g, W, H, base, amp, f1, f2, ph, col) { g.fillStyle = col; for (var x = 0; x < W; x++) { var h = Math.round(base - Math.sin(x * f1 + ph) * amp - Math.sin(x * f2 + ph * 1.7) * amp * 0.55); g.fillRect(x, h, 1, H - h); } }
function disc(g, cx, cy, r, col, shade) { for (var y = -r; y <= r; y++) for (var x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) { g.fillStyle = shade && x + y > r * 0.5 ? shade : col; g.fillRect(cx + x, cy + y, 1, 1); } }
function castle(g, x, y, col) {      // 먼 언덕 위 성채 실루엣 (y = 땅 높이)
  g.fillStyle = col;
  g.fillRect(x, y - 8, 26, 8); g.fillRect(x + 2, y - 14, 5, 14); g.fillRect(x + 19, y - 14, 5, 14); g.fillRect(x + 10, y - 19, 6, 19);
  [[x + 2, y - 15], [x + 4, y - 15], [x + 6, y - 15], [x + 19, y - 15], [x + 21, y - 15], [x + 23, y - 15], [x + 10, y - 20], [x + 12, y - 20], [x + 14, y - 20]].forEach(function (p) { g.fillRect(p[0], p[1], 1, 1); });
  for (var i = 7; i < 19; i += 2) g.fillRect(x + i, y - 9, 1, 1);
  g.fillRect(x + 12, y - 25, 1, 6);
}
// 위·아래 가장자리를 격자 무늬로 지워 화면 바탕에 스며들게 (네모난 그림 경계가 보이지 않게)
function fadeEdges(g, W, H, top, bot) {
  g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
  for (var y = 0; y < top + bot; y++) {
    var yy = y < top ? y : H - 1 - (y - top), q = y < top ? y / top : (y - top) / bot, x;
    for (x = 0; x < W; x++) if (BAYER[(x & 3) + (yy & 3) * 4] / 16 >= q) g.fillRect(x, yy, 1, 1);
  }
  g.restore();
}
var bgCache = {};
function titleBg(W, H) {
  var key = W + 'x' + H; if (bgCache[key]) return bgCache[key];
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d'), r = sr(7), i;
  sky(g, W, 0, 50, ['#120f24', '#16122c', '#1c1736', '#231c42', '#2d2350', '#3a2b5c']);
  // 달: 은은한 빛무리 + 그늘 + 곰보
  g.globalAlpha = 0.08; disc(g, 148, 15, 13, '#fff3c4'); g.globalAlpha = 0.12; disc(g, 148, 15, 10, '#fff3c4'); g.globalAlpha = 1;
  disc(g, 148, 15, 7, '#f4efd8', '#d6cba8'); g.fillStyle = '#d6cba8'; g.fillRect(145, 12, 2, 2); g.fillRect(150, 17, 2, 1); g.fillRect(147, 18, 1, 1);
  ridge(g, W, H, 40, 5, 0.06, 0.017, 1.3, '#2a2448');
  castle(g, 30, 36, '#171329');
  ridge(g, W, H, 50, 4, 0.09, 0.031, 0.4, '#302a55');
  ridge(g, W, H, 58, 2, 0.13, 0.05, 2.2, '#25432f');
  g.fillStyle = '#2f6b3a'; g.fillRect(0, 62, W, H - 62); g.fillStyle = '#4c9a52'; g.fillRect(0, 62, W, 1); g.fillStyle = '#3c8446'; g.fillRect(0, 63, W, 1);
  for (i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? '#285c32' : '#3c8446'; g.fillRect(Math.floor(r() * W), 64 + Math.floor(r() * (H - 64)), r() < 0.3 ? 2 : 1, 1); }
  for (i = 0; i < 26; i++) { var tx = Math.floor(r() * W), ty = 66 + Math.floor(r() * (H - 68)); g.fillStyle = '#5fae5a'; g.fillRect(tx, ty, 1, 2); g.fillRect(tx + 2, ty + 1, 1, 1); g.fillRect(tx + 1, ty - 1, 1, 2); }      // 풀포기
  g.fillStyle = '#5c4a32'; for (i = 0; i < 18; i++) g.fillRect(84 + Math.round(Math.sin(i * 0.5) * 2) - (i >> 1), 63 + i, 6 + (i >> 2), 1);      // 앞으로 뻗은 흙길
  fadeEdges(g, W, H, 10, 6);
  return (bgCache[key] = cv);
}
// 타이틀: 달 밝은 밤, 먼 성채, 열 병과의 지휘관이 깃발을 들고 선다. 별이 반짝이고 반딧불이 떠다니며 가끔 별똥별이 진다.
function titleArtPx(cv) {      // 2.15: 픽셀 그림 모드(DS.ART === 'pixel')는 예전 띠 그림 그대로
  if (!cv.dataset.hd) { cv.dataset.hd = '1'; cv.dataset.w = cv.width; cv.dataset.h = cv.height; cv.width *= 2; cv.height *= 2; }      // r4 hd: 속 해상도만 2배 (CSS 는 width:100%·height:auto 라 크기 그대로) — 지휘관들을 2배 스프라이트로
  var g = cv.getContext('2d'), W = +cv.dataset.w, H = +cv.dataset.h, t = 0, r = sr(11), stars = [], flies = [], i, shoot = { t: -9, x: 0, y: 0 };
  for (i = 0; i < 34; i++) stars.push([Math.floor(r() * W), Math.floor(r() * 40), r() * 6, r() < 0.15]);
  for (i = 0; i < 9; i++) flies.push([r() * W, 50 + r() * 26, r() * 6]);
  var cols = TEN.map(function (c) { return DS.FLAG && DS.FLAG[c] || '#f6cf57'; });
  function draw() {
    if (!cv.isConnected) return;
    t += 1 / 60;
    g.imageSmoothingEnabled = false; g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, W, H); g.drawImage(titleBg(W, H), 0, 0);
    for (i = 0; i < stars.length; i++) { var s = stars[i], a = 0.35 + 0.45 * Math.sin(t * (1.2 + s[2] * 0.3) + s[2] * 7); g.globalAlpha = Math.max(0.1, a); g.fillStyle = s[3] ? '#fff3c4' : '#ffffff'; g.fillRect(s[0], s[1], 1, 1); if (s[3] && a > 0.7) { g.globalAlpha = a * 0.4; g.fillRect(s[0] - 1, s[1], 3, 1); g.fillRect(s[0], s[1] - 1, 1, 3); } }
    g.globalAlpha = 1;
    if (t - shoot.t > 7 && Math.sin(t * 13.7) > 0.995) { shoot.t = t; shoot.x = 40 + Math.floor(r() * 80); shoot.y = 4 + Math.floor(r() * 10); }
    var sp = (t - shoot.t) / 0.6; if (sp >= 0 && sp < 1) { for (i = 0; i < 8; i++) { g.globalAlpha = (1 - sp) * (1 - i / 8); g.fillStyle = '#ffffff'; g.fillRect(Math.round(shoot.x + sp * 40 - i * 2), Math.round(shoot.y + sp * 14 - i * 0.7), 1, 1); } g.globalAlpha = 1; }
    if (Math.sin(t * 2.3) > 0.2) { g.fillStyle = '#f6cf57'; g.fillRect(37, 27, 1, 1); g.fillRect(52, 28, 1, 1); } if (Math.sin(t * 1.7 + 1) > 0) { g.fillStyle = '#ffd98a'; g.fillRect(42, 21, 1, 1); }      // 성채 창불
    g.fillStyle = '#3a3360'; g.fillRect(43, 11 + (Math.sin(t * 6) > 0 ? 0 : 1), 3, 2);      // 성채 깃발
    TEN.forEach(function (c, n) {
      var px = 3 + n * 17 + (n % 2), py = 46 + (n % 2) * 5 + Math.round(Math.sin(t * 3 + n) * 0.6), wv = Math.round(Math.sin(t * 5 + n) * 1), w2 = Math.sin(t * 5 + n + 1) > 0 ? 1 : 0;
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(px + 3, py + 15, 10, 2);
      g.fillStyle = K; g.fillRect(px + 13, py - 13, 1, 16);
      g.fillStyle = K; g.fillRect(px + 14, py - 14, 8 + wv, 6);
      g.fillStyle = cols[n]; g.fillRect(px + 14, py - 13, 6 + wv, 4); g.fillRect(px + 14 + 6 + wv, py - 13 + w2, 1, 3 - w2);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(px + 14, py - 10, 6 + wv, 1);
      g.fillStyle = '#f6cf57'; g.fillRect(px + 13, py - 14, 1, 1);
      g.drawImage(DS.spriteCanvas(c + '_' + TEN_T[n], null, { hd: 1, toon: 0 }), px, py, 16, 16);      // r13: 타이틀은 작은 픽셀 캔버스라 이전 굽기
    });
    for (i = 0; i < flies.length; i++) { var f = flies[i], fx = (f[0] + Math.sin(t * 0.7 + f[2]) * 6 + t * 2) % W, fy = f[1] + Math.sin(t * 1.3 + f[2] * 2) * 3, fa = Math.max(0, Math.sin(t * 2.2 + f[2] * 5)); if (fa < 0.1) continue; g.globalAlpha = fa; g.fillStyle = '#e8ff8a'; g.fillRect(Math.round(fx), Math.round(fy), 1, 1); g.globalAlpha = fa * 0.3; g.fillRect(Math.round(fx) - 1, Math.round(fy), 3, 1); }
    g.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}
// 결과·맺음 그림: <img> HTML 하나 (한 번 그려 dataURL 로 캐시). kind: 'win' 승리(출전 지휘관 셋이 언덕에 깃발을 세운다) · 'ending' 새벽(열 깃발)
var artCache = {};
function partyLooks() {
  var s = DS.G && DS.G.save, out = [];
  if (s && s.party) s.party.forEach(function (id) { var c = s.chars[id]; if (c && DS.lookName) out.push({ spr: (function () { var pl = DS.charLook ? DS.charLook(c, s) : null; return pl && !pl[1] ? pl[0] : DS.lookName(c.cls, DS.tierOfL(c.L)); })(),      /* r27: 가주는 제 모습 */ col: DS.FLAG[c.cls] || '#f6cf57', down: !!c.down, mst: DS.tierOfL(c.L) >= 8 }); });
  return out;
}
function flagOn(g, x, y, col, mst, wv) {
  g.fillStyle = K; g.fillRect(x, y - 15, 1, 17); g.fillRect(x + 1, y - 16, (mst ? 9 : 7) + 1, mst ? 7 : 6);
  g.fillStyle = col; g.fillRect(x + 1, y - 15, mst ? 8 : 6, mst ? 5 : 4); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 1, y - 15 + (mst ? 4 : 3), mst ? 8 : 6, 1);
  if (mst) { g.fillStyle = '#f6cf57'; g.fillRect(x + 1, y - 15, 8, 1); }
  g.fillStyle = '#f6cf57'; g.fillRect(x, y - 16, 1, 1);
}
// r8 gfx: 가문 사건 띠 그림 — 'rite' 장례 · 'wed' 혼인 · 'birth' 출생 · 'revive' 부활. 둘째 인자(선택) { spr, col, spr2, col2 }: 그 사람의 모습·깃발 색 (없으면 주인공)
function memorial(g, x, y) {
  g.fillStyle = K; g.fillRect(x+7,y-4,10,11); g.fillRect(x+5,y+4,14,3);
  g.fillStyle = '#afabc1'; g.fillRect(x+8,y-3,8,7); g.fillRect(x+6,y+5,12,1);
  g.fillStyle = '#676583'; g.fillRect(x+13,y-2,3,6); g.fillRect(x+10,y-1,1,4);
  [1,4,19,22].forEach(function(k) {
    g.fillStyle = '#628960'; g.fillRect(x+k,y+3,1,4);
    g.fillStyle = '#fff5cc'; g.fillRect(x+k-1,y+2,3,2); g.fillRect(x+k,y+1,1,4);
    g.fillStyle = '#ffbd54'; g.fillRect(x+k,y+3,1,1);
  });
}
function heroLook() { var l = partyLooks()[0]; return l || { spr: 'inf_2', col: '#f6cf57' }; }
function person(g, spr, x, y, o) { try { var sc = DS.spriteCanvas(spr, null, { hd: 1, flip: !!(o && o.flip), tint: (o && o.tint) || null }); if (o && o.a) g.globalAlpha = o.a; if (sc.toon) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; } g.drawImage(sc, x, y, 16, 16); g.globalAlpha = 1; } catch (x2) { g.globalAlpha = 1; } }
function famArt(g, kind, W, H, o, r) {
  var me = heroLook(), spr = o.spr || me.spr, col = o.col || me.col, spr2 = o.spr2 || 'cle_2', col2 = o.col2 || '#f6cf57', i, y;
  if (kind === 'rite') {      // 저녁. 반쯤 내린 깃발, 꽃과 비석, 고개 숙인 두 사람, 떠나는 이의 옅은 모습
    sky(g, W, 0, 31, ['#1c1736', '#2a2048', '#4a2c56', '#7a3e5c', '#b0605a', '#d98a5e']);
    ridge(g, W, H, 29, 2, 0.09, 0.035, 2.1, '#2a2040'); g.fillStyle = '#27402e'; g.fillRect(0, 32, W, H - 32); g.fillStyle = '#3c5e42'; g.fillRect(0, 32, W, 1);
    g.fillStyle = K; g.fillRect(52, 5, 1, 29); g.fillRect(53, 15, 10, 7); g.fillStyle = col; g.fillRect(53, 16, 9, 5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(53, 20, 9, 1); g.fillStyle = '#f6cf57'; g.fillRect(52, 4, 1, 1);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(57, 36, 26, 1); memorial(g, 58, 29);
    person(g, spr, 62, 11, { tint: '#d9c8e8', a: 0.3 });
    person(g, 'inf_2', 28, 19, { tint: '#1a1528' }); person(g, 'cle_2', 90, 19, { tint: '#1a1528', flip: true });
    g.fillStyle = '#ffd98a'; g.fillRect(48, 33, 1, 1); g.fillRect(86, 33, 1, 1); g.fillStyle = '#fff6d8'; g.fillRect(48, 32, 1, 1); g.fillRect(86, 32, 1, 1);      // 촛불 둘
  } else if (kind === 'wed') {      // 아침. 엇건 두 깃발 아래 마주 선 두 사람, 흩날리는 꽃잎
    sky(g, W, 0, 31, ['#3a2c5c', '#6a4068', '#b05a68', '#e88a66', '#ffc880', '#ffe6a8']);
    ridge(g, W, H, 30, 2, 0.11, 0.04, 0.8, '#5a3e5e'); g.fillStyle = '#3f6a3a'; g.fillRect(0, 32, W, H - 32); g.fillStyle = '#7ab86a'; g.fillRect(0, 32, W, 1);
    g.fillStyle = K; for (i = 0; i <= 27; i++) { g.fillRect(50 + Math.round(i * 20 / 27), 32 - i, 1, 1); g.fillRect(70 - Math.round(i * 20 / 27), 32 - i, 1, 1); }
    g.fillRect(71, 3, 10, 7); g.fillRect(40, 3, 10, 7); g.fillStyle = col; g.fillRect(41, 4, 9, 5); g.fillStyle = col2; g.fillRect(71, 4, 9, 5); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(41, 8, 9, 1); g.fillRect(71, 8, 9, 1);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(43, 34, 12, 2); g.fillRect(66, 34, 12, 2);
    person(g, spr, 41, 19); person(g, spr2, 64, 19, { flip: true });
    var pc = ['#ffb3c6', '#ffffff', '#ffe27a']; for (i = 0; i < 30; i++) { var qx = Math.floor(r() * W), qy = Math.floor(r() * 30); if (Math.abs(qx - 60) < 22 && qy > 16) continue; g.fillStyle = pc[i % 3]; g.fillRect(qx, qy, r() < 0.3 ? 2 : 1, 1); }
  } else if (kind === 'birth') {      // 새벽. 깃대 아래 요람, 그 위의 첫 별
    sky(g, W, 0, 31, ['#1c1a40', '#2c2a5c', '#4a3c78', '#8a5a80', '#d98a78', '#ffc890']);
    g.globalAlpha = 0.3; disc(g, 84, 30, 9, '#fff3c4'); g.globalAlpha = 1; disc(g, 84, 30, 6, '#fff6d8', '#ffe6a0');
    ridge(g, W, H, 30, 2, 0.1, 0.04, 1.4, '#3c3460'); g.fillStyle = '#3a6440'; g.fillRect(0, 32, W, H - 32); g.fillStyle = '#6aa868'; g.fillRect(0, 32, W, 1);
    g.fillStyle = K; g.fillRect(46, 5, 1, 29); g.fillRect(47, 5, 10, 7); g.fillStyle = col; g.fillRect(47, 6, 9, 5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(47, 10, 9, 1); g.fillStyle = '#f6cf57'; g.fillRect(46, 4, 1, 1);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(51, 36, 20, 1);
    g.fillStyle = K; g.fillRect(51, 27, 19, 7); g.fillRect(50, 22, 6, 6); g.fillRect(52, 34, 2, 2); g.fillRect(67, 34, 2, 2); g.fillRect(54, 35, 13, 1);
    g.fillStyle = '#a8754a'; g.fillRect(52, 28, 17, 5); g.fillRect(51, 23, 4, 5); g.fillStyle = '#6f4a2c'; g.fillRect(52, 32, 17, 1); g.fillStyle = '#d6a878'; g.fillRect(51, 23, 1, 4);
    g.fillStyle = '#ffffff'; g.fillRect(56, 27, 11, 2); g.fillStyle = '#f3c9a1'; g.fillRect(56, 26, 3, 2); g.fillStyle = '#e9e2d0'; g.fillRect(59, 28, 8, 1);
    g.fillStyle = '#fff3c4'; g.fillRect(61, 12, 1, 5); g.fillRect(59, 14, 5, 1); g.fillStyle = '#ffffff'; g.fillRect(61, 14, 1, 1);      // 첫 별
    for (i = 0; i < 12; i++) { g.fillStyle = '#ffffff'; g.globalAlpha = 0.3 + r() * 0.4; g.fillRect(Math.floor(r() * W), Math.floor(r() * 16), 1, 1); } g.globalAlpha = 1;
    person(g, spr, 26, 19); if (o.spr2) person(g, spr2, 82, 19, { flip: true });
  }
}
var FAM = { rite: 1, wed: 1, birth: 1 };
DS.sceneArt = function (kind, fo) {
  if (typeof document === 'undefined') return '';
  try {
    fo = fo || {};
    var looks = kind === 'win' || kind === 'lose' ? partyLooks() : [], key = kind + ':' + looks.map(function (l) { return l.spr + l.down; }).join(',') + (FAM[kind] ? [fo.spr, fo.col, fo.spr2, fo.col2, heroLook().spr].join('|') : '');
    if (!artCache[key]) {
      var W = 120, H = kind === 'win' ? 44 : 40, cv = document.createElement('canvas'), g, r = sr(kind === 'win' ? 5 : 9), i;
      cv.width = W * 2; cv.height = H * 2; g = cv.getContext('2d'); g.imageSmoothingEnabled = DS.TOON !== false; g.imageSmoothingQuality = 'high'; g.scale(2, 2);      // r4 hd: 속 해상도 2배 (.gfx-art 는 CSS 폭이 정해져 있다)
      if (FAM[kind]) famArt(g, kind, W, H, fo, r);
      else if (kind === 'ending') {
        sky(g, W, 0, 31, ['#241e48', '#3a2c5c', '#6a4068', '#b05a68', '#e88a66', '#ffc880', '#ffe6a8']);
        for (i = 0; i < 16; i++) { var ra = Math.PI + i / 15 * Math.PI, rl = 18 + (i % 2) * 8; g.globalAlpha = 0.22; g.fillStyle = '#fff3c4'; for (var rr = 11; rr < rl; rr += 2) g.fillRect(60 + Math.round(Math.cos(ra) * rr), 28 + Math.round(Math.sin(ra) * rr * 0.7), 1, 1); }      // 햇살
        g.globalAlpha = 0.3; disc(g, 60, 28, 11, '#fff3c4'); g.globalAlpha = 1; disc(g, 60, 28, 8, '#fff6d8', '#ffe6a0');
        ridge(g, W, H, 30, 2, 0.11, 0.04, 0.8, '#5a3e5e'); g.fillStyle = '#3f6a3a'; g.fillRect(0, 32, W, H - 32); g.fillStyle = '#7ab86a'; g.fillRect(0, 32, W, 1); g.fillStyle = '#ffe6a0'; g.globalAlpha = 0.35; g.fillRect(44, 32, 32, 1); g.globalAlpha = 1;
        TEN.forEach(function (c, n) { var x = n < 5 ? 5 + n * 8 : 80 + (n - 5) * 8, y = 36 + (n % 2) * 2; flagOn(g, x, y, DS.FLAG[c] || '#f6cf57', false); });      // 다섯씩 해를 비켜 선다
      } else if (kind === 'lose') {      // 전멸: 비 내리는 밤, 쓰러진 깃대 곁에 유령이 된 지휘관들
        sky(g, W, 0, 34, ['#100e1c', '#151226', '#1b1730', '#221c3a']);
        ridge(g, W, H, 31, 2, 0.07, 0.03, 1.1, '#1c1830'); g.fillStyle = '#23402c'; g.fillRect(0, 34, W, H - 34); g.fillStyle = '#2f5a3a'; g.fillRect(0, 34, W, 1);
        var nl = looks.length || 1;
        looks.forEach(function (l, k) {
          var px = Math.round(60 + (k - (nl - 1) / 2) * 24 - 8), py = 17, j;
          g.fillStyle = K; for (j = 0; j < 14; j++) g.fillRect(px + 10 + j, 35 - Math.floor(j / 5), 1, 1);      // 쓰러진 깃대
          g.fillStyle = l.col; g.globalAlpha = 0.7; g.fillRect(px + 20, 31, 6, 3); g.globalAlpha = 1;
          g.globalAlpha = 0.5; g.drawImage(DS.spriteCanvas(l.spr, null, { hd: 1 }), px, py - 2, 16, 16); g.globalAlpha = 0.3; g.drawImage(DS.spriteCanvas(l.spr, null, { tint: '#b6c4ea', hd: 1 }), px, py - 3, 16, 16); g.globalAlpha = 1;      // 유령: 흐릿한 몸에 푸른 기운
        });
        g.fillStyle = '#8f9ab3'; for (i = 0; i < 40; i++) { var rx = Math.floor(r() * W), ry = Math.floor(r() * H); g.globalAlpha = 0.35; g.fillRect(rx, ry, 1, 2); }      // 빗줄기
        g.globalAlpha = 1;
      } else {
        sky(g, W, 0, 36, ['#1c1736', '#262046', '#33285a', '#3f3268']);
        for (i = 0; i < 16; i++) { g.fillStyle = r() < 0.5 ? '#ffffff' : '#fff3c4'; g.globalAlpha = 0.4 + r() * 0.5; g.fillRect(Math.floor(r() * W), Math.floor(r() * 22), 1, 1); }
        g.globalAlpha = 1;
        ridge(g, W, H, 33, 3, 0.08, 0.03, 0.5, '#2a2448');
        g.fillStyle = '#2f6b3a'; for (var x = 0; x < W; x++) { var hy = Math.round(38 - Math.max(0, 6 - Math.abs(x - 60) * 0.16)); g.fillRect(x, hy, 1, H - hy); }      // 가운데가 솟은 언덕
        g.fillStyle = '#4c9a52'; for (x = 0; x < W; x++) { hy = Math.round(38 - Math.max(0, 6 - Math.abs(x - 60) * 0.16)); g.fillRect(x, hy, 1, 1); }
        var n = looks.length || 1;
        looks.forEach(function (l, k) {
          var cx = 60 + (k - (n - 1) / 2) * 20, px = Math.round(cx - 8), py = 17 + Math.round(Math.abs(cx - 60) * 0.16);
          g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(px + 3, py + 15, 10, 2);
          flagOn(g, px + 13, py + 2, l.col, l.mst);
          var sc = DS.spriteCanvas(l.spr, null, l.down ? { tint: '#8f9ab3', hd: 1 } : { hd: 1 }); if (l.down) g.globalAlpha = 0.55; g.drawImage(sc, px, py, lwOf(sc), lwOf(sc)); g.globalAlpha = 1;
        });
        var cc = ['#f6cf57', '#ff8a9a', '#62b0ee', '#7fcf6a', '#ffffff', '#b181e6'];      // 꽃가루처럼 흩날리는 색종이
        for (i = 0; i < 34; i++) { g.fillStyle = cc[i % cc.length]; var qx = Math.floor(r() * W), qy = Math.floor(r() * 34); if (Math.abs(qx - 60) < 32 && qy > 2) continue; g.fillRect(qx, qy, r() < 0.3 ? 2 : 1, 1); }
      }
      artCache[key] = cv.toDataURL();
    }
    return '<img class="gfx-art gfx-' + kind + '" src="' + artCache[key] + '" alt="">';
  } catch (x) { return ''; }
};
// ───────── 2.15 큰 장면 ─────────
// 타이틀 · 도입 · 시나리오 카드 · 사건 연출의 배경을 화면 크기 × 기기 화소 비로 그린다. 하늘과 달무리는 매끈하게, 능선 · 달 · 성채는 이 게임의 계단 모양 그대로 크기만 키운다.
// 한 번 굽는 것(뒤: 하늘 · 별 · 달 · 능선 · 성채 / 앞: 풀밭 · 길 · 사람)과 10 fps 로 움직이는 것(깃발 · 안개)을 나눈다. 픽셀 그림 모드(DS.ART === 'pixel')는 위의 옛 그림을 그대로 쓴다.
function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function hx(c) { var v = parseInt(c.slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function mixc(a, b, k) { var A = hx(a), B = hx(b), f = function (i) { var v = Math.max(0, Math.min(255, Math.round(A[i] + (B[i] - A[i]) * k))); return (v < 16 ? '0' : '') + v.toString(16); }; return '#' + f(0) + f(1) + f(2); }
function rgba(c, a) { var v = hx(c); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; }
function vgrad(g, x, y, w, h, stops) { var gr = g.createLinearGradient(0, y, 0, y + h), n = stops.length - 1; stops.forEach(function (s, i) { if (typeof s === 'string') gr.addColorStop(i / n, s); else gr.addColorStop(Math.max(0, Math.min(1, s[0])), s[1]); }); g.fillStyle = gr; g.fillRect(x, y, w, h); }
function glowAt(g, x, y, r, col, a, ry) { var gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(0.42, rgba(col, a * 0.34)); gr.addColorStop(1, rgba(col, 0)); g.save(); g.translate(x, y); if (ry) g.scale(1, ry / r); g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
function calmNow() { try { return !!(DS.calmFx && DS.calmFx()); } catch (e) { return false; } }
// 계단 능선: 화소 크기 u 로 끊은 물결. top 을 주면 윗선 한 줄을 그 색으로. 돌려주는 것: x → 그 자리의 높이
function ridgeHD(g, W, bot, base, amp, f1, f2, ph, col, u, top) {
  var hs = [], i, n = Math.ceil(W / u) + 1;
  g.fillStyle = col;
  for (i = 0; i < n; i++) { var h = Math.round((base - Math.sin(i * f1 + ph) * amp - Math.sin(i * f2 + ph * 1.7) * amp * 0.55) / u) * u; hs.push(h); g.fillRect(i * u, h, u, bot - h); }
  if (top) { g.fillStyle = top; for (i = 0; i < n; i++) g.fillRect(i * u, hs[i], u, u); }
  return function (x) { return hs[Math.max(0, Math.min(n - 1, Math.floor(x / u)))]; };
}
function discHD(g, cx, cy, r, u, col, shade) { for (var y = -r; y <= r; y++) for (var x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) { g.fillStyle = shade && x + y > r * 0.5 ? shade : col; g.fillRect(cx + x * u, cy + y * u, u, u); } }
function castleHD(g, x, y, s, col, lit) {      // 옛 성채 실루엣(26×25)을 s 배로. lit: 창불 · 깃발
  g.save(); g.translate(x, y); g.scale(s, s); castle(g, 0, 0, col);
  if (lit) { g.fillStyle = '#e9b860'; g.fillRect(7, -9, 1, 1); g.fillRect(22, -8, 1, 1); g.fillStyle = '#f2cc8a'; g.fillRect(12, -15, 1, 1); g.fillStyle = '#3a3360'; g.fillRect(13, -25, 3, 2); }
  g.restore();
}
var fogCv = null;
function fogSprite() {      // 안개 한 덩이 (부드러운 얼룩 여럿) — 한 번 그려 두고 늘여 쓴다
  if (fogCv) return fogCv;
  var c = mk(320, 96), g = c.getContext('2d'), r = sr(23), i;
  for (i = 0; i < 12; i++) glowAt(g, 56 + r() * 208, 34 + r() * 30, 30 + r() * 26, '#c4c0ea', 0.2 + r() * 0.14, 16 + r() * 14);
  return (fogCv = c);
}
// 달빛 아래의 사람: 제 그림을 어둡게 누르고(keep 만큼 제 색이 남는다) 달 쪽 가장자리에 푸른 테 한 줄
var nhC = {};
function heroArt(name, o) {      // 게임 안의 그림 그대로 (새 그림 → 없으면 자동 카툰)
  var c = null;
  try { c = DS.ART === 'new' && DS.artCanvas ? DS.artCanvas(name, null, o || null) : null; } catch (e) { c = null; }
  if (!c) { try { var p = { hd: 1 }; if (o) for (var k in o) p[k] = o[k]; c = DS.spriteCanvas(name, null, p); } catch (e2) { c = null; } }
  return c;
}
function nightHero(name, keep, flip) {
  var key = name + '|' + keep + '|' + (flip ? 1 : 0) + '|' + DS.ART; if (key in nhC) return nhC[key];
  var src = heroArt(name, flip ? { flip: true } : null); if (!src) return (nhC[key] = null);
  var w = src.width, h = src.height, pad = Math.ceil(w * 0.04), off = w * 0.022, c = mk(w + pad * 2, h + pad * 2), g = c.getContext('2d'), b = mk(w, h), bg = b.getContext('2d');
  bg.drawImage(src, 0, 0); bg.globalCompositeOperation = 'source-in'; bg.fillStyle = '#b4c0f0'; bg.fillRect(0, 0, w, h);
  g.globalAlpha = 0.62; g.drawImage(b, pad + off, pad - off); g.globalAlpha = 1;
  bg.globalCompositeOperation = 'source-over'; bg.clearRect(0, 0, w, h); bg.drawImage(src, 0, 0); bg.globalCompositeOperation = 'source-atop'; bg.fillStyle = rgba('#120f22', 1 - keep); bg.fillRect(0, 0, w, h);
  g.drawImage(b, pad, pad);
  c.pad = pad / w; return (nhC[key] = c);
}
// 밤 언덕. o = { W, H (CSS px), dpr, F: 사람들이 설 칸 { x, y, w, h }, base: 칸 안에서 발밑의 높이(0~1), keep: 사람의 제 색이 남는 만큼, live: 사람을 굽지 않고 그릴 때마다 (도입 — 깃발이 내려가며 사람이 어두워진다), cols: 깃발 빛깔 }
// 돌려주는 것 { frame(g, t, st) — st = { dn: [깃발마다 내려간 만큼 0~1], kp: 남는 하나 }, u, slots }
function nightScene(o) {
  var W = o.W, H = o.H, dpr = o.dpr || 1, F = o.F || { x: 0, y: 0, w: W, h: H }, q = function (v) { return Math.round(v * dpr) / dpr; };
  var u = Math.max(1, Math.round(Math.max(1.4, Math.min(4.5, F.w / 186)) * dpr)) / dpr, pitch = F.w / 10.8, uh = q(pitch * 1.16 / 16);
  var yB = q(F.y + F.h * (o.base == null ? 0.8 : o.base)), yH = yB - 15 * u, r = sr(7), i, x, y;
  var cols = (o.cols || TEN.map(function (c) { return (DS.FLAG && DS.FLAG[c]) || '#f6cf57'; })).map(function (c) { return mixc(c, '#141127', 0.16); });
  // ── 뒤: 하늘 · 별 · 달 · 능선 · 성채 ──
  var back = mk(W * dpr, H * dpr), g = back.getContext('2d'); g.scale(dpr, dpr);
  var sh = yH + 6 * u, sp = function (d) { return Math.max(0.02, 1 - d * u / sh); };      // 지평 가까이의 보랏빛은 화면 높이와 상관없이 같은 두께로
  vgrad(g, 0, 0, W, sh, [[0, '#06060c'], [Math.min(sp(150), 0.3), '#0a0915'], [sp(100), '#110f22'], [sp(58), '#1d1836'], [sp(24), '#30264d'], [1, '#45355f']]);
  g.fillStyle = '#45355f'; g.fillRect(0, sh, W, H - sh);
  var kr = Math.max(0.5, Math.min(1.7, (yH - F.y) / (72 * u)));      // 칸이 낮으면 능선도 낮게
  var ns = Math.round(W * Math.max(80, yH) / 2300), sm = Math.max(1 / dpr, q(u * 0.5));
  for (i = 0; i < ns; i++) {
    var sx = q(r() * W), sy = q(r() * (yH - 10 * u)), big = r() < 0.14, a = (0.25 + r() * 0.6) * (1 - 0.55 * Math.max(0, sy / Math.max(1, yH)));
    g.globalAlpha = a; g.fillStyle = big ? '#fff3c4' : '#ffffff'; g.fillRect(sx, sy, big ? q(u * 0.8) : sm, big ? q(u * 0.8) : sm);
    if (big && a > 0.5) { g.globalAlpha = a * 0.32; g.fillRect(sx - u, sy, q(u * 0.8) + 2 * u, sm); g.fillRect(sx + q(u * 0.15), sy - u, sm, q(u * 0.8) + 2 * u); }
  }
  g.globalAlpha = 1;
  var back2 = mk(W * dpr, H * dpr), g2 = back2.getContext('2d'); g2.scale(dpr, dpr);      // 먼 산줄기는 따로 그려 달 위에 얹는다 (달이 산 뒤에서 뜬다)
  var r0 = ridgeHD(g2, W, H, yH - 22 * u * kr, 12 * u * kr, 0.034, 0.011, 2.6, '#2b234a', u, '#342b58');
  var bl3 = DS.blOn && DS.blOn() && DS.blImg ? { moon: DS.blImg('sc-moon'), castle: DS.blImg('sc-castle'), cloud: DS.blImg('sc-cloud') } : {};      // 4.4.0: 3D 로 렌더한 달 · 성 · 구름 (고급 차림, 그림이 읽힌 뒤에만. 아니면 예전 그림)
  var mR = bl3.moon ? 13 : 10, mx = q(F.x + F.w * (o.moonX == null ? 0.8 : o.moonX)), my = q(Math.max(F.y - 2 * u, Math.min(F.y + F.h * 0.26, r0(mx) - (mR + 4) * u)));
  glowAt(g, mx, my, mR * u * 8, '#8f88cc', 0.17); glowAt(g, mx, my, mR * u * 3.1, '#fff3c4', 0.2);
  if (bl3.moon) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(bl3.moon, mx - mR * u, my - mR * u, 2 * mR * u, 2 * mR * u); }
  else {
  discHD(g, mx - u / 2, my - u / 2, mR, u, '#eee8d0', '#cbc1a0');
  g.fillStyle = '#cbc1a0'; g.fillRect(mx - 5 * u, my - 5 * u, 3 * u, 2 * u); g.fillRect(mx - 4 * u, my - 3 * u, u, u); g.fillRect(mx + 2 * u, my + 3 * u, 3 * u, u); g.fillRect(mx - 2 * u, my + 4 * u, 2 * u, u); g.fillRect(mx - 7 * u, my + u, u, 2 * u);
  }
  g.drawImage(back2, 0, 0, W, H);
  vgrad(g, 0, yH - 40 * u * kr, W, 40 * u * kr, ['rgba(120,108,184,0)', 'rgba(120,108,184,.16)']);
  // 제목에서만 먼 산 아래에 등불 켠 마을을 굽는다. 밤 언덕 이야기의 조명과 난수는 그대로 둔다.
  if (o.village) {
    var lights = sr(137), step = u / 2;
    for (var hi = 0; hi < 4; hi++) {
      var hx = q(F.x + F.w * (.42 + hi * .16)), hy = q(yH - (12 + 3 * Math.sin(hi * 3)) * u);
      var glow = g.createRadialGradient(hx,hy,0,hx,hy,22*u);
      glow.addColorStop(0,'rgba(255,153,83,.42)'); glow.addColorStop(1,'rgba(253,115,89,0)');
      g.fillStyle = glow; g.fillRect(hx-22*u,hy-22*u,44*u,44*u);
      for (var jh = -3; jh <= 3; jh++) {
        var xx = hx + jh*5*u, yy = q(hy - (lights()*6 + (jh===0 ? 6 : 0))*u);
        g.fillStyle = '#26213e'; g.fillRect(xx,yy,5*u,30*u);
        for (var rt = 0; rt < 4; rt++) {
          g.fillStyle = rt ? '#241936' : '#ae6370';
          g.fillRect(xx+(rt-1)*u,yy-rt*u,(7-2*rt)*u,u);
        }
        g.fillStyle = '#ffcf80'; g.fillRect(xx+u,yy+u,step,1.5*u);
        if (lights()>.3) g.fillRect(xx+3*u,yy+u,u,u);
      }
    }
  }
  var r1 = ridgeHD(g, W, H, yH - 10 * u * kr, 7.5 * u * kr, 0.06, 0.017, 1.3, '#1e1938', u, '#262044');
  var cs = Math.max(1, Math.round(u * 1.5 * dpr)) / dpr, cx = q(F.x + F.w * 0.15);
  if (bl3.castle) { var cwd = 31 * cs, chh = cwd * bl3.castle.naturalHeight / bl3.castle.naturalWidth, cby = Math.max(r1(cx + 2 * cs), r1(cx + 24 * cs)) + 2.5 * u; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(bl3.castle, cx - 2.5 * cs, cby - chh, cwd, chh); }
  else castleHD(g, cx, Math.max(r1(cx + 2 * cs), r1(cx + 24 * cs)) + u, cs, '#0f0c1e', true);
  vgrad(g, 0, yH - 22 * u, W, 24 * u, ['rgba(112,102,176,0)', 'rgba(112,102,176,.15)']);
  ridgeHD(g, W, H, yH - 1 * u, 5 * u * kr, 0.09, 0.031, 0.4, '#17132c', u, '#211c3c');
  vgrad(g, 0, yH - 8 * u, W, 16 * u, ['rgba(96,104,160,0)', 'rgba(96,104,160,.12)']);
  ridgeHD(g, W, H, yH + 8 * u, 2.4 * u, 0.13, 0.05, 2.2, '#19311f', u, '#203d28');
  // ── 앞: 풀밭 · 길 · 사람 ──
  var front = mk(W * dpr, H * dpr), f = front.getContext('2d'); f.scale(dpr, dpr);
  var gt = ridgeHD(f, W, H, yB - u, 0.9 * u, 0.045, 0.021, 0.7, '#1e432e', u), gy = yB - 3 * u, gh = H - gy;
  f.globalCompositeOperation = 'source-atop';
  vgrad(f, 0, gy, W, gh, [[0, '#28583a'], [Math.min(0.5, 12 * u / gh), '#1c3f2b'], [Math.min(0.8, 34 * u / gh), '#11211a'], [Math.min(0.95, 58 * u / gh), '#0a0d0f'], [1, '#08080c']]);
  f.globalCompositeOperation = 'source-over';
  for (i = 0; i * u < W; i++) { x = i * u; y = gt(x); f.fillStyle = '#3b8246'; f.fillRect(x, y, u, u); f.fillStyle = '#2f6a3b'; f.fillRect(x, y + u, u, u); }
  for (i = 0; i < W / 4; i++) { x = q(Math.floor(r() * W / u) * u); var dy = Math.pow(r(), 1.5) * 30; y = yB + (3 + Math.floor(dy)) * u; f.globalAlpha = Math.max(0.08, 0.7 - dy / 34); f.fillStyle = r() < 0.5 ? '#16301f' : '#2d6639'; f.fillRect(x, y, r() < 0.3 ? 2 * u : u, u); }
  for (i = 0; i < W / 13; i++) { x = q(Math.floor(r() * W / u) * u); dy = Math.pow(r(), 1.3) * 22; y = yB + (4 + Math.floor(dy)) * u; f.globalAlpha = Math.max(0.1, 0.85 - dy / 24); f.fillStyle = '#3f8a4a'; f.fillRect(x, y, u, 2 * u); f.fillRect(x + 2 * u, y + u, u, u); f.fillRect(x + u, y - u, u, 2 * u); }      // 풀포기
  var pcx = F.x + F.w * 0.475;
  for (i = 0; i < 40; i++) { f.globalAlpha = Math.max(0, 0.8 - i / 46); f.fillStyle = i % 5 === 4 ? '#3a2f20' : '#44382a'; f.fillRect(q(pcx + (Math.round(Math.sin(i * 0.5) * 2) - (i >> 1) - 3 - (i >> 3)) * u), yB + i * u, (6 + (i >> 1)) * u, u); }      // 앞으로 뻗은 흙길
  f.globalAlpha = 1;
  var slots = TEN.map(function (c, n) {
    var px = q(F.x + F.w * 0.008 + n * pitch + (n % 2) * u), py = q(yB - 16 * uh + (n % 2) * 5 * u + u);
    return { name: c + '_' + TEN_T[n], x: px, y: py, s: 16 * uh, poleX: q(px + 13.2 * uh), poleTop: q(py - 12 * uh), poleBot: q(py + 3.5 * uh) };
  });
  var order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9];
  function hero(G2, s, keep, a) { var c = nightHero(s.name, keep); if (!c) return; var k = s.s * c.pad; if (a != null) G2.globalAlpha = a; G2.drawImage(c, s.x - k, s.y - k, s.s + 2 * k, s.s + 2 * k); G2.globalAlpha = 1; }
  function feet(G2, s) { G2.fillStyle = 'rgba(0,0,0,.34)'; G2.fillRect(s.x + 3 * uh, s.y + 14.6 * uh, 10 * uh, 1.6 * uh); G2.fillStyle = '#0c0a15'; G2.fillRect(s.poleX, s.poleTop, uh, s.poleBot - s.poleTop); G2.fillStyle = 'rgba(180,192,240,.3)'; G2.fillRect(s.poleX + uh - 1 / dpr, s.poleTop, 1 / dpr, s.poleBot - s.poleTop); }
  order.forEach(function (n) { feet(f, slots[n]); if (!o.live) hero(f, slots[n], o.keep == null ? 0.22 : o.keep); });
  // ── 움직이는 것: 깃발 · 안개 ──
  var fogS = bl3.cloud || fogSprite(), bw = Math.max(W * 0.95, 320);
  var far = [{ y: yH - 13 * u, h: 22 * u, sp: 4, a: 0.5, off: 40 }, { y: yH - 2 * u, h: 18 * u, sp: -6.5, a: 0.4, off: bw * 0.55 }], near = [{ y: yB + 2 * u, h: 26 * u, sp: 9, a: 0.26, off: bw * 0.3 }];
  function fog(G2, t, bands) { for (var b = 0; b < bands.length; b++) { var B = bands[b], x0 = ((B.off + t * B.sp) % bw + bw) % bw - bw; G2.globalAlpha = B.a; for (; x0 < W; x0 += bw) G2.drawImage(fogS, x0, B.y, bw, B.h); } G2.globalAlpha = 1; }
  function flag(G2, n, t, d) {      // 천은 열두 줄로 나눠 물결친다 (줄마다 높이가 반 화소씩 어긋난다). d: 내려간 만큼
    var s = slots[n], nc = 12, cw = uh * 0.72 * (1 - d * 0.66), fh = uh * (5.4 + d * 1.2), x0 = s.poleX + uh, top = s.poleTop + uh * 0.5 + d * 8.5 * uh, col = d > 0 ? mixc(cols[n], '#55526c', Math.min(1, d * 1.5)) : cols[n], hi = mixc(col, '#ffffff', 0.2), lo = mixc(col, '#0b0a14', 0.32), i2, hf = uh / 2;      // 내려간 깃발: 깃대 아래쪽에 좁게 늘어져 빛을 잃는다
    if (d > 0) G2.globalAlpha = 1 - d * 0.3;
    for (i2 = 0; i2 < nc; i2++) {
      var ph = t * 5.2 + n * 1.3 - i2 * 0.6, wy = Math.round(Math.sin(ph) * (0.15 + i2 / nc) * uh * 1.15 * (1 - d * 0.85) / hf) * hf, sh = Math.cos(ph), end = i2 === nc - 1 ? uh * 0.7 : 0, xx = x0 + i2 * cw;
      G2.fillStyle = K; G2.fillRect(xx, top + wy - hf + end, cw + (i2 === nc - 1 ? hf : 0.4), fh + uh - end * 2);
      G2.fillStyle = sh > 0.4 ? hi : sh < -0.4 ? lo : col; G2.fillRect(xx, top + wy + end, cw + 0.4, fh - end * 2);
      G2.fillStyle = 'rgba(0,0,0,.22)'; G2.fillRect(xx, top + wy + fh * 0.76 - end, cw + 0.4, fh * 0.24);
    }
    G2.globalAlpha = 1; G2.fillStyle = d > 0.6 ? '#6b6880' : '#e9c765'; G2.fillRect(s.poleX - hf / 2, s.poleTop - uh, uh + hf, uh);
  }
  return {
    u: u, uh: uh, slots: slots, yB: yB, yH: yH, moon: [mx, my, mR * u], bl3: { moon: !!bl3.moon, castle: !!bl3.castle, cloud: !!bl3.cloud },
    frame: function (G2, t, st) {
      var dn = (st && st.dn) || null, n;
      G2.setTransform(1, 0, 0, 1, 0, 0); G2.globalAlpha = 1; G2.globalCompositeOperation = 'source-over'; G2.drawImage(back, 0, 0);
      G2.setTransform(dpr, 0, 0, dpr, 0, 0); fog(G2, t, far);
      G2.setTransform(1, 0, 0, 1, 0, 0); G2.drawImage(front, 0, 0); G2.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.live) order.forEach(function (k) {
        var s = slots[k], d = dn ? dn[k] || 0 : 0;
        if (st && st.kp === k) glowAt(G2, s.x + 8 * uh, s.y + 15.4 * uh, 11 * uh, '#fff3c4', 0.2 + 0.07 * Math.sin(t * 2), 3 * uh);      // 남는 하나: 발밑의 옅은 빛
        if (d < 0.98) hero(G2, s, o.keep == null ? 0.62 : o.keep);
        if (d > 0.02) hero(G2, s, 0.05, d >= 0.98 ? 0.55 : d);
      });
      for (n = 0; n < 10; n++) flag(G2, order[n], t, dn ? dn[order[n]] || 0 : 0);
      fog(G2, t, near);
      if (o.fade) {      // 위·아래 가장자리가 무대 바탕에 스며든다
        G2.globalCompositeOperation = 'destination-out';
        vgrad(G2, 0, 0, W, H * o.fade[0], ['rgba(0,0,0,1)', 'rgba(0,0,0,0)']); vgrad(G2, 0, H * (1 - o.fade[1]), W, H * o.fade[1] + 1, ['rgba(0,0,0,0)', 'rgba(0,0,0,1)']);
        G2.globalCompositeOperation = 'source-over';
      }
    }
  };
}
// 타이틀: 화면 전체가 달 밝은 밤의 언덕. 먼 성채, 열 병과의 지휘관이 깃발을 들고 능선에 선다. 깃발과 안개만 10 fps 로 움직이고, 타이틀이 가려지면 멈추고 구운 그림도 내려놓는다.
DS.titleArt = function (cv) {
  var host = cv.closest ? cv.closest('#s-title') : null, box = cv.parentNode;
  if (host && host._tsc) { try { host._tsc.stop(); } catch (e) {} host._tsc = null; }
  if (DS.ART === 'pixel' || !host || !box || typeof requestAnimationFrame === 'undefined') { if (host) host.classList.remove('tsc'); return titleArtPx(cv); }
  var wrap = document.createElement('div'), sc = document.createElement('canvas');
  wrap.className = 'tsc-bg'; wrap.setAttribute('aria-hidden', 'true'); sc.className = 'tsc-cv'; wrap.appendChild(sc); host.insertBefore(wrap, host.firstChild); host.classList.add('tsc');
  var S = null, key = '', raf = 0, last = 0, t0 = performance.now(), dead = false, frames = 0, builds = 0, pend = 0, ro = null, mo = null, blAsk = 0, blGo = 0;
  function shown() { return sc.isConnected && !host.hidden; }
  function draw(now) { if (!S) return; frames++; S.frame(sc.getContext('2d'), (now - t0) / 1000, null); }
  function loop(now) { raf = 0; if (dead || !S || !shown()) return; if (now - last >= 96) { last = now; draw(now); } raf = requestAnimationFrame(loop); }
  function kick() { if (!raf && !dead && S && shown() && !calmNow()) raf = requestAnimationFrame(loop); }
  function rest() { if (raf) cancelAnimationFrame(raf); raf = 0; if (S) { S = null; key = ''; sc.width = sc.height = 1; } }
  function build() {
    pend = 0; if (dead) return; if (!shown()) { rest(); return; }
    var hr = host.getBoundingClientRect(), W = Math.round(host.clientWidth), H = Math.round(host.clientHeight), ar = box.getBoundingClientRect();
    if (W < 60 || H < 60) return;
    if (DS.blOn && DS.blOn() && DS.blWhen && !blGo) {      // 4.4.0: 3D 달 · 성 · 구름이 읽힌 뒤에 처음 굽는다 (느린 기기에서 옛 달이 잠깐 보였다가 바뀌지 않게). 0.6초 안에 안 읽히면 옛 그림으로 먼저
      if (!blAsk) { blAsk = 1; if (DS.blWhen(['sc-moon', 'sc-castle', 'sc-cloud'], function () { var late = blGo; blGo = 1; if (!dead) { if (late) key = ''; build(); } })) blGo = 1; else setTimeout(function () { if (!blGo) { blGo = 1; if (!dead) build(); } }, 600); }
      if (!blGo) return;
    }
    var F = { x: ar.left - hr.left, y: ar.top - hr.top + host.scrollTop, w: ar.width, h: ar.height };
    if (F.w < 60 || F.h < 60) F = { x: 0, y: H * 0.3, w: W, h: H * 0.4 };      // 그림 칸이 없는 배치: 화면 가운데에
    var dpr = Math.min(3, window.devicePixelRatio || 1); while (dpr > 1 && W * H * dpr * dpr > 3.4e6) dpr -= 0.5;
    var k = [W, H, dpr, Math.round(F.x), Math.round(F.y), Math.round(F.w), Math.round(F.h), DS.ART, DS.blOn && DS.blOn() ? 1 : 0].join(',');
    if (k !== key || !S) {
      key = k; builds++;
      sc.width = Math.round(W * dpr); sc.height = Math.round(H * dpr); sc.style.width = W + 'px'; sc.style.height = H + 'px';
      try { S = nightScene({ W: W, H: H, dpr: dpr, F: F, village: true, keep: .53 }); } catch (e) { S = null; }

      if (!S) { api.stop(); host._tsc = null; host.classList.remove('tsc'); if (wrap.parentNode) wrap.parentNode.removeChild(wrap); titleArtPx(cv); return; }      // 새 장면을 못 그리면 옛 띠 그림으로
      draw(performance.now());
    }
    kick();
  }
  function later() { if (!pend && !dead) pend = requestAnimationFrame(build); }
  try { if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(later); ro.observe(host); ro.observe(box); } } catch (e) { ro = null; }
  try { if (typeof MutationObserver !== 'undefined') { mo = new MutationObserver(function () { if (host.hidden) rest(); else later(); }); mo.observe(host, { attributes: true, attributeFilter: ['hidden'] }); } } catch (e) { mo = null; }
  var api = host._tsc = cv._art = sc._art = {      // 시험이 읽는다
    stop: function () { dead = true; rest(); if (pend) cancelAnimationFrame(pend); pend = 0; if (ro) ro.disconnect(); if (mo) mo.disconnect(); },
    on: function () { return !!raf; }, frames: function () { return frames; }, builds: function () { return builds; }, size: function () { return [sc.width, sc.height]; }, scene: function () { return S; }
  };
  build();
};
// ───────── 2.15 시나리오 카드의 그림: 그 땅의 풍경 띠 + 보스의 검은 모습 (game.js scnCard 가 띠 안에 끼운다) ─────────
// 땅의 빛깔은 지도와 같은 표(DS.THEMES)에서, 하늘은 땅의 갈래(MOOD)에서. 보스는 검게 누르고 가장자리에만 그 땅의 빛(rim)이 돈다.
var MOOD = {
  green: { sky: ['#131c38', '#2a3a62', '#6c6788', '#c4967a'], rim: '#ffd98a', disc: [0.76, '#ffe6b8', '#f2c98e'], tree: 15 },
  sand: { sky: ['#201a3c', '#583450', '#b25c46', '#e8a45e'], rim: '#ffc66a', disc: [0.7, '#ffe0a8', '#f4b878'], tree: 80 },
  cold: { sky: ['#0c162e', '#20385e', '#5a7ea4', '#b6cede'], rim: '#a8dcff', disc: [0.28, '#f4f8fb', '#cfdfea'], tree: 26, snow: 1 },
  dark: { sky: ['#090813', '#15132c', '#2a234a', '#463866'], rim: '#b79cff', disc: [0.78, '#ddd6f2', '#b9afd8'], tree: 34, stars: 1, fog: 1 },
  fire: { sky: ['#0d0608', '#2c0c12', '#742016', '#d4562a'], rim: '#ff8a3c', disc: null, tree: 0, ember: 1 }
};
var MOOD_OF = { grass: 'green', meadow: 'green', lake: 'green', highland: 'green', jungle: 'green', ruins: 'green', desert: 'sand', tomb: 'sand', canyon: 'sand', coast: 'sand', isle: 'sand',
  snow: 'cold', moon: 'cold', sky: 'cold', swamp: 'dark', styx: 'dark', nether: 'dark', palace: 'dark', plague: 'dark', rot: 'dark', war: 'dark', volcano: 'fire', lava: 'fire', blood: 'fire' };
function moodOf(theme) { return MOOD[MOOD_OF[theme] || 'green']; }
function themeScene(W, H, dpr, theme, seed) {
  var T = (DS.THEMES && (DS.THEMES[theme] || DS.THEMES.grass)) || {}, M = moodOf(theme), N = '#0b0914';
  var c = mk(W * dpr, H * dpr), g = c.getContext('2d'), u = Math.max(1, Math.round(2 * dpr)) / dpr, r = sr(11 + (seed || 0) * 7), yH = Math.round(H * 0.6 / u) * u, i, x, y;
  var col = function (k, d, m) { return mixc(T[k] || d, N, m); };
  g.scale(dpr, dpr);
  vgrad(g, 0, 0, W, yH + 5 * u, M.sky); g.fillStyle = M.sky[3]; g.fillRect(0, yH + 5 * u, W, H);
  if (M.stars) for (i = 0; i < W / 9; i++) { g.globalAlpha = 0.2 + r() * 0.5; g.fillStyle = '#ffffff'; g.fillRect(Math.floor(r() * W), Math.floor(r() * yH * 0.8), u / 2, u / 2); }
  g.globalAlpha = 1;
  if (M.disc) { var dx = Math.round(W * M.disc[0]), dyy = yH - 13 * u; glowAt(g, dx, dyy, 60 * u, M.disc[1], 0.2); glowAt(g, dx, dyy, 22 * u, M.disc[1], 0.3); discHD(g, dx, dyy, 6, u, M.disc[1], M.disc[2]); }
  else glowAt(g, W * 0.5, yH + 6 * u, W * 0.6, '#ff7a30', 0.4, 26 * u);
  // 먼 산: 뾰족한 봉우리 몇 (눈 · 불빛 봉우리 끝)
  var pk = [], np = Math.max(3, Math.round(W / 110)), far = mixc(mixc(T.rockD || '#555a66', N, 0.25), M.sky[2], 0.45), cap = mixc(T.snow || '#e8eef2', M.sky[3], 0.3);
  for (i = 0; i < np; i++) pk.push([(i + 0.2 + r() * 0.6) / np * W, (9 + r() * 12) * u, 0.55 + r() * 0.5]);
  for (x = 0; x < W; x += u) {
    var top = 0, ph = 0; for (i = 0; i < np; i++) { var hh = pk[i][1] - Math.abs(x - pk[i][0]) * pk[i][2]; if (hh > top) { top = hh; ph = pk[i][1]; } }
    top = Math.round(Math.max(top, 2 * u + Math.sin(x * 0.03) * u) / u) * u; y = yH - top;
    g.fillStyle = far; g.fillRect(x, y, u, H - y);
    if (ph - top < 3.5 * u && top > 8 * u) { g.fillStyle = cap; g.fillRect(x, y, u, Math.max(u, Math.round((3.5 * u - (ph - top)) / u) * u)); }
  }
  vgrad(g, 0, yH - 14 * u, W, 16 * u, [rgba(M.sky[3], 0), rgba(M.sky[3], 0.3)]);
  var hl = ridgeHD(g, W, H, yH + 3 * u, 3.5 * u, 0.07, 0.023, 1 + (seed || 0), col('hillD', '#4d7a3f', 0.42), u, col('hill', '#8bbf63', 0.5));
  if (M.tree) for (i = 0; i < W / M.tree; i++) {      // 나무: 계단 세모 (어두운 땅은 가지만 남은 나무)
    x = Math.floor(r() * W / u) * u; y = hl(x) + u; var th = (4 + Math.floor(r() * 3)) * u, k;
    if (M.fog) { g.fillStyle = col('treeD', '#27522a', 0.5); g.fillRect(x, y - th, u, th); g.fillRect(x - u, y - th + u, u, u); g.fillRect(x + u, y - th + 2 * u, u, u); g.fillRect(x - 2 * u, y - th, u, u); }
    else for (k = 0; k * u < th; k++) { var hw = Math.min(k, 2) * u; g.fillStyle = col('treeD', '#27522a', 0.4); g.fillRect(x - hw, y - th + k * u, hw * 2 + u, u); if (M.snow && k < 2) { g.fillStyle = cap; g.fillRect(x - hw, y - th + k * u, hw + u, u); } }
  }
  if (M.fog) vgrad(g, 0, yH - 2 * u, W, 12 * u, [rgba('#8c84c0', 0), rgba('#8c84c0', 0.22), rgba('#8c84c0', 0)]);
  ridgeHD(g, W, H, yH + 11 * u, 1.6 * u, 0.05, 0.02, 0.7, col('d', '#6f9748', 0.5), u, col('l', '#a3c468', 0.48));
  vgrad(g, 0, yH + 12 * u, W, H - yH - 12 * u, ['rgba(11,9,20,0)', 'rgba(11,9,20,.55)']);
  if (M.ember) { for (i = 0; i < W / 26; i++) { x = Math.floor(r() * W / u) * u; y = yH + (12 + Math.floor(r() * 8)) * u; g.fillStyle = r() < 0.4 ? '#ffd27a' : '#ff8a3c'; g.fillRect(x, y, (2 + Math.floor(r() * 5)) * u, u / 2); }      // 용암 금
    for (i = 0; i < W / 14; i++) { g.globalAlpha = 0.3 + r() * 0.6; g.fillStyle = r() < 0.5 ? '#ffb45a' : '#ff6a2a'; g.fillRect(Math.floor(r() * W), Math.floor(r() * H), u / 2, u / 2); } g.globalAlpha = 1; }
  if (M.snow) { g.fillStyle = '#ffffff'; for (i = 0; i < W / 8; i++) { g.globalAlpha = 0.25 + r() * 0.5; g.fillRect(Math.floor(r() * W), Math.floor(r() * H), u / 2, u / 2); } g.globalAlpha = 1; }
  return c;
}
// 검은 모습: 그림을 먹빛으로 누르고, 위쪽 가장자리에 빛(rim)을 한 줄 두른다. srcs = 그림 여럿(왼쪽부터), h = 그릴 높이(CSS px)
function darkShape(srcs, hCss, dpr, rim) {
  var gap = 0.12, tw = 0, mh = 0, i;
  srcs.forEach(function (s) { tw += s.w * (1 - gap); mh = Math.max(mh, s.h); }); tw += srcs[0].w * gap;
  var k = hCss * dpr / mh, pad = Math.ceil(3 * dpr), c = mk(tw * k + pad * 2, mh * k + pad * 2), g = c.getContext('2d'), t = mk(c.width, c.height), tg = t.getContext('2d'), x = pad;
  srcs.forEach(function (s) { tg.drawImage(s.cv, s.sx || 0, s.sy || 0, s.w, s.h, x, pad + (mh - s.h) * k, s.w * k, s.h * k); x += s.w * (1 - gap) * k; });
  var m = mk(c.width, c.height), mg = m.getContext('2d'), o = 1.6 * dpr;
  mg.drawImage(t, 0, 0); mg.globalCompositeOperation = 'source-in'; mg.fillStyle = rim; mg.fillRect(0, 0, m.width, m.height);
  g.globalAlpha = 0.9; g.drawImage(m, -o, -o); g.drawImage(m, o, -o); g.drawImage(m, 0, -o * 1.3); g.globalAlpha = 1;
  mg.globalCompositeOperation = 'source-over'; mg.clearRect(0, 0, m.width, m.height); mg.drawImage(t, 0, 0); mg.globalCompositeOperation = 'source-atop'; mg.fillStyle = 'rgba(9,7,14,.93)'; mg.fillRect(0, 0, m.width, m.height);
  g.drawImage(m, 0, 0);
  g.globalCompositeOperation = 'source-atop'; var gr = g.createLinearGradient(0, c.height * 0.55, 0, c.height); gr.addColorStop(0, 'rgba(9,7,14,0)'); gr.addColorStop(1, 'rgba(9,7,14,.9)'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);      // 발밑은 어둠에 잠긴다
  c.style.width = Math.round(c.width / dpr) + 'px'; c.style.height = Math.round(c.height / dpr) + 'px';
  return c;
}
function foeArt(s) {      // 그 싸움의 얼굴: 보스(큰 몸이면 큰 그림) · 없으면 무리 셋
  var out = [], B = s && s.boss && DS.BOSSES ? DS.BOSSES[s.boss] : null, cv = null;
  var add = function (c) {      // 빈 가장자리는 잘라 낸다 (그림마다 여백이 달라 크기가 들쭉날쭉하지 않게)
    if (!c || !c.width) return;
    var x0 = 0, y0 = 0, x1 = c.width, y1 = c.height;
    try { var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height, x, y, a = 1e9, b = 1e9, e = -1, f = -1; for (y = 0; y < h; y += 2) for (x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 40) { if (x < a) a = x; if (x > e) e = x; if (y < b) b = y; if (y > f) f = y; } if (e > a && f > b) { x0 = a; y0 = b; x1 = e + 2; y1 = f + 2; } } catch (x2) {}
    out.push({ cv: c, sx: x0, sy: y0, w: x1 - x0, h: y1 - y0 });
  };
  try {
    if (B && B.sz && DS.bigPortrait) { cv = DS.bigPortrait(s.boss, B.sz[0], B.sz[1], 4); add(cv); }
    if (B && !out.length) add(DS.spriteCanvas(B.sprite, B.pal, { hd: 1, flip: true }));
    if (!B && s && s.mobs && DS.ENEMIES) s.mobs.slice(0, 3).forEach(function (m) { var E = DS.ENEMIES[m]; if (E) add(DS.spriteCanvas(DS.foeLook ? DS.foeLook(m, s).s : E.sprite, '', { hd: 1, flip: true })); });
  } catch (e) {}
  return out;
}
var landC = {};
DS.cardArt = function (s, W, H) {
  if (typeof document === 'undefined' || !s || DS.ART === 'pixel') return null;      // 픽셀 그림 모드: 그림 없이 글만 (카드의 띠 · 리본은 그대로)
  var host = document.getElementById('s-game'), dpr = Math.min(3, window.devicePixelRatio || 1), M = moodOf(s.theme);
  W = Math.round(W || (host && host.clientWidth) || 390); H = Math.round(H || (window.innerHeight < 560 && window.innerWidth > window.innerHeight ? 92 : 128));
  var el = document.createElement('div'), key = [s.theme, W, H, dpr, s.id || 0].join('|');
  el.className = 'sc-art'; el.style.setProperty('--rim', M.rim);
  if (!landC[key]) { landC = {}; landC[key] = themeScene(W, H, dpr, s.theme, s.id || 0); }      // 같은 싸움을 다시 걸 때만 다시 쓴다 (하나만 쥔다)
  var land = mk(W * dpr, H * dpr); land.getContext('2d').drawImage(landC[key], 0, 0); land.className = 'sc-land'; el.appendChild(land);
  var foes = foeArt(s);
  if (foes.length) { var f = darkShape(foes, Math.min(H * (foes.length > 1 ? 0.6 : 0.97), W * (foes.length > 1 ? 0.2 : 0.66) * foes[0].h / foes[0].w), dpr, M.rim); f.className = 'sc-foe'; el.appendChild(f); }
  return el;
};
// ───────── 2.15 사건 연출의 배경 띠 (cine.js): 일이 벌어지는 곳 — 성당(혼인 · 이별 · 잇다 · 합일) · 집(출생 · 성년 · 노년) · 들판(가문 · 공훈 · 넘기기) · 갱도 ─────────
// 얼굴 뒤에 흐릿하게 깔리는 그림이라 큰 덩어리와 빛만 그린다. 가장자리는 CSS 가 지운다.
var BACK = { wed: ['church', 'warm'], succ: ['church', 'warm'], fuse: ['church', 'gold'], ascend: ['church', 'gold'], death: ['church', 'cold'], fallx: ['church', 'cold'],
  birth: ['home', 'dawn'], adult: ['home', 'dawn'], elder: ['home', 'dusk'],
  open: ['field', 'dawn'], reopen: ['field', 'dawn'], rank: ['field', 'dawn'], ticket: ['field', 'night'], wake: ['field', 'night'], handover: ['field', 'dusk'], lapse: ['field', 'bleak'], boss: ['field', 'red'], pit: ['cave', ''] };
function archWin(g, cx, y0, w, h, u, L) {      // 둥근 머리의 긴 창 (w · h 는 화소 수). 유리는 위가 밝다
  var k, hw = w / 2, x0 = cx - hw * u;
  for (k = 0; k < h; k++) {
    var in0 = k < hw ? Math.round(hw - Math.sqrt(Math.max(0, hw * hw - (hw - k - 0.5) * (hw - k - 0.5)))) : 0, yy = y0 + k * u;
    g.fillStyle = '#07060d'; g.fillRect(x0 + (in0 - 1) * u, yy - (k === 0 ? u : 0), (w - in0 * 2 + 2) * u, u * (k === 0 ? 2 : 1));
    g.fillStyle = mixc(mixc(L[0], L[1], Math.min(1, k / (h * 0.55))), L[2], Math.max(0, (k - h * 0.5) / (h * 0.5))); g.fillRect(x0 + in0 * u, yy, (w - in0 * 2) * u, u);
  }
  g.fillStyle = '#07060d'; g.fillRect(cx - u / 2, y0, u, h * u); g.fillRect(x0, y0 + Math.round(h * 0.42) * u, w * u, u); g.fillRect(x0, y0 + Math.round(h * 0.72) * u, w * u, u); g.fillRect(x0 - u, y0 + h * u, (w + 2) * u, u);
}
function paintChurch(g, W, H, u, tone) {
  var L = { warm: ['#ffe2a6', '#e89a62', '#6a3a52'], gold: ['#fff0b8', '#e8b44a', '#6a4e2a'], cold: ['#b9c8ee', '#5a6ea8', '#262b54'] }[tone] || ['#ffe2a6', '#e89a62', '#6a3a52'], cx = Math.round(W / 2 / u) * u, x, y, i, fl = H - 12 * u;
  vgrad(g, 0, 0, W, H, ['#0f0c1a', '#18142c', '#100d1c']);
  g.fillStyle = 'rgba(255,255,255,.03)'; for (y = 0, i = 0; y < fl; y += 8 * u, i++) { g.fillRect(0, y, W, u / 2); for (x = (i % 2) * 9 * u; x < W; x += 18 * u) g.fillRect(x, y, u / 2, 8 * u); }      // 돌벽 줄눈
  var wins = [[0, 16, 40, 0.31], [-36, 12, 34, 0.32], [36, 12, 34, 0.32], [-66, 10, 28, 0.42], [66, 10, 28, 0.42]];
  wins.forEach(function (w) { var wx = cx + w[0] * u, y0 = Math.round(H * w[3] / u) * u - 8 * u; if (wx < -20 || wx > W + 20) return;
    glowAt(g, wx, y0 + w[2] * u * 0.4, w[1] * u * 2.6, L[0], 0.2);
    g.fillStyle = rgba(L[0], 0.05); g.beginPath(); g.moveTo(wx - w[1] * u / 2, y0 + w[2] * u); g.lineTo(wx + w[1] * u / 2, y0 + w[2] * u); g.lineTo(wx + w[1] * u * 1.5, H); g.lineTo(wx - w[1] * u, H); g.closePath(); g.fill();      // 창에서 내려오는 옅은 빛
    archWin(g, wx, y0, w[1], w[2], u, L); });
  g.fillStyle = '#0a0812'; g.fillRect(0, fl, W, H - fl); g.fillStyle = '#231d38'; g.fillRect(0, fl, W, u);
  g.fillStyle = '#06050b'; for (x = cx % (14 * u) - 14 * u; x < W; x += 14 * u) { if (Math.abs(x + 5 * u - cx) < 12 * u) continue; g.fillRect(x, fl + 3 * u, 10 * u, 9 * u); g.fillRect(x, fl - 2 * u, u, 5 * u); g.fillRect(x + 9 * u, fl - 2 * u, u, 5 * u); g.fillRect(x, fl - 2 * u, 10 * u, u); }      // 긴 의자
  [-26, 26].forEach(function (d) { var px = cx + d * u; g.fillStyle = '#cfc7b0'; g.fillRect(px, fl - 6 * u, u, 6 * u); g.fillStyle = '#ffd98a'; g.fillRect(px, fl - 8 * u, u, 2 * u); glowAt(g, px + u / 2, fl - 7 * u, 12 * u, '#ffd98a', 0.4); });      // 촛불 둘
}
function paintHome(g, W, H, u, tone) {
  var S = { dawn: ['#ffe0aa', '#e8a07a', '#62568a'], dusk: ['#f2a06a', '#a8506a', '#2c2450'] }[tone] || ['#ffe0aa', '#e8a07a', '#62568a'], cx = Math.round(W / 2 / u) * u, x, y, i, k, fl = H - 12 * u, r = sr(41);
  vgrad(g, 0, 0, W, H, ['#1b140e', '#261b13', '#17100b']);
  g.fillStyle = 'rgba(0,0,0,.24)'; for (y = 4 * u; y < fl; y += 9 * u) { g.fillRect(0, y, W, u / 2); for (i = 0; i < W / (40 * u) + 1; i++) g.fillRect(Math.floor(r() * W / u) * u, y, u / 2, 9 * u); }      // 나무 벽
  var wx = cx - 46 * u, wy = Math.round(H * 0.22 / u) * u, ww = 22, wh = 20;      // 창 (왼쪽): 바깥의 하늘빛이 방으로 든다
  glowAt(g, wx + ww * u / 2, wy + wh * u / 2, 44 * u, S[0], 0.2);
  g.fillStyle = rgba(S[0], 0.06); g.beginPath(); g.moveTo(wx, wy + wh * u); g.lineTo(wx + ww * u, wy + wh * u); g.lineTo(wx + ww * u * 2.3, H); g.lineTo(wx + ww * u * 0.6, H); g.closePath(); g.fill();
  g.fillStyle = '#0c0806'; g.fillRect(wx - 2 * u, wy - 2 * u, (ww + 4) * u, (wh + 4) * u); vgrad(g, wx, wy, ww * u, wh * u, [S[2], S[1], S[0]]);
  g.fillStyle = '#0c0806'; g.fillRect(wx + (ww / 2 - 0.5) * u, wy, u, wh * u); g.fillRect(wx, wy + (wh / 2 - 0.5) * u, ww * u, u); g.fillStyle = '#3a2a1c'; g.fillRect(wx - 3 * u, wy + (wh + 2) * u, (ww + 6) * u, 2 * u);
  var hx0 = cx + 30 * u, hy = fl - 26 * u;      // 벽난로 (오른쪽)
  glowAt(g, hx0 + 13 * u, fl - 6 * u, 50 * u, '#ff9a4a', 0.26);
  g.fillStyle = '#231f1c'; g.fillRect(hx0 + 4 * u, 0, 18 * u, hy); g.fillStyle = '#1a1714'; for (k = 0; k * 7 * u < hy; k++) g.fillRect(hx0 + 4 * u, k * 7 * u, 18 * u, u / 2);      // 굴뚝 기둥
  g.fillStyle = '#2c2723'; g.fillRect(hx0, hy, 26 * u, 26 * u); g.fillStyle = '#3d3630'; g.fillRect(hx0 - 2 * u, hy - 3 * u, 30 * u, 3 * u); g.fillStyle = '#1e1a17'; for (k = 0; k < 4; k++) g.fillRect(hx0, hy + (4 + k * 6) * u, 26 * u, u / 2);
  g.fillStyle = '#0a0706'; g.fillRect(hx0 + 5 * u, hy + 9 * u, 16 * u, 17 * u); g.fillRect(hx0 + 7 * u, hy + 7 * u, 12 * u, 2 * u);
  [[8, 6, '#c2502a'], [11, 10, '#ff8a3c'], [15, 7, '#e86a2e'], [12, 5, '#ffd27a']].forEach(function (f) { g.fillStyle = f[2]; g.fillRect(hx0 + f[0] * u, fl - f[1] * u, 3 * u, f[1] * u); g.fillRect(hx0 + (f[0] + 1) * u, fl - (f[1] + 2) * u, u, 2 * u); });
  g.fillStyle = '#6a5a48'; g.fillRect(hx0 + 3 * u, hy - 8 * u, 4 * u, 5 * u); g.fillStyle = '#8a6a3a'; g.fillRect(hx0 + 18 * u, hy - 7 * u, 5 * u, 4 * u); g.fillRect(hx0 + 19 * u, hy - 9 * u, 3 * u, 2 * u);      // 선반 위 그릇
  g.fillStyle = '#100a07'; g.fillRect(0, fl, W, H - fl); g.fillStyle = '#35271b'; g.fillRect(0, fl, W, u);
  g.fillStyle = 'rgba(0,0,0,.25)'; for (x = 0; x < W; x += 16 * u) g.fillRect(x, fl + u, u / 2, H - fl);
}
function paintField(g, W, H, u, tone) {
  var S = { dawn: ['#1c1a40', '#4a3c78', '#b46a78', '#ffc890'], dusk: ['#1a1634', '#4a2c56', '#a85a58', '#e89a6a'], night: ['#090813', '#12102a', '#1f1939', '#33284f'], bleak: ['#08080e', '#101018', '#1a1a26', '#282836'], red: ['#0d0508', '#2a0a12', '#5a121c', '#902424'] }[tone] || null, r = sr(53), i, cx = W / 2, yH = Math.round(H * 0.62 / u) * u;
  if (!S) S = ['#090813', '#12102a', '#1f1939', '#33284f'];
  var warm = tone === 'dawn' || tone === 'dusk', gr = tone === 'bleak' ? ['#1c1c24', '#24242e', '#34343e'] : tone === 'red' ? ['#1c0c12', '#2a1016', '#48181c'] : ['#152a1e', '#1e3f2b', '#2f6a3b'];
  vgrad(g, 0, 0, W, yH + 4 * u, S); g.fillStyle = S[3]; g.fillRect(0, yH + 4 * u, W, H);
  if (!warm) for (i = 0; i < W / 7; i++) { g.globalAlpha = 0.2 + r() * 0.55; g.fillStyle = '#ffffff'; g.fillRect(Math.floor(r() * W), Math.floor(r() * yH * 0.85), u / 2, u / 2); }
  g.globalAlpha = 1;
  if (warm) { glowAt(g, cx, yH, 90 * u, '#fff0c0', 0.28); glowAt(g, cx, yH, 34 * u, '#fff3c4', 0.4); discHD(g, cx - u / 2, yH - 2 * u, 9, u, '#fff6d8', '#ffe6a0'); }
  else if (tone === 'night') { glowAt(g, cx + 58 * u, yH - 34 * u, 60 * u, '#8f88cc', 0.2); discHD(g, cx + 58 * u, yH - 34 * u, 7, u, '#eee8d0', '#cbc1a0'); }
  else if (tone === 'red') { glowAt(g, cx, yH - 20 * u, 80 * u, '#ff3a4a', 0.2); discHD(g, cx - u / 2, yH - 24 * u, 9, u, '#c8424a', '#8a2430'); }
  var far = mixc(S[1], '#0b0914', 0.35), r1 = ridgeHD(g, W, H, yH - 6 * u, 7 * u, 0.05, 0.017, 1.3, far, u);
  if (tone !== 'bleak' && tone !== 'red') castleHD(g, Math.round((cx - 74 * u) / u) * u, r1(cx - 60 * u) + u, u * 1.5, mixc(S[0], '#05040a', 0.4), tone === 'night');
  vgrad(g, 0, yH - 16 * u, W, 18 * u, [rgba(S[3], 0), rgba(S[3], 0.22)]);
  ridgeHD(g, W, H, yH + 2 * u, 4 * u, 0.08, 0.03, 0.5, mixc(S[1], '#0b0914', 0.6), u);
  ridgeHD(g, W, H, yH + 10 * u, 1.6 * u, 0.045, 0.02, 0.7, gr[0], u, gr[2]);
  if (warm) { g.fillStyle = rgba('#ffe6a0', 0.3); g.fillRect(cx - 28 * u, yH + 10 * u, 56 * u, u); }
  if (tone === 'dawn' || tone === 'night') [-52, -40, 40, 52].forEach(function (d, n) { var px = Math.round((cx + d * u) / u) * u, py = yH + 12 * u, c = [DS.FLAG && DS.FLAG.inf, DS.FLAG && DS.FLAG.cle, DS.FLAG && DS.FLAG.mon, DS.FLAG && DS.FLAG.mag][n] || '#f6cf57';      // 양옆의 깃발 넷
    g.fillStyle = '#0c0a15'; g.fillRect(px, py - 20 * u, u, 22 * u); g.fillRect(px + u, py - 21 * u, 9 * u, 7 * u); g.fillStyle = mixc(c, '#141127', tone === 'night' ? 0.4 : 0.15); g.fillRect(px + u, py - 20 * u, 8 * u, 5 * u); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(px + u, py - 16 * u, 8 * u, u); });
}
function paintCave(g, W, H, u) {
  var r = sr(67), i, k, cx = Math.round(W / 2 / u) * u, fl = H - 14 * u;
  vgrad(g, 0, 0, W, H, ['#0a090f', '#15131e', '#0b0a10']);
  glowAt(g, cx, H * 0.34, 70 * u, '#ffb45a', 0.22);
  g.fillStyle = '#1b1925'; for (i = 0; i * u < W; i++) { var d = Math.abs(i * u - cx) / (W / 2), hh = Math.round((4 + d * d * 26 + Math.sin(i * 0.5) * 2 + r() * 2)) * u; g.fillRect(i * u, 0, u, hh); g.fillRect(i * u, H - Math.round(6 + d * d * 20 + Math.sin(i * 0.37) * 2) * u, u, H); }      // 굴 천장 · 바닥의 바위
  g.fillStyle = '#13111b'; for (i = 0; i < W / (22 * u); i++) { var sx = Math.floor(r() * W / u) * u, sl = 3 + Math.floor(r() * 6); for (k = 0; k < sl; k++) g.fillRect(sx + Math.floor(k / 2) * u, k * u, (sl - k) * u, u); }      // 종유석
  [-40, 40].forEach(function (dx) { g.fillStyle = '#2c2016'; g.fillRect(cx + dx * u - 2 * u, H * 0.2, 4 * u, fl - H * 0.2); g.fillStyle = '#1c140e'; g.fillRect(cx + dx * u + u, H * 0.2, u, fl - H * 0.2); });      // 버팀목
  g.fillStyle = '#35271b'; g.fillRect(cx - 46 * u, H * 0.2 - 4 * u, 92 * u, 4 * u); g.fillStyle = '#1c140e'; g.fillRect(cx - 46 * u, H * 0.2 - u, 92 * u, u);
  g.fillStyle = '#3a342e'; g.fillRect(cx - u, H * 0.2, 2 * u, 5 * u); g.fillStyle = '#ffd27a'; g.fillRect(cx - 2 * u, H * 0.2 + 5 * u, 4 * u, 4 * u); glowAt(g, cx, H * 0.2 + 7 * u, 20 * u, '#ffc66a', 0.5);      // 등불
  g.fillStyle = '#0c0b12'; g.fillRect(0, fl + 4 * u, W, H); g.fillStyle = '#4a4038'; for (k = 0; k < 9; k++) { g.fillRect(cx - (10 + k * 3) * u, fl + (4 + k) * u, 2 * u, u); g.fillRect(cx + (8 + k * 3) * u, fl + (4 + k) * u, 2 * u, u); }      // 수레 길
}
var backC = {}, backN = 0;
DS.sceneBack = function (kind, W, H) {      // 돌려주는 것: 새 canvas (그린 그림은 종류 · 크기마다 한 번 굽고 넷까지 쥔다). 픽셀 그림 모드 · 모르는 종류는 null
  if (typeof document === 'undefined' || DS.ART === 'pixel') return null;
  var B = BACK[kind]; if (!B) return null;
  var dpr = Math.min(2, window.devicePixelRatio || 1), u = Math.max(1, Math.round(2 * dpr)) / dpr, key = B.join('|') + '|' + W + 'x' + H + '@' + dpr;
  if (!backC[key]) {
    if (backN >= 4) { backC = {}; backN = 0; }
    var c = mk(W * dpr, H * dpr), g = c.getContext('2d'); g.scale(dpr, dpr);
    if (B[0] === 'church') paintChurch(g, W, H, u, B[1]); else if (B[0] === 'home') paintHome(g, W, H, u, B[1]); else if (B[0] === 'cave') paintCave(g, W, H, u); else paintField(g, W, H, u, B[1]);
    backC[key] = c; backN++;
  }
  var out = mk(backC[key].width, backC[key].height); out.getContext('2d').drawImage(backC[key], 0, 0); out.dataset.back = B[0];
  return out;
};
DS.sceneKit = { sky: sky, ridge: ridge, disc: disc, castle: castle, fadeEdges: fadeEdges, titleBg: titleBg, flagOn: flagOn, sr: sr, TEN: TEN, TEN_T: TEN_T, K: K, nightScene: nightScene, calm: calmNow };      // 2.6.0: 무대 그림(stage.js — 도입의 밤 언덕 · 엔딩의 해돋이)이 같은 붓을 쓴다
})();
