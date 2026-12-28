// 종꽃을 흔들어 퍼뜨리는 금빛 꽃가루. 각성하면 꽃시계가 세 번 돌며 짧게 세 발씩 쏜다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171632',plum='#493065',wine='#942750',pink='#fe4c87',rose='#ffadbe';
var moss='#15544c',fern='#2d9d5f',lime='#aeec56',mint='#7bffdc',ice='#cdf8f9';
var copper='#a64e24',amber='#ff942d',gold='#ffcf36',sun='#fff58c',milk='#fffdf2';
function pos(w){return {id:w.u.id,x:w.x*16+8,y:w.y*16+7};}
function read(c,ev,i){
  var a=c.pollen,v=c.V,e=ev[i],b={at:v.gclk,last:e.last,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={from:pos(w),x:h.x*16+8,y:h.y*16+7};
      continue;
    }
    if(e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hits.push(pos(w));
    if(e.last&&h.t==='status'&&h.s==='mark'&&!w.u.dead){
      var mark=w.u.st.mark;
      if(mark&&mark.p===a.power&&mark.t>0&&(!c.ally||mark.by===a.id)){
        M.clasp(c,w,'st','mark',bud);a.marks.push(h.id);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('starFall').stop(a.big?.049:.031).shake(a.big?.23:.13);
  else if(e.t==='beat')c.sfx('star').shake(.058);
}
D.pollenCast=function(c,big){
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.32).castPose(gold).sfx('star');
  var s=c.u.face<0?-1:1,x=c.ux*16+8,y=c.uy*16+7;
  var mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
  var a=M.bindCast(c,'pollen',read,{big:big,s:s,x:x,y:y,tiles:c.tiles,span:c.e.dur,
    plan:M.beatTimes(c.S),power:mark.p,taps:[],marks:[],gifts:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('pollenBed',{a:a,dur:a.span+.88});
    c.fx('wi_scr_tinker',{a:a,dur:a.span+.91});
  }
};
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function flash(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-10,0,-2,-2,0,-14,2,-2,10,0,2,2,0,14,-2,2]);
  poly(g,milk,[-7,0,-1,-1,0,-9,1,-1,7,0,1,1,0,9,-1,1]);g.restore();
}
function leaf(g,x,y,r,z,bright){
  place(g,x,y,r,z);
  poly(g,ink,[-1,0,-8,-9,-7,-16,2,-23,8,-16,7,-9]);
  poly(g,moss,[0,0,-7,-10,-6,-16,2,-22,7,-16,6,-10]);
  poly(g,bright?mint:lime,[0,-1,-6,-12,-5,-16,2,-22,0,-10]);
  poly(g,fern,[1,-6,2,-18,6,-15,6,-11]);
  poly(g,ice,[0,-3,0,-13,2,-19]);g.restore();
}
// 종 아래의 꽃술은 꽃잎보다 한 박자 늦게 흔들린다.
function bell(g,k,quiet){
  var w=quiet?0:k*4;
  place(g,0,3,quiet?0:.27*k,1);
  poly(g,ink,[-14,10,-10,6,-7,-6,-3,-10,5,-10,9,-5,11,4,15,10,8,13,-9,13]);
  poly(g,copper,[-12,10,-8,6,-4,-8,4,-9,9,-4,10,5,13,10,7,12,-7,12]);
  poly(g,amber,[-12,10,-8,5,-6,-5,0,-9,6,-7,9,1,8,4,3,9,-2,6,-7,9]);
  poly(g,gold,[-9,7,-6,-5,-2,-7,2,-6,6,0,7,7,1,5,-1,7,-5,4]);
  poly(g,milk,[-7,3,-5,-4,-2,-6,-3,1,-5,-1]);
  poly(g,milk,[-13,10,-6,7,-2,9,3,7,8,9,13,9,9,11,3,9,-2,11,-6,9]);
  poly(g,ink,[-2,10,1,10,w+2,18,w-2,18]);
  poly(g,gold,[-1,10,1,10,w,18]);
  place(g,w,18,0,.87);
  poly(g,ink,[-5,0,0,-5,5,0,0,6]);poly(g,sun,[-4,0,0,-4,4,0,0,5]);
  box(g,-2,-2,3,3,milk);g.restore();
  leaf(g,0,-8,-.98,.69,false);leaf(g,0,-7,.96,.78,false);
  poly(g,ink,[-8,-9,-4,-14,4,-14,9,-9,5,-7,3,-4,-1,-8,-5,-5]);
  poly(g,lime,[-7,-10,-3,-13,4,-13,8,-9,4,-9,3,-6,-1,-10,-4,-7]);g.restore();
}
function petal(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-2,1,-7,-10,-6,-16,-1,-21,1,-18,4,-20,7,-11,4,-4]);
  poly(g,hot?wine:moss,[-1,1,-6,-10,-5,-16,-1,-20,1,-17,4,-19,6,-11,3,-4]);
  poly(g,hot?pink:mint,[0,-2,-5,-10,-5,-16,-1,-20,1,-17,4,-19,5,-13,2,-8]);
  poly(g,hot?rose:ice,[-3,-9,-5,-14,-1,-20,1,-17,4,-19,4,-16,0,-13]);
  poly(g,milk,[-5,-15,-1,-20,1,-17,-2,-16]);
  g.restore();
}
// 나뭇잎 사이로 톱니가 돌아가고 분침이 다음 꽃잎에 닿을 때 가루 한 줌이 떨어진다.
function clock(g,t,k,small,quiet){
  var angle=quiet?0:t*pi*2;
  for(var j=0;j<8;j++){
    var r=j*pi/4+angle*.38;
    place(g,0,0,r,1);petal(g,0,-7,.21+.13*k,.86+.1*k,j%2===0);g.restore();
  }
  place(g,0,0,-angle,1);
  for(var i=0;i<2;i++){
    g.beginPath();
    for(j=0;j<8;j++){
      g.rotate(pi/4);g.rect(-3+i,-16+i,6-2*i,6-2*i);
    }
    g.fillStyle=i?gold:ink;g.fill();
  }
  g.restore();
  oval(g,0,0,14,14,ink);oval(g,0,0,12.6,12.6,copper);oval(g,0,-1,12,12,gold);
  oval(g,0,0,10,10,plum);oval(g,0,1,9,9,ink);
  g.beginPath();
  for(j=0;j<8;j++){
    g.rotate(pi/4);g.rect(-.8,-9,1.6,j%2?1.6:3);
  }
  g.fillStyle=sun;g.fill();
  place(g,0,0,angle,1);
  poly(g,mint,[-1,1,-1,-5,0,-10,1,-5,1,1]);g.restore();
  place(g,0,0,1.24+angle*.33,1);
  poly(g,pink,[-2,1,0,-7,2,1]);g.restore();
  flash(g,0,0,0,.32,sun);box(g,-1,-1,2,2,milk);
  if(!small)for(j=0;j<4;j++){
    r=j*pi*.5+angle*.38+.22;
    flash(g,25*sin(r),-25*cos(r),r,.31+.15*k,sun);
  }
}
function flower(g,a,x,y,t,k,d,small,quiet){
  var z=(1-ramp(d/.61))*(.53+.47*out(t/.16));
  if(z<=0)return;
  place(g,x,y,0,z);g.scale(a.s,1);
  if(a.big)clock(g,t,k,small,quiet);
  else bell(g,k,quiet);
  if(!small){
    // 같은 빛깔의 가루는 한 번에 칠한다.
    g.beginPath();
    for(var j=0;j<12;j++){
      var b=j*pi/6+t*2,r=(a.big?26:19)+4*sin(5*t+j),s=j%3?1.4:2.3;
      g.rect(Math.round(cos(b)*r),Math.round(sin(b)*r+2),s,s);
    }
    g.fillStyle=sun;g.fill();
  }
  g.restore();
}
// 꽃이 선 곳은 공격할 때 정한 자리다. 마지막에는 실제로 순간이동한 두 자리를 잇는다.
function center(a){
  return {x:a.x-31*a.s,y:a.y+(a.y<43?32:-33)};
}
function vine(g,a,h,z){
  var x=a.x,y=a.y;
  stroke(g,x,y+4,h.x,h.y,21*a.s,6*z,moss,lime);
  if(!a.big)stroke(g,x+1,y+4,h.x,h.y-11,28*a.s,3*z,fern,mint);
  leaf(g,x-a.s*6,y-3,-a.s*1.31,.87*z,a.big);
  leaf(g,x-a.s*10,y-9,a.s*.18,.7*z,false);
}
function flare(g,x,y,j,z,big){
  place(g,x,y,j,z);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    poly(g,ink,[-2,-2,-4,-7,0,-13,4,-7,2,-2]);
    poly(g,big?pink:amber,[-1,-2,-3,-7,0,-12,3,-7,1,-2]);
    poly(g,big?ice:sun,[-1,-5,0,-11,2,-7]);
  }
  flash(g,0,0,.37,.54,big?gold:mint);g.restore();
}
X.kind('pollenBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var h=center(a),d=a.end==null?0:v.gclk-a.end,k=1-ramp(d/.6),j;
  if(k>0)vine(g,a,h,k);
  if(a.end==null){
    for(j=0;j<a.tiles.length;j++){
      var cell=a.tiles[j],x=cell[0]*16+8,y=cell[1]*16+13;
      stroke(g,x-10,y-1,x+10,y-1,8,5,moss,a.big?rose:sun);
      leaf(g,x+7,y,1,.34,a.big);
    }
  }else if(a.jump&&d<.71){
    var q=a.jump,dx=q.x-q.from.x,dy=q.y-q.from.y,u=out(d/.56);
    g.save();g.globalAlpha*=1-ramp(d/.71);
    stroke(g,q.from.x,q.from.y,q.x,q.y,-12,6,fern,mint);
    for(j=0;j<6;j++){
      var r=u*(1-j/6);
      petal(g,q.from.x+dx*r+8*sin(r*2*pi),q.from.y+dy*r-9*sin(r*pi),j+u*3,.43,j%2===0);
    }
    g.restore();
  }
}});
// 꽃술 아래에 맺히는 금빛 한 방울. 다음 박자에 닿도록 남은 시간에 맞춰 길을 잰다.
function pollen(g,a,h,t,small,quiet){
  var i=a.taps.length,next=a.plan[i],prev=i?a.plan[i-1]:0;
  var k=ramp((t-prev)/(next-prev)),u=quiet?.62:k;
  for(var j=0;j<a.tiles.length;j++){
    var tile=a.tiles[j],x=tile[0]*16+8,y=tile[1]*16+7;
    var dx=x-h.x,dy=y-h.y,arc=(j%2?14:22)+3*(i%3),lift=sin(pi*u);
    var tx=h.x+dx*u,ty=h.y+dy*u-lift*arc;
    var rot=Math.atan2(dy-pi*arc*cos(pi*u),dx);
    if(!small){
      var r=Math.max(0,u-.43),ox=h.x+dx*r,oy=h.y+dy*r-sin(pi*r)*arc;
      g.save();g.globalAlpha*=.72;
      stroke(g,ox,oy,tx,ty,-8*a.s,3,a.big?pink:amber,a.big?ice:sun);
      g.restore();
      for(var n=1;n<4;n++){
        r=u-n*.09;
        if(r<=0)break;
        var px=h.x+dx*r,py=h.y+dy*r-sin(pi*r)*arc+(n%2?4:-4);
        box(g,px,py,2.7-.38*n,2.7-.38*n,n===1?milk:sun);
      }
    }
    place(g,tx,ty,rot,.76);
    poly(g,ink,[-7,0,0,-4,4,0,0,4]);
    poly(g,a.big?rose:gold,[-6,0,0,-3,3,0,0,3]);
    poly(g,milk,[-4,0,0,-2,2,0]);g.restore();
  }
}
function deposit(g,a,v,d,small){
  if(d>.67)return;
  var u=ramp(d/.67),j,s;
  g.save();g.globalAlpha*=1-ramp((d-.35)/.32);
  for(j=0;j<a.gifts.length;j++){
    var gift=a.gifts[j],w=v.vu[gift.id];
    if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+6;
    for(s=-1;s<=1;s+=2){
      var r=s*(8+5*sin(pi*u));
      leaf(g,x+r,y+5-16*u,s*.69,.46+gift.n/190,false);
      if(!small)flash(g,x+r*1.5,y+3-18*u,.23,.39,sun);
    }
  }
  if(a.jump){
    var q=a.jump;
    for(j=0;j<4;j++){
      var b=j*pi/2+u;
      flash(g,q.x+16*sin(b),q.y+11*cos(b),b,.64-.25*u,mint);
    }
  }
  g.restore();
}
X.kind('wi_scr_tinker',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  // 한 조각만 볼 때에도 같은 꽃시계가 돈다.
  if(!a){
    flower(g,{big:p.up,s:p.dx<0?-1:1},x,y,time,sin(f*2*pi),0,p.lean,p.still);
    return;
  }
  if(a.cut)return;
  var h=center(a),i=a.taps.length,t=v.gclk-a.at,small=M.compact(v),quiet=v.calmN;
  var b=a.taps[i-1],d=b?v.gclk-b.at:t,k=quiet?0:cos(t*3*pi/a.span);
  if(a.end==null)pollen(g,a,h,t,small,quiet);
  flower(g,a,h.x,h.y,t,k,a.end==null?0:d,small,quiet);
  if(!b)return;
  var u=d/(b.last?.39:a.big?.12:.23);
  if(u<1)for(var j=0;j<b.hits.length;j++){
    var hit=b.hits[j],z=(b.last?1:a.big?.57:.73)*(1-ramp(u));
    flare(g,hit.x,hit.y,i*.6+pi*u*.22,z,a.big);
    if(!small&&b.last){
      for(var s=-1;s<=1;s+=2){
        petal(g,hit.x+s*(6+7*u),hit.y-9*sin(pi*u),s*(1+u),.59*(1-u),true);
      }
    }
  }
  if(a.end!=null)deposit(g,a,v,d,small);
}});
// 발치에 남는 씨앗은 해당 표식과 함께 자라고 사라진다.
function bud(g,a,w,v,front,spn,pose,step){
  if(!front)return;
  var k=v.calmN?0:sin((step||0)*pi*.5);
  place(g,5,0,.12*k,.48);
  poly(g,ink,[-5,0,-11,-9,-2,-8,2,-12,11,-10,7,0]);
  poly(g,lime,[-3,0,-9,-8,-2,-6,1,-1,9,-9,6,-1]);
  poly(g,ink,[-6,-7,-5,-14,-2,-12,1,-16,4,-13,7,-14,6,-7,1,-4]);
  poly(g,a.big?pink:amber,[-5,-9,-4,-13,-2,-11,1,-15,4,-11,6,-12,5,-8,1,-5]);
  poly(g,sun,[-3,-10,1,-12,4,-9,1,-6]);g.restore();
}
M.solo.tinker={floor:0,delay:.16,span:.73,
  scene:function(g,p){
    var a=p.pollen;if(!a||a.cut||a.end!=null)return;
    var h=center(a);
    for(var s=-1;s<=1;s+=2){
      stroke(g,h.x+s*19,h.y-12,h.x+s*13,h.y+17,18*s,3,a.big?rose:amber,sun);
    }
  },
  draw:function(g,p,t,v){
    var a=p.pollen;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var k=ramp(t),x=w.x*16+8,y=w.y*16+12;
      for(var s=-1;s<=1;s+=2)petal(g,x+5*s,y,s*(1.18-k*.78),.53-.25*k,s<0);
      flash(g,x,y-1,0,.55-.31*k,sun);
    }
  }
};
})(DS);
