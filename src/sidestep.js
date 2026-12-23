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
// 같은 걸음과 비용 안에서만 자리를 견준다. 붉은 칸 밖이라도 적의 기본 공격이 닿는 자리를 먼저 거른다.
// 미리 볼 때는 싸움의 표적, 장비 발동 기록, 난수에 손대지 않는다.
function opening(s,u,p) {
  var fx = u.fx || {}, range = s.reachAt(u,p.x,p.y), min = u.rng[0];
  var target = u.order && u.order.t === 'attack' && u.order.tid;
  var alone = true, mates = 0, i, v, d, hit, first, chain, ally, help, aim;
  p.risk = 0; p.dist = Infinity; p.rank = 0; p.reason = '';
  for (i=0;i<s.units.length;i++) {
    v = s.units[i];
    if (v === u || v.dead || v.veil) continue;
    d = DS.fpTile(p.x,p.y,v);
    if (v.side === 'enemy') {
      p.dist = Math.min(p.dist,d);
      if (v.rng && d <= s.reach(v)) p.risk++;
      if (!v.aggro || d > range || d < min) continue;
      if (v.id === target) aim = v;
      if (fx.stackHit && u._sk && u._sk.id === v.id) chain = v;
      if (!first && fx.firstHit && (!u._fh || !u._fh[v.id])) first = v;
      if (!hit || d < DS.fpTile(p.x,p.y,hit)) hit = v;
    } else if (v.side === u.side && v.role === 'cmd') {
      mates++;
      if (d <= 2) alone = false;
      // 맏이의 갑옷은 입은 사람이 피해를 나눠 받는다. 자신이 크게 다쳤으면 일부러 곁으로 가지 않는다.
      if ((fx.cover && d === 1) || (fx.guardAlly && d <= 2 && u.hp > u.mhp/2)) {
        if (!ally || v.hp/v.mhp < ally.hp/ally.mhp) ally = v;
      }
      if (v.hp < v.mhp && !s.dz.ally[v.y*s.w+v.x] && (!help || v.hp/v.mhp < help.hp/help.mhp)) {
        var moves = u.skills || [];
        for (var k=0;k<moves.length;k++) {
          var sk = DS.SKILLS[moves[k]];
          if (sk && sk.tg === 'ally' && sk.rng && d >= sk.rng[0] && d <= sk.rng[1] &&
              (sk.eff[0].t === 'heal' || (sk.eff[0].s === 'shd' && !v.buffs.shd))) { help = v; break; }
        }
      }
    }
  }
  // 먼저 지정한 적이 있으면 다른 적의 무기 효과 때문에 그 적을 놓치지 않는다.
  if (aim) { p.rank = 6; p.reason = '조준 유지'; p.focus = aim.id; }
  else if (ally) { p.rank = 5; p.reason = fx.cover ? '곁 지키기' : '대신 받기'; p.friend = ally.id; }
  else if (fx.lone && mates && alone) { p.rank = 5; p.reason = '홀로 서기'; }
  else if (help) { p.rank = 4; p.reason = '지원 거리'; p.friend = help.id; }
  else if (!target && (chain || first)) {
    p.rank = 3; p.reason = chain ? '이어 치기' : '첫 타격'; p.focus = (chain || first).id;
  } else if (!target && hit && range > 1) { p.rank = 2; p.reason = '사거리 유지'; }
  return p;
}
function better(a,b) {
  if (a.cost !== b.cost) return a.cost < b.cost;
  if (a.risk !== b.risk) return a.risk < b.risk;
  if (a.rank !== b.rank) return a.rank > b.rank;
  return a.dist > b.dist;
}
// 부대의 길 찾기 기록을 건드리지 않는다. 다른 부대와 자리를 바꾸거나 들판 밖으로 나가지 않는다.
function plan(s,u) {
  if (!available(s,u) || (u.order && u.order.evade)) return null;
  var start = u.y*s.w+u.x, q = [{j:start,path:[],cost:0}], costs = {}, best = null;
  var i, d, n, j, x, y, c;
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
      if (s.dz.ally[j]) q.push({j:j,path:n.path.concat(j),cost:c});
      else if (!best || c <= best.cost) {
        var p = opening(s,u,{s:s,u:u,start:start,x:x,y:y,path:n.path.concat(j),cost:c});
        if (!best || better(p,best)) best = p;
      }
    }
  }
  return best;
}
DS.sidePlan = plan;
function same(a,b) {
  return a && b && a.s === b.s && a.u === b.u && a.start === b.start && a.focus === b.focus && a.friend === b.friend && a.reason === b.reason && a.path.join() === b.path.join();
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
  var cmd = {t:'move',x:p.x,y:p.y,path:p.path.slice(),evade:true};
  if (p.focus) cmd.followHit = p.focus;
  send(p.u,cmd);
  if (G.view) {
    G.view.mark = null;
    G.view.stepWord = p.focus || p.friend ? {u:p.u, x:p.x, y:p.y, until:p.s.t+8, foe:p.focus, mate:p.friend} : null;
  }
  clear();
}
function init() {
  info = document.getElementById('info');
  btn = document.createElement('button'); btn.id = 'sideStep'; btn.type = 'button'; btn.hidden = true;
  btn.innerHTML = '<i></i><b>비키기</b><small></small><em></em>';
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
    a+' #sideStep em{display:none}'+
    a+' #sideStep.with-plan{display:grid;grid-template-columns:10px auto auto;grid-template-rows:19px 16px;align-content:center;gap:0 5px}'+
    a+' #sideStep.with-plan em{display:block;grid-column:1/-1;font:600 12px/16px var(--f-ui);color:#ffe1a4}'+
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
  btn.querySelector('small').textContent = p.path.length+'칸';
  btn.lastChild.textContent = p.reason;
  btn.classList.toggle('with-plan',!!p.reason);
  var dest = s.byId[p.focus || p.friend];
  btn.setAttribute('aria-label',dirs[d]+'부터 '+p.path.length+'칸 비키기' + (p.reason ? ', '+(dest ? dest.name+' ' : '')+p.reason : ''));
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
// 실제로 이어서 때리거나 피해를 막았을 때만 한마디. 전투 대사의 간격과 끄기 설정을 그대로 쓴다.
function stepWord(view,e,s) {
  var a = view.stepWord;
  if (view !== G.view || s !== G.sim || s.byId[a.u.id] !== a.u || s.t > a.until || s.result || a.u.dead) {
    view.stepWord = null; return;
  }
  if (e.id !== a.u.id) return;
  if (e.t === 'arrive') { a.here = a.u.x === a.x && a.u.y === a.y; a.until = s.t+5; return; }
  if (!a.here) return;
  if (e.t === 'move') { view.stepWord = null; return; }
  var line;
  if (a.foe && e.t === 'atk') {
    view.stepWord = null;
    if (e.tid !== a.foe) return;
    line = a.u.cls === 'mar' ? '악! 옆으로도 때린다!' :
      a.u.cls === 'arc' ? '난 비켰지. 넌?' : a.u.cls === 'cav' ? '말도 널 기억해.' :
      a.u.cls === 'mag' ? '계산대로야. 거의.' : '아까 하던 얘기 마저.';
  } else if (a.mate && e.t === 'gearfx' && e.tid === a.mate && (e.k === 'cover' || e.k === 'guardAlly')) {
    view.stepWord = null;
    line = a.u.cls === 'mar' ? '악! 내 뒤로 붙는다!' :
      e.k === 'cover' ? '둘이 입어도 맞네.' : '반은 아니고, 조금만.';
  }
  if (line && DS.bark && !G.ending && !(view.barks && view.barks.length)) DS.bark(a.u,'skill',true,line);
}
V.handle1 = function (e,s) {
  if (this.stepWord && s) stepWord(this,e,s);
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
  // 가느다란 점선은 도착해서 계속 노릴 적이나 지킬 동료다. 이동 화살표와 빛깔을 나눈다.
  var dest = s.byId[p.focus || p.friend];
  if (dest && !dest.dead && !dest.veil) {
    var edge = DS.fpNear(dest,p.x,p.y);
    g.save(); g.beginPath(); g.moveTo(p.x*16+8,p.y*16+8); g.lineTo(edge.x*16+8,edge.y*16+8);
    g.setLineDash([2,2]); g.lineWidth = 1.4; g.strokeStyle = p.friend ? '#95dcff' : '#ffce6e'; g.stroke();
    g.restore();
  }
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
