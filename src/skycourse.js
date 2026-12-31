// 비행을 먼저 주는 별가루와 발걸음부터 가볍게 하는 별 나침반.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos,stamp=P.stamps(true);
var night='#101932',sea='#0e535f',jade='#28daba',ice='#b9fffb',sun='#fff68c',gold='#ffb32b',rust='#aa4e23',white='#fffdec';
function ally(v,a,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===a.side?w:null;
}
function read(c,events,i){
  var a=c.course,v=c.V,beat=events[i],at=v.gclk;
  if(beat.last)a.end=at;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===a.id){
      a.lift=at;
      for(var j=0;j<e.ids.length;j++){
        var w=ally(v,a,e.ids[j]);
        if(!w||!(w.u._wAir>v.sim.t))continue;
        var b={id:e.ids[j],until:w.u._wAir};
        a.stars.push(b);
        w.borrowed={a:b,epoch:v.wearEpoch,keep:flying,draw:wings};
      }
      if(a.stars.length)c.sfx('swoosh');
    }
    if(e.t!=='buff'||e.s!=='quick'||e.p<=0||!beat.ids||beat.ids.indexOf(e.id)<0)continue;
    var gift=M.bestow(c,events,i,'quick',glide);if(!gift)continue;
    if(a.fast==null)c.sfx('runeTick');
    a.fast=at;a.speed.push({id:e.id,b:gift.buff});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('peterpan',big),{guest:'peterpan',tier:big?5:4,own:1,
    motion:big?'별똥별이 그린 고리에서 돛단배가 떠오른다':'별똥별 따라 요정 가루 뿌리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.12:.87).castPose(big?ice:sun);
      var x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var a=M.bindCast(c,'course',read,{big:big,side:c.u.side,s:s,stars:[],speed:[],x:x,y:y});
      c.fx('skyCourse',{a:a,dur:c.e.dur+(big?2.13:1.34)});
    },cancel:M.cancelCast
  });
});
function glint(g,hue){
  poly(g,night,[0,-11,3,-3,10,0,3,3,0,11,-3,3,-10,0,-3,-3]);
  poly(g,hue,[0,-9,2,-2,8,0,2,2,0,9,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,6,0,1,1,0,6,-1,1,-6,0,-1,-1]);
}
function star(g,x,y,z,hue){
  place(g,x,y,0,z);stamp(g,hue,-11,-12,22,24,glint,hue);g.restore();
}
function dial(g){
  oval(g,0,0,13,13,night);
  oval(g,0,0,11.7,11.7,gold);
  oval(g,0,0,10.5,10.5,sea);
  oval(g,0,0,8.6,8.6,night);
  for(var j=0;j<12;j++){
    g.rotate(pi/6);g.fillStyle=j%3?jade:sun;g.fillRect(-.58,-10,1.16,j%3?1.8:3.7);
  }
}
function needle(g){
  poly(g,night,[-12,0,0,-4,15,0,0,4]);
  poly(g,jade,[-11,0,0,-3,0,3]);
  poly(g,ice,[-11,0,0,-3,0,0]);
  poly(g,gold,[0,-3,14,0,0,3]);
  poly(g,sun,[0,-3,14,0,0,0]);
  oval(g,0,0,2.6,2.6,rust);oval(g,0,0,1.6,1.6,white);
}
// 고리가 열리면 돛이 차례로 펴지고 배는 별꼬리를 타고 오른다.
function pixels(g,rows){
  var col=[night,rust,gold,sun,white,jade,sea];
  rows.forEach(function(row,y){
    for(var x=0;x<row.length;x++)if(row[x]!=='.'){
      g.fillStyle=col[row[x]];g.fillRect(x,y,1,1);
    }
  });
}
function hull(g){
  pixels(g,[
    '.................................00000',
    '00000000......................0000220',
    '022222220.................0000222210',
    '.014141100000000000000000022221110',
    '.02222222222222222222222221111110',
    '.0111114111411141114111411141120',
    '..00011111111111111111111111220',
    '.....0022222222222222222222200',
    '.......000000000000000000000'
  ]);
}
function sail(g){
  pixels(g,['000000000000','023444444320','.023444444320','.023444444320',
    '0233333333320','0000000000000','0234444444320','.0234444444320',
    '.0234444444320','02344444444320','0233333333320','0000000000000']);
}
function ship(g,d,calm,low){
  var t=calm?.45:ramp((d-.88)/1.14);
  if(!t)return;
  place(g,-25+53*t+36*t*t,8-(low?9:16)*t,-.12*t,(low?1.46:2)*(.34+.66*out(t/.23)));
  g.globalAlpha*=ramp(t/.14)*(1-ramp((t-.77)/.23));
  g.imageSmoothingEnabled=false;
  for(var j=-1;j<=1;j++){
    place(g,10*j-2,3,0,j?.75:1);
    g.fillStyle=night;g.fillRect(0,-18,1,18);
    g.fillStyle=sea;g.fillRect(-6,-18,6,3);
    g.fillStyle=jade;g.fillRect(-4,-18,4,2);
    g.translate(-6,-15);g.scale(1,.11+.89*out((t-.07*(j+1))/.24));
    stamp(g,'sail',0,0,14,12,sail);
    g.restore();
  }
  g.translate(-19,0);stamp(g,'hull',0,0,38,9,hull);
  star(g,17,3,.41,gold);star(g,35,1,.3,ice);
  g.restore();
}
// 발에 붙은 날개와 뒤로 흐르는 가루는 서로 다른 박자에 생기고 따로 풀린다.
function flying(b,w,v){return w.u._wAir===b.until&&b.until>v.sim.t;}
function feather(g){
  poly(g,night,[0,1,5,-2,12,-9,11,-3,9,-1,10,0,6,2]);
  poly(g,jade,[1,1,10,-6,8,-1,5,1]);
  poly(g,ice,[1,1,10,-6,7,-2]);
}
function wings(g,b,w,v,front,spn,pose){
  var r=v.calmN?0:pose==='hit'?.48:pose==='atk'?-.38:.13*sin(6*v.gclk);
  for(var d=-1;d<=1;d+=2){
    place(g,0,0,d*r,.79);g.scale(d,1);stamp(g,'wing',-1,-10,14,13,feather);g.restore();
  }
}
function glide(g,a,w,v,front,spn,pose){
  var n=!v.calmN&&(pose==='atk'||w.t<1)?13:6;
  stamp(g,'dust'+n,-17,-7,18,10,dust,n);
}
function dust(g,n){
  stroke(g,0,0,-n,-3,-5,3,rust,sun);
  star(g,-n,-3,.27,gold);
}
// 별 가운데의 다섯 면은 한쪽만 밝힌다. 회전하는 동안에도 방향을 알아볼 수 있다.
function comet(g){
  for(var j=0;j<3;j++){
    g.fillStyle=[night,gold,sun][j];g.beginPath();
    for(var i=0;i<10;i++){
      var r=(i%2?8.4:17)*[1,.83,.61][j],a=i*pi/5;
      g.lineTo(r*sin(a),-r*cos(a));
    }
    g.closePath();g.fill();
  }
  for(i=0;i<5;i++){
    poly(g,white,[0,0,0,-13,3,-5]);g.rotate(pi*.4);
  }
  poly(g,white,[0,-8,2,-2,7,0,2,2,0,8,-2,2,-7,0,-2,-2]);
}
// 시작과 끝은 화면 안에 둔다. 각성은 가운데에서 나침반을 한 바퀴 감고 더 높이 오른다.
function course(big,u){
  if(!big)return {x:-64+128*u,y:29-28*sin(pi*u)-31*u};
  var q=2*pi*u;
  return {x:-64+128*u+52*sin(q),y:2+18*cos(q)-28*ramp((u-.8)/.2)};
}
function sky(g,v,a,d){
  var big=a.big,calm=v.calmN,small=M.compactCast(v),t=v.gclk-a.at;
  var l=v.cam.x,top=v.cam.y,W=v.W/v.k||176,H=v.H/v.k||122;
  var z=Math.min(W/172,H/127,big?1.32:1.18),x=Math.max(l+85*z,Math.min(l+W-85*z,a.x));
  // 좁은 도감도 좌우 거리는 지킨다. 꼭대기에서 잘리지 않게 고리의 높이만 낮춘다.
  var low=H<164,r=low?.82:1,y=a.y-31-40*z;
  if(y<top+24*z&&a.y+41+58*z<top+H)y=a.y+43+21*z;
  y=Math.max(top+(low?27:36)*z,Math.min(top+H-43*z,y));
  function point(u){var p=course(big,u);if(low)p.y*=.71;return p;}
  place(g,x,y,0,z);g.scale(a.s,1);
  g.save();
  if(big){
    g.globalAlpha*=calm?.78:1-ramp((d-1.03)/.34);
    place(g,0,0,0,r*.76);
    g.globalAlpha*=calm?0:1-ramp((d-.53)/.31);
    stamp(g,'dial',-14,-14,28,28,dial);
    place(g,0,0,calm?-.45:-3.4+3*out(t/.36)+pi*2*ramp(d/1.03),1);
    stamp(g,'needle',-13,-5,29,10,needle);g.restore();g.restore();
  }
  var elapsed=calm?.94:d/(big?1.2:.94),u=Math.min(1,elapsed),b=point(u);
  var head=calm?1:.35+.65*out(t/(big?.34:.18)),start=Math.max(0,u-(big?.73:.9));
  var n=small?22:44,i,p,j;
  // 각 점에서 진행 방향에 수직으로 폭을 재야 고리를 꺾을 때도 별꼬리가 끊기지 않는다.
  if(u>0){
    var band=[];
    for(i=0;i<=n;i++){
      var q=start+(u-start)*i/n;
      p=point(q);
      var f=point(q+.001),angle=Math.atan2(f.y-p.y,f.x-p.x);
      p.dx=-sin(angle)*i/n;p.dy=cos(angle)*i/n;band.push(p);
    }
    function ribbon(w,col){
      g.beginPath();
      for(var k=0;k<=n*2;k++){
        var s=k<n?-w:w,h=band[n-Math.abs(n-k)];
        g.lineTo(h.x+h.dx*s,h.y+h.dy*s);
      }
      g.closePath();g.fillStyle=col;g.fill();
    }
    if(!small){g.save();g.globalAlpha*=.25;ribbon(14*r,big?ice:sun);g.restore();}
    ribbon(9*r,night);ribbon(7*r,big?jade:gold);ribbon(4*r,big?ice:sun);ribbon(1.6*r,white);
    for(j=0;j<(small?8:27);j++){
      var at=(j+.5)/(small?8:27),fall=elapsed-at;
      if(fall<=0||fall>.64)continue;
      p=point(at);
      star(g,p.x+3*sin(j*7),p.y+sin(j*4)*9+fall*fall*78,(.32+.11*sin(j*2))*(1-fall),j%2?gold:ice);
    }
  }
  for(i=0;i<a.stars.length;i++){
    if(!flight(v,a,a.stars[i]))continue;
    p=point((i+1)/(a.stars.length+1));
    star(g,p.x,p.y,(calm?1:out((v.gclk-a.lift-.04*i)/.21))*.58,big?jade:gold);
  }
  place(g,b.x,b.y,calm?0:u*2.51-.4,head*r*(big?1.09:.94));
  stamp(g,'star',-18,-18,36,36,comet);g.restore();g.restore();
  if(big&&a.lift!=null)ship(g,d,calm,low);
  g.restore();
}
function flight(v,a,b){
  var w=ally(v,a,b.id);
  return w&&flying(b,w,v)&&v.onScreen(w.x,w.y)?w:null;
}
X.kind('skyCourse',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var d=a.end==null?0:v.gclk-a.end,w,i;
  g.save();if(!a.big)g.globalAlpha*=1-ramp((d-.88)/.41);
  var lit=a.big&&a.lift==null;
  for(i=0;!lit&&i<a.stars.length;i++)lit=flight(v,a,a.stars[i]);
  if(lit)sky(g,v,a,d);
  g.globalAlpha*=1-ramp((d-.37)/.46);
  for(i=0;i<a.stars.length;i++){
    w=flight(v,a,a.stars[i]);if(!w)continue;
    var h=v.calmN?1:out((v.gclk-a.lift)/.38);
    for(var s=-1;s<=1;s+=2)star(g,w.x*16+8+s*9,w.y*16+14-8*h,.35,a.big?jade:gold);
  }
  for(i=0;i<a.speed.length;i++){
    var b=a.speed[i];
    w=ally(v,a,b.id);
    if(!w||w.u.buffs.quick!==b.b||b.b.t<=0||!v.onScreen(w.x,w.y))continue;
    var k=v.calmN?.54:out((v.gclk-a.fast)/.46);
    place(g,w.x*16+8+5*a.s*k,w.y*16+15,0,1);g.scale(a.s,1);
    stamp(g,'step',-5,-5,9,10,step);g.restore();
  }
  g.restore();
}});
function step(g){
  poly(g,rust,[-4,-4,3,0,-4,4,-2,0]);
  poly(g,sun,[-3,-3,2,0,-3,3,-1,0]);
}
M.solo.peterpan={floor:1,delay:.01,span:1.02,
  scene:function(g,p){
    var a=p.course;if(!a||a.cut||p.landed||!a.big)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*21,a.y+8,a.x+s*9,a.y+7-10*p.h,6*s,3,sea,ice);
  },
  draw:function(g,p,t,v){
    var a=p.course;if(!a||a.cut||v.sim.result)return;
    for(var i=0;i<a.stars.length;i++){
      var w=flight(v,a,a.stars[i]);if(!w)continue;
      var q=out((t-.04*i)/.91),s=i%2?-1:1;
      place(g,w.x*16+8,w.y*16+15,0,1);g.scale(s,1);
      stroke(g,0,3,12,-14*q,11,4*(1-q),jade,sun);
      star(g,12,-14*q,.45*(1-q),gold);
      g.restore();
    }
  }
};
})(DS);
