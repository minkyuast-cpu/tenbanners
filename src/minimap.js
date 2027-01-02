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
  var v=G.view;
  if (z.id==='starfall' && v && v.map && z.rows===v.map.rows && v.maps[0]._peaks) {
    var relief=document.createElement('canvas');
    relief.width=z.w*8; relief.height=z.h*8;
    var bg=relief.getContext('2d');
    bg.drawImage(v.maps[0],0,0,relief.width,relief.height);
    bg.fillStyle='rgba(9,13,27,.28)'; bg.fillRect(0,0,relief.width,relief.height);
    ter.relief=relief;
  }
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
  g.drawImage(T.relief || (big && DS.atlas ? DS.atlas(z,T.cv) : T.cv), 0, 0, c.width, c.height);
  if (DS.wayLine) DS.wayLine(g,sim,S,big);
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
  if (sim && sim.warrant) DS.warrantMini(g, sim, S, big);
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
    else if (big && c._places && c._places[p.t] && c._places[p.t].poi === p) DS.wayIcon(g,p.t,x,y,28);
    else { if (p.done || p.used) g.globalAlpha = 0.45; dot(g, x, y, r - 1, typeof p.mini === 'string' ? p.mini : COL.etc); g.globalAlpha = 1; }
  }
  if (sim && sim.fld && sim.fld.zone==='starfall') sim.units.forEach(function (u) {
    if (!u.maLord || u.dead || u.gone) return;
    var px=Math.round((u.x+.5)*S), py=Math.round((u.y+.5)*S);
    var done=sim.fld.lords && sim.fld.lords[u.maLord];
    diamond(g,px,py,r+2,done?'#99b6b7':'#ffcf73'); diamond(g,px,py,r,done?'#3e6066':'#bf2637');
  });
  if (sim && sim.sky && sim.sky.u && !sim.sky.u.dead) {
    var sky = sim.sky.u;
    x = Math.round((sky.x + 1) * S); y = Math.round((sky.y + 1) * S);
    diamond(g, x, y, r + 4, '#cb80ff'); diamond(g, x, y, r + 1, '#541c50'); dot(g, x, y, 1, '#fff1bc');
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
// 지도에서 무리를 눌러도 출발하지 않는다. 칸이 촘촘한 곳은 거리 순으로도 같은 무리를 고를 수 있다.
var scoutStyle = '<style>' +
  '.fmap .fmapcv{cursor:crosshair;max-width:100%}' +
  '.scout55{background:linear-gradient(112deg,#132c35,#101e2b 78%);border:1px solid #47606c;color:#eef4f4;padding:9px 10px;border-radius:11px;margin:5px 0 8px;font-size:13px;line-height:1.4;word-break:keep-all}' +
  '.scout55 .sc-top,.scout55 .sc-head,.scout55 .sc-bot,.scout55 .sc-members,.scout55 .sc-members span{display:flex;align-items:center;gap:6px}' +
  '.scout55 .sc-top{justify-content:space-between;color:#ffdf99;font-size:14px}.scout55 .sc-top span{font-size:12px;color:#bbd1d8}' +
  '.scout55 .sc-list{display:flex;gap:5px;overflow-x:auto;padding:6px 0 3px;scrollbar-width:thin;scrollbar-color:#49626b transparent;overscroll-behavior-x:contain}' +
  '.scout55 button{font:inherit;min-height:44px;color:inherit;border-radius:8px;padding:4px 7px}' +
  '.scout55 .sc-list button{flex:0 0 28%;min-width:78px;overflow:hidden;background:#ffffff08;border:1px solid #ffffff22;font-size:12px}' +
  '.scout55 .sc-list b,.scout55 .sc-list small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
  '.scout55 .sc-list small{font-size:11px;color:#b7cbd2}.scout55 .sc-list button[aria-pressed=true]{background:#1d4749;border-color:#72daca;color:#90f4de}' +
  '.scout55 .sc-head{margin-top:5px;flex-wrap:wrap}.scout55 .sc-head b{margin-left:auto}.scout55 .sc-members{flex-wrap:wrap;margin:6px 0;gap:3px 12px}.scout55 .sc-members .sc-elite{color:#ffdb8b}' +
  '.scout55 .sc-members span{max-width:100%;overflow-wrap:anywhere}.scout55 .sc-members .px{max-height:26px;max-width:26px;object-fit:contain;flex:none}' +
  '.scout55 .sc-bot{justify-content:space-between;border-top:1px solid #ffffff22;padding-top:6px;font-size:12px;color:#c2d6de}' +
  '.scout55 .sc-bot button{flex:none;min-width:95px;border:1px solid #ffe1a0;background:linear-gradient(#ffe2a3,#e0b668);font-weight:700;font-size:14px;color:#2a1c0a}' +
  '.scout55 .sc-bot button:disabled{background:#304454;color:#d5e3ea;border-color:#526878}.scout55 button:active{filter:brightness(1.25)}' +
  '.scout55 button:focus-visible{outline:2px solid #ffe5a3;outline-offset:-3px}' +
  '</style>';
function scout(c, z, S, panel) {
  var sim = G.sim, me = sim.byId[G.sel], U = DS.ui;
  if (!panel || !me || me.dead || c._scout) return;
  var groups = [], units = Object.create(null), el = eliteSet(z), gold = sim.pl && sim.pl.gp, chosen = 0;
  // 원래 나온 마릿수가 아니라, 지금 지도의 무리에 남은 적만 센다.
  sim.units.forEach(function (u) {
    if (u.side === 'enemy' && u.grp != null && !u.dead && !u.gone && !u.summoned) (units[u.grp] || (units[u.grp] = [])).push(u);
  });
  function add(point, members, label) {
    var dx = point.x - me.x, dy = point.y - me.y, d = Math.abs(dx) + Math.abs(dy);
    var dir = d ? ['동쪽','남동쪽','남쪽','남서쪽','서쪽','북서쪽','북쪽','북동쪽'][(Math.round(Math.atan2(dy,dx) * 4 / Math.PI) + 8) % 8] : '여기';
    groups.push({ p: point, members: members, label: label, dist: d, dir: dir });
  }
  sim.groups.forEach(function (g) {
    var lord = z.id==='starfall' && units[g.id] && units[g.id].find(function (u) { return u.maLord; });
    if (lord) {
      var done=sim.fld.lords && sim.fld.lords[lord.maLord];
      add(lord,units[g.id],(done ? '✓ ' : '')+DS.tenPeaks.lords[lord.maLord-1].name);
      groups[groups.length-1].origin=g;
    }
    else if (g.alive > 0 && units[g.id]) add(g, units[g.id], el[g.id] ? '현상금' : g.lair ? '소굴' : units[g.id][0].treasure ? '보물 궤짝' : '');      // 5.41.0: 자는 궤짝은 정찰 목록에서 제 이름으로
  });
  if (gold && gold.us) {
    var left = gold.us.filter(function (u) { return !u.dead && !u.gone; });
    if (left.length) add(left[0], left, '금빛 무리');
  }
  // 숙적은 일반 무리 명부에 없어서 붉은 표식을 눌러도 옆 무리가 골라지곤 했다.
  var pack=DS.vowPack(sim);
  if (pack.length) {
    add(pack[0],pack,'◆ 숙적');
    groups[groups.length-1].vow=true;
  }
  groups.sort(function (a,b) { return a.dist - b.dist; });
  if (!groups.length) { panel.textContent = '지금 보이는 무리가 없다.'; return; }
  c._scout = true;
  var html = '<div class="sc-top"><b>무리 정찰</b><span>' + (z.id==='starfall' ? '붉은 마름모 · 마존 격파 ' + Object.keys(sim.fld.lords||{}).length + '/10' : '지도에서 누르거나 옆으로 밀기') + '</span></div><div class="sc-list" aria-label="가까운 무리부터">';
  groups.forEach(function (a,i) {
    html += '<button'+(a.vow?' class="vow-pick"':'')+' data-scout="' + i + '"><b>' + U.esc(a.label || a.members[0].name) + '</b><small>' + a.dir + ' ' + a.dist + '칸</small></button>';
  });
  panel.innerHTML = html + '</div><div class="sc-info" aria-live="polite"></div>';
  var list = panel.querySelector('.sc-list'), info = panel.querySelector('.sc-info');
  function show(i, tapped) {
    var a = groups[i], p = a.p, L = p.L, pl = DS.partyL(G.save), color = dangerCol(L,pl);
    var status = color === COL.risk ? '위험' : color === COL.low ? '권장 미달' : '권장 이상';
    var held = sim.combat || DS.travelHeld();
    if (a.vow) info.innerHTML=DS.vowCard(sim,a.members,held);
    else {
      var kinds = Object.create(null), rows = '';
      a.members.forEach(function (u) {
        var k = u.name;
        if (!kinds[k]) kinds[k] = { unit:u, n:0 };
        kinds[k].n++;
      });
      Object.keys(kinds).forEach(function (k) {
        var item = kinds[k], face = DS.unitSprite(item.unit);
        var elite = item.unit.elite != null;
        rows += (elite ? '<span class="sc-elite">' : '<span>') + U.sprTag(U.esc(face[0]),U.esc(face[1] || ''),1.55,true) + (elite && item.unit.title ? U.esc(item.unit.title) + ' · ' : '') + U.esc(k) + ' ×' + item.n + '</span>';
      });
      info.innerHTML = '<div class="sc-head"><strong style="color:' + color + '">' + status + '</strong><span>' + DS.lvText(L) + ' · ' + a.members.length + '마리</span><b>' + a.dir + ' ' + a.dist + '칸</b></div>' +
        (p.maLord ? '<small>'+DS.tenPeaks.lords[p.maLord-1].tip+' 먼저 꺾으면 호위가 4초간 느려진다.</small>' : '') + '<div class="sc-members">' + rows + '</div><div class="sc-bot"><span>우리 평균 ' + DS.lvText(pl) + '<br>권장 ' + DS.lvText(DS.recOfL(L)) + '</span>' +
        '<button data-scout-walk' + (held ? ' disabled' : '') + '>' + (sim.combat ? '싸우는 중' : held ? '이동 불가' : '걸어가기') + '</button></div>';
    }
    U.hydrate(info);
    list.children[chosen].setAttribute('aria-pressed','false'); chosen = i;
    var btn = list.children[i]; btn.setAttribute('aria-pressed','true');
    if (tapped) {
      var b = btn.getBoundingClientRect(), lr = list.getBoundingClientRect();
      if (b.left < lr.left || b.right > lr.right) list.scrollLeft += b.left - lr.left - (lr.width - b.width)/2;
      var sb = panel.closest('.sb');
      if (sb) sb.scrollTop += Math.max(0,panel.getBoundingClientRect().bottom - sb.getBoundingClientRect().bottom + 5);
    }
    paint(c,z,S,true);
    if (a.vow) DS.vowPaint(c,sim,me,p,S);
    var ctx = c.getContext('2d'), x = Math.round((p.x+.5)*S), y = Math.round((p.y+.5)*S);
    ctx.save();
    ctx.beginPath(); ctx.arc(x,y,16,0,Math.PI*2); ctx.strokeStyle = '#0c1e29'; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = a.vow?'#ffbd80':'#83ffde'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  }
  c.addEventListener('click',function (e) {
    var rect = c.getBoundingClientRect(), x = e.clientX - rect.left - c.clientLeft, y = e.clientY - rect.top - c.clientTop;
    var hit = -1, d = 16*16;
    groups.forEach(function (a,i) {
      var dx = (a.p.x+.5)*c.clientWidth/z.w - x, dy = (a.p.y+.5)*c.clientHeight/z.h - y;
      if (dx*dx + dy*dy < d) { d = dx*dx + dy*dy; hit = i; }
    });
    if (pack.length) {
      var mark=groups.findIndex(function (a) { return a.vow; });
      var dx=(pack[0].x+.5)*c.clientWidth/z.w-x,dy=(pack[0].y+.5)*c.clientHeight/z.h-y;
      if (dx*dx+dy*dy<=36) { hit=mark; d=dx*dx+dy*dy; }
    }
    // 입구와 출구 바로 위를 눌렀을 때 옆에 붙은 다른 무리가 골라지지 않게 한다.
    if (hit < 0 || z.pois.some(function (p) {
      if (!p || p.mini === false || (p.t !== 'gate' && p.t !== 'exit' && p.t !== 'dungeon')) return false;
      var dx = (p.x+.5)*c.clientWidth/z.w - x, dy = (p.y+.5)*c.clientHeight/z.h - y;
      return dx*dx + dy*dy <= d;
    })) return;
    U.A('tap'); show(hit,true);
  });
  panel.addEventListener('click',function (e) {
    var pick = e.target.closest('[data-scout]');
    if (pick) { U.A('tap'); show(+pick.dataset.scout,true); return; }
    var vow=e.target.closest('[data-vow]');
    if (!vow && !e.target.closest('[data-scout-walk]')) return;
    var menu = panel.closest('.ov.menu'), a = groups[chosen];
    if (!menu || !menu.isConnected || menu.classList.contains('ghost')) return;
    if (!!vow!==!!a.vow) return;
    var why = z !== fieldNow() || sim !== G.sim ? '들판이 바뀌었다' : vow ? DS.vowGo(sim,a.members,vow.dataset.vow) : DS.scoutWalk(sim,a.origin || a.p,a.members);
    if (why) { U.A('cancel'); U.toast(why); return; }
    menu.close(); U.A('ok');
    if (vow) {
      U.toast((G.pause?'다시 시작하면 ':'')+(vow.dataset.vow==='guard'?'가까운 호위부터 노린다':'숙적부터 노린다'));
      return;
    }
    U.toast(G.pause ? '다시 시작하면 무리로 간다' : '고른 무리로 걸어간다');
  });
  show(0,false);
}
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
  return '<h4 id="hjfield">이 들판, ' + esc(z.name) + '</h4><div class="wayplaces"></div><div class="fmap"><canvas class="fmapcv" aria-label="' + esc(z.name) + ' 지도"></canvas></div>' +
    scoutStyle + '<div class="scout55"></div>' +
    '<p class="maplg fmlg"><span><i class="k fme"></i>우리 부대</span><span><i class="k fgt"></i>시나리오 입구</span><span><i class="k fex"></i>나가는 길</span><span><i class="k fsafe"></i>무리</span><span><i class="k flow"></i>권장 미달</span><span><i class="k frisk"></i>위험</span><span><i class="k fgold"></i>금빛 무리</span>' + (DS.nemLegend ? DS.nemLegend() : '') + '<span><i class="k fpoi"></i>들를 곳</span></p>' +
    (chips || exits ? '<nav class="fchips">' + chips + exits + '</nav>' : '') +      // 입구 먼저, 나가는 길은 뒤에
    '<p class="hint">들어온 길에서 멀수록 무리가 세다. 입구나 나가는 길을 누르면 그 앞으로 바로 간다.</p>';
};
// 지도 탭을 그린 뒤: 큰 지도 캔버스에 그린다 (ui.js openMenu 의 그린 뒤 할 일에서 한 줄로 부른다)
DS.miniPaint = function (body) {
  var c = body && body.querySelector ? body.querySelector('.fmapcv') : null, z = fieldNow(); if (!c || !z) return;
  var wide = Math.max(200, Math.min(360, (c.parentNode.clientWidth || 340))), S = Math.max(2, Math.floor(wide / z.w));
  c.width = z.w * S * 2; c.height = z.h * S * 2; c.style.width = z.w * S + 'px'; c.style.height = z.h * S + 'px';
  if (DS.wayPanel) DS.wayPanel(body.querySelector('.wayplaces'),c,z,G.sim);
  try { paint(c, z, S * 2, true); } catch (e) {}
  scout(c,z,S * 2,body.querySelector('.scout55'));
};
})();
