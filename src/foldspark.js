// 칼집과 칼등 사이로 갈라진 빛. 번쩍임은 명중에, 천둥은 칼을 거두는 순간에 맞춘다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#201933',indigo='#3d438b',ice='#7fefff',white='#ffffef',gold='#ffcb31',sun='#fff897',amber='#f07a17';
function read(c,ev,i){
  var a=c.sprint,b=a.big,tap=M.readSprint(c,ev,i,spur);
  if(!ev[i].last){
    if(tap.hits.length&&a.taps.length%2)c.sfx('swoosh').shake(.11);
    return;
  }
  if(tap.hits.length)c.boom('punch').shake(b?.34:.24).stop(b?.063:.045);
  var x=(a.x-8+a.dx*a.len*.6)/16,y=(a.y-8+a.dy*a.len*.6)/16;
  if(!c.calm)c.light(x,y,44,sun,.75,.32);
  c.at(a.roll,function(){
    if(!M.visibleCaster(c.V,a))return;
    c.boom('thunderBig').shake(b?.45:.3);
    if(c.V.calmN)return;
    c.flash(sun,b?.1:.08).light(x,y,54,gold,.85,.36);
    c.fx('uf_scar',{x:(a.x-8)/16,y:(a.y-8)/16+.3,a:a.angle,len:a.len+12,w:b?3:2.2,c:gold,c2:white,grow:.06,dur:2.6});
    c.fx('crack',{x:(a.fx-8)/16,y:(a.fy-8)/16+.3,r:b?32:22,n:7,c:gold,dur:2.2});
    if(!M.compact(c.V))for(var j=1;j<=4;j++)
      c.burst((a.x-8+a.dx*a.len*j/4)/16,(a.y-8+a.dy*a.len*j/4)/16,[gold,amber,ink],b?7:5,{spd:80,up:60,grav:150,life:.5,size:2});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('zenitsu',big),{guest:'zenitsu',tier:big?5:4,own:1,
    motion:big?'여섯 번 엇베고 발목에 벼락 걸기':'한 번 뽑아 베고 칼집에 벼락 접기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.4:.95).castPose(gold).sfx('swoosh');
      var a=M.sprintPath(c,big,read);a.roll=big?.61:.42;
      M.windup(c,'back',Math.min(.14,a.span),4);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('foldSpark',{a:a,dur:a.span+1.45});
    },cancel:M.cancelCast
  });
});
// 칼등의 푸른 반사광이 가드에 닿는 때에 맞춰 날을 감춘다.
function steel(g,x,y,r,q,z){
  place(g,x,y,r,z);
  poly(g,ink,[-32,-1,-26,-2,0,-2,0,2,-24,2,-31,1]);
  poly(g,indigo,[-30,-1,-1,-1,-1,1,-25,1]);
  for(var i=-27;i<0;i+=12){g.fillStyle=gold;g.fillRect(i,-2,1.6,4);}
  place(g,30*q,0,0,1);
  if(q){
    var h=-29*q;
    poly(g,ink,[0,-2,h+4,-1,h,3,h+9,2,0,2]);
    poly(g,ice,[0,-1,h+4,0,h+1,2,0,1]);
    poly(g,white,[0,0,h+7,1,h+1,2,0,1.6]);
  }
  poly(g,ink,[-1,-5,2,-3,2,-2,13,-2,13,2,2,2,2,4,-1,5]);
  poly(g,gold,[-1,-4,1,-3,1,3,-1,4]);
  for(i=3;i<=12;i+=3)poly(g,i===12?gold:sun,[i,-1,i+1,-1,i+2,1,i+1,1]);
  g.restore();g.restore();
}
function bolt(g,x,y,l,h,w){
  var u=l*.33,v=l*.63;
  place(g,x,y,0,1);
  poly(g,amber,[-4,3,u-w,-h-w,u+4,h-w-4,v,-h*.73-w,v+7,h*.42,l,-5,v+2,h*.42+w,v-2,-h*.73+w,u-2,h+w,u-w-3,-h+w]);
  poly(g,gold,[0,1,u-w,-h-w*.6,u+2,h-w*.55,v,-h*.73-w*.6,v+6,h*.42+1,l,-5,v+3,h*.42+w*.76,v-1,-h*.73+w*.55,u-1,h+w*.58,u-w-2,-h+w*.7]);
  poly(g,white,[0,1,u-w,-h,u+1,h-w*.25,v,-h*.73-w*.2,v+5,h*.42+2,l,-5,v+4,h*.42+w*.53,v-1,-h*.73+w*.3,u,h+w*.24,u-w-1,-h+w*.51]);
  g.restore();
}
X.kind('foldSpark',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:-1,n=a.taps.length,b=a.big,small=M.compact(v);
  if(d>a.roll+.56)return;
  if(v.calmN){if(d<0)steel(g,w.x*16+8,w.y*16+11,-.25,.45,.5);return;}
  place(g,a.x,a.y+2,a.angle,1);
  // 6타를 한 프레임에 받아도 각 선이 지난 순서대로 걷힌다.
  for(var i=Math.max(0,n-(small?2:6));i<n;i++){
    var tap=a.taps[i],k=(v.gclk-tap.at)/(b?.29:.36),s=i%2?-1:1;
    if(k>=1)continue;
    var r=b?(i%3+1)*4:0;
    g.save();g.globalAlpha*=(1-k)*(i===n-1?1:.65);
    stroke(g,-8,-s*r,a.len+13,s*r,-s*(b?14:7),(1-k)*(i===n-1?10:5),amber,gold);
    stroke(g,-8,-s*r,a.len+13,s*r,-s*(b?14:7),4*(1-k),sun,white);
    g.restore();
  }
  if(d>=0){
    var fold=ramp(d/a.roll),j=d-a.roll;
    if(j<0)steel(g,a.len+3,6,-.76*(1-fold),1-ramp((fold-.26)/.74),.84);
    else{
      var t=ramp(j/.56),z=out(t*6)*(1-ramp((t-.52)/.48));
      g.globalAlpha*=1-t*t;
      if(!small){
        stroke(g,0,1,a.len+14,-2,b?-16:-10,19*z,b?indigo:amber,b?ice:gold);
        g.save();g.globalAlpha*=.27;
        bolt(g,-5,0,a.len+(b?31:22),(b?23:19)*z+2,(b?14:10)*z+2);
        g.restore();
      }
      bolt(g,-5,0,a.len+(b?31:22),(b?23:19)*z+2,(b?10:7)*z+1);
    }
  }else steel(g,n?a.len*.75:0,4,n?(n%2?.46:-.46):-.2,n?1:.2+.7*out((v.gclk-a.at)/.063),.72);
  g.restore();
  if(!n)return;
  var last=a.taps[n-1],u=1-ramp((v.gclk-last.at)/.21);
  if(u>0)for(i=0;i<last.hits.length;i++){
    var h=last.hits[i];place(g,h.x,h.y,a.angle+(n%2?-.72:.72),u);
    poly(g,white,[-13,0,-2,-2,1,-6,2,-1,14,0,2,1,0,6,-2,1]);g.restore();
  }
}});
// 실제 둔화가 남은 발에만 금속 갈퀴를 붙인다. 걸음을 뗄 때 두 갈래가 벌어진다.
function spur(g,a,w,v,front,name,pose,step){
  var lift=!v.calmN&&step&&w.t<1?sin(pi*w.t):0;
  var jab=!v.calmN&&w.lunge?sin(pi*Math.min(1,w.lunge.t)):0;
  var kick=!v.calmN&&w.hit?sin(pi*Math.min(1,w.hit.t)):0;
  place(g,-jab,-1.4-lift,.3*kick+(step===1?-.21:.21)*lift-.36*jab,1+.3*jab);
  poly(g,ink,[5,-2,5,1,-4,1,-9,0,-4,-2]);
  poly(g,gold,[4,-1,4,0,-5,0,-8,-1]);
  for(var s=-1;s<=1;s+=2){
    place(g,-3,0,s*(.22+.42*lift+.24*kick),1);
    poly(g,s<0?ice:sun,[0,-1,-5,-2,-4,-1,-10,0,-2,1,-3,0,0,1]);g.restore();
  }
  g.restore();
}
M.solo.zenitsu={floor:1,delay:.02,span:.73,
  scene:function(g,p){
    var a=p.sprint;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y,a.angle,1);stroke(g,-19,6,9,3,-8,5*sin(pi*p.h),indigo,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sprint;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    for(var i=0;i<a.tied.length;i++){
      var w=v.vu[a.tied[i]],r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+14,k=1-ramp(t);
      stroke(g,x+(a.fx-x)*k,y+(a.fy-y)*k,x,y,(i%2?1:-1)*13,6*k,indigo,ice);
    }
  }
};
})(DS);
