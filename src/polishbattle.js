// 맞은 쪽에서 뻗는 불꽃은 공격 방향을 알려 준다. 그림에만 쓰고 싸움의 수와 시간은 건드리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var V = DS.View.prototype, handle = V.handle1, ground = V.drawGround, fx = V.drawFx;
var tau = Math.PI * 2;
function rich(v) { return !v.lite && !v.calmN && !v.lowFx; }
// 바로 옆 칸이나 위아래에서 함께 맞으면 숫자를 두 줄까지 비켜 둔다. 여러 번 맞아 합친 숫자는 움직이지 않는다.
function split(v, f) {
  if (!f || f.cutPlaced) return;
  f.cutPlaced = true;
  var list = v.floats, y = f.y;
  for (var pass = 0; pass < 2; pass++) {
    var next = y;
    for (var i = list.length - 1; i >= 0 && i >= list.length - 16; i--) {
      var q = list[i];
      if (!q.num || q === f || q.t > 0.24) continue;
      var width = 1.85 * (q.text.length * q.s + f.text.length * f.s) + 2;
      var height = Math.ceil(4.5 * Math.max(f.s,q.s)) + 2;
      if (Math.abs(q.x - f.x) < width && Math.abs(q.y - y) < height) next = Math.min(next, q.y - height);
    }
    if (next === y || next < f.y - 21) break;
    y = next;
  }
  f.y = y;
}
V.handle1 = function (e, sim) {
  var result = handle.apply(this, arguments);
  if (e.t !== 'hit') return result;
  if (this.vu[e.id]) split(this, this.vu[e.id].lastNum);
  if (!e.by || !e.v || !rich(this) || e.type === 'burn' || e.type === 'poison') return result;
  var a = this.vu[e.by], b = this.vu[e.id];
  if (!a || !b || a === b || !this.onScreen(b.x,b.y)) return result;
  var strong = e.crit || e.over, marks = this.cutMarks || (this.cutMarks = []);
  // 한 번에 여러 명을 때려도 글과 사람이 보이게, 가까운 시간에 난 같은 자리는 한 번만 그린다.
  if (marks.length >= 4 || (b.cutAt != null && this.time - b.cutAt < 0.11)) return result;
  b.cutAt = this.time;
  marks.push({ owner: b, x: b.x * 16 + 8, y: b.y * 16 + 8, t: this.time, heavy: strong,
    angle: Math.atan2(b.y - a.y, b.x - a.x), color: b.u.side === 'ally' ? '#ff7256' : strong ? '#ffbd46' : '#77e5ff' });
  return result;
};
function sparks(g, p, f) {
  var reach = 1 - (1 - f) * (1 - f);
  g.save(); g.translate(p.x, p.y); g.rotate(p.angle);
  if (p.heavy) g.scale(1.32,1.32);
  for (var i = -2; i <= 2; i++) {
    var d = (i === 0 ? 17 : i === -1 || i === 2 ? 10 : 13) * reach + 3;
    g.save(); g.rotate(i * 0.49); g.translate(d, 0);
    g.globalAlpha = (1 - f) * 0.85; g.fillStyle = p.color;
    g.beginPath(); g.moveTo(-8 * (1 - f), 0); g.lineTo(0, -1.1); g.lineTo(2, 0); g.lineTo(0, 1.1); g.fill();
    g.fillStyle = '#fff8d7'; g.fillRect(-1, -0.45, 2, 0.9);
    g.restore();
  }
  g.restore();
}
// 예고가 여럿 겹치면 먼저 닿는 것만 본다. 걸음을 옮길 때는 그림 대신 실제로 맞을 칸을 따진다.
function covers(tiles, u) {
  for (var i = 0; i < tiles.length; i++) if (tiles[i][0] === u.x && tiles[i][1] === u.y) return true;
  return false;
}
function dangerClocks(view, g) {
  var sim = view.sim, game = DS.G;
  if (!sim || !game || game.view !== view || game.sim !== sim || sim.result || sim.expRound ||
      (sim.mode !== 'scn' && sim.mode !== 'zone') || (!sim.tele.length && !sim.sq.length)) return;
  for (var i = 0; i < sim.units.length; i++) {
    var u = sim.units[i], v = view.vu[u.id];
    if (u.side !== 'ally' || u.role !== 'cmd' || u.dead || !v || !sim.dz.ally[u.y * sim.w + u.x] || !view.onScreen(v.x,v.y)) continue;
    // 프레임 수를 세면 멈춤이나 배속 때 어긋난다. 시전은 남은 시간, 낙하는 지난 시간이 들어 있다.
    var left = Infinity, dur = 0, j, p;
    for (j = 0; j < sim.tele.length; j++) {
      p = sim.tele[j];
      if (p.u.side === 'enemy' && !p.u.dead && p.t < left && covers(p.tiles,u)) { left = p.t; dur = p.dur; }
    }
    for (j = 0; j < sim.sq.length; j++) {
      p = sim.sq[j];
      if (p.dz && !p.end && !p.u.dead && p.side === 'enemy' && p.d0 + p.at[0] - p.t < left && covers(p.tiles,u)) {
        dur = p.d0 + p.at[0]; left = dur - p.t;
      }
    }
    if (left > 0 && dur > 0) view.dangerDial(g,v,Math.min(1,left/dur),left <= 0.5);
  }
}
// 머리 위 체력과 발밑 이름 사이, 어깨 끝에 작은 시계 하나. 마지막 반초에는 번쩍임 없이 색만 바뀐다.
V.dangerDial = function (g, v, part, soon) {
  var s = Math.min(1.25,Math.max(0.85,1.95 / this.k)), a = -tau/4, b = a + tau*part;
  var x = v.x*16 + 15.2;
  if ((x + 5*s - this.cam.x)*this.k > this.W) x -= 14.4;
  g.save(); g.translate(x, v.y*16 + 5.6); g.scale(s,s);
  g.fillStyle = '#211526'; g.beginPath(); g.arc(0,0,4.95,0,tau); g.fill();
  g.fillStyle = soon ? '#ea2f36' : '#952436'; g.beginPath(); g.arc(0,0,3.4,0,tau); g.fill();
  g.strokeStyle = soon ? '#fffceb' : '#ffd865'; g.lineWidth = 1.05;
  g.beginPath(); g.arc(0,0,3.9,a,b); g.stroke();
  g.fillStyle = '#fffbe3'; g.fillRect(-0.65,-2.5,1.3,3.1); g.fillRect(-0.65,1.3,1.3,1.2);
  g.restore();
};
V.drawFx = function (g, dt) {
  dangerClocks(this,g);
  var marks = this.cutMarks;
  if (marks && marks.length) {
    if (!rich(this)) marks.length = 0;
    for (var i = marks.length - 1; i >= 0; i--) {
      var p = marks[i], f = (this.time - p.t) / (p.heavy ? 0.32 : 0.23);
      if (f >= 1 || this.vu[p.owner.u.id] !== p.owner) marks.splice(i, 1);
      else sparks(g, p, f);
    }
  }
  return fx.apply(this, arguments);
};
// 고개마다 천의 색과 문양이 다르다. 지도와 같은 비율로 한 번만 그려 두면 싸우는 동안 그림 한 장만 더 쓴다.
var dyes = [['#b04824','#ffd198'],['#155d54','#beffe2'],['#314886','#c5eaff'],['#553a77','#fbdcff'],['#852431','#ffd77a']];
function crest(g, n) {
  g.beginPath(); g.arc(0,0,5,0,tau); g.stroke();
  g.beginPath();
  if (n === 1) {
    for (var i = -1; i <= 1; i++) { g.moveTo(-3, i * 1.7); g.bezierCurveTo(-1,-3+i*1.7,1,3+i*1.7,3,i*1.7); }
  } else if (n === 2) {
    g.moveTo(0,3.5); g.lineTo(0,-3.5);
    for (i = 0; i < 3; i++) { g.moveTo(-1-i,i*1.5); g.lineTo(0,i*1.5-2.5); g.lineTo(1+i,i*1.5); }
  } else if (n === 3) {
    g.arc(0,0,3.4,-1.5,1.63,true); g.quadraticCurveTo(-3,-0.75,0,-3.4); g.fill();
  } else if (n === 4) {
    for (i = 0; i < 8; i++) { var r = i % 2 ? 1.2 : 3.8; g.lineTo(r*Math.cos(i*tau/8), r*Math.sin(i*tau/8)); }
    g.closePath(); g.fill();
  } else {
    g.moveTo(-3,2); g.lineTo(0,-2.8); g.lineTo(3,2); g.closePath(); g.fill();
  }
  g.stroke();
}
function field(n) {
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), colors = dyes[n-1];
  cv.width = 480; cv.height = 624; g.scale(3,3);
  var light = g.createLinearGradient(0,25,100,189);
  light.addColorStop(0,colors[1]+'57'); light.addColorStop(0.5,colors[0]+'0a'); light.addColorStop(1,'#12152f60');
  g.fillStyle = light; g.fillRect(0,0,160,208);
  g.save(); g.translate(80,104); g.scale(5.8,4.2);
  g.globalAlpha = 0.18; g.fillStyle = g.strokeStyle = '#3c2631'; g.lineWidth = 0.32; crest(g,n);
  g.beginPath(); g.arc(0,0,5.6,0,tau); g.lineWidth = 0.11; g.stroke(); g.restore();
  for (var j = 0; j < 4; j++) {
    g.save(); g.translate(j % 2 ? 149 : 11, j < 2 ? 64 : 167);
    g.fillStyle = '#0b142966'; g.beginPath(); g.ellipse(0,0,6,2,0,0,tau); g.fill();
    g.fillStyle = '#492e24'; g.fillRect(-1,-31,2,31); g.fillRect(-8,-28,16,1.5);
    g.fillStyle = '#ffe9a2'; g.fillRect(-0.6,-31,0.55,30); g.fillRect(-8,-28,16,0.65);
    g.translate(0,-19); g.beginPath(); g.moveTo(-6.5,-7.5); g.lineTo(6.5,-7.5); g.lineTo(6.5,7); g.lineTo(0,11); g.lineTo(-6.5,7); g.closePath();
    g.fillStyle = colors[0]; g.fill(); g.lineWidth=0.55; g.strokeStyle = g.fillStyle = colors[1]; g.stroke();
    crest(g,n); g.restore();
  }
  return cv;
}
V.drawGround = function (g) {
  var n = this.sim && this.sim.expRound;
  if (n && dyes[n-1]) {
    // 원정에서는 첫 장을 바로 보여 준다. 바로 멈춰도 바둑판 무늬가 남지 않는다.
    this.trans = null;
    if (this.passNo !== n) { this.passNo = n; this.passArt = field(n); }
    g.save(); g.imageSmoothingEnabled = true; g.drawImage(this.passArt,0,0,160,208); g.restore();
  }
  return ground.apply(this, arguments);
};
})();
