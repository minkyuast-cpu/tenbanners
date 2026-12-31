// 정평구. 대나무 비거 한 대에서 두 발씩, 세 대가 나란히 나는 진주성에서는 세 발씩.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,box=P.rect,B=D.stellar.brush;
var poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,stamp=P.stamps(true);
var ink='#17112b',navy='#14366f',blue='#1687e9',sky='#77efff',teal='#087977';
var red='#de3422',wine='#761b35',sun='#ff7021',gold='#ffbf36',wood='#924321';
var ivory='#fff1ae',white='#fffdf5',stone='#72718d',pearl='#d3daf3';
// 나중에 다른 보호막으로 바뀌면 비거의 날개도 거둔다. 닳을수록 양끝이 접힌다.
function guard(g,a,w,v){
  if(v.gclk-a.mark<.67)return;
  g.scale(.42+.42*w.vow.shd.p/w.vow.full,.68);
  stamp(g,'guard',-12,-7,24,11,feathers);
}
function read(c,evs,i){
  var a=c.kite;
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||w.gone)continue;
    if(e.t==='hit'&&e.by===c.u.id&&c.ids&&c.ids.indexOf(e.id)>=0){
      var h={id:e.id,x:w.x*16+8,y:w.y*16+8};
      a.hits.push(h);
      // 앞선 돌이 닿은 가장 먼 적을 향해 큰 돌을 떨군다. 금은 이번에 실제 맞은 자리에만 낸다.
      if(!a.far||(h.x-a.far.x)*a.dx+(h.y-a.far.y)*a.dy>0)a.far=h;
    }
    if(!a.fin||w.u.side!==c.u.side||w.u.dead)continue;
    if(M.wardEvent(c,w,evs,i,guard))a.wards.push(e.id);
    if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gauge[e.id]=e.v;
  }
  if(a.fin&&a.wards.length)c.sfx('shieldUp');
  if(!a.hits.length)return;
  if(a.fin){
    a.tip=a.far;
    c.boom('slam').shake(a.big?.42:.28).stop(a.big?.084:.056);
  }
  else if(a.n%(a.big?3:2)===1)c.sfx('slam').shake(.11);
}
D.kiteWing={
  start:function(c,big){
    var v=c.V,o=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||o;
    var x=end[0]-o[0],y=end[1]-o[1],d=Math.hypot(x,y);
    var sched=M.beatTimes(c.S),len=sched[sched.length-1];
    c.dim(.21).castPose(big?gold:sky).sfx('wind');
    if(!c.calm)c.windup=c.v&&c.v.skp;
    var a=M.bindCast(c,'kite',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,dx:d?x/d:c.dx,dy:d?y/d:c.dy,
      len:16*d,plan:sched,total:len,mark:v.gclk,n:0,fin:false,cancel:false,
      broken:c.u._wiS===c.e.sk&&c.u._wiK<.8,times:[],hits:[],wards:[],gauge:Object.create(null)});
    if(c.on||c.vis(end[0],end[1]))c.fx('kiteFlight',{a:a,dur:len+1.23});
    c.fx('kiteShards',{a:a,dur:len+1.14});
  },
  drop:function(c,last){
    var a=c.kite;
    a.n++;a.mark=c.V.gclk;a.times.push(a.mark);a.hits.length=0;a.far=null;a.fin=last;
  },
  cancel:function(c){c.kite.cancel=true;M.cancelCast(c);}
};
// 부챗살처럼 펼친 대나무에 흰 천을 얹는다. 어깨와 살이 함께 접혀야 날개가 몸통에서 떨어지지 않는다.
function foil(g,big){
  var c=big?red:blue,k=big?wine:navy,h=big?gold:sky;
  g.fillStyle=ink;g.beginPath();g.moveTo(18,1);g.quadraticCurveTo(10,-21,-9,-33);
  g.lineTo(-23,-31);g.lineTo(-18,-23);g.lineTo(-28,-22);g.lineTo(-21,-14);
  g.lineTo(-30,-11);g.lineTo(-16,1);g.fill();
  poly(g,k,[15,0,8,-12,-2,-24,-10,-31,-20,-30,-15,-22,-25,-21,-18,-13,-27,-11,-14,0]);
  poly(g,c,[15,0,8,-12,-10,-30,-19,-29,-13,-21,-24,-20,-17,-13,-25,-10,-14,0]);
  poly(g,white,[15,0,6,-13,-10,-27,-17,-26,-12,-20,-22,-18,-15,-12,-22,-9,-13,0]);
  poly(g,ivory,[15,0,-9,-25,-7,-17,-19,-18,-10,-10,-18,-10,-11,-1]);
  for(var i=0;i<3;i++){
    var x=12-i*9,y=-12-i*5;
    poly(g,wood,[x,-2,y-2,-28+i*9,y,-28+i*9,x+2,-2]);
    stroke(g,x,-2,y,-28+i*9,1,1,gold,ivory);
  }
  poly(g,k,[-14,-4,-16,-8,4,-9,10,-4]);
  poly(g,h,[-13,-5,-14,-7,3,-8,8,-5]);
}
// 기러기 모양 나무 머리와 두 갈래 꼬리 사이에 조종사가 손잡이를 쥔다.
function hull(g,big){
  var c=big?red:blue;
  poly(g,ink,[-16,-4,-34,-14,-37,-10,-30,0,-37,10,-34,14,-16,4,17,5,29,0,27,-8,17,-9,12,-6]);
  poly(g,c,[-16,-2,-34,-11,-27,0,-34,11,-16,2]);
  poly(g,ivory,[-16,0,-31,-7,-25,0,-31,7]);
  poly(g,wood,[-23,-1,-12,-4,16,-4,19,-7,26,-7,27,-1,16,3,-12,2]);
  box(g,-18,-2,36,1.6,gold);
  poly(g,ink,[25,-7,36,-2,26,1]);poly(g,gold,[26,-6,34,-2,26,-1]);
  poly(g,ivory,[26,-6,34,-2,26,-4]);
  oval(g,22,-4,2.6,2.5,ink);oval(g,22.7,-4.5,1.25,1.25,white);
  poly(g,ink,[-10,-3,-7,-11,2,-11,6,-6,10,-10,11,-3]);
  poly(g,c,[-8,-4,-6,-10,0,-9,6,-4]);
  stroke(g,-4,-7,10,-7,4,3,ivory,white);
  oval(g,-2,-12,5,5,ink);oval(g,-1,-11,3.5,3.2,'#ffc881');
  box(g,0,-12,1.2,2,ink);box(g,-6,-16,9,3,ink);box(g,-5,-17,5,2,ink);box(g,-6,-15,8,1.3,c);
  poly(g,ink,[-16,-4,13,-4,9,5,-11,5]);
  poly(g,wood,[-13,-2,11,-2,8,3,-10,3]);
  box(g,-12,-2,22,1.6,gold);oval(g,0,0,5,5,ink);oval(g,0,0,3.8,3.8,c);
}
function craft(g,a,t,z,escort,calm){
  var big=a.big,broken=a.broken&&!escort,wave=calm?0:sin(t*13),lift=calm?1:out(t/.24);
  if(!escort&&!calm){
    stroke(g,-20,0,-54,2+wave*6,-6,3.8,big?red:blue,white);
    stroke(g,-20,1,-46,9-wave*4,2,2.7,big?gold:sky,ivory);
  }
  for(var s=-1;s<=1;s+=2){
    var torn=broken&&s===1;
    g.save();g.scale(1,s*z*(.31+.62*lift+wave*.08)*(torn?.69:1));
    g.rotate(.5*(1-lift)+(torn?-.34+.13*wave:0));
    stamp(g,big?'red':'blue',-31,-34,50,36,foil,big);
    if(torn)poly(g,ink,[-14,-30,-4,-17,-11,-19,-4,-5,-16,-22,-9,-20]);
    g.restore();
  }
  if(!escort)stroke(g,-4,-10,-25,-16+wave*4,4,4,big?red:blue,white);
  stamp(g,big?'gold':'wood',-38,-18,75,34,hull,big);
  if(broken){
    poly(g,ink,[-4,-4,2,-1,0,1,4,4,-3,1,-1,-1]);
    if(!calm)for(var j=0;j<3;j++){
      var u=(t*3+j*.33)%1;
      oval(g,-7-u*28,4+6*u,3-u,2.6-u,stone);
    }
  }else if(!escort)B.spark(g,0,0,3.6,white,1);
}
function clamp(x,l,r){return Math.max(l,Math.min(r,x));}
// 날고 있는 비거와 돌을 놓은 순간의 비거가 같은 궤적을 쓴다. 짧은 도감에서는 위쪽 날개를 기울여 넣는다.
function track(a,t,v,s){
  var q=v.calmN?.54:clamp(t/a.total,0,1),up=v.calmN?1:out(t/.4),leave=v.calmN?0:Math.max(0,t-a.total);
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var tall=a.y-top>117,k=Math.min(w/180,tall?1.37:1)*(a.big?1.05:.98);
  var rise=tall?86:47,arc=up*(rise+sin(pi*q)*(tall?10:5)),along=-21+(a.len-7)*q;
  var x=a.x+a.dx*along,y=a.y+a.dy*along,side=a.x-l>w*.5?-1:1;
  if(!a.dy)y-=14+arc*.82;
  else x+=side*(24+arc*.44);
  var pad=Math.min(35*k,w*.28),edge=Math.min(21*k,h*.24);
  x=clamp(x,l+pad,l+w-pad);y=clamp(y,top+edge,top+h-edge);
  var front=leave*58,back=s?(36+20*up+18*leave)*k:0,spread=s*(10+5*up+33*leave)*k;
  x+=a.dx*(front-back)-a.dy*spread;y+=a.dy*(front-back)+a.dx*spread;
  if(s)y=Math.max(top+14*k,y);
  y-=leave*(s?s*32:46);
  return {x:x,y:y,k:k*(.67+.33*up)*(s?.43:1)*(1-.46*leave),span:!a.dy&&!tall?.65:1,
    angle:v.calmN?0:-.34*(1-up)+.07*sin(t*10)-leave*.56+s*(.11+.68*leave)};
}
function fly(g,a,t,v,s){
  var p=track(a,t,v,s);
  place(g,p.x,p.y,a.dy?Math.atan2(a.dy,a.dx):0,p.k);
  if(a.dx<0)g.scale(-1,1);
  g.rotate(p.angle);craft(g,a,t+(s?.06:0),s?1:p.span,s,v.calmN);
  g.restore();
}
function rock(g,big){
  poly(g,ink,[-10,-1,-6,-9,2,-10,10,-3,8,7,-1,10,-9,4]);
  poly(g,stone,[-8,-1,-5,-7,2,-8,8,-2,6,5,-1,8,-7,3]);
  poly(g,pearl,[-8,-1,-5,-7,2,-8,5,-4,0,0,-6,1]);
  poly(g,'#403854',[-1,8,-1,3,7,-2,6,5]);
  if(big){
    poly(g,gold,[-7,-7,-1,-3,-4,1,7,6,0,0,2,-4]);
    poly(g,white,[-6,-6,0,-3,-2,0,4,4,-3,1,-1,-3]);
  }
}
function fall(g,big){
  poly(g,big?sun:blue,[-9,1,-6,-22,-3,-15,0,-34,5,-17,8,-23,9,1]);
  poly(g,big?gold:sky,[-7,0,-4,-15,-2,-11,0,-25,4,-9,6,-14,7,1]);
  poly(g,white,[-3,0,0,-17,4,0]);
}
// 마지막 세 돌은 금세 이어진다. 두 대가 좌우에서 먼저 빗겨 던지고 가운데 비거는 큰 돌을 높이 들고 놓는다.
function stones(g,a,t,v,small){
  for(var i=a.plan.length-1;i>=a.n;i--){
    var last=i===a.plan.length-1,span=Math.min(a.plan[i],last?.27:.16);
    var start=a.plan[i]-span;if(start>t)continue;
    var u=clamp((t-start)/span,0,.99),s=a.big&&i%3!==2?(i%3?-1:1):0;
    var pos=track(a,start,v,s),d=16+(a.len-16)*i/(a.plan.length-1);
    var x0=pos.x+4*a.dx,y0=pos.y+(last?10:4);
    var dx=(last&&a.far?a.far.x:a.x+a.dx*d)-x0,dy=(last&&a.far?a.far.y:a.y+a.dy*d)-y0;
    var x=x0+dx*u,y=y0+dy*u*u-3*sin(pi*u);
    var r=(last?(a.big?14:10):5.7)*(.77+.23*u);
    place(g,x,y,Math.atan2(dy*u*2,dx)-pi/2,r*.1);
    if(!small||last){
      g.save();g.scale(1,.22+u*.86);
      stamp(g,a.big?'flame':'wind',-10,-35,20,37,fall,a.big);
      g.restore();
    }
    g.rotate(5*u+i);
    stamp(g,last?'split':'rock',-11,-11,22,22,rock,last);
    g.restore();
  }
}
// 진주성은 뜰 때부터 보인다. 처마 양쪽 등을 켜고 실제 막타가 오면 성문을 열어 풍등을 날린다.
function gate(g){
  box(g,-64,-13,128,14,ink);
  for(var i=0;i<12;i++){
    var x=-63+i*10.5;
    box(g,x,-18,8,6,ink);box(g,x+1,-17,6,5,pearl);
    box(g,x,-11,9.7,5,stone);box(g,x+2,-5,9,4,'#9898ac');
  }
  box(g,-18,-27,36,28,ink);
  box(g,-17,-20,34,4,teal);box(g,-16,-16,32,2,gold);
  for(i=-2;i<=2;i++){
    box(g,i*7-1.5,-26,3,8,red);box(g,i*7-1,-25,1,7,sun);
  }
  for(i=-1;i<=1;i+=2){
    box(g,i*14-2,-13,4,13,wine);box(g,i*14-1,-13,1,12,red);
  }
  poly(g,ink,[-32,-27,-18,-27,-8,-38,8,-38,18,-27,32,-27,18,-20,-18,-20]);
  poly(g,teal,[-27,-26,-17,-26,-8,-36,8,-36,17,-26,27,-26,17,-22,-17,-22]);
  for(i=-3;i<=3;i++)stroke(g,i*2.7,-35,i*5,-25,0,1.3,navy,sky);
  stroke(g,-29,-26,29,-26,6,2.4,sun,gold);
  box(g,-11,-38,22,2,gold);
}
function lantern(g){
  box(g,-3,-7,6,15,ink);box(g,-2,-6,4,13,gold);
  oval(g,0,0,5.6,6,wine);oval(g,0,-.5,4.7,5.5,red);oval(g,0,-.5,3,5,sun);
  oval(g,-.3,-1,1.9,3.9,ivory);
}
function court(a,v){
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var tall=a.y-top>117,k=Math.min(tall?1.27:1,w/135,h/112);
  return {x:clamp(a.x+a.dx*(tall?-36:22),l+63*k,l+w-63*k),k:k,tall:tall,
    y:tall?a.y-15:clamp(a.y+48,top+41*k,top+h-4)};
}
function castle(g,a,v,t,d){
  var b=court(a,v),u=v.calmN?1:out(t/.24);
  place(g,b.x,b.y+17*(1-u),0,b.k);
  g.globalAlpha*=u*(1-ramp((d-.69)/.52));
  stamp(g,'gate',-65,-39,130,41,gate);
  var open=v.calmN?+a.fin:ramp(d/.42);
  box(g,-10,-13,20,13,ivory);
  for(var s=-1;s<=1;s+=2){
    box(g,s*(5+4*open)-5,-13,10,13,wine);
    box(g,s*(5+4*open)-4,-12,8,12,red);
    for(var j=0;j<3;j++){
      place(g,s*(20+j*16),-18-j%2*4-6*u,0,j?.58:.78);
      stamp(g,'lamp',-6,-8,12,17,lantern);g.restore();
    }
  }
  g.restore();
}
X.kind('kiteFlight',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var d=a.fin?v.gclk-a.mark:0,t=a.fin?a.total+d:v.gclk-a.at,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    if(a.big)castle(g,a,v,t,d);
    if(d>.67)return;
    g.globalAlpha*=1-ramp((d-.16)/.51);
    if(!small){
      var pos=track(a,t,v,0);
      g.save();g.globalAlpha*=.34;
      oval(g,pos.x,a.y+(a.dy?a.dy*a.len*clamp(t/a.total,0,1):0)+6,24*pos.k,5*pos.k,ink);
      g.restore();
    }
    if(a.big){
      fly(g,a,t,v,-1);fly(g,a,t,v,1);
    }
    fly(g,a,t,v,0);
    if(!a.fin&&!calm)stones(g,a,t,v,small);
  }finally{g.restore();}
}});
function fracture(g,big){
  poly(g,ink,[-20,6,-9,0,-17,-5,-6,-3,1,-8,10,-4,17,-5,10,0,21,4,11,4,7,9,-2,5,-14,9,-8,5]);
  poly(g,big?sun:blue,[-16,5,-4,0,-13,-4,1,-2,14,-4,6,1,16,4,5,2,6,7,0,3,-10,7,-4,3]);
  poly(g,big?gold:sky,[-9,4,0,-1,10,2,1,2]);
}
function dust(g,big){
  var k=big?gold:sky;
  poly(g,big?sun:blue,[-12,-1,-9,-2,-14,-11,-7,-7,-7,-16,2,-4,8,-13,7,-6,14,-9,9,-1,3,2,-6,2]);
  poly(g,k,[-10,-1,-11,-8,-4,-3,-6,-12,1,-3,6,-10,5,-3,11,-6,8,0,1,2]);
  poly(g,white,[-9,-2,-5,-1,-3,-7,1,-2,6,-5,6,-2,10,-3,6,1,-5,1]);
}
function debris(g,a,h,v,u){
  var main=a.tip===h,big=a.big,r=main?(big?1.82:1.32):a.fin?.76:.5;
  place(g,h.x,h.y+6,0,1);
  g.save();g.globalAlpha*=1-ramp((u-.46)/.54);
  g.scale(r*(.64+.36*out(u*3)),r*.75);
  stamp(g,big?'lava':'frost',-22,-9,44,19,fracture,big);g.restore();
  if(u<.55){
    g.save();g.scale(r,r*(1-ramp(u/.55)));
    stamp(g,big?'dust':'snow',-15,-17,30,21,dust,big);g.restore();
  }
  if(!M.compactCast(v)){
    var k=big?gold:sky,n=main?8:2;
    for(var j=0;j<n;j++){
      var s=j%2?-1:1,arc=sin(pi*u),b=main?2+j*.55:1;
      var x=s*(4+u*(8+5*b)),y=3*u-(3+b*4)*arc;
      place(g,x,y,3*u+j+a.n,(1-u)*(main?.39:.21));
      stamp(g,'rock',-11,-11,22,22,rock);g.restore();
    }
    if(main)for(s=-1;s<=1;s+=2){
      var w=(big?48:34)*out(u*1.7);
      stroke(g,s*3,2,s*w,-10*arc,s*13,8*(1-u),k,white);
      stroke(g,s*7,1,s*w*.82,-21*arc,s*15,5*(1-u),big?sun:blue,k);
    }
  }
  g.restore();
}
function feathers(g){
  poly(g,ink,[-11,-6,0,-1,11,-6,9,-2,11,-2,7,1,0,3,-7,1,-11,-2,-9,-2]);
  poly(g,blue,[-10,-5,0,0,10,-5,6,-1,9,-1,0,2,-9,-1,-6,-1]);
  poly(g,sky,[-9,-4,0,0,9,-4,4,0,0,1,-4,0]);
}
function charge(g){
  poly(g,ink,[-4,0,0,-5,4,0,0,4]);poly(g,gold,[-3,0,0,-4,3,0,0,3]);
  poly(g,ivory,[-3,0,0,-4,0,3]);
}
X.kind('kiteShards',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result||!a.n)return;
  var d=v.gclk-a.mark,u=d/(a.fin?.57:.15);
  g.save();
  try{
    if(u<1){
      g.save();g.globalAlpha*=1-ramp((u-.33)/.66);
      for(var i=0;i<a.hits.length;i++)debris(g,a,a.hits[i],v,v.calmN?.31:u);
      g.restore();
    }
    if(!a.fin)return;
    // 게이지만 올랐거나 보호막만 씌워진 경우도 따로 보여 준다.
    var k=v.calmN?1:out(d/.28);
    g.globalAlpha*=1-ramp((d-.43)/.32);
    for(i=0;i<a.wards.length;i++){
      var w=v.vu[a.wards[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+15,0,(.67+.33*k)*(.55+.45*r.shd.p/r.full));
      stamp(g,'guard',-12,-7,24,11,feathers);g.restore();
    }
    for(var id in a.gauge){
      w=v.vu[id];if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+13-k*3,0,1);
      stamp(g,'gem',-5,-6,10,11,charge);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jeongpyeonggu={floor:1,delay:.04,span:1.18,
  scene:function(g,p){if(!p.landed)stroke(g,p.x,p.y+6,p.tx,p.ty+6,2,2,teal,sky);},
  draw:function(g,p,t,v){
    var a=p.kite;if(!a||a.cancel||v.sim.result)return;
    var b=court(a,v),k=b.k;
    for(var i=-3;i<=3;i++){
      var r=out((t-Math.abs(i)*.074)*1.4);if(!r)continue;
      place(g,b.x+i*k*(10+r*11),b.y-k*(8+r*(b.tall?78:62)-i*i*3),.16*sin(t*9+i),k*(.45+.5*r));
      stamp(g,'lamp',-6,-8,12,17,lantern);g.restore();
    }
  }
};
})(DS);
