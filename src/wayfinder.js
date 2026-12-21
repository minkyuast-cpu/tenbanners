// 지도의 셋은 지금 갈 수 있는 가까운 곳 하나씩만 보여 준다. 저장이나 수집 과제는 늘리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View || !DS.ui) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var kinds = ['rest','chest','stele'], names = {rest:'쉼터',chest:'보물 상자',stele:'표석'};
var plates = {}, colors = {rest:'#8ceecf',chest:'#ffdc89',stele:'#bfceff'};
function stamp(k) {
  if (plates[k]) return plates[k];
  var c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = c.height = 16;
  function r(x,y,w,h,col) { g.fillStyle = col; g.fillRect(x,y,w,h); }
  var ink = '#161622', trim = colors[k];
  if (k === 'rest') {
    r(2,11,12,4,ink); r(1,12,14,2,ink);
    r(3,12,10,2,'#966552'); r(3,12,3,1,'#ffe3a3'); r(11,12,2,1,'#f3ab5e');
    r(6,1,4,11,ink); r(8,3,3,9,ink); r(4,5,9,7,ink); r(3,7,11,4,ink);
    r(7,2,1,3,'#dbfff4'); r(7,4,3,7,trim); r(5,6,7,5,'#3ec8a3'); r(4,8,9,2,trim);
    r(7,6,2,6,'#fffbce'); r(6,9,5,2,'#fffbce'); r(12,2,1,2,trim); r(3,3,1,1,trim);
  } else if (k === 'chest') {
    r(1,4,14,10,ink); r(2,3,12,1,ink); r(0,5,16,5,ink);
    r(2,5,12,3,'#ca5838'); r(3,4,10,1,trim); r(2,5,12,1,'#ff9755');
    r(2,9,12,4,'#813632'); r(3,10,10,2,'#b0472c'); r(2,9,12,1,trim);
    r(3,5,1,8,'#e6af54'); r(12,5,1,8,'#d8953d'); r(1,7,14,1,trim);
    r(6,7,4,5,ink); r(7,8,2,3,'#ffdc6d'); r(7,8,2,1,'#fffbd5');
    r(12,1,1,5,'#fff7c0'); r(11,2,3,2,'#fff7c0');
  } else {
    r(3,4,10,10,ink); r(4,2,8,2,ink); r(6,1,4,1,ink); r(1,12,14,3,ink);
    r(4,4,8,8,'#707aa6'); r(4,4,6,8,'#a3b8ea'); r(5,3,6,1,trim); r(4,4,1,7,'#efffff');
    r(7,5,2,5,'#354078'); r(6,6,4,3,'#354078'); r(7,6,2,2,'#e4ffff');
    r(3,12,10,1,trim); r(2,13,12,1,'#686c92');
  }
  return plates[k] = c;
}
DS.wayIcon = function (g,k,x,y,size) {
  g.drawImage(stamp(k),Math.round(x - size/2),Math.round(y - size/2),size,size);
};
DS.wayOpen = function (sim,z,p) {
  if (!p || !p.fp || !names[p.t] || p.mini === false || p.used) return false;
  return p.t === 'rest' ? !!(sim.pl && !sim.pl.rest[p.k]) : !DS.fpDone(G.save,z.id,p.k);
};
// 강 건너가 바로 옆으로 보이지 않도록, 실제 이동 명령과 같은 지형 비용을 한 번만 잰다.
function nearest(z,sim,me) {
  var found = {}, pl = DS.partyL(G.save);
  sim.flood(me,400,2);
  z.pois.forEach(function (p) {
    if (!DS.wayOpen(sim,z,p)) return;
    var i = p.y*z.w+p.x, prev = found[p.t], len = 0;
    if (sim._st[i] !== sim.stamp || prev && prev.cost <= sim._d[i]) return;
    for (var j = i; sim._p[j] >= 0; j = sim._p[j]) len++;
    found[p.t] = {poi:p, cost:sim._d[i], steps:len};
  });
  // 보이는 적만 본다. 길에서 만날 수 있는 센 적은 정찰과 같은 기준으로 출발 전에 표시한다.
  var foes = sim.units.filter(function(u) { return !u.dead && !u.gone && u.side === 'enemy' && pl < DS.halfOfL(u.L); });
  kinds.forEach(function (k) {
    var a = found[k]; if (!a) return;
    for (var j = a.poi.y*z.w+a.poi.x; j >= 0 && !a.risk; j = sim._p[j]) {
      var x = j%z.w, y = Math.floor(j/z.w);
      for (var n=0; n<foes.length; n++) {
        var u = foes[n], reach = u.role === 'boss' ? 6 : sim.hushT > sim.t ? 2 : 4;
        if (Math.abs(u.x-x)+Math.abs(u.y-y) <= reach) { a.risk = true; break; }
      }
    }
  });
  return found;
}
DS.wayPanel = function (el,c,z,sim) {
  var me = sim.byId[G.sel], U = DS.ui;
  if (!el || !me || me.dead || c._places) return;
  var places = c._places = nearest(z,sim,me), busy = sim.combat || DS.travelHeld();
  var tip = sim.combat ? '싸움이 끝나면 갈 수 있다' : busy ? '지금은 이동할 수 없다' : '길에서 적을 만날 수 있다';
  el.innerHTML = '<div><b>가까운 곳으로 걷기</b><span>' + tip + '</span></div>' + kinds.map(function (k) {
    var a = places[k], desc = !a ? '없음' : !a.steps ? '여기' : a.steps + '칸';
    return '<button type="button" data-way="' + k + '" style="--ink:' + colors[k] + '"' + (!a || busy ? ' disabled' : '') +
      '><canvas width="16" height="16" aria-hidden="true"></canvas><span>' + names[k] + '<small>' + (a && a.risk ? '<b>위험</b> ' : '') + desc + '</small></span></button>';
  }).join('');
  kinds.forEach(function (k) {
    var b = el.querySelector('[data-way="'+k+'"]');
    DS.wayIcon(b.querySelector('canvas').getContext('2d'),k,8,8,16);
    b.addEventListener('click',function () {
      var menu = el.closest('.ov.menu'), a = places[k];
      if (!a || !menu || !menu.isConnected || menu.classList.contains('ghost')) return;
      var why = sim.byId[G.sel] !== me ? '부대가 바뀌었다' : DS.placeWalk(sim,a.poi);
      if (why) { U.A('cancel'); U.toast(why); return; }
      menu.close(); U.A('ok');
    });
  });
};
// 실제로 잡힌 길만 빌려 그린다. 전투 중에는 공격 예고가 잘 보이도록 길을 지운다.
function course(s) {
  if (!s || s !== G.sim || G.scn || G.ending || s.combat || G.aim) return null;
  var me = s.byId[G.sel], o = me && !me.dead && me.order;
  return o && o.t === 'move' && !o.joy && o.path && o.path.length ? o.path : null;
}
DS.wayLine = function (g,s,S,big) {
  var a = course(s);
  if (!a) return;
  var u = s.byId[G.sel];
  g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath();
  g.moveTo((u.x+.5)*S,(u.y+.5)*S);
  for (var i=0; i<a.length; i++) g.lineTo((a[i]%s.w+.5)*S,(Math.floor(a[i]/s.w)+.5)*S);
  g.lineWidth = big ? 8 : 5; g.strokeStyle = '#122539d9'; g.stroke();
  g.lineWidth = big ? 4 : 2.5; g.strokeStyle = '#83ffe2'; g.stroke(); g.restore();
};
// 날개가 위로 오를 때는 끝이 조금 늦게 따라온다. 짧은 걸음에는 새를 띄우지 않는다.
function swift(g,x,y,dir,t) {
  var beat = Math.sin(t*16), tip = Math.sin(t*16-.6);
  g.save(); g.translate(x,y-3-Math.sin(t*5)*1.2); g.scale(dir,1);
  g.beginPath(); g.ellipse(-1,5+Math.sin(t*5),3.5,1.1,0,0,Math.PI*2);
  g.fillStyle = '#101c3266'; g.fill();
  function wing(side) {
    g.beginPath(); g.moveTo(1,0); g.lineTo(side*1.8-1,beat*4-1);
    g.lineTo(-5+side,tip*6.6); g.lineTo(-3,beat*2.9+1); g.lineTo(-1,1); g.closePath();
    g.strokeStyle = '#143054'; g.lineWidth = 1.25; g.stroke();
    g.fillStyle = side > 0 ? '#8bf8fc' : '#2598c7'; g.fill();
  }
  g.lineJoin = 'round'; wing(-1);
  g.beginPath(); g.moveTo(-6,-1); g.lineTo(-2,-.6); g.lineTo(2,-2); g.lineTo(4,-2);
  g.lineTo(5,0); g.lineTo(2,1.8); g.lineTo(-2,1); g.lineTo(-6,3); g.lineTo(-4,.5); g.closePath();
  g.fillStyle = '#2a83c6'; g.strokeStyle = '#102039'; g.lineWidth = 1.5; g.stroke(); g.fill();
  g.fillStyle = '#fff9da'; g.fillRect(-.5,.1,4,1.4); g.fillStyle = '#ffc451'; g.fillRect(4.5,-1,2,1);
  g.fillStyle = '#0f1b2f'; g.fillRect(2.8,-1.5,1,1);
  wing(1); g.restore();
}
V.drawGround = function (g) {
  ground.call(this,g);
  var s = this.sim, a = course(s);
  if (!a) return;
  var calm = this.calmN || DS.fxFreeze || DS.fxLite() || DS.ART === 'pixel';
  var t = calm || this.lowFx ? 0 : this.time, n = Math.min(a.length,10), x, y, w = s.w;
  g.save();
  for (var i=0; i<n; i++) {
    x = a[i]%w*16+8; y = Math.floor(a[i]/w)*16+8;
    var r = i === a.length-1 ? 3.4 : 1.55+.38*Math.sin(6*t-i*.9);
    g.globalAlpha = 1-i*.058; g.strokeStyle = '#18384d'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(x,y-r-1); g.lineTo(x+r,y); g.lineTo(x,y+r+1); g.lineTo(x-r,y); g.closePath();
    g.stroke(); g.fillStyle = i === a.length-1 ? '#ffdd83' : '#92ffe5'; g.fill();
    g.fillStyle = '#fffde6'; g.fillRect(x-.6,y-1,1.2,1.4);
  }
  if (!calm && G.goal && a.length >= 4) {
    var lead = this.vu[G.sel], me = s.byId[G.sel];
    var f = lead ? Math.min(1,Math.abs(me.x-lead.x)+Math.abs(me.y-lead.y)) : 0;
    var b = a[2], c = a[1], dx = b%w - c%w;
    x = (b%w - f*dx)*16 + 8;
    y = ((1-f)*Math.floor(b/w) + f*Math.floor(c/w))*16 + 8;
    if (dx) this._wayDir = dx;
    g.globalAlpha = 1;
    swift(g,x,y,this._wayDir || 1,t);
  }
  g.restore();
};
})();
