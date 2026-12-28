// 물 위로 뛰는 어린 고래와 숨을 뿜고 꼬리로 바다를 치는 대왕고래.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#071635',deep='#143176',blue='#166bcd',cyan='#12cddd',ice='#89fff3',foam='#f5ffff',gold='#ffe98b';
function land(c,events,i){
  var a=c.whale,ids=events[i].ids||[];
  a.mark=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.u.veil||w.gone||w.u.side===c.u.side)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)a.hits.push({x:w.x*16+8,y:w.y*16+13});
    if(e.t==='status'&&(e.s==='wet'||e.s==='slow')&&w.u.st[e.s])
      a.signs.push({id:e.id,key:e.s,sign:w.u.st[e.s]});
    // 벽 앞에서는 밀기 사건이 와도 물길을 내지 않는다.
    if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
      a.wakes.push({x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
  }
  c.boom('water');
  if(a.hits.length)c.shake(a.big?.26:.15).stop(a.big?.047:.032);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('youngu',big),{guest:'youngu',own:1,tier:big?5:4,
    motion:big?'대왕고래의 물기둥과 꼬리치기':'고래가 물 위로 뛰어오른다',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.34).castPose(cyan).sfx('water');
      var a=M.bindCast(c,'whale',land,{big:big,wind:c.e.dur,x:c.cx*16+8,y:c.cy*16+13,
        s:c.dx<-.01||Math.abs(c.dx)<.01&&!c.ally?-1:1,hits:[],signs:[],wakes:[]});
      if(c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('whaleSea',{a:a,dur:a.wind+1.06});
        c.fx('whaleDrops',{a:a,dur:a.wind+.81});
      }
    },cancel:M.cancelCast
  });
});
// 몸체와 꼬리자루를 한 곡선으로 이어 굽힌다. 지느러미 끝은 몸보다 한 박자 늦게 따른다.
function whale(g,big,bend,fin,small){
  var h=bend*15,rim=big?gold:ice,back=big?deep:blue;
  g.lineJoin='round';
  place(g,-39,h,-bend*.52,1);
  g.beginPath();g.moveTo(4,0);g.bezierCurveTo(-1,-12,-11,-14,-23,-16);
  g.quadraticCurveTo(-17,-5,-8,0);g.quadraticCurveTo(-17,4,-20,15);
  g.bezierCurveTo(-8,12,-3,9,4,0);g.closePath();
  g.lineWidth=2;g.strokeStyle=ink;g.stroke();g.fillStyle=back;g.fill();
  stroke(g,-21,-15,2,0,-7,5,cyan,rim);stroke(g,-19,14,1,0,5,5,cyan,ice);
  g.restore();
  g.beginPath();g.moveTo(-41,h-2);
  g.bezierCurveTo(-34,h-3,-33,-7,-31,-13);g.quadraticCurveTo(-26,-12,-25,-8);
  g.bezierCurveTo(-8,-17,23,-22,38,-12);g.bezierCurveTo(50,-4,48,9,29,14);
  g.bezierCurveTo(-4,25,-26,h+3,-41,h+2);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=back;g.fill();
  g.beginPath();g.moveTo(-40,h);g.bezierCurveTo(-11,h-2,4,-3,45,0);
  g.bezierCurveTo(39,20,10,19,-7,13);g.quadraticCurveTo(-26,h+3,-40,h);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-26,h*.6+2);
  g.bezierCurveTo(3,8,31,5,45,-2);g.bezierCurveTo(46,12,11,25,-11,11);
  g.closePath();g.fillStyle=ice;g.fill();
  stroke(g,0,7,45,-3,12,11,foam,foam);
  for(var i=0;i<3;i++)stroke(g,6,8+i*3,43-i,1+i*2,5,1.4,blue,cyan);
  stroke(g,-28,-6,44,-5,-20,12,big?blue:cyan,ice);
  stroke(g,-18,-10,39,-11,-10,3,rim,foam);
  stroke(g,5,5,45,-3,5,2.6,ink,ink);
  if(!small){
    for(i=0;i<10;i++)oval(g,-22+4*i,-4-4*sin(i*2.42),i%3?.8:1.4,.78,ice);
    if(big)for(i=0;i<3;i++)star(g,1+11*i,-8-i%2*4,3.1-i*.36,gold);
  }
  oval(g,24,-1.5,3.1,3.1,ink);oval(g,24,-1.5,2,2,rim);oval(g,24,-1.5,1.55,1.6,ink);
  oval(g,24.7,-2.3,.8,.8,foam);
  place(g,8,5,fin,1);
  g.beginPath();g.moveTo(-6,-2);g.bezierCurveTo(-16,-1,-23,10,-34,12);
  g.bezierCurveTo(-20,17,-4,10,2,2);g.strokeStyle=ink;g.lineWidth=2.2;g.stroke();
  g.fillStyle=back;g.fill();stroke(g,-32,12,0,0,10,5,cyan,rim);
  g.restore();
}
function star(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[0,-1,.21,-.23,.8,0,.21,.22,0,1,-.21,.22,-.8,0,-.21,-.23]);
  g.restore();
}
// 흰 거품이 앞으로 말렸다가 아래로 꺾인다.
function breaker(g,x,y,s,z,small){
  place(g,x,y,0,z);g.scale(s,1);
  g.beginPath();g.moveTo(-22,0);g.bezierCurveTo(2,-3,-2,-25,18,-19);
  g.quadraticCurveTo(25,-17,24,-11);g.bezierCurveTo(16,-18,9,-2,25,1);
  g.quadraticCurveTo(3,7,-22,0);g.fillStyle=blue;g.fill();
  stroke(g,-19,0,16,-18,-3,10,cyan,ice);
  stroke(g,10,-16,22,1,12,6,cyan,foam);
  g.beginPath();g.moveTo(-4,-9);g.bezierCurveTo(4,-24,21,-24,25,-11);
  g.lineTo(20,-14);g.lineTo(21,-10);g.quadraticCurveTo(17,-16,13,-11);
  g.quadraticCurveTo(15,-17,6,-13);g.lineTo(8,-17);g.closePath();g.fillStyle=foam;g.fill();
  if(!small){
    oval(g,24,-20,2,1.7,foam);oval(g,29,-15,1,1,ice);
    stroke(g,-13,2,12,-4,-2,2,ice,foam);
  }
  g.restore();
}
function fountain(g,t,small){
  if(t<=0||t>=1)return;
  var k=sin(pi*t);
  for(var s=-1;s<=1;s+=2){
    var x=s*(7+17*t),y=5*t-16*k;
    stroke(g,0,0,x,y,-s*23*k,6*k,cyan,foam);
    oval(g,x,y,2*k,2.9*k,foam);
    if(!small)for(var i=0;i<4;i++)oval(g,x+(i-1)*3,y+(i%3-1)*6,1.4*k,1.8*k,ice);
  }
}
function breach(g,a,u,d,v,small){
  var big=a.big,dive=ramp(d/(big?.72:.55));
  if(dive>=1)return;
  var room=a.y-(v.cam?v.cam.y:0),lift=out((u-.12)/.88);
  var z=Math.min(small?.62:big?1:.73,Math.max(.42,room/78));
  var x=big?-13+14*lift+24*dive:-39+30*u+38*dive;
  var y=big?26-64*lift+62*dive:18-79*lift+86*dive;
  var ang=big?-.99+.78*ramp((u-.18)/.82)+1.32*dive:-.7+.79*u+.8*dive;
  var bend=big?sin(3.6*u-1.2)+.75*ramp((u-.8)/.2)-.85*dive:.6*sin(u*5-2)-.65*dive;
  place(g,0,0,0,z);
  g.beginPath();g.rect(-110,-117,220,119);g.clip();
  place(g,x,y,ang,1);
  if(big){g.save();g.translate(12,-16);fountain(g,((u-.48)*a.wind+d)/.63,small);g.restore();}
  whale(g,big,bend,-.36+.48*sin(u*4+d*8),small);
  g.restore();g.restore();
}
X.kind('whaleSea',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var hit=a.mark!=null,small=M.compact(v),calm=v.calmN;
  var age=hit?v.gclk-a.mark:0,d=calm&&hit?.14:age;
  var u=calm?.9:hit?1:sat((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.globalAlpha*=sat((1-f)*5);
  var r=15+22*out(u)+12*out(d*3);
  g.save();g.globalAlpha*=.54;
  oval(g,0,0,r,r*.36,deep);oval(g,0,0,r-2,r*.27,cyan);
  oval(g,-12*(1-u),0,r*.72,r*.2,ink);g.restore();
  breach(g,a,u,d,v,small);
  for(var s=-1;s<=1;s+=2){
    stroke(g,-r,0,r,0,s*22,3,cyan,foam);
    if(d<.73){
      var k=a.big?1.16:.76;
      breaker(g,s*(9+28*out(d*2)),5,s,k*(.24+.42*u+.45*out(d*8))*(1-ramp((d-.25)/.48)),small);
    }
  }
  g.restore();
  if(!hit||d>.5)return;
  for(var i=0;i<a.wakes.length;i++){
    var w=a.wakes[i],len=Math.hypot(w.dx,w.dy)*sat(d/.16);
    place(g,w.x,w.y,Math.atan2(w.dy,w.dx),1);g.globalAlpha*=1-ramp(d*2);
    stroke(g,0,0,len,0,0,8,blue,cyan);
    for(s=-1;s<=1;s+=2)stroke(g,0,0,len,s*3,s*7,3,ice,foam);
    g.restore();
  }
}});
X.kind('whaleDrops',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.mark==null)return;
  var d=v.calmN?.18:v.gclk-a.mark,k=out(d/.35),small=M.compact(v);
  g.save();g.globalAlpha*=sat((1-f)*6);
  if(!v.calmN&&d<.35)for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];
    for(var s=-1;s<=1;s+=2)
      stroke(g,h.x,h.y,h.x+s*(5+8*k),h.y-9*sin(pi*d/.35),3*s,6*(1-k),cyan,foam);
  }
  for(i=0;i<a.signs.length;i++){
    var b=a.signs[i],w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.st[b.key]!==b.sign||b.sign.t<=0)continue;
    var x=w.x*16+8,y=w.y*16+15;
    if(b.key==='slow'){
      stroke(g,x-8,y-3,x+8,y-3,9,3,blue,gold);
      star(g,x,y+1,2.6,gold);
    }else{
      oval(g,x-6,y-2,1.8,2.1,cyan);oval(g,x-6.5,y-3,.8,.8,foam);
      if(!small)oval(g,x+6,y-3-3*sin(d*5),1.1,1.6,ice);
    }
  }
  g.restore();
}});
M.solo.youngu={floor:1,delay:.02,span:.94,
  scene:function(g,p){
    var a=p.whale;if(!a||a.cut||p.landed)return;
    stroke(g,a.x-33,a.y,a.x+33,a.y,-26,2,blue,ice);
  },
  draw:function(g,p,t){
    var a=p.whale;if(!a||a.cut||a.mark==null)return;
    // 꼬리가 갈라놓은 물기둥이 포물선을 그리며 다시 수면에 닿는다.
    for(var s=-1;s<=1;s+=2)for(var i=0;i<6;i++){
      var u=sat((t-i*.03)*1.21),r=sin(u*pi);
      var x=a.x+s*(12+u*(22+i*5)),y=a.y-r*(58-i*6);
      stroke(g,a.x+s*8,a.y,x,y,-s*25*r,6*r*(1-u),cyan,ice);
      star(g,x,y,3.4*r,i%2?gold:foam);
    }
  }
};
})(DS);
