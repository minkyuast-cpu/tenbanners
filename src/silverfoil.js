// 가는 은칼의 손막이. 기본은 금테를 두른 한 손이 부채살을 닫고, 각성은 장갑을 벗고 양쪽에서 번갈아 찌른다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15142e',steel='#415179',silver='#a7cbf6',frost='#d6f9ff',white='#fffffb',
    bronze='#a5451f',gold='#ffbb37',sun='#fff396',blue='#2766cd',ice='#54efff',
    plum='#47248c',iris='#8b57f5',lilac='#f7b7ff';
// 첫 찌르기는 wiStab이 없다. 그 뒤엔 매번 실제로 칼을 받은 적을 읽는다.
// 한 번에 들어온 다섯 타도 첫 적이 쓰러지면 다른 사람에게 옮겨 간다.
function read(c,ev,i){
  var v=c.V,a=c.foil,e=ev[i],id=e.ids&&e.ids[0],before=a.taps.length,damage=0,mark;
  function tap(id,d){
    var w=v.vu[id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
    var b={id:id,at:v.gclk,x:w.x*16+8,y:w.y*16+6,hit:d};
    a.taps.push(b);a.tip=b;
  }
  while(++i<ev.length){
    var h=ev[i];
    if(M.beatBoundary(h.t)||h.t==='wiCon')break;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid)){
      if(id&&id!==h.id)continue;
      if(!a.big&&!a.tip)tap(h.id,h.v);
      else if(!a.big&&a.tip&&mark===h.id){a.tip.hit=h.v;mark=null;}
      else damage=h.v;
    }
    if(!a.big&&h.t==='shd'){mark=!a.tip&&h.end?h.id:null;if(!a.tip)tap(h.id,0);}
    if(h.t==='wiStab'&&h.id===a.id&&(!id||h.tid===id)){
      tap(h.tid,damage);damage=0;mark=null;
    }
  }
  if(a.big&&!a.taps.length)tap(id,damage);
  var b=a.tip;
  if(a.taps.length===before||!M.visibleCaster(v,a))return;
  if(e.last||!c.qid)a.end=b;
  if(!b.hit)return;
  var x=(b.x-8)/16,y=(b.y-6)/16;
  if(!a.end){if(a.taps.length%2)c.sfx('slash');return;}
  c.boom('crit').light(x,y,36,a.big?lilac:ice,.69,.28);
  if(!v.calmN){
    c.shake(a.big?.38:.25).stop(a.big?.08:.065).flash(frost,.055);
    c.spray(x,y,[white,a.big?lilac:sun,ice],7,Math.atan2(b.y-a.y,b.x-a.x),.81,{life:.35,spd:97,up:12});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('polnareff',big),{guest:'polnareff',tier:big?5:4,own:1,
    motion:big?'은장갑을 벗고 여섯 칼끝을 한 줄로 모으기':'은빛 칼을 부채처럼 펴서 다섯 번 찌르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(.85).castPose(frost).sfx('swoosh');
      M.windup(c,'back',big?.39:.25,big?5:3);
      var a=M.bindCast(c,'foil',c.qid?read:null,{big:big,taps:[],source:c.v,
        x:c.ux*16+8,y:c.uy*16+6,s:c.dx<-.01?-1:1,angle:c.ang});
      if(!c.qid)c.readInstant=read;
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('foilFan',{a:a,dur:1.14});c.fx('foilThrust',{a:a,dur:1.54});
    },cancel:M.cancelCast
  });
});
// 가는 칼이 풀밭에서도 끊기지 않게 쇠의 아랫면만 어둡게 받친다.
function blade(g,len,b){
  poly(g,ink,[0,-3,10,-3,len-10,-1.5,len+3,0,len-10,1.5,1,3]);
  poly(g,b?iris:blue,[0,-2,12,-2,len,0,10,2,0,2]);
  poly(g,b?lilac:ice,[1,-2,12,-2,len,0,1,1]);
  poly(g,white,[3,-2,10,-2,len+1,0,3,.3]);
  g.fillStyle=b?plum:steel;g.fillRect(5,-1,6,1);
}
// 두 겹의 고리가 손을 감싼다. 큰 칼에는 푸른 보석을 중심으로 양쪽 날개가 펴진다.
function guard(g,b,k,small){
  var low=b?plum:bronze,mid=b?iris:gold,hi=b?lilac:sun;
  g.fillStyle=ink;g.fillRect(-21,-3,23,6);g.fillStyle=low;g.fillRect(-19,-2,19,4);
  g.fillStyle=hi;g.fillRect(-19,-2,16,1);
  poly(g,ink,[-26,0,-21,-5,-16,-3,-16,3,-21,5]);
  poly(g,mid,[-24,0,-21,-3,-17,-2,-17,2,-21,3]);
  g.fillStyle=white;g.fillRect(-22,-1,3,2);
  if(!b){
    poly(g,ink,[-17,-4,-6,-5,-3,-2,-3,4,-6,6,-15,6,-18,3]);
    for(var i=0;i<3;i++){
      var x=-16+i*4;
      g.fillStyle=silver;g.fillRect(x,-3,3,7);
      g.fillStyle=white;g.fillRect(x,-3,3,2);
      g.fillStyle=steel;g.fillRect(x,2,3,2);
    }
  }else for(var j=-15;j<-4;j+=4){
    g.fillStyle=ice;g.fillRect(j,-2,2,4);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    if(b&&k>0){
      place(g,1,-4,.45-.77*k,k);
      poly(g,ink,[-3,2,-10,-1,-18,-13,-7,-8,-9,-16,2,-5,3,1]);
      poly(g,iris,[-1,1,-9,-2,-15,-10,-5,-5,-7,-12,1,-4]);
      poly(g,frost,[-2,0,-9,-2,-15,-10,-7,-5,-3,-4,-7,-12,0,-4]);
      g.restore();
    }
    poly(g,ink,[-2,2,-6,-10,-3,-14,1,-11,5,-3,7,0]);
    poly(g,low,[-1,1,-4,-10,-3,-12,0,-10,4,-3,6,0]);
    poly(g,mid,[-2,0,-4,-10,-3,-12,0,-9,3,-2,5,0]);
    poly(g,hi,[-3,-10,-2,-11,0,-9,4,-1,1,-3]);
    if(!small){
      poly(g,ink,[-19,-2,-15,-8,-9,-10,-2,-10,-1,-5,-11,-6,-14,-5,-16,-1]);
      poly(g,mid,[-18,-2,-14,-7,-9,-9,-2,-9,-2,-7,-11,-7,-15,-5]);
      g.fillStyle=hi;g.fillRect(-12,-8,7,1);
    }
    g.restore();
  }
  poly(g,ink,[-6,0,-1,-6,7,0,-1,6]);
  poly(g,b?ice:gold,[-5,0,-1,-4,5,0,-1,4]);
  poly(g,b?blue:steel,[-3,0,-1,-3,3,0,-1,3]);
  g.fillStyle=white;g.fillRect(-2,-2,2,2);
}
function glint(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[-1,0,-.22,-.16,0,-1.3,.22,-.16,1,0,.22,.16,0,1.3,-.22,.16]);
  poly(g,white,[-.8,0,-.1,-.1,0,-1,.1,-.1,.8,0,.1,.1,0,1,-.1,.1]);
  g.restore();
}
function visible(v,b){
  var w=b&&v.vu[b.id];return w&&!w.gone&&!w.u.veil;
}
// 한 손은 한 번만 찌른다. 여러 박자가 한 화면에 몰려도 오래된 칼부터 거둔다.
var sides=[.76,-.76,.39,-.39,.17];
X.kind('foilFan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN;
  for(var i=0;i<a.taps.length;i++){
    var b=a.taps[i];if(b===a.end||!visible(v,b))continue;
    var age=still?.18:v.gclk-b.at-(a.big?0:i*.064);
    if(age<0||age>=.59)continue;
    var q=out(age/.13),exit=ramp((age-.24)/.35),turn=sides[i],angle=Math.atan2(b.y-a.y,b.x-a.x);
    var r=angle+turn*(1.21-.29*q+.25*exit),len=49+(i%2)*4,h=-len-12+q*32-13*exit;
    place(g,b.x,b.y,r,1);g.globalAlpha*=(.42+.47*q)*(1-exit);
    stroke(g,h-31,0,h+len+21,0,0,7,a.big?iris:blue,a.big?lilac:ice);
    place(g,h,0,0,.74);
    blade(g,len/.74,a.big);guard(g,a.big,0,true);g.restore();
    if(!small&&b.hit)glint(g,h+len,0,6*(1-exit),a.big?lilac:sun);
    g.restore();
  }
}});
// 벗겨 낸 장갑 두 쪽은 칼이 닿기 전에 뒤로 흩어진다.
function plates(g,k){
  for(var s=-1;s<=1;s+=2){
    place(g,-11-24*k,s*(4+20*sin(k*pi*.72))+20*k*k,s*k*3,.98-.45*k);
    g.scale(1,s);g.globalAlpha*=1-ramp((k-.58)/.42);
    poly(g,ink,[-13,2,-11,-6,-5,-9,8,-7,12,3,-1,0]);
    poly(g,steel,[-11,0,-9,-5,-4,-7,7,-6,10,1,-1,-2]);
    poly(g,silver,[-10,-1,-9,-5,-4,-7,7,-6,8,-3,-2,-4]);
    g.fillStyle=white;g.fillRect(-6,-6,10,2);g.fillStyle=gold;g.fillRect(4,-6,2,6);
    g.restore();
  }
}
// 손막이가 얼굴을 가리지 않도록 가운데 칼도 몸 뒤에서 찌르고, 빛은 칼끝을 거두기 전에 먼저 접는다.
X.kind('foilThrust',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.end||a.tip;if(!w||b&&!visible(v,b))return;
  var still=v.calmN,small=M.compactCast(v),big=a.big,t=still?.23:v.gclk-a.at;
  var dt=a.end?still?.29:v.gclk-a.end.at-(big?0:.27):0;
  var hit=a.end?out(dt/.135):0,back=ramp((dt-.29)/.49),fade=1-ramp((dt-.55)/.35);
  if(!fade)return;
  var dx=b?b.x-a.x:cos(a.angle)*32,dy=b?b.y-a.y:sin(a.angle)*32,r=Math.atan2(dy,dx);
  var len=Math.hypot(dx,dy),s=dx<0?-1:1,k=out(t/.25),rise=1-hit+.61*back;
  var angle=r+s*(-.46*(1-k)-.21*k+.21*hit-.89*back);
  var h=-11-13*k+hit*10-9*back,y=-s*(15+3*k)*rise;
  var size=(big?1.03:.94)+.15*hit-.32*back;
  place(g,a.x,a.y,r,1);g.globalAlpha*=fade;
  place(g,h,y,angle-r,size);g.scale(1,s);
  var reach=46+(big?14:6)*k+(12+Math.max(0,len-32))*hit-17*back;
  if(!small&&big&&t<.53)plates(g,sat(t/.53));
  if(hit>0&&b.hit){
    var wave=(big?184:142)*out(dt/.25),z=sin(pi*sat(dt/.46));
    stroke(g,-12,0,wave,0,0,12*z,big?iris:blue,big?lilac:ice);
    stroke(g,5,0,wave+18,0,0,4*z,ice,white);
    for(var j=-1;j<=1;j+=2)stroke(g,7,j*6,wave*.74,j*3,-5*j,3*z,big?iris:blue,white);
  }
  blade(g,reach,big);guard(g,big,big?hit:0,small);
  if(!small)glint(g,reach*(.32+.68*k),0,6+3*hit,big?lilac:sun);
  g.restore();g.restore();
}});
M.solo.polnareff={delay:.025,span:.92,floor:0,
  scene:function(g,p){
    var a=p.foil;if(!a||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    stroke(g,p.x-18*a.s,p.y+7,p.x+10*a.s,p.y+5,5*a.s,4,a.big?iris:blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.foil,b=a&&a.end;if(!b||!b.hit||!M.visibleCaster(v,a)||!visible(v,b))return;
    var k=out(t*1.6),r=Math.atan2(b.y-a.y,b.x-a.x),z=sin(pi*t);
    place(g,b.x,b.y,r,1);
    for(var i=0;i<a.taps.length;i++){
      var m=a.taps[i];if(!m.hit||!visible(v,m))continue;
      var angle=i*pi/3+.67*k,q=9+25*k;
      place(g,cos(angle)*q*.56+35*t*t,sin(angle)*q,angle-1.2*k,.58+.46*z);
      poly(g,ink,[-4,0,0,-11,4,0,0,8]);
      poly(g,i%2?lilac:ice,[-3,0,0,-9,3,0,0,6]);
      poly(g,white,[-3,0,0,-9,0,4]);g.restore();
    }
    for(var j=-1;j<=1;j+=2)
      stroke(g,16,j*7,7+57*k,j*33*k,j*19,6*z,iris,frost);
    g.restore();
  }
};
})(DS);
