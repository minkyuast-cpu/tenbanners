// 야생 동물은 화면에만 산다. 싸움의 시계, 길 찾기, 사람과 몬스터의 자리를 바꾸지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View || typeof document === 'undefined') return;
var V=DS.View.prototype, ambient=V.drawAmbient, sin=Math.sin;
var coats={
  grass:[hare,'#fff5da','#d79c71','#ffaea7'], meadow:[hare,'#ffc378','#97553d','#ffadaa'],
  highland:[hare,'#dfc8a7','#816258','#ffb99f'], desert:[hare,'#ffe6ac','#c47338','#ed8973'],
  snow:[hare,'#ffffff','#849ac3','#cbdfff'], moon:[hare,'#dcdeff','#9885d6','#94faff'],
  // 길잡이 파랑새와 겹치지 않게 해안은 주황, 섬은 풀빛, 안개 수렁은 보랏빛을 쓴다.
  coast:[kingfisher,'#ffbd54','#ae4732','#ffd585'], isle:[kingfisher,'#b5e766','#387337','#ffe588'],
  styx:[kingfisher,'#dc9aff','#734692','#ffe876'],
  nether:[bat,'#9077de','#463973','#9dfffa'], blood:[bat,'#e08675','#6c3356','#ffde7b'],
  lava:[bat,'#ff9448','#833846','#fff090']
};
var ink='#332639', white='#fff9e6';
function oval(g,x,y,w,h,color,edge,angle) {
  g.beginPath(); g.ellipse(x,y,w,h,angle||0,0,6.284);
  g.fillStyle=color; g.fill();
  if (edge) { g.strokeStyle=ink; g.lineWidth=.52; g.stroke(); }
}
function hare(g,c,t,run,h) {
  // 풀을 뜯을 땐 귀만 움직이고, 뛰어오르면 귀가 뒤로 눕고 뒷발이 펴진다.
  var ear=run ? .44+.64*h : .37+.23*sin(3*t), nibble=run ? 0 : Math.max(0,sin(t*1.7));
  oval(g,-4.65-h,-3.2,1.32,1.32,white,true);
  oval(g,-.9,-2.7,3.5+h,2.6-.65*h,c[2],true);
  oval(g,-1,-3.3,3.3+h,2-.65*h,c[1]);
  oval(g,-2.4-h,-1.3,1.8+h,1,c[1],true,-h*.42);
  oval(g,1.9+h,-.85,1.4,.65,white,true,h*.32);
  g.translate(2.35+h,-4.6+1.9*nibble);
  g.rotate(.5*nibble);
  oval(g,-2.38,-2.86,1,2.73,c[2],true,-.78-.42*h);
  oval(g,0,0,2.55,2.3,c[1],true);
  g.save(); g.translate(-1,-1.5); g.rotate(-ear);
  oval(g,0,-1.9,1.05,2.65,c[1],true);
  oval(g,0,-1.95,.53,1.86,c[3]); g.restore();
  oval(g,.95,1.15,1.5,.78,white);
  oval(g,.91,-.31,.62,!run && sin(2.3*t)>.992 ? .13 : .8,ink);
  oval(g,2.51,.56,.38,.31,ink);
}
function kingfisher(g,c,t,run) {
  var dip=run?0:Math.max(0,sin(t*2.6));
  if (!run) {
    g.fillStyle=ink; g.fillRect(-.7,-2,.58,2); g.fillRect(.64,-2,.58,2);
  }
  g.translate(0,-3.8); g.rotate(run?-.25:dip*.55);
  oval(g,-3.8,.6,2.52,.8,c[2],true,-.26);
  oval(g,0,0,3.55,2.67,c[3],true,-.27);
  oval(g,1.67,-.14,1.68,1.86,white);
  oval(g,1.54,-2.35,2.76,2.15,c[1],true);
  oval(g,1.88,-2.09,2.17,1.25,c[2]);
  oval(g,2.56,-2.28,.77,.77,ink);
  oval(g,2.79,-2.56,.23,.23,white);
  g.fillStyle=ink; g.beginPath(); g.moveTo(3.5,-2.65); g.lineTo(7.57,-2.1); g.lineTo(3.48,-1.45); g.fill();
  g.rotate(run?sin(t*21)*1.14:-.21);
  oval(g,run?-3:-2,-.56,run?3.7:2.7,1.61,c[2],true);
  oval(g,-2,-1.13,1.83,.69,c[1]);
}
function bat(g,c,t,run) {
  var flap=sin(t*(run ? 21 : 13));
  for (var s=-1;s<=1;s+=2) {
    g.save(); g.scale(s,1); g.rotate(flap*.57);
    g.beginPath(); g.moveTo(.6,-1); g.quadraticCurveTo(3,-4.5,8,-3.4);
    g.quadraticCurveTo(6,-2,6.3,.48); g.quadraticCurveTo(4.6,-.64,4,1.44);
    g.quadraticCurveTo(3,.25,1.1,2.2); g.closePath();
    g.fillStyle=c[2]; g.strokeStyle=ink; g.lineWidth=.52; g.fill(); g.stroke();
    g.strokeStyle=c[1]; g.beginPath(); g.moveTo(1,-.1); g.quadraticCurveTo(3,-3.7,7,-3);
    g.moveTo(3.6,-2); g.lineTo(4.1,.5); g.stroke(); g.restore();
    oval(g,1.46*s,-1.68,.76,1.75,c[1],true,.53*s);
  }
  oval(g,0,.36,2.44,2.18,c[2],true);
  oval(g,-.96,.21,.51,.65,c[3]); oval(g,.96,.21,.51,.65,c[3]);
}
function distance(a,x,y) { return (a.x-x)*(a.x-x)+(a.y-y)*(a.y-y); }
function free(rows,x,y) {
  return rows[y] && '.dhr'.indexOf(rows[y][x])>=0 && rows[y+1] && 'MfH'.indexOf(rows[y+1][x])<0;
}
// 입구 근처 빈터부터 고른 뒤 서로 멀찍이 떨어뜨린다. 같은 들판으로 돌아와도 같은 풀숲에서 만난다.
function habitat(map,ground) {
  var sites=[], rows=map.rows, seed=map.seed, pois=map.pois, w=rows[0].length, h=rows.length;
  var zone=DS.G.zone, spawns=zone && zone.rows===rows ? zone.spawns : (map.spawns || []);
  function room(x,y) {
    if (!free(rows,x,y) || rows[y][x]==='r') return false;
    // 어느 쪽에서 다가와도 토끼가 한 번은 뛰도록, 양쪽으로 열린 자리를 찾는다.
    if (ground && !(free(rows,x-1,y) && free(rows,x+1,y)) && !(free(rows,x,y-1) && free(rows,x,y+1))) return false;
    var j;
    for (j=0;j<sites.length;j++) if (distance(sites[j],x,y)<121) return false;
    for (j=0;j<spawns.length;j++) if (distance(spawns[j],x,y)<9) return false;
    for (j=0;j<pois.length;j++) if (distance(pois[j],x,y)<(pois[j].t==='gate'||pois[j].t==='dungeon'?22:7)) return false;
    return true;
  }
  function add(x,y) { sites.push({x:x,y:y,phase:DS.hash2(x,y,seed)*12,start:null}); }
  pois.forEach(function (p) {
    if (p.t!=='exit') return;
    var best=Infinity, bx, by;
    for (var i=-4;i<=4;i++) for (var j=-4;j<=4;j++) {
      var x=p.inx+i,y=p.iny+j, d=i*i+j*j;
      if (d<8 || d>18 || !room(x,y)) continue;
      var score=d+Math.abs(Math.abs(i)-2)*2+DS.hash2(x,y,seed);
      if (score<best) { best=score; bx=x; by=y; }
    }
    if (bx!=null) add(bx,by);
  });
  for (var k=0;k<192;k++) {
    var x=2+Math.floor(DS.hash2(k,13,seed)*(w-4)), y=2+Math.floor(DS.hash2(23,k,seed)*(h-4));
    if (room(x,y)) add(x,y);
  }
  return {map:map,sites:sites};
}
// 땅 위에서는 막히지 않은 쪽으로만 달려간다. 날개가 있으면 머리 위로 날아오른다.
function flee(rows,a,u,t,flying) {
  var dx=a.x-u.x,dy=a.y-u.y, best=0;
  a.start=t; a.vx=0; a.vy=0;
  if (flying) { a.vx=dx<0?-4:4; a.vy=dy<0?-1:1; return; }
  for (var i=0;i<4;i++) {
    var x=i===0?1:i===1?-1:0, y=i===2?1:i===3?-1:0, dot=dx*x+dy*y;
    if (dot<0) continue;
    for (var d=1;d<=3;d++) {
      if (!free(rows,a.x+d*x,a.y+d*y)) break;
      if (dot+d>best) { best=dot+d; a.vx=x*d; a.vy=y*d; }
    }
  }
}
V.drawFieldLife=function (g) {
  var c=coats[this.theme], u=this.vu && this.vu[this.sel];
  if (!c || !u || u.dying>=0 || (u.u && u.u.dead) || !this.map || !this.map.pois || !this.sim || this.sim.mode!=='zone' || this.sim.combat ||
      this.lowFx || this.lite || this.calmN || DS.fxFreeze || DS.fxLite() || DS.ART==='pixel') return;
  var r=this._fieldLife,t=this.time, cx=this.cam.x,cy=this.cam.y,w=this.W/this.k,h=this.H/this.k;
  if (!r || r.map!==this.map) r=this._fieldLife=habitat(this.map,c[0]===hare);
  for (var i=0;i<r.sites.length;i++) {
    var a=r.sites[i], x=a.x*16+8,y=a.y*16+11;
    if (a.start!==null && t-a.start>1.4) {
      // 화면 안에서 갑자기 되살아나지 않도록, 시야를 벗어나고 한참 뒤에만 다시 나올 수 있다.
      if (t-a.start>12 && (x<cx-12 || x>cx+w+12 || y<cy-12 || y>cy+h+12)) a.start=null;
      continue;
    }
    var flying=c[0]!==hare;
    if (a.start===null && distance(a,u.x,u.y)<5.4) flee(this.map.rows,a,u,t,flying);
    var run=a.start!==null, secs=run?t-a.start:0, clock=t+a.phase;
    if (!run && (x<cx-10 || x>cx+w+10 || y<cy-10 || y>cy+h+28)) continue;
    var jumps=run && !flying ? Math.abs(a.vx)+Math.abs(a.vy) : 0;
    var p=Math.min(1,Math.max(0,(secs-.1)/(flying?1.24:.32*Math.max(1,jumps))));
    if (p>=1) continue;
    if (run) { x+=a.vx*16*p; y+=a.vy*16*p; }
    var hop=jumps ? Math.abs(sin(p*Math.PI*jumps)) : 0;
    var height=flying ? (c[0]===bat?10+1.9*sin(clock*3):0)+45*p : hop*6;
    if (x<cx-10 || x>cx+w+10 || y<cy-10 || y-height>cy+h+15) continue;
    g.save(); g.translate(x,y); g.scale((run && a.vx ? a.vx<0 : a.phase<6)?-1:1,1);
    g.globalAlpha=Math.min(1,(1-p)*3);
    oval(g,0,0,4.9-hop,1.4,flying?'#19112b45':'#20162263');
    g.translate(0,-height); c[0](g,c,clock,run,hop);
    g.restore();
  }
};
V.drawAmbient=function(g,dt) {
  var result=ambient.apply(this,arguments);
  if (DS.G && DS.G.view===this && !DS.G.scn && this.sim && this.sim.mode==='zone') this.drawFieldLife(g);
  return result;
};
})();
