// 붉은 칸을 벗어나는 짧은 길. 누르기 전에는 길만 그리고, 누르면 평소와 같은 이동 명령을 보낸다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View || !DS.ui) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var dx = [0,1,0,-1], dy = [-1,0,1,0], dirs = ['위','오른쪽','아래','왼쪽'];
var btn, info, shown, pressed, send;

function available(s,u) {
  if (!s || s !== G.sim || s.result || s.expRound || (s.mode !== 'zone' && s.mode !== 'scn')) return false;
  if (!u || u.veil || u !== s.byId[G.sel] || u.dead || u.side !== 'ally' || u.role !== 'cmd' || u.casting) return false;
  if (G.hold || G.ending || G.aim || G.itemsOpen || (DS.Joy && (DS.Joy.live || DS.Joy.steer))) return false;
  if ((s.tri && s.tri.run) || (DS.trioUI && DS.trioUI.aim)) return false;
  return !(u.order && (u.order.t === 'skill' || u.order.t === 'item' || u.order.t === 'call')) &&
    s.dz && s.dz.ally && s.dz.ally[u.y*s.w+u.x];
}
function exitAt(s,x,y) {
  if (s.mode !== 'zone' || !G.zone) return false;
  var ps = G.zone.pois || [];
  for (var i=0;i<ps.length;i++) if (ps[i].t === 'exit') {
    var a = ps[i].tiles;
    for (var k=0;k<a.length;k++) if (a[k][0] === x && a[k][1] === y) return true;
  }
  return false;
}
// 한 걸음씩 넓힌다. 같은 거리에서는 게이지가 덜 들고, 가장 가까운 적에게서 멀어지는 쪽을 먼저 고른다.
// 부대의 길 찾기 기록을 건드리지 않는다. 다른 부대와 자리를 바꾸거나 들판 밖으로 나가지 않는다.
function plan(s,u) {
  if (!available(s,u) || (u.order && u.order.evade)) return null;
  var start = u.y*s.w+u.x, q = [{j:start,path:[],cost:0}], costs = {}, best = null;
  var foe = null, near = Infinity, i, v, d, n, j, x, y, c;
  for (i=0;i<s.units.length;i++) {
    v = s.units[i];
    if (v.dead || v.side !== 'enemy') continue;
    d = Math.abs(v.x-u.x)+Math.abs(v.y-u.y);
    if (d < near) { near = d; foe = v; }
  }
  costs[start] = 0;
  for (i=0;i<q.length;i++) {
    n = q[i];
    if (n.path.length >= 4 || (best && n.path.length >= best.path.length)) break;
    for (d=0;d<4;d++) {
      x = n.j%s.w+dx[d]; y = Math.floor(n.j/s.w)+dy[d]; j = y*s.w+x;
      if (!s.pass(u.mt,x,y) || s.occ[j] || exitAt(s,x,y)) continue;
      c = n.cost+s.stepCost(u,j);
      if (costs[j] <= c) continue;
      costs[j] = c;
      var dist = foe ? Math.abs(foe.x-x)+Math.abs(foe.y-y) : 0;
      if (s.dz.ally[j]) q.push({j:j,path:n.path.concat(j),cost:c});
      else if (!best || c < best.cost || (c === best.cost && dist > best.dist)) {
        best = {s:s,u:u,start:start,x:x,y:y,path:n.path.concat(j),cost:c,dist:dist};
      }
    }
  }
  return best;
}
DS.sidePlan = plan;
function same(a,b) {
  return a && b && a.s === b.s && a.u === b.u && a.start === b.start && a.path.join() === b.path.join();
}
function clear() {
  shown = null;
  if (btn && !btn.hidden) { btn.hidden = true; info.classList.remove('step-now'); }
}
function choose(e) {
  e.stopPropagation();
  var p = shown, old = pressed;
  pressed = null;
  if (!p || (old && !same(old,p)) || !same(p,plan(G.sim,p.u))) { clear(); return; }
  G.goal = G.guideExit = G.pendPoi = null;
  send(p.u,{t:'move',x:p.x,y:p.y,path:p.path.slice(),evade:true});
  if (G.view) G.view.mark = null;
  clear();
}
function init() {
  info = document.getElementById('info');
  btn = document.createElement('button'); btn.id = 'sideStep'; btn.type = 'button'; btn.hidden = true;
  btn.innerHTML = '<i></i><b>비키기</b><small></small>';
  info.insertBefore(btn,document.getElementById('infoFx'));
  btn.addEventListener('pointerdown',function () { pressed = shown; });
  btn.addEventListener('pointercancel',function () { pressed = null; });
  btn.addEventListener('click',choose);
  var css = document.createElement('style'), a = 'html body #app#app#app #s-game #bot.dock #info.step-now';
  css.textContent =
    a+'{overflow:visible}'+a+' #infoText{display:none}'+
    a+' #sideStep{position:relative;z-index:5;grid-area:1/2/3/3;flex:1 1 0;min-width:0;height:44px;margin:calc(var(--dk-info,24px) - 46px) 0 0;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 3px;white-space:nowrap;touch-action:manipulation;color:#f2fff6;background:linear-gradient(#226459,#123935 52%,#102924);border:1px solid #a1ffe2;border-radius:11px;box-shadow:0 0 0 2px #091917,0 3px 7px #060b12aa,inset 0 0 0 2px #77ffe533;font:inherit;text-shadow:0 1px 2px #00191e}'+
    a+' #sideStep b{font-size:14px}'+a+' #sideStep small{color:#aeffdc;font-size:12px}'+
    a+' #sideStep i{width:9px;height:9px;box-sizing:border-box;transform:rotate(var(--dir));border:solid #99ffda;border-width:3px 3px 0 0}'+
    a+' #sideStep:active{filter:brightness(1.35)}'+
    '@media(max-width:350px){'+a+' #sideStep{gap:4px}'+a+' #sideStep b{font-size:13px}}';
  document.head.appendChild(css);
}
DS.sideHud = function (u,danger,order) {
  var s = G.sim, p = danger && plan(s,u);
  if (!p) { clear(); return; }
  if (same(shown,p)) return;
  if (!btn) init();
  var d = [ -s.w,1,s.w,-1 ].indexOf(p.path[0]-p.start);
  send = order; shown = p;
  btn.style.setProperty('--dir',(90*d-45)+'deg');
  btn.lastChild.textContent = p.path.length+'칸';
  btn.setAttribute('aria-label',dirs[d]+'부터 '+p.path.length+'칸 비키기');
  info.classList.add('step-now'); btn.hidden = false;
};

// 공격이 떨어지기 직전에 벗어났을 때만 발끝에 바람이 스친다. 취소된 기술과 다시 밟은 칸은 세지 않는다.
var one = V.handle1;
function covers(a,x,y) {
  for (var i=0;i<a.length;i++) if (a[i][0] === x && a[i][1] === y) return true;
  return false;
}
function follow(v,s) {
  return v === G.view && s && s === G.sim && (s.mode === 'zone' || s.mode === 'scn') && !s.expRound &&
    !G.ending && !v.lowFx && !v.lite && !v.calmN && !DS.fxFreeze && DS.ART !== 'pixel';
}
V.handle1 = function (e,s) {
  if ((e.t === 'castEnd' || (e.t === 'move' && e.id === G.sel)) && follow(this,s)) {
    var v = this.vu[G.sel], u = v && v.u, t, p;
    if (u && !u.dead && u.side === 'ally' && u.role === 'cmd') {
      if (e.t === 'move') {
        for (var id in this.tele) {
          t = this.tele[id];
          if (t.side === 'enemy' && covers(t.tiles,v.tx,v.ty) && !covers(t.tiles,e.x,e.y))
            t.leftBy = {u:u,at:s.t,dx:e.x-v.tx,dy:e.y-v.ty};
        }
      } else if (!e.cancel) {
        t = this.tele[e.tid]; p = t && t.leftBy;
        if (p && p.u === u && s.t-p.at <= 0.6 && !covers(t.tiles,u.x,u.y) &&
            !s.dz.ally[u.y*s.w+u.x] && !(this.windUntil > s.t) && this.onScreen(u.x,u.y)) {
          this.windUntil = s.t+2.5;
          this.slipWind = {at:s.t,x:u.x*16+8,y:u.y*16+12,a:Math.atan2(p.dy,p.dx)};
          this.float(u.x,u.y,'아슬아슬!', '#acffe5',{life:0.66,dy:-7});
        }
      }
    }
  }
  return one.apply(this,arguments);
};
function wind(v,g) {
  var p = v.slipWind, s = v.sim;
  if (!p) return;
  var f = (s.t-p.at)/0.62;
  if (f < 0 || f >= 1 || !follow(v,s)) { v.slipWind = null; return; }
  g.save(); g.translate(p.x,p.y); g.rotate(p.a);
  g.globalAlpha *= (1-f)*(1-f);
  for (var d=-1;d<=1;d+=2) {
    g.beginPath(); g.moveTo(-14+15*f,d*1.5);
    g.quadraticCurveTo(-8+10*f,d*(7+4*f),5+6*f,d*(4+3*f));
    g.quadraticCurveTo(-6+10*f,d*(9+4*f),-14+15*f,d*1.5);
    g.fillStyle = d > 0 ? '#8affdf' : '#f1ffdb'; g.fill();
  }
  g.restore();
}

// 길의 꺾이는 곳마다 화살을 돌린다. 끝 칸은 지형 위에 네 귀만 그려 빈 칸이 보이게 둔다.
V.drawGround = function (g) {
  ground.apply(this,arguments);
  wind(this,g);
  var p = shown, s = this.sim;
  if (!p || p.s !== s || !available(s,p.u) || p.u.y*s.w+p.u.x !== p.start) return;
  var w = s.w, a = p.start, t = (this.calmN || this.lowFx || this.lite || G.pause || DS.fxFreeze || DS.ART === 'pixel') ? 0 : Math.sin(this.time*6);
  g.save(); g.lineJoin = g.lineCap = 'round';
  for (var i=0;i<p.path.length;i++) {
    var b = p.path[i], x = b%w*16+8, y = Math.floor(b/w)*16+8;
    g.save(); g.translate(x,y);
    g.rotate(b-a === 1 ? 0 : b-a === -1 ? Math.PI : b > a ? Math.PI/2 : -Math.PI/2);
    g.beginPath();
    if (i === p.path.length-1) {
      g.fillStyle = 'rgba(4,60,57,.65)'; g.fillRect(-6,-6,12,12);
      for (var k=0;k<4;k++) {
        g.moveTo(2.7,-6.4); g.lineTo(6.4,-6.4); g.lineTo(6.4,-2.7); g.rotate(Math.PI/2);
      }
    }
    g.moveTo(-1.5+t*.55,-2.6); g.lineTo(1.4+t*.55,0); g.lineTo(-1.5+t*.55,2.6);
    g.lineWidth = 2.8; g.strokeStyle = '#071e21'; g.stroke();
    g.lineWidth = 1.32; g.strokeStyle = '#91ffdb'; g.stroke();
    g.restore(); a = b;
  }
  g.restore();
};
})();
