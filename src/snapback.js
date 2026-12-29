// 손목의 붕대를 번갈아 풀고 마지막 한 가닥을 적에게 감는다. 폭발은 전투의 지연 피해 사건에만 맞춘다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,sat=D.stellar.brush.sat,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var dark='#171325',hide='#692f38',shade='#c5624d',skin='#f19d65',lit='#ffda9a',bone='#fff5d8',
    indigo='#233468',sky='#389dfe',mist='#9deaff',black='#150e24',red='#f32843',hot='#ff8770';
function detonate(c,w,a){
  var color=a.big?red:sky;
  c.boom('quakeHit').shake(a.big?.46:.29);
  if(!c.V.calmN){
    c.fx('shock',{x:w.x,y:w.y+.1,r0:3,r:a.big?38:28,c:color,w:2.5,dur:.37});
    c.light(w.x,w.y,40,color,.6,.33);
  }
}
function read(c,events,i){
  var a=c.snap,e=events[i],b=M.readDelayed(c,events,i,'snapKnot',detonate);
  var w=c.V.vu[b.id];
  if(!w||w.gone||w.u.veil||!M.visibleCaster(c.V,a))return;
  if(!b.hit)return;
  if(e.last){
    c.boom('thunder').stop(a.big?.09:.06).shake(a.big?.43:.3);
    if(a.big&&!c.calm)c.flash(black,.075);
  }else if(e.t==='beat')c.sfx('punch').shake(.1);
  if(c.calm||e.t!=='beat')return;
  var dx=w.x-c.v.x,dy=w.y-c.v.y,r=Math.hypot(dx,dy)||1;
  c.lunge(dx/r,dy/r).light(w.x,w.y,e.last?39:16,e.last?red:sky,.66,e.last?.24:.1);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kenshiro',big),{guest:'kenshiro',tier:big?5:4,own:1,
    motion:big?'주먹을 깊이 당겨 검은 번개 심기':'두 손을 엇갈려 푸른 매듭 감기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.44).castPose(big?red:sky).sfx('swoosh');
      var times=M.beatTimes(c.S);
      M.windup(c,big?'sink':'back',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'snap',read,{big:big,target:M.castTarget(c),times:times,taps:[]});
      if(c.on||c.vis(c.cx,c.cy))c.fx('snapHands',{a:a,dur:c.e.dur+.81});
    },cancel:M.cancelCast
  });
});
// 손등은 꺾인 면 하나, 앞으로 접은 마디는 크기가 다른 네 조각. 엄지는 아래로 감싼다.
function glove(g,up,small){
  var cloth=up?red:sky;
  poly(g,dark,[-28,-6,-14,-7,-9,-10,-1,-10,1,-6,0,6,-5,10,-14,8,-28,7]);
  poly(g,shade,[-25,-5,-13,-6,-7,-9,-1,-8,-2,7,-7,9,-15,6,-25,6]);
  poly(g,skin,[-23,-5,-13,-6,-7,-9,-3,-8,-4,2,-16,5,-23,3]);
  poly(g,lit,[-21,-5,-13,-6,-8,-9,-4,-8,-9,-6,-15,-3]);
  for(var i=0;i<4;i++){
    var x=i===3?-3:i===2?-1:0,y=-8+4*i;
    place(g,x,y,0,1);
    poly(g,hide,[-7,-1,-2,-2,0,-1,0,3,-2,4,-7,4,-9,1]);
    poly(g,i===3?shade:skin,[-7,0,-2,-1,-1,0,-1,2,-6,3,-8,1]);
    poly(g,lit,[-7,0,-2,-1,-1,0,-3,1,-7,1]);
    g.restore();
  }
  poly(g,hide,[-16,4,-10,3,-6,1,-4,3,-6,7,-9,9,-14,8]);
  poly(g,skin,[-15,5,-10,4,-6,2,-6,4,-10,7,-14,7]);
  if(!small)poly(g,lit,[-14,5,-10,4,-7,3,-9,5,-13,6]);
  poly(g,dark,[-28,-7,-18,-8,-15,8,-26,9]);
  poly(g,cloth,[-27,-5,-19,-7,-16,7,-25,8]);
  poly(g,up?hide:indigo,[-26,2,-18,-2,-16,6,-24,7]);
  poly(g,bone,[-26,-4,-19,-6,-18,-4,-26,-2]);
  if(!small)poly(g,up?hot:mist,[-25,4,-18,0,-17,2,-25,6]);
}
// 번개의 각 갈래는 다음 박자까지 같은 모양으로 뻗는다. 접점은 비워 두고 끝만 갈라 낸다.
function fork(g,z,up,small){
  var rim=up?red:sky,core=up?black:bone;
  g.save();g.scale(z,1);
  poly(g,rim,[1,-3,13,-5,19,-1,27,-7,34,-5,42,-10,36,-2,28,-3,19,5,12,1,2,4]);
  poly(g,core,[2,-2,13,-4,19,1,27,-6,35,-4,39,-7,35,-3,28,-4,19,3,12,-1,2,2]);
  if(!small){
    poly(g,rim,[20,2,26,6,32,5,39,10,31,7,26,9,17,3]);
    poly(g,core,[21,3,26,7,32,6,36,8,31,6.8,26,8,19,3]);
  }
  g.restore();
}
function salvo(g,a,w,m,v){
  var still=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,j=a.taps.length,b=a.taps[j-1];
  var age=b?v.gclk-b.at:0,last=a.end,up=a.big;
  if(last&&age>.73)return;
  var x=16*w.x+8,y=16*w.y+7,dx=(m.x-w.x)*16,dy=(m.y-w.y)*16,len=Math.hypot(dx,dy);
  var k=still?0:last?1:up&&j===a.times.length-1?ramp((t-a.times[j-1])/.33):0;
  var fade=last?ramp((age-.06)/.26):0;
  place(g,x,y,Math.atan2(dy,dx),1);
  if(fade<1){
    g.save();g.globalAlpha*=1-fade;
    // 오른손은 아래에서 치고 왼손은 위로 감는다. 열다섯 번째 뒤 한 박자는 허리 아래에서 모은다.
    for(var i=0;i<2;i++){
      var side=i===0?-1:1,near=(j%2===i),driving=last?i===0:near;
      var pull=still?.54:driving?1:0;
      if(!still&&!last&&j<a.times.length){
        var q=sat(age/Math.max(.03,a.times[j]-(j?a.times[j-1]:0)));
        pull=j?(near?1-ramp((q-.2)/.8):ramp((q-.28)/.72)):i?out(t/a.times[0]):0;
        if(k)pull=i?1-k:ramp((k-.78)/.22);
      }
      if(last&&i)continue;
      var fx=still?len*.71:12+(len-13)*pull-10*fade;
      var fy=still?side*4:side*(5-4*pull)+(last?4*fade:up&&i===0?12*k*(1-pull):0);
      var angle=still?0:last&&up?-.32+.26*fade:side*(.21-.45*pull);
      var size=last?(up?1.17:.86):.41+.12*pull+.17*k;
      place(g,fx,fy,angle,size);
      if(!still){
        var l=up?hot:mist;
        stroke(g,-19,0,-38-12*pull,side*(6+5*pull),side*9,6,up?red:sky,l);
        if(!small)stroke(g,-23,4,-39,side*12,-side*9,3.6,up?black:indigo,l);
      }
      glove(g,up,small);g.restore();
    }
    g.restore();
  }
  if(!still&&b&&b.hit){
    place(g,len,0,0,1);
    var r=1-ramp(age/(last?.43:.117));
    if(r){
      g.globalAlpha*=r;
      if(last){
        var n=small?3:5;
        for(i=0;i<n;i++){
          place(g,0,0,(i/(n-1)-.5)*2.63-(up?.26:0),up?1:.73);
          fork(g,(.37+out(age/.17))*(i%2?.79:1.1),true,small);g.restore();
        }
      }else{
        place(g,0,0,j*1.33,.75);
        poly(g,up?red:sky,[-10,1,-2,-2,1,-9,3,-2,15,-1,4,2,1,8,-2,2]);
        poly(g,bone,[-7,0,1,-2,8,0,0,2]);g.restore();
      }
    }
    g.restore();
  }
  g.restore();
}
X.kind('snapHands',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=v.vu[a.target];
  if(w&&m&&!m.gone&&!m.u.veil)salvo(g,a,w,m,v);
}});
// 3초 / 2.5초를 임의로 세지 않는다. 걸음에는 느슨해지고 평타에는 앞쪽 매듭이 당겨진다.
function knot(g,a,w,v){
  var still=v.calmN,up=a.big;
  var t=still?.56:sat(1-(a.mark.t-v.gclk)/a.seed.dur);
  var push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var step=!still&&w.t<1?sin(pi*w.t):0;
  var radius=10-5*t+step,slack=still?0:sin(t*8*pi)*(1-t);
  place(g,w.x*16+8,w.y*16+9,0,1);
  g.scale(w.u.face<0?-1:1,1);
  for(var s=-1;s<=1;s+=2){
    place(g,s*radius+(s>0?push*4:0),-1+s*slack,s*.11+push*.42,.82);
    g.scale(s,1);
    poly(g,up?red:indigo,[-6,-5,1,-2,3,1,1,4,-6,6,-2,1]);
    poly(g,up?black:sky,[-4,-3,0,-1,2,1,0,3,-4,4,0,1]);
    poly(g,up?hot:mist,[1,1,0,3,-5,5,-2,3]);
    if(up)poly(g,black,[-1,1,4,-2,5,-6,6,-1,2,2]);
    g.restore();
  }
  stroke(g,-radius,2,radius+4*push,2,5+step+slack,2.8,up?red:indigo,up?black:mist);
  g.restore();
}
X.kind('snapKnot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target];
  if(a.cut||v.sim.result)return;
  if(a.breakAt==null){
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&a.mark&&v.sim._wDmL&&v.sim._wDmL.includes(a.mark))knot(g,a,w,v);
    return;
  }
  var age=v.gclk-a.breakAt,up=a.big,still=v.calmN,small=M.compactCast(v);
  if(age>=.86)return;
  var z=still?.51:out((age+.03)/.19),n=small?5:up?9:7;
  place(g,a.x,a.y-1,0,1);
  g.globalAlpha*=1-ramp((age-.19)/.64);
  for(var i=0;i<n;i++){
    place(g,0,0,i*2*pi/n+(up?.33:-.13),(up?1.24:.95)*(i%2?.72:1));
    if(up&&!still)g.translate(14*ramp(age/.52),0);
    fork(g,z,up,small);g.restore();
  }
  if(!still){
    var u=out(age/.59);
    for(i=-1;i<=1;i+=2){
      var x=i*(11+28*u);
      stroke(g,x,-8-14*u,x,10+10*u,i*(8+9*u),6*(1-u),up?red:indigo,up?black:bone);
    }
  }
  g.restore();
}});
M.solo.kenshiro={floor:0,delay:.04,span:.62,
  scene:function(g,p){
    var a=p.snap;if(!a||a.end||a.cut)return;
    var k=sin(pi*sat(p.h));
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-14*s,p.y+10,p.x,p.y,s*(8+k*9),3*k,a.big?red:indigo,a.big?hot:mist);
  },
  draw:function(g,p,t,v){
    var a=p.snap,w=a&&v.vu[a.target];
    if(!w||a.cut||a.breakAt!=null||!a.mark||!v.sim._wDmL||!v.sim._wDmL.includes(a.mark)||v.sim.result||w.gone||w.u.dead||w.u.veil||v.calmN)return;
    var left=1-ramp(t),r=9+35*left;
    place(g,w.x*16+8,w.y*16+8,0,1);
    for(var i=-1;i<=1;i+=2){
      stroke(g,i*r,-11*left,i*7,4,i*18*left,7*left,black,red);
      stroke(g,i*r,13*left,i*6,3,-i*12*left,5*left,red,hot);
    }
    g.restore();
  }
};
})(DS);
