// 돌 다섯을 들어 올린다. 두 번 떨어뜨릴 땐 가운데 셋을 남겼다가 마지막 타격에 놓는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#21152f',plum='#443053',violet='#765592',lilac='#c6a5dc',cream='#fff5db',
    wine='#9d225f',rose='#f53288',pink='#ff87b5',shell='#ffcee0',gold='#ffb62b',white='#ffffff';
function read(c,events,i){
  var v=c.V,a=c.pumice,e=events[i],ids=e.ids||[];
  var fall={at:v.gclk,hits:[]};
  a.drops.push(fall);if(e.last)a.end=fall;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))
      a.allies.push(h.id);
    if(w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')fall.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(h.t==='knock'&&(w.tx!==h.x||w.ty!==h.y))a.push.push({x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(e.last)c.boom('slam');else c.sfx('slam');
  if(!c.calm)c.light(c.cx,c.cy,e.last?54:31,shell,.56,.24);
  if(fall.hits.length)c.shake(a.big?.45:e.last?.32:.15).stop(a.big?.08:e.last?.05:.03);
  if(a.allies.length)c.sfx('shieldUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ochako',big),{guest:'ochako',own:1,tier:big?5:4,
    motion:big?'바위 다섯을 한꺼번에 놓아 동료 감싸기':'돌을 띄웠다 두 번에 나눠 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.57:.39).castPose(pink).sfx('whirl');
      if(!c.calm)c.pose('rise',c.e.fall,big?5:3);
      var a=M.bindCast(c,'pumice',read,{x:c.cx*16+8,y:c.cy*16+10,s:c.dx<0?-1:1,
        big:big,span:c.e.dur,drops:[],allies:[],push:[]});
      if(c.on||c.tiles.some(function(p){return c.vis(p[0],p[1]);})){
        c.fx('pumiceFault',{a:a,dur:a.span+1.4});
        c.fx('pumiceDrop',{a:a,dur:a.span+1.1});
      }
    },
    mark:function(c,e){
      var a=c.pumice;a.first=e.dur;
      c.at(a.first*.58,function(){if(M.visibleCaster(c.V,a)&&!a.drops.length)c.sfx('tap');});
      if(!big)c.at(a.span-.22,function(){if(M.visibleCaster(c.V,a)&&!a.end)c.sfx('fallWhistle');});
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,k){
  place(g,x,y,.21,k);
  poly(g,white,[0,-1,.15,-.18,.78,0,.13,.1,0,1,-.2,.16,-.77,0,-.14,-.19]);g.restore();
}
// 돌껍질에 팬 구멍과 안쪽에 드러난 결정. 보호막에는 깨진 결정을 그대로 쓴다.
function chip(g,x,y,r,k,big){
  place(g,x,y,r,k);
  poly(g,ink,[-6,0,-3,-5,3,-4,7,0,0,6,-5,3]);
  poly(g,big?gold:rose,[-5,0,-2,-4,2,-3,5,0,0,4,-4,2]);
  poly(g,big?cream:shell,[-5,0,-2,-4,2,-3,5,0,-1,-1]);
  poly(g,wine,[-1,-1,4,0,0,4]);g.restore();
}
function stone(g,large,big,small){
  poly(g,ink,[-12,-5,-6,-10,3,-11,11,-6,13,3,6,10,-2,11,-11,7,-13,0]);
  poly(g,plum,[-11,-5,3,-9,11,-3,12,2,6,9,-2,10,-10,6,-12,0]);
  poly(g,violet,[-11,-5,-5,-9,7,-7,10,-4,4,4,-4,7,-11,2]);
  poly(g,lilac,[-11,-5,-6,-9,3,-10,9,-6,4,-4,-6,-3]);
  poly(g,cream,[-10,-5,-6,-9,3,-10,-4,-8,-5,-6]);
  if(!small){
    oval(g,-4,-6,2.3,1.3,violet);oval(g,1,-7,.99,.7,plum);
    oval(g,-8,-1,1.8,1.5,plum);oval(g,-7,-1.4,1,1,ink);
    poly(g,lilac,[-8,3,-2,6,-4,7,-8,6]);
    poly(g,violet,[7,0,10,-3,11,2,7,6]);
  }
  poly(g,ink,[-7,0,-3,0,0,-4,5,-3,9,-6,6,0,0,7,-1,11,-4,5]);
  poly(g,rose,[-5,1,-2,1,0,-3,4,-2,7,-4,5,1,0,5,-1,9,-3,4]);
  poly(g,large?gold:pink,[-3,2,1,-2,5,-2,2,1,0,4,-1,3]);
  poly(g,white,[-3,2,1,-2,3,-2,0,1,-1,4]);
  if(large){
    chip(g,-10,2,.37,.43,big);chip(g,9,-5,.54,.55,big);glint(g,1,1,4);
  }
}
function ring(g,x,y,r,h,rot,col,z,front){
  g.strokeStyle=col;g.lineWidth=z;
  g.beginPath();g.ellipse(x,y,r,h,rot,0,front?pi:pi*2);g.stroke();
}
// 양옆의 돌부터 들어 올리고 가운데 돌에 무게를 싣는다. 예고한 칸은 적이 움직여도 그 자리에 남는다.
function offset(i){return i*(i%2?19:15.5);}
function stones(g,a,t,v,small,still){
  var b=a.big;
  for(var i=-2;i<=2;i++){
    var fast=b||Math.abs(i)===2,stage=fast?0:1,at=fast?a.first:a.span;
    var fall=a.drops[stage],d=fall?v.gclk-fall.at:0;
    if(d>=.15||still&&fall)continue;
    var u=still?.52:fall?1:sat(t/at),up=still?1:out((t-.025*(2-Math.abs(i)))/(a.first*.48));
    var drop=still?0:Math.pow(sat((u-.61)/.39),2.4),wake=1-drop;
    var x=offset(i),y=i===0?5:i%2?-7:7;
    var size=(small?.72:1)*(i===0?b?1.25:.96:.67-.073*(Math.abs(i)-1));
    var lift=i===0?(b?59:54):i%2?(b?27:25):17;
    var h=Math.min(lift,Math.max(18,a.y+y-v.cam.y-15))*wake*up;
    var bob=still?0:sin(t*7+i*1.8)*2*wake;
    var px=x+(i===0?0:1.3*cos(i*2+t*5)*wake*up),py=y-h+bob;
    var spin=still?i*.4:(i%2?1:-1)*(.7*up+.32*t+drop*1.3)+i*2.17;
    var r=14*size,tilt=i%2?.32:-.28;
    g.save();g.globalAlpha*=1-ramp(d/.15);
    if(!still&&!small&&drop>0){
      stroke(g,px,y-lift-4,px,py+5,0,r,b?gold:rose,shell);
      stroke(g,px-r*.64,y-lift-9,px-r*.64,py-2,0,3,pink,white);
    }
    if(up>.2&&wake>.28)ring(g,px,py,r,r*.41,tilt,rose,1.65,false);
    place(g,px,py,spin,size*(.3+.7*up)*(1-.57*ramp(d/.15)));
    stone(g,!i,b,small);g.restore();
    if(up>.2&&wake>.28){
      ring(g,px,py,r,r*.41,tilt,b?gold:pink,2.3,true);
      ring(g,px,py,r,r*.41,tilt,white,.75,true);
      if(!small)glint(g,px+r*.56,py+r*.34,2.9);
    }
    g.restore();
  }
}
X.kind('pumiceFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),t=still?.23:v.gclk-a.at,last=a.end&&v.gclk-a.end.at;
  place(g,a.x,a.y,0,1);
  if(!a.end){
    for(var i=-2;i<=2;i++){
      if(a.drops.length&&Math.abs(i)===2)continue;
      var r=(i===0?13:7)*(still?1:1-.51*sin(pi*sat(t/a.span)));
      oval(g,offset(i),i===0?5:i%2?-7:7,r,r*.39,plum);
    }
    var w=v.vu[a.id],gather=still?.75:ramp((t-(a.drops.length?a.span-.38:0))/.32);
    var x=w.x*16+8-a.x,y=w.y*16+7-a.y;
    if(!small)stroke(g,x,y,0,-34,18*a.s,4*(1-gather),rose,shell);
    for(var s=-1;s<=1;s+=2)for(var j=-2;j<=2;j++){
      var px=x+s*(14-8*gather-.58*j*j),py=y-5+3.45*j;
      oval(g,px,py,1.79,1.79,rose);oval(g,px,py,1.21,1.21,shell);
    }
  }
  for(var k=0;k<a.drops.length;k++){
    var b=a.drops[k],d=v.gclk-b.at,done=b===a.end;
    if(d>1.29)continue;
    var z=still?.65:out(d/.49),scale=small?.7:a.big?1.12:done?.91:.7;
    g.save();g.globalAlpha*=(1-ramp((d-.47)/.8))*(done?1:.77);
    if(d<.54){
      g.save();g.globalAlpha*=1-ramp((d-.18)/.36);
      var rad=(15+38*z)*scale;
      ring(g,0,3,rad,rad*.46,0,plum,7-4*z);
      ring(g,0,3,rad,rad*.46,0,a.big?gold:pink,4-2*z);
      if(!small)ring(g,0,3,rad*.89,rad*.4,0,shell,1);
      g.restore();
    }
    if(done){
      for(var j=0;j<(small?4:8);j++){
        var angle=pi*(j+.15)/4;
        place(g,0,2,angle,scale*(.31+.69*z));
        poly(g,plum,[0,0,14,-5,21,-3,34+j%3*4,-10,20,0,16,-2]);
        if(!small)poly(g,pink,[1,-1,14,-5,20,-3,14,-3]);
        g.restore();
      }
    }
    g.restore();
  }
  if(last!=null&&last<.36&&!still){
    var len=out(last/.24);
    for(var j=0;j<a.push.length;j++){
      var q=a.push[j],x=q.x-a.x,y=q.y-a.y;
      stroke(g,x,y,x+q.dx*len,y+q.dy*len,3,5*(1-last/.36),wine,shell);
    }
  }
  g.restore();
}});
// 바위가 닿으면 낮은 파편은 땅을 한 번 튄다. 높은 파편이 동료의 보호막으로 돌아간다.
function chips(g,d,big,small){
  var n=small?6:big?15:10;
  for(var j=0;j<n;j++){
    var angle=j*2*pi/n,s=(j%3)*.09+.74,u=sat(d/(.66*s));
    var hop=u<.7?u/.7:(u-.7)/.3;
    var r=(15+40*out(u))*(small?.7:s);
    var height=(u<.7?24+j%4*5:6)*4*hop*(1-hop);
    var x=cos(angle)*r,y=sin(angle)*r*.46-height;
    if(!small&&u<.38)stroke(g,x*.52,y*.52,x,y,-3,4,big?gold:rose,white);
    chip(g,x,y,angle+u*5,(1-ramp((u-.54)/.46))*(.38+.09*(j%4)),big&&j%2);
  }
}
function gifts(g,a,v,t,big){
  if(t<=0||t>=1||v.calmN)return;
  var small=M.compact(v),k=ramp(t),lift=sin(pi*k);
  for(var j=0;j<a.allies.length;j++){
    var w=v.vu[a.allies[j]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.x,dy=w.y*16+10-a.y;
    var x=a.x+dx*k+sin(j*2.4)*lift*13,y=a.y+dy*k-(13+7*(j%3))*lift;
    var size=(small?.56:1)*(big?.92:.71)*(.71+.29*lift);
    place(g,x,y,0,size);
    if(!small){
      stroke(g,-dx*.42*lift,-dy*.42*lift+13*cos(pi*k),0,0,-7*a.s,7,rose,shell);
      if(big)stroke(g,-dx*.31*lift,-dy*.36*lift,1,1,11*a.s,6,gold,cream);
    }
    chip(g,0,0,2*pi*k,big?1.1:.96,big);
    if(big)ring(g,0,0,10,3,2*k,pink,1.8,true);
    glint(g,1,-2,4);g.restore();
  }
}
X.kind('pumiceDrop',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?.23:v.gclk-a.at;
  place(g,a.x,a.y,0,1);
  stones(g,a,t,v,small,still);
  for(var j=0;j<a.drops.length;j++){
    var b=a.drops[j],d=v.gclk-b.at;
    if(d>.64)continue;
    if(!still&&d<.61)chips(g,d,a.big,small||b!==a.end);
    if(d>=.29)continue;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      place(g,h.x-a.x,h.y-a.y,0,(small?.62:1)*(1-ramp((d-.048)/.24)));
      if(!small)stroke(g,-5,-13,2,6,3,7,a.big?gold:rose,cream);
      glint(g,0,0,9);g.restore();
    }
  }
  g.restore();
  if(!a.big&&a.end)gifts(g,a,v,(v.gclk-a.end.at-.08)/.59,false);
}});
// 보호막이 깎이면 작은 돌부터 벗겨진다. 걷는 동안 발뒤를 받치던 조각이 때릴 때는 앞쪽으로 모인다.
function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,small=M.compact(v),k=sat(r.shd.p/r.full);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.042)/.3);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,b=a.big;
  var bob=still?0:sin((v.gclk-a.end.at)*4)*1.1;
  var n=Math.ceil(k*(b?3:2)),z=(b?.72:.62)+.16*k+.14*block;
  if(step)stroke(g,-5,1,-18*step,4,-4,4,pink,shell);
  if(n>1)chip(g,-7-5*step+10*block,-1+h-bob,bob*.3-.48,.53,b);
  if(n>2)chip(g,-7+15*h+9*block,-9+2*step+bob,1.1+.44*h,.44,b);
  place(g,0,-5,turn,1);
  var x=8-step*2+10*h,y=3+bob-3*h+step-4*block;
  if(!small)stroke(g,-9,5,x+2,y-2,6,2.9+1.3*h,rose,shell);
  if(h)stroke(g,x-8,y+6,x+4,y-6,7,7*h,b?gold:rose,cream);
  if(block){
    place(g,x,y,0,block);
    poly(g,ink,[-5,-6,4,-8,9,-3,7,5,1,10,-6,6]);
    poly(g,rose,[-4,-5,3,-7,7,-3,6,4,1,9,-4,5]);
    poly(g,shell,[3,-7,7,-3,6,4,1,9,4,3]);g.restore();
  }
  chip(g,x,y,.8+bob*.28+h,z,b);
  if(block)glint(g,x+5,y-3,7*block);
  g.restore();
}
M.solo.ochako={floor:0,delay:.105,span:.91,
  scene:function(g,p){
    var a=p.pumice;if(!a||a.cut||a.end)return;
    var up=sin(p.h*pi);
    for(var i=-1;i<=1;i+=2)chip(g,p.x+i*(10+4*up),p.y+3-15*up,i*up*3,.53,a.big);
  },
  draw:function(g,p,t,v){
    var a=p.pumice;if(!a||!a.end||!M.visibleCaster(v,a))return;
    gifts(g,a,v,t,true);
  }
};
})(DS);
