// 비행을 먼저 주는 별가루와 발걸음부터 가볍게 하는 별 나침반.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,out=P.out,ramp=P.ramp,pi=Math.PI;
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
        if(w&&w.u._wAir>v.sim.t)a.stars.push({id:e.ids[j],until:w.u._wAir});
      }
      if(a.stars.length)c.sfx('swoosh');
    }
    if(e.t!=='buff'||e.s!=='quick'||e.p<=0||!beat.ids||beat.ids.indexOf(e.id)<0)continue;
    var u=ally(v,a,e.id),b=u&&u.u.buffs.quick;
    if(!b||b.p!==e.p||b.t<=0)continue;
    if(a.fast==null)c.sfx('runeTick');
    a.fast=at;a.speed.push({id:e.id,b:b});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('peterpan',big),{guest:'peterpan',tier:big?5:4,own:1,
    motion:big?'나침반을 돌려 하늘길 잇기':'금빛 별가루로 띄우기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.65:.47).castPose(big?ice:sun);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var l=v.cam.x,r=l+v.W/v.k,top=v.cam.y;
      // 가까운 동료가 머리 위 한 칸에 서 있어도 체력 줄과 별 사이에 틈을 둔다.
      var a=M.bindCast(c,'course',read,{big:big,side:c.u.side,s:s,stars:[],speed:[],
        x:Math.max(l+43,Math.min(x,r-43)),y:y-top<55?y+37:Math.max(top+(big?14:18),y-51)});
      c.fx('skyCourse',{a:a,dur:c.e.dur+1.16});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,z,hue){
  place(g,x,y,0,z);
  poly(g,night,[0,-11,3,-3,10,0,3,3,0,11,-3,3,-10,0,-3,-3]);
  poly(g,hue,[0,-9,2,-2,8,0,2,2,0,9,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,6,0,1,1,0,6,-1,1,-6,0,-1,-1]);
  g.restore();
}
function dial(g,angle,small){
  oval(g,0,0,13,13,night);
  oval(g,0,0,11.7,11.7,gold);
  oval(g,0,0,10.5,10.5,sea);
  oval(g,0,0,8.6,8.6,night);
  if(!small)for(var j=0;j<12;j++){
    g.rotate(pi/6);g.fillStyle=j%3?jade:sun;g.fillRect(-.58,-10,1.16,j%3?1.8:3.7);
  }
  place(g,0,0,angle,1);
  poly(g,night,[-12,0,0,-4,15,0,0,4]);
  poly(g,jade,[-11,0,0,-3,0,3]);
  poly(g,ice,[-11,0,0,-3,0,0]);
  poly(g,gold,[0,-3,14,0,0,3]);
  poly(g,sun,[0,-3,14,0,0,0]);
  oval(g,0,0,2.6,2.6,rust);oval(g,0,0,1.6,1.6,white);g.restore();
}
function flight(v,a,b){
  var w=ally(v,a,b.id);
  return w&&w.u._wAir===b.until&&b.until>v.sim.t&&v.onScreen(w.x,w.y)?w:null;
}
// 하늘을 나는 동료 한 명에 별 하나. 사라진 별은 잇지 않는다.
function chart(g,v,a,t,small){
  var n=a.stars.length,last=a.big?[[12,-4],[-12,-4]]:[null];
  place(g,a.x,a.y,0,small?.74:1);g.scale(a.s,1);
  if(a.big){
    dial(g,v.calmN?-.4:-2.8+2.44*out((v.gclk-a.at)/.42),small);
  }
  for(var i=0;i<n;i++){
    if(!flight(v,a,a.stars[i]))continue;
    var q=v.calmN?1:out((t-.045*i)/.32);if(!q)continue;
    var x=a.big?(i%2?-1:1)*(20+8*(i>>1)):(i-(n-1)*.5)*24;
    var y=(a.big?(i%3-1)*7:i%2?-6:3)+5*(1-q);
    var side=a.big?i%2:0,from=last[side];
    if(from){
      var bend=a.big?-4:7;
      stroke(g,from[0],from[1],x,y,bend,3*q,a.big?sea:rust,a.big?ice:sun);
      // 속도가 붙은 별가루가 한 별에서 다음 별로 건너간다.
      if(!small&&a.fast!=null){
        var u=ramp((v.gclk-Math.max(a.lift,a.fast)-.19*(a.big?i>>1:i-1))/.32);
        if(u>0&&u<1){
          var dx=x-from[0],dy=y-from[1],h=2*bend*u*(1-u)/Math.hypot(dx,dy);
          oval(g,from[0]+u*dx-h*dy,from[1]+u*dy+h*dx,2,2,white);
        }
      }
    }
    star(g,x,y,(a.big?.55:i===1?1:.68)*q,a.big?jade:gold);
    if(!small){
      for(var j=0;j<3;j++){
        var d=(t*1.3+.33*j+i*.16)%1;
        oval(g,x+4*Math.sin(i+d*5+j),y+4+d*10,.9,1.4*(1-d),j%2?sun:white);
      }
    }
    last[side]=[x,y];
  }
  g.restore();
}
X.kind('skyCourse',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),t=a.lift==null?0:v.gclk-a.lift;
  var h=v.calmN?1:out(t/.38),k=v.calmN?.54:a.fast==null?0:out((v.gclk-a.fast)/.46);
  var w,i;
  g.save();if(a.end!=null)g.globalAlpha*=1-ramp((v.gclk-a.end-.59)/.46);
  if(a.big||a.stars.length)chart(g,v,a,t,small);
  for(i=0;i<a.stars.length;i++){
    w=flight(v,a,a.stars[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,1,s*9,-3-h*5,5*s,3,sea,ice);
      if(!small)star(g,s*9,-3-h*5,.29,a.big?jade:gold);
    }
    g.restore();
  }
  for(i=0;i<a.speed.length;i++){
    var b=a.speed[i];
    w=ally(v,a,b.id);
    if(!w||w.u.buffs.quick!==b.b||b.b.t<=0||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+15,0,1);g.scale(a.s,1);
    for(var j=0;j<(small?1:2);j++){
      place(g,5*k-5*j,0,0,1);
      poly(g,rust,[-4,-4,3,0,-4,4,-2,0]);
      poly(g,sun,[-3,-3,2,0,-3,3,-1,0]);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
M.solo.peterpan={floor:1,delay:.01,span:1.02,
  scene:function(g,p){
    var a=p.course;if(!a||a.cut||p.landed||!a.big)return;
    place(g,a.x,a.y,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*15,0,s*(15+22*p.h),0,6*s,3,sea,ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.course;if(!a||a.cut)return;
    for(var i=0;i<a.stars.length;i++){
      var w=flight(v,a,a.stars[i]);if(!w)continue;
      var q=out((t-.04*i)/.78),s=i%2?-1:1;
      place(g,w.x*16+8,w.y*16+15,0,1);g.scale(s,1);
      stroke(g,0,3,12,-14*q,11,4*(1-q),jade,sun);
      star(g,12,-14*q,.45*(1-q),gold);
      g.restore();
    }
  }
};
})(DS);
