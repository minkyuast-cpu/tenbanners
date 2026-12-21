// 무게는 발과 손에만 준다. 원래 공격과 같은 시계로 움직여 멈추거나 빨라져도 따로 놀지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, handle = V.handle1, draw = V.drawFx, unit = V.drawUnit;
var art = {}, limit = 4;
function active(v) {
  var G = DS.G;
  return G && G.view === v && v.sim === G.sim && v.sim && !v.sim.expRound &&
    DS.ART === 'new' && !v.calmN && !v.lite && !v.lowFx;
}
// 한 번 그린 빛 꼬리와 방패를 돌려 쓴다. 활은 곧은 깃, 마법은 휘는 두 갈래다.
function ribbon(kind, foe) {
  var key = kind + (foe ? '1' : '0');
  if (art[key]) return art[key];
  var cv = document.createElement('canvas'), bolt = kind === 'bolt';
  cv.width = 96; cv.height = 32;
  var g = cv.getContext('2d'), color = foe ? '#ff715d' : bolt ? '#bd82ff' : '#ffc34d';
  g.scale(4,4); g.translate(0,4);
  var ramp = g.createLinearGradient(0,0,24,0);
  ramp.addColorStop(0,color+'00'); ramp.addColorStop(0.65,color+'ac'); ramp.addColorStop(1,color);
  g.fillStyle = ramp; g.beginPath(); g.moveTo(0,0);
  if (bolt) {
    g.bezierCurveTo(8,-6,14,2,23,-2.2); g.lineTo(24,0);
    g.bezierCurveTo(20,5,9,-2,2,2.5);
  } else {
    g.lineTo(19,-1.5); g.lineTo(24,0); g.lineTo(19,1.5);
  }
  g.fill(); g.fillStyle = '#fff9da'; g.beginPath(); g.moveTo(3,0);
  if (bolt) {
    g.bezierCurveTo(9,-3,15,1.5,24,-0.8); g.lineTo(24,0.4);
    g.bezierCurveTo(16,2,11,-2,3,0);
  } else {
    g.lineTo(20,-0.62); g.lineTo(24,0); g.lineTo(20,0.62);
  }
  g.fill();
  return art[key] = cv;
}
function shield() {
  if (art.guard) return art.guard;
  var cv = document.createElement('canvas');
  cv.width = 40; cv.height = 72;
  var g = cv.getContext('2d');
  g.scale(4,4); g.translate(6,9); g.fillStyle = '#4baff4bd'; g.strokeStyle = '#b7faff';
  g.lineWidth = 0.65; g.beginPath(); g.moveTo(-5,-8); g.quadraticCurveTo(5,0,-5,8);
  g.quadraticCurveTo(0,0,-5,-8); g.fill(); g.stroke();
  g.fillStyle = '#f6ffff'; g.beginPath(); g.moveTo(-2,0); g.lineTo(0,-3.8);
  g.lineTo(2.5,0); g.lineTo(0,3.8); g.fill();
  return art.guard = cv;
}
function add(view, p) {
  var list = view.strokeFx || (view.strokeFx = []);
  if (list.length >= limit) {
    if (!p.guard && !p.main) return;
    var i = 0;
    while (i < limit && (list[i].guard || list[i].main)) i++;
    if (i === limit) return;
    list.splice(i,1);
  }
  list.push(p);
}
V.handle1 = function (e, sim) {
  var before = e.t === 'atk' && this.projs.length, value = handle.apply(this,arguments);
  if (e.t === 'atk' || e.t === 'skill' || e.t === 'ctr') this.strokeContact = null;
  if ((e.t !== 'atk' && e.t !== 'shd' && e.t !== 'hit') || !active(this)) return value;
  var a = this.vu[e.id], b, p, dx, dy;
  if (!a || !this.onScreen(a.x,a.y)) return value;
  if (e.t === 'atk' && a.lunge) {
    a.lunge.weapon = e.kind;
    b = this.vu[e.tid];
    if (b) this.strokeContact = { owner:b, by:e.id, swing:a.lunge, x:e.tx, y:e.ty };
    if (this.projs.length > before && (e.kind === 'arrow' || e.kind === 'bolt')) {
      p = this.projs[this.projs.length-1]; dx = p.x1-p.x0; dy = p.y1-p.y0;
      if (b) this.strokeContact.flight = p;
      add(this,{ owner:a, flight:p, kind:e.kind, main:e.id === this.sel, foe:a.u.side === 'enemy',
        angle:Math.atan2(dy,dx), span:Math.sqrt(dx*dx+dy*dy) });
    }
  } else {
    p = this.strokeContact;
    if (!p || p.owner !== a) return value;
    if (e.t === 'hit') {
      if (p.by === e.by && (e.crit || e.over)) p.swing.heavy = true;
      return value;
    }
    // 방향을 알 수 없는 피해는 기존 표시만 쓴다. 깨질 때는 이미 조각이 튄다.
    if (e.end) p.broken = true;
    else if (!p.guard) {
      p.guard = true; p.t = 0; p.angle = Math.atan2(-p.swing.dy,-p.swing.dx);
      add(this,p);
    }
  }
  return value;
};
// 베기와 찌르기는 닿는 순간을 앞당기고, 활과 마법은 쏜 뒤 조금 물러난다.
// 발밑과 머리 위 표시는 그대로 두고, 기술과 큰 몸의 별도 동작은 건드리지 않는다.
V.drawUnit = function (g,v) {
  var l = v.lunge, saved = v.skp;
  if (!l || !l.weapon || saved || v.dying >= 0 || v.u.shade || v.u.fw > 1 || v.u.fh > 1 || !active(this))
    return unit.apply(this,arguments);
  var t = l.t, bow = l.weapon === 'arrow', magic = l.weapon === 'bolt', spear = l.weapon === 'thrust';
  var peak = bow ? 0.22 : magic ? 0.34 : spear ? 0.28 : 0.32;
  var q = t < peak ? t / peak : (1-t) / (1-peak);
  var reach = (bow ? -1.65 : magic ? -1.15 : spear ? 5 : 4) * q*q*(3-2*q);
  if (l.heavy) reach *= 1.18;
  var shift = reach - 4*Math.sin(t*Math.PI), pose = l.grip || (l.grip = {});
  pose.ox = shift*l.dx; pose.oy = shift*l.dy - (magic ? Math.sin(t*Math.PI) : 0);
  v.skp = pose;
  try { return unit.apply(this,arguments); } finally { v.skp = saved; }
};
// 예고, 바닥 피해, 화면 위아래의 표시가 있는 곳은 비운다.
function clear(view,x,y,w,h) {
  var s = view.sim, k = view.k, row, col, i;
  if ((y-h-view.cam.y)*k < view.inset.top || (y+h-view.cam.y)*k > view.H-view.inset.bottom) return false;
  for (row = Math.max(0,Math.floor((y-h)/16)); row <= Math.min(s.h-1,Math.floor((y+h)/16)); row++) {
    for (col = Math.max(0,Math.floor((x-w)/16)); col <= Math.min(s.w-1,Math.floor((x+w)/16)); col++) {
      i = row*s.w+col;
      if (s.dz.ally[i] || s.dz.enemy[i]) return false;
    }
  }
  return true;
}
function paint(view,g,p,dt) {
  var f = p.flight, t = f ? (f.t+dt*(view.spdV || 1))/f.dur : 1;
  var x,y,w,h,cv,alpha;
  if (view.vu[p.owner.u.id] !== p.owner || p.broken) return false;
  if (p.guard) {
    if (t < 1) return true;
    p.flight = null; p.t += dt;
    var part = p.t/0.24;
    if (part >= 1) return false;
    var r = 6 + 3*(1-(1-part)*(1-part));
    x = p.x*16+8+r*Math.cos(p.angle); y = p.y*16+6+r*Math.sin(p.angle);
    if (!clear(view,x,y,11,11)) return true;
    cv = shield(); alpha = 1-part*part; w = 10; h = 18;
  } else {
    if (t >= 1) return false;
    w = Math.min(24,t*p.span-4);
    if (w < 3) return true;
    h = p.kind === 'bolt' ? 8 : 6;
    x = f.x0+(f.x1-f.x0)*t; y = f.y0+(f.y1-f.y0)*t;
    if (!clear(view,x,y,w+4,w+4)) return true;
    cv = ribbon(p.kind,p.foe); alpha = p.main ? 0.94 : 0.72;
  }
  g.save(); g.translate(x,y); g.rotate(p.angle); g.globalAlpha *= alpha;
  g.drawImage(cv,p.guard ? -6 : -w,-h/2,w,h); g.restore();
  return true;
}
V.drawFx = function (g,dt) {
  this.strokeContact = null;
  var list = this.strokeFx;
  if (list && list.length) {
    if (!active(this)) list.length = 0;
    for (var i = list.length-1; i >= 0; i--) if (!paint(this,g,list[i],dt)) list.splice(i,1);
  }
  return draw.apply(this,arguments);
};
})();
