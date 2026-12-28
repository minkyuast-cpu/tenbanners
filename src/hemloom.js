// 실타래를 단 쇠장갑. 손가락의 마디가 접히면 바늘이 발밑에 매듭을 짓고 다음 박자에 독실이 풀린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#100e22',iron='#322d50',steel='#686b97',ice='#bed9ee',white='#fffee9';
var plum='#532565',purple='#903fc8',pink='#eb9aff',wine='#9b2856',red='#ff5179';
var amber='#e98d28',gold='#ffdb6f',pine='#116552',jade='#30ca70',lime='#bcff52';
function later(ev,i){
  var h=ev[i];
  while(++i<ev.length)if(ev[i].t==='wiHold'&&ev[i].id===h.id)return true;
  return false;
}
function read(c,ev,i){
  var v=c.V,a=c.hemloom,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.qid!==c.qid||e.id!==a.id)return;
  var b={at:v.gclk,hits:[],blocks:[],main:e.t==='beat',group:e.i},seen=Object.create(null);
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+6;
    // 첫 묶음 뒤에 자리를 바꾼 적이 있을 수 있다. 묶인 명단을 독이 닿은 명단으로 쓰지 않는다.
    if(!e.last&&b.main&&h.t==='wiHold'&&h.by===a.id&&!w.u.dead&&w.u._wHoldT>v.sim.t&&!later(ev,i)){
      a.pins.push({id:h.id,at:v.gclk,until:w.u._wHoldT});
      var art=c.hemloomArt;
      if(art)art.dur=Math.max(art.dur,art.t+h.dur+v.gdt);
    }
    if(e.last&&h.t==='status'&&h.s==='poison'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','poison',bobbin);
      a.stitches.push({id:h.id,x:x,y:y});
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&!seen[h.id]&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'curse':'poison').shake(a.big?.32:.17).stop(a.big?.063:.036);
    if(!v.calmN)c.light(c.cx,c.cy,a.big?48:35,lime,.59,.43);
  }else if(b.main)c.sfx('slam').shake(.14).stop(.022);
  else c.sfx('step');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('wednesday',big),{guest:'wednesday',tier:big?5:4,own:1,
    motion:big?'쇠장갑의 날개를 펴고 독실 자르기':'쇠장갑으로 발목을 묶고 독실 풀기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.42).castPose(pink).sfx('dark');
      var f=c.e.from||[c.ux,c.uy],poison=c.S.eff.find(function(h){return h.s==='poison';});
      var a=M.bindCast(c,'hemloom',read,{source:c.v,big:big,s:c.dx<0?-1:1,x:f[0]*16+8,y:f[1]*16+8,
        times:M.beatTimes(c.S),tiles:c.tiles,beats:[],pins:[],stitches:[],power:poison.p});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],big?5:3);
      c.fx('hemSilk',{a:a,dur:c.e.dur+.88});
      c.fx('hemGauntlet',{a:a,dur:c.e.dur+.78});
      c.hemloomArt=c.fx('hemKnot',{a:a,dur:c.e.dur+.01});
    },cancel:M.cancelCast
  });
});
function wheel(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,ink,[-9,0,-7,-7,0,-9,7,-7,9,0,7,7,0,9,-7,7]);
  oval(g,0,0,7,7,amber);oval(g,0,0,5.5,5.5,iron);
  for(var j=0;j<4;j++){
    g.rotate(pi*.5);poly(g,gold,[-2,0,-1,-7,1,-7,2,0]);
  }
  oval(g,0,0,4,4,col);oval(g,-1,-1,1.6,1.6,white);g.restore();
}
function bead(g,x,y,r,z){
  place(g,x,y,r,z);poly(g,ink,[0,-10,5,0,4,4,0,6,-4,4,-5,0]);
  poly(g,jade,[0,-8,4,0,3,4,-2,4,-4,0]);poly(g,lime,[0,-8,1,1,-1,4,-4,0]);
  oval(g,-1.4,0,1.2,2,white);g.restore();
}
function gleam(g,x,y,r,z,c){
  place(g,x,y,r,z);poly(g,c,[-12,0,-2,-3,0,-14,2,-2,12,0,2,3,0,14,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-9,1,-1,8,0,1,1,0,9,-1,1]);g.restore();
}
// 독이 깊어지는 두 초에 맞춰 한 방울이 맺힌다. 걸을 때는 실이 흔들리고 내지르면 뒤로 늘어난다.
function bobbin(g,a,w,v,front,name,pose,step){
  var s=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var hit=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),k=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var t=v.calmN?.5:sat((w.u.st.poison.acc||0)/2);
  place(g,-4+s,-6-k-2*hit,.32*s+.64*k-.59*hit,.68);
  stroke(g,0,0,-3-5*k,7+s,-4,3,pine,lime);
  poly(g,ink,[-5,-3,4,-4,3,0,5,2,-4,4,-3,1]);
  poly(g,purple,[-4,-2,3,-3,2,0,4,1,-3,3,-2,0]);
  poly(g,lime,[-4,-2,3,-3,2,-1,-3,0]);
  bead(g,-3-5*k,7+s,.15,.55+.34*t);g.restore();
}
// 바늘 끝과 고리는 같은 축에 고정한다. 두 마디가 꺾이면 끝은 아래를 향한다.
function joint(j,k,q){return (j-1.5)*.16*(1-k)-.52*q;}
function bend(k,q){return .37+.76*k+.38*q;}
function digit(g,j,k,q,big,small){
  var r=j-1.5,x=9-Math.abs(r)*1.4,y=r*7.7;
  var turn=joint(j,k,q),fold=bend(k,q);
  place(g,x,y,turn,1);
  poly(g,ink,[-2,-5,12,-5,16,-2,16,3,12,5,-2,4]);
  poly(g,steel,[0,-4,11,-4,15,-1,14,2,12,4,-1,3]);
  poly(g,ice,[0,-4,11,-4,14,-2,2,-1]);
  poly(g,iron,[1,0,12,0,11,3,2,3]);wheel(g,0,0,k,.54,big?gold:pink);
  place(g,13,0,fold,1);
  poly(g,ink,[-2,-4,11,-4,15,0,11,4,-2,4]);
  poly(g,steel,[0,-3,11,-3,14,0,10,3,1,3]);
  poly(g,white,[0,-3,11,-3,14,0,8,-1,1,0]);
  poly(g,ink,[9,-2,24,1,9,3]);poly(g,q>.48?lime:ice,[11,-1,23,1,10,2]);
  if(!small){
    wheel(g,0,0,-k,.5,q>.48?lime:red);
    if(k>.6)gleam(g,22,1,.52,.55*k,q>.48?lime:pink);
  }
  g.restore();g.restore();
}
// 실타래가 돌아가는 쪽으로 걸쇠가 밀려간다. 각성 때만 금빛 덮개와 독약통이 솟는다.
function gauntlet(g,a,k,q,r,small){
  place(g,-19,0,-.14,1);
  poly(g,ink,[-17,-19,2,-16,7,-11,7,12,1,17,-17,19,-13,6,-16,0,-13,-6]);
  poly(g,plum,[-15,-17,2,-14,5,0,1,15,-15,17,-10,7,-14,0,-10,-7]);
  poly(g,purple,[-14,-15,0,-12,0,-5,-10,-7]);
  poly(g,pink,[-14,-15,0,-12,0,-10,-9,-12]);
  for(var i=0;i<3;i++){
    var y=-6+i*6;
    poly(g,ice,[-10,y-2,-4,y,-8,y+2]);
  }
  g.restore();
  for(var j=0;j<4;j++)digit(g,j,k,q,a.big,small);
  poly(g,ink,[-25,-10,-14,-19,2,-19,10,-14,8,16,-8,18,-24,10]);
  poly(g,iron,[-23,-9,-13,-17,2,-17,8,-13,6,14,-8,16,-22,9]);
  poly(g,steel,[-22,-9,-13,-17,2,-17,8,-13,6,-7,-9,-10]);
  poly(g,white,[-22,-9,-13,-17,2,-17,-10,-14]);
  poly(g,plum,[-22,8,6,5,6,14,-9,16]);
  poly(g,a.big?gold:ice,[-21,7,5,11,5,14,-8,15]);
  if(a.big){
    place(g,-8,-12-6*q,-.22,1);
    poly(g,ink,[-10,4,-10,-6,-5,-9,-5,-13,5,-13,5,-9,10,-6,10,4]);
    poly(g,pine,[-8,4,-8,-5,-3,-8,-3,-11,3,-11,3,-8,8,-5,8,4]);
    poly(g,lime,[-8,1-6*q,1,1-3*q,8,-5,8,4,-8,4]);
    poly(g,white,[-7,0,-7,-5,-4,-7,-5,-1]);
    poly(g,gold,[-5,-13,5,-13,5,-10,-5,-10]);g.restore();
  }
  place(g,-9,0,r,1.24);
  for(i=0;i<8;i++){
    g.rotate(pi/4);poly(g,ink,[-3,-11,-2,-7,2,-7,3,-11]);
    poly(g,a.big?gold:steel,[-2,-10,-1,-7,1,-7,2,-10]);
  }
  wheel(g,0,0,0,1,q>.45?lime:pink);g.restore();
  place(g,-13,11,.76-.89*k,1);
  poly(g,ink,[-5,1,-3,-5,10,-6,20,-12,14,1,4,5]);
  poly(g,steel,[-4,0,-2,-4,9,-4,17,-9,12,0,4,4]);
  poly(g,ice,[4,-1,17,-9,11,-1,5,2]);wheel(g,0,0,-r,.65,pink);g.restore();
}
// 손가락의 누름은 실제 박자 뒤에만 시작한다. 실을 다시 당기는 동안은 다음 박자 시각을 쓴다.
function pose(v,a){
  var n=a.beats.length,b=a.beats[n-1],d=v.gclk-(n?b.at:a.at),time=n?a.times[n-1]:0;
  var u=v.calmN?.54:a.end?1:sat(d/(a.times[n]-time)),reach=v.calmN?.5:out((v.gclk-a.at)/a.times[0]);
  var k=v.calmN?.52:n?1-ramp(d/.21):0,q=(a.pins.length||n>=a.times.length/2)?.2+.8*u:0;
  var back=a.end&&!v.calmN?ramp((d-.04)/.34):0;
  return {x:a.x+a.s*(-36+17*reach+5*k-28*back),y:a.y-19-10*reach+8*k-6*q,
    z:(a.big?.94:.81)*(.69+.31*reach)*(1-.38*back),r:-.28+.29*reach+.21*k,k:k,q:q,back:back,turn:(n+u)*1.5};
}
function wing(g,q,t){
  place(g,-17,4,-.18,1);
  for(var j=0;j<6;j++){
    var x=-(55-j*4),y=j%2?7:0;
    place(g,0,0,(-.93+j*.41)*q+.06*sin(t+j),.51+.49*q);
    poly(g,ink,[1,0,-12,-11,x+11,-8,x,y,x+18,8,-10,8]);
    poly(g,plum,[-1,0,-13,-9,x+12,-6,x+3,y,x+20,6,-11,6]);
    poly(g,purple,[-3,0,-14,-9,x+12,-6,x+3,y,x+16,-2]);
    poly(g,pink,[-4,0,-19,-4,x+3,y,-21,-1]);
    poly(g,gold,[x+3,y,x+13,-6,x+9,y]);g.restore();
  }
  g.restore();
}
function line(g,x,y,u,w,bend,width,color){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(y+w)/2+bend,u,w);
  g.lineWidth=width;g.strokeStyle=color;g.stroke();
}
function live(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 각 바늘의 두 마디를 지나온 각도를 합쳐서 끝의 구멍에 실을 꿴다.
function thread(g,a,z,q,j,small){
  var p=a.tiles[j],r=j-1.5,x0=9-Math.abs(r)*1.4,y0=r*7.7;
  var u=z.r+joint(j,z.k,z.q),v=u+bend(z.k,z.q),scale=z.z*(small?.78:1);
  var x=z.x+a.s*scale*(x0*cos(z.r)-y0*sin(z.r)+13*cos(u)+22*cos(v));
  var y=z.y+scale*(x0*sin(z.r)+y0*cos(z.r)+13*sin(u)+22*sin(v)),dy=17*(1-z.k);
  var dx=p[0]*16+8-x,h=p[1]*16+12-y,tx=x+dx*q,ty=y+h*q+dy*q*(1-q);
  line(g,x,y,tx,ty,dy*q*q*.5,2.3,ink);
  line(g,x,y,tx,ty,dy*q*q*.5,1.2,z.q>.35?lime:pink);
  if(!small&&q<1){
    place(g,tx,ty,Math.atan2(h+dy*(1-2*q),dx),.85);
    poly(g,ink,[-18,-2,-4,-2,2,0,-8,2,-18,2]);
    poly(g,ice,[-16,-1,-4,-1,1,0,-8,1,-16,1]);g.restore();
  }
}
function spill(g,h,d,small){
  var t=sat(d/.85),q=out(t),k=sin(pi*t);
  place(g,h.x,h.y+7,0,1);g.globalAlpha*=1-ramp((t-.34)/.66);
  oval(g,0,0,8+q*9,3+q*3,pine);oval(g,0,-1,6+q*7,2+q*2,jade);
  oval(g,0,-2,4+q*5,1+q,lime);
  for(var j=0;j<(small?2:5);j++){
    var x=(j%2?-1:1)*(7+j*4)*q,y=-(18+10*(j%3))*k+8*t;
    stroke(g,0,0,x,y,.4*x,6*(1-t),pine,lime);
    bead(g,x,y,x*.03,.36+.47*k);
  }
  g.restore();
}
X.kind('hemSilk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var z=pose(v,a),small=M.compactCast(v),t=v.calmN?.5:ramp((v.gclk-a.at)/a.times[0]),b=a.end;
  if(!b){
    if(a.big&&!small){
      place(g,z.x,z.y,0,z.z);g.scale(a.s,1);wing(g,.34+.47*t+.19*z.q,z.turn);g.restore();
    }
    for(var j=0;j<a.tiles.length;j++)thread(g,a,z,t,j,small);
    return;
  }
  var age=v.gclk-b.at;if(age>.85)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(live(v,h.id))spill(g,h,v.calmN?.23:age,small);
  }
}});
X.kind('hemGauntlet',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],z=pose(v,a),d=b?v.gclk-b.at:0,small=M.compactCast(v);
  if(a.end&&d>.68)return;
  place(g,z.x,z.y,0,z.z*(small?.78:1));g.scale(a.s,1);g.rotate(z.r);
  g.globalAlpha*=1-z.back;gauntlet(g,a,z.k,z.q,z.turn,small);g.restore();
  if(!b||d>.24)return;
  var t=v.calmN?.23:sat(d/.24),q=out(t);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(!live(v,h.id))continue;
    gleam(g,h.x,h.y,.5+q,.9*(1-t),a.end?lime:pink);
    if(!small)for(var j=-1;j<=1;j+=2){
      stroke(g,h.x,h.y,h.x+j*(8+12*q),h.y+(b.group?-17:9)*q,-j*10,6*(1-t),a.end?jade:purple,white);
    }
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];if(live(v,h.id))stroke(g,h.x-9,h.y+4,h.x+9,h.y+4,-16,6*(1-t),steel,ice);
  }
}});
// 집중이 끊겨도 이미 조인 매듭은 실제로 풀릴 때까지 남는다.
X.kind('hemKnot',{L:1,draw:function(g,p,f,time,v){
  if(v.sim.result)return;
  var a=p.a;
  for(var i=0;i<a.pins.length;i++){
    var h=a.pins[i],w=live(v,h.id),left=h.until-v.sim.t;
    if(!w||w.u.dead||left<=0||h.until!==w.u._wHoldT)continue;
    var q=v.calmN?1:out((v.gclk-h.at)/.18);
    place(g,w.x*16+8,w.y*16+12,0,1);g.globalAlpha*=sat(left/.12);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);g.translate(5*(1-q),0);
      poly(g,ink,[-2,-2,7,-6,10,-3,7,3,-2,2]);
      poly(g,wine,[-1,-1,7,-5,9,-3,6,2,-1,1]);
      poly(g,a.big?gold:ice,[0,-1,7,-5,8,-3,0,1]);g.restore();
    }
    wheel(g,0,0,q*.8,.48,red);g.restore();
  }
}});
// 각성 마지막에 실을 자른 뒤 독의 매듭이 남은 곳만 독방울이 따라간다.
function scissors(g,cut){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.rotate(.53-.61*cut);
    poly(g,ink,[-19,-4,3,-5,22,-3,32,0,8,4,-18,2]);
    poly(g,steel,[-16,-3,3,-4,22,-2,30,0,8,3,-16,1]);
    poly(g,white,[0,0,30,0,8,3]);
    oval(g,-17,-3,9,7,ink);oval(g,-17,-3,8,6,gold);oval(g,-17,-3,5,4,iron);g.restore();
  }
  wheel(g,0,0,cut,.65,red);
}
M.solo.wednesday={floor:1,delay:.26,span:.94,
  scene:function(g,p){
    var a=p.hemloom,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var q=p.pulse;
    for(var j=0;j<3;j++)
      stroke(g,p.x-a.s*(38+j*7),p.y-7+j*4,p.x-6*a.s,p.y-3,-a.s*(9+q*16),4-j,plum,j?pink:ice);
  },
  draw:function(g,p,t,v){
    var a=p.hemloom;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var q=ramp((t-.11)/.83),cut=ramp(t/.32),x=a.x-14*a.s,y=a.y-29;
    for(var j=0;j<a.stitches.length;j++){
      var h=a.stitches[j],w=live(v,h.id),m=w&&M.worn(v,w,'toxin');
      if(!m||m.a!==a)continue;
      var dx=w.x*16+8-(w.u.face<0?-5:5)-x,dy=w.y*16+9-y;
      var k=sin(q*pi),u=x+dx*q+(j-1.5)*k*13,z=y+dy*q-k*(16+7*(j%2));
      stroke(g,u,z,x+dx,y+dy,-7,4*(1-q),jade,lime);
      bead(g,u,z,-.24+2*q,.86-.39*q);
    }
    if(a.end.hits.length&&t<.61){
      place(g,x,y,0,1-ramp((t-.31)/.3));g.scale(a.s,1);g.rotate(-.54+cut*.76);
      scissors(g,cut);if(cut>.81)gleam(g,22,0,.7,.86,lime);g.restore();
    }
  }
};
})(DS);
