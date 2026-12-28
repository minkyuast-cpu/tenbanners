// 설원 비행장. 스키를 단 경비행기와 눈송이를 여섯 발 싣고 온 비행선.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#101832',night='#242965',blue='#304ed6',lake='#068cda',sky='#24d6ff',ice='#a2fcff',white='#fffef3';
var wine='#811640',red='#f12934',coral='#ff8060',brass='#ce5918',gold='#ffb914',sun='#fff28c';
function read(c,ev,i){
  var v=c.V,a=c.snowfoil,e=ev[i],b={at:v.gclk,hits:[],blocks:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&M.wardEvent(c,w,ev,i,wing))
        a.allies.push(h.id);
      continue;
    }
    if(w.u.veil||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type==='phys'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    // 밀린 칸이 없는 적에게는 스키 자국을 남기지 않는다.
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.tracks.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(!M.visibleCaster(v,a))return;
  if(a.end&&a.allies.length)c.sfx('shieldUp');
  if(!b.hits.length){if(b.blocks.length)c.sfx('shield');return;}
  if(e.last){
    c.boom('iceBreak').shake(a.big?.41:.29).stop(a.big?.075:.046);
    if(!v.calmN)c.light((a.x-8)/16,(a.y-8)/16,a.big?44:34,ice,.68,.36);
  }else if(a.beats.length===1)c.boom('slam').shake(.19);
  else c.sfx('flip').shake(.085);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('pororo',big),{guest:'pororo',tier:big?5:4,own:1,
    motion:big?'비행선에서 눈꽃 여섯 발 쏘기':'스키 비행기로 눈덩이 세 발 떨구기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.2).castPose(ice).sfx('leap');
      M.windup(c,'rise',.24,5);
      var times=M.beatTimes(c.S),sq=c.V.sim.sq||[],tx=c.cx,ty=c.cy,i;
      for(i=0;i<times.length;i++)times[i]+=c.e.fall||0;
      // 지도 모서리에서 잘려 나간 마름모도 겨눈 칸은 그대로다.
      for(i=sq.length-1;i>=0;i--)if(sq[i].id===c.qid&&sq[i].c){
        tx=sq[i].c[0];ty=sq[i].c[1];break;
      }
      var a=M.bindCast(c,'snowfoil',read,{source:c.v,big:big,times:times,beats:[],tracks:[],allies:[],
        x:tx*16+8,y:ty*16+8,ox:c.ux*16+8,oy:c.uy*16+8,s:tx===c.ux?(c.u.face<0?-1:1):tx<c.ux?-1:1});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('snowfield',{a:a,dur:c.e.dur+1.05});c.fx('snowfoil',{a:a,dur:c.e.dur+1.01});
      }
    },
    mark:function(c,e){c.snowfoil.times[0]=e.dur;c.sfx('fallWhistle');},
    cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r){
  poly(g,white,[x-r,y,x-r*.18,y-r*.18,x,y-r*1.3,x+r*.18,y-r*.18,x+r,y,x+r*.18,y+r*.18,x,y+r*1.3,x-r*.18,y+r*.18]);
}
// 날개 판 끝의 두 톱니. 비행선의 꼬리와 동료의 방패가 같은 얼음으로 되어 있다.
function plate(g,big){
  poly(g,ink,[0,4,-8,4,-16,0,-20,-5,-15,-5,-23,-10,-26,-17,-22,-17,-11,-12,-4,-11,1,-6]);
  poly(g,big?blue:lake,[-1,2,-8,2,-15,-1,-17,-3,-10,-3,-21,-11,-24,-15,-21,-15,-11,-10,-4,-9,0,-5]);
  poly(g,sky,[-2,-2,-11,-5,-21,-11,-24,-15,-21,-15,-11,-10,-4,-9]);
  poly(g,ice,[-3,-6,-12,-7,-21,-11,-24,-15,-21,-15,-11,-10,-4,-9]);
  poly(g,white,[-24,-15,-20,-15,-11,-10,-4,-9,-5,-7,-14,-10]);
  poly(g,big?gold:ice,[-3,0,-9,0,-17,-3,-11,-3,-3,-2]);
}
function prop(g,x,y,t,z){
  place(g,x,y,0,z);
  var h=4+14*Math.abs(sin(28*t));
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,ink,[-2,0,-3,-h,1,-h-2,3,-h,2,0]);
    poly(g,ice,[-1,0,-2,-h,1,-h,1,0]);box(g,gold,-2,-h,4,3);g.restore();
  }
  box(g,ink,-4,-4,9,8);box(g,brass,-3,-3,7,6);box(g,gold,-3,-3,6,4);box(g,sun,-2,-3,4,2);
  g.restore();
}
function runner(g,x,y){
  place(g,x,y,0,1);
  poly(g,ink,[-15,1,-15,-2,-8,-2,-11,-10,-7,-10,-4,-2,5,-2,7,-10,11,-10,9,-2,14,-2,19,-6,19,-1,14,3,-11,3]);
  poly(g,ice,[-14,-1,14,-1,18,-4,17,-1,13,1,-11,1]);
  box(g,sky,-9,0,21,1);g.restore();
}
// 작은 화면에선 먼 쪽 스키를 덜어 내 기울어진 동체 아래로 날이 분명히 보이게 한다.
function plane(g,t,bend,small){
  if(!small)runner(g,6,11);
  poly(g,ink,[-8,-6,-4,-14,0,-17,8,-17,14,-11,15,-5]);
  poly(g,lake,[-5,-7,-3,-13,1,-15,7,-15,12,-10,13,-7]);
  poly(g,sky,[-4,-10,-2,-14,1,-15,7,-15,10,-11,4,-11,1,-8]);
  poly(g,white,[-3,-12,1,-15,5,-15,1,-12]);
  box(g,ink,4,-15,2,7);
  poly(g,ink,[-27,2,-30,-14,-22,-14,-15,-6,0,-9,17,-9,22,-6,22,5,16,10,0,10,-19,4]);
  poly(g,wine,[-25,0,-28,-12,-23,-12,-16,-4,0,-7,17,-7,20,-5,20,4,15,8,0,8,-18,2]);
  poly(g,red,[-25,0,-28,-12,-23,-12,-16,-4,0,-7,16,-7,17,4,1,5,-15,1]);
  poly(g,coral,[-25,-2,-27,-12,-23,-12,-16,-4,0,-7,16,-7,16,-4,0,-4,-17,-1]);
  poly(g,sun,[-27,-10,-21,-10,-19,-7,-26,-7]);
  poly(g,gold,[-24,0,0,-3,16,-3,16,1,-2,1]);
  box(g,ink,14,-9,6,18);box(g,gold,15,-7,3,14);box(g,sun,15,-6,3,5);
  runner(g,-1,15);
  place(g,2,1,-.12*bend,1);
  poly(g,ink,[6,0,3,5,-12,12,-26,12,-26,8,-7,-1]);
  poly(g,red,[4,1,2,4,-13,10,-24,10,-24,9,-7,1]);
  poly(g,coral,[-21,9,-7,1,4,1,-2,3]);box(g,gold,-18,7,5,3);g.restore();
  prop(g,24,0,t,1);
}
// 6개의 창이 탄창이다. 실제 눈꽃이 터진 수만큼 앞창부터 어두워진다.
function airship(g,t,n,pulse,small){
  place(g,-24,-5,.12*pulse,.87);plate(g,true);g.restore();
  place(g,-25,-1,-.15*pulse,.72);g.scale(1,-1);plate(g,true);g.restore();
  prop(g,-34,0,t,.82);
  poly(g,ink,[-28,-8,-18,-15,-8,-19,13,-19,24,-16,33,-9,37,-2,37,4,30,11,17,15,-8,15,-22,9,-30,2]);
  poly(g,night,[-26,-7,-17,-13,-8,-17,13,-17,23,-14,31,-8,35,-2,35,3,29,9,16,13,-8,13,-21,7,-28,1]);
  poly(g,blue,[-26,-7,-17,-13,-8,-17,13,-17,23,-14,31,-8,35,-2,35,2,24,6,-11,6,-28,1]);
  poly(g,lake,[-26,-7,-17,-13,-8,-17,13,-17,23,-14,31,-8,34,-3,20,-6,-12,-6,-27,-2]);
  poly(g,sky,[-20,-10,-8,-17,13,-17,23,-14,31,-8,18,-11,-8,-11]);
  poly(g,ice,[-15,-13,-8,-17,13,-17,23,-14,9,-15]);
  box(g,white,-4,-16,13,2);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,brass,[12,-18,17,-17,22,-8,22,7,16,14,12,14,17,6,17,-8]);
    poly(g,gold,[13,-18,16,-17,20,-8,20,7,16,12,14,12,18,6,18,-8]);
    box(g,sun,17,-12,2,4);g.restore();
  }
  poly(g,ink,[-29,-4,-17,-6,23,-6,36,-3,38,2,23,6,-18,6,-29,2]);
  poly(g,gold,[-28,-3,-16,-5,23,-5,35,-2,36,1,22,4,-17,4,-28,1]);
  box(g,brass,-16,1,37,3);
  for(var i=0;i<6;i++){
    var x=15-6*i;
    box(g,ink,x-2,-3,5,6);box(g,i<n?night:sky,x-1,-2,3,4);
    if(i>=n)box(g,white,x-1,-2,2,2);
  }
  poly(g,ink,[-16,10,18,10,16,19,10,23,-9,23,-15,18]);
  poly(g,brass,[-14,11,16,11,14,18,9,21,-8,21,-13,17]);
  box(g,gold,-13,12,27,4);box(g,sun,-10,12,19,2);
  for(var j=-1;j<=1;j+=2){
    place(g,j*(4+6*pulse),19,0,1);g.scale(j,1);
    poly(g,ink,[-4,-2,5,-2,5,5,-1,7,-4,5]);
    box(g,lake,-2,-1,5,5);box(g,ice,-2,2,5,2);g.restore();
  }
  if(!small)glint(g,18,-11,4+pulse*4);
}
function flake(g,x,y,r,z){
  place(g,x,y,r,z);
  for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,blue,[-2,0,-2,-3,-6,-7,-5,-9,-2,-7,0,-13,2,-7,5,-9,6,-7,2,-3,2,0]);
    poly(g,ice,[-1,0,-1,-4,-5,-8,-1,-6,0,-11,1,-6,5,-8,1,-4,1,0]);
    box(g,white,-.6,-8,1.2,8);
  }
  poly(g,gold,[0,-4,4,0,0,4,-4,0]);glint(g,0,0,3);g.restore();
}
function ball(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,blue,[-8,-4,-4,-8,4,-8,9,-3,9,3,4,9,-4,9,-8,4]);
  poly(g,sky,[-7,-3,-3,-7,4,-7,7,-3,7,3,3,7,-3,7,-7,3]);
  poly(g,ice,[-7,-3,-3,-7,3,-7,6,-4,5,2,0,5,-5,4,-7,3]);
  poly(g,white,[-6,-3,-3,-7,3,-7,5,-4,1,-1,-1,2,-6,0]);g.restore();
}
// 위쪽 여백이 모자라면 눈밭 옆에 붙어 날아간다. 포구와 날아가는 탄의 출발점을 함께 옮긴다.
function flight(v,a,t){
  var big=a.big,small=M.compactCast(v),end=a.end?Math.max(0,t+a.at-a.end.at):0;
  var climb=out(t/(a.times[0]*.9)),s=a.s,z=(small?.65:big?.87:.92)*(.48+.52*climb);
  var w=v.W/v.k,h=v.H/v.k,c=v.cam,reach=sat(t/a.times[a.times.length-1]);
  z*=Math.min(1,w/115,h/109);
  var side=a.y-c.y<37,alt=side?11:big?39:36;
  var dx=big?43-9*reach:39-14*reach,fly=ramp(end/.7),turn=side?1:-1;
  var x=a.ox+climb*(a.x-s*(dx+(side?18:0))-a.ox);
  var y=a.oy-9+climb*(a.y+turn*alt-a.oy+9)+3*sin(t*7);
  x=Math.max(c.x+39*z,Math.min(c.x+w-39*z,x));
  y=Math.max(c.y+23*z,Math.min(c.y+h-26*z,y));
  return {x:x+s*fly*63,y:y+turn*fly*43,z:z*(1-.42*fly),fade:1-ramp((end-.35)/.36),
    tilt:(big?.075:.17)*sin(t*6-2)-.28*(1-climb)-.46*fly};
}
function launch(g,a,t,b,small,q){
  var s=a.s,big=a.big,n=a.beats.length;
  if(!a.end&&q>.02){
    var u=q*q,k=sin(q*pi),x=b.x,y=b.y+(big?21:14)*b.z;
    var dx=a.x-x,dy=a.y-y,arc=big?(n%2?-13:12)*k*s:0;
    var px=x+u*dx+arc,py=y+u*dy-5*k;
    if(!small){
      stroke(g,x,y,px,py,-arc,5*k,sky,white);
      stroke(g,x+4*s,y,px+4*s,py,-arc,2*k,blue,ice);
    }
    var z=out(q*3)*(n===a.times.length-1?1.28:.83);
    if(big)flake(g,px,py,s*q*1.75,z);else ball(g,px,py,q,z);
  }
  place(g,b.x,b.y,0,b.z);g.scale(s,1);g.rotate(b.tilt);g.globalAlpha*=b.fade;
  if(!small){
    for(var i=0;i<3;i++){
      var yy=(i-1)*7;
      stroke(g,-77-8*sin(7*t+i),yy+8*sin(10*t+i),-22,yy,5*sin(t*11),i===1?6:3,
        i===1?sky:big?gold:red,i===1?white:big?sun:coral);
    }
  }
  if(big)airship(g,t,n,sin(q*pi),small);else plane(g,t,sin(q*pi),small);
  g.restore();
}
function splash(g,h,v,t,block,final){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var f=out(t),scale=(final?1.21:.87)*(1-t*t);
  place(g,h.x,h.y,0,scale);
  if(block){
    stroke(g,-9,4,8,4,-22,6,blue,white);glint(g,4,-6,4);
  }else{
    for(var j=-1;j<=1;j+=2){
      place(g,j*(3+8*f),-1-f*6,j*.67,1);
      poly(g,blue,[-2,4,-4,-4,1,-10,3,-4,2,2]);
      poly(g,ice,[-2,3,-3,-4,1,-9,2,-4,1,2]);
      poly(g,white,[-2,2,-3,-4,1,-9]);g.restore();
    }
    glint(g,0,0,7*(1-t));
  }
  g.restore();
}
X.kind('snowfoil',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.beats.length,b=a.beats[n-1],small=M.compactCast(v),calm=v.calmN;
  var t=calm?.45:v.gclk-a.at,from=n?a.times[n-1]:0;
  var q=calm||a.end?0:sat((t-from)/(a.times[n]-from));
  var d=b?v.gclk-b.at:0,final=!!a.end;
  if(!final||!calm&&d<.72)launch(g,a,t,flight(v,a,t),small,q);
  if(final)crown(g,a,v,d,true);
  if(!b||d>(final?.45:.2))return;
  var u=calm?.36:sat(d/(final?.45:.2)),i;
  for(i=0;i<b.hits.length;i++)splash(g,b.hits[i],v,u,false,final);
  for(i=0;i<b.blocks.length;i++)splash(g,b.blocks[i],v,u,true,final);
}});
// 한 발마다 눈 결정의 가지가 뻗는다. 여섯 발째 완성된 눈꽃이 밀린 적의 발밑으로 갈라진다.
function branch(g,z,big){
  place(g,0,0,0,z);
  poly(g,blue,[-4,0,-3,-12,-13,-20,-13,-26,-4,-21,0,-39,4,-21,13,-26,13,-20,3,-12,4,0]);
  poly(g,sky,[-3,0,-2,-14,-11,-21,-11,-24,-2,-19,0,-36,2,-19,11,-24,11,-21,2,-14,3,0]);
  poly(g,ice,[-1,0,-1,-16,-11,-24,-1,-18,0,-36,1,-18,11,-24,1,-16,1,0]);
  poly(g,white,[-.7,0,0,-32,.7,0]);
  if(big)poly(g,gold,[0,-23,3,-28,0,-33,-3,-28]);
  g.restore();
}
// 솟은 얼음의 뒷줄을 유닛 아래에 깐다. 앞쪽은 높이와 빛을 낮춰 밀려난 사람과 숫자를 비워 둔다.
function crown(g,a,v,d,front){
  if(!a.end||!a.end.hits.length||d>.93)return;
  var still=v.calmN,small=M.compactCast(v),n=small?5:a.big?9:7;
  var grow=still?.64:out((d+.02)/.2),fall=still?0:ramp((d-.41)/.52);
  var z=(small?.67:1)*(a.big?1.06:.93);
  place(g,a.x,a.y+5,0,z);g.globalAlpha*=(front?.67:.86)*(1-fall);
  for(var i=0;i<n;i++){
    var r=i/(n-1)*pi,k=-cos(r),h=sin(r),size=front?14+8*h:27+17*h;
    var x=k*(32+12*grow),y=h*(front?23:-11),w=(front?7:10)*(1-.54*fall);
    var len=(size+(i%2?-6:4))*grow*(1-.76*fall),tip=k*(front?8:21)*grow;
    place(g,x,y,0,1);
    poly(g,blue,[-w,4,tip*.32-w*.61,-len*.45,tip,-len,w*.86+tip*.59,-len*.39,w,3,1,7]);
    poly(g,sky,[-w+1,3,tip*.32-w*.52,-len*.45,tip,-len,w*.72+tip*.59,-len*.39,w-1,2,1,5]);
    poly(g,ice,[-w+1,3,tip*.32-w*.52,-len*.45,tip,-len,tip*.36,1,1,5]);
    poly(g,white,[tip,-len,tip*.32-w*.52,-len*.45,-w+1,3,tip*.39-w*.22,-len*.34]);
    poly(g,white,[tip,-len,tip*.56+w*.72,-len*.39,w*.32,-len*.22]);
    if(!small&&!front){
      var dx=tip*(1.13+.31*grow),dy=-len-4-9*sin(pi*sat(d/.73));
      glint(g,dx,dy,3.2+2*(i%2));box(g,ice,dx-7,dy+2,2.5,2.5);
    }
    g.restore();
  }
  g.restore();
}
X.kind('snowfield',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1];if(!b)return;
  var d=v.gclk-b.at;if(a.end&&d>1)return;
  var i,t=v.calmN?1:out((d+.018)/.19),fade=a.end?1-ramp((d-.43)/.57):1;
  place(g,a.x,a.y+4,0,1);g.globalAlpha*=.88*fade;g.scale(1,.72);
  for(i=0;i<n;i++){
    place(g,0,0,(a.big?i*5:i)*pi/3,1);
    var z=i===n-1?t:1;
    branch(g,z,a.big);
    if(!a.big){g.rotate(pi);branch(g,z,false);}
    g.restore();
  }
  if(!M.compactCast(v)&&d<.32&&b.hits.length){
    var k=out(d/.32);
    for(i=0;i<12;i++){
      g.rotate(pi/6);
      var x=(10+30*k)*(i%2?.86:1.1);
      box(g,i%2?white:ice,x,-1,9*(1-k),2.6);
    }
  }
  g.restore();
  if(!a.end)return;
  crown(g,a,v,d,false);
  var run=v.calmN?1:out(d/.36);
  for(i=0;i<a.tracks.length;i++){
    var h=a.tracks[i],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);g.globalAlpha*=fade;
    var width=run*Math.hypot(h.dx,h.dy);
    for(var j=-1;j<=1;j+=2){
      box(g,blue,0,j*2,width,2.3);box(g,ice,0,j*2,width,1.2);
    }
    if(run<1)glint(g,width,0,6);g.restore();
  }
}});
// 등판은 걸음에 맞춰 기울고 손목 날개는 창처럼 뻗는다. 막아 낸 양만큼 날개 끝부터 짧아진다.
function wing(g,a,w,v,front,name,pose,step){
  var r=w.vow,still=v.calmN,h=M.wrist(r,name,still?'':pose),k=sat(r.shd.p/r.full);
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0,l=!still&&w.lunge;
  var thrust=l?sin(pi*sat(l.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.03)/.27);
  var aim=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,z=h.z*(.27+.21*k);
  place(g,-4,-5,.18+.28*walk+.48*hit-.48*thrust,z);
  if(a.big){
    place(g,0,0,-.62-.27*block,.8);plate(g,true);g.restore();
  }
  plate(g,a.big);
  box(g,ink,-4,-4,7,8);box(g,a.big?gold:red,-3,-3,5,5);box(g,white,-2,-3,3,2);
  g.restore();
  place(g,h.x,h.y,aim*thrust,1);
  g.translate(4+8*thrust-2*hit,walk);
  if(thrust&&!M.compactCast(v))stroke(g,-6,3,16,0,-3,6*thrust,lake,white);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(-1,s);
    place(g,0,0,.57-.81*thrust+.43*block+.16*walk,.73*z*(1+.32*block));
    plate(g,a.big);g.restore();g.restore();
  }
  poly(g,ink,[-4,0,0,-4,4,0,0,4]);
  poly(g,a.big?gold:red,[-3,0,0,-3,3,0,0,3]);glint(g,0,0,1.6+3*block);
  if(block)stroke(g,0,-11,0,11,-14,6*block,sky,white);
  g.restore();
}
M.solo.pororo={floor:0,delay:.06,span:.88,
  scene:function(g,p){
    var a=p.snowfoil;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    if(p.t>=a.times[0])return;
    var t=ramp(p.t/a.times[0]);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+i*(32-14*t);
      stroke(g,x,a.y-10,x,a.y+11,-12*i,4,a.big?gold:sky,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.snowfoil;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0,n=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      var q=sat(t*1.37-(n%4)*.07),u=ramp(q/.68),f=sin(pi*u);
      var x=w.x*16+8,y=w.y*16+3,dx=x-a.x,dy=y-a.y,k=n%2?1:-1;
      if(u<1){
        var px=a.x+u*dx+k*f*11,py=a.y+u*dy-27*f;
        stroke(g,a.x,a.y,px,py,14*k,4,sky,ice);
        flake(g,px,py,pi*u,.41+.39*f);
      }else if(q<1){
        var grow=sin(pi*(q-.68)/.32);
        for(var s=-1;s<=1;s+=2){
          place(g,x+s*5,y,0,.56*grow);g.scale(-s,1);plate(g,true);g.restore();
        }
        glint(g,x,y,6*grow);
      }
      if(++n>=7)break;
    }
  }
};
})(DS);
