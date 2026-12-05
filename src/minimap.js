// 열 개의 깃발 — 작은 지도 (2.14.0): 들판 화면 오른쪽 위의 작은 지도 + 지도 탭의 「이 들판」 큰 지도
//   땅은 지역마다 한 번만 그려 둔다 (타일 한 칸 = 1픽셀, 보이지 않는 캔버스). 점(부대 · 무리 · 입구 · 출구)만 1초에 세 번 다시 찍는다.
//   장소는 그 지역의 pois 를 그대로 읽는다. 모르는 종류(p.t)는 작은 분홍 점으로 찍는다 (새 장소가 늘어도 여기를 고칠 일이 없다).
//   장소가 고를 수 있는 것(없어도 된다): p.mini === false 숨김 · p.mini 가 '#rrggbb' 면 그 색 · p.done / p.used 면 흐리게
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var G = DS.G, ter = null, box = null, cv = null, lastKey = '', HUD = 84;
var KEY = { plain: 'b', road: 'road', forest: 'tree', hill: 'hill', mount: 'rock', water: 'water', ford: 'ford', bridge: 'plank', wall: 'wall', floor: 'floor', lava: 'lava', swamp: 'swamp', pillar: 'wallL', ice: 'ice', sand: 'sand', house: 'wall', fence: 'plankD' };
var COL = { me: '#5fe0f5', ink: '#14101e', gate: '#f0b64a', next: '#ffe27a', done: '#8fb58a', pit: '#b58cff', exit: '#efe6d0', etc: '#ff9fd6', gold: '#ffd84a', safe: '#e9e4d6', low: '#f6cf57', risk: '#ff6b6b', elite: '#ff9d4a' };
function rgb(hex, f) { var n = parseInt(String(hex || '#444444').slice(1), 16); if (!(n >= 0)) n = 0x444444; return [Math.round((n >> 16) * f), Math.round(((n >> 8) & 255) * f), Math.round((n & 255) * f)]; }
// 땅: 지역이 바뀔 때만 다시 굽는다
function terrain(z) {
  if (ter && ter.z === z) return ter;
  var c = document.createElement('canvas'), T = (DS.THEMES && DS.THEMES[z.theme]) || {}, memo = {}, x, y, k, v;
  c.width = z.w; c.height = z.h;
  var g = c.getContext('2d'), im = g.createImageData(z.w, z.h), d = im.data, i = 0;
  for (y = 0; y < z.h; y++) for (x = 0; x < z.w; x++) {
    k = DS.TILE_CH[z.rows[y][x]] || 'plain'; v = memo[k];
    if (!v) v = memo[k] = k === 'void' ? [10, 9, 16] : rgb(T[KEY[k]] || T.b, k === 'plain' ? 0.62 : 0.7);      // 조금 어둡게 (점이 잘 보이게)
    d[i++] = v[0]; d[i++] = v[1]; d[i++] = v[2]; d[i++] = 255;
  }
  g.putImageData(im, 0, 0);
  ter = { z: z, cv: c };
  return ter;
}
function dangerCol(L, pl) { return pl < DS.halfOfL(L) ? COL.risk : pl < DS.recOfL(L) ? COL.low : COL.safe; }
DS.packCol = dangerCol;      // 무리 레벨 꼬리표(view.js)도 같은 색 규칙을 쓴다
function eliteSet(z) {
  var o = {}, b = G.save && G.save.bty && G.save.bty.list;
  if (b instanceof Array) b.forEach(function (x) { if (x && x.k === 'elite' && x.z === z.id && x.g != null && !x.done) o[x.g] = 1; });
  return o;
}
function dot(g, x, y, r, col) { g.fillStyle = COL.ink; g.fillRect(x - r - 1, y - r - 1, r * 2 + 3, r * 2 + 3); g.fillStyle = col; g.fillRect(x - r, y - r, r * 2 + 1, r * 2 + 1); }
function diamond(g, x, y, r, col) {
  g.beginPath(); g.moveTo(x, y - r - 1.5); g.lineTo(x + r + 1.5, y); g.lineTo(x, y + r + 1.5); g.lineTo(x - r - 1.5, y); g.closePath(); g.fillStyle = COL.ink; g.fill();
  g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fillStyle = col; g.fill();
}
function gateDone(p) { var sv = G.save, eg = !!(DS.egActive && DS.egActive(sv)); return !!(p.ids && p.ids.length && p.ids.every(function (id) { return eg ? sv.eg.c[id] : sv.cleared[id]; })); }
// 한 장 그리기. S = 타일 한 칸의 캔버스 픽셀, big = 지도 탭의 큰 지도 (번호 · 큰 점)
function paint(c, z, S, big) {
  var g = c.getContext('2d'), T = terrain(z), sim = G.sim, view = G.view, pl = DS.partyL(G.save), r = big ? 4 : 2, i, p, x, y;
  g.imageSmoothingEnabled = false; g.globalAlpha = 1;
  g.drawImage(T.cv, 0, 0, z.w, z.h, 0, 0, c.width, c.height);
  // 무리: 살아 있는 무리의 자리. 빛깔 = 지금 부대에게 얼마나 센가 (흰 = 할 만하다 · 노랑 = 권장 미달 · 빨강 = 위험 · 주황 = 현상금 무리)
  if (sim && sim.groups && sim.mode === 'zone') {
    var el = eliteSet(z);
    for (i = 0; i < sim.groups.length; i++) {
      p = sim.groups[i]; if (!(p.alive > 0)) continue;
      x = Math.round((p.x + 0.5) * S); y = Math.round((p.y + 0.5) * S);
      if (el[p.id]) dot(g, x, y, r, COL.elite);
      else { g.fillStyle = dangerCol(p.L, pl); g.fillRect(x - r + 1, y - r + 1, r * 2 - 1, r * 2 - 1); }
    }
  }
  // 금빛 무리 (play.js sim.pl.gp: 무리 목록에 없다): 금빛 점에 흰 심, 한 번 걸러 한 번 테가 커진다
  var gp = sim && sim.pl && sim.pl.gp && sim.mode === 'zone' ? sim.pl.gp : null, gu = null;
  if (gp && gp.us) for (i = 0; i < gp.us.length && !gu; i++) if (!gp.us[i].dead) gu = gp.us[i];
  if (gu) {
    x = Math.round((gu.x + 0.5) * S); y = Math.round((gu.y + 0.5) * S);
    x = Math.max(r + 2, Math.min(c.width - r - 3, x)); y = Math.max(r + 2, Math.min(c.height - r - 3, y));
    dot(g, x, y, r + ((Date.now() / 330 | 0) % 2 ? 1 : 0), COL.gold); g.fillStyle = '#fffbe0'; g.fillRect(x - (big ? 1 : 0), y - (big ? 1 : 0), big ? 3 : 1, big ? 3 : 1);
  }
  // 장소
  for (i = 0; i < z.pois.length; i++) {
    p = z.pois[i]; if (!p || p.mini === false || typeof p.x !== 'number' || typeof p.y !== 'number') continue;
    x = Math.round((p.x + 0.5) * S); y = Math.round((p.y + 0.5) * S);
    if (p.t === 'exit') {
      x = Math.max(r + 1, Math.min(c.width - r - 2, x)); y = Math.max(r + 1, Math.min(c.height - r - 2, y));
      g.fillStyle = COL.ink; g.fillRect(x - r - 2, y - r - 2, r * 2 + 5, r * 2 + 5); g.fillStyle = COL.exit; g.fillRect(x - r - 1, y - r - 1, r * 2 + 3, r * 2 + 3); g.fillStyle = COL.ink; g.fillRect(x - r + 1, y - r + 1, r * 2 - 1, r * 2 - 1);
    }
    else if (p.t === 'gate') {
      diamond(g, x, y, r + 2, p.state === 'next' ? COL.next : gateDone(p) ? COL.done : COL.gate);
      if (big && p.ids) { g.font = '700 ' + Math.round(S * 2.6) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.lineWidth = 3; g.strokeStyle = COL.ink; g.strokeText(p.ids.join('·'), x, y - r - 4); g.fillStyle = p.state === 'next' ? COL.next : '#fff3c4'; g.fillText(p.ids.join('·'), x, y - r - 4); }
    }
    else if (p.t === 'dungeon') diamond(g, x, y, r + 2, COL.pit);
    else { if (p.done || p.used) g.globalAlpha = 0.45; dot(g, x, y, r - 1, typeof p.mini === 'string' ? p.mini : COL.etc); g.globalAlpha = 1; }
  }
  if (DS.nemMini) DS.nemMini(g, sim, S, r, big, c);      // 2.16.0: 숙적 (붉은 마름모, nemesis.js)
  // 길 안내의 목적지: 금빛 테
  if (view && view.guide && !G.scn) {
    x = Math.round((view.guide.x + 0.5) * S); y = Math.round((view.guide.y + 0.5) * S);
    x = Math.max(r + 3, Math.min(c.width - r - 4, x)); y = Math.max(r + 3, Math.min(c.height - r - 4, y));
    g.strokeStyle = COL.next; g.lineWidth = big ? 2 : 1.5; g.strokeRect(x - r - 3.5, y - r - 3.5, r * 2 + 8, r * 2 + 8);
  }
  // 지금 보이는 화면 (얇은 테) · 부대 (하늘빛 점)
  if (view && view.cam && view.k && sim) {
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1;
    g.strokeRect(Math.round(view.cam.x / 16 * S) + 0.5, Math.round(view.cam.y / 16 * S) + 0.5, Math.round(view.W / view.k / 16 * S), Math.round(view.H / view.k / 16 * S));
  }
  var me = sim && (sim.byId[G.sel] || (sim.cmds && sim.cmds()[0]));
  if (me) dot(g, Math.round((me.x + 0.5) * S), Math.round((me.y + 0.5) * S), r + 1, COL.me);      // 하늘빛 (지역 지도의 「여기」와 같은 빛깔)
}
function fieldNow() { var z = G.zone; return z && !z.town && !G.scn && !G.ending && G.sim && G.sim.mode === 'zone' && z.rows && z.pois ? z : null; }
function hudOn() { var s = G.save; return !!(s && fieldNow() && !(s.opt && s.opt.mini === false)); }
// 화면 오른쪽 위의 작은 지도 (없으면 만든다 — 틀 파일을 고치지 않는다)
function hud() {
  var host = document.getElementById('s-game'); if (!host || host.hidden) { return; }
  var on = hudOn();
  if (!box) {
    if (!on) return;
    box = document.createElement('button'); box.id = 'mini'; box.type = 'button'; box.setAttribute('aria-label', '작은 지도. 누르면 지도를 연다');
    cv = document.createElement('canvas'); box.appendChild(cv); host.appendChild(box);
    box.addEventListener('click', function () {
      if (!G.save || G.scn || G.ending) return;
      if (DS.ui && DS.ui.A) DS.ui.A('tap');
      DS.openMenu('map');
      var j = document.querySelector('.ov.menu [data-hj="field"]'); if (j) setTimeout(function () { if (j.isConnected) j.click(); }, 60);
    });
  }
  if (box.hidden === on) box.hidden = !on;
  if (!on) return;
  var z = G.zone, S = HUD / Math.max(z.w, z.h), key = z.id + ':' + z.w + 'x' + z.h;
  if (key !== lastKey) { lastKey = key; var w = Math.round(z.w * S), h = Math.round(z.h * S); cv.width = w * 2; cv.height = h * 2; cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
  try { paint(cv, z, S * 2, false); } catch (e) {}
}
setInterval(function () { if (!document.hidden && G.save && G.sim) hud(); }, 330);
DS.miniTick = hud;      // 설정을 바꾼 바로 그때 한 번 (기다리지 않게)
// 지도 탭: 「이 들판」 구역의 글 (ui.js tabMap 이 부른다). 들판이 아니면 ''
DS.miniHtml = function () {
  var z = fieldNow(); if (!z) return '';
  var esc = DS.ui.esc, chips = '', exits = '', off = (DS.travelHeld ? DS.travelHeld() : G.sim && G.sim.combat) ? ' off' : '', nx = DS.nextScn(G.save), goal = DS.pinScn ? DS.pinScn(G.save) : null, gid = goal ? goal.id : nx ? nx.id : 0;
  z.pois.forEach(function (p) {
    if (!p || p.mini === false) return;
    if (p.t === 'gate' && p.ids) p.ids.forEach(function (id) { var sc = DS.scn(id); if (sc) chips += '<button class="chipbtn fgate' + (id === gid ? ' next' : '') + off + '" data-scn="' + id + '"><b class="num">' + id + '</b> ' + esc(sc.name) + '</button>'; });
    else if (p.t === 'dungeon') chips += '<button class="chipbtn fpit' + off + '" data-wpit="1">바닥 없는 갱도</button>';
    else if (p.t === 'exit' && DS.ZONES[p.to]) exits += '<button class="chipbtn fexit' + off + '" data-z="' + p.to + '">' + esc(DS.josa(DS.ZONES[p.to].name, '으로')) + '</button>';
  });
  return '<h4 id="hjfield">이 들판, ' + esc(z.name) + '</h4><div class="fmap"><canvas class="fmapcv" aria-label="' + esc(z.name) + ' 지도"></canvas></div>' +
    '<p class="maplg fmlg"><span><i class="k fme"></i>우리 부대</span><span><i class="k fgt"></i>시나리오 입구</span><span><i class="k fex"></i>나가는 길</span><span><i class="k fsafe"></i>무리</span><span><i class="k flow"></i>권장 미달</span><span><i class="k frisk"></i>위험</span><span><i class="k fgold"></i>금빛 무리</span>' + (DS.nemLegend ? DS.nemLegend() : '') + '<span><i class="k fpoi"></i>들를 곳</span></p>' +
    (chips || exits ? '<nav class="fchips">' + chips + exits + '</nav>' : '') +      // 입구 먼저, 나가는 길은 뒤에
    '<p class="hint">들어온 길에서 멀수록 무리가 세다. 아래 단추를 누르면 그 앞으로 바로 간다.</p>';
};
// 지도 탭을 그린 뒤: 큰 지도 캔버스에 그린다 (ui.js openMenu 의 그린 뒤 할 일에서 한 줄로 부른다)
DS.miniPaint = function (body) {
  var c = body && body.querySelector ? body.querySelector('.fmapcv') : null, z = fieldNow(); if (!c || !z) return;
  var wide = Math.max(200, Math.min(360, (c.parentNode.clientWidth || 340))), S = Math.max(2, Math.floor(wide / z.w));
  c.width = z.w * S * 2; c.height = z.h * S * 2; c.style.width = z.w * S + 'px'; c.style.height = z.h * S + 'px';
  try { paint(c, z, S * 2, true); } catch (e) {}
};
})();
