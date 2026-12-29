// 불을 벼리는 두 동작. 창은 실제로 밀린 곳까지 따라가고, 눈은 예고한 칸에서만 닫힌다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1a1223',slate='#483444',steel='#806071',wine='#922636',red='#e23a19',fire='#ff7718',gold='#ffcb46',hot='#fff5b9';
function read(c,ev,i){
  var a=c.kiln,b=M.readVolley(c,ev,i,a.eye&&a.big&&fetters,a.eye&&seal,'magic');
  if(!b)return;
  if(a.end&&a.eye)M.wearLinked(c,a.marks.map(function(m){return m.id;}),'seam',gauntlet);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(a.end){
    var h=b.hits[0];
    c.boom(a.eye?'sau_roar':'boom').shake(a.big?.45:.32).stop(a.big?.083:.06);
    if(!c.calm)c.light((a.eye?a.x:h.x)/16-.5,(a.eye?a.y:h.y)/16-.7,a.big?55:40,fire,.8,.43).flash(gold,a.big?.1:.06);
  }else if(a.eye)c.sfx('dark');
  else if(a.taps.length%3===1)c.sfx('fire');
}
function cast(c){
  var big=!!c.S.wa,eye=c.S.wi==='sauron';
  D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(eye?red:fire).sfx(eye?'dark':'fire');
  var a=M.bindVolley(c,'kiln',big,read);
  a.eye=eye;
  if(eye){
    var at=M.diamondCenter(c,c.tiles);
    a.x=at.x;a.y=at.y;
    a.times=a.times.map(function(t){return t+c.e.fall;});
  }else a.target=M.castTarget(c);
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,eye?'rise':'back',a.times[0],big?4:2.8);
  for(var j=0;j<2;j++)c.fx(eye?'kilneye':'kilnlance',{L:j,a:a,dur:c.e.dur+.79});
}
function register(id,one,two){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?two:one});
  });
}
register('jongin','달군 창끝을 찔러 불기둥 세우기','양쪽 날을 맞물려 불길을 비틀어 올리기');
register('sauron','돌틈에서 뜬 눈이 노려본 자리 낙인찍기','타격마다 고리를 좁혀 발목을 조이기');
// 식은 겉껍질이 깨지며 안쪽부터 밝아지는 파편.
function slag(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-3,2,-2,-4,1,-7,3,-1,2,2]);
  poly(g,wine,[-2,1,-1,-4,1,-6,1,1]);
  poly(g,fire,[-2,0,1,-4,2,1]);g.restore();
}
function spray(g,x,y,t,n,d){
  var k=out(t);
  for(var i=0;i<n;i++){
    var r=pi*(.1+.81*i/(n-1)),z=d*(.71+.16*(i%3));
    slag(g,x+cos(r)*z*k,y-sin(r)*z*k+z*.82*t*t,t*5+i,.96*(1-t));
  }
}
// 한 손으로 모은 불꽃에서 뒤로 젖혀진 두 갈래 날이 열린다. 끝점이 닿는 곳은 창촉의 꼭짓점이다.
function lance(g,x,y,r,z,open){
  place(g,x,y,r,z);
  poly(g,ink,[-49,-1,-32,-3,-26,-6,-15,-5,0,0,-20,6,-32,3,-49,1]);
  poly(g,red,[-53,0,-30,-2,-26,-4,-19,-4,-1,0,-20,5,-32,1]);
  poly(g,hot,[-43,0,-20,-2,0,0,-22,2]);
  poly(g,gold,[-30,-1,-18,-4,0,0,-22,-1,-30,1]);
  for(var s=-1;s<=1;s+=2){
    place(g,-14,s*2,s*(.16+open*.74),1);
    g.scale(1,s);
    poly(g,wine,[0,0,-8,4,-19,3,-28,6,-19,0,-10,-1]);
    poly(g,fire,[0,0,-9,3,-22,3,-18,1,-10,-1]);
    poly(g,gold,[-2,0,-10,2,-17,1]);g.restore();
  }
  g.restore();
}
// 불길이 닿은 발밑부터 밀려난 칸까지 차례로 솟는다.
function plume(g,x,y,d,t,big,small,top){
  var dx=d?d.dx:0,dy=d?d.dy:0,n=small?5:9;
  // 낮은 도감 창에서는 꼭대기를 자르지 않고 좌우로 더 벌린다.
  var height=Math.min(big?92:80,Math.max(38,.91*(y+Math.min(0,dy)-top-5)));
  var spread=14+(big?5:1)+.18*((big?92:80)-height);
  for(var j=0;j<n;j++){
    var u=j/(n-1),i=2*u-1,m=u*.14;
    if(t<m)continue;
    var f=(t-m)/(1-m),k=out(f*3.5),fall=ramp((f-.39)/.61);
    var q=height*k*(1-.94*fall)*(1-.38*Math.abs(i)+.078*sin(20*f+j*4));
    var a=small?15:9,tip=j%2?-3:3,b=x+dx*u*.84+i*(dx<0?-spread:spread);
    place(g,b,y+dy*u*.84-15*fall,.14*i+(big?.15*sin(8*f+j*.37):.06*sin(17*f+j)),1);
    g.globalAlpha*=1-fall;
    poly(g,wine,[-a*.6,2,-a,-q*.36,-a*.53,-q*.68,tip,-q,a*.54,-q*.71,a,-q*.34,a*.53,1,0,6]);
    poly(g,red,[-a*.44,2,-a*.88,-q*.35,tip,-q*.96,a*.81,-q*.35,3,1,0,4]);
    poly(g,fire,[-a*.27,0,-a*.82,-q*.36,tip,-q*.88,a*.7,-q*.32,1,1]);
    poly(g,gold,[-3,0,-a*.64,-q*.4,tip,-q*.79,a*.52,-q*.35,1,2]);
    poly(g,hot,[-2,0,-a*.34,-q*.41,tip,-q*.66,a*.32,-q*.34,1,2]);g.restore();
  }
}
X.kind('kilnlance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var big=a.big,still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var t=still?.06:v.gclk-a.at,age=b?(still?.1:v.gclk-b.at):0,last=!!a.end;
  var h=b&&(b.hits[0]||b.blocks[0]),z=v.vu[h?h.id:a.target];
  if(!h&&(!z||z.gone||z.u.veil))return;
  var x=h?h.x:z.x*16+8,y=h?h.y:z.y*16+6;
  if(last&&h&&b.hits.length){
    var d=b.push[0],k=out(age/.22);
    if(d){x+=d.dx*k;y+=d.dy*k;}
    if(!p.L)plume(g,h.x,h.y+11,d,sat(age/.73),big,small,v.cam.y);
    else if(!still){
      spray(g,x,y+7,sat(age/.65),small?4:8,big?39:29);
      if(age<.29)lance(g,x,y,Math.atan2(y-a.y+11,x-a.x),1.15*(1-ramp(age/.29)),1);
    }
    return;
  }
  if(!p.L||last&&age>.16)return;
  var ox=w.x*16+8,oy=w.y*16-5,s=a.s,dx=x-ox,dy=y-oy,r=Math.atan2(dy,dx);
  var phase=still?.58:ramp(t/a.times[0]),reach=b?1-.28*sin(pi*sat(age/.1)):phase;
  var rise=still?7:16*sin(phase*pi),q=big?(n%2?-1:1):1;
  var px=ox+dx*reach,py=oy+dy*reach-rise;
  if(!small&&phase>.12)stroke(g,ox,oy,px,py,-s*rise,5,red,gold);
  if(!b||h){
    if(big){
      var poised=n===7?ramp(age/.36):0,fork=(1-phase)*10+(b?7:0)+19*poised;
      for(var j=-1;j<=1;j+=2)lance(g,px-16*s*poised,py+j*fork*(1-reach+poised*.25),r+j*(.32+.14*q-.21*poised),j===q?.89:.6,.45);
    }else lance(g,px,py,r-s*.9*(1-phase),.46+.43*phase,.3*(1-phase));
    if(h&&b.hits.length&&age<.13)stroke(g,x-8*s,y+6*q,x+11*s,y-9*q,3,5*(1-age/.13),fire,hot);
  }
}});
M.solo.jongin={floor:1,delay:.035,span:.7,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.taps.length)return;
    stroke(g,p.x-11,p.y+3,p.x+11,p.y+3,6,3,wine,gold);
  },
  draw:function(g,p,t,v){
    var a=p.kiln;if(!a||!a.end||!M.visibleCaster(v,a)||!a.end.hits.length||M.compactCast(v))return;
    var h=a.end.hits[0],k=out(t*2.4),d=a.end.push[0],x=h.x+(d?d.dx*k:0),y=h.y+(d?d.dy*k:0);
    for(var s=-1;s<=1;s+=2){
      var r=s*(22+14*k)*cos(8*t);
      stroke(g,x-r,y+6,x+r,y-62*k,r*1.8,7*(1-t),red,hot);
    }
  }
};
// 무너진 돌 틈에 남은 낙인이 한 명이라도 있을 때만 손등의 집게가 열린다.
function seal(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var t=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-t,-6+t,-.4-.6*t,.84);
  poly(g,ink,[-4,-5,0,-3,2,-5,3,0,0,4,-3,0]);
  poly(g,fire,[-3,-3,0,-1,2,-4,1,1,0,3,-1,0]);
  g.fillStyle=hot;g.fillRect(-1,0,2,1);g.restore();
}
function fetters(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var j=v.calmN?0:step===1?1:step===2?-1:0;
  place(g,2+j,-1-j,.34*j,1);
  poly(g,ink,[-6,1,-3,-2,3,-2,4,1,1,2,-3,1]);
  poly(g,wine,[-5,1,-2,-1,3,-1,0,1]);
  g.fillStyle=gold;g.fillRect(0,-1,2,1);g.restore();
}
function gauntlet(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,d=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    if(k)stroke(g,-7,-3,h.x+10*k,h.y,8*k,4*k,wine,gold);
    return;
  }
  place(g,h.x+3*k-d,h.y+walk+d,h.angle-.24+.26*walk+.63*k-.85*d,h.z);
  poly(g,ink,[-5,-3,0,-4,4,-2,6,0,3,3,-4,2]);
  poly(g,slate,[-4,-2,2,-3,5,0,0,1,-3,0]);
  poly(g,steel,[-4,-2,2,-3,4,-1,0,-2,-3,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,1,s,s*(.32+.2*walk-.46*k),1);g.scale(1,s);
    poly(g,ink,[0,0,2,4,7,3,10+4*k,-1,5,1]);
    poly(g,a.big?fire:wine,[0,0,3,3,6,2,9+4*k,0,4,1]);
    poly(g,gold,[1,0,3,2,7,1]);
    if(k>.1)stroke(g,3,2,14*k,0,4,2*k,fire,hot);
    g.restore();
  }
  g.restore();
}
function iris(g,x,y,z,open,look,small){
  place(g,x,y,0,z);
  g.scale(1,open);
  poly(g,ink,[-31,1,-22,-7,-9,-12,3,-13,17,-9,31,0,18,9,4,13,-9,12,-24,6]);
  poly(g,wine,[-29,0,-20,-7,-5,-11,6,-11,18,-8,29,0,14,9,0,11,-10,10]);
  poly(g,fire,[-27,0,-16,-6,-6,-9,6,-9,14,-7,28,0,16,6,6,9,-6,9,-15,6]);
  poly(g,gold,[-24,0,-13,-5,-6,-7,6,-7,14,-4,24,0,12,5,0,7,-12,5]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,red,[10,-8,14,-15,16,-9,21,-12,20,-7,31,-6,26,1,17,-5]);
    poly(g,fire,[8,-7,13,-12,15,-7,26,-6,21,-3]);
    if(!small)poly(g,hot,[12,-3,16,-5,24,0,20,-1]);
    g.restore();
  }
  g.translate(look,0);
  poly(g,hot,[-9,0,-6,-6,0,-9,6,-6,9,0,6,6,0,9,-6,6]);
  poly(g,fire,[-6,0,-3,-6,1,-8,5,-4,6,1,1,8,-4,5]);
  poly(g,ink,[-3,0,0,-10,3,0,0,10]);
  g.fillStyle=hot;g.fillRect(-3,-4,3,2);g.restore();
}
// 반쪽씩 걸린 테가 타격 때마다 내려앉는다. 마지막에는 바깥으로 젖혀져 땅을 연다.
function rim(g,x,y,r,t,front){
  place(g,x,y,0,1);g.scale(r,r*.47);
  for(var i=0;i<8;i++){
    var angle=(i+t)*pi/4;
    if((sin(angle)>0)!==front)continue;
    g.save();g.rotate(angle);
    poly(g,ink,[.75,-.31,1,-.39,1.07,-.21,1.07,.24,1,.4,.75,.31]);
    poly(g,wine,[.8,-.29,.98,-.35,1.03,-.19,1,.31,.81,.3]);
    poly(g,fire,[.77,-.23,.86,-.32,.93,.26,.81,.31]);
    poly(g,hot,[.78,-.21,.83,-.26,.86,.26,.81,.29]);g.restore();
  }
  g.restore();
}
X.kind('kilneye',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,n=a.taps.length,b=a.taps[n-1],big=a.big;
  var t=still?.45:v.gclk-a.at,age=b?(still?.09:v.gclk-b.at):0,open=out(t/.36);
  var fall=a.end?ramp(age/.34):0,hit=b?1-ramp(age/.21):0,x=a.x,y=a.y+5;
  var cy=y-(big?48:40)+fall*28+hit*4,r=big?36:28;
  var close=big?n/5:0,look=still?0:(1-open)*-6+4*sin(6*t)*(1-ramp(t/a.times[0]));
  if(!p.L){
    g.save();g.globalAlpha*=.55*(1-ramp((age-.28)/.48));
    oval(g,x,y,r*(.43+.57*open),r*.48,ink);g.restore();
    if(fall<1)for(var s=-1;s<=1;s+=2){
      place(g,x+s*(r-4),y,s*.12*fall,1-fall);g.scale(s,1);
      var h=(big?52:43)*open;
      poly(g,ink,[-7,2,-2,-h*.6,3,-h,8,-h*.52,12,-h*.66,9,-10,13,1]);
      poly(g,slate,[-4,0,3,-h*.95,5,-h*.32,9,-h*.54,7,-2]);
      poly(g,red,[-5,-3,-1,-h*.61,2,-h*.81,0,-h*.29,2,-h*.24]);
      poly(g,steel,[4,-h*.24,10,-h*.56,6,-6]);g.restore();
    }
    if(b)for(var i=0;i<b.hits.length&&hit>0;i++){
      var q=b.hits[i];stroke(g,x+look,cy,q.x,q.y,0,(a.end?6:3)*hit,red,hot);
    }
  }
  if(big&&(!a.end||age<.32)){
    g.save();g.globalAlpha*=1-fall;
    rim(g,x,y-(1-close)*open*21,r*(1-.52*close+.49*fall),still?0:t*1.12,!!p.L);g.restore();
  }
  if(p.L&&fall<1){
    var wide=big?1.23:1;
    iris(g,x,cy,wide*(.22+.78*open)*(1-.64*fall),(.1+.9*open)*(1-.44*hit)*(1-fall),look,small);
  }
  if(!p.L&&a.end&&age<.75){
    var k=out(age/.44),m=small?5:10;
    for(var j=0;j<m;j++){
      var arc=2*pi*j/m+.21,dx=cos(arc)*k,dy=sin(arc)*k*.56;
      stroke(g,x+dx*7,y+dy*7,x+dx*(r+13),y+dy*(r+13),j%2?3:-3,6*(1-age/.75),wine,gold);
    }
    if(b.hits.length&&!still)spray(g,x,y,sat(age/.73),small?4:9,r+12);
  }
}});
M.solo.sauron={floor:1,delay:.025,span:.69,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.end)return;
    stroke(g,a.x-11,a.y+6,a.x+11,a.y+6,5,2,red,gold);
  },
  draw:function(g,p,t,v){
    var a=p.kiln;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var k=out(t*1.45);
    for(var i=0;i<8;i++){
      var u=pi*(i+.5)/4,dx=cos(u),dy=sin(u)*.53;
      place(g,a.x+dx*(14+29*k),a.y+5+dy*(14+29*k),u+pi*.5,1-t*t);
      poly(g,ink,[-7,-3,0,-10,8,-2,6,4,-6,4]);
      poly(g,wine,[-6,0,0,-9,6,-1,2,3]);
      poly(g,fire,[-6,-1,0,-8,1,-6,-4,1]);g.restore();
    }
  }
};
})(DS);
