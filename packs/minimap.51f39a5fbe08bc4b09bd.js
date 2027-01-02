



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var G = DS.G, ter = null, box = null, cv = null, lastKey = '', HUD = 84;
var KEY = { plain: 'b', road: 'road', forest: 'tree', hill: 'hill', mount: 'rock', water: 'water', ford: 'ford', bridge: 'plank', wall: 'wall', floor: 'floor', lava: 'lava', swamp: 'swamp', pillar: 'wallL', ice: 'ice', sand: 'sand', house: 'wall', fence: 'plankD' };
var COL = { me: '#5fe0f5', ink: '#14101e', gate: '#f0b64a', next: '#ffe27a', done: '#8fb58a', pit: '#b58cff', exit: '#efe6d0', etc: '#ff9fd6', gold: '#ffd84a', safe: '#e9e4d6', low: '#f6cf57', risk: '#ff6b6b', elite: '#ff9d4a' };
function rgb(hex, f) { var n = parseInt(String(hex || '#444444').slice(1), 16); if (!(n >= 0)) n = 0x444444; return [Math.round((n >> 16) * f), Math.round(((n >> 8) & 255) * f), Math.round((n & 255) * f)]; }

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

function paint(c, z, S, big) {
  var g = c.getContext('2d'), T = terrain(z), sim = G.sim, view = G.view, pl = DS.partyL(G.save), r = big ? 4 : 2, i, p, x, y;
  g.imageSmoothingEnabled = false; g.globalAlpha = 1;
  g.drawImage(T.relief || (big && DS.atlas ? DS.atlas(z,T.cv) : T.cv), 0, 0, c.width, c.height);
  if (DS.wayLine) DS.wayLine(g,sim,S,big);

  if (sim && sim.groups && sim.mode === 'zone') {
    var el = eliteSet(z);
    for (i = 0; i < sim.groups.length; i++) {
      p = sim.groups[i]; if (!(p.alive > 0)) continue;
      x = Math.round((p.x + 0.5) * S); y = Math.round((p.y + 0.5) * S);
      if (el[p.id]) dot(g, x, y, r, COL.elite);
      else { g.fillStyle = dangerCol(p.L, pl); g.fillRect(x - r + 1, y - r + 1, r * 2 - 1, r * 2 - 1); }
    }
  }

  var gp = sim && sim.pl && sim.pl.gp && sim.mode === 'zone' ? sim.pl.gp : null, gu = null;
  if (gp && gp.us) for (i = 0; i < gp.us.length && !gu; i++) if (!gp.us[i].dead) gu = gp.us[i];
  if (gu) {
    x = Math.round((gu.x + 0.5) * S); y = Math.round((gu.y + 0.5) * S);
    x = Math.max(r + 2, Math.min(c.width - r - 3, x)); y = Math.max(r + 2, Math.min(c.height - r - 3, y));
    dot(g, x, y, r + ((Date.now() / 330 | 0) % 2 ? 1 : 0), COL.gold); g.fillStyle = '#fffbe0'; g.fillRect(x - (big ? 1 : 0), y - (big ? 1 : 0), big ? 3 : 1, big ? 3 : 1);
  }
  if (sim && sim.warrant) DS.warrantMini(g, sim, S, big);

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

  if (view && view.guide && !G.scn) {
    x = Math.round((view.guide.x + 0.5) * S); y = Math.round((view.guide.y + 0.5) * S);
    x = Math.max(r + 3, Math.min(c.width - r - 4, x)); y = Math.max(r + 3, Math.min(c.height - r - 4, y));
    g.strokeStyle = COL.next; g.lineWidth = big ? 2 : 1.5; g.strokeRect(x - r - 3.5, y - r - 3.5, r * 2 + 8, r * 2 + 8);
  }

  if (view && view.cam && view.k && sim) {
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1;
    g.strokeRect(Math.round(view.cam.x / 16 * S) + 0.5, Math.round(view.cam.y / 16 * S) + 0.5, Math.round(view.W / view.k / 16 * S), Math.round(view.H / view.k / 16 * S));
  }
  var me = sim && (sim.byId[G.sel] || (sim.cmds && sim.cmds()[0]));
  if (me) dot(g, Math.round((me.x + 0.5) * S), Math.round((me.y + 0.5) * S), r + 1, COL.me);      // 하늘빛 (지역 지도의 「여기」와 같은 빛깔)
}
function fieldNow() { var z = G.zone; return z && !z.town && !G.scn && !G.ending && G.sim && G.sim.mode === 'zone' && z.rows && z.pois ? z : null; }
function hudOn() { var s = G.save; return !!(s && fieldNow() && !(s.opt && s.opt.mini === false)); }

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

DS.miniPaint = function (body) {
  var c = body && body.querySelector ? body.querySelector('.fmapcv') : null, z = fieldNow(); if (!c || !z) return;
  var wide = Math.max(200, Math.min(360, (c.parentNode.clientWidth || 340))), S = Math.max(2, Math.floor(wide / z.w));
  c.width = z.w * S * 2; c.height = z.h * S * 2; c.style.width = z.w * S + 'px'; c.style.height = z.h * S + 'px';
  if (DS.wayPanel) DS.wayPanel(body.querySelector('.wayplaces'),c,z,G.sim);
  try { paint(c, z, S * 2, true); } catch (e) {}
  scout(c,z,S * 2,body.querySelector('.scout55'));
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
DS.dexOpen = function (pick) {      // pick: 열자마자 펼칠 몬스터 종류 (도감 쪽지를 눌러 왔을 때)
  var U = DS.ui, G = DS.G; if (!U || !U.sheet || !G || !G.save || !DS.dexList) return null;
  var rows, detail;
  var o = U.sheet('몬스터 도감', function () {
    var s = G.save, list = rows = DS.dexList(s), c = DS.dexCount(s), K = DS.PLAY.dex.know;
    var html = '<p class="dexhd"><b class="num">' + c.n + '</b> / ' + c.of + ' <small>처음 잡으면 골드를 받는다. ' + K + '마리를 잡으면 약점이 적힌다. 한 지역의 몬스터를 모두 만나면 소모품을 받는다.</small></p>' + (DS.nemDexRow ? DS.nemDexRow(s) : '');      // 2.16.0: 숙적 목록으로 가는 줄
    list.forEach(function (x) {
      x.places = Object.keys(DS.ZONES).filter(function (k) { return (DS.ZONES[k].mobs || []).indexOf(x.type) >= 0; });
    });
    detail = function (sel) {
      return '<div class="dexsel' + (sel.n ? ' on' : ' no') + '" role="status">' + '<b>' + esc(sel.n ? sel.name : '???') + '</b><small>' + (sel.n ? '잡은 수 ' + sel.n.toLocaleString() + '마리' : '아직 만나지 못했다') + '</small>' +
        (sel.places.length ? '<p>나오는 곳 · ' + esc(sel.places.map(function (k) { return DS.ZONES[k].name; }).join(', ')) + '</p>' : '') +
        (sel.kin ? '<p>' + esc(sel.kin) + (sel.other.length ? ' 다른 모습: ' + esc(sel.other.join(', ')) + '.' : '') + '</p>' : '') +
        '<p>' + esc(sel.n ? sel.info : '처음 잡으면 이름이 남고 골드를 받는다.') + (sel.n ? (sel.weak ? ' 약점: ' + esc(sel.weak) + '.' : ' ' + (K - sel.n) + '마리를 더 잡으면 약점이 적힌다.') : '') + '</p></div>';
    };
    var zones = [], by = {};
    list.forEach(function (x) { var z = x.zone || '_'; if (!by[z]) { by[z] = []; zones.push(z); } by[z].push(x); });
    zones.forEach(function (z) {
      var l = by[z], all = z === '_' ? l.map(function (x) { return x.type; }) : DS.ZONES[z].mobs.filter(function (k) { return DS.ENEMIES[k]; }), n = all.filter(function (k) { return s.dex && s.dex[k] > 0; }).length;      // 지역의 수는 그 지역에 나오는 모든 종류로 센다 (칸은 처음 나오는 지역에 한 번만)
      var here = l.filter(function (x) { return x.n > 0; }).length, more = all.length - l.length;      // 2.14.0: 제목의 수는 아래 칸의 수와 같게 (앞 지역 칸에 이미 있는 종류는 따로 한 줄로)
      html += '<h4 class="fam">' + esc(z === '_' ? '그 밖의 곳' : DS.ZONES[z].name) + ' <i class="own">' + (n >= all.length ? '다 만났다' : here + ' / ' + l.length) + '</i></h4>' +
        (more > 0 && n < all.length ? '<p class="dexmore">이 지역에는 앞 지역 칸에 있는 종류도 ' + more + '가지 나온다. 모두 합쳐 ' + n + ' / ' + all.length + '</p>' : '') + '<div class="dexg">';
      l.forEach(function (x) {
        html += '<button class="dexc' + (x.n ? ' on' : ' no') + '" data-mdx="' + esc(x.type) + '" aria-label="' + esc(x.n ? x.name + ', ' + x.n + '마리' : '아직 만나지 못한 몬스터') + '">' +
          '<span class="dexi">' + (x.sprite && DS.SPR && DS.SPR[x.sprite] ? U.sprTag(x.sprite, '', 2) : '<b aria-hidden="true">?</b>') + '</span><b>' + esc(x.n ? x.name : '???') + '</b><small>' + (x.n ? x.n.toLocaleString() + '마리' + (x.weak ? ' · 약점' : '') : '') + '</small></button>';
      });
      html += '</div>';
    });
    return html;
  }, 'sub dex mdex');
  DS.dexBrowse(o, 'mon', rows, detail);
  if (DS.dexSlipOpened) DS.dexSlipOpened(o, typeof pick === 'string' ? pick : '');      // 5.17.0: 새로 적힌 칸의 표와 먼저 펼치기 (dexslip.js)
  return o;
};

var og0 = DS.openGate;
if (og0) DS.openGate = function (s, lock) {
  var r = og0.apply(this, arguments);
  try {
    var all = document.querySelectorAll('.ov'), o = all[all.length - 1], G = DS.G;
    var put = function () {
      var sb = o && o.isConnected ? o.querySelector('.sb') || o.querySelector('.sheet') : null, d = sb && !lock && DS.dareInfo && G && G.save ? DS.dareInfo(G.save, s) : null, old = sb && sb.querySelector('.dareln');
      if (old && (!d || old.textContent !== d.text)) { old.remove(); old = null; }
      if (d && !old) { var f = sb.querySelector('.facts'); (f || sb).insertAdjacentHTML(f ? 'afterend' : 'beforeend', '<p class="soft dareln">' + esc(d.text) + '</p>'); }
    };
    put(); if (o) o.addEventListener('click', function () { setTimeout(put, 60); });
  } catch (x) {}
  return r;
};
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-mdex]') : null; if (!b) return;
  e.stopPropagation(); if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.dexOpen();
});
})();











var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
var KINDS = { wed: '혼인', birth: '출생', adult: '성년', death: '이별', succ: '잇다', open: '새 가문', rank: '공훈', ticket: '모집권', pit: '갱도', fuse: '합일', ascend: '승급', fallx: '합일한 넋', wake: '깨어남', reopen: '다시 열린 가문', boss: '강적', lapse: '스무 해', handover: '인수인계', elder: '남은 해', trans: '초월' };      // 2.28.0 trans: 11단 초월      // 2.10.1 elder: 노년 · 남은 해 5 · 3 · 1 (모래시계와 남은 햇수)      // 2.6.0 handover: 살아서 맹주 자리를 넘긴다 (옛 맹주의 기운이 후계에게 건너가고, 옛 맹주는 눈을 감는다)      // 2.3.2 lapse: 대가 끊겨 이야기가 처음으로 (깬 시나리오 띠가 끝에서부터 꺼진다)      // 2.3.0 boss: 큰 몸의 보스가 처음 깨어날 때      // 2.2.9: 합일 · 9 · 10단 · 8단 위의 죽음 · 세대가 바뀌어 깨어남 · 잠들었던 가문이 다시 열림
var SND = { wed: 'wed', birth: 'birth', adult: 'level', death: 'mourn', succ: 'promo', open: 'promo', rank: 'level', ticket: 'coin', pit: 'star', fuse: 'fuse', ascend: 'fuse', fallx: 'mourn', wake: 'holy', reopen: 'fuse', boss: 'bossIn', lapse: 'mourn', handover: 'swell', elder: 'mourn', trans: 'fuse' };
var Q = [], cur = null, seenSave = null, tick = 0;
DS.CINE = { full: 5000, fullMax: 6500, perCh: 28, short: 3500, shortMax: 4200, guard: 700, guardK: { handover: 1600 }, max: 6, wait: { wed: 1, birth: 1, death: 1, succ: 1, open: 1, fuse: 1, ascend: 1, fallx: 1, wake: 1, reopen: 1, lapse: 1, handover: 1, elder: 1, trans: 1 } };      // 2.6.0 guardK: 종류마다 다른 막는 시간 (넘기기는 길게 누르던 손이 연출을 넘기지 않게 길게)      // 2.2.5: full · short = 저절로 닫히는 것의 시간(ms, 글자마다 perCh 더 · Max 까지) · wait = 누를 때까지 기다리는 종류
function mode() { var o = G.save && G.save.opt; var m = o && o.cine; return m === 'short' || m === 'off' ? m : 'full'; }
DS.cineMode = mode;
var SPR = /^<i class="spr" data-spr="[\w#=.,-]+" data-pal="[^"<>&]*" data-px="[\d.]+"( data-flip="1")?><\/i>$/;
function okSpr(x) { return typeof x === 'string' && SPR.test(x) ? x : ''; }

var SVG_OK = { svg: 1, g: 1, path: 1, rect: 1, circle: 1, ellipse: 1, polygon: 1, polyline: 1, line: 1, defs: 1, lineargradient: 1, radialgradient: 1, stop: 1, clippath: 1, mask: 1, title: 1, pattern: 1 };
var SVG_CLS = / class="(?:crest|lord|lgc[1-4]?|lgfr|lgf[1-4]|lgglint)(?: (?:crest|lord|lgc[1-4]?|lgfr|lgf[1-4]|lgglint))*"/g;      // 문장 그림이 스스로 쓰는 이름만 (crest.js · legacy.js)
function okSvg(x) {
  if (typeof x !== 'string' || !/^<svg[\s>]/.test(x) || x.length >= 6000) return '';
  if (/\bon\w*\s*=|javascript:|data:|&|<!|<\?|\bhref\b|\bstyle\s*=|@import|expression\(/i.test(x)) return '';
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffd]/.test(x)) return '';      // 보이지 않는 글자가 섞인 것 (이름표를 속인다)
  if (/\bclass\s*=/i.test(x.replace(SVG_CLS, ''))) return '';      // 4.3.0: 글자 참조(&…;)는 이름 붙은 것도 모두 받지 않는다. class 는 문장 그림이 쓰는 이름만 (게임 화면의 모양을 빌려 쓰지 못하게)
  if (/url\(\s*(?!['"]?#)/i.test(x)) return '';      // url(#…) 만
  var re = /<\s*\/?\s*([a-zA-Z][\w:.-]*)/g, m;
  while ((m = re.exec(x))) if (!SVG_OK[m[1].toLowerCase()]) return '';
  return x;
}
DS.cineOkSvg = okSvg;
function str(x, n) { return typeof x === 'string' ? x.slice(0, n || 80) : ''; }
function gnum(g) { g = Math.round(+g); return g >= 0 && g <= 5 ? g : -1; }      // 2.6.0: 등급 테의 등급 (숫자만 받는다)
function clean(ev, raw) {      // 저장에 남는 꼴 (얼굴은 sprTag 글만). raw: 흐름 안의 것(저장하지 않는다) — 얼굴 HTML 을 그대로 (가계도 얼굴 등)
  if (!ev || !KINDS[ev.k]) return null;
  var sp = raw ? function (x) { return typeof x === 'string' ? x : ''; } : okSpr;
  var col = function (c) { return /^#[0-9a-f]{3,8}$/i.test(c || '') ? c : ''; };
  return { k: ev.k, title: str(ev.title, 40), sub: str(ev.sub, 80), say: str(ev.say, 90), note: str(ev.note, 60), gift: str(ev.gift, 40), hl: str(ev.hl, 40), gb: str(ev.gb, 40), chat: str(ev.chat, 60), by: str(ev.by, 24), por: (Array.isArray(ev.por) ? ev.por : []).map(sp).filter(Boolean).slice(0, 3), old: sp(ev.old), fc: col(ev.fc), crest: okSvg(ev.crest), id: ev.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
    crests: (Array.isArray(ev.crests) ? ev.crests : []).map(okSvg).slice(0, 4), fcs: (Array.isArray(ev.fcs) ? ev.fcs : []).map(col).slice(0, 4), neo: sp(ev.neo), skill: str(ev.skill, 24), ult: str(ev.ult, 24), names: (Array.isArray(ev.names) ? ev.names : []).map(function (n) { return str(n, 16); }).filter(Boolean).slice(0, 3), n: Math.max(0, Math.min(99, Math.round(+ev.n || 0))),
    pg: (Array.isArray(ev.pg) ? ev.pg : []).map(gnum).slice(0, 3), og: gnum(ev.og), pl: ev.pl === 0 || ev.pl === 1 || ev.pl === 2 ? ev.pl : -1, ol: ev.ol ? 1 : 0, pw: (Array.isArray(ev.pw) ? ev.pw : []).map(function (w) { return typeof w === 'string' && /^[cmp]\d{1,9}$/.test(w) ? w : ''; }).slice(0, 3) };      // 2.6.0 등급 테: pg = 얼굴(por)마다의 등급 (0~5 · −1 = 모름 → 예전 테) · og = 떠난 이(old) · pl = 얼굴 가운데 맹주의 자리 · ol = 떠난 이가 맹주 · pw = 얼굴마다의 사람 열쇠 ('m12' · 'c1' · 'p3' — 같은 사람의 테를 화면마다 견주는 시험용)      // 2.3.2 n: 깬 시나리오 가운데 가장 뒤 번호 (lapse)      // 2.2.9: 문장 여럿 · 그 빛깔 · 새 모습 · 새 기술 · 세 이름
}
function store() { var s = G.save; if (!s) return; var q = Q.filter(function (e) { return !e.now; }).slice(0, DS.CINE.max).map(function (e) { var c = clean(e); return c; }); if (q.length) s.cineQ = q; else delete s.cineQ; }
function restore() {      // 저장을 불러온 뒤: 남아 있던 연출을 줄에 (같은 것은 한 번)
  var s = G.save; if (!s || s === seenSave) return; seenSave = s;
  Q = Q.filter(function (e) { return e.now; });
  (Array.isArray(s.cineQ) ? s.cineQ : []).slice(0, DS.CINE.max).forEach(function (e) { var c = clean(e); if (c) Q.push(c); });
  if (!Q.length) delete s.cineQ;
}
function battle() { return !!(G.sim && (G.sim.combat || (G.scn && !G.sim.result))); }
function quiet() { return !battle() && !document.querySelector('#app .ov:not(.ghost)') && !G.ending && !(DS.egPassOn && G.save && DS.egPassOn(G.save)); }
DS.cine = function (ev, cb) {
  restore();
  var c = clean(ev, !!cb); if (!c) { if (cb) cb(); return; }
  if (mode() === 'off') { if (cb) cb(); return; }
  if (cb) { c.now = true; c.cb = cb; }
  Q.push(c); if (!c.now) store();
  pump();
};
DS.cineQ = function () { restore(); return Q.map(function (e) { return e.k; }); };      // 시험용
DS.cineBusy = function () { return !!cur; };
DS.cineSkip = function () { if (cur) cur.end(); };      // 시험용 · 누른 것과 같다 (막는 시간 없이)
DS.cineInfo = function () { return cur ? { k: cur.ev.k, hold: cur.hold, dur: cur.dur, age: performance.now() - cur.born } : null; };      // 2.2.5 시험용: 지금 연출이 누를 때까지 기다리는가 · 저절로 닫히는 시간
function pump() {
  restore();
  if (cur || !Q.length) return;
  if (mode() === 'off') { var q = Q; Q = []; store(); q.forEach(function (e) { if (e.cb) e.cb(); }); return; }
  var i = -1, j;
  for (j = 0; j < Q.length; j++) if (Q[j].now) { i = j; break; }      // 흐름 안의 것이 먼저 (창 사이에서 기다리는 손이 있다)
  if (i < 0 && quiet()) i = 0;
  if (i < 0) return;
  var ev = Q.splice(i, 1)[0]; if (!ev.now) store();
  play(ev);
}
function wakeQ() {      // 2.2.9: 세대가 바뀌어 깨어난 가문 (save.fzWake — endgame.js DS.egStart · save.js 가 채운다) → 한가할 때 한 번
  var s = G.save, w = s && s.fzWake; if (!w || !w.length || !quiet()) return;
  delete s.fzWake;
  if (mode() === 'off') return;
  var ks = w.filter(function (k) { return DS.CLASSES[k]; }).slice(0, 4), nm = ks.map(function (k) { return String(DS.flagName ? DS.flagName(k) : k).replace(/ 가문$/, ''); });
  if (!ks.length) return;
  DS.cine({ k: 'wake', crests: ks.map(function (k) { return DS.houseCrest ? DS.houseCrest(k, 40) : ''; }), fcs: ks.map(function (k) { return DS.FLAG[k] || ''; }), title: '잠든 가문이 깨어난다', sub: nm.join(', ') + ' 가문이 기지개를 켠다', note: ks.some(function (k) { var z = s.fzShut && s.fzShut[k]; return z && z.early; }) ? '선 가문이 셋 밑으로 줄어 일찍 깨어났다. 영웅관에서 다시 열 수 있다' : '영웅관에서 다시 열 수 있다' });
  if (U.persist) try { U.persist(); } catch (x) {}
}
setInterval(function () { tick++; if (!cur) wakeQ(); if (!cur && (Q.length || (G.save && G.save.cineQ && G.save !== seenSave))) pump(); }, 700);
function face(spr, cls, g, lord, dead, who) { return '<span class="cfa' + (cls ? ' ' + cls : '') + (g >= 0 && DS.gfrCls ? ' ' + DS.gfrCls(g, { lord: lord, dead: dead }) : '') + '"' + (who ? ' data-gp="' + who + '"' : '') + '>' + spr + '</span>'; }      // 2.6.0: g 가 있으면 등급 테 (떠난 이는 테 색 그대로, 초상만 잿빛)


var BIG = { wed: 1, death: 1, succ: 1, open: 1, reopen: 1, rank: 1, pit: 1, adult: 1, elder: 1 };      // 얼굴 줄이 단순한 종류만 크게 (합일 · 넘기기처럼 자리를 짜 둔 것은 그대로)
function motes() { var h = '', X = [7, 18, 30, 43, 56, 67, 79, 91, 24, 72], Y = [62, 34, 71, 26, 66, 38, 58, 30, 47, 49]; for (var i = 0; i < 10; i++) h += '<i style="--x:' + X[i] + '%;--y:' + Y[i] + '%;--d:' + (7 + (i % 4) * 1.6) + 's;--dl:' + (i * 0.55).toFixed(2) + 's"></i>'; return h; }
function dress(el, k) {
  var cst = el.querySelector('.cst'), bk = el.querySelector('.cbk'); if (!cst || !bk) return;
  var er = el.getBoundingClientRect(), r = cst.getBoundingClientRect();
  if (er.height > 0 && r.height > 0) el.style.setProperty('--sy', Math.round(r.top - er.top + r.height / 2) + 'px');      // 빛살과 배경은 얼굴 줄의 한가운데에
  var cv = DS.sceneBack ? DS.sceneBack(k, Math.max(240, Math.round(Math.min(er.width || 390, 520))), er.height && er.height < 560 ? 180 : 236) : null;
  if (cv) bk.appendChild(cv); else el.classList.add('nobk');
}
function play(ev) {
  var calm = U.calm && U.calm(), md = mode(), C = DS.CINE, k = ev.k, chars = ((ev.title || '') + (ev.sub || '') + (ev.say || '') + (ev.note || '') + (ev.gift || '') + (ev.hl || '') + (ev.gb || '') + (ev.chat || '')).length, guard = (C.guardK && C.guardK[k]) || C.guard;
  var hold = md !== 'short' && !!(C.wait[k] || (ev.say && k !== 'boss'));      // 2.2.5: 읽을 것이 있으면 누를 때까지 (2.3.0 강적 등장은 싸움 한가운데라 저절로 닫힌다)
  var dur = md === 'short' ? Math.min(C.shortMax, C.short + chars * C.perCh * 0.4) : Math.min(C.fullMax, C.full + chars * C.perCh);
  if (k === 'boss') dur = md === 'short' || calm ? 2400 : 3800;
  if (k === 'handover') dur = calm ? Math.max(dur, 4200) : 9000;
  var TS = k === 'trans' && !calm ? (md === 'short' ? 0.6 : 1) : 0, SEQ = TS * 7300;      // 2.29.0 초월 진화: 장면이 다 흐르는 데 걸리는 때 (짧게 = 0.6배)
  if (TS && !hold) dur = Math.max(dur, SEQ + 1600);      // 2.6.0: 「짧게」여도 기운이 다 건너가고 글이 뜰 때까지는 둔다
  var por = ev.por || [], fx = '', pg = ev.pg || [], PG = function (i) { return pg[i] == null ? -1 : pg[i]; }, PL = function (i) { return ev.pl === i; }, PW = function (i) { return (ev.pw || [])[i] || ''; }, gone = k === 'death' || k === 'fallx';
  for (var n = 0; n < (k === 'death' || k === 'fallx' || k === 'lapse' ? 7 : k === 'fuse' || k === 'ascend' || k === 'trans' ? 12 : 10); n++) fx += '<i style="--i:' + n + '"></i>';
  var stage = '', back = '';
  if (k === 'wed') stage = face(por[0] || '', 'cl', PG(0), PL(0), false, PW(0)) + '<span class="cring" aria-hidden="true"><i></i><i></i></span>' + face(por[1] || '', 'cr', PG(1), PL(1), false, PW(1));
  else if (k === 'birth') stage = (por[1] ? face(por[1], 'cp cl', PG(1), PL(1)) : '') + face(por[0] || '<i class="cbaby"></i>', 'cb', por[0] ? PG(0) : -1) + (por[2] ? face(por[2], 'cp cr', PG(2), PL(2)) : '');
  else if (k === 'succ') stage = face(ev.old || '<i class="cghost"></i>', 'cold', ev.old ? ev.og : -1, !!ev.ol, true) + face(por[0] || '', 'cnew', PG(0), PL(0), false, PW(0));
  else if (k === 'open') stage = '<span class="cflag" aria-hidden="true"><i class="cfl">' + (ev.crest || '') + '</i></span>' + face(por[0] || '', 'cnew', PG(0), PL(0));
  else if (k === 'ticket') stage = '<span class="ctk" aria-hidden="true">' + (U.svg ? U.svg('ticket', 46) : '') + '</span>';
  else if (k === 'rank' || k === 'pit') stage = (por[0] ? face(por[0], '', PG(0), PL(0)) : '') + '<span class="cbadge" aria-hidden="true">' + (ev.crest || (U.svg ? U.svg('star', 34) : '')) + '</span>';
  else if (k === 'fuse') {      // 2.2.9 합일: 세 얼굴이 가운데 빛으로 모인다 → 두 깃발은 내려가 흐려지고 대표 깃발이 오른다 → 8단 모습
    var cr = ev.crests || [], fcs = ev.fcs || [];
    stage = '<span class="cfz" aria-hidden="true"><i class="cfzl"></i>' + [0, 1, 2].map(function (i) { return '<span class="cfzb b' + i + '" style="--bc:' + (fcs[i] || ev.fc || '#f6cf57') + '"><i class="cfl">' + (cr[i] || '') + '</i></span>'; }).join('') + '</span>' +
      [0, 1, 2].map(function (i) { return face(por[i] || '', 'cfzf f' + i, PG(i), PL(i)); }).join('') + face(ev.neo || por[0] || '', 'cneo');
  }
  else if (k === 'trans') {      // 2.29.0 초월 진화: 세 사람이 선다 → 빛의 그림자가 되어 돈다 → 빛의 알로 뭉친다 → 금이 가고 번쩍 → 새 모습이 흰 그림자로 솟아 빛깔을 얻는다 → 이름이 찍힌다
    var tc = ev.fcs || [], tn = ev.names || [];
    back = '<i class="cevsl" aria-hidden="true"><i></i></i><i class="cevw" aria-hidden="true"></i>';
    stage = '<span class="cev" aria-hidden="true" style="--c0:' + (tc[0] || '#ffffff') + ';--c1:' + (tc[1] || '#ffffff') + ';--c2:' + (tc[2] || '#ffffff') + '"><i class="cevray"></i><i class="cevhalo"></i><i class="cevgnd"></i>' +
      [0, 1, 2].map(function (i) { return '<i class="cevring r' + i + '" style="--bc:' + (tc[i] || '#ffffff') + '"></i>'; }).join('') + '<i class="cevorb"></i><i class="cevcrk"></i><i class="cevsh s0"></i><i class="cevsh s1"></i></span>' +
      '<span class="cevcap" aria-hidden="true"><b class="a">셋이 모인다</b><b class="b">하나로</b></span>' +
      [0, 1, 2].map(function (i) { return '<span class="cevf f' + i + '" style="--bc:' + (tc[i] || '#ffffff') + '">' + (por[i] || '') + (tn[i] ? '<b class="cevnm">' + esc(tn[i]) + '</b>' : '') + '</span>'; }).join('') +
      '<span class="cevn">' + (ev.neo || por[0] || '') + '</span>' +
      (ev.skill || ev.ult ? '<span class="ctzk" aria-hidden="true">' + (ev.skill ? '<span class="cskl"><i>11단 기술</i><b>' + esc(ev.skill) + '</b></span>' : '') + (ev.ult ? '<span class="cskl u"><i>필살기</i><b>' + esc(ev.ult) + '</b></span>' : '') + '</span>' : '');
  }
  else if (k === 'ascend') stage = face(ev.old || '', 'cold', ev.og, !!ev.ol) + face(por[0] || '', 'cneo') + (ev.skill ? '<span class="cskl" aria-hidden="true"><i>새 기술</i><b>' + esc(ev.skill) + '</b></span>' : '');      // 9 · 10단: 새 모습과 새 고유 기술
  else if (k === 'fallx') stage = '<span class="cxr" aria-hidden="true"><i></i><i></i><i></i></span>' + face(por[0] || '', 'cxf', PG(0), PL(0), true, PW(0)) + (ev.names && ev.names.length ? '<span class="cx3">' + ev.names.map(function (n) { return '<i>' + esc(n) + '</i>'; }).join('') + '</span>' : '');      // 8단 위의 죽음: 금 테가 갈라지고 세 이름이 흩어진다
  else if (k === 'wake') stage = '<span class="cwk" aria-hidden="true">' + (ev.crests || []).map(function (c, i) { return '<span class="cfzb w' + i + '" style="--bc:' + ((ev.fcs || [])[i] || '#f6cf57') + '"><i class="cfl">' + c + '</i></span>'; }).join('') + '</span>';      // 세대가 바뀌어 잠든 가문이 깨어난다
  else if (k === 'boss') stage = '<span class="cbsr" aria-hidden="true"><i></i><i></i><i></i></span>' + face(por[0] || '', 'cbsf');      // 2.3.0 강적: 붉은 땅울림 고리 위로 큰 몸이 솟는다
  else if (k === 'lapse') stage = U.lpStrip ? U.lpStrip(ev.n || 0, true) : '';      // 2.3.2: 깬 시나리오가 끝에서부터 하나씩 꺼지고, 1번 칸만 다시 빛난다
  else if (k === 'handover') {      // 2.6.0 맹주 넘기기: 둘이 마주 선다 → 옛 맹주의 기운(가문 빛깔)이 줄지어 건너간다 → 옛 맹주는 흐려지고 굽고 쓰러진다 → 「맹주」 표가 건너가고 후계의 테가 켜진다 (por[1] 이 있으면 후계의 옛 모습에서 새 모습으로)
    var hm = '', hk = '', hi; for (hi = 0; hi < 26; hi++) hm += '<i class="chvm" style="--i:' + hi + ';--dy:' + [-30, 14, -8, 26, -20, 4, 32, -14, 20, -34, 8, -4, 28, -24, 12, -10, 34, -18, 2, 22, -28, 16, -6, 30, -16, 10][hi] + 'px"></i>';
    for (hi = 0; hi < 10; hi++) hk += '<i class="chvk" style="--i:' + hi + '"></i>';
    var hn = ev.names || [];
    stage = '<span class="chv" aria-hidden="true"><i class="chva"></i><i class="chvg"></i><i class="chvs"></i>' + hm + hk + '<i class="chvt">맹주</i></span>' +
      face(ev.old || '<i class="cghost"></i>', 'chvo') + '<span class="cfa chvn">' + (por[1] ? '<span class="chvp was">' + por[1] + '</span>' : '') + '<span class="chvp now">' + (por[0] || '') + '</span></span>' +
      (hn[0] ? '<span class="chvl o">' + esc(hn[0]) + '</span>' : '') + (hn[1] ? '<span class="chvl n">' + esc(hn[1]) + '</span>' : '');
  }
  else if (k === 'elder') stage = face(por[0] || '', 'celd', PG(0), PL(0)) + '<span class="cag' + (ev.n <= 3 ? ' hot' : '') + '" aria-hidden="true"><i class="cagg"><i class="cagt"></i><i class="cagb"></i><i class="cags"></i></i><b class="num">' + (ev.n || 1) + '</b><small>년</small></span>';      // 2.10.1: 흐려지는 얼굴 곁에 모래가 떨어지는 모래시계와 남은 해
  else if (k === 'reopen') stage = '<span class="cflag rx" aria-hidden="true"><i class="cfl">' + (ev.crest || '') + '</i></span>' + face(por[0] || '', 'cnew', PG(0), PL(0));
  else stage = por.map(function (p, i) { return face(p, 'c' + i, PG(i), PL(i), gone, PW(i)); }).join('');
  var el = U.h('<div class="cine ck-' + k + (calm ? ' calm' : '') + (md === 'short' ? ' short' : '') + (hold ? ' hold' : ' auto') + (BIG[k] && DS.ART !== 'pixel' ? ' cbig' : '') + '" role="dialog" aria-live="assertive" aria-label="' + esc(ev.title || KINDS[k]) + '" style="--dur:' + Math.round(dur) + 'ms;--guard:' + guard + 'ms' + (ev.fc ? ';--fc:' + ev.fc : '') + '">' +
    '<div class="cbd"></div>' + back + '<div class="cbk" aria-hidden="true"></div><i class="cfan" aria-hidden="true"></i><div class="cmt" aria-hidden="true">' + motes() + '</div><div class="cfx" aria-hidden="true">' + fx + '</div><div class="cin"><p class="cey">' + esc(KINDS[k]) + '</p><div class="cst n' + Math.max(1, por.length) + '">' + stage + '</div>' +
    '<p class="crib"><b>' + esc(ev.title || KINDS[k]) + '</b></p>' + (ev.sub ? '<p class="csub">' + esc(ev.sub) + '</p>' : '') + (ev.say ? '<q class="csay">' + esc(ev.say) + '</q>' : '') + (ev.chat ? '<p class="cchat">' + (ev.by ? '<b>' + esc(ev.by) + '</b>' : '') + '<span>' + esc(ev.chat) + '</span></p>' : '') + (ev.note ? '<small class="cnote">' + esc(ev.note) + '</small>' : '') + (ev.gift ? '<p class="cgift"><span class="cgi" aria-hidden="true"></span>' + esc(ev.gift) + '</p>' : '') + (ev.hl ? '<p class="chl">' + esc(ev.hl) + '</p>' : '') + (ev.gb ? '<p class="cgb">' + esc(ev.gb) + '</p>' : '') +
    '<small class="ctap">누르면 닫힌다</small></div>' + (hold ? '' : '<i class="cbar" aria-hidden="true"></i>') + '</div>');
  var app = document.getElementById('app') || document.body; app.appendChild(el);
  try { U.hydrate(el); } catch (x) {}
  try { dress(el, k); } catch (x) {}
  G.hold = (G.hold || 0) + 1;
  try { var Au = DS.Audio, sn = SND[k] || 'star'; Au.sfx(Au.has && !Au.has(sn) ? 'star' : sn); } catch (x) {}
  var done = false, t = hold ? 0 : setTimeout(end, dur + 250), born = performance.now(), sts = [];
  if (k === 'handover' && !calm) [[900, 'qi'], [3900, 'mourn'], [4600, 'promo']].forEach(function (x) { sts.push(setTimeout(function () { try { DS.Audio.sfx(x[1]); } catch (e) {} }, x[0])); });      // 기운이 건너가고 · 쓰러지고 · 테가 켜진다
  if (TS) [[1200, 'swell'], [3400, 'qi'], [4400, 'bossIn'], [4900, 'fuse'], [6000, 'promo']].forEach(function (x) { sts.push(setTimeout(function () { try { DS.Audio.sfx(x[1]); } catch (e) {} }, x[0] * TS)); });      // 돈다 · 뭉친다 · 번쩍 · 새 모습 · 이름
  var finAt = 0;
  function fin() { finAt = performance.now(); el.classList.add('fin'); sts.forEach(clearTimeout); try { DS.Audio.sfx('promo'); } catch (e) {} }      // 누르면 끝 장면으로 건너뛴다 (한 번 더 누르면 닫힌다)
  function end() {
    if (done) return; done = true; clearTimeout(t); sts.forEach(clearTimeout); cur = null;
    G.hold = Math.max(0, (G.hold || 1) - 1);
    el.classList.add('out'); setTimeout(function () { el.remove(); }, calm ? 0 : 180);
    if (ev.cb) { try { ev.cb(); } catch (x) { if (DS.DEBUG) throw x; } }
    setTimeout(pump, 60);
  }
  el.addEventListener('click', function (e) {
    e.stopPropagation(); var now = performance.now(); if (now - born <= guard) return;
    if (TS && !finAt && now - born < SEQ) { fin(); return; }
    if (finAt && now - finAt < 450) return;
    end();
  });      // 2.2.5: 뜬 뒤 잠깐은 누름을 받지 않는다
  cur = { ev: ev, el: el, end: end, hold: hold, dur: hold ? 0 : dur, born: born };
}
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var cells = [20, 3, 5, 3, 10, 5, 3, 10, 3, 5, 20];
var wheel = [0, 1, 2, 3, 4, 5, 10, 7, 8, 9], step = 360 / wheel.length;
var counts = {};
wheel.forEach(function (id) { var n = cells[id]; counts[n] = (counts[n] || 0) + 1; });
var odds = Object.keys(counts).map(function (n) {
  return n + '만 ' + counts[n] * 100 / wheel.length + '%';
}).join(' · ');
function amount(g, i) {
  return Number.isSafeInteger(g) && g >= 2 && Number.isInteger(i) && i >= 0 && i < cells.length &&
    Number.isSafeInteger(g * 200000) ? g * cells[i] * 10000 : 0;
}
function last(s) {
  var e = s && s.eg, r = e && e.roll && e.roll[e.roll.length - 1];
  return r && r.g === e.gen && amount(r.g, r.slot) ? r : null;
}
function reward(s, r) {
  var e = s.eg;
  if (e.roll.some(function (x) { return x.g === r.g; })) return;
  var i = wheel[Math.floor(DS.hash2(e.seed, r.g, 3817) * wheel.length)], n = amount(r.g, i);
  if (!n || !Number.isSafeInteger(s.gold + n)) return;
  r.slot = i;
  s.gold += n;
  if (cells[i] === 20) r.jackAt = Date.now();
}
function tidy(r) {
  if (!amount(r.g, r.slot)) delete r.slot;
  if (cells[r.slot] !== 20 || !Number.isSafeInteger(r.jackAt) || r.jackAt < 1600000000000 || r.jackAt > Date.now() + 60000) delete r.jackAt;
}
function fmt(n) { return n.toLocaleString('ko-KR'); }
function caption(r) { return (cells[r.slot] === 20 ? '잭팟' : '새 출발') + ' +' + fmt(amount(r.g, r.slot)) + '골드'; }
DS.genWheel = { reward: reward, last: last, tidy: tidy, caption: caption, amount: amount, odds: odds };
if (typeof document === 'undefined') return;


var tau = 2 * Math.PI;
function paint(canvas, rim) {
  var c = canvas.getContext('2d');
  canvas.width = canvas.height = 720;
  c.scale(2, 2); c.translate(180, 180);
  function grad(y, h, a) {
    var p = c.createLinearGradient(0, y, 0, y + h);
    a.forEach(function (v, i) { p.addColorStop(i / (a.length - 1), v); }); return p;
  }
  function disk(x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, tau); c.fillStyle = col; c.fill(); }
  function path(a, col, edge) {
    c.beginPath();
    for (var i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.closePath(); c.fillStyle = col; c.fill();
    if (edge) { c.strokeStyle = edge; c.lineWidth = 1.2; c.stroke(); }
  }
  function ring(r, w, col) { c.beginPath(); c.arc(0, 0, r, 0, tau); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  var metal = grad(-167,334,['#fff7ba','#c47729','#ffdc82','#945122','#ffe397']);
  var brass = grad(-44,88,['#fffed5','#ffc660','#8f3f12','#ffe7a1']);
  var i;
  if (rim) {
    ring(157, 20, '#472d20'); ring(156, 18, metal); ring(156, 11, '#563522');
    ring(156, 8, '#192234'); ring(146, 2, '#ffe6a4'); ring(166, 1.5, '#ffdf8b');
    for (i = 0; i < 60; i++) {
      c.rotate(tau / 60);
      if (i % 6 === 5) path([-6,-156,0,-161,6,-156,0,-151], '#ffa326','#fff5ab');
      else disk(0,-156,1.8,'#ffe2a3');
    }

    for (i = 0; i < 8; i++) {
      path([-11,-38,0,-63,11,-38,0,-31], brass, '#743613');
      path([-4,-41,0,-54,4,-41,0,-39], '#714023');
      c.rotate(tau / 8);
    }
    disk(0,0,46,'#422921'); ring(41,7,brass); disk(0,0,37,'#0c2334');
    ring(32,1.5,'#ffc665');
    for (i = 0; i < 4; i++) {
      path([0,-28,11,-14,0,-18,-11,-14], '#ffc265','#fff2b5');
      c.rotate(tau / 4);
    }
    path([-13,-13,13,-13,13,13,-13,13], brass,'#fff0a3');
    c.fillStyle = '#143144'; c.fillRect(-8,-8,16,16);
    path([-21,-167,0,-177,21,-167,0,-126], grad(-177,51,['#ffffdd','#ffc44a','#b3420d']),'#ffecb0');
    path([-11,-162,0,-170,11,-162,0,-140], '#a31528','#7e300c');
    disk(0,-160,5,'#ff6041'); disk(-1,-162,2,'#ffefaa');
    return;
  }
  var palette = {
    3: ['#325179','#132644','#587aa0'], 5: ['#177468','#10363a','#47b99e'],
    10: ['#784d9c','#321e53','#df9fea'], 20: ['#e24d24','#7b1021','#ffcb61']
  };
  wheel.forEach(function (id) {
    var n = cells[id], p = palette[n], half = tau / wheel.length / 2;
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,149,-Math.PI/2-half,-Math.PI/2+half);
    c.closePath(); c.fillStyle = grad(-146,111,[p[0],p[1],p[0]]); c.fill();
    c.strokeStyle = '#edb960'; c.lineWidth = 1.7; c.stroke();
    path([0,-138,7,-131,0,-124,-7,-131],p[2],'#ffe2a0');
    path([0,-85,7,-76,0,-64,-7,-76],p[2]);
    c.font = '900 23px sans-serif'; c.textAlign = 'center';
    c.fillStyle = '#120f21'; c.fillText(n+'만',0,-95);
    c.fillStyle = n === 20 ? '#fff9ad' : '#fff4db'; c.fillText(n+'만',0,-97);
    c.rotate(tau/wheel.length);
  });
}

DS.genWheel.show = function (o, r, calm) {
  var win = cells[r.slot] === 20, go = o.querySelector('.pz-go'), old = o.querySelector('.peace');
  var el = document.createElement('div');
  el.className = 'result luck-card' + (win ? ' jackpot' : '');
  el.innerHTML = '<p class="luck-eye">제' + r.g + '대</p><h2>새 출발의 룰렛</h2>' +
    '<div class="luck-face" aria-hidden="true"><span class="luck-disc"><canvas></canvas><canvas></canvas></span></div>' +
    '<div class="luck-pay" role="status"><p>세대 수 × 당첨 금액</p><b>행운을 빌어요</b></div>' +
    '<p class="luck-tip">' + odds + '</p>';
  var layer = el.querySelectorAll('canvas'), face = el.querySelector('.luck-face'), pay = el.querySelector('.luck-pay');
  paint(layer[0], false); paint(layer[1], true);
  old.parentNode.insertBefore(el, old); el.appendChild(go);
  old.hidden = true;

  if (calm) { old.hidden = false; el.appendChild(old); }
  var position = wheel.indexOf(r.slot);
  if (position < 0) position = wheel.findIndex(function (id) { return cells[id] === cells[r.slot]; });
  var finish = 360 * 5 - position * step, since = performance.now(), frame = 0, then = -1, landed = false;
  function stop() {
    if (landed) return;
    landed = true; cancelAnimationFrame(frame);
    layer[0].style.transform = 'rotate(' + finish + 'deg)';
    pay.firstElementChild.textContent = (win ? '잭팟!  ' : '') + r.g + ' × ' + cells[r.slot] + '만 골드';
    pay.lastElementChild.textContent = '+' + fmt(amount(r.g, r.slot)) + ' 골드';
    el.classList.add('won');
    DS.ui.A(win ? 'level' : 'coin');
  }
  function spin() {
    if (!o.isConnected || landed) return;
    var t = (performance.now() - since) / 3650;
    if (t >= 1) { stop(); return; }
    var angle = finish * (1 - Math.pow(1 - t, 3)), key = Math.round(angle / step);
    if (key !== then && (t > .52 || key % 4 === 0)) { DS.ui.A('tap'); then = key; }
    layer[0].style.transform = 'rotate(' + angle + 'deg)';
    frame = requestAnimationFrame(spin);
  }
  face.addEventListener('click', stop);
  if (calm) stop(); else spin();
  return function () {
    cancelAnimationFrame(frame);
    if (!landed) DS.ui.toast(caption(r));
  };
};
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.EG = { years: 20, L0: 70, step: 0.35, cap: 2.0, last: DS.SCENARIOS.length, P: [0, 85, 70, 55, 40, 25], fresh: 30, freshCap: 90, salt: 9173, gold: 0.5, scnGold: 0.6 };      // r12 경제: gold — 장이 진행 중일 때 처치 골드 배율(들판·장 시나리오) · scnGold — 장 시나리오 보상 골드 배율(다시 깸 35% 위에)      // years: 스무 해 · P: 돌아올 등급별 가망(일반 85 … 전설 25) · fresh: 지난 새벽 뒤 떠난 이의 덧셈(최대 freshCap)


DS.EG_TXT = {
    act: {
      1: ['저쪽 강도 하늘로 흐른다. 이 이야기는 자장가로 들었다. 끝은 못 듣고 잠들었다.', '저쪽 방앗간도 거꾸로 떠 있다. 저쪽 만석이 소리친다. 「오지 마유!」', '고리에서 목소리가 들렸다. 「왼쪽이다.」 길이 없었다. 「아, 내 쪽에서 왼쪽.」'],
      2: ['지난 대의 발자국이 모래에 남아 있다. 우리 발보다 조금 크다.', '모래 위에 발자국이 두 줄이다. 지난 대는 여기서 혼자가 아니었다.', '처음 보는 모래톱인데, 어디서 꺼지는지 발이 안다.'],
      3: ['지난 대는 여기서 혼자 떨어졌다. 이번에는 다 같이 뛰어내린다.', '얼어붙은 김 사이로 저쪽 사람들이 웃으며 잔다. 이번에는 우리가 늦지 않는다.', '얼어붙은 온천에 낯익은 등이 엎드려 있다. 이번에는 저쪽 황대웅이다.']
    },
    fell: '{a}{이가} 쓰러진 곳이다.'
  };

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function path(o, k) { var a = String(k).split('.'); for (var i = 0; i < a.length; i++) { if (!o || typeof o !== 'object' || !own(o, a[i])) return undefined; o = o[a[i]]; } return o; }
function txt(k) { var L = DS.LORE && DS.LORE.gen, v = L ? path(L, k) : undefined; return v !== undefined ? v : path(DS.EG_TXT, k); }
function bat(w) { w = String(w).replace(/[」』"'\)\]\s.]+$/, ''); var c = String(w).charCodeAt(String(w).length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(String(w)) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } if (pair === '이냐') return bat(w) > 0 ? '이냐' : '냐'; return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) {
  t = t && typeof t === 'object' && !(t instanceof Array) ? t.t : t;
  return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로|이냐)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : (k === 'hero' ? all : k === 'yw' ? curYW() : ''); return w + (pair ? jo(w, pair) : ''); });
}

function lineList(a, v, seed) {
  if (a && typeof a === 'object' && !(a instanceof Array) && a.pick instanceof Array) a = a.pick[Math.abs(Math.floor(seed || 0)) % a.pick.length];
  a = a instanceof Array ? a : a != null ? [a] : [];
  return a.map(function (l) { return l && typeof l === 'object' ? { w: fill(l.w, v), t: (l.t instanceof Array ? l.t : [l.t]).map(function (x) { return fill(x, v); }) } : fill(l, v); });
}
function lines(k, v, seed) { return lineList(txt(k), v, seed); }
DS.egT = function (k, v, seed) { return lines(k, v, seed); };
DS.egT1 = function (k, v, seed) { var l = lines(k, v, seed)[0]; return l == null ? '' : typeof l === 'object' ? l.t.join(' ') : l; };
DS.egFlat = function (L) { var out = []; (L || []).forEach(function (l) { if (l && typeof l === 'object') l.t.forEach(function (x, i) { out.push((i ? '' : l.w + '  ') + x); }); else out.push(l); }); return out; };
var NUMN = ['영', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'], NUMA = ['영', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
var AGEW = { 5: '다섯', 8: '여덟', 12: '열두', 15: '열다섯' };
function numN(n) { return n >= 0 && n <= 10 ? NUMN[n] : String(n); }
function numA(n) { return n >= 0 && n <= 10 ? NUMA[n] : String(n); }
DS.egNumN = numN;
function h2(a, b, c) { return DS.hash2(a | 0, b | 0, c | 0); }
function hstr(t) { t = String(t); var h = 0x811c9dc5 | 0; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul ? Math.imul(h, 16777619) : (h * 16777619) | 0; } return h | 0; }


DS.egSeed = function (s) {      // 31비트 정수. 저장 안의 바뀌지 않는 것에서 결정적으로 (같은 저장이면 언제 채워도 같은 값)
  var P = s && s.lin && s.lin.P, k0 = null, by = '';
  if (P) for (var k in P) if (k0 == null || +k < k0) k0 = +k;
  if (k0 != null && P[k0] && P[k0].by != null) by = Math.round(+P[k0].by);
  var h = hstr([(s.lin && s.lin.sur) || '', s.hero || 0, by, s.name || ''].join('|'));
  return (Math.floor(h2(h, 7177, 31) * 2147483646) + 1) | 0;
};
var FACES = { years: 1, keep: 1, hand: 1, call: 1 };
DS.egFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  var e = s.eg; if (!e || typeof e !== 'object' || Array.isArray(e)) e = s.eg = {};
  e.gen = Math.max(1, Math.round(+e.gen || 1));
  e.on = e.on && e.gen > 1 ? 1 : 0;
  if (!e.c || typeof e.c !== 'object' || Array.isArray(e.c)) e.c = {};
  for (var k in e.c) if (!(+k >= 1 && +k <= DS.SCENARIOS.length) || !e.c[k]) delete e.c[k]; else e.c[k] = 1;
  if ((e.table !== 'bag' && e.table !== 'knot') || e.gen < 2 || !Object.keys(e.c).length) delete e.table;
  if (DS.journeyClean) DS.journeyClean(e, e.c);
  e.t0 = Math.max(0, +e.t0 || 0);
  e.hist = (Array.isArray(e.hist) ? e.hist : []).filter(function (h) { return h && typeof h === 'object' && +h.g >= 1; }).map(function (h) { var o = { g: Math.round(+h.g), t: Math.max(0, Math.round(+h.t || 0)) }; if (o.g >= 2 && Number.isInteger(h.n) && h.n > 0 && h.n < DS.EG.last) o.n = h.n; if (h.w != null && DS.standFixRec) { var r = DS.standFixRec(h); o.w = r.w; o.r = r.r; o.b = r.b; o.p = r.p; o.last = r.last; if (r.lp) o.lp = r.lp; } return o; }).slice(-20);      // 2.8: 그 대의 마지막 물결 (stand.js)
  e.intro = e.intro ? 1 : 0;

  if (!(+e.seed >= 1 && +e.seed <= 2147483647 && Math.floor(+e.seed) === +e.seed) && s.chars) e.seed = DS.egSeed(s);
  if (e.call && (typeof e.call !== 'object' || Array.isArray(e.call) || !(+e.call.g >= 1))) delete e.call;
  if (e.call && e.call.used !== 1) delete e.call;      // 이미 끝난 옛 기록만 남긴다.
  var ps = e.pass;
  if (ps && (typeof ps !== 'object' || Array.isArray(ps) || +ps.g !== e.gen || !FACES[ps.f] || !e.on)) { delete e.pass; ps = null; }
  if (ps) { ps.years = +ps.years >= 1 && +ps.years <= 60 ? Math.round(+ps.years) : DS.EG.years; ps.y = Math.max(0, Math.min(ps.years, Math.round(+ps.y || 0))); if (!Array.isArray(ps.L)) ps.L = []; if (!Array.isArray(ps.dead)) ps.dead = []; ps.nl = Math.max(0, +ps.nl || 0); ps.na = Math.max(0, +ps.na || 0); }
  e.roll = (Array.isArray(e.roll) ? e.roll : []).filter(function (r) { return r && typeof r === 'object' && +r.g >= 1; });
  e.roll.forEach(DS.genWheel.tidy);
  cleanDawn(e);
  if (DS.standFix) DS.standFix(s);      // 2.8 마지막 물결: 치르던 표는 그때까지 막은 물결로 끝낸다
  if (s.chars) s.need = '3.3.0';      // 이 저장을 읽을 최소 판 (앞으로의 판이 거른다 — save.js)
  return s;
};
function E(s) { if (!s.eg || typeof s.eg !== 'object') DS.egFix(s); return s.eg; }
DS.egOn = function (s) { if (!(s && s.cleared && s.cleared[DS.EG.last])) return false; if (s.openedAt30 === 1 || (s.eg && s.eg.on)) return true; for (var i = 0; i < DS.SCENARIOS.length; i++) if (!s.cleared[DS.SCENARIOS[i].id]) return false; return true; };      // 첫 장은 전판 승리가 필요하다. 다음 대의 승리는 본편과 따로 eg.c에 센다.
DS.egActive = function (s) { return DS.egOn(s) && !!(s.eg && s.eg.on); };      // 장이 진행 중인가
DS.egGen = function (s) { return s && s.eg ? s.eg.gen || 1 : 1; };
DS.egDone = function (s) { if (!DS.egActive(s)) return 0; var n = 0; for (var k in s.eg.c) if (s.eg.c[k]) n++; return n; };      // 이 장에서 깬 수
DS.egPassOn = function (s) { return !!(s && s.eg && s.eg.pass); };

DS.egYears = function (s) {
  var e = s && s.eg, ps = e && e.pass; if (ps && +ps.years >= 1) return Math.round(+ps.years);
  var d = DS.standDone ? DS.standDone(s) : null; if (d) return d.p;
  return DS.EG.years;
};
DS.egYW = function (s) { return DS.standYW ? DS.standYW(DS.egYears(s)) : '스무 해'; };      // 「열일곱 해」
DS.egYearsNow = function (s) { var e = s && s.eg; if (!e) return DS.EG.years; if (e.pass || (DS.standDone && DS.standDone(s))) return DS.egYears(s); var r = (e.roll || [])[(e.roll || []).length - 1]; return r && +r.y >= 1 ? Math.round(+r.y) : DS.EG.years; };      // 글의 {yw}: 열린 창 · 이번 물결 · 지난 창
function curYW() { var s = DS.G && DS.G.save; return DS.standYW ? DS.standYW(s ? DS.egYearsNow(s) : DS.EG.years) : '스무 해'; }
DS.onlineCanUpload = function (s) { return !DS.egPassOn(s) && !(DS.standOn && DS.standOn(s)); };      // 스무 해 창 동안은 클라우드 올리기·이사 코드를 끈다 (주사위를 되돌리는 길을 막는다)


function LP(s) { return (s.lin && s.lin.P) || {}; }
function nm(s, pid) { var p = LP(s)[pid]; if (!p) return '누군가'; if (p.c && s.chars[p.c] && p.c === s.hero && s.chars[p.c].pid === p.id && !(p.gv && p.n)) return s.name || DS.charName(s.chars[p.c]); return p.gv && p.n ? p.n : DS.linName ? DS.linName(s, pid) : p.n || '누군가'; }
DS.egName = nm;
function heroP(s) { var h = s.chars[s.hero]; return h && h.pid ? LP(s)[h.pid] : null; }
function mercOf(s, id) { for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function entP(s, p) { if (!p || p.st !== 'live') return null; if (p.c) { var c = s.chars[p.c]; return c && c.pid === p.id ? c : null; } if (p.m) { var m = mercOf(s, p.m); return m && m.pid === p.id ? m : null; } return null; }
function isKid(q, p) { var pa = q.pa || []; return pa.indexOf(p.id) >= 0 || !!(p.fu && pa.some(function (x) { return p.fu.indexOf(x) >= 0; })); }
function kidsOf(s, p) { var P = LP(s), out = []; for (var k in P) if (P[k] !== p && isKid(P[k], p)) out.push(P[k]); return out.sort(function (a, b) { return a.id - b.id; }); }
function flagName(cls, s) {      // r16 words: 「흰 깃발」 꼴 대신 가문 이름 (「센주 가문」, 대장 줄이면 지금 문패)
  var hn = DS.flagHouse ? DS.flagHouse(s, cls) : ''; if (hn) return hn;      // DS.houseTitle 과 같은 이름 (banner.js)
  var C = DS.CLASSES[cls]; return C ? C.name + ' 가문' : '가문';
}
DS.egFlagName = flagName;
function kindName(type, g) { var M = DS.MERCS[type]; return (g && DS.GRADES[g] ? DS.GRADES[g].name + ' ' : '') + (M ? M.name : ''); }
function relWord(s, q, dp) {      // 고인 dp 에게 q 는 무엇인가 (맏이·둘째·들인 자식)
  if (!dp || !isKid(q, dp)) return '';
  if (q.ad) return '입양한 자식';
  var ks = kidsOf(s, dp).filter(function (x) { return !x.ad; }), i = ks.indexOf(q);
  return ['맏이', '둘째', '셋째', '넷째', '다섯째'][i] || (i + 1) + '째';
}
function yr(s) { return DS.calNow ? DS.calNow(s).yr : 0; }
function townName(s) { var z = DS.ZONES && DS.ZONES[s.town || 'haemil']; return (z && z.name) || '전민동'; }
function lifeOf(s, e) { return DS.ageLife ? DS.ageLife(s, e) : { age: null, ls: null, left: null }; }
function headLeft(s, e) { var L = lifeOf(s, e); if (L.age == null || !e.ls) return null; var ls = DS.ageHeadLs ? DS.ageHeadLs(s, e, e.pid) : e.ls; return Math.max(0, ls - L.age); }


function fellAt(s, name) {      // 가계도: 이곳에서 숨을 거둔 가장 최근 사람 (자연사는 빼고) → 사건
  var lg = s && s.lin && s.lin.log; if (!lg || !DS.linName) return null;
  for (var i = lg.length - 1; i >= 0; i--) { var e = lg[i]; if (e && e.t === 'death' && e.x && e.x.at === name && !(e.x.why && /천수/.test(e.x.why))) return e; }
  return null;
}

DS.egMemLine = function (s, id) {
  var b = DS.scn(id); if (!s || !b || !s.lin) return null;
  var P = LP(s), live = [], elders = [], k, p, g = E(s).gen;
  for (k in P) { p = P[k]; if (!entP(s, p)) continue; if (p.rv && p.d0) live.push(p); else if (p.hand) elders.push(p); }
  live.sort(function (a, c) { return a.id - c.id; }); elders.sort(function (a, c) { return a.id - c.id; });
  var i, r;
  for (i = 0; i < live.length; i++) { r = live[i]; if (r.d0.at === b.name && !/천수/.test(r.d0.why || '')) return { k: 'own', a: nm(s, r.id), pid: r.id, v: h2(r.id, g, 41) * 3 }; }
  for (i = 0; i < live.length; i++) { r = live[i]; if (/천수/.test(r.d0.why || '') && (r.born || 0) + 1 === id) return { k: 'first', a: nm(s, r.id), pid: r.id }; }
  var f = fellAt(s, b.name), fp = f && P[f.a]; if (!fp) return null;
  for (i = 0; i < live.length; i++) { r = live[i]; if (r.id !== fp.id && r.d0.tm != null && f.tm != null && r.d0.tm >= f.tm && (r.born || 0) <= (f.s || 0)) return { k: 'saw', a: nm(s, r.id), b: nm(s, fp.id), pid: r.id }; }
  for (i = 0; i < elders.length; i++) { r = elders[i]; if (r.id !== fp.id) return { k: 'elder', a: nm(s, r.id), b: nm(s, fp.id), pid: r.id }; }
  var hp = heroP(s);
  if (hp && hp.id !== fp.id) { var up = DS.linAncestors ? DS.linAncestors(s, hp.id) : {}, par = (hp.pa || []).indexOf(fp.id) >= 0; if (par || (up[fp.id] && (P[fp.id] && (P[fp.id].gen || 1) >= (hp.gen || 1) - 2))) return { k: 'heir', a: nm(s, hp.id), b: nm(s, fp.id), pid: hp.id }; }
  return null;
};
function memLines(m) {
  if (!m) return [];
  var v = { a: m.a, b: m.b }, sp = function (k, seed) { return lines(k, v, seed).map(function (l) { return typeof l === 'object' ? l : { w: m.a, t: [l] }; }); }, out = [];
  if (m.k === 'own') { out = lines('mem.own.stop', v).concat(sp('mem.own.say', m.v)); }
  else if (m.k === 'first') { out = lines('mem.first.stop', v).concat(sp('mem.first.say')); }
  else out = sp('mem.' + m.k);
  var flat = [];      // 이야기 창 한 줄씩: 말은 { w, t } 한 줄로
  out.forEach(function (l) { if (typeof l === 'object') l.t.forEach(function (x) { flat.push({ w: l.w || m.a, t: x }); }); else flat.push(l); });
  return flat;
};
DS.egMemText = memLines;


var SPK = { '김철수': 'elder_mundong', '최초의 용사 김철수': 'elder_mundong', '옛 대장 김철수': 'elder_mundong', '어스름의 왕': 'duskking' };
function goneNames(s, g) {
  var e = E(s), P = LP(s), t0 = e.t0 || 0, seen = {}, out = [];
  ((s.lin && s.lin.log) || []).forEach(function (ev) { if (ev && ev.t === 'death' && (ev.tm || 0) >= t0 && P[ev.a] && !seen[ev.a]) { seen[ev.a] = 1; var n = nm(s, ev.a); if (!seen['n:' + n]) { seen['n:' + n] = 1; out.push(n); } } });
  return out;
}
function headNm(s) { var h = s.chars && s.chars[s.hero]; try { return (h && DS.charName(h, s)) || s.name || '맹주'; } catch (x) { return s.name || '맹주'; } }
function flatSpk(out, hn) {      // 이야기 창 한 줄씩 — 말에는 초상 키(김철수·왕·대장)
  var flat = [];
  out.forEach(function (l) { if (l && typeof l === 'object') l.t.forEach(function (x) { var o = { w: l.w, t: x }, c = SPK[l.w] || (hn && l.w === hn ? 'hero' : ''); if (c) o.c = c; flat.push(o); }); else flat.push(l); });
  return flat;
}
DS.egKingLines = function (s, g) {
  if (!s || !s.lin || !(g > 1)) return [];
  var names = goneNames(s, g), hn = headNm(s), v = { a: names[0] || '', list: names.slice(0, 6).join(', '), h: hn, n: g, yw: DS.standYW ? DS.standYW(DS.egYearsNow(s)) : '스무 해' }, r = g - 2, old = g <= 3, out = [];
  out = out.concat(lines('king.shade', v, r));
  if (old) out = out.concat(lines('king.shadeDawn', v, r));
  out = out.concat(lines('king.come', v, r));
  if (names.length) out = out.concat(lines('king.hold', v), lines('king.say', v, r + (names.length % 2)), g === 2 ? lines('king.first', v) : [], lines(old ? 'king.dawn' : 'king.head', v, r));
  else out = out.concat(lines('king.empty', v), lines('king.emptySay', v), lines(old ? 'king.dawnEmpty' : 'king.headEmpty', v));
  return flatSpk(out, hn);
};
DS.egScn = function (n, g, save) {
  var b = DS.scn(n); if (!b) return null;
  var s = {}, k; for (k in b) s[k] = b[k];
  var C = DS.EG, last = DS.SCENARIOS.length;
  s.gen = g; s.base = b;
  s.L = b.L;      // 2.7.1: 스무 해의 평화 뒤에는 모두 1레벨에서 다시 시작한다 (DS.egPeace) — 적도 본편의 레벨 그대로, 세기 배율(diff)만 대마다 오른다. 예전: 1번이 L70 부터
  s.diff = (b.diff || 1) * Math.min(C.cap, 1 + C.step * (g - 1));
  var act = n <= 10 ? 1 : n <= 20 ? 2 : 3, ia = txt('act'), al = ia && ia[act], at = al instanceof Array ? al[Math.max(0, g - 2) % al.length] : al, intro = [n === (act - 1) * 10 + 1 ? fill(at || '', {}) : ''].filter(Boolean), fe = save ? fellAt(save, b.name) : null, who = '';
  if (fe) { try { who = nm(save, fe.a); } catch (x) { who = ''; } }      // 3.3.0: 기억 줄과 같은 이름(제 이름)으로
  if (who) intro.push(fill(txt('fell'), { a: who }));
  if (save) { var m = null; try { m = DS.egMemLine(save, n); } catch (x) { m = null; } if (m) { s.mem = m.k; intro = intro.concat(memLines(m)); } }
  if (save && n === last) { try { intro = intro.concat(DS.egKingLines(save, g)); } catch (x) { if (DS.DEBUG) throw x; } }      // 4.0: 돌아온 어스름의 왕
  s.intro = intro;
  return s;
};
DS.egNext = function (s) {
  if (!DS.egActive(s) || DS.egPassOn(s)) return null;
  for (var i = 0; i < DS.SCENARIOS.length; i++) { var id = DS.SCENARIOS[i].id; if (!s.eg.c[id]) return DS.egScn(id, s.eg.gen, s); }
  return null;
};

DS.egGate = function (p, s) {
  if (!p || p.t !== 'gate' || !DS.egActive(s) || !p.ids || !p.ids.length) return null;
  for (var i = 0; i < p.ids.length; i++) if (!s.eg.c[p.ids[i]]) return DS.egScn(p.ids[i], s.eg.gen, s);
  return DS.egScn(p.ids[p.ids.length - 1], s.eg.gen, s);
};

DS.egLock = function (sc, s) {
  if (DS.egPassOn(s)) return '평화의 창을 먼저 닫아야 합니다';
  if (!sc || !sc.gen || !DS.egActive(s)) return null;
  if (sc.gen !== s.eg.gen) return '지난 장의 시나리오입니다';

  return null;
};


function inFight() { var G = DS.G; return !!(G && (G.scn || (G.sim && G.sim.combat) || G.ending)); }
DS.egCanStart = function (s) {
  if (!(s.cleared && s.cleared[DS.EG.last])) return { ok: false, why: '32번 엔딩을 본 뒤에 열린다' };
  if (!DS.egOn(s)) return { ok: false, why: '모든 시나리오를 끝낸 뒤에 열린다' };      // 첫 장에서는 32화를 먼저 깨도 남은 판을 모두 마쳐야 한다.
  if (DS.egPassOn(s)) return { ok: false, why: '평화의 창이 열려 있다' };
  if (DS.standOn && DS.standOn(s) && inFight()) return { ok: false, why: '마지막 물결을 막는 중이다' };
  if (DS.egActive(s)) return { ok: false, why: E(s).gen + '대째의 장이 진행 중입니다' };
  if (inFight()) return { ok: false, why: '싸움이 끝난 뒤에 연다' };
  if (DS.linVacant && DS.linVacant(s).length) return { ok: false, why: '빈 가주 자리를 먼저 채워야 한다' };
  return { ok: true, why: '' };
};

DS.egForecast = function (s) {
  var Y = DS.egYearsNow(s), P = LP(s), hero = s.chars[s.hero], hp = heroP(s), leave = [], grow = [], seen = {};      // 2.8: 물결 전에는 지난 평화의 해로 어림한다 (확인 창의 「떠난다 (열네 해라면)」과 같은 수)
  function add(pid, name, role, ent) { if (seen[pid]) return; var L = lifeOf(s, ent); if (L.left == null || L.left > Y) return; seen[pid] = 1; leave.push({ pid: pid, name: name, role: role }); }
  if (hero && hp) { var hl = headLeft(s, hero); if (hl != null && hl <= Y) { seen[hp.id] = 1; leave.push({ pid: hp.id, name: nm(s, hp.id), role: 'head' }); } }
  DS.charList(s).forEach(function (c) { if (c.id === s.hero || c.vac) return; var b = DS.bearer ? DS.bearer(s, c) : null; if (b && b.pid) add(b.pid, nm(s, b.pid), 'flag', b); else if (c.pid) add(c.pid, nm(s, c.pid), 'flag', c); });      // 4.0: 깃발 든 이 (부대원 줄)
  var fam = []; if (hp) { if (hp.sp) fam.push(hp.sp); kidsOf(s, hp).forEach(function (q) { fam.push(q.id); }); (hp.pa || []).forEach(function (x) { fam.push(x); }); }
  fam.forEach(function (pid) { var q = P[pid], e = q && entP(s, q); if (e && q.m) add(pid, nm(s, pid), 'kin', e); });
  s.mercs.forEach(function (m) { var pid = m.pid || 'm' + m.id; add(pid, m.pid ? nm(s, m.pid) : DS.mercCall(m) || m.n, 'merc', m); });
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) { var q = P[k]; if (q.st !== 'young' || !DS.ageOf) return; var a = DS.ageOf(s, q); if (a != null && a + Y >= DS.AGE.adult) grow.push({ pid: q.id, name: nm(s, q.id), inY: Math.max(0, DS.AGE.adult - a) }); });

  var flag = { k: 'keep', who: hp ? nm(s, hp.id) : s.name, kid: '', late: false };
  if (hero) {
    var left = headLeft(s, hero), kids = DS.egHouseKids(s, true), kidAt = function (yrs) { return kids.filter(function (q) { return q.st === 'live' || (q.st === 'young' && DS.ageOf(s, q) + yrs >= DS.AGE.adult); })[0]; };
    if (left != null && left <= Y) { var k1 = kidAt(Math.max(0, left - 1)); flag.k = k1 ? 'cord' : 'pick'; if (k1) flag.kid = nm(s, k1.id); }
    else if (left != null && left - Y <= DS.AGE.elder) { var k2 = kidAt(Y); flag.k = k2 ? 'hand' : 'nokid'; if (k2) flag.kid = nm(s, k2.id); }
    if ((flag.k === 'keep' || flag.k === 'nokid') && left != null && left - Y <= 1) flag.late = true;
  }
  return { leave: leave, grow: grow, flag: flag };
};

DS.egHouseKids = function (s, alsoYoung) {
  var P = LP(s), hp = heroP(s); if (!hp) return [];
  function ok(q) { if (q.rv || q.ret || q.hand || q.id === hp.id || !q.hb || q.ad || q.hx) return false; if (q.st === 'live' && q.m && entP(s, q)) return true; return !!alsoYoung && q.st === 'young'; }      // ⑱ 깃대 넘김은 어른 핏줄에게만 (핏줄이 없으면 넘김 없음)
  function sortK(a) { return a.sort(function (x, y) { return (x.ad ? 1 : 0) - (y.ad ? 1 : 0) || (+x.by || 0) - (+y.by || 0) || x.id - y.id; }); }
  var ks = sortK(kidsOf(s, hp).filter(ok)); if (ks.length) return ks;
  var prev = null; for (var k in P) { var q = P[k]; if (q.id !== hp.id && (q.hand || (q.seat === s.hero && q.st !== 'live')) && (!prev || q.id > prev.id)) prev = q; }
  return prev ? sortK(kidsOf(s, prev).filter(ok)) : [];
};

DS.egStart = function (s, throne) {

  var sky = throne && throne === s.skyEnding && throne.g === DS.egGen(s);
  if (sky ? DS.egPassOn(s) || DS.standOn(s) : !DS.egCanStart(s).ok) return null;
  var e = E(s), sd = DS.standDone ? DS.standDone(s) : null, Y = DS.standYears ? DS.standYears(s) : DS.EG.years, years = DS.ageAdvance ? Y : 0;      // 2.8: 창의 길이 = 이 대의 마지막 물결이 지킨 평화의 해 (치르지 않았으면 스무 해)
  if (sky) { Y = years = 100; sd = null; }

  var prev = lastDawn(s); if (prev) e.dawn = prev;
  if (DS.fiveKeep) DS.fiveKeep(s);      // 평화 동안 맹주가 바뀌거나 레벨이 내려가기 전에 이 대의 마지막 모습을 남긴다.
  e.gen += 1; e.on = 1; e.c = {}; delete e.table; delete e.bestTenths; e.t0 = Math.round(+s.time || 0);
  e.pass = { g: e.gen, y: 0, f: years ? 'years' : 'keep', y0: yr(s), L: [], dead: [], nl: 0, na: 0, years: Y };
  if (sd && DS.standWW) passLine(e.pass, yr(s), lines(sd.w > 0 ? 'pass.open' : 'pass.open0', { n: e.gen - 1, ww: DS.standWW(sd.w), yw: DS.standYW(Y) }).map(String));      // 2.8: 창의 첫 줄 (지킨 물결과 평화의 해)
  var woke = DS.fzWakeTick ? DS.fzWakeTick(s) : [];      // 2.2.9: 지난 세대에 합일로 잠든 가문이 깨어난다 (영웅관에서 다시 열 수 있다 · 화면은 save.fzWake 를 연출로)
  return { g: e.gen, years: years, woke: woke };
};
function passLine(ps, y, t) { var o = { y: y, t: t }; ps.L.push(o); if (ps.L.length > 120) ps.L.splice(0, ps.L.length - 120); return o; }

DS.egYear = function (s) {
  var e = E(s), ps = e.pass; if (!ps) return null;
  if (ps.f !== 'years') return { done: true, y: yr(s) };
  var stop = DS.egStop(s); if (stop) return { y: yr(s), stop: stop, lines: [] };
  if (ps.y >= DS.egYears(s)) {
    ps.f = 'keep';
    var end = passLine(ps, yr(s), lines('pass.line.end', { d: ps.nl, k: ps.na, yw: DS.egYW(s) }).map(String)), outE = [end];
    var tk = DS.egDawnTickets(s); if (tk) outE.push(passLine(ps, yr(s), ['빈 가문 ' + tk.vac + '곳. 소문을 듣고 영웅 모집권 ' + tk.n + '장이 왔다.']));
    return { done: true, y: yr(s), lines: outE, tickets: tk ? tk.n : 0 };
  }
  var Y = (DS.AGE && DS.AGE.year) || 600, hero = s.chars[s.hero], hp = heroP(s), at = townName(s), out = [], y;
  DS.ageAdvance(s, Y); y = yr(s);
  var evs = DS.ageCheck(s, at) || [];

  if (hero && !hero.vac && hp && !ps.cord) {
    var L = lifeOf(s, hero), dieSoon = hero.nat || (L.age != null && hero.ls && L.age + 1 >= hero.ls);
    var kid = dieSoon ? DS.egHouseKids(s, false)[0] : null;
    if (kid) { kid.cord = 1; ps.cord = kid.id; out.push({ k: 'cordTie', t: lines('pass.line.cordTie', { a: nm(s, hp.id), b: nm(s, kid.id) }) }); }
  }
  evs = evs.concat(DS.ageSettle ? DS.ageSettle(s, at) || [] : []);
  ps.y += 1;
  var adults = [], adultP = [], P = LP(s), heroPid = hp ? hp.id : 0;      // 2.16.0: 줄에 사람 번호(p · pp)를 붙인다 (years.js 가 초상과 장면을 얹는다)
  evs.forEach(function (ev) {
    if (!ev) return;
    if (ev.t === 'adult' && ev.sb) { ps.na++; out.push({ k: 'adult', t: lines('pass.line.adultSb', { a: nm(s, ev.a) }) }); }      // 2.2.1: 옛 맹주 가문의 아이는 막사로
    else if (ev.t === 'adult') { adults.push(nm(s, ev.a)); adultP.push(ev.a); ps.na++; }
    else if (ev.t === 'birth') { ps.nb2 = (ps.nb2 || 0) + 1; var bn = nm(s, ev.a); out.push({ k: 'birth', p: ev.a, t: ['✦ 아이가 태어났다: ' + bn + '.'] }); }      // ⑲ 스무 해 안에서도 아이가 태어난다
    else if (ev.t === 'adultWait') out.push({ k: 'wait', t: lines('pass.line.wait', { a: nm(s, ev.a) }) });
    else if (ev.t === 'elder' && ev.a && !ev.again) out.push({ k: 'elder', p: ev.a, t: lines('pass.line.elder', { a: nm(s, ev.a) }) });
    else if (ev.t === 'death') {
      ps.nl++; if (ps.dead.indexOf(ev.a) < 0) ps.dead.push(ev.a);
      if (ev.k === 'c') return;      // 깃발 든 이·가주는 멈춤이 말한다
      var q = P[ev.a], a = nm(s, ev.a), w = q && q.type && DS.AGE_KIND && DS.AGE_KIND[q.type] && DS.AGE_KIND[q.type].word;
      if (q && q.rv) out.push({ k: 'dieTwice', p: ev.a, t: lines('pass.line.dieTwice', { a: a }) });
      else if (q && heroPid && q.lsp === heroPid) out.push({ k: 'dieKin', p: ev.a, t: lines('pass.line.dieKin', { a: a, b: nm(s, heroPid) }) });
      else if (w) out.push({ k: 'die', p: ev.a, t: lines('pass.line.dieWord', { a: a, w: w.replace(/감$/, '갔다') }) });
      else out.push({ k: 'die', p: ev.a, t: lines('pass.line.die', { a: a }, h2(ev.a, 3, 17) * 4) });
    } else if (ev.t === 'mnat') { ps.nl++; out.push({ k: 'die', t: lines('pass.line.die', { a: ev.name || '누군가' }, h2(ev.mid || 0, 3, 17) * 4) }); }
  });
  if (adults.length) out.unshift({ k: 'adult', pp: adultP, t: lines(adults.length > 1 ? 'pass.line.adultN' : 'pass.line.adult', { a: adults.join(', ') }) });
  if (DS.sbTick) DS.sbTick(s).forEach(function (r) {      // 2.2.0: 가주를 잃은 가문은 그해에 막사의 같은 병과가 잇는다 — 「센주 가문, 난새가 가주가 되었다」 (없으면 빈 가문으로 남는다)
    var ch = s.chars[r.ch], m = r.mid ? mercOf(s, r.mid) : null; if (!ch) return; ps.nb = (ps.nb || 0) + 1;
    var f = DS.flagName(ch.cls), a = m ? (m.ttl || m.n || '') : '';
    out.push({ k: 'refill', t: [f + ', ' + a + jo(a, '이가') + ' 가주가 되었다.'] });
  });
  if (!ps.vw) ps.vw = {};
  DS.charList(s).forEach(function (ch) { if (DS.vacant && DS.vacant(s, ch) && !ps.vw[ch.id]) { ps.vw[ch.id] = 1; out.push({ k: 'refill', t: [DS.flagName(ch.cls) + '의 가주가 없다. 빈 가문으로 남는다.'] }); } });
  var ls = out.map(function (o) { var l = passLine(ps, y, o.t.map(String)); if (o.k) l.k = o.k; if (o.p) l.p = o.p; if (o.pp) l.pp = o.pp; return l; });
  var st = DS.egStop(s);
  return { y: ps.y, cy: y, lines: ls, stop: st, evs: evs };
};

DS.EG.tk = 3;
DS.egDawnTickets = function (s) {
  var ps = E(s).pass; if (!ps || ps.tk != null) return null;
  var vac = DS.bnEmpty ? DS.bnEmpty(s).length : 0, n = Math.min(DS.EG.tk, vac); ps.tk = n;
  if (!n) return null;
  s.tickets = (s.tickets || 0) + n;
  return { n: n, vac: vac };
};

DS.egStop = function (s) {
  var vac = DS.linVacant(s).sort(function (a, b) { return (a.id === s.hero ? -1 : 0) - (b.id === s.hero ? -1 : 0) || a.id - b.id; });
  var ch = vac[0]; if (!ch) return null;
  var P = LP(s), dp = P[ch.vac.pid], head = ch.id === s.hero, e = E(s), ps = e.pass, left = ps ? Math.max(0, DS.egYears(s) - ps.y) : 0;
  var heirs = DS.egHeirs(s, ch.id, left), cord = ps && ps.cord && P[ps.cord];
  return { t: head ? 'head' : 'seat', ch: ch.id, pid: dp ? dp.id : 0, name: dp ? nm(s, dp.id) : '누군가', age: dp && dp.age != null ? dp.age : null, f: flagName(ch.cls, s), heirs: heirs,
    cord: cord && heirs.some(function (h) { return h.cord; }) ? nm(s, cord.id) : '', kid: dp ? (kidsOf(s, dp).filter(function (q) { return !q.ad && (q.st === 'live' || q.st === 'young'); })[0] || null) : null, y: yr(s) };
};

DS.egHeirs = function (s, chId, left) {
  var P = LP(s), ch = s.chars[chId], dp = ch && ch.vac ? P[ch.vac.pid] : null, ps = E(s).pass, cord = ps && ps.cord;
  var list = (DS.linHeirs(s, chId) || []).filter(function (h) { return h.opt || h.young || h.kind === 'pull'; }).map(function (h, i) {      // 2.2.0: 고를 수 있는 이만 (자식 · 막사의 같은 병과 · 다른 가문의 가주) + 미성년(흐림) · 아무도 없으면 값없는 한 사람
    var q = h.pid && P[h.pid], o = { i: i, kind: h.kind, mid: h.mid, pid: h.pid || 0, young: !!h.young, inY: h.inY || 0, age: h.age, left: h.left, L: h.L, loss: h.loss, back: !!h.back, raw: h };
    o.name = h.kind === 'kin' ? '먼 친척' : q ? nm(s, q.id) : h.name;
    o.soon = !h.young && h.left != null && left != null && h.left <= left;
    o.cord = !!(cord && h.pid === cord);
    o.main = h.kind === 'kid' || h.kind === 'back' || (h.kind === 'adopt' && h.kin === 1) || h.young;
    o.rel = h.back ? '돌아온 자' : q && dp ? relWord(s, q, dp) : '';
    if (o.rel && chId !== s.hero && dp && !h.back) o.rel = nm(s, dp.id) + '의 ' + o.rel;
    return o;
  });
  var rk = function (o) { return o.kind === 'kid' && !o.young ? 0 : o.kind === 'back' ? 1 : o.main && !o.young ? 2 : o.young ? 3 : 4; };      // 자식(낳은 차례) → 돌아온 자 → 들인 자식 → 미성년 → 다른 이
  list.sort(function (a, b) { return (b.cord ? 1 : 0) - (a.cord ? 1 : 0) || rk(a) - rk(b) || (rk(a) <= 3 ? (a.pid || 0) - (b.pid || 0) : 0) || a.i - b.i; });
  return list;
};

DS.egSeat = function (s, chId, pick) {
  var ch = s.chars[chId], P = LP(s); if (!ch || !ch.vac) return null;
  var dp = P[ch.vac.pid], head = chId === s.hero, ps = E(s).pass, f = flagName(ch.cls, s), a = dp ? nm(s, dp.id) : '누군가', age = dp && dp.age != null ? dp.age : '';
  var raw = pick && pick.raw ? pick.raw : pick, evs;
  if (raw && raw.young) return null;
  if (raw) evs = DS.linSucceed(s, chId, raw, { nat: 1 });
  else { var left = ps ? Math.max(0, DS.egYears(s) - ps.y) : 0, hs = DS.egHeirs(s, chId, left), first = hs.filter(function (h) { return !h.young && !h.soon && (h.raw.opt === 1 || h.raw.opt === 2); })[0] || hs.filter(function (h) { return h.kind === 'pull'; })[0]; evs = DS.linSucceed(s, chId, first ? first.raw : null, { nat: 1 }); }
  if (!evs) return null;
  if (head && ps) { if (ps.cord && P[ps.cord]) delete P[ps.cord].cord; delete ps.cord; ps.hd = 1; }

  var seat = head ? s.chars[s.hero] : ch, b = nm(s, seat.pid), t = head ? lines('pass.head.done', { a: a, b: b, age: age, c: DS.heroCall(s) }) : lines('pass.seat.done', { a: a, b: b, age: age, f: f });
  var o = ps ? passLine(ps, yr(s), t.map(String)) : { y: yr(s), t: t };
  return { k: 'seated', a: a, b: b, y: o.y, t: o.t, head: head };
};

DS.egMourn = function (s) {
  var P = LP(s), ps = E(s).pass, hp = heroP(s), out = [];
  ((ps && ps.dead) || []).forEach(function (pid) {
    var p = P[pid]; if (!p || p.st !== 'dead' || !(p.d && p.d.fr)) return;
    var sn = p.snap || {}, role;
    if (p.k === 'c' && p.seat === s.hero) role = '가주';
    else if (p.k === 'c' && (sn.cls || p.cls)) role = flagName(sn.cls || p.cls, s) + ' ' + DS.tierOfL(sn.L || p.L || 1) + '단';
    else if (hp && (p.lsp === hp.id || (P[p.lsp] && P[p.lsp].seat === s.hero && P[p.lsp].k === 'c'))) role = '가주의 짝';
    else role = kindName(sn.type || p.type, sn.g || p.g);
    out.push({ pid: p.id, name: nm(s, p.id), role: role, age: p.age != null ? p.age : null, at: p.d.at, twice: !!p.rv });
  });
  return out;
};

DS.egKeep = function (s) {
  var e = E(s), ps = e.pass; if (!ps || ps.f !== 'keep') return { ok: false, why: '때가 아닙니다' };
  var P = LP(s); for (var k in P) if (P[k].d && P[k].d.fr) delete P[k].d.fr;
  if (DS.linPrune) DS.linPrune(s);
  ps.f = DS.egHandOpts(s).length ? 'hand' : 'call';
  return { ok: true, n: 0 };
};

DS.egHandOpts = function (s) {
  var hero = s.chars[s.hero], ps = E(s).pass; if (!hero || hero.vac || hero.down || (ps && (ps.hd || ps.hand))) return [];
  var L = lifeOf(s, hero); if (L.left == null || L.left > DS.AGE.elder) return [];
  var hp = heroP(s);
  return DS.egHouseKids(s, false).map(function (q) { var m = mercOf(s, q.m); return { mid: q.m, pid: q.id, name: nm(s, q.id), age: m ? DS.ageOf(s, m) : null, rel: hp ? relWord(s, q, hp) || (q.ad ? '입양한 자식' : '') : '' }; });
};
DS.egHand = function (s, mid) {
  var ps = E(s).pass, hp = heroP(s), a = hp ? nm(s, hp.id) : s.name, r = DS.linHandOver(s, mid); if (!r) return null;
  if (ps) { ps.hand = { a: r.a, b: r.b }; ps.f = 'call'; }
  return { a: a, b: nm(s, r.b), c: DS.heroCall(s), y: yr(s), seed: r.a };
};




DS.egPeace = function (s) {
  if (!s || !s.chars) return [];
  var out = [], seen = [], P = LP(s);
  function drop(who, row) {
    if (!who || seen.indexOf(who) >= 0) return; seen.push(who);
    var L0 = DS.pL(who), fz = !!who.fz;
    if (row) out.push({ k: row.k, id: row.id, name: row.name, cls: row.cls, L0: L0, fz: fz, head: !!row.head });
    who.L = 1; who.exp = 0; delete who.fz; delete who.dx; who.pgn = 0; if (DS.pgOf) who.pg = DS.pgOf(who);
    if (who.pid && P[who.pid] && P[who.pid].L != null) P[who.pid].L = 1;
  }
  DS.charList(s).forEach(function (ch) {
    var hero = ch.id === +s.hero, b = hero ? (ch.vac ? null : ch.ps) : (DS.bearer ? DS.bearer(s, ch, 1) : null);
    delete ch.dae;
    var nmx = ''; try { nmx = hero ? DS.charName(ch, s) : (b && (b.ttl || b.n)) || ''; } catch (x) { nmx = ''; }
    if (b) drop(b, { k: hero ? 'c' : 'm', id: hero ? ch.id : b.id, name: nmx, cls: ch.cls, head: true });
    ch.L = 1; ch.exp = 0; ch.Ls = 1; if (ch.pid && P[ch.pid] && P[ch.pid].L != null) P[ch.pid].L = 1;
  });
  (s.mercs || []).forEach(function (m) { drop(m, DS.pL(m) > 1 ? { k: 'm', id: m.id, name: m.ttl || m.n || '', cls: m.o && s.chars[m.o] ? s.chars[m.o].cls : (DS.pNative ? DS.pNative(s, m) : ''), head: false } : null); });
  if (DS.pSync) DS.pSync(s);
  if (DS.mercTidy) DS.mercTidy(s);
  return out.sort(function (a, b) { return (b.head ? 1 : 0) - (a.head ? 1 : 0) || b.L0 - a.L0; });
};
DS.egClose = function (s) {
  var e = E(s), ps = e.pass; if (!ps) return null;
  if (ps.f !== 'call' && ps.f !== 'hand') return null;
  if (e.call && e.call.g !== e.gen) delete e.call;
  var P = LP(s); for (var k in P) if (P[k].cord) delete P[k].cord;
  var how = ps.hand ? 'hand' : ps.hd ? 'nat' : 'keep';
  var r = { g: e.gen, head: DS.heroCall(s), how: how, left: ps.nl || 0, call: (e.call && e.call.used === 1 && e.call.pid) || 0, ok: e.call && e.call.used === 1 ? (e.call.ok ? 1 : 0) : 0, y: ps.years || DS.EG.years };
  var sh = (e.hist || []).filter(function (h) { return h.g === e.gen - 1 && h.w != null; })[0]; if (sh) r.sw = sh.w;      // 2.8: 이 창을 연 마지막 물결
  DS.genWheel.reward(s, r);
  e.roll.push(r);
  delete e.pass;
  if (DS.linPrune) DS.linPrune(s);
  r.peace = DS.egPeace(s);      // 2.7.1: 스무 해의 평화 — 모두 1레벨로 (화면은 r.peace 를 연출로)
  return r;
};

DS.egRunAuto = function (s, pol) {
  pol = pol || {}; var e = E(s), out = { stops: 0, presses: 1, left: 0, called: 0, ok: 0, years: 0, kept: 0, hand: 0, buried: 0 }, guard = 0;
  while (e.pass && e.pass.f === 'years' && guard++ < 400) {
    var r = DS.egYear(s); if (!r) break;
    if (r.stop) { out.stops++; out.presses++; var st = r.stop, pk = st.heirs.filter(function (h) { return !h.young && !h.soon && (h.raw.opt === 1 || h.raw.opt === 2); })[0] || null; if (!DS.egSeat(s, st.ch, pk)) DS.egSeat(s, st.ch, null); continue; }
    if (r.done) break;
  }
  if (!e.pass) return out;
  out.years = e.pass.y; out.left = e.pass.nl;
  if (e.pass.f === 'keep') DS.egKeep(s);
  if (e.pass && e.pass.f === 'hand') {
    var ho = DS.egHandOpts(s);
    if (ho.length && pol.hand !== false && pol.hand !== 0) { DS.egHand(s, ho[0].mid); out.hand = 1; out.presses += ho.length > 1 ? 2 : 1; }
    else e.pass.f = 'call';
  }
  DS.egClose(s);
  return out;
};


function oldDawns(s, g) {
  var runs = s.runs || {}, history = Array.isArray(runs.hist) ? runs.hist : [], lost = {}, done = {};
  history.forEach(function (h) { if (h && h.g >= 2 && h.g <= g) lost[h.g] = true; });
  if (!(runs.n > history.length)) return Math.max(0, g - 1 - Object.keys(lost).length);
  (s.eg.hist || []).forEach(function (h) { if (h.g >= 2 && h.g <= g && !lost[h.g]) done[h.g] = true; });
  return Object.keys(done).length;
}
function cleanDawn(e) {
  var d = e.dawn;
  if (!d || !Number.isInteger(d.g) || d.g < 2 || d.g > e.gen || (e.on && d.g === e.gen) ||
      !Number.isInteger(d.n) || d.n < 1 || d.n > Math.min(9, d.g - 1) ||
      (d.k !== 'a' && d.k !== 'b' && d.k !== '')) { delete e.dawn; return; }
  e.dawn = { g: d.g, n: d.n, k: d.k, r: d.r === 1 ? 1 : 0 };
}


function dawnRecord(s, g, n) {
  var street = txt('close.streets')[n - 1], walk = DS.r2Walk && DS.r2Walk(s, g);
  return { g: g, n: n, k: street && DS.chPick ? DS.chPick(s, street.id) : '', r: walk && (walk.fin || walk.cur) ? 1 : 0 };
}
function lastDawn(s) {
  var e = s.eg;
  if (e.dawn) return e.dawn;
  if (e.gen < 2 || e.on || !e.c || !e.c[DS.EG.last]) return null;
  var n = Object.keys(e.c).length;
  if (n !== DS.SCENARIOS.length && !(s.openedAt30 && n === 30) &&
      !e.hist.some(function (h) { return h.g === e.gen && h.n === n; })) return null;
  return dawnRecord(s, e.gen, Math.min(9, Math.max(1, oldDawns(s, e.gen))));
}
function nextDawn(s) {
  var e = s.eg, prev = lastDawn(s);
  return Math.min(9, 1 + (prev ? prev.n : oldDawns(s, e.gen - (e.on ? 1 : 0))));
}
DS.egDawnGoal = function (s) {
  var n = nextDawn(s), t = txt('close.streets')[n - 1];
  if (!t) return { title: '저쪽 별 열 개가 다 켜졌다', text: '이번에는 한빛탑의 아침 당번을 바꿔 주러 간다.' };
  var pick = s.eg.on && s.eg.c[t.id] && DS.chPick && DS.chPick(s, t.id);
  return { title: '저쪽 별 ' + numA(n + 1) + ' 개가 켜졌다. 다음은 ' + t.place,
    text: t.wait + ' ' + (pick ? t.hint[pick] : '이번 장을 마치면 저곳의 시간이 다시 간다.') };
};

DS.egDawnAnswer = function (s, id, k) {
  var e = s.eg, d = e && e.dawn, street = d && txt('close.streets')[d.n - 1];
  if (street && d.g === e.gen && !e.on && !d.k && street.id === +id && e.c && e.c[id]) d.k = k;
};
function dawnScene(d) {
  var t = txt('close.streets')[d.n - 1], watch = txt('close.watch');
  var row = t ? t[d.k || 'none'] : watch[d.g % watch.length];
  var count = Math.min(10, d.n + 2), place = t ? t.place : '한빛탑 아침 당번';
  return { g: d.g, title: place, count: count, prev: t ? count - 1 : count, road: d.r,
    lines: [row[0], row[2], row[3]].map(function (line, i) {
      var l = { t: line, pic: 'morning', layer: { n: d.n, k: d.k, r: d.r, step: i } };
      if (i === 1) l.w = row[1];
      return l;
    }) };
}
DS.egDawn = function (s) {
  var d = s && s.eg && lastDawn(s);
  return d ? dawnScene(d) : null;
};
DS.egIntroLines = function () { return lines('intro', {}); };

DS.egCloseLines = function (g, s) {
  s = s || (DS.G && DS.G.save);
  var out = lines('close.open', { n: g });
  if (!s || !s.lin) return out.concat(lines('close.none', {}));
  var rl0 = ((s.eg && s.eg.roll) || []).filter(function (r) { return r && r.g === g && r.sw != null; })[0];      // 2.8: 이 대를 연 마지막 물결, 그 평화가 끝났다
  if (rl0 && DS.standWW) out = out.concat(lines(rl0.sw > 0 ? 'close.peace' : 'close.peace0', { yw: DS.standYW(rl0.y || DS.EG.years), ww: DS.standWW(rl0.sw), p: g - 1 }));
  var e = E(s), P = LP(s), t0 = e.t0 || 0, names = [], seen = {}, twice = [], lg = s.lin.log || [], fail = e.call && e.call.g === g && e.call.used === 1 && !e.call.ok ? e.call.pid : 0, r = g - 2, hn = headNm(s);
  if (fail && P[fail]) { names.push(nm(s, fail)); seen[fail] = 1; }
  lg.forEach(function (ev) { if (ev && ev.t === 'death' && (ev.tm || 0) >= t0 && P[ev.a] && !seen[ev.a]) { seen[ev.a] = 1; names.push(nm(s, ev.a)); if (P[ev.a].rv && P[ev.a].st !== 'live') twice.push(nm(s, ev.a)); } });
  if (names.length) { out = out.concat(lines('close.call', {})); var more = names.length - 6; out.push(names.slice(0, 6).join('. ') + '.' + (more > 0 ? fill(txt('close.more') || ', 그 밖에 {k}', { k: numN(more) }) : '')); out = out.concat(lines('close.light', {}, r)); var fa = names[fail && P[fail] ? 1 : 0]; if (fa) out = out.concat(lines('close.thank', { a: fa }, r)); }
  else out = out.concat(lines('close.none', {}), lines('close.noneFlee', {}));
  if (fail && P[fail]) { out = out.concat(lines('close.back', {})); lines('close.wait', {}, h2(fail, g, 13) * 3).forEach(function (l) { out.push(typeof l === 'object' ? l : { w: nm(s, fail), t: [l] }); }); }
  if (twice.length) out = out.concat(lines('close.twice', { list: twice.join(', ') }));
  if (names.length) { out = out.concat(lines('close.flee', {}, r)); if (g >= 3) out = out.concat(lines('close.deep', {}, Math.min(g - 3, 2))); }      // 4.0: 다 흩어지지는 않는다 — 스무 해 뒤 · 맨 밑의 읽히지 않는 이름
  var d = lastDawn(s);
  if (!d || d.g !== g) d = dawnRecord(s, g, Math.min(9, Math.max(1, oldDawns(s, g))));
  var scene = dawnScene(d);
  var flat = flatSpk(out, hn).map(function (l) {
    var o = typeof l === 'string' ? { t: l } : l;
    o.pic = 'starsTwenty'; o.layer = { up: scene.prev }; return o;
  }).concat(scene.lines);
  return flat;
};


var ns0 = DS.nextScn;
DS.nextScn = function (s) { return DS.egActive(s) ? DS.egNext(s) : ns0(s); };
var rl0 = DS.recL;
if (rl0) DS.recL = function (s) { return s && s.gen && DS.recOfL ? DS.recOfL(s.L) : rl0(s); };

var sg0 = DS.scnGold;
if (sg0) DS.scnGold = function (s) { var g = sg0(s); return s && s.gen && !s.pit ? Math.round(g * DS.EG.scnGold) : g; };
function egGold(u) { if (u && u.gold) u.gold = Math.max(1, Math.round(u.gold * DS.EG.gold)); return u; }
var es1 = DS.enemySpec;
if (es1) DS.enemySpec = function (type, L, o) { var u = es1(type, L, o); return o && !o.boss && o.zone && o.save && DS.egActive(o.save) ? egGold(u) : u; };
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s, a, b, c) {
  var r = bs0(s, a, b, c); if (!s || !s.gen || !r) return r;
  r.units.forEach(function (u) { if (u.side === 'enemy') egGold(u); });
  (r.waves || []).forEach(function (w) { (w.units || []).forEach(egGold); });
  if (r.mk) { var mk0 = r.mk; r.mk = function (t, o) { return egGold(mk0(t, o)); }; }
  return r;
};


DS.egCanFinish = function (s) {
  return DS.egActive(s) && s.eg.gen >= 2 && !DS.egPassOn(s) && !!s.eg.c[DS.EG.last];
};
function finishChapter(save, out) {
  var e = save.eg, n = DS.egDone(save), h = { g: e.gen, t: Math.max(0, Math.round((+save.time || 0) - e.t0)) };
  if (n < DS.SCENARIOS.length) h.n = n;
  if (DS.lgFix && !save.lg) DS.lgFix(save);
  e.dawn = dawnRecord(save, e.gen, nextDawn(save));
  e.on = 0;
  e.hist = e.hist.concat([h]).slice(-20);
  if (DS.lgSettle) out.lg = DS.lgSettle(save, e.gen, 'gen');
}
DS.egFinishSaved = function (save, g) {
  if (!DS.egCanFinish(save) || save.eg.gen !== g || inFight() || save.chPend) return false;
  var road = DS.r2On && DS.r2On(save);
  finishChapter(save, {});
  if (road) DS.r2Finish(save, g);
  return true;
};
var ac0 = DS.applyClear;
DS.applyClear = function (save, s) {
  var out = ac0(save, s);
  if (s && s.gen && !s.pit && DS.egActive(save) && !DS.egPassOn(save) && s.gen === save.eg.gen) {
    var e = save.eg, fresh = !e.c[s.id]; e.c[s.id] = 1;
    var n = DS.egDone(save), of = DS.SCENARIOS.length;
    var done = DS.egCanFinish(save) && (s.id === DS.EG.last || n === of);
    out.eg = { g: e.gen, fresh: fresh, n: n, of: of, done: done };
    if (done) finishChapter(save, out);
  }
  return out;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) { DS.egFix(r); if (DS.fiveFix) DS.fiveFix(r); } return r; };
var nw0 = DS.newSave;
if (nw0) DS.newSave = function (a, b) { var s = nw0(a, b); DS.egFix(s); return s; };

var msp0 = DS.mercSpec;
if (msp0) DS.mercSpec = function (ch, m) {
  var u = msp0(ch, m);
  if (m && m.rv && u.skills && u.skills.length) { var S = DS.SKILLS[u.skills[0]]; if (S && S.mp > 0) { u.mmp = u.mp = (DS.skMp ? DS.skMp(S) : S.mp) * 4; } }
  return u;
};


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return G.save; }
function hms(t) { t = Math.floor(t || 0); var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60); return (h ? h + '시간 ' : '') + m + '분'; }
DS.egUiTrace = [];
function trace(k, x) { DS.egUiTrace.push({ k: k, x: x || '', t: Math.round(performance.now()) }); if (DS.egUiTrace.length > 400) DS.egUiTrace.shift(); }

DS.PEACE_TXT = {
  eye: '{yw}의 평화', title: '칼을 놓은 {yw}',
  waves: '물결을 {ww} 막았다. 어스름은 {yw} 동안 오지 못했다.', waves0: '물결은 금방 넘쳤다. 그래도 문은 {yw} 동안 닫혀 있었다.',      // 2.8: 이 창을 연 마지막 물결
  lines: ['싸움 없는 {yw}{이가} 흘렀다.', '싸움을 모르는 아이들이 자랐고, 어른들은 칼 쥐는 법을 잊었다.', '손이 먼저 잊었다. 몸이 따라 잊었다.'],
  fz: '합일의 힘이 흩어졌다', more: '그리고 {n}명 더',
  keep: '모두 1단 Lv1에서 다시 시작한다. 장비와 공훈, 가호는 그대로다.', go: '다시 칼을 든다',
  cH: '평화', cL: ['막은 물결만큼 평화가 이어진다.', '평화가 끝나면 모두 1단 Lv1에서 다시 시작한다.', '합일의 힘도 흩어진다. 장비와 공훈, 가호는 남는다.']
};
DS.egPeaceShow = function (s, rows, done, prize) {
  var T = DS.PEACE_TXT, calm = !!(DS.calmFx && DS.calmFx()), show = rows.filter(function (r) { return r.head; }).slice(0, 6), rest = rows.length - show.length;
  var rl = ((s && s.eg && s.eg.roll) || []).slice(-1)[0] || {}, Y = +rl.y >= 1 ? Math.round(+rl.y) : DS.EG.years, fv = { yw: DS.standYW ? DS.standYW(Y) : '스무 해', ww: rl.sw != null && DS.standWW ? DS.standWW(rl.sw) : '' };      // 2.8: 이 평화의 해
  var L = (rl.sw != null ? [rl.sw > 0 ? T.waves : T.waves0] : []).concat(T.lines).map(function (t) { return fill(t, fv); }), b0 = 0.5 + L.length * 0.9 + 0.2;
  var lv = function (L) { return DS.tierOfL(L) + '단 Lv' + DS.lvOfL(L); };
  var face = function (r) { var sp = ''; try { if (r.k === 'c' && s.chars[r.id]) sp = U.charSpr(s.chars[r.id], 2); else { var m = (s.mercs || []).filter(function (x) { return x.id === r.id; })[0]; if (m && U.mercSpr) sp = U.mercSpr(m, 2); } } catch (x) { sp = ''; } return sp; };
  var h = '<div class="result peace"><div class="pz-sky" aria-hidden="true"><i class="pz-sun"></i></div><p class="eyebrow">' + esc(fill(T.eye, fv)) + '</p><h2>' + esc(fill(T.title, fv)) + '</h2>' +
    '<div class="pz-l">' + L.map(function (t, i) { return '<p style="--d:' + (0.5 + i * 0.9).toFixed(2) + 's">' + esc(t) + '</p>'; }).join('') + '</div><ul class="pz-r">' +
    show.map(function (r, i) { return '<li style="--d:' + (b0 + i * 0.3).toFixed(2) + 's">' + '<span class="pz-f">' + face(r) + '</span><b>' + esc(r.name) + '</b><span class="pz-lv" data-l0="' + r.L0 + '">' + lv(r.L0) + '</span>' + (r.fz ? '<small class="pz-fz">' + esc(T.fz) + '</small>' : '') + '</li>'; }).join('') + '</ul>' +
    (rest > 0 ? '<p class="pz-more" style="--d:' + (b0 + 0.2 + show.length * 0.3).toFixed(2) + 's">' + esc(T.more.replace('{n}', rest)) + '</p>' : '') +
    '<p class="pz-keep" style="--d:' + (b0 + 0.5 + show.length * 0.3).toFixed(2) + 's">' + esc(T.keep) + '</p><button class="btn gold wide pz-go" data-pzgo="1">' + esc(T.go) + '</button></div>';
  var o = U.overlay(h, 'peaceov modal' + (calm ? ' calm' : '')), t0 = performance.now(), raf = 0, end = b0 + show.length * 0.3 + 1.3;
  if (U.hydrate) U.hydrate(o);
  var els = [].slice.call(o.querySelectorAll('.pz-lv'));
  function tick() {      // 단이 하나씩 내려앉는다: 줄이 떠오른 뒤 0.8초 동안 레벨이 1 까지 센다 (조용한 연출이면 바로 1)
    var t = (performance.now() - t0) / 1000;
    els.forEach(function (el, i) { var st = b0 + i * 0.3 + 0.3, k = calm ? 1 : Math.max(0, Math.min(1, (t - st) / 0.8)), L0 = +el.dataset.l0, L = Math.max(1, Math.round(L0 - (L0 - 1) * k));
      if (el.dataset.now !== String(L)) { el.dataset.now = String(L); el.textContent = lv(L); if (L === 1) { el.classList.add('one'); if (!calm && DS.ui.A) DS.ui.A('tap'); } } });
    if (!calm && t < end && o.isConnected) raf = requestAnimationFrame(tick);
  }
  tick();
  var next = o.querySelector('.pz-go'), clearWheel, timer;
  function ready() {
    if (!o.isConnected) return;
    next.disabled = false;
    if (prize && prize === DS.genWheel.last(s)) clearWheel = DS.genWheel.show(o, prize, calm);
  }
  next.disabled = !calm;
  if (calm) ready(); else timer = setTimeout(ready, end * 1000);
  o.addEventListener('click', function (e) { if (!e.target.closest('[data-pzgo]') || e.target.closest('[data-pzgo]').disabled) return; cancelAnimationFrame(raf); if (DS.ui.A) DS.ui.A('ok'); o.close(); });
  o.onclose = function () { clearTimeout(timer); cancelAnimationFrame(raf); if (clearWheel) clearWheel(); if (done) done(); };
  return o;
};

DS.egPartyRow = function (s) {
  s = s || sv(); if (!DS.egOn(s)) return '';
  var e = E(s), act = DS.egActive(s), last = e.hist[e.hist.length - 1];
  if (e.pass) return '<div class="row lgentry egrow"><div class="tx"><b>' + e.gen + '대째, ' + esc(DS.egYW(s)) + '</b><small>가주 ' + esc(DS.heroCall(s)) + '</small></div><button class="btn small gold" data-eg="pass">평화의 창</button></div>';
  var title = act ? e.gen + '대째의 장 <i class="own">' + DS.egDone(s) + ' / ' + DS.SCENARIOS.length + '</i>' : (last ? last.g : 1) + '대째의 장을 마쳤다';
  var sub = '가주 ' + esc(DS.heroCall(s)) + (act ? ', 32화에서 이기면 이번 장을 마친다' : last ? ', ' + hms(last.t) + ' 걸림' : ', 다음 세대가 가문을 이을 차례다');
  var prize = DS.genWheel.last(s);
  if (prize) sub += ' · ' + DS.genWheel.caption(prize);
  return '<div class="row lgentry egrow"><div class="tx"><b>' + title + '</b><small>' + sub + '</small></div>' + (act ? '' : '<button class="btn small gold" data-eg="start">다음 세대의 장</button>') + '</div>';
};

DS.egQuest = function (s) {
  s = s || sv(); if (!DS.egOn(s) || DS.egActive(s)) return null;
  return (E(s).gen + 1) + '대째의 장을 열 수 있다';
};

var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var eg = out && out.eg, next = cb;
  if (eg && eg.done) next = function () { trace('close', eg.g); U.story(DS.egCloseLines(eg.g, sv()), cb, '한빛탑 문 앞', { shot: { id: 33, gen: eg.g, dawn: DS.egDawn(sv()) } }); };
  var r = sr0(s, out, next);
  if (eg) { var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], ft = box && box.querySelector('.rfoot');
    if (ft) { ft.insertAdjacentHTML('afterbegin', '<p class="egres' + (s.r2 ? ' r2res' : '') + '">' + eg.g + '대째 · ' + (s.r2 ? '두 번째 길' : '아는 길') + ', <b class="num">' + eg.n + '</b> / ' + eg.of + (eg.done ? '판 승리 · 장을 마쳤다' : '') + '</p>');
      var nl = eg.done && ft.querySelector('.nextl'); if (nl) nl.innerHTML = '<i>다음</i>' + esc((eg.g + 1) + '대째의 장은 부대 탭에서 원할 때 연다'); } }
  return r;
};

var og0 = DS.openGate;
if (og0) DS.openGate = function (s, lock) {
  var r = og0(s, lock);
  if (s && s.gen) { var ov = document.querySelectorAll('.ov .sheet'), sh = ov[ov.length - 1], h3 = sh && sh.querySelector('header h3'); if (h3) h3.insertAdjacentHTML('beforeend', ' <small class="eggate">, ' + s.gen + '대째의 장</small>'); }
  return r;
};

var st0 = DS.startScenario;
if (st0) DS.startScenario = function (s) {
  var S = sv();
  if (S && DS.egPassOn(S)) { U.toast('평화의 창을 먼저 닫아야 합니다'); DS.egPassOpen(S); return; }
  var k = s && s.gen ? 'gen' + s.gen + '_' + s.id : null;
  if (k && S && !S.seen[k] && s.intro && s.intro.length) { S.seen[k] = 1; if (s.mem) { S.seen['mem' + s.gen + '_' + s.id] = 1; trace('mem', s.id + ':' + s.mem); } U.story(s.intro, function () { st0(s); }, s.name, { shot:{id:s.id, gen:s.gen, after:false} }); return; }
  return st0(s);
};

var rc0 = DS.showRecord;
if (rc0) DS.showRecord = function (cb, ending) {
  var S = sv();
  if (!ending || !S || !DS.egOn(S) || E(S).intro) return rc0(cb, ending);
  return rc0(function () { E(S).intro = 1; U.persist(); DS.egIntro(cb); }, ending);
};
function P_(t, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(t) + '</p>'; }
function linesHtml(L, cls) {
  return (L || []).map(function (l) {
    if (l && typeof l === 'object') return '<div class="egw' + (cls ? ' ' + cls : '') + '"><b>' + esc(l.w) + '</b><span>' + l.t.map(esc).join('<br>') + '</span></div>';
    return P_(l, cls);
  }).join('');
}
DS.egIntro = function (cb) {
  var L = DS.egIntroLines(), S = sv(), fight = G.sim;
  var home = G.ending && G.scn && S && DS.ZONES[S.town] && DS.ZONES[S.town].town;
  var o = U.overlay('<div class="result egcard"><p class="eyebrow">엔딩 이후</p><h2>다음 세대</h2>' + linesHtml(L) +
    P_(DS.egT1('introNote', {}) || '부대 탭 맨 위에서 연다. 서두를 것은 없다.', 'dim') +
    (home ? '<button class="btn gold wide" data-eg-home>마을에서 준비하기</button>' : '') +
    '<button class="btn wide' + (home ? '' : ' gold') + '" data-close>' + (home ? '들판으로 돌아가기' : '계속') + '</button></div>', 'modal center');
  if (home) o.querySelector('[data-eg-home]').addEventListener('click', function () {
    if (S !== sv() || G.sim !== fight || !G.ending || !o.isConnected) return;

    G.ret = { zone: S.town, pos: null }; U.A('tap'); o.close();
  });
  o.onclose = function () { if (cb) cb(); };
  return o;
};

function confirmHtml(S) {
  var F = DS.egForecast(S), sky = DS.egDawnGoal(S), g = E(S).gen + 1, T = DS.egT, h = '', f = F.flag;
  var sec = function (head, body) { return '<div class="egsec"><h5>' + esc(head) + '</h5>' + linesHtml(body, 'in') + '</div>'; };
  if (DS.standConfirm) { var scf = DS.standConfirm(S); h += sec(scf.h, scf.L); }      // 2.8: 먼저 마지막 물결
  var fl = T('confirm.flag.' + f.k, { a: f.who, b: f.kid }); if (f.late) fl = fl.concat(T('confirm.flag.late', { a: f.who }));
  h += sec(DS.egT1('confirm.flagH'), fl);
  var lv = F.leave.slice(0, 3).map(function (x) { return x.name + (x.role === 'head' ? DS.egT1('confirm.leave.head') : ''); }).join(', ');
  if (F.leave.length > 3) lv += fill(txt('confirm.leave.more'), { k: numN(F.leave.length - 3) });
  h += sec(DS.egT1('confirm.leaveH'), F.leave.length ? [lv] : T('confirm.leave.none', {}));
  if (F.grow.length) h += sec(DS.egT1('confirm.growH'), [F.grow.map(function (x) { return x.name; }).join(', ')]);
  h += sec(DS.PEACE_TXT.cH, DS.PEACE_TXT.cL);      // 2.7.1: 스무 해의 평화 — 모두 1레벨로
  h += sec(g + '대 새 출발 룰렛', ['평화가 끝나면 한 번 돌아요. 당첨 금액의 ' + g + '배를 받아요.', DS.genWheel.odds]);
  return '<div class="result egcard egconf"><p class="eyebrow">' + esc(DS.egT1('confirm.eyebrow', { n: g })) + '</p><h2>' + esc(DS.egT1('confirm.title')) + '</h2>' + P_(DS.egT1('confirm.lead')) + h + P_(sky.title + '. ' + sky.text, 'dim') + P_(DS.egT1('confirm.tail'), 'dim') +
    '<button class="btn gold wide" id="egYes">' + esc(DS.egT1('confirm.yes')) + '</button><button class="btn wide" data-close>' + esc(DS.egT1('confirm.no')) + '</button></div>';
}
DS.egOpenStart = function (parent) {
  var S = sv(), can = DS.egCanStart(S);
  if (!can.ok) { U.A('cancel'); U.toast(can.why, 3000); return null; }
  var o = U.overlay(confirmHtml(S), 'modal center egov'); trace('open', 'confirm');
  o.querySelector('#egYes').addEventListener('click', function () {
    if (DS.standGo) { trace('press', 'confirm'); U.A('ok'); o.close(); if (parent && parent.close) parent.close(); DS.standGo(S); return; }      // 2.8: 먼저 마지막 물결 (stand.js), 그 끝에 창이 열린다
    var r = DS.egStart(S); if (!r) { U.A('cancel'); o.close(); return; }
    trace('press', 'confirm');
    U.A('ok'); o.close(); if (parent && parent.close) parent.close();
    U.persist();
    DS.egPassOpen(S);
  });
  return o;
};

var LOCK = 900, STEP = 700;

function egRowH(name, bits, tail) { return '<span class="egrh"><b class="egn">' + esc(name) + '</b>' + (bits || []).filter(function (v) { return v !== '' && v != null; }).map(function (v) { return '<i class="egt">' + esc(String(v)) + '</i>'; }).join('') + (tail ? '<small class="egtl">' + esc(tail) + '</small>' : '') + '</span>'; }
DS.egPassOpen = function (S) {
  S = S || sv(); var e = E(S); if (!e.pass) return null;
  var old = document.querySelector('.ov.egpass'); if (old) return old;
  var o = U.overlay('<div class="egp"><header class="egph"></header><div class="egclock"><b class="egyear"></b><span class="egbar"><i></i></span></div><div class="egpl"></div><div class="egpp"></div></div>', 'modal egpass'); trace('open', 'pass');
  var box = o.querySelector('.egp'), list = o.querySelector('.egpl'), pane = o.querySelector('.egpp'), tm = null, shownAt = 0, ui = { more: false, picks: {}, open: false, bury: -1, step: '', res: null, kid: null };
  function head() {
    var ps = e.pass || { y0: yr(S) }, y0 = ps.y0 || yr(S);
    o.querySelector('.egph').innerHTML = '<p class="egey">' + String(DS.egT1('pass.top', { n: e.gen, y0: y0, y1: y0 + DS.egYears(S) })).split(/,\s*/).map(function (x) { return '<i>' + esc(x) + '</i>'; }).join('') + '</p><h2>' + esc(DS.egT1('pass.title')) + '</h2>' + P_(DS.egT1('pass.who', { a: DS.heroCall(S) }), 'dim');
  }
  function lineHtml(l, anim) { return '<div class="egy' + (anim ? ' in' : '') + '"><b>' + esc(l.y + '년') + '</b><span>' + l.t.map(esc).join('<br>') + '</span></div>'; }
  function redrawLines() { if (YR) { YR.redraw(); return; } list.innerHTML = ((e.pass && e.pass.L) || []).map(lineHtml).join(''); }
  function addLines(ls) { if (YR) { YR.lines(ls); yearTick(ls); return; } (ls || []).forEach(function (l, i) { list.insertAdjacentHTML('beforeend', lineHtml(l, true)); var el = list.lastElementChild; if (el) el.style.animationDelay = (i * 0.18) + 's'; }); yearTick(ls); }

  function yearTick(ls) { var last = ls && ls.length ? ls[ls.length - 1] : null, yb = o.querySelector('.egyear'); if (!last || !yb) return; yb.textContent = last.y + '년'; yb.classList.remove('tick'); void yb.offsetWidth; yb.classList.add('tick'); var bar = o.querySelector('.egbar i'), ps = e.pass || {}, y0 = ps.y0 || yr(S); if (bar) bar.style.width = Math.max(0, Math.min(100, (last.y - y0) / DS.egYears(S) * 100)) + '%'; }
  function scrollEnd() {
    var go = function () { if (list) list.scrollTo ? list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' }) : (list.scrollTop = list.scrollHeight); if (pane && pane.firstElementChild) { var sb = o.querySelector('.sheet'); if (sb) sb.scrollTop = sb.scrollHeight; } };
    go(); setTimeout(go, 220);
  }
  function lockBtns() { shownAt = performance.now(); var bs = pane.querySelectorAll('[data-lk]'); bs.forEach(function (b) { b.disabled = true; }); setTimeout(function () { bs.forEach(function (b) { if (b.isConnected) b.disabled = false; }); }, LOCK); }
  function locked() { return performance.now() - shownAt < LOCK; }
  function persist() { try { U.persist(); } catch (x) {} }

  function stopHtml(st) {
    var T = DS.egT, h = '<div class="egstop"><p class="egyl">' + esc(st.y + '년') + '</p>';
    if (st.t === 'head') {
      h += linesHtml(T('pass.head.died', { a: st.name }).concat(st.age != null ? T('pass.seat.age', { age: st.age }) : []));
      if (st.cord) h += linesHtml(T('pass.head.cord', { b: st.cord }));
      else if (st.kid) h += linesHtml(T('pass.head.nocord', { a: st.name, b: nm(S, st.kid.id) }));
      else h += linesHtml(T('pass.head.nokid', { a: st.name }));
      h += '<h5>' + esc(DS.egT1('pass.head.ask')) + '</h5>';
    } else {
      h += linesHtml(T('pass.seat.died', { a: st.name, f: st.f }).concat(st.age != null ? T('pass.seat.age', { age: st.age }) : []));
      h += '<h5>' + esc(DS.egT1('pass.seat.ask', { f: st.f })) + '</h5>';
    }
    var main = st.heirs.filter(function (x) { return x.main; }), rest = st.heirs.filter(function (x) { return !x.main; });
    if (!main.some(function (x) { return !x.young; })) { main = main.concat(rest); rest = []; }      // 고를 수 있는 자식이 없으면 「다른 이」를 펼쳐 둔다
    var row = function (x) {
      var bits = [x.rel, x.young ? '' : x.age != null ? x.age : ''];
      if (x.back) bits = [DS.egT1('pass.seat.back')];
      var tail = x.young ? DS.egT1('pass.seat.young', { k: numA(x.inY || 1) }) : x.cord ? DS.egT1('pass.head.cordTag') : x.soon ? DS.egT1('pass.seat.soon') : '';
      return '<button class="egrowb' + (x.young ? ' dim' : '') + '"' + (x.young ? ' disabled data-young="1"' : ' data-lk="1" data-heir="' + x.i + '"') + '>' + egRowH(x.name, bits, tail) + '</button>';
    };
    h += main.map(row).join('');
    if (rest.length) h += ui.more ? rest.map(row).join('') : '<button class="egrowb egmore" data-more="1">' + esc(DS.egT1('pass.seat.other')) + '</button>';
    return h + '</div>';
  }
  function showStop(st) { ui.stop = st; pane.innerHTML = stopHtml(st); U.hydrate && U.hydrate(pane); lockBtns(); scrollEnd(); trace('face', st.t); }
  function step() {
    clearTimeout(tm); tm = null;
    if (!o.isConnected) return;
    if (!e.pass) { finish(); return; }
    var f = e.pass.f;
    if (f === 'years') {
      var r = DS.egYear(S); if (YR) YR.note(r); persist();
      if (!r) return;
      if (YR) { YR.year(r, function (ms) { if (!o.isConnected) return; scrollEnd(); if (r.stop) { showStop(r.stop); return; } if (r.done) { step(); return; } pane.innerHTML = ''; tm = setTimeout(step, ms); }); return; }      // 2.16.0 세월 (years.js): 그해의 장면 · 썰이 끝난 뒤에 다음 해로
      addLines(r.lines); scrollEnd();
      if (r.stop) { showStop(r.stop); return; }
      if (r.done) { step(); return; }
      pane.innerHTML = '';
      tm = setTimeout(step, STEP); return;
    }
    if (YR && YR.sumDue()) { YR.summary(step); return; }      // 2.16.0: 끝의 돌아보기 (한 번)
    if (f === 'keep') { DS.egKeep(S); persist(); step(); return; }
    if (f === 'hand') { handFace(); return; }
    if (f === 'call') { finish(); return; }
  }

  function handFace() {
    var ho = DS.egHandOpts(S), T = DS.egT, hp = heroP(S), a = hp ? nm(S, hp.id) : S.name, y = yr(S);
    if (!ho.length) { e.pass.f = 'call'; persist(); step(); return; }
    var h = '<div class="egface eghand"><p class="egyl">' + esc(DS.egT1('hand.when', { y: y })) + '</p>';
    if (ho.length > 1 && ui.kid == null) {
      h += linesHtml(T('hand.grey', { a: a })) + '<h5>' + esc(DS.egT1('hand.ask')) + '</h5>' + ho.map(function (x) { return '<button class="egrowb" data-lk="1" data-hkid="' + x.mid + '">' + egRowH(x.name, [x.rel, x.age]) + '</button>'; }).join('');
      pane.innerHTML = h + '</div>'; lockBtns(); scrollEnd(); trace('face', 'hand'); return;
    }
    var kid = ui.kid != null ? ho.filter(function (x) { return x.mid === ui.kid; })[0] || ho[0] : ho[0];
    var r = DS.egHand(S, kid.mid); persist(); trace('press', 'hand');
    if (!r) { e.pass.f = 'call'; persist(); step(); return; }
    h += linesHtml(T('hand.tie', { a: r.a, b: r.b })) + linesHtml(T('hand.say', { a: r.a }, r.seed * 7).map(function (l) { return typeof l === 'object' ? l : { w: r.a, t: [l] }; })) + linesHtml(T('hand.done', { a: r.a, b: r.b, c: r.c }));
    h += '<button class="btn gold wide" data-lk="1" data-go="call">' + esc(DS.egT1('hand.go')) + '</button>';
    pane.innerHTML = h + '</div>'; lockBtns(); scrollEnd(); head(); trace('face', 'handScene');
  }
  function finish() {
    clearTimeout(tm);
    var r = DS.egClose(S); persist(); trace('close', 'pass');
    o.close();
    var go = function () { if (DS.enterZone) DS.enterZone(S.town, null, null); };
    if (r && r.peace && DS.egPeaceShow) DS.egPeaceShow(S, r.peace, go, r); else go();      // 2.7.1: 스무 해의 평화 연출
    return r;
  }
  o.addEventListener('click', function (ev) {
    var t = ev.target, b = t.closest && t.closest('button');
    if (!b) { if (YR && YR.tap()) return; if (e.pass && e.pass.f === 'years' && tm) { trace('ff'); step(); } return; }
    if (b.dataset.yr) { if (YR) YR.btn(b); return; }
    if (b.dataset.more) { U.A('tap'); ui.more = true; if (ui.stop) { pane.innerHTML = stopHtml(ui.stop); scrollEnd(); } return; }
    if (b.dataset.heir != null) {
      if (locked() || b.disabled) return;
      var st = ui.stop, h = st && st.heirs.filter(function (x) { return String(x.i) === b.dataset.heir; })[0]; if (!h) return;
      var r = DS.egSeat(S, st.ch, h);
      if (!r) { U.A('cancel'); U.toast('정할 수 없다. 다른 이를 고른다'); var ns = DS.egStop(S); if (ns) showStop(ns); return; }
      U.A('level'); trace('press', 'seat'); persist(); ui.stop = null; ui.more = false;
      addLines([{ y: r.y, t: r.t }]); head(); pane.innerHTML = ''; step(); return;
    }
    if (b.dataset.hkid) { if (locked()) return; U.A('tap'); ui.kid = +b.dataset.hkid; trace('press', 'hkid'); handFace(); return; }
    if (b.dataset.go === 'call') { if (locked()) return; U.A('tap'); trace('press', 'handGo'); step(); return; }
  });
  var YR = DS.yrAttach ? DS.yrAttach(S, o, { persist: persist, scroll: scrollEnd, trace: trace, kick: function () { if (e.pass && e.pass.f === 'years' && tm) step(); } }) : null;      // 2.16.0 세월: 머리 · 장면 · 썰 (조용한 시험에서는 붙지 않는다 — 창은 옛 모습 그대로)
  head(); redrawLines(); if (!YR) yearTick((e.pass && e.pass.L || []).slice(-1)); scrollEnd();
  var st0 = e.pass.f === 'years' ? DS.egStop(S) : null;
  if (st0) showStop(st0); else setTimeout(step, e.pass.f === 'years' ? STEP : 0);
  o.onclose = function () { clearTimeout(tm); if (YR) YR.free(); };
  return o;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-eg]'); if (!b) return;
  if (b.dataset.eg === 'finish') {
    var S = sv(), g = +b.dataset.gen;
    if (!DS.egFinishSaved(S, g)) { U.toast(S.chPend ? '먼저 갈림길에서 답을 골라 주세요.' : '싸움을 마치고 다시 열어 주세요.'); return; }
    U.persist();
    var menu = b.closest('.ov'); if (menu && menu.close) menu.close();
    U.story(DS.egCloseLines(g, S), function () { DS.openMenu('party'); }, '한빛탑 문 앞', { shot: { id: 33, gen: g, dawn: DS.egDawn(S) } });
    return;
  }
  if (b.dataset.eg === 'start') { U.A('tap'); DS.egOpenStart(b.closest('.ov')); }
  else if (b.dataset.eg === 'pass') { U.A('tap'); var o = b.closest('.ov'); if (o && o.close) o.close(); DS.egPassOpen(sv()); }
});
})();









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.YR_TALES = [

  ['f', 'a=adult b=other', '{a}{이가} {b}의 장화를 신고 나갔다. 저녁까지 아무도 몰랐다.'],
  ['f', 'a=adult', '{a}{이가} 낮잠을 자다 훈련을 통째로 놓쳤다. 꿈에서는 열심히 했다고 한다.'],
  ['f', 'a=lord', '{a}{이가} 장부를 거꾸로 들고 한참을 읽었다. 다들 모른 척했다.', 2],
  ['f', 'a=adult', '{a}{이가} 선대 단톡방에 글을 잘못 올렸다. 지우는 법을 아무도 모른다.', 2],
  ['f', 'a=head', '{a}{이가} {h} 깃발을 빨았는데 물이 빠졌다. 올해는 연한 색으로 간다.'],
  ['f', 'a=adult b=other', '{a}{과와} {b}{이가} 누가 더 오래 숨을 참나 겨루었다. 둘 다 졌다.'],
  ['f', 'a=adult se=1', '{a}{이가} 더위를 못 이겨 우물에 들어갔다. 물 길으러 온 줄이 길어졌다.'],
  ['f', 'a=adult se=3', '{a}{이가} 눈사람을 만들어 보초 자리에 세웠다. 아침까지 아무도 눈치채지 못했다.'],
  ['f', 'a=adult se=2', '{a}{이가} 낙엽을 쓸다 말고 낙엽 위에서 잠들었다. 바람이 이불을 덮어 주었다.'],
  ['f', 'a=adult b=other se=0', '{a}{이가} 꽃가루에 재채기를 서른 번 했다. 옆에서 {b}{이가} 세어 주었다.'],
  ['f', 'a=adult b=other', '{a}{이가} {b}의 이름을 석 달째 잘못 부른다. {b}{은는} 이제 그 이름에 대답한다.', 2],
  ['f', 'a=elder', '{a}{이가} 「나 때는」으로 시작한 이야기가 해 질 때 끝났다. 듣던 이는 절반이 잠들었다.'],
  ['f', 'a=adult', '{a}{이가} 현상금 게시판에서 제 얼굴을 보았다. 누가 장난으로 그려 붙인 것이었다.'],
  ['f', 'a=adult', '{a}{이가} 새 투구를 마련했다. 머리가 들어가지 않아 화분으로 쓴다.'],
  ['f', 'a=adult', '{a}{이가} 길을 잃었다. 막사에서 영웅관까지 가는 길이었다.'],
  ['f', 'a=adult b=other', '{a}{이가} {b}에게 요리를 배웠다. 둘 다 사흘을 앓았다.'],
  ['f', 'a=lord', '{a}{이가} 긴 연설을 준비했다. 첫 줄에서 다들 박수를 쳐서 뒤는 읽지 못했다.'],
  ['f', 'a=adult+m+hum', '{a}{이가} 수염을 길렀다. 닷새 만에 깎았다. 아무도 묻지 않았다.'],
  ['f', 'a=adult+nl', '{a}{이가} 영웅관 앞에서 모집권을 주웠다. 주인이 맹주라서 돌려주었다.'],
  ['f', 'a=adult', '{a}{이가} 금고 앞에서 하루를 보냈다. 비밀번호는 끝내 못 맞혔다. 제 금고였다.'],
  ['f', 'a=adult b=other', '{a}{이가} 보초를 서다 {b}{을를} 도둑으로 알고 붙잡았다. {b}{은는} 뒷간에 가던 길이었다.'],
  ['f', 'a=adult', '{a}{이가} 빨래를 널다가 깃발까지 널었다. 온 마을이 무슨 신호인지 궁금해했다.'],
  ['f', 'a=head', '{a}{이가} {h} 가훈을 새로 지었다. 너무 길어서 아무도 못 외운다. 지은 이도 못 외운다.'],
  ['f', 'a=adult', '{a}{이가} 장날에 속아서 「전설의 돌」을 사 왔다. 그냥 돌이었다. 지금은 문을 괴는 데 쓴다.'],
  ['f', 'a=adult b=other+hum', '{a}{이가} {b}의 머리를 깎아 주었다. {b}{은는} 한 달 동안 투구를 벗지 않았다.'],
  ['f', 'a=lord b=other', '{a}{이가} {b}에게 보수 대신 칭찬을 주었다. {b}{은는} 칭찬을 장부에 적어 달라고 했다.', 2],
  ['f', 'a=adult', '{a}{이가} 닭을 잡으러 나갔다가 닭에게 쫓겨 들어왔다. 저녁은 나물이었다.'],
  ['f', 'a=bar', '막사의 {a}{이가} 심심해서 막사 지붕의 기와를 세었다. 세 번 세었는데 세 번 다 달랐다.'],
  ['f', 'a=adult', '{a}{이가} 십 년 묵은 빚을 받으러 갔다가 밥을 얻어먹고 그냥 왔다.'],
  ['f', 'a=adult b=other', '{a}{과와} {b}{이가} 팔씨름을 했다. 탁자가 먼저 졌다.'],

  ['f', 'a=adult+t:swift', '{a}{이가} 달리기 시합에서 이겼다. 상품은 달리기 한 번 더였다.'],
  ['f', 'a=adult+t:keen', '{a}{이가} 금고 비밀번호를 세 번 만에 맞혔다. 그날로 번호가 바뀌었다.'],
  ['f', 'a=adult+hum+t:tough', '{a}{이가} 감기에 걸렸다. 태어나 처음이라며 다들 구경을 왔다.'],
  ['f', 'a=adult+t:deadeye', '{a}{이가} 날아가는 파리를 젓가락으로 잡았다. 그 젓가락은 이제 아무도 안 쓴다.'],
  ['f', 'a=adult+t:brave', '{a}{이가} 밤에 혼자 뒷간에 못 간다는 것이 알려졌다. 싸움터에서는 맨 앞에 서던 사람이다.', 2],
  ['w', 'a=adult+t:medic', '{a}{이가} 체한 사람의 손을 따 주었다. 줄이 막사 밖까지 섰다.'],
  ['f', 'a=adult+t:guard', '{a}{이가} 문 앞에 서서 졸았다. 그래도 아무도 지나가지 못했다.'],
  ['f', 'a=adult+t:survivor', '{a}{이가} 지붕에서 떨어졌는데 멀쩡했다. 지붕만 다시 고쳤다.'],
  ['e', 'a=adult+t:ward', '{a}{은는} 귀신이 무섭지 않다고 한다. 귀신 쪽에서 피해 다닌다는 말이 있다.'],
  ['f', 'a=adult+q:glutton', '{a}{이가} 잔치 음식을 혼자 반이나 먹었다. 남은 반은 싸 갔다.'],
  ['f', 'a=adult+nl+q:glutton', '{a}{이가} 밥을 먹다 수저를 놓았다. 큰일이 난 줄 알고 맹주까지 달려왔다.', 2],
  ['f', 'a=adult+q:loud', '{a}의 잠꼬대가 옆 막사까지 들렸다. 「보수 올려 달라」는 말이었다.'],
  ['f', 'a=adult+q:loud', '{a}{이가} 비밀이라며 작게 말했다. 마을 끝까지 들렸다.'],
  ['f', 'a=grown+q:gambler b=other+grown', '{a}{이가} {b}{과와} 내기 장기를 두다 장화까지 걸었다. 맨발로 돌아왔다.'],
  ['f', 'a=grown+q:gambler', '{a}{이가} 모집권 뽑기에 한 해 보수를 다 걸었다. 일반 등급만 열 번 나왔다.', 2],
  ['f', 'a=adult+q:careful', '{a}{은는} 다리를 건널 때마다 두드려 본다. 올해 다리 하나가 정말로 무너졌다.'],
  ['f', 'a=adult+q:reckless', '{a}{이가} 말리는 손을 뿌리치고 벌집을 건드렸다. 사흘 동안 얼굴이 두 배였다.'],
  ['f', 'a=adult+q:heavy', '{a}{이가} 문을 살짝 두드렸는데 문이 떨어졌다. 대장간이 바빠졌다.'],
  ['f', 'a=adult+q:fleet', '{a}{이가} 심부름을 너무 빨리 다녀와서 한 번 더 갔다.'],
  ['w', 'a=adult+q:nurse', '{a}{이가} 다친 참새를 고쳐 보냈다. 참새가 친구들을 데려왔다.'],
  ['f', 'a=adult+q:twin', '{a}{은는} 수저도 두 벌로 먹는다. 밥이 남아나지 않는다.'],
  ['f', 'a=adult+q:reach', '{a}{이가} 앉은 채로 건너편 반찬을 집었다. 다들 접시를 당겨 앉았다.'],
  ['f', 'a=adult+q:holy', '{a}{이가} 칼에 바를 성수를 목이 말라 다 마셨다. 맛은 그냥 물이라고 한다.'],
  ['f', 'a=adult+q:ember', '{a}{이가} 뜨거운 솥을 맨손으로 옮겼다. 불가마 출신은 다르다고들 했다.'],
  ['f', 'a=adult+q:leech', '{a}{은는} 순대를 유난히 잘 먹는다. 다들 그럴 줄 알았다고 했다.'],
  ['f', 'a=adult+k:m_spirit', '돌 정령 {a}의 어깨에 이끼가 꼈다. 본인은 마음에 든다고 한다.'],
  ['f', 'a=adult+k:m_spirit', '{a}{이가} 한자리에 석 달을 서 있었다. 새가 어깨에 둥지를 틀어서 못 움직였다고 한다.', 2],
  ['s', 'a=adult+k:m_spirit', '돌 정령 {a}{은는} 사람들이 너무 빨리 늙는다고 했다. 이름을 외울 만하면 떠난다고 했다.', 3],
  ['f', 'a=adult+k:m_skeleton', '해골 병사 {a}{이가} 갈비뼈 하나를 잃어버렸다. 개가 물고 간 것으로 밝혀졌다.', 2],
  ['f', 'a=adult+k:m_skeleton se=3', '해골 병사 {a}{은는} 겨울에도 춥지 않다. 그래도 목도리는 두른다. 예의라고 한다.'],
  ['f', 'a=adult+k:m_merman', '머맨 {a}{이가} 목욕통에서 사흘을 나오지 않았다. 고향 생각이 났다고 한다.'],
  ['f', 'a=adult+k:m_merman se=1', '머맨 {a}{이가} 장마를 반겼다. 혼자 마당에 나가 비를 다 맞았다.'],
  ['f', 'a=adult+k:m_griffin', '그리폰 {a}{이가} 빨래를 물고 지붕에 올라갔다. 사다리가 모자랐다.'],
  ['f', 'a=adult+k:m_griffin', '그리폰 {a}의 깃털이 빠지는 철이다. 막사 베개가 모두 새것이 되었다.'],
  ['f', 'a=adult+k:m_archer', '{a}{이가} 활로 감을 따다가 이웃집 장독을 맞혔다. 한 달 치 보수가 날아갔다.'],
  ['f', 'a=adult+k:m_sister', '{a}의 기도가 길어져 저녁밥이 식었다. 그날의 기도 제목은 「따뜻한 밥」이었다.'],
  ['f', 'a=adult+k:m_templar', '{a}{이가} 갑옷을 입은 채로 낮잠을 잤다. 깨워도 소리가 안 들린다고 했다.'],
  ['f', 'a=adult+k:m_lancer', '{a}{이가} 긴 창을 들고 문을 지나다 걸렸다. 올해만 일곱 번째다.'],
  ['f', 'a=adult+k:m_pike', '{a}{이가} 창으로 빨랫줄을 받쳐 두었다. 싸움이 없는 해의 창은 그렇게 쓴다.'],
  ['f', 'a=adult+k:m_sword', '{a}{이가} 칼로 수박을 갈랐다. 반듯하게 여덟 쪽이었다. 박수가 나왔다.'],

  ['w', 'a=adult b=sp', '{a}{과와} {b}{은는} 저녁마다 같은 길을 걷는다. 올해로 신발이 세 켤레째다.'],
  ['w', 'a=adult b=sp se=3', '{a}{이가} {b}의 장갑 안에 군밤을 넣어 두었다. 겨울이면 늘 그렇게 한다.', 2],
  ['w', 'a=adult b=kid+minor', '{a}{이가} {b}{을를} 목말 태우고 깃대 꼭대기를 보여 주었다. {b}{은는} 구름을 보았다고 한다.'],
  ['w', 'a=adult b=kid+tot', '{b}{이가} 처음으로 {a}{을를} 불렀다. 그날 {a}{은는} 열 번을 더 불러 달라고 했다.', 2],
  ['w', 'a=lord b=kid+child', '{a}{이가} {b}에게 장부 쓰는 법을 가르쳤다. {b}{은는} 「받을 돈」 칸에 사탕이라고 적었다.', 3],
  ['w', 'a=elder b=kid+adult', '{a}{이가} {b}의 갑옷 끈을 고쳐 매 주었다. 손은 떨렸지만 매듭은 단단했다.', 2],
  ['w', 'a=adult b=par+old+hum', '{a}{이가} {b}의 흰머리를 뽑아 주다가 그만두었다. 다 뽑으면 남는 것이 없다.'],
  ['w', 'a=adult b=sib', '{a}{과와} {b}{은는} 어릴 적 숨겨 둔 구슬을 찾으러 갔다. 구슬은 그대로였다.'],
  ['w', 'a=adult b=sib', '{a}{이가} {b} 몫의 일까지 해 놓았다. 말은 하지 않았다. {b}{은는} 알고 있다.'],
  ['w', 'a=adult', '{a}{이가} 새로 온 이에게 제 담요를 내주었다. 자기는 깃발을 덮고 잤다.'],
  ['w', 'a=head', '{a}{이가} {h} 사람들의 이름을 깃대에 다시 새겼다. 닳은 글자가 하나도 없게 했다.'],
  ['w', 'a=adult se=0', '{a}{이가} 막사 앞에 꽃씨를 뿌렸다. 누가 뿌렸는지는 꽃이 필 때 알려졌다.'],
  ['w', 'a=adult se=2', '{a}{이가} 감을 따서 집집마다 돌렸다. 가장 좋은 것은 선대 자리에 올렸다.'],
  ['w', 'a=adult b=other se=1', '{a}{과와} {b}{이가} 밤새 반딧불이를 잡았다. 아침에 모두 놓아주었다.'],
  ['w', 'a=adult se=3', '첫눈이 왔다. {a}{이가} 제일 먼저 나가 깃대의 눈을 털었다.'],
  ['w', 'a=lord', '{a}{이가} 밤늦게 막사를 한 바퀴 돌았다. 걷어찬 이불을 일곱 번 덮어 주었다.'],
  ['w', 'a=adult b=other', '{a}{이가} 앓아누운 {b} 곁을 사흘 밤 지켰다. {b}{은는} 나아서 그 얘기를 열 번 했다.'],
  ['w', 'a=elder', '{a}{이가} 해 드는 자리에 의자를 놓았다. 아이들이 그 무릎에서 차례로 잠든다.', 2],
  ['w', 'a=adult b=kid+baby', '{a}{이가} 잠든 {b}의 손가락을 세어 보았다. 열 개였다. 또 세어 보았다.', 3],
  ['w', 'a=adult b=kid+teen', '{b}{이가} 팔씨름에서 처음으로 {a}{을를} 이겼다. {a}{은는} 지고도 웃었다.', 2],
  ['w', 'a=adult b=kid+child se=3', '{a}{과와} {b}{이가} 눈사람을 만들었다. 눈사람에게도 이름을 지어 깃대에 적었다.'],
  ['w', 'a=lord b=sp', '{a}{이가} 장부 맨 뒷장에 {b}의 이름을 적어 두었다. 「갚을 것, 많음」.', 3],
  ['w', 'a=adult', '{a}{이가} 길 잃은 아이를 집까지 데려다주었다. 돌아오는 길에는 자기가 길을 잃었다.'],
  ['w', 'a=kin', '{a}{이가} 제 보수로 떡을 돌렸다. 선대 자리에도 한 접시 놓았다.'],
  ['w', 'a=bar', '막사의 {a}{이가} 빈 가문의 깃대를 닦았다. 누가 시킨 일은 아니었다.', 2],
  ['w', 'a=adult b=other', '{a}{과와} {b}{이가} 지붕에 올라 별을 세었다. 세다가 둘 다 잠들었다.'],
  ['w', 'a=adult', '{a}{이가} 해진 깃발을 꿰매었다. 바늘 자국이 문장보다 많아졌다.'],
  ['w', 'a=adult b=par', '{a}{이가} {b}에게 처음으로 밥을 차려 주었다. {b}{은는} 짜다는 말을 하지 않았다.'],
  ['w', 'a=adult b=sp+old', '{a}{과와} {b}{은는} 이제 말없이도 반찬을 건넨다. 서로 좋아하는 것을 안다.'],
  ['w', 'a=adult b=other se=2', '{a}{이가} {b}의 몫까지 장작을 패 두었다. 겨울이 오기 전에 갚을 빚이 있었다고 한다.'],
  ['w', 'a=head b=rival', '{a}{이가} {hb}에 김장을 나누어 보냈다. 빈 독은 떡을 담아서 돌아왔다.'],
  ['w', 'a=adult b=kid+minor se=0', '{a}{과와} {b}{이가} {wild}에 꽃을 보러 갔다. {b}{은는} 돌만 주워 왔다. 주머니가 무거웠다.'],
  ['w', 'a=elder b=other+young', '{a}{이가} {b}에게 칼 가는 법을 가르쳤다. 세 번 물어도 세 번 다 처음처럼 일러 주었다.'],

  ['p', 'a=head b=rival', '{h}의 {a}{과와} {hb}의 {b}{이가} 우물 차례로 다투었다. 물은 둘 다 못 길었다.'],
  ['p', 'a=head b=rival', '{a}{이가} 잔칫상에서 {b}보다 아랫자리에 앉았다. 사흘 동안 말이 없었다.'],
  ['p', 'a=head b=rival', '{a}{이가} {hb} 깃대보다 손바닥 하나만큼 높게 깃대를 세웠다. 다음 날 {b}{이가} 손바닥 둘만큼 올렸다.', 2],
  ['p', 'a=adult b=other', '{b}{이가} {a}의 수저를 빌려 가서 돌려주지 않는다. {a}{은는} 장부에 올렸다.'],
  ['p', 'a=adult b=other', '{a}{과와} {b}{은는} 마지막 호떡 하나를 두고 해 질 때까지 서로 양보했다. 호떡은 식었다.', 2],
  ['p', 'a=adult b=sib', '{a}{과와} {b}{이가} 어릴 적 누가 먼저 걸었는지로 다투었다. 아는 사람이 아무도 없었다.'],
  ['p', 'a=adult b=other', '{a}{이가} {b}의 코 고는 소리를 장부에 적기 시작했다. 벌써 두 장이다.'],
  ['p', 'a=lord b=head', '{a}{이가} {b}에게 동전 한 닢을 덜 주었다. {b}{은는} 한 해 내내 그 얘기를 했다.'],
  ['p', 'a=adult b=sp', '{a}{과와} {b}{이가} 이불을 두고 다투었다. 이불이 둘로 늘었다. 다툼은 그대로다.'],
  ['p', 'a=adult', '{a}{이가} 보초 차례를 바꿔 달라고 열두 명에게 물었다. 열두 명이 모두 바빴다.'],
  ['p', 'a=head', '{a}{이가} {h}{이가} 열 가문 가운데 몇째인지 따져 보았다. 종이를 구겨 버렸다.'],
  ['p', 'a=adult b=other+older', '{b}{이가} {a}보다 나이가 많다는 것을 알았다. 그날부터 말을 놓았다. {a}{은는} 못 들은 척한다.'],
  ['p', 'a=adult b=other', '{a}{이가} {b}에게 빌려준 책이 냄비 받침이 되어 돌아왔다.'],
  ['p', 'a=head b=rival', '{hb}의 닭이 {h} 마당에 알을 낳았다. 알이 누구 것인지를 두고 회의가 열렸다.', 2],
  ['p', 'a=elder b=other+elder', '{a}{과와} {b}{은는} 누가 더 늙었는지로 다투었다. 둘 다 자기가 젊다고 했다.'],
  ['p', 'a=adult b=other', '{a}{이가} 좋은 자리에 수건을 놓고 갔다. {b}{이가} 그 수건을 깔고 앉았다.'],
  ['p', 'a=adult', '{a}{이가} 보수가 한 닢 모자란다고 셈을 세 번 시켰다. 한 닢이 남는 것으로 밝혀졌다. 말이 없어졌다.', 2],
  ['p', 'a=head b=rival', '{a}{이가} {b}의 인사를 못 보고 지나쳤다. 두 가문이 한 달을 서먹했다.'],
  ['p', 'a=adult b=kid+teen', '{b}{이가} 문을 닫고 들어갔다. {a}{은는} 문 앞에 밥을 두고 왔다. 그릇은 비어서 나왔다.', 2],
  ['p', 'a=adult b=other se=3', '{a}{이가} 모닥불 가장 따뜻한 자리를 {b}에게 빼앗겼다. 내년 겨울을 벼르고 있다.'],
  ['p', 'a=lord', '{a}{이가} 금고 열쇠를 숨긴 곳을 잊었다. 금고는 올해 열리지 않았다. 돈은 굳었다.'],
  ['p', 'a=adult b=other', '{a}{이가} {b}의 별명을 지었다. {b}{이가} 더 나쁜 별명으로 갚았다. 이제 둘 다 그 이름으로 불린다.'],
  ['p', 'a=adult b=sp', '{a}{이가} {b}의 생일을 잊었다. {b}{은는} {a}의 생일도 잊어 주기로 했다.'],
  ['p', 'a=adult b=other', '{a}{이가} 「한 입만」 하고 {b}의 떡을 반이나 베어 물었다. {b}{은는} 십 년을 기억할 얼굴이었다.'],
  ['p', 'a=head b=rival se=2', '{h}{과와} {hb}{이가} 감나무 가지가 누구 마당으로 넘어왔는지 다투었다. 감은 까치가 다 먹었다.'],
  ['p', 'a=adult b=other', '{a}{은는} {b}{이가} 자기보다 보수를 한 닢 더 받는 것을 알았다. 그날 훈련은 유난히 거칠었다.'],

  ['s', 'a=adult d=sp', '{a}{은는} 아직도 밥상에 {d}의 수저를 놓는다. 아무도 치우라고 하지 않는다.', 3],
  ['s', 'a=adult d=par', '{a}{이가} {d}의 낡은 장갑을 껴 보았다. 이제는 손에 맞는다.', 3],
  ['s', 'a=adult d=par', '{a}{이가} 깃대에 새긴 {d}의 이름을 손끝으로 짚었다. 글자가 조금 닳아 있었다.', 2],
  ['s', 'a=adult d=sp se=3', '{a}{이가} 혼자 첫눈을 보았다. {d}{이가} 좋아하던 것이다.', 3],
  ['s', 'a=adult d=sib', '{a}{이가} 길에서 {d}{을를} 부를 뻔했다. 뒷모습이 닮은 사람이었다.', 2],
  ['s', 'a=elder', '{a}{이가} 옛 전우들의 이름을 하나씩 불러 보았다. 대답하는 이가 줄었다.', 2],
  ['s', 'a=elder', '{a}{은는} 요즘 지는 해를 오래 본다. 까닭을 물으면 그냥 웃는다.'],
  ['s', 'a=elder b=kid+adult', '{a}{이가} {b}에게 제 칼을 물려주었다. 「이제 무겁다」고만 했다.', 2],
  ['s', 'd=any', '{d}의 빈자리에 누가 꽃을 놓고 갔다. 다음 날에는 꽃이 둘이었다.', 2],
  ['s', 'a=adult d=any', '{d}의 장화가 아직 문간에 있다. {a}{이가} 가끔 먼지를 닦는다.', 2],
  ['s', 'a=lord d=any', '{a}{이가} 장부에서 {d}의 이름을 지우지 못했다. 「줄 돈」 칸에 그대로 두었다.', 3],
  ['s', 'a=adult d=par b=kid+minor', '{b}{이가} {d}{은는} 어디 갔느냐고 물었다. {a}{은는} 단톡방에 갔다고 했다.', 3],
  ['s', 'a=elder se=2', '{a}{이가} 낙엽을 줍다가 한참 서 있었다. 「올해도 다 갔구나」 했다.'],
  ['s', 'a=grown', '{a}{이가} 옛 싸움터에 다녀왔다. 풀이 자라 아무것도 알아볼 수 없었다. 그게 좋았다고 한다.', 2],
  ['s', 'a=elder b=sp+old', '{a}{이가} {b}에게 먼저 가지 말라고 했다. {b}{은는} 차례를 지키겠다고 했다.', 3],
  ['s', 'a=bar+old', '막사의 {a}{은는} 올해도 깃발을 들지 못했다. 그래도 창날은 날마다 닦는다.', 2],
  ['s', 'a=adult d=sp', '{a}{이가} 잠결에 옆자리를 더듬었다. 그러고는 아침까지 깨어 있었다.', 3],
  ['s', 'a=adult d=any se=0', '{d}{이가} 심어 둔 꽃이 올봄에도 피었다. {a}{이가} 물을 주었다.', 2],
  ['s', 'a=elder', '{a}{이가} 깃대의 제 이름 옆 빈칸을 한참 보았다. 누가 새길지 궁금하다고 했다.', 2],
  ['s', 'a=adult d=par', '{a}{이가} 선대 단톡방에 처음으로 글을 남겼다. {d}에게 보내는 안부였다.', 3],

  ['e', 'a=adult', '{a}{이가} {dark} 쪽에서 제 이름을 부르는 소리를 들었다. 대답하지 않았다. 잘한 일이다.', 2],
  ['e', 'a=adult', '{a}{이가} 꿈에서 어스름의 문을 보았다. 문틈으로 누가 내다보고 있었다고 한다.', 2],
  ['e', 'a=adult se=3', '눈 위의 발자국이 막사 앞까지 와서 끊겼다. 돌아간 자국은 없다. {a}{이가} 보았다.', 2],
  ['e', 'a=adult', '{a}의 그림자가 하루 동안 한 박자 늦게 따라왔다. 다음 날은 괜찮았다.', 2],
  ['e', 'a=elder', '{a}{이가} 선대 단톡방에서 제 이름이 벌써 불린다고 했다. 「아직이다」 하고 대답해 두었다 한다.', 3],
  ['e', 'a=adult d=any', '{a}{이가} 보초를 서다 {d}{을를} 보았다고 한다. 손을 흔들고 갔다고 한다.', 3],
  ['e', '', '올해는 까마귀가 한 마리도 오지 않았다. 까닭은 아무도 모른다.'],
  ['e', '', '대전역 시계탑에서 기차 소리가 났다. 막차는 진작 끊겼다.', 2],
  ['e', 'a=child', '{a}{이가} 빈 의자를 보고 인사를 했다. 누구냐고 물으니 「할아버지들」이라고 했다.', 3],
  ['e', '', '막사의 초가 한꺼번에 꺼졌다. 다시 켜니 하나가 더 많았다.', 2],
  ['e', 'a=adult', '{a}{이가} 우물에서 물을 길었더니 낡은 동전이 한 닢 들어 있었다. 선대의 것이었다.'],
  ['e', 'a=lord', '{a}{이가} 금고를 열었더니 모르는 글씨의 쪽지가 있었다. 「아껴 써라.」', 3],
  ['e', 'a=adult', '{a}{이가} 꺼진 세계들 쪽 하늘이 밤새 붉었다고 했다. 다른 이는 아무도 못 보았다.'],
  ['e', 'se=2', '가을 안개가 사흘을 걷히지 않았다. 안개 속에서 누가 점호를 불렀다. 수는 맞았다.', 2],
  ['e', 'a=teen', '{a}{이가} 한빛탑 가는 길 이야기를 듣고 사흘을 혼자 못 잤다. 나흘째부터는 더 해 달라고 했다.'],
  ['e', 'a=adult', '{a}{이가} 한밤에 깃대가 혼자 우는 소리를 들었다. 바람 한 점 없는 밤이었다.'],
  ['e', 'se=3', '한겨울 밤, 빈 가문의 막사에 불이 켜져 있었다. 가 보니 아무도 없고 화로만 따뜻했다.', 2],
  ['e', 'a=adult', '{a}{이가} 거울을 닦다가 그만두었다. 거울 속의 자기가 먼저 손을 멈췄다고 한다.', 2],

  ['m', 'a=adult+mar', '악! {a} 해병이 새벽 점호에 혼자 나왔다는 것이다! 혼자서 번호를 끝까지 불렀다는 것이다!', 2],
  ['m', 'a=adult+mar', '악! {a} 해병이 국에 소금을 한 바가지 넣었다는 것이다! 기합으로 다 마셨다는 것이다!'],
  ['m', 'a=adult+mar', '악! {a} 해병이 감기에 걸렸으나 기합으로 나았다는 것이다! 옆 사람 셋이 옮았다는 것이다!', 2],
  ['m', 'a=adult+mar', '악! {a} 해병이 올해도 헤엄 시합에서 일등이라는 것이다! 나온 사람이 혼자였다는 것이다!'],
  ['m', 'a=adult+mar', '악! {a} 해병이 바다를 찾아 대청호까지 뛰었다는 것이다! 물맛을 보고서야 속은 줄 알았다는 것이다!'],
  ['m', 'a=adult+mar b=other', '악! {a} 해병이 {b}에게 기합을 가르쳤다는 것이다! {b}{은는} 사흘 동안 목이 쉬었다는 것이다!'],
  ['m', 'a=adult+mar se=3', '악! {a} 해병이 얼음을 깨고 들어가 씻었다는 것이다! 구경하던 이들이 더 떨었다는 것이다!'],
  ['m', 'a=adult+mar se=1', '악! 여름이라는 것이다! {a} 해병이 우물을 바다라고 우기며 지킨다는 것이다!'],
  ['m', 'a=adult+mar', '악! {a} 해병은 잠꼬대도 「악!」이라는 것이다! 옆자리는 늘 비어 있다는 것이다!', 2],
  ['m', 'a=elder+mar', '악! {a} 해병도 이제 무릎이 시리다는 것이다! 그래도 기합 소리는 줄지 않았다는 것이다!', 2],
  ['m', 'a=adult+mar', '악! {a} 해병이 쪽빛 깃발을 다렸다는 것이다! 주름 하나에 한 시간씩 들였다는 것이다!'],
  ['m', 'a=adult+mar b=kid+minor', '악! 꼬마 {b}{이가} 처음으로 「악!」을 외쳤다는 것이다! {a} 해병이 돌아서서 눈을 훔쳤다는 것이다!', 3],
  ['m', 'a=adult+mar', '악! {a} 해병이 장부를 썼다는 것이다! 「받을 돈, 기합으로 받음」이라고 적었다는 것이다!', 2],
  ['m', 'a=head+mar b=rival', '악! {a} 해병이 {hb}에 인사를 갔다는 것이다! 인사 소리에 그 집 닭이 사흘 알을 못 낳았다는 것이다!', 2],
  ['m', 'a=adult+mar', '악! {a} 해병이 선대 단톡방에 「악!」 한 글자만 올렸다는 것이다! 선대들이 그 뜻을 두고 사흘을 다투었다는 것이다!', 3],
  ['m', 'a=adult+mar', '악! {a} 해병은 비 오는 날을 좋아한다는 것이다! 하늘이 바다를 보내 준 날이라는 것이다!'],
  ['m', 'a=adult+mar', '악! {a} 해병이 헤엄을 가르친다고 아이들을 모았다는 것이다! 기합부터 한 시간 넣었다는 것이다!'],
  ['m', 'a=adult+mar se=0', '악! 봄이라는 것이다! {a} 해병이 꽃을 보고도 「악!」 했다는 것이다! 꽃잎이 조금 떨어졌다는 것이다!'],
  ['m', 'a=adult+mar se=2', '악! {a} 해병이 낙엽을 줄 맞춰 쓸었다는 것이다! 바람이 불자 처음부터 다시 맞췄다는 것이다!'],

  ['w', 'a=baby b=par', '갓난 {a}{이가} 밤새 울었다. {b}{은는} 싸움터가 더 조용했다고 했다.', 2],
  ['w', 'a=baby', '갓난 {a}{이가} 처음으로 웃었다. 그날 훈련은 아무도 하지 못했다.', 2],
  ['w', 'a=baby b=sib+minor', '{b}{이가} 갓난 {a}{을를} 한참 들여다보았다. 「작다」고 했다. 자기도 작다.', 3],
  ['w', 'a=tot', '{a}{이가} 첫걸음을 떼었다. 세 걸음을 걷고 깃대를 붙잡았다.', 2],
  ['f', 'a=tot', '{a}{이가} 처음 한 말은 「보수」였다. 누가 가르쳤는지 서로 미루었다.', 3],
  ['f', 'a=tot', '{a}{이가} 목검을 쥐었다. 쥐자마자 물었다. 이가 나는 철이다.'],
  ['f', 'a=tot', '{a}{이가} 맹주의 장부에 그림을 그렸다. 그 장은 그대로 두기로 했다.', 3],
  ['f', 'a=tot', '{a}{이가} 투구를 뒤집어쓰고 벗지 못했다. 대장간까지 가서야 벗었다.'],
  ['w', 'a=tot b=par', '{a}{이가} {b}의 등에 업혀 잠들었다. {b}{은는} 한 시간을 그대로 서 있었다.', 2],
  ['f', 'a=tot b=other+m+hum', '{a}{이가} {b}의 수염을 잡고 놓지 않았다. {b}{은는} 울지 않았다. 참았다고 한다.'],
  ['f', 'a=child', '{a}{이가} 선대 단톡방이 뭐냐고 물었다. 어른들은 서로 얼굴만 보았다.', 2],
  ['f', 'a=child', '{a}{이가} 닭에게 쫓겨 지붕까지 올라갔다. 내려오는 데 어른 셋이 붙었다.'],
  ['w', 'a=child', '{a}{이가} 막사 벽에 열 가문의 깃발을 그렸다. 열한 번째는 제 것이라고 했다.', 3],
  ['f', 'a=child', '{a}{이가} 빠진 이를 지붕에 던졌다. 까치가 물고 가서 한참을 따라 뛰었다.'],
  ['f', 'a=child b=other', '{a}{이가} {b}에게 「왜 어른은 낮잠을 자도 안 혼나느냐」고 물었다. {b}{은는} 대답하지 못했다.', 2],
  ['w', 'a=child se=1', '{a}{이가} 개울에서 가재를 잡았다. 이름을 지어 주고 도로 놓아주었다.'],
  ['f', 'a=child b=other se=3', '{a}{이가} 눈을 뭉쳐 {b}에게 던졌다. {b}{이가} 더 크게 뭉쳤다. 어른이 먼저 울 뻔했다.'],
  ['f', 'a=child b=sib+minor', '{a}{과와} {b}{이가} 숨바꼭질을 했다. {b}{은는} 저녁때 금고 뒤에서 자다가 나왔다.', 2],
  ['f', 'a=child', '{a}{이가} 크면 무엇이 되겠느냐는 말에 「퇴근하는 사람」이라고 했다.', 3],
  ['f', 'a=child b=par', '{a}{이가} {b}의 투구에 개구리를 넣어 두었다. 비명은 마을 끝까지 들렸다.', 2],
  ['w', 'a=child', '{a}{이가} 제 이름을 처음으로 썼다. 깃대의 글자를 보고 따라 그린 것이다.', 2],
  ['f', 'a=teen', '{a}{이가} 몰래 진짜 창을 들어 보았다. 무거워서 도로 놓았다. 내년에 다시 해 보기로 했다.'],
  ['w', 'a=teen', '{a}{이가} 키 재는 기둥에 금을 새로 그었다. 지난해보다 손바닥 하나만큼 올랐다.'],
  ['f', 'a=teen', '{a}{이가} 처음으로 보초 흉내를 냈다. 금방 잠들었다. 담요는 누가 덮어 주었다.', 2],
  ['p', 'a=teen b=par', '{a}{이가} {b}에게 대들고 뛰쳐나갔다. 한 시간 뒤에 밥 먹으러 들어왔다.', 2],
  ['w', 'a=teen', '{a}{이가} 열다섯 되는 날을 손가락으로 센다. 어른들은 그 손가락을 도로 펴 주고 싶어 한다.', 3],
  ['f', 'a=teen b=other+old', '{a}{이가} {b}의 옛 싸움 이야기에 눈이 커졌다. {b}{은는} 이야기를 세 배로 불렸다.'],
  ['f', 'a=teen+m', '{a}{이가} 목소리가 바뀌는 철이다. 기합 소리가 중간에 뒤집힌다. 다들 웃음을 참는다.', 2],
  ['w', 'a=teen b=sib+tot', '{a}{이가} {b}{을를} 업고 근린공원을 한 바퀴 돌았다. 다 큰 어른 같은 얼굴이었다.', 2],

  ['w', 'se=0', '올봄은 비가 잦았다. 방앗간 바퀴가 쉬지 않고 돌았다.'],
  ['f', 'se=1', '장마에 막사 지붕이 샜다. 엑스포코아에 양동이가 다 팔려 투구를 받쳐 뒀다.'],
  ['w', 'se=2', '가을걷이가 좋았다. 창고가 모자라 깃발 함에도 감자를 넣었다.'],
  ['w', 'se=3', '겨울이 길었다. 장작 패는 소리가 기합 소리보다 컸다.'],
  ['f', '', '영웅관에 지원자가 한 명도 오지 않은 해였다. 문 지키는 이가 뜨개질을 다 배웠다.'],
  ['w', '', '전민동 방앗간이 바퀴를 새로 달았다. 헌 바퀴는 아이들 놀이터가 되었다.'],
  ['w', '', '대화공단 대장간에 못이 남았다. 그해 근린공원에 벤치가 둘 늘었다.'],
  ['w', '', '전민동 성당 종에 금이 갔다. 소리가 조금 낮아졌는데, 다들 그쪽이 낫다고 한다.'],
  ['w', '', '어스름의 문 쪽은 올해도 조용했다. 조용한 것이 가장 큰 소식이다.', 2],
  ['f', '', '현상금 게시판에 붙은 것이 「고양이 찾음」 한 장뿐인 해였다.', 2],
  ['w', '', '갱도 어귀에 풀이 났다. 한동안 아무도 내려가지 않았다는 뜻이다.'],
  ['f', '', '선대 단톡방이 한 해 내내 조용했다. 다들 그것을 더 무서워했다.', 2],

  ['w', 'a=adult set=tree', '{a}{이가} 막사 뒤에 감나무를 심었다. 「열매는 여덟 해 뒤다」 했다.'],
  ['w', 'on=tree gap=8 alive=a', '{a}{이가} 심은 감나무에 {n} 만에 첫 감이 열렸다. 한 입 물고는 「여덟 해 더 기다리자」 했다.', 4],
  ['s', 'on=tree gap=8 gone=a', '{a}{이가} 심은 감나무에 첫 감이 열렸다. 맨 처음 것은 {a}의 자리에 올렸다.', 5],
  ['p', 'a=adult b=other set=debt', '{a}{이가} {b}에게 동전 세 닢을 꾸었다. {b}{은는} 장부에 적었다.'],
  ['f', 'on=debt gap=5 alive=ab', '{a}{이가} {b}에게 꾼 동전 세 닢을 {n} 만에 갚았다. 이자는 떡 한 접시였다.', 4],
  ['s', 'on=debt gap=2 gone=a alive=b', '{b}{이가} 장부에서 {a}의 빚 세 닢을 지웠다. 「받은 것으로 한다」고 적었다.', 5],
  ['s', 'on=debt gap=2 gone=b alive=a', '{a}{이가} {b}의 자리에 동전 세 닢을 놓았다. {n} 만에 갚은 빚이다.', 5],
  ['w', 'a=adult set=dog', '{a}{이가} 비 오는 날 강아지를 주워 왔다. 이름은 「보수」로 지었다.', 2],
  ['f', 'on=dog step=1 gap=3', '개 「보수」가 새끼 다섯을 낳았다. 이름은 「외상」부터 차례로 지었다.', 3],
  ['s', 'on=dog step=2 gap=11 alive=a', '늙은 개 「보수」가 {a}의 발치에서 잠들었다. {a}{이가} 손수 묻어 주었다.', 5],
  ['s', 'on=dog step=2 gap=11 gone=a', '늙은 개 「보수」가 {a}의 빈 의자 밑에서 잠들었다. 끝까지 그 자리였다.', 5],
  ['p', 'a=head b=rival set=feud', '{h}{과와} {hb}{이가} 담장 자리로 다투었다. 올해부터 서로 인사를 안 한다.'],
  ['p', 'on=feud step=1 gap=4', '{h}{과와} {hb}의 담장 다툼이 {n}째다. 담장은 그사이 저절로 무너졌다.', 3],
  ['w', 'on=feud step=2 gap=9', '{h}{과와} {hb}{이가} {n} 만에 화해했다. 무엇으로 다투었는지 아무도 기억하지 못했다.', 4],
  ['f', 'a=adult set=book', '{a}{이가} 연맹의 역사를 쓰기 시작했다. 첫 줄은 「처음에는 돈이 없었다」였다.', 2],
  ['f', 'on=book step=1 gap=6 alive=a', '{a}의 책이 세 권째다. 아직 첫해 이야기다.', 3],
  ['s', 'on=book gap=2 gone=a b=any', '{a}{이가} 쓰다 만 책을 {b}{이가} 이어 쓴다. 첫 줄은 그대로 두었다.', 5],
  ['w', 'a=lord+grown b=kid+baby set=jar', '{a}{이가} {b} 태어난 해의 술을 한 독 묻었다. 「이 아이 어른 되는 날 연다」 했다.', 2],
  ['f', 'on=jar grownb=1 alive=ab', '{b}{이가} 어른이 되었다. {a}{이가} 묻어 둔 술독을 열었더니 식초가 되어 있었다. 그래도 다들 한 모금씩 했다.', 5],
  ['s', 'on=jar grownb=1 gone=a alive=b', '{b}{이가} 어른이 되어, {a}{이가} 묻어 둔 술독을 열었다. 첫 잔은 {a}의 자리에 따랐다.', 6],
  ['f', 'a=child set=vow', '{a}{이가} 크면 전설이 되겠다고 했다. 아직 구구단은 삼 단까지다.', 2],
  ['f', 'on=vow growna=1 alive=a', '{a}{이가} 어른이 되었다. 전설이 되겠다던 어릴 적 장담을 다들 기억한다. 본인만 잊었다.', 4],
  ['m', 'a=adult+mar set=bottle', '악! {a} 해병이 병에 편지를 넣어 바다에 띄웠다는 것이다! 받는 이는 「바다」라고 썼다는 것이다!', 2],
  ['m', 'on=bottle gap=5 alive=a', '악! {a} 해병의 병 편지에 {n} 만에 답장이 왔다는 것이다! 「주소가 틀렸다」고 적혀 있었다는 것이다!', 5],
  ['s', 'on=bottle gap=3 gone=a', '{a} 해병이 띄운 병이 {n} 만에 돌아왔다. 답장이 들어 있었다. 「악!」 한 글자였다.', 6],
  ['e', 'set=ledger', '밤마다 깃대 밑에서 장부 넘기는 소리가 난다. 아침에 보면 장부는 덮여 있다.', 2],
  ['e', 'on=ledger gap=3', '장부 넘기는 소리의 까닭이 밝혀졌다. 선대가 아직도 받을 돈을 세고 있었다.', 4],
  ['p', 'a=adult set=spoon', '{a}{이가} 아끼던 수저를 잃어버렸다. 온 막사를 뒤졌지만 나오지 않았다.'],
  ['f', 'on=spoon gap=4 alive=a b=any', '{b}{이가} 지붕을 고치다 까치 둥지에서 수저를 찾았다. {a}{이가} {n} 전에 잃어버린 것이었다.', 4],
  ['s', 'on=spoon gap=3 gone=a', '지붕을 고치다 까치 둥지에서 {a}의 수저가 나왔다. 깃대 밑에 묻어 주었다.', 5],
  ['f', 'a=young+hum b=other+young+hum set=bet', '{a}{과와} {b}{이가} 내기를 했다. 흰머리가 먼저 나는 쪽이 떡을 산다.'],
  ['f', 'on=bet olda=1 alive=ab', '{a}{과와} {b}의 흰머리 내기가 {n} 만에 끝났다. 둘 다 머리가 하얗다. 떡값은 반씩 냈다.', 5],
  ['s', 'on=bet gap=4 gone=a alive=b', '{b}{이가} 떡을 사서 {a}의 자리에 놓았다. 흰머리 내기는 비긴 것으로 했다.', 6],
  ['s', 'on=bet gap=4 gone=b alive=a', '{a}{이가} 떡을 사서 {b}의 자리에 놓았다. 흰머리 내기는 비긴 것으로 했다.', 6],
  ['w', 'a=teen set=letter', '{a}{이가} 어른이 된 자기에게 편지를 써서 깃대 밑에 묻었다.'],
  ['w', 'on=letter gap=7 alive=a', '{a}{이가} 어릴 적 묻은 편지를 꺼냈다. 「키는 컸느냐」고 적혀 있었다. 컸다.', 5],
  ['e', 'set=crow', '밭의 허수아비가 밤사이 한 걸음 옮겨 서 있었다. 다들 바람 탓이라고 했다.', 2],
  ['e', 'on=crow step=1 gap=3', '허수아비가 또 옮겨 섰다. 해마다 한 걸음씩 막사 쪽으로 온다.', 3],
  ['f', 'on=crow step=2 gap=7 b=any', '허수아비가 {n} 만에 막사 문 앞까지 왔다. {b}{이가} 보초 명단에 올려 주었다. 그 뒤로는 움직이지 않는다.', 5],
  ['w', 'a=adult b=sp set=bench', '{a}{과와} {b}{이가} 언덕에 긴 의자를 하나 놓았다. 둘이 앉으면 꼭 맞는다.'],
  ['w', 'on=bench gap=6 alive=ab', '{a}{과와} {b}의 언덕 의자가 {n}째다. 앉는 자리만 닳아서 반들거린다.', 4],
  ['s', 'on=bench gap=2 gone=a alive=b', '{b}{은는} 요즘도 언덕 의자에 간다. 늘 한쪽에만 앉는다.', 6],
  ['s', 'on=bench gap=2 gone=b alive=a', '{a}{은는} 요즘도 언덕 의자에 간다. 늘 한쪽에만 앉는다.', 6]
];

DS.YR_TXT = {
  season: ['봄', '여름', '가을', '겨울'],
  tale: '썰', taleN: { f: '웃음', w: '따뜻함', p: '옹졸함', s: '쓸쓸함', e: '으스스함', m: '해병' },
  birthEy: '태어난 아이', deathEy: '잠든 이', adultEy: '어른이 된 아이',
  birth: ['울음소리가 막사 끝까지 들렸다. 선대 단톡방이 잠깐 조용해졌다.', '작은 주먹을 꼭 쥐고 태어났다. 벌써 무언가를 쥐고 있는 것만 같았다.', '깃대 맨 아랫줄에 새 이름이 새겨졌다. 칼끝이 여느 때보다 느렸다.',
    '첫 울음에 막사의 모두가 깼다. 아무도 화내지 않았다.', '이름을 짓는 데 하루가 꼬박 걸렸다. 선대들이 한마디씩 거들었다.', '갓난아이의 손이 깃발 끝을 잡았다. 놓지 않으려 했다.'],
  birthPa: ['{b}{은는} 아이를 안고 한참 말이 없었다. 싸움터에서도 떨지 않던 손이 떨렸다.', '{b}{이가} 아이 얼굴을 들여다보고 「나를 닮았다」고 했다. 다들 그냥 그렇다고 해 주었다.', '{b}{은는} 그날 장부를 펴지 않았다. 처음 있는 일이다.'],
  birthSe: ['꽃이 피는 철에 왔다. 온 마을이 구경을 왔다.', '더운 날이었다. 부채질하는 손이 밤새 쉬지 않았다.', '거둘 것이 많은 해에 가장 큰 것이 왔다.', '눈 오는 밤이었다. 그 방만은 누구보다 따뜻했다.'],
  birthN: ['', '첫 아이다.', '둘째다. 첫째가 제일 오래 들여다보았다.', '셋째다. 집이 좁아졌다. 아무도 싫어하지 않는다.', '넷째다. 이름 지을 글자가 모자란다.'],
  birthNote: '열다섯에 가문원이 된다',
  dLord: ['깃발이 반쯤 내려졌다. 열 가문이 한자리에 모였다.', '장부의 마지막 장은 끝까지 쓰여 있었다. 「받을 돈, 없음.」', '선대 단톡방에 새 이름이 들어갔다. 벌써 시끄럽다.', '깃대의 그 이름 위로 해가 오래 머물렀다.'],
  dHead: ['{h} 깃발이 하루 동안 반만 올랐다.', '{h} 깃대에 이름 하나가 깊게 새겨졌다.', '{h} 사람들이 말없이 깃대를 한 바퀴 돌았다.', '열 가문의 가주들이 모여 잔을 한 번 들었다.'],
  dSp: ['{b}{은는} 그 이름을 오래 불렀다.', '{b}의 옆자리가 비었다. 아무도 그 자리에 앉지 않는다.', '{b}{은는} 그날 밤 모닥불을 끄지 않았다.'],
  dKid: ['맹주 집의 아이로 태어나 끝까지 깃발 곁에 있었다.', '어릴 적 뛰놀던 마당이 그날은 조용했다.', '깃대 아랫줄의 이름이 윗줄로 올라갔다.'],
  dKidPa: ['{b}{은는} 자식을 먼저 보냈다. 그날은 아무도 말을 걸지 못했다.'],
  dOld: ['모닥불 곁에서 꾸벅 졸다가, 그대로 깨지 않았다.', '아침에 보니 깃대에 기댄 채 잠들어 있었다. 얼굴이 편안했다.', '오래 걸었다. 이제 훈수 두는 쪽으로 건너갔다.', '깃대의 제 이름을 한 번 짚어 보고, 조용히 눈을 감았다.', '마지막 날에도 제 무기를 닦아 두었다.', '자는 듯이 갔다. 이불이 반듯했다.'],
  dMar: ['악. {a} 해병이 먼저 복귀했다는 것이다. 다들 말없이 경례했다.', '악. {a} 해병은 끝까지 기합이 들어 있었다는 것이다.'],
  dTwice: ['두 번 살고, 두 번 떠났다. 이번에는 돌아오지 않는다.'],
  dKind: { m_spirit: '사람의 해로는 셀 수 없이 오래 서 있었다. 이제 돌로 돌아갔다.', m_skeleton: '오래 미뤄 둔 잠을 이제야 잔다. 흙으로 돌아갔다.', m_merman: '마지막에는 바다 쪽을 보고 있었다.', m_griffin: '날개를 접은 채 잠들었다. 깃털 하나가 바람에 남았다.' },
  left: '남은 이', none: '곁을 지킨 가족은 없었다. 가문이 대신 곁을 지켰다.',
  rel: { spouse: '짝', child: '자식', parent: '부모', sib: '형제' },
  role: { lord: '맹주', head: '가주', sp: '맹주의 짝', kid: '맹주의 아이', blood: '맹주 집안', prev: '선대 맹주', kin: '가문원', bar: '막사', back: '돌아온 이' },
  held: '{y} 동안 {w} 자리를 지켰다', heldNew: '{w} 자리에 앉은 그해였다', founder: '{h} 깃발을 처음 든 사람이다', heldPeace: '평화가 온 뒤로 {y} 동안 {h} 깃발을 지켰다',
  dWed: '{b}{과와} 혼인했다', dKids: '아이 {n}{을를} 두었다', dHeir: '{b}의 뒤를 이었다', dSucc: '{h}{을를} 맡았다', dStand: '마지막 물결을 {w} 막았다', dBack: '한 번 돌아온 사람이다', dFight: '함께한 싸움 {b} · 쓰러뜨린 적 {k}', dBornHere: '이 깃발 아래에서 태어났다',
  age: '향년 {n}', ageNow: '{n}살', tap: '누르면 넘어간다', fast: '빠르게', fastOn: '빠르게 켬', skip: '끝까지',
  cBorn: '태어난 아이', cDead: '잠든 이', cGrown: '어른이 된 아이',
  group: { die: '올해 잠든 이 {n}', adult: '올해 어른이 된 아이', elder: '머리에 서리가 내렸다' },
  sum: { ey: '{y0}년부터 {y1}년까지', title: '{yw}{이가} 흘렀다', born: '태어난 아이', grown: '어른이 된 아이', dead: '잠든 이', house: '지금의 가문', tales: '이 세월의 썰', none: '없다', vac: '빈 가문', more: '그 밖에 {n}명', go: '다음', quiet: '조용한 세월이었다. 그것이 가장 좋은 소식이다.' },
  fam: { lord: '맹주', sp: '짝', vac: '맹주 자리가 비었다' }
};
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.YR = { hold: { full: 4200, mid: 2900, row: 420, tale: 900, tale2: 500, plain: 700, min: 200, ch: 12 }, short: 0.62, fast: 0.3, guard: 280, full: 2, mid: 2, best: 3, tMax: 140, babyAge: 5 };
var TX = function () { return DS.YR_TXT || {}; };
function LP(s) { return (s && s.lin && s.lin.P) || {}; }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bat(w) { w = String(w).replace(/[」』"'\)\]\s.!?]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); }); }
DS.yrFill = fill;
function prng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seedOf(s, y, salt) { var e = s.eg || {}; return ((e.seed || 1) ^ Math.imul(y | 0, 0x9E3779B1) ^ Math.imul((e.gen || 1) + 7, 40503) ^ Math.imul(salt | 0, 0x85EBCA6B)) >>> 0; }
function hpick(a, seed) { return a && a.length ? a[(seed >>> 0) % a.length] : ''; }
function nm(s, pid) { return DS.egName ? DS.egName(s, pid) : (LP(s)[pid] || {}).n || ''; }
function calY(s) { return DS.calNow ? DS.calNow(s).yr : 0; }
function isKid(q, p) { var pa = q.pa || []; return pa.indexOf(p.id) >= 0 || !!(p.fu && pa.some(function (x) { return p.fu.indexOf(x) >= 0; })); }
function mercOf(s, id) { for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function houseN(s, cls) { return cls && DS.flagName ? DS.flagName(cls, s) : ''; }
function isMar(cls) { var C = cls && DS.CLASSES && DS.CLASSES[cls]; if (!C) return false; if (cls === 'mar') return true; var F = C.master && C.fam && DS.FAMILY && DS.FAMILY[C.fam]; return !!(F && F.members && F.members.indexOf('mar') >= 0) || cls === 'xmar'; }
function heroP(s) { var h = s.chars && s.chars[s.hero]; return h && !h.vac && !h.down && h.pid ? LP(s)[h.pid] || null : null; }


function passOf(s) { return s && s.eg && s.eg.pass ? s.eg.pass : null; }
function Y_(s, make) {
  var ps = passOf(s); if (!ps) return null;
  if (!ps.yr || typeof ps.yr !== 'object' || Array.isArray(ps.yr)) { if (!make) return null; ps.yr = { v: 1 }; }
  var y = ps.yr;
  ['B', 'G', 'T', 'u', 'ch'].forEach(function (k) { if (!Array.isArray(y[k])) y[k] = []; });
  ['dy', 'pc', 'se'].forEach(function (k) { if (!y[k] || typeof y[k] !== 'object' || Array.isArray(y[k])) y[k] = {}; });
  return y;
}
DS.yrOf = function (s) { return Y_(s, false); };

DS.yrFix = function (s) {
  try {
    var ps = passOf(s); if (!ps || ps.yr == null) return s;
    if (typeof ps.yr !== 'object' || Array.isArray(ps.yr)) { delete ps.yr; return s; }
    var y = Y_(s, false), num = function (v) { return typeof v === 'number' && isFinite(v); };
    y.B = y.B.filter(num).slice(0, 80); y.G = y.G.filter(num).slice(0, 80); y.u = y.u.filter(num).slice(-400);
    y.T = y.T.filter(function (t) { return t && typeof t === 'object' && num(t.y) && typeof t.t === 'string' && t.t.length <= 200; }).map(function (t) { return { y: Math.round(t.y), t: t.t.replace(/[<>&\u0000-\u001f]/g, ''), m: typeof t.m === 'string' ? t.m.slice(0, 1) : 'w', s: num(t.s) ? Math.max(1, Math.min(9, Math.round(t.s))) : 1, i: num(t.i) ? Math.round(t.i) : -1 }; }).slice(-DS.YR.tMax);
    y.ch = y.ch.filter(function (c) { return c && typeof c === 'object' && typeof c.k === 'string' && num(c.y); }).slice(-30);
    ['dy', 'pc', 'se', 'hd', 'hd0'].forEach(function (k) { if (y[k] == null) return; if (typeof y[k] !== 'object' || Array.isArray(y[k])) { delete y[k]; return; } for (var q in y[k]) if (!num(y[k][q])) delete y[k][q]; });
    y.fast = y.fast ? 1 : 0; y.sum = y.sum ? 1 : 0;
  } catch (x) { try { delete s.eg.pass.yr; } catch (x2) {} }
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) DS.yrFix(r); return r; };



var BEAST = { m_griffin: 1 };
function facts(s) {
  var P = LP(s), hero = s.chars && s.chars[s.hero], list = [], by = {}, hp = heroP(s), Yr = Y_(s, false) || { pc: {} };
  function push(o, ent, p) {
    var a = DS.ageOf ? DS.ageOf(s, ent) : null; o.age = a == null ? 30 : a;
    o.minor = !!(p && p.st === 'young'); if (!o.minor && o.age < 15) o.age = 15;
    var M = o.type && DS.MERCS && DS.MERCS[o.type], K = o.type && DS.AGE_KIND && DS.AGE_KIND[o.type];
    o.elder = !o.minor && !!DS.ageStage && DS.ageStage(s, ent) === 'elder';
    o.hum = !K && !(M && M.big); o.talk = !(M && M.big) && !BEAST[o.type];
    o.old = o.elder || (o.hum && o.age >= 50);
    o.sx = (p && p.sx) || ent.sx || 'm'; o.pid = p ? p.id : 0; o.sp = p && p.sp ? p.sp : 0; o.pa = p && p.pa ? p.pa.slice() : [];
    o.key = p ? 'p' + p.id : 'm' + (ent.id || 0); o.cnt = Yr.pc[o.key] || 0;
    o.mar = isMar(o.cls) || (o.role === 'bar' && (ent.cast === 'mar' || ent.nc === 'mar'));
    o.house = o.role === 'bar' ? '막사' : houseN(s, o.cls);
    list.push(o); by[o.key] = o;
  }
  if (hp && hero) { var ps = hero.ps || {}; push({ role: 'lord', cls: hero.cls, type: ps.type || '', q: ps.q || '', t: ps.t || '', name: nm(s, hp.id) }, hero, hp); }
  (s.mercs || []).forEach(function (m) {
    if (!m || !DS.MERCS[m.type]) return;
    var p = m.pid && P[m.pid] && P[m.pid].m === m.id && P[m.pid].st === 'live' ? P[m.pid] : null, ch = m.o && s.chars[m.o] ? s.chars[m.o] : null;
    var role = m.h && ch && ch.id !== s.hero ? 'head' : ch && ch.id === s.hero && !m.h && !m.sb ? 'kin' : 'bar';
    push({ role: role, cls: role === 'bar' ? '' : ch.cls, type: m.type, q: m.q || '', t: m.t || '', name: p ? nm(s, p.id) : (m.ttl || m.n || ''), mid: m.id }, m, p);
  });
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {
    var p = P[k]; if (!p || p.st !== 'young' || !p.ya) return;
    var hc = p.hx && s.chars[p.hx] ? s.chars[p.hx] : hero;
    push({ role: 'kid', cls: hc ? hc.cls : '', type: p.ya.type || '', q: '', t: '', name: nm(s, p.id) }, p, p);
  });
  list = list.filter(function (o) { return o.name && o.name !== '누군가'; });
  return { list: list, by: by, lord: hp ? by['p' + hp.id] || null : null };
}
DS.yrFacts = facts;
function sibs(a, b) { return a.key !== b.key && a.pa.length > 0 && a.pa.some(function (x) { return b.pa.indexOf(x) >= 0; }); }
function kin(a, b) { return (a.pid && b.sp === a.pid) || (b.pid && a.pa.indexOf(b.pid) >= 0) || (a.pid && b.pa.indexOf(a.pid) >= 0) || sibs(a, b); }
var STAGE = { baby: 1, tot: 1, child: 1, teen: 1, minor: 1, adult: 1, grown: 1, young: 1, old: 1, elder: 1 };
function okTok(tok, o, a) {
  switch (tok) {
    case 'adult': return !o.minor; case 'grown': return !o.minor && o.age >= 20; case 'young': return !o.minor && o.age < 30 && !o.elder; case 'old': return !o.minor && o.old; case 'elder': return o.elder;
    case 'minor': return o.minor; case 'baby': return o.minor && o.age < 1; case 'tot': return o.minor && o.age >= 1 && o.age <= 3; case 'child': return o.minor && o.age >= 4 && o.age <= 9; case 'teen': return o.minor && o.age >= 10;
    case 'lord': case 'head': case 'kin': case 'bar': return o.role === tok; case 'nl': return o.role !== 'lord';
    case 'm': case 'f': return o.sx === tok; case 'mar': return o.mar; case 'hum': return o.hum;
    case 'any': return !!a && o.key !== a.key;
    case 'sp': return !!a && !!a.pid && o.sp === a.pid; case 'kid': return !!a && !!a.pid && o.pa.indexOf(a.pid) >= 0; case 'par': return !!a && !!o.pid && a.pa.indexOf(o.pid) >= 0; case 'sib': return !!a && sibs(a, o);
    case 'other': return !!a && o.key !== a.key && !kin(a, o);
    case 'rival': return !!a && o.key !== a.key && (o.role === 'head' || o.role === 'lord') && !!o.cls && o.cls !== a.cls;
    case 'older': return !!a && o.age > a.age;
  }
  if (tok.charAt(1) === ':') { var v = tok.slice(2); return tok.charAt(0) === 'q' ? o.q === v : tok.charAt(0) === 't' ? o.t === v : tok.charAt(0) === 'k' ? o.type === v : false; }
  return false;
}
function okSel(sel, o, a) {
  var st = false, kd = false, i;
  for (i = 0; i < sel.length; i++) { if (STAGE[sel[i]]) st = true; if (sel[i].charAt(0) === 'k' && sel[i].charAt(1) === ':') kd = true; if (!okTok(sel[i], o, a)) return false; }
  if (!st && o.minor) return false;      // 따로 적지 않으면 어른만 (아이는 아이 줄에만 나온다)
  if (!kd && !o.talk && !o.minor) return false;      // 큰 짐승 · 그리폰은 제 줄에만
  return true;
}

var NEED = null;
function needs() {
  if (NEED) return NEED;
  NEED = (DS.YR_TALES || []).map(function (tp) {
    var n = { a: null, b: null, d: '', se: null, set: '', on: '', gap: 0, step: 0, alive: '', gone: '', ga: 0, gb: 0, oa: 0 };
    String(tp[1] || '').split(/\s+/).forEach(function (w) {
      var i = w.indexOf('='); if (i < 0) return; var k = w.slice(0, i), v = w.slice(i + 1);
      if (k === 'a' || k === 'b') n[k] = v.split('+'); else if (k === 'se') n.se = v.split(',').map(Number); else if (k === 'gap' || k === 'step') n[k] = +v || 0;
      else if (k === 'growna') n.ga = 1; else if (k === 'grownb') n.gb = 1; else if (k === 'olda') n.oa = 1; else if (own(n, k)) n[k] = v;
    });
    return n;
  });
  return NEED;
}
function minGap(key) { var N = needs(), g = 99; N.forEach(function (n) { if (n.on === key && !n.gone) g = Math.min(g, n.gap || 1); }); return g === 99 ? 1 : g; }

function choose(c, rnd) {
  if (!c.length) return null;
  var lo = Infinity; c.forEach(function (o) { if (o.cnt < lo) lo = o.cnt; });
  var pool = c.filter(function (o) { return o.cnt <= lo + 1; });
  return pool[Math.floor(rnd() * pool.length) % pool.length];
}
function deadList(s, y) {
  var ps = passOf(s), P = LP(s), Yr = Y_(s, false), out = [];
  ((ps && ps.dead) || []).forEach(function (pid) { var p = P[pid]; if (!p || (p.st !== 'dead')) return; var dy = Yr && Yr.dy[pid]; if (!(dy >= 1) || y - dy < 1) return; var n = nm(s, pid); if (!n || n === '누군가') return; out.push({ id: pid, name: n, pa: p.pa || [], lsp: p.lsp || 0, sx: p.sx || 'm' }); });
  return out;
}
function relDead(k, a, d, P) {
  if (k === 'any') return true; if (!a || !a.pid) return false;
  if (k === 'sp') { var ap = P[a.pid]; return !!ap && !ap.sp && ap.lsp === d.id; }
  if (k === 'par') return a.pa.indexOf(d.id) >= 0;
  if (k === 'sib') return a.pa.length > 0 && a.pa.some(function (x) { return d.pa.indexOf(x) >= 0; });
  return false;
}
function place(s, k, rnd) { var Z = DS.ZONES || {}, L = k === 'dark' ? ['mire', 'spire', 'ash'] : ['dawn', 'windy', 'stone', 'coast'], z = Z[L[Math.floor(rnd() * L.length) % L.length]]; if (k === 'town') { var t = Z[s.town || 'haemil']; return (t && t.name) || '전민동'; } return (z && z.name) || (k === 'dark' ? '저쪽 전민동' : '갑천 둔치'); }

function bind(s, i, F, D, y, se, left, rnd) {
  var tp = DS.YR_TALES[i], N = needs()[i], Yr = Y_(s, false), v = {}, who = [], a = null, b = null, d = null, c = null, P = LP(s);
  if (N.se && N.se.indexOf(se) < 0) return null;
  if (N.on) {
    for (var j = 0; j < Yr.ch.length; j++) if (Yr.ch[j].k === N.on && !Yr.ch[j].done) { c = Yr.ch[j]; break; }
    if (!c || y - c.y < (N.gap || 1)) return null;
    if (N.step === 1 ? (c.st || 0) !== 0 : (N.step === 2 ? (c.st || 0) > 1 : false)) return null;
    var la = c.a ? F.by[c.a] || null : null, lb = c.b ? F.by[c.b] || null : null;
    if (N.alive.indexOf('a') >= 0 && !la) return null; if (N.alive.indexOf('b') >= 0 && !lb) return null;
    if (N.gone.indexOf('a') >= 0 && (la || !c.a)) return null; if (N.gone.indexOf('b') >= 0 && (lb || !c.b)) return null;
    if (N.ga && !(la && !la.minor)) return null; if (N.gb && !(lb && !lb.minor)) return null;
    if (N.oa && !((la && la.old) || (lb && lb.old))) return null;
    v.a = la ? la.name : c.an || ''; v.b = lb ? lb.name : c.bn || ''; v.h = c.h || ''; v.hb = c.hb || ''; v.n = DS.standYW ? DS.standYW(y - c.y) : (y - c.y) + '년';
    if (la) who.push(la.key); if (lb) who.push(lb.key);
    if (N.b && N.b[0] === 'any') { var anyb = choose(F.list.filter(function (o) { return !o.minor && o.talk && (!la || o.key !== la.key) && o.key !== c.a; }), rnd); if (!anyb) return null; v.b = anyb.name; who.push(anyb.key); }
    if ((c.a && !v.a) || (N.alive.indexOf('b') >= 0 && !v.b)) return null;
    return { v: v, who: who, ch: c };
  }
  if (N.set) {
    if (Yr.ch.some(function (x) { return x.k === N.set; })) return null;
    if (left < minGap(N.set) + 1) return null;
  }
  if (N.d) {
    var ds = D.slice();
    if (!N.a) { d = ds.length ? ds[Math.floor(rnd() * ds.length) % ds.length] : null; if (!d) return null; }
    else {
      var pairs = [];
      F.list.forEach(function (o) { if (!okSel(N.a, o, null)) return; ds.forEach(function (x) { if (relDead(N.d, o, x, P)) pairs.push([o, x]); }); });
      if (!pairs.length) return null;
      var lo = Infinity; pairs.forEach(function (p) { if (p[0].cnt < lo) lo = p[0].cnt; }); pairs = pairs.filter(function (p) { return p[0].cnt <= lo + 1; });
      var pr = pairs[Math.floor(rnd() * pairs.length) % pairs.length]; a = pr[0]; d = pr[1];
    }
    v.d = d.name;
  }
  if (N.a && !a) {
    var ca = F.list.filter(function (o) { return okSel(N.a, o, null); });
    if (N.b) ca = ca.filter(function (o) { return F.list.some(function (x) { return okSel(N.b, x, o); }); });
    if (N.ga || N.set === 'vow') ca = ca.filter(function (o) { return 15 - o.age + 1 <= left; });
    if (N.set === 'jar') ca = ca.filter(function () { return left >= 16; });
    if (N.set === 'letter') ca = ca.filter(function () { return left >= 8; });
    a = choose(ca, rnd); if (!a) return null;
  }
  if (a) { v.a = a.name; v.h = a.house; who.push(a.key); }
  if (N.b) { b = choose(F.list.filter(function (o) { return okSel(N.b, o, a); }), rnd); if (!b) return null; v.b = b.name; v.hb = b.house; who.push(b.key); }
  if (N.set === 'bet' && a && b && Math.max(a.age, b.age) + left < 50) return null;
  v.wild = place(s, 'wild', rnd); v.dark = place(s, 'dark', rnd); v.town = place(s, 'town', rnd);
  var out = { v: v, who: who };
  if (N.set) out.set = { k: N.set, y: y, st: 0, a: a ? a.key : '', b: b ? b.key : '', an: a ? a.name : '', bn: b ? b.name : '', h: v.h || '', hb: v.hb || '' };
  return out;
}
var MOODW = { f: 1, w: 1, p: 0.9, s: 0.85, e: 0.8, m: 1.25 };

function tales(s, y, se, n, left) {
  var Yr = Y_(s, true), out = [], T = DS.YR_TALES || [], N = needs(), used = {}, D = deadList(s, y), k;
  Yr.u.forEach(function (i) { used[i] = 1; });
  for (k = 0; k < n; k++) {
    var rnd = prng(seedOf(s, y, 101 + k * 31)), F = facts(s), cand = [], sum = 0, lastM = Yr.T.length ? Yr.T[Yr.T.length - 1].m : '', mc = {};
    Yr.T.forEach(function (t) { mc[t.m] = (mc[t.m] || 0) + 1; });
    for (var i = 0; i < T.length; i++) {
      if (used[i]) continue;
      var bd = bind(s, i, F, D, y, se, left, prng(seedOf(s, y, 7000 + i * 13 + k))); if (!bd) continue;
      var nd = N[i], w = MOODW[T[i][0]] || 1;
      if (nd.on) w *= 14; else if (nd.d) w *= 3.2; else if (nd.set) w *= 1.5;
      var sel = (nd.a || []).concat(nd.b || []), spec = sel.some(function (t) { return t.charAt(1) === ':'; }), kidy = sel.some(function (t) { return t === 'baby' || t === 'tot' || t === 'child' || t === 'teen' || t === 'minor'; });
      if (spec) w *= 1.7; if (kidy) w *= 2.4; if (!nd.a && !nd.on && !nd.d) w *= 0.3;
      if (T[i][0] === lastM) w *= 0.35; w /= 1 + (mc[T[i][0]] || 0) * 0.12;
      cand.push({ i: i, bd: bd, w: w }); sum += w;
    }
    if (!cand.length) break;
    var r = rnd() * sum, pick = cand[cand.length - 1];
    for (var c = 0; c < cand.length; c++) { r -= cand[c].w; if (r <= 0) { pick = cand[c]; break; } }
    var tp = T[pick.i], text = fill(tp[2], pick.bd.v).replace(/\s+/g, ' ').trim();
    if (!text || /\{|undefined|NaN/.test(text)) { used[pick.i] = 1; continue; }
    var nd2 = N[pick.i], o = { y: y, t: text, m: tp[0], s: tp[3] || 1, i: pick.i };
    used[pick.i] = 1; Yr.u.push(pick.i);
    pick.bd.who.forEach(function (key) { Yr.pc[key] = (Yr.pc[key] || 0) + 1; });
    if (pick.bd.set) Yr.ch.push(pick.bd.set);
    if (pick.bd.ch) { if (nd2.step === 1) pick.bd.ch.st = 1; else pick.bd.ch.done = 1; }
    Yr.T.push(o); if (Yr.T.length > DS.YR.tMax) Yr.T.splice(0, Yr.T.length - DS.YR.tMax);
    out.push(o);
  }
  return out;
}

function tierOf(L) { return DS.tierOfL ? DS.tierOfL(L || 1) : 1; }
function roleOf(s, p, ev) {      // 장면의 무게: full(맹주 · 짝 · 아이 · 선대) · mid(가주 · 돌아온 이) · row
  var P = LP(s), hp = heroP(s), hid = s.hero, R = TX().role || {};
  if (p.k === 'c' && (p.seat || (ev && ev.k === 'c'))) return { r: 'lord', tier: 'full', w: R.lord };
  if (p.hand) return { r: 'prev', tier: 'full', w: R.prev };
  var lp = p.lsp ? P[p.lsp] : null;
  if (lp && ((hp && lp.id === hp.id) || (lp.k === 'c' && lp.seat === hid))) return { r: 'sp', tier: 'full', w: R.sp };
  if (hp && p.sp === hp.id) return { r: 'sp', tier: 'full', w: R.sp };
  var fb = (ev && ev.fb) || (p.d && p.d.fb) || 0;
  if (fb && s.chars[fb]) return { r: 'head', tier: hp && isKid(p, hp) ? 'full' : 'mid', w: R.head, cls: s.chars[fb].cls };
  if (hp && isKid(p, hp) && !p.ad) return { r: 'kid', tier: 'full', w: R.kid };
  if (p.hb && !p.hx && !p.ad) return { r: 'blood', tier: 'full', w: R.blood };
  if (p.rv) return { r: 'back', tier: 'mid', w: R.back };
  return { r: 'row', tier: 'row', w: '' };
}
function lastWord(s, p, left) {
  if (p.lw) return String(p.lw);
  var W = DS.LAST_WORDS || {}, seed = (DS.hash2 ? Math.floor(DS.hash2(p.id | 0, 613, 29) * 1e6) : p.id) >>> 0, P = LP(s);
  var short = function (n) { n = String(n || ''); return n && Array.from(n).length <= 4 ? n : ''; }, ok = function (t) { return t && Array.from(t).length <= 18 ? t : ''; };
  var kids = left.filter(function (x) { return x.rel === 'child'; }), sp = left.filter(function (x) { return x.rel === 'spouse'; })[0], c = [];
  if (seed % 5 < 3) {
    if (kids.length) { var kn = short((P[kids[seed % kids.length].pid] || {}).n); c.push(kn && seed % 3 ? ok(fill(hpick(W.kidN, seed), { k: kn })) : '', hpick(W.kid, seed)); }
    else if (sp) { var sn = short((P[sp.pid] || {}).n); c.push(sn && seed % 3 ? ok(fill(hpick(W.spN, seed), { sp: sn })) : '', hpick(W.sp, seed)); }
  }
  if (p.k === 'c' && W.lead && seed % 2) c.push(hpick([W.lead[2], W.lead[4], W.lead[5]].filter(Boolean), seed >> 3));
  c.push(hpick(W.elder, seed >> 2));
  for (var i = 0; i < c.length; i++) if (c[i]) return c[i];
  return '';
}
function leftOf(s, p) {      // 남은 이: 짝 · 자식 · 부모 (살아 있는 이만)
  var P = LP(s), out = [], seen = {}, live = function (q) { return q && (q.st === 'live' || q.st === 'young'); };
  function add(q, rel) { if (!live(q) || seen[q.id]) return; var n = nm(s, q.id); if (!n || n === '누군가') return; seen[q.id] = 1; out.push({ pid: q.id, name: n, rel: rel, w: (TX().rel || {})[rel] || '' }); }
  var sp = p.sp ? P[p.sp] : p.lsp ? P[p.lsp] : null; if (sp && (sp.lsp === p.id || sp.sp === p.id) && !(sp.sp && sp.sp !== p.id)) add(sp, 'spouse');
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) { if (P[k] !== p && isKid(P[k], p)) add(P[k], 'child'); });
  (p.pa || []).forEach(function (x) { add(P[x], 'parent'); });
  return out;
}
function deeds(s, p, R) {
  var T = TX(), P = LP(s), lg = (s.lin && s.lin.log) || [], out = [], wed = 0, kids = 0, heir = 0, succ = '', stand = 0, back = !!p.rv, i, N = DS.egNumN || String;
  for (i = 0; i < lg.length; i++) {
    var e = lg[i]; if (!e) continue; var x = e.x || {};
    if (e.t === 'wed' && (e.a === p.id || e.b === p.id)) wed = e.a === p.id ? e.b : e.a;
    else if (e.t === 'birth' && (x.pa || []).indexOf(p.id) >= 0) kids++;
    else if (e.t === 'heir' && e.a === p.id) heir = e.b || -1;
    else if (e.t === 'succ' && e.a === p.id) succ = x.house || '';
    else if (e.t === 'stand' && e.a === p.id) stand = Math.max(stand, +x.w || 0);
    else if ((e.t === 'revive' || e.t === 'recall') && e.a === p.id) back = true;
  }
  var okN = function (id) { var n = id > 0 && P[id] ? nm(s, id) : ''; return n && n !== '누군가' ? n : ''; };
  if (heir && okN(heir)) out.push(fill(T.dHeir, { b: okN(heir) }));
  if (succ && R.r !== 'lord') out.push(fill(T.dSucc, { h: succ }));
  if (stand > 0 && DS.standWW) out.push(fill(T.dStand, { w: DS.standWW(stand) }));
  if (wed && okN(wed)) out.push(fill(T.dWed, { b: okN(wed) }));
  if (kids > 0) out.push(fill(T.dKids, { n: N(kids) }));
  if (back) out.push(T.dBack);
  if (!out.length && p.hb && !p.ad) out.push(T.dBornHere);
  return out;
}

function heldYears(s, p) {
  var Yc = (DS.AGE && DS.AGE.year) || 600, now = (s.cal && +s.cal.t) || 0, lg = (s.lin && s.lin.log) || [], heir = false;
  for (var i = 0; i < lg.length; i++) if (lg[i] && lg[i].t === 'heir' && lg[i].a === p.id) { heir = true; break; }
  if (p.sat != null && isFinite(+p.sat)) return Math.max(0, Math.floor((now - p.sat) / Yc));
  if (!heir && (p.gen || 1) <= 1) return Math.max(0, Math.floor(now / Yc));
  return -1;
}

DS.yrLife = function (s, pid, ev) {
  var P = LP(s), p = P[pid], T = TX(); if (!p) return null;
  var sn = p.snap || {}, R = roleOf(s, p, ev), cls = R.r === 'lord' ? (sn.cls || p.cls || '') : (R.cls || ''), type = sn.type || p.type || '', L = sn.L || p.L || 1, g = sn.g || p.g || 0, name = nm(s, pid);
  var tags = [], lines = [], hn = R.r === 'head' ? houseN(s, cls) : R.r === 'row' || R.r === 'back' ? '' : houseN(s, (s.chars[s.hero] || {}).cls), age = p.age != null ? p.age : null;
  if (R.w) tags.push(R.w); if (hn) tags.push(hn); if (age != null) tags.push(fill(T.age, { n: age }));
  var C = cls && DS.CLASSES[cls], M = type && DS.MERCS[type], G = g && DS.GRADES && DS.GRADES[g], kind = '';
  if (R.r === 'lord' && C) kind = C.name + ' ' + (DS.tierName ? DS.tierName(cls, tierOf(L)) : '') + ' · ' + tierOf(L) + '단';
  else if (M) kind = (G ? G.name + ' ' : '') + M.name + ' · ' + tierOf(L) + '단' + (sn.title ? ' · 「' + sn.title + '」' : '');
  if (kind) lines.push(kind);
  var Yr = Y_(s, false), held = -1, hw = R.r === 'lord' ? T.role.lord : T.role.head, mid = p.m || sn.id || 0;
  if (R.r === 'lord') held = heldYears(s, p);
  else if (R.r === 'head' && Yr && Yr.hd && mid && Yr.hd[mid] >= 1) held = Math.max(0, (Yr.dy[pid] || calY(s)) - Yr.hd[mid]);
  if (held === 0) lines.push(fill(T.heldNew, { w: hw })); else if (held > 0) lines.push(fill(T.held, { y: DS.standYW ? DS.standYW(held) : held + '년', w: hw }));
  else if (R.r === 'head' && hn && Yr && Yr.hd0 && mid && Yr.hd0[mid] === 2) lines.push(fill(T.founder, { h: hn }));
  if (R.r === 'head' && hn && held < 0 && Yr && Yr.hd0 && mid && Yr.hd0[mid]) { var py = (Yr.dy[pid] || calY(s)) - ((passOf(s) || {}).y0 || 0); if (py >= 1 && T.heldPeace) lines.push(fill(T.heldPeace, { y: DS.standYW ? DS.standYW(py) : py + '년', h: hn })); }
  deeds(s, p, R).slice(0, 3).forEach(function (d) { lines.push(d); });
  if ((+sn.b > 0 || +sn.k > 0) && lines.length < 5) lines.push(fill(T.dFight, { b: +sn.b || 0, k: +sn.k || 0 }));
  var left = leftOf(s, p), seed = (DS.hash2 ? Math.floor(DS.hash2(pid | 0, 977, 41) * 1e6) : pid) >>> 0, feel = '', lordP = heroP(s), par = left.filter(function (x) { return x.rel === 'parent'; })[0], spL = left.filter(function (x) { return x.rel === 'spouse'; })[0];
  if (R.r === 'lord') feel = hpick(T.dLord, seed);
  else if (p.rv) feel = hpick(T.dTwice, seed);
  else if (R.r === 'head') feel = isMar(cls) ? fill(hpick(T.dMar, seed), { a: name }) : fill(hpick(T.dHead, seed), { h: hn });
  else if (R.r === 'sp' && spL) feel = fill(hpick(T.dSp, seed), { b: spL.name });
  else if (R.r === 'kid' || R.r === 'blood') feel = par ? fill(hpick(T.dKidPa, seed), { b: par.name }) : hpick(T.dKid, seed);
  else if (T.dKind && T.dKind[type] && seed % 3) feel = T.dKind[type];
  if (!feel) feel = hpick(T.dOld, seed);
  var say = ''; if (left.length && DS.lgGriefSay) { try { say = DS.lgGriefSay(left[0].rel, p.sx) || ''; } catch (x) { say = ''; } }
  return { pid: pid, k: 'death', tier: R.tier, role: R.r, name: name, tags: tags, lines: lines.slice(0, 5), lw: lastWord(s, p, left), left: left, feel: feel, say: say, sayBy: say ? left[0].name : '', cls: cls, mar: isMar(cls) };
};
DS.yrBirth = function (s, pid, se) {
  var P = LP(s), p = P[pid], T = TX(); if (!p) return null;
  var name = nm(s, pid), pa = (p.pa || []).map(function (x) { return P[x] ? { pid: x, name: nm(s, x) } : null; }).filter(function (x) { return x && x.name && x.name !== '누군가'; });
  var seed = (DS.hash2 ? Math.floor(DS.hash2(pid | 0, 431, 17) * 1e6) : pid) >>> 0, hp = p.pa && P[p.pa[0]], nth = 0;
  if (hp) Object.keys(P).forEach(function (k) { var q = P[k]; if (q && !q.ad && (q.pa || [])[0] === hp.id && q.id <= p.id) nth++; });
  var hero = s.chars[s.hero], hc = p.hx && s.chars[p.hx] ? s.chars[p.hx] : hero, tags = [], lines = [], ya = p.ya || {}, M = DS.MERCS[ya.type || p.type], G = DS.GRADES && DS.GRADES[ya.g || p.g];
  tags.push(p.sx === 'f' ? '딸' : '아들'); if (hc) tags.push(houseN(s, hc.cls));
  if (pa.length) lines.push(pa.map(function (x) { return x.name; }).join(', ') + '의 아이');
  if (M) lines.push('자라면 ' + (G ? G.name + ' ' : '') + M.name + '. ' + T.birthNote);
  var like = ''; try { like = DS.tmLikeLine ? DS.tmLikeLine(s, p) || '' : ''; } catch (x) { like = ''; }
  if (like) lines.push(like);
  var kinArt=DS.kinArtOf(s,pid);
  if (kinArt) lines.push('핏줄 고유기 · '+kinArt.name);
  var f1 = (T.birthN || [])[nth] || '', pool = (T.birth || []).slice(); if (pa.length) pool = pool.concat((T.birthPa || []).map(function (t) { return fill(t, { b: pa[seed % pa.length].name }); })); if (se >= 0 && T.birthSe && T.birthSe[se]) pool.push(T.birthSe[se]);
  return { pid: pid, k: 'birth', tier: 'full', name: name, sx: p.sx, tags: tags, lines: lines, pa: pa, feel: [f1, hpick(pool, seed)].filter(Boolean).join(' '), nth: nth, cls: hc ? hc.cls : '' };
};

DS.yrOpen = function (s) {
  var Yr = Y_(s, true); if (!Yr) return null;
  if (!Yr.hd || typeof Yr.hd !== 'object' || Array.isArray(Yr.hd)) Yr.hd = {};
  if (!Yr.hd0 || typeof Yr.hd0 !== 'object' || Array.isArray(Yr.hd0)) { Yr.hd0 = {}; (s.mercs || []).forEach(function (m) { if (m && m.h && m.id) Yr.hd0[m.id] = m.cast && !m.hd ? 2 : 1; }); }
  return Yr;
};

DS.yrNote = function (s, r) {
  var ps = passOf(s); if (!ps || !r) return null;
  var Yr = Y_(s, true), y = r.cy || calY(s), evs = r.evs || [], scenes = [], P = LP(s), full = 0, mid = 0, C = DS.YR, hasD = false, hasB = false;
  DS.yrOpen(s);
  if (r.done || (r.stop && !(r.lines && r.lines.length) && !evs.length)) return { y: y, se: Yr.se[y] != null ? Yr.se[y] : -1, scenes: [], tales: [], done: !!r.done };
  evs.forEach(function (ev) {
    if (!ev) return;
    if (ev.t === 'birth' && ev.a && P[ev.a]) { hasB = true; if (Yr.B.indexOf(ev.a) < 0) Yr.B.push(ev.a); }
    else if (ev.t === 'adult' && ev.a) { if (Yr.G.indexOf(ev.a) < 0) Yr.G.push(ev.a); }
    else if (ev.t === 'death' && ev.a && P[ev.a]) { hasD = true; Yr.dy[ev.a] = y; }
  });

  (s.mercs || []).forEach(function (m) { if (m && m.h && m.o && m.id && +m.o !== +s.hero && !Yr.hd0[m.id] && !Yr.hd[m.id]) Yr.hd[m.id] = y; });
  var rnd = prng(seedOf(s, y, 3)), se = hasD ? (rnd() < 0.62 ? 3 : 2) : hasB ? (rnd() < 0.6 ? 0 : 1) : ((y + ((s.eg.seed || 0) & 3)) % 4);
  Yr.se[y] = se;
  var dl = [];
  evs.forEach(function (ev) {
    if (!ev || !ev.a || !P[ev.a]) return;
    if (ev.t === 'birth') scenes.push({ k: 'birth', pid: ev.a, tier: 'full', o: 0 });
    else if (ev.t === 'death') { var R = roleOf(s, P[ev.a], ev); dl.push({ k: 'death', pid: ev.a, tier: R.tier, ev: { k: ev.k || '', fb: ev.fb || 0 }, o: R.r === 'lord' ? 9 : R.r === 'sp' ? 2 : R.r === 'kid' || R.r === 'prev' ? 3 : R.r === 'head' ? 4 : 5 }); }
  });
  dl.sort(function (a, b) { return a.o - b.o; }).forEach(function (d) {
    if (d.tier === 'full') { if (full >= C.full) d.tier = mid < C.mid ? 'mid' : 'row'; else full++; }
    if (d.tier === 'mid') { if (mid >= C.mid) d.tier = 'row'; else mid++; }
    scenes.push(d);
  });
  var left = Math.max(0, (DS.egYears ? DS.egYears(s) : 20) - (ps.y || 0)), big = scenes.filter(function (x) { return x.tier === 'full'; }).length, n;
  if (r.stop && r.stop.t === 'head') n = 0;
  else if (big) n = rnd() < 0.45 ? 1 : 0;
  else n = rnd() < 0.3 ? 2 : 1;
  var ts = n > 0 ? tales(s, y, se, n, left) : [];
  return { y: y, se: se, scenes: scenes, tales: ts, stop: !!r.stop };
};

DS.yrFam = function (s) {
  var P = LP(s), hp = heroP(s), hero = s.chars && s.chars[s.hero], out = [];
  if (!hp || !hero) return [{ k: 'vac' }];
  out.push({ k: 'lord', pid: hp.id, name: nm(s, hp.id), age: DS.ageOf(s, hero) });
  var sp = hp.sp && P[hp.sp] && P[hp.sp].st === 'live' ? P[hp.sp] : null;
  if (sp) { var se = sp.m ? mercOf(s, sp.m) : null; out.push({ k: 'sp', pid: sp.id, name: nm(s, sp.id), age: se ? DS.ageOf(s, se) : null }); }
  var kids = [];
  Object.keys(P).forEach(function (k) { var q = P[k]; if (!q || q === hp || !isKid(q, hp) || q.ad || (q.st !== 'live' && q.st !== 'young')) return; var e = q.st === 'young' ? q : q.m ? mercOf(s, q.m) : null; kids.push({ k: 'kid', pid: q.id, name: nm(s, q.id), age: e ? DS.ageOf(s, e) : null, young: q.st === 'young' }); });
  kids.sort(function (a, b) { return (b.age || 0) - (a.age || 0) || a.pid - b.pid; });
  return out.concat(kids);
};
DS.yrCount = function (s) { var ps = passOf(s), Yr = Y_(s, false); return { born: Yr ? Yr.B.length : 0, dead: ps ? ps.nl || 0 : 0, grown: ps ? ps.na || 0 : 0 }; };

DS.yrSummary = function (s) {
  var ps = passOf(s), Yr = Y_(s, false), P = LP(s); if (!ps) return null;
  var y0 = ps.y0 || 0, years = DS.egYears ? DS.egYears(s) : (ps.years || 20), o = { y0: y0, y1: y0 + years, yw: DS.egYW ? DS.egYW(s) : years + '년', born: [], grown: [], dead: [], houses: [], tales: [] };
  var one = function (pid) { var p = P[pid]; if (!p) return null; var n = nm(s, pid); if (!n || n === '누군가') return null; var e = p.st === 'young' ? p : p.m ? mercOf(s, p.m) : p.c && s.chars[p.c] ? s.chars[p.c] : null; return { pid: pid, name: n, age: p.st === 'dead' ? (p.age != null ? p.age : null) : e ? DS.ageOf(s, e) : null, alive: p.st === 'live' || p.st === 'young' }; };
  ((Yr && Yr.B) || []).forEach(function (pid) { var x = one(pid); if (x) o.born.push(x); });
  ((Yr && Yr.G) || []).forEach(function (pid) { var x = one(pid); if (x) o.grown.push(x); });
  (ps.dead || []).forEach(function (pid) { var x = one(pid); if (!x || x.alive) return; var R = roleOf(s, P[pid], null); x.role = R.w || ''; x.tier = R.tier; o.dead.push(x); });
  o.nDead = Math.max(ps.nl || 0, o.dead.length);
  (DS.charList ? DS.charList(s) : []).forEach(function (ch) {
    var lord = ch.id === +s.hero, b = lord ? null : (DS.bearer ? DS.bearer(s, ch, 1) : null), hp = lord ? heroP(s) : null, row = { ch: ch.id, cls: ch.cls, name: houseN(s, ch.cls), lord: lord, fc: (DS.FLAG && DS.FLAG[ch.cls]) || '' };
    if (lord) { row.head = hp ? nm(s, hp.id) : ''; row.pid = hp ? hp.id : 0; row.age = hp ? DS.ageOf(s, ch) : null; row.vac = !hp; }
    else if (b) { row.head = b.pid && P[b.pid] ? nm(s, b.pid) : (b.ttl || b.n || ''); row.pid = b.pid || 0; row.mid = b.id; row.age = DS.ageOf(s, b); }
    else row.vac = true;
    o.houses.push(row);
  });
  var T = ((Yr && Yr.T) || []).slice().map(function (t, i) { return { t: t, i: i, h: DS.hash2 ? DS.hash2(t.y | 0, t.i | 0, 59) : 0 }; }).sort(function (a, b) { return b.t.s - a.t.s || b.h - a.h; }), seenM = {}, best = [];
  T.forEach(function (x) { if (best.length >= DS.YR.best) return; if ((seenM[x.t.m] || 0) >= 2) return; seenM[x.t.m] = (seenM[x.t.m] || 0) + 1; best.push(x); });
  o.tales = best.sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.t; });
  return o;
};


if (typeof document === 'undefined') return;
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;'; }); }
function ui() { return DS.ui || {}; }
function calmNow() { try { return !!(DS.calmFx && DS.calmFx()); } catch (x) { return false; } }
function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function snd(n) { try { if (DS.Audio && DS.Audio.has && DS.Audio.has(n)) DS.Audio.sfx(n); } catch (x) {} }

var SEA = [
  { sky: ['#7fbfe6', '#cfeaf2', '#f7e7d2'], far: '#8fbf86', near: '#6aa95c', leaf: ['#f3aec4', '#ffd6e2', '#e486a6'], sun: '#fff3c4', dot: ['#ffd6e2', '#ffffff'], roof: '#8a4b3a' },
  { sky: ['#3585cf', '#86c9ee', '#d6f0ee'], far: '#4f9f6a', near: '#2f8a45', leaf: ['#2a7f40', '#48a857', '#1e6636'], sun: '#fff8d6', dot: [], roof: '#8a4b3a' },
  { sky: ['#b9653a', '#eeac62', '#f8dfa6'], far: '#b0843c', near: '#8f6a2e', leaf: ['#d6602a', '#eea03a', '#b3421f'], sun: '#ffdf9c', dot: ['#e5832c', '#c9502a'], roof: '#7a4032' },
  { sky: ['#27314c', '#55668a', '#a7b4c8'], far: '#c5cfdb', near: '#eef3f8', leaf: ['#f6fafd'], sun: '#eaf0fa', dot: ['#ffffff', '#dfe8f2'], roof: '#eef3f8' }
];
function paintSeason(se, w, h, fc) {
  var c = mk(w, h), g = c.getContext('2d'), S = SEA[se] || SEA[0], r = prng(977 + se * 131), x, y, i, k;
  var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, S.sky[0]); gr.addColorStop(0.62, S.sky[1]); gr.addColorStop(1, S.sky[2]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  var sx = Math.round(w * 0.8), sy = Math.round(h * 0.3), sr = Math.max(3, Math.round(h * 0.15));
  g.fillStyle = S.sun; for (y = -sr; y <= sr; y++) { k = Math.round(Math.sqrt(sr * sr - y * y)); g.fillRect(sx - k, sy + y, k * 2, 1); }
  g.globalAlpha = 0.5; g.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { x = Math.round(r() * w * 0.6); y = Math.round(2 + r() * h * 0.25); g.fillRect(x, y, 10 + Math.round(r() * 8), 2); g.fillRect(x + 3, y - 1, 6, 1); } g.globalAlpha = 1;
  g.fillStyle = S.far; for (x = 0; x < w; x++) { y = Math.round(h * 0.6 + Math.sin(x * 0.06) * 3 + Math.sin(x * 0.17 + 1) * 2); g.fillRect(x, y, 1, h - y); }
  g.fillStyle = S.near; for (x = 0; x < w; x++) { y = Math.round(h * 0.78 + Math.sin(x * 0.045 + 2) * 2.5); g.fillRect(x, y, 1, h - y); }

  [[0.5, 9], [0.62, 7]].forEach(function (b) { var bx = Math.round(w * b[0]), bw = b[1], by = Math.round(h * 0.78 + Math.sin(bx * 0.045 + 2) * 2.5); g.fillStyle = '#4a3a30'; g.fillRect(bx, by - 5, bw, 6); g.fillStyle = S.roof; for (k = 0; k < 4; k++) g.fillRect(bx - 1 + k, by - 6 - k, bw + 2 - k * 2, 1); g.fillStyle = '#ffd98a'; g.fillRect(bx + 2, by - 3, 2, 2); });

  var px = Math.round(w * 0.34), py = Math.round(h * 0.8); g.fillStyle = '#3a2c22'; g.fillRect(px, py - 22, 1, 22); g.fillStyle = fc || '#c9a96a'; g.fillRect(px + 1, py - 22, 8, 5); g.fillRect(px + 1, py - 17, 6, 1); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(px + 1, py - 18, 8, 1);

  var tx = Math.round(w * 0.14), ty = Math.round(h * 0.82); g.fillStyle = '#5a3e2c'; g.fillRect(tx, ty - 12, 2, 12);
  if (se === 3) { g.fillRect(tx - 4, ty - 14, 1, 4); g.fillRect(tx - 3, ty - 11, 3, 1); g.fillRect(tx + 2, ty - 12, 3, 1); g.fillRect(tx + 5, ty - 16, 1, 5); g.fillRect(tx, ty - 18, 1, 6); g.fillStyle = S.leaf[0]; g.fillRect(tx - 4, ty - 15, 2, 1); g.fillRect(tx + 4, ty - 17, 2, 1); g.fillRect(tx - 1, ty - 19, 3, 1); }
  else for (i = 0; i < 26; i++) { g.fillStyle = S.leaf[i % S.leaf.length]; var a = r() * 6.283, d = r() * 7; g.fillRect(Math.round(tx + 1 + Math.cos(a) * d * 1.2) - 1, Math.round(ty - 16 + Math.sin(a) * d * 0.8) - 1, 3, 3); }
  for (i = 0; i < (S.dot.length ? 22 : 0); i++) { g.fillStyle = S.dot[i % S.dot.length]; g.fillRect(Math.round(r() * w), Math.round(r() * h * (se === 2 ? 1 : 0.85)), 1, 1); }
  return c;
}

var BABY = ['.....hhhh.....', '....hhhhhh....', '...hssssssh...', '...ssssssss...', '...sesssses...', '...scsmmscs...', '..wwssssssww..', '.wbbwwwwwwbbw.', '.bbbbbbbbbbbb.', '.bbdbbbbbbdbb.', '.bbbdbbbbdbbb.', '.bbbbddddbbbb.', '..bbbbbbbbbb..', '..dbbbbbbbbd..', '...dbbbbbbd...', '....dddddd....'];
var HAIR = ['#3a2a22', '#5a3b26', '#1f1a1c', '#8a5a2e', '#b58a4a'];
function paintBaby(px, fc, seed) {
  var c = mk(14 * px, 16 * px), g = c.getContext('2d'), col = { h: HAIR[(seed >>> 0) % HAIR.length], s: '#f2c9a4', e: '#3a2a22', c: '#f0a59a', m: '#c9736a', b: '#f3ead6', d: fc || '#c9a96a', w: '#ffffff' };
  BABY.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var ch = row.charAt(x); if (ch === '.') continue; g.fillStyle = col[ch]; g.fillRect(x * px, y * px, px, px); } });
  return c;
}
function babies(root, s) { [].forEach.call(root.querySelectorAll('.yrbaby[data-bb]'), function (el) { if (el.firstChild) return; var pid = +el.dataset.bb, p = LP(s)[pid] || {}, hero = s.chars[s.hero], fc = (DS.FLAG && hero && DS.FLAG[hero.cls]) || ''; el.appendChild(paintBaby(el.classList.contains('x') ? 5 : el.classList.contains('l') ? 4 : 2, fc, pid * 7 + (p.sx === 'f' ? 3 : 0))); }); }

function sprOf(s, pid, px) {
  var p = LP(s)[pid], u = ui(); if (!p || !u.sprTag) return '';
  try {
    var live = (p.st || 'live') === 'live', ch = live && p.c && s.chars[p.c] && (s.chars[p.c].pid == null || s.chars[p.c].pid === pid) ? s.chars[p.c] : null, m = p.m ? mercOf(s, p.m) : null;
    if (ch && u.charSpr) return u.charSpr(ch, px);
    if (m && u.mercSpr) return u.mercSpr(m, px);
    var sn = p.snap || (p.st === 'young' && p.ya) || {}, cls = p.cls || sn.cls || '', L = p.L || sn.L || 1, type = p.type || sn.type || '', g = p.g || sn.g || 1, v = sn.v || (p.ya && p.ya.v) || p.v || 0;
    if (cls && DS.CLASSES[cls] && DS.lookName && DS.dressName) return u.sprTag(DS.dressName(DS.lookName(cls, tierOf(L)), { x: p.sx || '', v: v }), '', px);
    var fb = p.d && p.d.fb && s.chars[p.d.fb] ? s.chars[p.d.fb].cls : '';
    return u.goneSpr ? u.goneSpr({ type: type, g: g, v: v, L: L, cls: fb }, px) : '';
  } catch (x) { return ''; }
}
function gradeOfP(s, p) { try { var ch = (p.st || 'live') === 'live' && p.c && s.chars[p.c] ? s.chars[p.c] : null, m = p.m ? mercOf(s, p.m) : null, sn = p.snap || p.ya || {}; return ch && DS.gradeOfCh ? DS.gradeOfCh(s, ch) : DS.gradeNum(m ? m.g : p.g || sn.g || (p.k === 'c' ? DS.CAST_G || 3 : 0)); } catch (x) { return 0; } }
function faceOf(s, pid, sz, dead) {
  var p = LP(s)[pid]; if (!p || !DS.gfr) return '';
  if (p.st === 'young' && (DS.ageOf ? DS.ageOf(s, p) : 0) <= DS.YR.babyAge) return '<span class="yrbaby ' + sz + '" data-bb="' + pid + '"></span>';
  var spr = sprOf(s, pid, sz === 'x' ? 4 : sz === 'l' ? 3 : 2);
  return spr ? DS.gfr(gradeOfP(s, p), spr, { who: 'p' + p.id, cls: sz, lord: p.k === 'c' && !!(p.seat || p.c), dead: dead != null ? !!dead : !(p.st === 'live' || p.st === 'young' || !p.st) }) : '';
}
function chipH(s, x, rel) { return '<span class="yrch">' + faceOf(s, x.pid, 's') + '<b>' + esc(x.name) + '</b>' + (rel ? '<small>' + esc(rel) + '</small>' : '') + '</span>'; }
function sceneHtml(s, d, sc, n) {
  var T = TX(), birth = d.k === 'birth', full = sc.tier === 'full', fc = (DS.FLAG && DS.FLAG[d.cls]) || '', i = 0, st = function () { return ' style="--i:' + (i++) + '"'; };
  var h = '<div class="yrsc ' + d.k + ' t-' + sc.tier + (d.mar ? ' mar' : '') + '"' + (/^#[0-9a-f]{3,8}$/i.test(fc) ? ' style="--fc:' + fc + '"' : '') + '><div class="yrsc-in">';
  h += '<p class="yrsc-ey"' + st() + '>' + esc(n.y + '년' + (T.season[n.se] ? ' ' + T.season[n.se] : '') + ' · ' + (birth ? T.birthEy : T.deathEy)) + '</p>';
  h += '<div class="yrsc-por"' + st() + '>' + (birth ? '<span class="yrbaby x" data-bb="' + d.pid + '"></span>' : faceOf(s, d.pid, full ? 'x' : 'l', true)) + '</div>';
  h += '<h3 class="yrsc-nm"' + st() + '>' + esc(d.name) + '</h3>';
  if (d.tags.length) h += '<p class="yrsc-tags"' + st() + '>' + d.tags.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</p>';
  var ln = d.lines.slice(0, full ? 4 : 3);
  if (ln.length) h += '<ul class="yrsc-ln"' + st() + '>' + ln.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  if (!birth && d.lw) h += '<p class="yrsc-lw"' + st() + '>' + esc('「' + d.lw + '」') + '</p>';
  if (d.feel) h += '<p class="yrsc-feel"' + st() + '>' + esc(d.feel) + '</p>';
  if (birth) { if (d.pa.length) h += '<div class="yrsc-left"' + st() + '>' + d.pa.map(function (x) { return chipH(s, x, ''); }).join('') + '</div>'; }
  else if (full) {
    h += '<div class="yrsc-left"' + st() + '><small class="yrsc-ll">' + esc(T.left) + '</small>' + (d.left.length ? d.left.slice(0, 4).map(function (x) { return chipH(s, x, x.w); }).join('') + (d.left.length > 4 ? '<span class="yrch more"><b>+' + (d.left.length - 4) + '</b></span>' : '') : '<span class="yrsc-none">' + esc(T.none) + '</span>') + '</div>';
    if (d.say && d.sayBy) h += '<p class="yrsc-say"' + st() + '><b>' + esc(d.sayBy) + '</b> ' + esc(d.say) + '</p>';
  } else if (d.left.length) h += '<p class="yrsc-lt"' + st() + '>' + esc(T.left + ' · ' + d.left.slice(0, 3).map(function (x) { return x.name; }).join(', ')) + '</p>';
  return h + '</div><p class="yrsc-tap">' + esc(T.tap) + '</p><i class="yrsc-bar"><i></i></i></div>';
}
DS.yrAttach = function (S, o, h) {
  var G = DS.G || {}, C = DS.YR, T = TX(); h = h || {};
  if (!S || !o || !passOf(S) || (G.quiet && !C.demo)) return null;
  var box = o.querySelector('.egp'), clock = o.querySelector('.egclock'), list = o.querySelector('.egpl'), pane = o.querySelector('.egpp'); if (!box || !clock || !list || !pane) return null;
  var A = { tm: null, cur: null, skip: false, note: null, sea: {}, seNow: -1, mournAt: 0, sumAt: 0, dead: false };
  DS.yrOpen(S);
  box.classList.add('yr');
  clock.innerHTML = '<div class="yrh"><span class="yrh-art"></span><span class="yrh-fx"></span><b class="egyear"></b><span class="yrh-se"></span><span class="yrh-cn"></span></div><div class="yrh-fam"></div><div class="yrh-row"><span class="egbar"><i></i></span><span class="yrctl"><button type="button" class="yrb" data-yr="fast" aria-pressed="false">' + esc(T.fast) + '</button><button type="button" class="yrb" data-yr="skip">' + esc(T.skip) + '</button></span></div>';
  var stage = document.createElement('div'); stage.className = 'yrst'; stage.hidden = true; box.appendChild(stage);
  var art = clock.querySelector('.yrh-art'), ctl = clock.querySelector('.yrctl');
  function Yr() { return Y_(S, true) || {}; }
  function ps() { return passOf(S) || {}; }
  function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
  function staged() { return !A.skip && mode() !== 'off'; }
  function mult() { return (mode() === 'short' ? C.short : 1) * (Yr().fast ? C.fast : 1); }
  function lenK() { var n = DS.egYears ? DS.egYears(S) : 20; return Math.max(0.6, Math.min(1, 30 / Math.max(1, n))); }
  function hold(k) { return Math.max(Math.min(C.hold.min, C.hold[k]), Math.round(C.hold[k] * mult() * (k === 'full' || k === 'mid' ? 1 : lenK()))); }
  function wait(ms, fn, guard) {
    clearTimeout(A.tm); var done = false, go = function () { if (done) return; done = true; clearTimeout(A.tm); A.cur = null; if (A.dead || !o.isConnected) return; fn(); };
    A.cur = { go: go, at: performance.now(), guard: guard || 0 }; A.tm = setTimeout(go, A.skip ? 0 : ms);
  }

  function season(se) {
    if (!(se >= 0 && se <= 3)) se = ((calY(S) + (((S.eg || {}).seed || 0) & 3)) % 4 + 4) % 4;
    if (se === A.seNow && art.firstChild) return se;
    var hero = S.chars[S.hero], fc = (DS.FLAG && hero && DS.FLAG[hero.cls]) || '';
    if (!A.sea[se]) { try { A.sea[se] = paintSeason(se, 168, 40, fc); } catch (x) { A.sea[se] = null; } }
    var old = art.firstChild, c = A.sea[se];
    if (c) { var cv = mk(c.width, c.height); cv.getContext('2d').drawImage(c, 0, 0); cv.className = 'yrh-cv'; art.appendChild(cv); while (art.childNodes.length > 2) { art.firstChild.width = 0; art.removeChild(art.firstChild); } if (old && old.isConnected) { old.classList.add('out'); setTimeout(function () { if (old.parentNode === art && art.childNodes.length > 1) { old.width = 0; art.removeChild(old); } }, calmNow() ? 0 : 900); } }
    A.seNow = se; var hd = clock.querySelector('.yrh'); hd.className = 'yrh se' + se;
    clock.querySelector('.yrh-fx').innerHTML = se === 1 || calmNow() ? '' : new Array(7).join('<i></i>');
    clock.querySelector('.yrh-se').textContent = T.season[se] || '';
    return se;
  }
  function head(y, se) {
    var p = ps(), y0 = p.y0 || 0, yb = clock.querySelector('.egyear'), bar = clock.querySelector('.egbar i'), n = DS.yrCount(S), Yy = Y_(S, false);
    if (y == null) y = calY(S);
    season(se != null && se >= 0 ? se : Yy && Yy.se[y] != null ? Yy.se[y] : -1);
    if (yb.textContent !== y + '년') { yb.textContent = y + '년'; yb.classList.remove('tick'); void yb.offsetWidth; yb.classList.add('tick'); }
    if (bar) bar.style.width = Math.max(0, Math.min(100, (y - y0) / Math.max(1, DS.egYears ? DS.egYears(S) : 20) * 100)) + '%';
    clock.querySelector('.yrh-cn').innerHTML = '<span class="yrcn b"><i class="yrcn-i" data-ic="cradle"></i>' + esc(T.cBorn) + ' <b>' + n.born + '</b></span><span class="yrcn d"><i class="yrcn-i" data-ic="memorial"></i>' + esc(T.cDead) + ' <b>' + n.dead + '</b></span>';
    [].forEach.call(clock.querySelectorAll('.yrcn-i'), function (el) { try { var ic = DS.iconCanvas && DS.iconCanvas('misc', el.dataset.ic); if (ic) { var c2 = mk(ic.width, ic.height); c2.getContext('2d').drawImage(ic, 0, 0); el.appendChild(c2); } } catch (x) {} });
    var fam = DS.yrFam(S), F = T.fam || {}, more = Math.max(0, fam.length - 6);
    clock.querySelector('.yrh-fam').innerHTML = fam.slice(0, 6).map(function (x) {
      if (x.k === 'vac') return '<span class="yrf vac">' + esc(F.vac) + '</span>';
      return '<span class="yrf ' + x.k + (x.young ? ' young' : '') + '">' + (x.k === 'lord' ? '<small>' + esc(F.lord) + '</small>' : x.k === 'sp' ? '<small>' + esc(F.sp) + '</small>' : '') + '<b>' + esc(x.name) + '</b>' + (x.age != null ? '<i>' + esc(fill(T.ageNow, { n: x.age })) + '</i>' : '') + '</span>';
    }).join('') + (more ? '<span class="yrf more">+' + more + '</span>' : '');
    var fb = ctl.querySelector('[data-yr="fast"]'); if (fb) { var on = !!Yr().fast; fb.setAttribute('aria-pressed', on ? 'true' : 'false'); fb.classList.toggle('on', on); }
    ctl.hidden = p.f !== 'years';
  }

  function isDie(l) { return l && (l.k === 'die' || l.k === 'dieKin' || l.k === 'dieTwice') && l.p; }
  function lineH(l, anim) {
    var por = '', dead = isDie(l);
    if (Array.isArray(l.pp)) por = l.pp.slice(0, 4).map(function (p) { return faceOf(S, p, 's', false); }).join(''); else if (l.p) por = faceOf(S, l.p, 's', !!dead);      // 그때의 모습: 잠든 줄만 빛을 잃는다
    return '<div class="egy' + (por ? ' yrr' : '') + (l.k ? ' k-' + esc(l.k) : '') + (anim ? ' in' : '') + '"><b>' + esc(l.y + '년') + '</b><span>' + (por ? '<em class="yrr-p">' + por + '</em>' : '') + '<span class="yrr-t">' + (Array.isArray(l.t) ? l.t : []).map(esc).join('<br>') + '</span></span></div>';
  }
  function groupH(ls, anim) {
    var names = ls.map(function (l) { return nm(S, l.p); }).filter(function (n) { return n && n !== '누군가'; });
    return '<div class="egy yrr yrg k-die' + (anim ? ' in' : '') + '"><b>' + esc(ls[0].y + '년') + '</b><span><em class="yrr-p">' + ls.slice(0, 6).map(function (l) { return faceOf(S, l.p, 's', true); }).join('') + '</em><span class="yrr-t"><b class="yrg-h">' + esc(fill(T.group.die, { n: ls.length })) + '</b><br>' + esc(names.join(', ')) + '</span></span></div>';
  }
  function taleH(t, anim) { return '<div class="egy yrt m-' + esc(String(t.m || 'w').charAt(0)) + (anim ? ' in' : '') + '"><b><i>' + esc(T.tale) + '</i></b><span>' + esc(t.t) + '</span></div>'; }
  function rowsH(ls, anim, quiet) {      // quiet(pid) → 장면 없이 지나간 이인가 (묶을 수 있는 줄)
    var out = [], i = 0, j;
    while (i < ls.length) {
      if (isDie(ls[i]) && quiet(ls[i])) { j = i; while (j < ls.length && isDie(ls[j]) && ls[j].y === ls[i].y && quiet(ls[j])) j++; if (j - i >= 3) { out.push(groupH(ls.slice(i, j), anim)); i = j; continue; } }
      out.push(lineH(ls[i], anim)); i++;
    }
    return out;
  }
  function put(htmls) { htmls.forEach(function (x, i) { list.insertAdjacentHTML('beforeend', x); var el = list.lastElementChild; if (el && i) el.style.animationDelay = Math.min(0.9, i * 0.16) + 's'; }); var u = ui(); if (u.hydrate) u.hydrate(list); babies(list, S); if (h.scroll) h.scroll(); }
  function rowQuiet(l) { var p = LP(S)[l.p]; return !!p && roleOf(S, p, null).tier === 'row'; }
  function redraw() {
    var L = ps().L || [], Tt = (Y_(S, false) || {}).T || [], out = [], ti = 0, i = 0, j;
    while (i < L.length) {
      j = i; while (j < L.length && L[j].y === L[i].y) j++;
      while (ti < Tt.length && Tt[ti].y < L[i].y) out.push(taleH(Tt[ti++]));
      out = out.concat(rowsH(L.slice(i, j), false, rowQuiet));
      while (ti < Tt.length && Tt[ti].y === L[i].y) out.push(taleH(Tt[ti++]));
      i = j;
    }
    while (ti < Tt.length) out.push(taleH(Tt[ti++]));
    list.innerHTML = out.join(''); var u = ui(); if (u.hydrate) u.hydrate(list); babies(list, S); head();
  }

  function fit() { var lh = list.offsetHeight, cover = lh < 300, hh = cover ? box.clientHeight : lh; stage.style.top = (cover ? 0 : list.offsetTop) + 'px'; stage.style.height = hh + 'px'; stage.classList.toggle('cover', cover); stage.classList.toggle('tight', hh < 430); return hh; }
  function onSize() { if (!stage.hidden) fit(); }
  window.addEventListener('resize', onSize);
  function clearStage() { [].forEach.call(stage.querySelectorAll('canvas'), function (c) { c.width = 0; c.height = 0; }); stage.innerHTML = ''; stage.hidden = true; stage.className = 'yrst'; }
  function play(sc, n, next) {
    if (!staged()) { next(); return; }
    var d = null; try { d = sc.k === 'birth' ? DS.yrBirth(S, sc.pid, n.se) : DS.yrLife(S, sc.pid, sc.ev); } catch (x) { d = null; }
    if (!d) { next(); return; }
    clearStage();
    stage.className = 'yrst on' + (calmNow() ? ' calm' : ''); stage.hidden = false; var hh = fit();
    stage.innerHTML = sceneHtml(S, d, sc, n);
    var u = ui(); if (u.hydrate) u.hydrate(stage); babies(stage, S);
    try { var bk = DS.sceneBack ? DS.sceneBack(sc.k === 'birth' ? 'birth' : 'death', Math.max(120, Math.round(stage.clientWidth || 340)), Math.max(120, Math.round(hh))) : null; if (bk) { bk.className = 'yrsc-bk'; stage.firstElementChild.insertBefore(bk, stage.firstElementChild.firstChild); } } catch (x) {}
    var full = sc.tier === 'full', ms = hold(full ? 'full' : 'mid') + Math.round(Math.min(1200, (String(d.feel || '').length + String(d.lw || '').length) * C.hold.ch) * mult());
    var bar = stage.querySelector('.yrsc-bar > i'); if (bar) bar.style.animationDuration = ms + 'ms';
    if (sc.k === 'birth') snd('birth'); else if (performance.now() - A.mournAt > 2600 && (full || !Yr().fast)) { A.mournAt = performance.now(); snd('mourn'); }
    if (h.trace) h.trace('yr', sc.k + ':' + sc.tier);
    wait(ms, function () { clearStage(); next(); }, C.guard);
  }
  function note(r) { A.note = null; if (!r) return null; try { A.note = DS.yrNote(S, r); } catch (x) { A.note = null; } return A.note; }
  function year(r, cb) {
    var n = A.note; A.note = null;
    var lines = r.lines || [], tales = (n && n.tales) || [];
    head(n ? n.y : r.cy, n ? n.se : -1);
    if (!n || !staged()) {
      put(rowsH(lines, !A.skip, rowQuiet).concat(tales.map(function (t) { return taleH(t, !A.skip); })));
      cb(A.skip ? 16 : hold('plain') + tales.length * hold('tale2')); return;
    }
    var big = {}, q = [], batch = [], used = {};
    n.scenes.forEach(function (x) { if (x.tier !== 'row') big[x.pid] = x; });
    var flush = function () { if (!batch.length) return; var b = batch; batch = []; q.push(function (next) { put(rowsH(b, true, function (l) { return !big[l.p]; })); wait(hold('row') * Math.min(3, b.length), next, 0); }); };
    lines.forEach(function (l) {
      var sc = l.p && (isDie(l) || l.k === 'birth') ? big[l.p] : null;
      if (!sc || used[l.p]) { batch.push(l); return; }
      used[l.p] = 1; flush();
      q.push(function (next) { play(sc, n, function () { put([lineH(l, true)]); next(); }); });
    });
    flush();
    n.scenes.forEach(function (x) { if (x.tier !== 'row' && !used[x.pid]) { used[x.pid] = 1; q.push(function (next) { play(x, n, next); }); } });      // 줄 없는 장면 (맹주: 멈춤 면이 그 뒤를 잇는다)
    tales.forEach(function (t, i) { q.push(function (next) { put([taleH(t, true)]); wait(hold(i ? 'tale2' : 'tale') + Math.round(String(t.t).length * C.hold.ch * mult() * lenK()), next, 0); }); });
    var run = function () { if (A.dead || !o.isConnected) return; var f = q.shift(); if (!f) { head(); cb(A.skip ? 16 : hold('min')); return; } f(run); };
    run();
  }
  function tap() { if (!A.cur) return false; if (performance.now() - A.cur.at < A.cur.guard) return true; if (h.trace) h.trace('yr', 'tap'); A.cur.go(); return true; }

  function sumDue() { ctl.hidden = true; var p = passOf(S), Yy = Y_(S, false); return !!p && p.f !== 'years' && !!Yy && !Yy.sum; }
  function summary(go) {
    var m = DS.yrSummary(S), Ts = T.sum, N = DS.egNumN || String; if (!m) { Yr().sum = 1; go(); return; }
    var stat = function (k, n, c) { return '<span class="yrs-st ' + c + '"><b class="num">' + n + '</b><small>' + esc(k) + '</small></span>'; };
    var pc = function (x, dead) { return '<span class="yrch">' + faceOf(S, x.pid, 's', dead ? true : null) + '<b>' + esc(x.name) + '</b>' + (x.age != null ? '<small>' + esc(dead ? fill(T.age, { n: x.age }) : fill(T.ageNow, { n: x.age })) + '</small>' : '') + '</span>'; };
    var hh = '<div class="egface yrsum"><p class="egyl">' + esc(fill(Ts.ey, m)) + '</p><h5 class="yrs-t">' + esc(fill(Ts.title, m)) + '</h5>';
    hh += '<div class="yrs-stats">' + stat(Ts.born, m.born.length, 'b') + stat(Ts.grown, m.grown.length, 'g') + stat(Ts.dead, m.nDead, 'd') + '</div>';
    if (!m.born.length && !m.nDead && !m.grown.length) hh += '<p class="dim">' + esc(Ts.quiet) + '</p>';
    if (m.born.length) hh += '<h6>' + esc(Ts.born) + '</h6><div class="yrs-ch">' + m.born.slice(0, 8).map(function (x) { return pc(x, !x.alive); }).join('') + '</div>';
    if (m.grown.length) hh += '<h6>' + esc(Ts.grown) + '</h6><div class="yrs-ch">' + m.grown.slice(0, 8).map(function (x) { return pc(x, !x.alive); }).join('') + '</div>';
    if (m.dead.length) {
      var imp = m.dead.filter(function (x) { return x.tier !== 'row'; }), rest = m.dead.filter(function (x) { return x.tier === 'row'; }), show = imp.slice(0, 8), restN = Math.max(0, m.nDead - show.length);
      hh += '<h6>' + esc(Ts.dead) + '</h6>';
      if (show.length) hh += '<div class="yrs-ch">' + show.map(function (x) { return '<span class="yrch">' + faceOf(S, x.pid, 's', true) + '<b>' + esc(x.name) + '</b><small>' + esc([x.role, x.age != null ? fill(T.age, { n: x.age }) : ''].filter(Boolean).join(' · ')) + '</small></span>'; }).join('') + '</div>';
      if (rest.length) hh += '<div class="yrs-row">' + rest.slice(0, 12).map(function (x) { return faceOf(S, x.pid, 's', true); }).join('') + '</div>';
      if (restN > 0) hh += '<p class="dim">' + esc(show.length ? fill(Ts.more, { n: restN }) : rest.slice(0, 12).map(function (x) { return x.name; }).join(', ') + (m.nDead > 12 ? ' ' + fill(Ts.more, { n: m.nDead - 12 }) : '')) + '</p>';
    }
    hh += '<h6>' + esc(Ts.house) + '</h6><div class="yrs-hs">' + m.houses.map(function (x) { return '<span class="yrs-h' + (x.vac ? ' vac' : '') + (x.lord ? ' lord' : '') + '"' + (/^#[0-9a-f]{3,8}$/i.test(x.fc) ? ' style="--fc:' + x.fc + '"' : '') + '><i class="yrs-fl"></i><b>' + esc(x.name) + '</b><small>' + esc(x.vac ? Ts.vac : x.head + (x.age != null ? ' · ' + fill(T.ageNow, { n: x.age }) : '')) + '</small></span>'; }).join('') + '</div>';
    if (m.tales.length) hh += '<h6>' + esc(Ts.tales) + '</h6><div class="yrs-tl">' + m.tales.map(function (t) { return '<p class="yrs-tale m-' + esc(String(t.m || 'w').charAt(0)) + '"><b>' + esc(t.y + '년') + '</b>' + esc(t.t) + '</p>'; }).join('') + '</div>';
    hh += '<button type="button" class="btn gold wide" data-yr="sum">' + esc(Ts.go) + '</button></div>';
    pane.innerHTML = hh; var u = ui(); if (u.hydrate) u.hydrate(pane); babies(pane, S); pane.scrollTop = 0; A.sumAt = performance.now(); A.sumGo = go;
    if (h.trace) h.trace('face', 'yrsum');
  }
  function btn(b) {
    var k = b.dataset.yr, u = ui();
    if (k === 'fast') { var Yy = Yr(); Yy.fast = Yy.fast ? 0 : 1; if (u.A) u.A('tap'); b.setAttribute('aria-pressed', Yy.fast ? 'true' : 'false'); b.classList.toggle('on', !!Yy.fast); if (h.persist) h.persist(); if (h.trace) h.trace('yr', 'fast' + Yy.fast); return; }
    if (k === 'skip') { if (u.A) u.A('tap'); A.skip = true; b.classList.add('on'); if (h.trace) h.trace('yr', 'skip'); if (A.cur) A.cur.go(); else if (h.kick) h.kick(); return; }
    if (k === 'sum') { if (performance.now() - A.sumAt < 600) return; if (u.A) u.A('tap'); Yr().sum = 1; if (h.persist) h.persist(); var go = A.sumGo; A.sumGo = null; [].forEach.call(pane.querySelectorAll('canvas'), function (c) { c.width = 0; }); pane.innerHTML = ''; if (go) go(); }
  }
  function free() { A.dead = true; window.removeEventListener('resize', onSize); clearTimeout(A.tm); A.cur = null; try { clearStage(); } catch (x) {} for (var k in A.sea) if (A.sea[k]) { A.sea[k].width = 0; A.sea[k] = null; } [].forEach.call(box.querySelectorAll('.yrh canvas, .yrbaby canvas'), function (c) { c.width = 0; }); }
  head();
  return { note: note, year: year, lines: function (ls) { put(rowsH(ls || [], true, rowQuiet)); head(); }, redraw: redraw, tap: tap, sumDue: sumDue, summary: summary, btn: btn, free: free, head: head, busy: function () { return !!A.cur; }, skipping: function () { return A.skip; } };
};
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


var ST = DS.STAND = {
  minY: 5, maxY: 60, perW: 5, fastY: 30,      // 2.15.1 평화의 해: 물결 하나에 perW 해, fastY(서른 해 = 여섯 물결)를 넘으면 물결 하나에 한 해씩, 많아야 maxY (서른여섯 물결)
  boss0: 1, bossEvery: 3, bossMax: 6,   // B(n) = min(bossMax, boss0 + floor((n - 1) / bossEvery))
  mob0: 4, mobPer: 2, mobMax: 60,       // M(n) = min(mobMax, mob0 + mobPer · n)
  live: 34,                             // 한꺼번에 서 있는 적 (넘는 몫은 줄을 서서 자리가 나면 들어온다)
  Lbase: 100, Lmax: 100,                // 2.9.1 적 레벨은 우리와 상관없이 10단 10레벨(100)에 고정 (첫 물결의 보스부터 10단 셋이 버거워야 한다)
  k0: 1.2, kW: 0.12,                    // 7.3.0 (주인의 말: 「물결마다 복리로 강해져야」) 적 세기 = k0 × (1 + kW)^(n - 1) × 대마다 배율. 11단 셋이 낀 부대가 전에는 46 ~ 53번째까지 막았다 (이제 17 ~ 19 · 10단 열 명은 10번째 안팎) (DS.EG.step · cap, 장 시나리오와 같다)
  rage: { lim: 35, every: 12, per: 0.2, max: 10 },      // 2.9.1 광폭화: 한 물결이 lim 초를 넘으면 1단계, 그 뒤 every 초마다 한 단계. 단계마다 그 물결의 적 공격 · 마공 +20% (보스가 다 쓰러지면 멈춘다)
  bossHp: 2.0, bossAtk: 1.3, bossRef: 3000,      // 보스 체력 · 공격 손잡이 · 2.9.1 보스마다 체력을 고르게 (10단 10레벨에서 bossRef 에 맞춘다. 첫 판 보스라고 약하지 않게)
  mobHp: 0.35, mobAtk: 0.45,            // 무리 체력 · 공격 손잡이 (무리는 많다. 하나하나는 가볍게)
  first: 2.5,                           // 첫 물결까지 (엔진 초)
  rest: 4.5,                            // 물결 사이 숨 돌리기 (엔진 초)
  heal: 0.10, mana: 0.10,               // 숨 돌릴 때 돌아오는 몫 (최대치의 비율) · 필살 게이지는 그대로 이어진다
  tmax: 150,                            // 한 물결이 이보다 길면 다음 물결이 그냥 온다 (그 물결의 보스가 다 쓰러져야 막은 것으로 센다)
  hero: { from: 2, p0: 0.4, pW: 0.05, pMax: 0.8, two: 8, three: 13, hp: 2.5, atk: 0.8, cls: ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'] },      // 2.9.1 이름 잃은 영웅: 물결 from 부터 가끔 (확률 p0 + pW·n, 많아야 pMax) 10단 10레벨 영웅이 적으로 섞인다. two · three 번째 물결부터 둘 · 셋까지
  bigEvery: 5,                          // 다섯째 물결마다 첫 보스는 큰 몸으로 (큰 몸이 있는 보스면)
  allies: 24,                           // 우리 편 상한 (가주 먼저, 그다음 가문원 레벨 순)
  waveMax: 99, simMax: 7200             // 안전 (엔진 초)
};


var ONE = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'], TEN = ['', '열', '스물', '서른', '마흔', '쉰', '예순'];
DS.numKo = function (n) { n = Math.round(+n); if (!(n >= 1 && n <= 69)) return String(n); if (n === 20) return '스무'; return TEN[Math.floor(n / 10)] + ONE[n % 10]; };      // 매김말 (열일곱 해 · 스무 해 · 서른 번)
DS.standYW = function (y) { y = Math.round(+y); return y >= 1 && y <= 69 ? DS.numKo(y) + ' 해' : y + '년'; };
DS.standWW = function (w) { w = Math.round(+w); return w >= 1 && w <= 39 ? DS.numKo(w) + ' 번' : w + '번'; };
DS.standPeace = function (w) {      // 여섯 물결까지는 다섯 해씩(서른 해), 그 뒤로는 한 해씩
  w = Math.max(0, Math.round(+w || 0)); var per = ST.perW || 1, fast = ST.fastY || ST.maxY, nf = Math.floor(fast / per), y = w <= nf ? w * per : fast + (w - nf);
  return Math.max(ST.minY, Math.min(ST.maxY, y));
};
DS.standB = function (n) { return Math.min(ST.bossMax, ST.boss0 + Math.floor((n - 1) / ST.bossEvery)); };
DS.standM = function (n) { return Math.min(ST.mobMax, ST.mob0 + ST.mobPer * n); };
function genK(g) { var C = DS.EG || { step: 0.35, cap: 2 }; return Math.min(C.cap, 1 + C.step * (Math.max(1, g) - 1)); }
DS.standK = function (n, g) { return ST.k0 * DS.standGrow(n) * genK(g || 1); };
DS.standGrow = function (n) { return Math.pow(1 + ST.kW, Math.max(0, n - 1)); };      // 첫 물결의 몇 배인가
DS.standL = function () { return Math.max(1, Math.min(ST.Lmax, ST.Lbase)); };
DS.standRage = function (dt) { var Q = ST.rage; return dt < Q.lim ? 0 : Math.min(Q.max, 1 + Math.floor((dt - Q.lim) / Q.every)); };      // 물결이 시작된 지 dt 초: 광폭 단계
DS.standRageAt = function (e) { var Q = ST.rage; return e <= 0 ? Q.lim : Q.lim + Q.every * e; };      // e+1 단계가 되는 때 (물결 시작부터 초)


var MAP = [
  '###############',
  '#__p___p___p__#',
  '#_____________#',
  '#_____________#',
  '#__p_______p__#',
  '#_____________#',
  '#_____________#',
  '_______________',
  '_______________',
  '_______________',
  '#_____________#',
  '#__p_______p__#',
  '#_____________#',
  '#_____________#',
  '#___p_____p___#',
  '#_____________#',
  '###############'];
DS.STAND_MAP = MAP;
var HOLD = [7, 9];      // 지키는 자리
var STARTS = (function () { var a = []; for (var y = 7; y <= 13; y++) for (var x = 2; x <= 12; x++) if (MAP[y].charAt(x) === '_') a.push([x, y]); var d = function (p) { return Math.abs(p[0] - HOLD[0]) + Math.abs(p[1] - HOLD[1]) * 1.3; }; return a.sort(function (p, q) { return d(p) - d(q) || p[1] - q[1] || p[0] - q[0]; }); })();
var GATE = [[7, 1], [5, 2], [9, 2], [3, 2], [11, 2], [7, 3]];


var POOL = null;
function pool() { if (POOL) return POOL; POOL = []; (DS.SCENARIOS || []).forEach(function (s) { if (s.boss && s.boss !== 'herald' && s.boss !== 'duskking' && DS.BOSSES[s.boss] && POOL.indexOf(s.boss) < 0) POOL.push(s.boss); }); return POOL; }
function mobsOf(boss) { var sc = (DS.SCENARIOS || []).filter(function (s) { return s.boss === boss; })[0]; return sc && sc.mobs && sc.mobs.length ? sc.mobs : ['demon', 'gargoyle', 'ghost', 'darkMage']; }
function bigOk(boss) { var B = DS.BOSSES[boss]; return !!(B && B.sz && (B.sz[0] > 1 || B.sz[1] > 1)); }
DS.standPool = function () { return pool().slice(); };

function heroSkills(list) { var SK = DS.SKILLS || {}; return list.filter(function (k) { var S = SK[k]; return S && S.eff && S.eff[0] && S.eff[0].t === 'dmg' && !S.eff.some(function (e) { return e.t === 'summon'; }) && /^(enemy|tile|self|dir)$/.test(S.tg); }); }
DS.standHeroN = function (n, r1, r2, r3) {
  var H = ST.hero; if (n < H.from) return 0;
  if (r1 >= Math.min(H.pMax, H.p0 + H.pW * n)) return 0;
  return 1 + (n >= H.two && r2 < 0.5 ? 1 : 0) + (n >= H.three && r3 < 0.5 ? 1 : 0);
};
DS.standHeroSpec = function (cls, k) {
  var ref = { id: -1, cls: cls, L: ST.Lbase, st: '' }; DS.stdGear(ref, DS.tierOfL(ST.Lbase));
  var u = DS.cmdSpec(ref, false, null), H = ST.hero, tn = DS.tierName(cls, DS.tierOfL(ST.Lbase));
  delete u.ch; delete u.hero; delete u.st; delete u.owner;
  u.side = 'enemy'; u.role = 'mob'; u.std = 'h'; u.stdCls = cls; u.name = fillT(TX.heroN, { t: tn }); u.mn = u.name;
  u.mhp = u.hp = Math.round(u.mhp * H.hp * k); u.atk = Math.round(u.atk * H.atk * k); u.mag = Math.round(u.mag * H.atk * k);
  u.mp = u.mmp = 9999; u.skills = heroSkills(u.skills || []); u.exp = 0; u.gold = 0; u.aggro = true;
  return u;
};
var EVEN = {};
function bossEven(id) { if (EVEN[id] == null) { var u = DS.enemySpec(null, ST.Lbase, { boss: id, diff: 1, small: true }); EVEN[id] = Math.max(0.7, Math.min(1.6, ST.bossRef / Math.max(1, u.mhp))); } return EVEN[id]; }


function nameOfCmd(s, ch, who) { try { if (ch.id === +s.hero) return s.name || DS.charName(ch); return (who && (who.ttl || who.n)) || DS.charName(ch); } catch (x) { return ''; } }
DS.standRoster = function (s) {
  if (!s || !s.chars) return [];
  var cmds = [], kin = [], hid = +s.hero;
  DS.charList(s).slice().sort(function (a, b) { return (a.id === hid ? -1 : 0) - (b.id === hid ? -1 : 0) || (DS.houseOrd ? DS.houseOrd(a, b) : a.id - b.id); }).forEach(function (ch) {
    if (!ch || ch.vac || ch.down) return;
    var who = DS.bearer ? DS.bearer(s, ch) : null; if (DS.bearer && !who) return;
    var u = DS.cmdSpec(ch, ch.id === hid, who); u.stdN = nameOfCmd(s, ch, who); cmds.push(u);
  });
  var hc = s.chars[hid];
  if (hc && !hc.vac && !hc.down && DS.mercsOf) DS.mercsOf(s, hid).forEach(function (m) { var u = DS.mercSpec(hc, m); u.stdN = m.n || u.name || ''; kin.push(u); });
  kin.sort(function (a, b) { return (b.L || 0) - (a.L || 0) || String(a.id).localeCompare(String(b.id)); });
  cmds = cmds.slice(0, ST.allies);
  return cmds.concat(kin.slice(0, Math.max(0, ST.allies - cmds.length)));
};
DS.standCount = function (s) { var r = DS.standRoster(s); return { all: r.length, cmd: r.filter(function (u) { return u.role === 'cmd'; }).length, kin: r.filter(function (u) { return u.role === 'merc'; }).length }; };


function Std(s, sim, specs, o) {
  var sum = 0; specs.forEach(function (u) { sum += +u.L || 1; });
  this.g = DS.egGen ? DS.egGen(s) : 1; this.Lp = specs.length ? sum / specs.length : 1;
  this.n = 0; this.w = 0; this.b = 0; this.k = 0; this.open = []; this.q = []; this.qT = 0;
  this.next = sim.t + (o.first != null ? o.first : ST.first); this.restEnd = 0; this.done = false; this.over = 0; this.t0 = sim.t;
  this.last = ''; this.lastId = ''; this.fall = []; this.prev = null; this.names = {}; this.rest = false; this.made = {}; this.plan = {}; this.rg = {}; this.h = 0; this.hk = 0; this.hid = 0;
  var self = this; specs.forEach(function (u) { self.names[u.id] = u.stdN || u.name || ''; });
}
DS.StandCtl = Std;
var SP = Std.prototype;
SP.mk = function (sim, type, o) {
  o = o || {}; var n = Math.max(1, this.n), L = o.L || DS.standL(n, this.Lp), k = DS.standK(n, this.g);
  var u = DS.enemySpec(type, L, { boss: o.boss, diff: k, x: o.x, y: o.y, grp: o.grp || 'w' + n, small: o.small, hm: o.hm, am: o.am });
  u.exp = 0; u.gold = 0; u.stdW = n;
  return u;
};
SP.liveFoes = function (sim) { var c = 0, us = sim.units; for (var i = 0; i < us.length; i++) if (!us[i].dead && us[i].side === 'enemy') c++; return c; };
SP.allies = function (sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc'); }); };
SP.spot = function (sim) {      // 무리가 들어오는 곳: 문 쪽(절반) · 왼쪽 틈 · 오른쪽 틈
  var r = sim.rand(), W = sim.w;
  if (r < 0.5) return { x: 2 + Math.floor(sim.rand() * (W - 4)), y: 1 + Math.floor(sim.rand() * 2) };
  return { x: r < 0.75 ? 0 : W - 1, y: 7 + Math.floor(sim.rand() * 3) };
};
SP.pick = function (sim) {      // 같은 보스가 잇달아 오지 않게
  var P = pool(), b = P[Math.floor(sim.rand() * P.length)], guard = 0;
  while ((b === this.prev) && P.length > 1 && guard++ < 8) b = P[Math.floor(sim.rand() * P.length)];
  this.prev = b; return b;
};
SP.wave = function (sim) {
  var n = ++this.n, B = DS.standB(n), M = DS.standM(n), carry = this.liveFoes(sim), wv = { n: n, ids: [], left: 0, t0: sim.t }, mobs = [], i, self = this;
  for (i = 0; i < B; i++) {
    var id = this.pick(sim), big = i === 0 && n % ST.bigEvery === 0 && bigOk(id), g = GATE[i % GATE.length];
    var u = this.mk(sim, null, { boss: id, L: DS.standL(n), x: g[0], y: g[1], small: !big, hm: ST.bossHp * bossEven(id), am: ST.bossAtk });
    u.std = 'b'; u.stdBig = big ? 1 : 0;
    var nu = sim.add(u);
    if (nu) { nu.aggro = true; nu.busy = 1.0 + i * 0.35; nu.gauge = 30; wv.ids.push(nu.id); wv.left++; sim.emit({ t: 'stdBoss', id: nu.id, n: n, k: i, big: !!big }); }
    mobsOf(id).forEach(function (m) { if (mobs.indexOf(m) < 0) mobs.push(m); });
  }
  for (i = 0; i < M; i++) this.q.push({ type: mobs[Math.floor(sim.rand() * mobs.length)], n: n });
  var HN = DS.standHeroN(n, sim.rand(), sim.rand(), sim.rand()), HC = ST.hero.cls;
  for (i = 0; i < HN; i++) {      // 2.9.1 이름 잃은 영웅 (물결을 막는 데 쓰러뜨릴 필요는 없다. 무리처럼 다음 물결로 이어진다)
    var hp = this.spot(sim), hu = DS.standHeroSpec(HC[Math.floor(sim.rand() * HC.length)], DS.standK(n, this.g));
    hu.id = 'sh' + (++this.hid); hu.x = hp.x; hu.y = hp.y; hu.stdW = n; hu.grp = 'w' + n;
    var hn = sim.add(hu); if (hn) { hn.aggro = true; hn.busy = 1.2 + i * 0.4; hn.gauge = 50; this.h++; sim.emit({ t: 'stdHero', id: hn.id, n: n, k: i, first: this.h === 1 }); }
  }
  this.plan[n] = { b: wv.left, m: M, carry: carry };
  if (wv.left) this.open.push(wv); else this.cleared(sim, wv);
  this.rest = false;
  sim.emit({ t: 'stdWave', n: n, b: B, m: M, carry: carry, w: this.w });
};
SP.spawn = function (sim, it) {
  var p = this.spot(sim), u = this.mk(sim, it.type, { x: p.x, y: p.y, grp: 'w' + it.n, hm: ST.mobHp, am: ST.mobAtk });
  u.std = 'm'; u.stdW = it.n;
  var nu = sim.add(u); if (nu) { nu.aggro = true; nu.busy = 0.25 + sim.rand() * 0.3; nu.gauge = 40; this.made[it.n] = (this.made[it.n] || 0) + 1; if (this.rg[it.n]) this.rageOn(nu, this.rg[it.n]); }
  return nu;
};

SP.rageOn = function (u, e) {
  var o = u.stdE || 0; if (e <= o || u.dead) return;
  var f = (1 + ST.rage.per * e) / (1 + ST.rage.per * o);
  u.atk = Math.round(u.atk * f); u.mag = Math.round(u.mag * f); u.stdE = e;
};
SP.rage = function (sim, n, e) {
  this.rg[n] = e; var self = this;
  sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy' && u.stdW === n) self.rageOn(u, e); });
  sim.emit({ t: 'stdEnrage', n: n, e: e, p: Math.round(ST.rage.per * e * 100) });
};
SP.cleared = function (sim, wv) {
  this.w++;
  var i = this.open.indexOf(wv); if (i >= 0) this.open.splice(i, 1);
  sim.emit({ t: 'stdClear', n: wv.n, w: this.w });
  if (wv.n === this.n && this.next == null && !this.done) {      // 지금 물결을 막았다: 숨을 돌리고 다음 물결
    this.next = sim.t + ST.rest; this.rest = true;
    this.allies(sim).forEach(function (u) { sim.heal(u, u.mhp * ST.heal, true); if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * ST.mana); });
    sim.emit({ t: 'stdRest', n: this.n + 1, dur: ST.rest, w: this.w });
  }
};
SP.tick = function (sim, dt) {
  if (this.done) { sim.combat = true; return; }
  sim.combat = true;      // 숨 돌리는 동안에도 싸움이다 (들판의 쉼 · 끝난 싸움의 정리가 끼어들지 않게)
  var t = sim.t;
  if (this.q.length && t >= this.qT) {
    this.qT = t + 0.4;
    var room = Math.min(3, ST.live - this.liveFoes(sim));
    while (room-- > 0 && this.q.length) this.spawn(sim, this.q.shift());
  }
  if (this.next != null && t >= this.next && this.n < ST.waveMax) { this.next = null; this.wave(sim); }
  for (var oi = 0; oi < this.open.length; oi++) { var ow = this.open[oi], re = DS.standRage(t - ow.t0); if (re > (this.rg[ow.n] || 0)) this.rage(sim, ow.n, re); }      // 2.9.1 광폭: 막지 못한 물결은 시간이 갈수록 거세진다
  var cur = this.open.length ? this.open[this.open.length - 1] : null;
  if (cur && cur.n === this.n && this.next == null && t - cur.t0 >= ST.tmax) { this.next = t; sim.emit({ t: 'stdPress', n: this.n + 1 }); }      // 너무 오래 끌면 다음 물결이 그냥 온다
  if (t - this.t0 > ST.simMax) this.end(sim, null);
};
SP.died = function (sim, v, by) {
  var self = this;
  if (v.side === 'enemy') {
    if (v.std === 'b') {
      this.b++;
      for (var i = 0; i < this.open.length; i++) { var wv = this.open[i], j = wv.ids.indexOf(v.id); if (j >= 0) { wv.left--; if (wv.left <= 0) this.cleared(sim, wv); break; } }
    } else if (v.std === 'm') this.k++;
    else if (v.std === 'h') { this.k++; this.hk++; }
    return;
  }
  if (v.side !== 'ally' || (v.role !== 'cmd' && v.role !== 'merc') || this.done) return;
  this.fall.push({ id: v.id, n: this.n, t: Math.round(sim.t - this.t0) });
  sim.emit({ t: 'stdFall', id: v.id, n: this.n, left: this.allies(sim).length });
  var live = this.allies(sim), cmds = live.filter(function (u) { return u.role === 'cmd'; });
  if (v.role === 'cmd') {      // 따르던 가문원은 가장 가까운 가주에게 (흩어지지 않는다)
    sim.units.forEach(function (m) { if (!m.dead && m.owner === v.id && m.role === 'merc') { var c = near(m, cmds); if (c) m.owner = c.id; } });
    if (sim.leader === v.id) { var c0 = cmds[0]; if (c0) { sim.leader = c0.id; sim.emit({ t: 'leader', id: c0.id }); } }
  }
  if (!cmds.length && live.length) {      // 가주가 모두 쓰러졌다: 남은 가문원끼리 (가장 센 이를 따라)
    var lead = live.slice().sort(function (a, b) { return (b.L || 0) - (a.L || 0) || b.hp - a.hp; })[0];
    live.forEach(function (m) { var o = sim.byId[m.owner]; if (!o || o.dead || o.side !== 'ally') m.owner = lead.id; });
    lead.owner = lead.id;
  }
  if (!live.length) this.end(sim, v);
};
function near(u, list) { var best = null, bd = 1e9; list.forEach(function (c) { var d = Math.abs(c.x - u.x) + Math.abs(c.y - u.y); if (d < bd) { bd = d; best = c; } }); return best; }
SP.end = function (sim, v) {
  if (this.done) return;
  this.done = true; this.over = sim.t;
  if (v) { this.lastId = v.id; this.last = this.names[v.id] || v.mn || v.name || ''; }
  this.q.length = 0;
  sim.emit({ t: 'stdEnd', w: this.w, n: this.n, b: this.b, last: this.last });
};
SP.rec = function () { return { g: this.g, w: this.w, r: this.n, b: this.b, k: this.k, last: this.last, t: Math.max(0, Math.round((this.over || 0) - this.t0)), p: DS.standPeace(this.w) }; };


DS.standBuild = function (s, o) {
  o = o || {};
  var specs = DS.standRoster(s), std0 = null;
  var sim = new DS.Sim({ map: MAP.slice(), units: [], seed: o.seed || 1, inv: o.inv || s.items || {}, mode: 'scn', mk: function (type, q) { return std0 ? std0.mk(sim, type, q) : DS.enemySpec(type, (q && q.L) || 1, q); } });
  sim.heroId = 'c' + s.hero;
  var pos = DS.formation ? DS.formation(specs, STARTS) : specs.map(function (u, i) { return STARTS[i % STARTS.length]; }), first = null;
  specs.forEach(function (u, i) {
    u.x = pos[i][0]; u.y = pos[i][1]; u.hp = u.mhp; u.mp = u.mmp; u.auto = true; u.hx = HOLD[0]; u.hy = HOLD[1];
    var nu = sim.add(u); if (nu && nu.role === 'cmd' && !first) first = nu;
  });
  sim.leader = first ? first.id : null; sim.hunt = true;
  var std = std0 = new Std(s, sim, specs, o);
  sim.std = std;
  if (DS.trioArm) DS.trioArm(sim, s, { carry: o.trioCarry });      // 삼합 (trio.js): 맹주와 출전한 가주 둘의 짝 (모든 가주가 싸워도 삼합은 출전 셋)
  return { sim: sim, std: std, specs: specs };
};

DS.standRun = function (s, o) {
  o = o || {};
  var B = DS.standBuild(s, o), sim = B.sim, std = B.std, step = o.step || 0.5, guard = 0;
  while (!std.done && guard++ < (ST.simMax + 60) / step) { sim.update(step); var ev = sim.drain(); if (o.onEv) o.onEv(ev, sim); }
  if (!std.done) std.end(sim, null);
  var r = std.rec(); r.allies = B.specs.length; r.sim = sim;
  return r;
};


function E(s) { if (!s.eg || typeof s.eg !== 'object') { if (DS.egFix) DS.egFix(s); else s.eg = {}; } return s.eg; }
function heroPid(s) { var h = s.chars && s.chars[s.hero]; return h && h.pid ? h.pid : 0; }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f<>&"]/g, '')).slice(0, n).join(''); }
function nat(v, hi) { v = Math.round(+v); return isFinite(v) && v > 0 ? Math.min(hi, v) : 0; }
DS.standFixRec = function (h) {      // 기록 칸 거르기 (save.eg.stand · hist 의 줄 모두)
  var o = { w: nat(h.w, 999), r: nat(h.r, 999), b: nat(h.b, 9999), k: nat(h.k, 99999), t: nat(h.t, 1e7), last: clean(h.last, 16) };
  o.r = Math.max(o.r, o.w); o.p = +h.p >= ST.minY && +h.p <= ST.maxY ? Math.round(+h.p) : DS.standPeace(o.w);
  if (+h.lp >= 1) o.lp = Math.round(+h.lp);
  return o;
};
DS.standOf = function (s) { var e = s && s.eg, st = e && e.stand; return st && typeof st === 'object' && +st.g === (e.gen || 1) ? st : null; };      // 이 대의 것 (치르는 중이거나 끝냈다)
DS.standDone = function (s) { var st = DS.standOf(s); return st && !st.on ? st : null; };
DS.standOn = function (s) { var st = DS.standOf(s); return !!(st && st.on); };
DS.standHist = function (s) { var e = s && s.eg; return ((e && e.hist) || []).filter(function (h) { return h && h.w != null; }); };
DS.standBest = function (s) { var b = null; DS.standHist(s).forEach(function (h) { if (!b || h.w > b.w) b = h; }); return b; };
DS.standYears = function (s) { var d = DS.standDone(s); return d ? d.p : (DS.EG ? DS.EG.years : 20); };      // 이번에 열 창의 길이
DS.standMark = function (s, seed) {
  var e = E(s); e.stand = { g: e.gen || 1, on: 1, w: 0, r: 0, b: 0, k: 0, t: 0, last: '', at: Math.round(+s.time || 0), seed: Math.round(+seed || 0) || 1 };
  return e.stand;
};
DS.standNote = function (s, std) { var st = DS.standOf(s); if (!st || !st.on || !std) return st; st.w = std.w; st.r = std.n; st.b = std.b; st.k = std.k; st.t = Math.round((std.over || 0) - std.t0) || st.t; return st; };

DS.standClose = function (s, rec, late) {
  var e = E(s), g = e.gen || 1, r = DS.standFixRec(rec || {}), st = DS.standOf(s) || {};
  r.lp = heroPid(s) || r.lp;
  e.stand = { g: g, on: 0, w: r.w, r: r.r, b: r.b, k: r.k, t: r.t, last: r.last, p: r.p, at: st.at || 0 };
  if (late) e.stand.late = 1;
  if (r.lp) e.stand.lp = r.lp;
  if (!Array.isArray(e.hist)) e.hist = [];
  var h = e.hist.filter(function (x) { return x && +x.g === g; })[0];
  if (!h) { h = { g: g, t: Math.max(0, Math.round((+s.time || 0) - (e.t0 || 0))) }; e.hist.push(h); e.hist.sort(function (a, b) { return a.g - b.g; }); }
  h.w = r.w; h.r = r.r; h.b = r.b; h.p = r.p; h.last = r.last; if (r.lp) h.lp = r.lp;
  var lg = s.lin && s.lin.log;
  if (Array.isArray(lg) && r.lp) { lg.push({ t: 'stand', s: Object.keys(s.cleared || {}).length, tm: Math.round(+s.time || 0), a: r.lp, x: { w: r.w, p: r.p, g: g, at: '어스름의 문' } }); if (lg.length > 300) lg.splice(0, lg.length - 300); }
  return e.stand;
};

DS.standFix = function (s) {
  var e = s && s.eg; if (!e) return;
  var st = e.stand;
  if (!st || typeof st !== 'object' || Array.isArray(st) || !(+st.g >= 1)) { delete e.stand; return; }
  var g = Math.round(+st.g), on = !!st.on, late = !!st.late, at = Math.max(0, Math.round(+st.at || 0)), seed = Math.round(+st.seed || 0), r = DS.standFixRec(st);
  e.stand = { g: g, on: on ? 1 : 0, w: r.w, r: r.r, b: r.b, k: r.k, t: r.t, last: r.last, p: r.p, at: at };
  if (seed) e.stand.seed = seed; if (late) e.stand.late = 1; if (r.lp) e.stand.lp = r.lp;
  if (on && g === (e.gen || 1) && s.chars) {
    DS.standClose(s, e.stand, true);
    DS.charList(s).forEach(function (c) { if (c.hp != null) c.hp = 1; c.mp = 1; }); (s.mercs || []).forEach(function (m) { m.hp = 1; });
  } else if (on) e.stand.on = 0;
};

DS.standMeta = function (s) { try { var m = DS.Save && DS.Save.meta && DS.Save.meta().egs, e = E(s); return m && m.seed === e.seed && m.g === (e.gen || 1) ? m : null; } catch (x) { return null; } };
DS.standMetaSet = function (s, rec, on) { try { var e = E(s); if (DS.Save && DS.Save.setMeta) DS.Save.setMeta({ egs: { seed: e.seed, g: e.gen || 1, w: rec ? rec.w || 0 : 0, r: rec ? rec.r || rec.n || 0 : 0, b: rec ? rec.b || 0 : 0, on: on ? 1 : 0 } }); } catch (x) {} };



var TX = DS.STAND_TXT = {
  title: '마지막 물결', sub: '마지막 물결', ban: '한 뼘 열린 문 앞, 넘겨주기 전의 싸움',
  fallT: '이 싸움에서만 빠진다', rest: '숨을 고른다. 다음 물결이 온다', press: '물결이 겹쳐 밀려온다', clearF: '막았다',
  quitB: '내려놓기', quitH: '칼을 내려놓을까?', quitP: '지금까지 막은 물결 {w}번이 이 대의 기록이 된다. 다시 싸울 수 없다.', quitY: '내려놓는다', quitN: '더 싸운다',
  quest: '물결 {n} · 막은 물결 {w} · 남은 이 {k}명', questRest: '숨 돌리기 · 막은 물결 {w} · 남은 이 {k}명', questEnd: '막은 물결 {w}',
  wave: '물결 {n}',
  heroN: '이름 잃은 {t}', heroF: '이름을 잃은 영웅이 어스름 편에 섰다', heroT: '이름 잃은 영웅',
  rageT: '광폭화 {e}단계', rageS: '물결 {n}의 적이 {p}% 더 세게 친다', rageF: '광폭 {e}',
  rageIn: '광폭까지 {s}초', rageNext: '광폭 {e}단계 · 다음 단계까지 {s}초', rageMax: '광폭 {e}단계 · 끝까지 거세다',
  waveL: ['문틈이 운다', '아직 가볍다. 아직은', '발밑이 울린다', '보스가 둘이다', '하늘이 어두워진다', '숨이 차오른다', '방패에 금이 간다', '어스름이 웃는다', '이름을 부르며 버틴다',
          '물결이 겹친다', '칼이 무거워진다', '발이 땅에 붙는다', '어스름이 숨을 들이쉰다', '그래도 선다', '문틈이 넓어진다', '누가 아직 서 있나', '셀 수가 없다', '한 번만 더',
          '눈을 감아도 보인다', '끝이 없다'],
  waveM: '막으면 {yw}', waveX: '이제 해를 세지 않는다',
  mar: ['악! 물결 {n}이라는 것이다!', '악! 열외는 없다는 것이다!', '악… 아직 기합은 있다는 것이다'],
  fall: ['…조금만 쉰다', '다음은 너희가 막아라', '칼이 무겁다', '여기까지다', '먼저 앉는다', '…문을 부탁한다', '숨이… 차다', '한 번만 더… 못 하겠다', '아이들은 뒤로', '아직 안 졌다'],
  fallHero: ['…깃대는 세워 둬라', '다들 버텨라', '넘겨줄 게 많은데'], fallKin: ['…조금만 눕겠습니다', '다음엔 더 버틸게요', '무섭지 않아요'], fallMar: ['악… 열외를 신청한다는 것이다'],
  endT: '물결이 넘쳤다', endS: '물결 {w}번을 막았다', endS0: '한 번도 막지 못했다', endQ: '칼을 내려놓았다',

  rEye: '{n}대째의 마지막 물결', rTitle: '물결 {w}번', rTitle0: '물결을 막지 못했다',
  rW: '막은 물결', rR: '닿은 물결', rB: '쓰러뜨린 보스', rT: '버틴 시간', rLast: '끝까지 선 이 {a}', rLastQ: '모두 칼을 내려놓았다',
  rPeace: '어스름은 {yw} 동안 문 앞에 오지 못한다.', rPeace0: '그래도 문 앞은 {yw} 동안 조용하다.',
  rBest: '가문의 기록이다. 지난 기록은 {b}번.', rBest1: '가문의 첫 기록이다.', rBestKeep: '가문의 기록은 {n}대째의 {b}번.', rLate: '싸우는 도중에 끝났다. 그때까지 막은 물결로 적는다.', rGo: '계속',
  rMeta: '이 대의 마지막 물결은 이미 치렀다. 그때의 기록으로 이어 간다.',

  cH: '마지막 물결', cL: ['싸우는 이 {k}명. 맹주와 가주 {c}, 가문원 {m}.', '물결마다 적이 12%씩 더 강해지고, 그 힘이 쌓인다. 한 대에 한 번뿐이다.', '한 물결을 35초 안에 막지 못하면 적이 광폭해진다. 12초마다 한 단계씩, 20%씩 더 세진다.', '쓰러져도 죽지 않는다. 그 싸움에서만 빠진다.', '물결 하나를 막을 때마다 평화가 {pw}씩 는다. {fy}부터는 한 해씩 는다. 가장 길면 {hi}.'],

  chron: '{a}{이가} 어스름의 문 앞에서 물결을 {ww} 막았다. 평화 {yw}.', chron0: '{a}{이가} 어스름의 문 앞에 섰다. 물결은 금방 넘쳤다. 평화 {yw}.',
  poster: '물결 {w}', posterBest: '마지막 물결 최고'
};
function bat(w) { w = String(w).replace(/[」』"'\)\]\s.…]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fillT(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); }); }
DS.standFill = fillT;

var ev0 = DS.linEvText;
if (ev0) DS.linEvText = function (s, e) {
  if (e && e.t === 'stand') { var x = e.x || {}, a = DS.linName ? DS.linName(s, e.a) : ''; return fillT(+x.w > 0 ? TX.chron : TX.chron0, { a: a || '맹주', ww: DS.standWW(+x.w || 0), yw: DS.standYW(+x.p || ST.minY) }); }
  return ev0(s, e);
};
DS.standWaveTitle = function (n) { return fillT(TX.wave, { n: n }); };
DS.standWaveLine = function (n) { var t = waveLine(n); return n > 1 ? '적의 힘 ' + (Math.round(DS.standGrow(n) * 10) / 10) + '배' + (t ? ' · ' + t : '') : t; };
function waveLine(n) {
  var L = TX.waveL, ln = L[Math.min(L.length - 1, n - 1)], per = ST.perW || 1;
  if (n * per <= (ST.fastY || ST.maxY)) return ln + ' · ' + fillT(TX.waveM, { yw: DS.standYW(DS.standPeace(n)) });      // 2.15.1: 다섯 해씩 느는 물결마다 「막으면 n 해」
  if (n % 5 === 0) return DS.standPeace(n) < ST.maxY || DS.standPeace(n - 1) < ST.maxY ? fillT(TX.waveM, { yw: DS.standYW(DS.standPeace(n)) }) : TX.waveX;      // 그 뒤로는 다섯 물결마다
  return ln;
};
DS.standQuest = function (std) {
  if (!std) return TX.title;
  var sim = DS.G && DS.G.sim, k = sim && sim.std === std ? std.allies(sim).length : std.liveN || 0;
  if (std.done) return fillT(TX.questEnd, { w: std.w });
  return fillT(std.rest ? TX.questRest : TX.quest, { n: std.n || 1, w: std.w, k: k });
};
function hsh(t) { t = String(t); var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
DS.standFallWord = function (s, u, nm, i) {
  var L = u.role === 'merc' ? TX.fallKin : u.ch === +s.hero ? TX.fallHero : u.cls === 'mar' ? TX.fallMar : null, pool = L && (hsh(nm) + i) % 3 !== 2 ? L : TX.fall;
  return pool[(hsh(nm + ':' + i)) % pool.length];
};


if (typeof document === 'undefined') return;
var U = DS.ui; if (!U) return;
var G = DS.G, esc = U.esc;
function sv() { return G.save; }
function persist() { try { U.persist(); } catch (x) {} }
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function heroNm(s) { try { return s.name || DS.charName(s.chars[s.hero]); } catch (x) { return '맹주'; } }
function say(k, t, x) { var l = DS.say ? DS.say(k, t) : { w: k, t: t }; if (x) for (var q in x) l[q] = x[q]; return l; }

var LINES = {

    intro: [
      '한 뼘 열린 문 앞. 문틈이 운다. 저쪽에서 무엇이 밀고 있다.',
      '{a}{은는} 문 앞에 깃대를 꽂았다. 넘겨주기 전에 할 일이 하나 남았다.',
      ['chat', '문틈 소리 들리냐. 넘어오려는 거다.'],
      ['chat', '물결로 온다. 막는 만큼 오래 조용하다.'],
      '탑에 밴 목소리가 낮게 울린다. 김철수가 서 있던 날의 메아리다.',
      { w: '김철수의 메아리', t: '…무서우면 옆 사람을 봐라. 그 사람도 너를 믿고 서 있다.' },
      ['hero', '봤습니다. 많습니다.'],
      '깃발이 줄을 섰다.',
      { roll: 1 },
      ['mar', '악! 전원 집합이라는 것이다! 열외는 없다는 것이다!', '악! 산 사람 전원 집합이라는 것이다! 선대도 집합이라는 것이다!']
    ],
    kin: '아이들도 칼을 들었다. 칼을 쥐는 것은 오늘이 마지막이다.',
    heroLast: '물결을 막는 만큼, 아이들이 칼 없이 자랍니다.',
    chatNext: '지난 대는 몇 번 막았더라. 누가 적어 놨지?',      // 2대째부터
    chatFirst: 'ㅋㅋ 몇 번 막나 보자. 난 많이에 건다.',      // 첫 대

    outro: {
      last: '마지막 사람이 무릎을 꿇었다. 그 순간 문틈이 조용해졌다.', all: '모두 칼을 내려놓았다. 문틈이 조용해졌다.',
      stood: '{a}{이가} 끝까지 서 있었다.',
      held: '물결을 {ww} 막았다. 어스름은 {yw} 동안 문 앞에 오지 못했다.', held0: '물결을 한 번도 막지 못했다. 그래도 문 앞은 {yw} 동안 조용했다.',
      c30: '…손가락이 모자란다. 발가락도 모자란다.', c20: '{ww}. 자랑해라. 우리가 먼저 하고 있다.', c10: '{ww}. 나쁘지 않다. 우리 때보다 낫다.', c0: 'ㅋㅋ 짧다. 그래도 섰다. 그게 어디냐.',
      best: '지난 기록 {b}번을 넘었다. 내기는 내가 졌다.',
      dawn: '{yw}{이가} 지나면 아이들이 다 큰다. 칼은 내려놔라.',
      hero: '네. 이제 넘겨주겠습니다.',
      mar: '악! 칼을 내려놓는 것도 기합이라는 것이다!', marA: '악… 내려놓는 법은 나도 늦게 배웠다는 것이다.',
      end: '그날 밤, 모두 칼을 씻어 벽에 걸었다. 다시 꺼낼 날은 {yw} 뒤다.'
    }
  };


DS.standIntroLines = function (s) {
  var R = DS.standRoster(s), names = R.map(function (u) { return u.stdN || u.name || ''; }).filter(Boolean), kin = R.filter(function (u) { return u.role === 'merc'; }).length, g = DS.egGen(s), hn = heroNm(s), more = Math.max(0, names.length - 10);
  var show = names.slice(0, 10), roll = show.join('. ') + '.' + (more ? ' 그리고 ' + more + '명.' : '');
  var out = LINES.intro.map(function (l) {      // [화자, 글, 선대일 때의 글] · 지문 · { w, t } · { roll: 1 } 은 줄을 선 이름들
    if (l.roll) return { t: roll, roll: show };
    return typeof l === 'string' ? fillT(l, { a: hn }) : l instanceof Array ? say(l[0], l[1], l[2] ? { a: l[2] } : null) : { w: l.w, c: 'elder_mundong', t: l.t };
  });
  if (kin) out.push(LINES.kin);
  out.push(say('hero', LINES.heroLast));
  out.push(say('chat', g > 1 ? LINES.chatNext : LINES.chatFirst));
  out.push(say('memo', '물결마다 보스와 무리가 는다. 그 물결의 보스를 모두 쓰러뜨리면 막은 것이다. 35초 안에 못 막으면 그 물결의 적이 광폭해져 갈수록 세게 친다. 쓰러진 이는 이 싸움에서만 빠진다.'));
  return out;
};

DS.standOutroLines = function (s, rec) {
  var w = rec.w || 0, p = rec.p || DS.standPeace(w), v = { ww: DS.standWW(w), yw: DS.standYW(p), a: rec.last || '' }, hn = heroNm(s), best = rec.prevBest, out = [];
  var L = LINES.outro;
  out.push(rec.last ? L.last : L.all);
  if (rec.last) out.push(fillT(L.stood, v));
  out.push(fillT(w > 0 ? L.held : L.held0, v));
  out.push(say('chat', fillT(w >= 30 ? L.c30 : w >= 20 ? L.c20 : w >= 10 ? L.c10 : L.c0, v)));
  if (best != null && w > best) out.push(say('chat', fillT(L.best, { b: best })));
  out.push(say('dawn', fillT(L.dawn, v)));
  out.push(say('hero', L.hero));
  out.push(say('mar', L.mar, { a: L.marA }));
  out.push(fillT(L.end, v));
  return out;
};

DS.standResult = function (s, rec, cb, o) {
  o = o || {};
  var w = rec.w || 0, p = rec.p || DS.standPeace(w), g = rec.g || DS.egGen(s), cu = function (n) { return '<b class="num" data-cu="' + n + '">' + n + '</b>'; };
  var hist = DS.standHist(s).filter(function (h) { return h.g !== g; }), best = null; hist.forEach(function (h) { if (!best || h.w > best.w) best = h; });
  var bl = best ? (w > best.w ? fillT(TX.rBest, { b: best.w }) : fillT(TX.rBestKeep, { n: best.g, b: best.w })) : TX.rBest1;
  var mm = Math.floor((rec.t || 0) / 60), ss = (rec.t || 0) % 60;
  var h = '<div class="result stdres' + (w >= 20 ? ' high' : '') + '"><div class="std-sky" aria-hidden="true"></div><p class="eyebrow">' + esc(fillT(TX.rEye, { n: g })) + '</p><h2>' + esc(w > 0 ? fillT(TX.rTitle, { w: w }) : TX.rTitle0) + '</h2>' +
    '<div class="recn std-n"><span><b>' + cu(w) + '<small>번</small></b><i>' + esc(TX.rW) + '</i></span><span><b>' + cu(Math.max(rec.r || 0, w)) + '<small>번</small></b><i>' + esc(TX.rR) + '</i></span>' +
    '<span><b>' + cu(rec.b || 0) + '</b><i>' + esc(TX.rB) + '</i></span><span><b><b class="num">' + mm + '</b><small>분 </small><b class="num">' + ss + '</b><small>초</small></b><i>' + esc(TX.rT) + '</i></span></div>' +
    '<p class="std-last">' + esc(rec.last ? fillT(TX.rLast, { a: rec.last }) : TX.rLastQ) + '</p>' +
    '<p class="std-peace">' + esc(fillT(w > 0 ? TX.rPeace : TX.rPeace0, { yw: DS.standYW(p) })).split(esc(DS.standYW(p))).join('<b>' + esc(DS.standYW(p)) + '</b>') + '</p>' +
    '<p class="dim std-best">' + esc(bl) + '</p>' + (o.late ? '<p class="dim">' + esc(TX.rLate) + '</p>' : '') + (o.meta ? '<p class="dim">' + esc(TX.rMeta) + '</p>' : '') +
    '<button class="btn gold wide" data-close>' + esc(TX.rGo) + '</button></div>';
  var ov = U.overlay(h, 'modal center stdov' + (calm() ? ' calm' : ''));
  if (U.hydrate) U.hydrate(ov);
  setTimeout(function () { [].slice.call(ov.querySelectorAll('[data-cu]')).forEach(function (el, i) { setTimeout(function () { if (U.countUp) U.countUp(el, +el.dataset.cu, 700); }, i * 160); }); }, calm() ? 0 : 300);
  rec.prevBest = best ? best.w : null;
  ov.onclose = function () { if (cb) cb(); };
  return ov;
};

var busy = false;      // 결과 · 맺음이 떠 있는 동안 (꺼졌다 연 판의 안내가 겹쳐 뜨지 않게)
function after(s, rec, o, leave) {
  busy = true;
  DS.standMetaSet(s, rec, 0);
  DS.standResult(s, rec, function () {
    U.story(DS.standOutroLines(s, rec), function () {
      busy = false;
      if (leave) leave();      // 싸움터를 걷고 마을로 (그래야 창을 열 수 있다)
      var r = DS.egStart(s); persist();
      if (r) setTimeout(function () { if (DS.egPassOn(s) && !document.querySelector('.ov.egpass')) DS.egPassOpen(s); }, leave ? 500 : 0);
      else U.toast((DS.egCanStart(s) || {}).why || '', 3000);
    }, TX.title);
  }, o);
}
DS.standGo = function (S) {
  S = S || sv(); var can = DS.egCanStart(S);
  if (!can.ok) { U.A('cancel'); U.toast(can.why, 3000); return null; }
  var d = DS.standDone(S);
  if (d) { after(S, d, { late: !!d.late }); return null; }
  var m = DS.standMeta(S);
  if (m) { var rc = DS.standClose(S, { w: m.w, r: m.r, b: m.b }, true); persist(); after(S, rc, { meta: 1 }); return null; }      // 기기에 남은 기록: 되돌린 저장이다. 다시 싸우지 않는다
  U.story(DS.standIntroLines(S), function () {
    var seed = ((Date.now() & 0x3fffffff) ^ ((S.eg && S.eg.seed) || 0)) >>> 0 || 1;
    DS.standMark(S, seed); DS.standMetaSet(S, null, 1); persist();
    var go = function () { if (DS.standScene) DS.standScene(seed); };
    if (DS.stageFade) DS.stageFade(go, 520); else go();      // 검게 가라앉았다가 문 앞에서 걷힌다
  }, TX.title);
  return true;
};

DS.standFinale = function (S, std, leave) {
  var rec = std.rec(); if (!rec.last && !std.lastId) rec.last = '';
  var cl = DS.standClose(S, rec); DS.standMetaSet(S, rec, 0); persist();
  rec.p = cl.p;
  if (G.view) G.view.stdFin = G.view.time || 0;
  setTimeout(function () { if (DS.vban) DS.vban('lose', std.lastId ? TX.endT : TX.endQ, rec.w > 0 ? fillT(TX.endS, { w: rec.w }) : TX.endS0, calm() ? 1400 : 2000); U.A('slam'); if (DS.Audio.bgm) DS.Audio.bgm('mourn'); }, calm() ? 200 : 900);
  setTimeout(function () { G.ending = true; after(S, rec, {}, leave); }, calm() ? 1800 : 3400);
};

DS.standLate = function (s) { var d = DS.standDone(s); return !!(d && d.late && !(s.eg && s.eg.pass)); };
DS.standLateGo = function (s) {
  s = s || sv(); var d = DS.standDone(s); if (busy || !d || !DS.standLate(s) || document.querySelector('.ov.stdov')) return;
  var can = DS.egCanStart(s); if (!can.ok) return;
  after(s, d, { late: 1 });
};

DS.standOnWave = function (s, std, e) { var st = DS.standOf(s); if (st && st.on) { st.r = e.n; } if (G.view) G.view.stdN = e.n;
  var mar = G.sim && G.sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && u.role === 'cmd' && u.cls === 'mar'; })[0];
  if (mar && e.n % 5 === 0 && G.view && G.view.bark) G.view.bark(mar.id, fillT(TX.mar[(e.n / 5 - 1) % TX.mar.length], { n: e.n }), 2.6);
};

DS.standOnRage = function (std, e) {
  var v = { e: e.e, n: e.n, p: e.p };
  if (DS.vban) DS.vban('rage', fillT(TX.rageT, v), fillT(TX.rageS, v), calm() ? 1100 : 1500);
  U.A(e.e >= 3 ? 'slam' : 'warn');
  var sim = G.sim; if (sim && G.view) sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy' && u.std === 'b' && u.stdW === e.n) G.view.float(u.x + ((u.fw || 1) - 1) / 2, u.y, fillT(TX.rageF, v), '#ff4d6d', { dy: -26, life: 1.8 }); });
  if (G.view && !calm()) G.view.rageHit = 1;
  rageChip();
};
function rageChip() {
  var sg = document.getElementById('s-game'), std = G.stand && G.stand.std, sim = G.sim, el = document.getElementById('stdrage');
  if (!sg || !std || !sim || sim.std !== std || std.done || G.stand.fin) { if (el) el.remove(); return false; }
  var cur = std.open.length ? std.open[std.open.length - 1] : null;
  if (!cur || std.rest) { if (el) el.className = ''; return true; }
  if (!el) { el = document.createElement('div'); el.id = 'stdrage'; el.setAttribute('aria-live', 'off'); sg.appendChild(el); }
  var q = document.getElementById('quest'), sgr = sg.getBoundingClientRect(); if (q) { var r = q.getBoundingClientRect(); el.style.top = Math.round(r.bottom - sgr.top + 4) + 'px'; }
  var dt = sim.t - cur.t0, e = std.rg[cur.n] || 0, Q = ST.rage, left = Math.max(0, Math.ceil(DS.standRageAt(e) - dt)), t;
  if (e >= Q.max) t = fillT(TX.rageMax, { e: e }); else if (e > 0) t = fillT(TX.rageNext, { e: e, s: left }); else t = fillT(TX.rageIn, { s: left });
  if (el.textContent !== t) el.textContent = t;
  el.className = 'on' + (e > 0 ? ' hot' : left <= 10 ? ' warn' : '');
  return true;
}
DS.standRageChip = rageChip;
var rageIv = null;
DS.standRageWatch = function () { if (rageIv) clearInterval(rageIv); rageIv = setInterval(function () { if (!rageChip()) { clearInterval(rageIv); rageIv = null; } }, 250); };

DS.standOnHero = function (std, e) {
  var sim = G.sim, u = sim && sim.byId[e.id]; if (!u) return;
  if (G.view) G.view.float(u.x, u.y, u.name, '#c79bff', { dy: -24, life: 2.4, delay: 0.4 + e.k * 0.3 });
  if (e.first) setTimeout(function () { U.toast(TX.heroF, 2600); }, 1900);
};

DS.standConfirm = function (s) { var C = DS.standCount(s); return { h: TX.cH, L: TX.cL.map(function (t) { return fillT(t, { k: C.all, c: C.cmd, m: C.kin, lo: DS.standYW(ST.minY), hi: DS.standYW(ST.maxY), pw: DS.standYW(ST.perW || 1), fy: DS.standYW(ST.fastY || ST.maxY) }); }) }; };


DS.standView = function (v, std) { if (!v) return; v.std = std || null; v.stdN = 0; v.stdDark = 0; v.stdHit = 0; v.stdFin = null; v.stdBeat = 0; };
var VP = DS.View && DS.View.prototype;
if (VP) {
  VP.standFall = function (u) { this.stdHit = 1; if (!this.lite && !calm()) this.burst(u.x, u.y, ['#8f9ab3', '#cdd5e3', '#4a4458'], 10, { spd: 22, up: 16, life: 0.8 }); };
  VP.drawStand = function (g, dt) {
    var std = this.std; if (!std) return;
    var cm = calm(), W = this.W, H = this.H, n = std.n || 0, sim = this.sim;
    if (this.rageHit > 0) { this.rageHit = Math.max(0, this.rageHit - dt * 1.6); g.fillStyle = 'rgba(160,10,30,' + (this.rageHit * 0.28).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }      // 2.9.1 광폭: 붉게 번쩍
    var want = Math.min(0.42, 0.028 * n) + (std.done ? 0.3 : 0);
    this.stdDark = (this.stdDark || 0) + (want - (this.stdDark || 0)) * Math.min(1, dt * 1.5);
    var live = 0, tot = 0; if (sim) sim.units.forEach(function (u) { if (u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc')) { tot++; if (!u.dead) live++; } });
    std.liveN = live;
    var few = !std.done && tot > 1 && live <= Math.max(1, Math.ceil(tot / 4));
    this.stdHit = Math.max(0, (this.stdHit || 0) - dt * 0.6);
    var a = this.stdDark, hit = this.stdHit, beat = 0;
    if (few && !cm) { var ph = (this.time * 1.1) % 1; beat = Math.exp(-ph * 9) * 0.5; if (this.stdPh != null && ph < this.stdPh && (this.stdBeat || 0) < 40 && this.sfx) { this.stdBeat = (this.stdBeat || 0) + 1; this.sfx('heart'); } this.stdPh = ph; }
    if (a < 0.01 && hit < 0.01 && !few) return;
    if (this.lite) { g.fillStyle = 'rgba(10,6,22,' + (a * 0.6 + hit * 0.15).toFixed(3) + ')'; g.fillRect(0, 0, W, H); return; }
    var gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.22, W / 2, H / 2, Math.max(W, H) * 0.72);
    gr.addColorStop(0, 'rgba(10,6,22,' + (a * 0.35).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(' + (few ? '40,6,12' : '10,6,22') + ',' + Math.min(0.85, a + hit * (cm ? 0.2 : 0.45) + (few ? 0.18 + beat : 0)).toFixed(3) + ')');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  };
}
DS.standUiReady = true;
})();

;document.getElementById('firstLight').parts++;
