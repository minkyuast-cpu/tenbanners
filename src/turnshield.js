// 굽은 쇠판 여섯 장을 물린 방패. 돌아오는 길에는 던진 자리가 아니라 움직이는 손을 찾는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#100f25',night='#192657',blue='#164ec9',cyan='#00c8ed',ice='#a5fffc',white='#fffde4';
var brass='#b5480b',gold='#ffae1d',lemon='#ffef69',steel='#697eab';
function read(c,events,i){
  var a=c.turnshield,v=c.V,e=events[i],b={at:v.gclk,hits:[],blocks:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,e.ids,carry);
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&M.wardEvent(c,w,events,i,brace))a.allies.push(h.id);
    }else if(!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0){
      if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid))b.hits.push(h.id);
      if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.allies.length)c.sfx('shieldUp');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    if(e.t==='beat')c.sfx('stibuClang').shake(.14);
    else c.sfx('swoosh').shake(.07);
    if(!v.calmN&&a.beats.length===1)c.lunge(a.dx,a.dy);
    return;
  }
  c.boom(a.big?'shieldSlam':'stibuClang').stop(a.big?.073:.053).shake(a.big?.41:.24);
  if(v.calmN)return;
  if(a.big)c.lunge(a.dx,a.dy).flash(ice,.072).wash(blue,.07,.38);
  var o=a.big?a.tip:e.from;
  c.light(o[0],o[1],a.big?45:34,a.big?lemon:ice,.66,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('stibu',big),{guest:'stibu',own:1,tier:big?5:4,
    motion:big?'되받은 방패를 활짝 펴서 밀어붙이기':'방패를 두 번 튕겨 손으로 되받기',
    cast:function(c){
      var o=c.e.from,tip=c.tiles[c.tiles.length-1]||o,dx=tip[0]-o[0],dy=tip[1]-o[1];
      var angle=dx||dy?Math.atan2(dy,dx):c.ang,T=M.beatTimes(c.S);
      D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(cyan).sfx('swoosh');
      M.windup(c,'back',T[0],4);
      var a=M.bindCast(c,'turnshield',read,{big:big,owner:c.u,tip:tip,x:o[0]*16+8,y:o[1]*16+4,
        dx:cos(angle),dy:sin(angle),angle:angle,len:Math.hypot(dx,dy)*16,times:T,beats:[],allies:[],calls:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('turnSkid',{a:a,dur:c.e.dur+1.15});
      c.fx('turnDisc',{a:a,dur:c.e.dur+.97});
    },cancel:M.cancelCast
  });
});
// 테의 두꺼운 밑면을 먼저 그리고 같은 축으로 여섯 판을 벌린다. 빛은 회전축과 따로 둔다.
function panel(g,big,small){
  poly(g,ink,[5,-4,14,-10,19,-5,19,4,15,9,8,6,13,1,11,-3]);
  poly(g,big?gold:cyan,[8,-4,14,-8,18,-4,18,4,15,7,11,6,15,1,12,-4]);
  poly(g,big?brass:blue,[14,-7,16,-4,16,3,12,6,15,1,12,-4]);
  poly(g,white,[14,-8,18,-4,18,1,16,-3,11,-6]);
  if(!small)poly(g,big?lemon:ice,[15,6,18,1,19,3,16,7,12,6]);
}
function axle(g,big){
  poly(g,ink,[-8,-3,-3,-8,4,-8,8,-3,8,4,3,8,-4,8,-8,3]);
  poly(g,gold,[-6,-2,-2,-6,4,-6,6,-2,6,3,2,6,-3,6,-6,3]);
  poly(g,brass,[-6,1,-1,3,3,1,5,-5,6,2,2,6,-3,6,-6,3]);
  poly(g,big?ice:lemon,[-6,-2,-2,-6,4,-6,0,-3,-3,1,-6,2]);
  oval(g,0,0,3.4,3.4,night);oval(g,-.65,-.9,2.2,2.2,white);
}
function disk(g,spin,tilt,k,big,small){
  g.save();
  oval(g,-3,1,17*tilt+1.2,17,ink);oval(g,-2,0,17*tilt,16.4,steel);
  g.scale(tilt,1);
  oval(g,0,0,17,17,ink);oval(g,0,0,15,15,blue);oval(g,0,1,11,11,night);
  g.save();g.rotate(spin);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    if(!small)poly(g,cyan,[0,-3,12,-7,16,-1,12,-2,4,2]);
    place(g,5*k,0,-.4*k,1);panel(g,big,small);g.restore();
  }
  axle(g,big);g.restore();
  if(!small){
    stroke(g,-17,-2,2,-17,-10,4,ice,white);
    stroke(g,4,16,16,2,7,3,cyan,white);
  }
  g.restore();
}
function sparks(g,x,y,r,angle,block,small){
  if(r<.02)return;
  place(g,x,y,angle,r);
  if(block){
    poly(g,night,[-5,-8,0,-6,3,0,0,6,-5,8,-2,0]);
    poly(g,ice,[-5,-8,1,-5,4,0,1,5,-5,8,1,0]);
    poly(g,white,[1,-5,5,0,1,5,2,0]);
  }else for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,brass,[0,0,3,-6,16,-14,7,-5,11,-5,2,1]);
    poly(g,gold,[0,0,4,-5,16,-14,7,-4,10,-4,2,1]);
    poly(g,white,[-2,0,2,-3,12,-10,4,-1,1,1]);
    if(!small)poly(g,lemon,[-2,-4,1,-14,2,-7]);
    g.restore();
  }
  g.restore();
}
// 6타는 나가는 네 박자와 돌아오는 두 박자. 각성은 7, 8타에 되받는다.
// 9, 10타가 같은 틱에 오므로 미리 손에 걸어야 큰 방패로 내지르는 동작이 보인다.
// 손의 좌표를 처음 겨눈 직선 위에 옮겨 적어, 밀린 뒤에도 마지막 길만 휘게 한다.
function flight(a,w,v){
  var T=a.times,n=a.beats.length,prev=n?a.beats[n-1].at:a.at;
  var t=v.gclk-a.at,d=a.end?v.gclk-prev:-1,N=T.length,last=a.big?N-4:N-2;
  var side=a.dx<0?-1:1,reach=a.len,wide=Math.min(1,reach/44);
  var rx=w.x*16+8-a.x,ry=w.y*16+4-a.y,hx=rx*a.dx+ry*a.dy+6,hy=ry*a.dx-rx*a.dy;
  if(v.calmN)return {x:reach*.61,y:-7,spin:.2,tilt:.83,angle:.5,size:.76,k:.32,fade:1-ramp((d-.08)/.32)};
  var q=n<N?sat((v.gclk-prev)/Math.max(.024,T[n]-(prev-a.at))):0;
  var f=n+q,x,y,k=0,z=.78,angle=-.4,tilt=.74,fade=1;
  if(n<last){
    var u=f/last;
    x=6+(reach-6)*u;y=-side*wide*(14*sin(pi*f/2)+5*sin(pi*u));
    angle=-.56+.57*cos(pi*f/2);tilt=.57+.27*sin(f*2);
    k=.27*sin(pi*q);z=(z+.14*(1-q))*(.54+.46*out(f));
  }else if(!a.big){
    var home=sat((f-last)/2);
    x=reach+(hx-reach)*home;y=hy*home+side*25*wide*sin(pi*home);
    angle=-.56+2*home;tilt=.57+.26*home;
    if(a.end){fade=1-ramp((d-.05)/.26);z=.3+.48*fade;}
  }else{
    var back=n<N-2,drive=n<N,u2=back?ramp((f-last)/2):drive?1-ramp((f-last-2)/2):out((d-.065)/.39);
    x=reach+(hx-reach)*u2;y=hy*u2+side*wide*(back?19:drive?-4:13)*sin(pi*u2);
    k=back?u2:drive?1:1-ramp((d-.09)/.28);
    angle=-.56*(1-k);tilt=.5+.3*(1-k);
    z+=k*(back?.06:drive?.06+.61*(1-u2):.67);
    if(a.end){fade=1-ramp((d-.23)/.35);z*=.4+.6*fade;}
  }
  return {x:x,y:y,angle:angle,tilt:tilt,k:k,size:z,fade:fade,spin:side*(t*16+.31*f)};
}
// 1칸만 남은 벽 앞에서도 테가 그리는 자국은 처음 겨눈 마지막 칸에서 멈춘다.
X.kind('turnSkid',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.len||v.calmN)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,fade=1-ramp((d-.17)/.76);
  if(!fade)return;
  var len=a.len*out(t/a.times[a.times.length-3]),s,small=M.compactCast(v),z=flight(a,w,v);
  place(g,a.x,a.y+8,a.angle,1);g.globalAlpha*=fade;
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,0,3,len,5,21,6,night,cyan);
    if(!small){
      stroke(g,4,4,len,7,25,2,blue,ice);
      for(var i=0;i<Math.floor(len/16);i++){
        var k=(t*1.8+.68*i)%1;
        place(g,(i+.6)*16,10+10*k,pi*k,.49*(1-k));
        poly(g,night,[-9,0,-3,-6,8,-2,3,6]);poly(g,ice,[-9,0,-3,-6,8,-2,-2,-2]);
        g.restore();
      }
    }
    g.restore();
  }
  g.restore();
  place(g,a.x+z.x*a.dx-z.y*a.dy,a.y+z.x*a.dy+z.y*a.dx+12,0,z.size);
  g.globalAlpha*=.44*z.fade;oval(g,0,0,16,4,ink);g.restore();
}});
// 회전 방향을 따라 길게 갈라진 바람. 뒤로 받을 때는 물결이 반대편으로 몰린다.
function wake(g,a,z,small){
  var n=a.beats.length,N=a.times.length,back=a.big?n>=N-4&&n<N-2||n===N&&z.x<a.len-1:n>=N-2;
  var dx=back?Math.min(35,a.len-z.x):Math.min(38,z.x);
  if(dx<1)return;
  place(g,z.x,z.y,0,1);
  if(back)g.scale(-1,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var r=z.size*(14+6*z.k),bend=9+18*z.k;
    stroke(g,-dx,1,2,r,bend,6+z.k*4,a.big?gold:blue,a.big?lemon:ice);
    if(!small){
      stroke(g,-dx,8,4,r-4,bend+5,3,cyan,white);
      stroke(g,-.68*dx,-3,0,r*.43,bend*.57,4,blue,ice);
    }
    g.restore();
  }
  g.restore();
}
function impact(g,v,a,b,small){
  var fin=b===a.end,q=sat((v.gclk-b.at)/(fin?.3:.132));
  if(q>=1)return;
  for(var j=0;j<2;j++){
    var list=j?b.blocks:b.hits;
    for(var i=0;i<list.length;i++){
      var w=v.vu[list[i]];if(!w||w.gone||w.u.veil)continue;
      var s=(i+a.beats.length)%2?-1:1;
      var x=w.x*16+8+a.dx*(2+q*7)-s*5*a.dy,y=w.y*16+4+a.dy*(2+q*7)+s*5*a.dx;
      sparks(g,x,y,(fin?.89:.55)*(1-q),a.angle+s*.36,!!j,small);
    }
  }
}
X.kind('turnDisc',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.len)return;
  var z=flight(a,w,v),small=M.compactCast(v);
  if(z.fade){
    place(g,a.x,a.y,a.angle,1);g.globalAlpha*=z.fade;
    if(!v.calmN)wake(g,a,z,small);
    place(g,z.x,z.y,z.angle,z.size*(small?.88:1));
    disk(g,z.spin,z.tilt,z.k,a.big,small);
    if(!small&&a.big&&z.k>.55){
      stroke(g,0,-27,0,27,31*z.k,6,cyan,white);
      stroke(g,0,-25,1,25,37*z.k,2,gold,lemon);
    }
    g.restore();g.restore();
  }
  if(!v.calmN&&a.beats.length)impact(g,v,a,a.beats[a.beats.length-1],small);
}});
function gait(w,v,step){return v.calmN||w.t>=1?0:sin(pi*w.t)*(step===1?1:-1);}
// 도발이 남은 손은 걷다가도 평타 때 적을 향해 방패를 틀고, 맞으면 안쪽으로 오므린다.
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),walk=gait(w,v,step),l=!v.calmN&&w.lunge;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,k=l?sin(pi*sat(l.t)):0;
  var angle=h.angle-.15+.21*walk-.66*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+1.6-hit,h.y+walk*.83,angle,h.z*(.26+.065*k));
  g.translate(k*12,0);
  if(k>.1&&!M.compact(v))stroke(g,-23,-14,1,12,25,4*k,blue,ice);
  disk(g,2*k-.46*hit,.66+.21*hit,k,a.big,true);g.restore();
}
// 나눠 받은 쇠판은 등 옆에서 걸음을 따라 접힌다. 보호막으로 막은 순간에만 앞으로 돌려 세운다.
function brace(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var r=w.vow,left=sat(r.shd.p/r.full),walk=gait(w,v,step);
  var block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block-.06)/.24);
  var jab=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-5+11*block+1.4*jab,-4+.68*walk-block,.21*walk+.33*jab,.26+.13*left+.16*block);
  if(!block)g.scale(-1,1);
  for(var i=-1;i<=1;i+=2){
    place(g,-10,i*3,i*(.71-.27*left+.34*block),1);
    panel(g,a.big,true);g.restore();
  }
  if(block)sparks(g,7,0,block*1.7,0,true,true);
  g.restore();
}
M.solo.stibu={floor:0,delay:.075,span:.68,
  scene:function(g,p){
    var a=p.turnshield;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil||!a.len)return;
    place(g,a.x,a.y,a.angle,1);
    var n=a.beats.length,h=Math.min(1,(n+p.h)/(a.times.length-(a.big?4:2)));
    for(var s=-1;s<=1;s+=2){
      var d=s*(17+7*p.pulse);
      stroke(g,0,0,h*a.len,s*6,d,3,a.big?brass:blue,a.big?lemon:ice);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.turnshield;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    // 마지막 밀기 뒤 테가 갈라져 실제로 보호막이 생긴 동료에게만 날아간다.
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
      var s=i%2?-1:1,k=ramp((t-i*.018)/.88),lift=sin(pi*k),z=s*(13+4*i);
      var x=a.x+a.dx*a.len-a.dy*z,y=a.y+a.dy*a.len+a.dx*z;
      var tx=w.x*16+8+(w.u.face<0?5:-5),ty=w.y*16+4;
      var px=x+(tx-x)*k,py=y+(ty-y)*k+z*lift;
      stroke(g,x,y,px,py,z*lift,4*(1-k),brass,lemon);
      place(g,px,py,s*(1-k)*5,.55+.3*lift);
      g.globalAlpha*=1-ramp((t-.69)/.28);
      g.translate(-12,0);panel(g,true,false);g.restore();
    }
  }
};
})(DS);
