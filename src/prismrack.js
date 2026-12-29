// 프리렌. 가는 수정 살을 차례로 젖혀 빛을 쏘고 마지막에는 한 축에 포갠다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201936',plum='#492769',violet='#8752d1',lilac='#d19bff',blue='#89d9ff',ivory='#fffbe8',gold='#ffbd56';
function read(c,ev,i){
  // 다른 병과가 물려받아도 빛살은 마법이다.
  var a=c.rack,b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  b.n=a.taps.length-1;
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  if(a.end){
    c.boom(a.big?'starFall':'zap').shake(a.big?.47:.33).stop(a.big?.085:.06);
    if(!c.calm)c.light(b.hits[0].x/16,b.hits[0].y/16,52,lilac,.56,.43);
  }else if(b.main){
    c.sfx(b.group%2?'zap':'runeTick');
    M.windup(c,'back',a.big?.135:.075,a.big?3.6:2);
  }
}
D.prismRackCast=function(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.43).castPose(lilac).sfx('chant');
  M.windup(c,'rise',c.S.beats[0],big?4:3);
  var a=M.bindVolley(c,'rack',big,read);
  a.angle=Math.atan2(c.dy,c.dx);a.count=c.S.beats.length-1;
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('prismrack',{a:a,L:0,dur:c.e.dur+.74});
  c.fx('prismrack',{a:a,L:1,dur:c.e.dur+.74});
};
function facet(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,ink,[-8,0,-2,-3,5,-2,10,0,4,2,-3,3]);
  poly(g,violet,[-6,0,-1,-2,9,0,-2,2]);
  poly(g,c,[-6,0,-1,-2,9,0,0,1]);
  poly(g,ivory,[-5,0,-1,-2,4,-1]);
  g.restore();
}
// 네 살은 위에서 아래로, 여섯 살은 양옆에서 번갈아 접힌다.
function rib(g,a,i,active,open,fold,age){
  var side=a.big?(i%2?-1:1):-a.s;
  var k=a.big?(i>>1):i,d=side*open*(1-fold);
  var x=-23+4*k+fold*31,y=d*((a.big?19:10)+k*10);
  var q=active?1-ramp(age/.13):0;
  x-=q*4;
  stroke(g,4,0,x,y,4*d,2.2,plum,blue);
  // 각 살의 홈은 발사할 때 벌어지고 그 사이로 흰 심이 지나간다.
  place(g,x,y,d*(.35-.13*k),1);
  var width=5+q*5;
  stroke(g,-8,0,8,0,-width,2.6,violet,ivory);
  stroke(g,-8,0,8,0,width,2.6,plum,lilac);
  facet(g,0,0,0,1.02+.27*q,active?ivory:side<0?blue:lilac);
  g.restore();
  return [x+5,y];
}
function cross(g,x,y,r,k,c){
  place(g,x,y,r,k);
  poly(g,c,[0,-15,2,-2,11,0,2,1,0,15,-2,1,-11,0,-2,-2]);
  poly(g,ivory,[0,-10,1,-1,7,0,1,1,0,10,-1,1,-7,0,-1,-1]);
  g.restore();
}
function shaft(g,x,y,angle,len,k,c){
  place(g,x,y,angle,1);
  g.globalAlpha*=.38;
  poly(g,lilac,[0,-7*k,len,-5*k,len+12,0,len,6*k,0,7*k]);
  g.globalAlpha/=.38;
  poly(g,violet,[0,-4*k,len,-3*k,len+8,0,len,3*k,0,4*k]);
  poly(g,c,[0,-3*k,len,-2*k,len+5,0,len,2*k,0,3*k]);
  poly(g,ivory,[0,-1.8*k,len,-.92*k,len,.92*k,0,1.8*k]);
  g.restore();
}
X.kind('prismrack',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),b=a.taps[a.taps.length-1];
  var h=b&&(b.hits[0]||b.blocks[0]),age=b?(still?.045:v.gclk-b.at):0;
  var t=still?.25:v.gclk-a.at,open=out(t/a.times[0]),tail=a.end?ramp((age-.09)/.46):0;
  if(tail>=1)return;
  var x=w.x*16+8,y=w.y*16+4,dx=h?h.x-x:0,dy=h?h.y-y:0;
  var r=h?Math.atan2(dy,dx):a.angle,len=Math.sqrt(dx*dx+dy*dy);
  var last=b&&b.group===a.count,fold=last?1:b&&b.group===a.count-1?.48*ramp(age/.16):0;
  var power=last?(a.big?1.65:1.32):.55;
  g.save();g.globalAlpha*=1-tail;
  if(p.L){
    place(g,x,y,r,1);
    var at;
    for(var j=0;j<a.count;j++){
      var active=b&&b.group===j;
      if(small&&j>1&&!active||last&&j>0)continue;
      var z=rib(g,a,j,active,open,fold,age);
      if(active)at=z;
    }
    if(at&&h){
      var run=Math.sqrt((len-at[0])*(len-at[0])+at[1]*at[1]);
      shaft(g,at[0],at[1],Math.atan2(-at[1],len-at[0]),run,.56,b.group%2?blue:lilac);
    }
    g.restore();
  }else{
    place(g,x,y,r,1);
    if(last&&h&&b.hits.length){
      shaft(g,7,0,0,len+43,power,lilac);
      if(!small)for(var s=-1;s<=1;s+=2)
        stroke(g,0,0,len+18,0,s*(16+22*tail),3*(1-tail),violet,blue);
    }
    g.restore();
    if(a.big&&a.end&&b.hits.length)shaft(g,h.x,h.y+9,-pi/2,154,1.58*(1-tail),gold);
    if(b&&!small)for(var j2=0;j2<b.push.length;j2++){
      var z2=b.push[j2];
      stroke(g,z2.x,z2.y,z2.x+z2.dx,z2.y+z2.dy,5,4,plum,blue);
    }
  }
  if(p.L){
    if(last&&h&&b.hits.length)stroke(g,x+10*cos(r),y+10*sin(r),h.x+24*cos(r),h.y+24*sin(r),0,power*3.6,lilac,ivory);
    if(last){
      place(g,x+13*cos(r),y+13*sin(r),r,1);
      g.scale(.44,1);
      var radius=13+tail*12;
      g.lineWidth=2.5;g.strokeStyle=lilac;
      g.beginPath();g.arc(0,0,radius,0,2*pi);g.stroke();
      for(var i=0;i<6;i++){
        g.rotate(pi/3);facet(g,radius,0,pi/2,.52,ivory);
      }
      g.restore();
    }
    if(h&&b.hits.length){
      cross(g,h.x,h.y,r+.28+(still?0:.13*b.n),power*(1+tail),last?lilac:blue);
      if(a.big&&a.end)cross(g,h.x,h.y,0,1.24,gold);
    }
  }
  g.restore();
}});
M.solo.frieren={floor:1,delay:.06,span:.81,
  scene:function(g,p){
    var a=p.rack;if(!a||a.taps.length||a.cut||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    facet(g,p.x-6*a.s,p.y-5,-a.s*.85,.76,blue);
  },
  draw:function(g,p,t,v){
    var a=p.rack,w=a&&M.visibleCaster(v,a),h=a&&a.end&&a.end.hits[0];if(!w||!h)return;
    var n=M.compactCast(v)?4:a.count*2,k=out(t);
    for(var i=0;i<n;i++){
      var r=2*pi*i/n+.36,d=(12+i%3*8)*k;
      var x=h.x+cos(r)*d,y=h.y+sin(r)*d*.62+16*t*t-10*sin(t*pi);
      stroke(g,h.x,h.y,x,y,3,2*(1-t),violet,ivory);
      facet(g,x,y,r+t*pi,(.55-.4*t),a.big&&i%2?gold:blue);
    }
  }
};
})(DS);
