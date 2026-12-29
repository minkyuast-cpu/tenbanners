// 화권의 네 번 휘두르기와 화염 용왕의 세 번 휘두르기. 갈고리 끝은 사이 타격 때마다 오므린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#260f29',coal='#6f1430',red='#d62a22',fire='#ff621c',gold='#ffbd29',lemon='#fff48c',white='#fffee7';
var blue='#153869',ice='#76f7ff';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.hook,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.end||a.cut||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b={at:v.gclk,ids:ids,hits:[],guards:[],group:e.i};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&(h.s==='burn'||h.s==='mark')){
      var st=M.activeStatus(c,w,ev,i,a.power[h.s]),hot=h.s==='burn';
      if(st){
        M.clasp(c,w,'st',h.s,hot?cinder:brand);
        w[hot?'cinder':'seam'].full=st.t;a[h.s].push(h.id);
      }
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    if(h.t==='shd'&&h.v>0)b.guards.push(h.id);
    if(a.big&&e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.guards.length&&e.t==='beat')c.sfx('guard');return;}
  if(!e.last){
    if(e.t==='beat')c.sfx(a.big&&e.i===2?'fireRoar':'punch');
    return;
  }
  c.boom(a.big?'boom':'punch').shake(a.big?.36:.2).stop(a.big?.07:.04);
  if(!v.calmN)c.light(b.hits[0].x/16-.5,b.hits[0].y/16-.5,32,fire,.62,.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sabo',big),{guest:'sabo',tier:big?5:4,own:1,
    motion:big?'세 갈래 불손을 모아 불용의 턱으로 물기':'불손을 뒤집어 가며 세 발톱으로 할퀴기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(gold).sfx('fire');
      var a=M.bindCast(c,'hook',read,{big:big,aim:c.ang,sign:c.dx<0?-1:1,x:c.ux*16+8,y:c.uy*16+4,
        plan:M.beatTimes(c.S),beats:c.S.beats,ids:[],taps:[],power:{},burn:[],mark:[],push:[]});
      c.S.eff.forEach(function(h){if(h.t==='status')a.power[h.s]=h.p;});
      c.who(false,function(x,y,j,u){a.ids.push(u.id);},c.S.n);
      M.windup(c,'back',.26,big?4:3);
      if(c.on||a.ids.length){
        c.fx('emberHook',{a:a,dur:c.e.dur+.5});
        c.fx('emberFurrow',{a:a,dur:c.e.dur+.77});
      }
    },cancel:M.cancelCast
  });
});
// 불꽃의 높이는 화상 피해가 들어올 때 다시 치솟는다. 어깨에 찍힌 세 줄은 불이 꺼져도 남는다.
function flame(g,x,y,z,t){
  place(g,x,y,0,z);
  var tip=Math.round(2*sin(t));
  poly(g,coal,[-5,-1,-5,-8,-3,-6,tip,-14,tip+3,-9,3,-6,5,-8,5,-1,2,1,-2,1]);
  poly(g,fire,[-4,-2,-4,-6,-2,-4,tip,-12,tip+2,-8,2,-4,4,-6,4,-2,2,0,-2,0]);
  poly(g,gold,[-3,-1,-3,-4,-1,-3,tip,-9,2,-4,2,-1,0,0]);
  box(g,white,-1,-3,2,3);g.restore();
}
function cinder(g,a,w,v,front,name,pose,step){
  var st=w.u.st.burn,t=v.calmN?0:st.acc,walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var z=v.calmN?.74:(.67+.32*hit+.16*(1-ramp(t/.36))+.07*sin(t*17))*(.64+.36*out(4*st.t/w.cinder.full));
  place(g,-5-walk-2*atk,-.5-walk+hit,.16*walk-.52*atk+.3*hit,z);
  flame(g,0,0,1,t*12);
  if(!M.compact(v))flame(g,4,0,.55+.13*sin(t*9),t*11+4);
  g.restore();
}
function brand(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var z=v.calmN?.85:(.63+.27*out(w.u.st.mark.t/w.seam.full*4))*(1+.34*hit);
  place(g,3+walk+atk-hit,-6+.5*walk-hit,.15*walk-.4*atk+.22*hit,z);
  for(var j=-1;j<=1;j++){
    var x=j*3,y=j===0?-1:0;
    poly(g,ink,[x-3,y-4,x,y-4,x+3,4,x,3]);
    poly(g,hit>.2?white:a.big?ice:lemon,[x-2,y-3,x,y-3,x+2,3,x,1]);
  }
  g.restore();
}
// 손등의 불길을 셋으로 갈라 각 마디에서 꺾는다. 손을 거둘 때 뾰족한 끝부터 안쪽으로 굽힌다.
function hook(g,x,y,r,z,fold,big,small){
  place(g,x,y,r,z);
  poly(g,coal,[-30,-11,-14,-7,-17,-14,-2,-9,6,-5,6,6,-5,10,-14,7,-25,12,-20,4,-32,1,-19,-2]);
  poly(g,fire,[-26,-9,-9,-4,-14,-11,2,-5,4,4,-3,8,-12,5,-22,10,-15,2,-27,1,-14,-1]);
  poly(g,gold,[-16,-4,-5,-2,-9,-6,7,0,-15,6,-10,2,-21,0,-13,0]);
  for(var j=-1;j<=1;j++){
    place(g,j===0?1:-4,j*5,j*(.39-.31*fold),1);
    poly(g,ink,[-6,0,0,-4,10,-4,16,0,9,4,1,3]);
    poly(g,red,[-5,0,0,-3,10,-3,14,0,8,3,0,2]);
    poly(g,gold,[-4,0,1,-2,10,-2,13,0,1,1]);
    place(g,10,0,-(j||1)*(.31+.62*fold),1);
    poly(g,coal,[-2,-4,7,-3,13,1,17,6,8,3,0,3,-3,1]);
    poly(g,big?ice:lemon,[-1,-3,7,-2,13,2,15,5,8,2,-1,2]);
    if(!small)poly(g,white,[0,-3,6,-2,12,1,6,0,0,0]);
    g.restore();g.restore();
  }
  g.restore();
}
// 용은 입을 벌린 채 떠올랐다가 마지막 타격에만 문다. 뿔, 눈썹과 아래턱은 따로 움직인다.
function jaws(g,x,y,s,z,bite,t,small){
  place(g,x,y,s*(.13+.23*bite),z);g.scale(s,1);
  var sway=Math.round(4*sin(t*19));
  poly(g,coal,[-4,4,-19,13,-15,5,-35,8,-26,0,-47,-7+sway,-23,-9,-39,-24,-13,-17,2,-9]);
  poly(g,red,[-6,3,-17,10,-11,2,-30,6,-20,-2,-42,-7+sway,-15,-7,-30,-20,-11,-14,3,-6]);
  poly(g,gold,[-9,2,-24,4,-16,-3,-34,-7+sway,-11,-5,-24,-15,-5,-9]);
  g.save();g.rotate(.82*(1-bite)+.02);
  poly(g,ink,[-8,1,6,2,21,3,31,-1,29,6,22,10,9,12,-6,8]);
  poly(g,fire,[-6,2,21,5,29,1,27,6,19,9,8,10,-4,7]);
  poly(g,lemon,[1,4,20,5,26,3,20,7,6,7]);
  poly(g,white,[13,4,14,-2,18,4,23,3,25,-4,27,2,22,5]);
  g.restore();
  g.save();g.rotate(-.32*(1-bite));
  poly(g,ink,[-13,2,-16,-9,-27,-24,-12,-21,-20,-32,3,-23,10,-16,10,-12,27,-14,34,-8,34,-2,30,1,11,1,1,-2]);
  poly(g,red,[-11,1,-14,-10,-23,-22,-8,-17,-16,-29,3,-21,9,-14,7,-9,27,-12,32,-8,32,-3,26,-2,0,-4]);
  poly(g,fire,[-10,-3,-12,-12,-19,-19,-4,-14,-12,-25,2,-19,8,-13,5,-7,27,-11,31,-7,30,-4,15,-3,0,-6]);
  poly(g,gold,[-12,-10,-23,-24,-5,-16,-6,-23,6,-15,2,-8,26,-11,29,-8,8,-5,-4,-8]);
  poly(g,coal,[-12,-15,6,-10,11,-8,3,-5,-4,-7]);
  poly(g,white,[-6,-12,6,-9,3,-7,-2,-8]);box(g,ice,1,-9,3,2);
  poly(g,blue,[-7,-17,-18,-35,-7,-27,-7,-32,3,-20,2,-15]);
  poly(g,ice,[-6,-18,-15,-32,-5,-24,-6,-28,2,-19,2,-16]);
  poly(g,white,[-9,-25,-14,-32,-6,-24,0,-18]);
  box(g,ink,25,-8,4,3);box(g,lemon,27,-10,3,2);
  poly(g,white,[8,-2,13,-2,11,4,16,-2,20,-2,18,4,24,-2,30,-2,25,8,22,0,8,0]);
  if(!small){
    stroke(g,18,-6,-10,-16+sway,-9,3,fire,lemon);
    stroke(g,24,-5,-8,-24-sway,14,2,lemon,white);
  }
  g.restore();g.restore();
}
function sweep(g,a,v,t,b,small){
  var ids=b?b.ids:a.ids,n=a.taps.length,i,h,w,pts=[],far;
  for(i=0;i<ids.length;i++){
    w=v.vu[ids[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    if(v.onScreen(w.x,w.y))pts.push({x:w.x*16+8,y:w.y*16+6});
    else if(!far)far=w;
  }
  var caster=M.visibleCaster(v,a);if(!caster)return;
  if(!pts.length){
    // 모두 화면 밖이면 시전자 손에서 뻗는 불길만 보인다. 피격과 낙인은 실제 위치에 남긴다.
    if(!v.onScreen(caster.x,caster.y)||!far&&(b||a.ids.length))return;
    var drive=v.calmN?.4:out((t-(n?a.plan[n-1]:0))/(a.plan[n]-(n?a.plan[n-1]:0)));
    var rad=far?Math.atan2(far.y-caster.y,far.x-caster.x):a.aim,arm=8+32*drive;
    var xx=a.x+Math.cos(rad)*arm,yy=a.y+sin(rad)*arm;
    if(a.big&&n===a.plan.length-1){
      place(g,xx,yy,rad,1);
      jaws(g,0,0,1,.68+.43*drive,drive,v.calmN?0:t,small);g.restore();
    }else hook(g,xx,yy,rad,(a.big?.92:.78),drive,a.big,small);
    return;
  }
  var s=a.sign,k=v.calmN?0:t;
  if(a.big&&n===a.plan.length-1){
    var u=v.calmN?.55:sat((t-a.beats[2])/(a.beats[3]-a.beats[2]));
    var dive=ramp((u-.55)/.45),aim=pts[0],x=a.x+(aim.x-a.x)*(.33+.67*dive),y=aim.y-4-32*sin(pi*u);
    var z=.45+.85*out(u*2);
    jaws(g,x-20*s*z,y,s,z,ramp((u-.85)/.15),k,small);
    return;
  }
  if(!a.big&&n===a.plan.length-1){
    // 끝 타격 직전에는 갈라진 손을 한데 모아 위에서 내려꽂는다.
    var fall=v.calmN?.7:out((t-a.plan[n-1])/(a.plan[n]-a.plan[n-1]));
    hook(g,pts[0].x-s*(14-6*fall),pts[0].y-37+14*fall,1.57-.33*s,1.18+.27*fall,.2,false,small);
    return;
  }
  var group=b?b.group+(a.beats[b.group]<=a.plan[n-1]+.001?1:0):0;
  var start=group?a.beats[group-1]:0,upper=group%2?-1:1;
  var pull=v.calmN?.36:sat((t-start)/(a.beats[group]-start));
  var close=v.calmN?.14:b?1-ramp((t-(a.plan[n-1]))/Math.max(.03,a.plan[n]-a.plan[n-1])):0;
  for(i=0;i<pts.length;i++){
    h=pts[i];
    var dx=h.x-a.x,dy=h.y-a.y,r=Math.atan2(dy,dx),d=Math.hypot(dx,dy)||1;
    var q=v.calmN?.4:out(pull*1.46),bow=upper*(8+3*i)*sin(pi*pull);
    var px=a.x+dx*q-dy/d*bow,py=a.y+dy*q+dx/d*bow;
    if(!small&&pull>.06)stroke(g,a.x,a.y,px,py,bow,6*(1-pull),red,gold);
    var scale=(a.big?.65:.58)+.13*close;
    hook(g,px-dx/d*16*scale,py-dy/d*16*scale,r+.34*upper*(1-pull),scale,close,a.big,small);
  }
}
function impact(g,a,v,b,d,small){
  var last=b===a.end,u=v.calmN?.35:sat(d/(last?.42:.125));
  if(u>=1)return;
  var q=out(u),s=a.sign;
  g.save();g.globalAlpha*=1-ramp((u-.36)/.64);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    if(last&&a.big&&!i)jaws(g,h.x-s*(24-5*q),h.y-7-8*q,s,1.3-.25*q,1,d,small);
    if(last&&!a.big&&!i){
      hook(g,h.x-s*(6+9*q),h.y-21+8*q,1.57-(.33+.46*q)*s,1.48-.62*ramp(u),ramp(1.8*u),false,small);
    }
    place(g,h.x,h.y,(a.taps.length%2?-.63:.64)*s,last?1.15:.75);
    for(var j=-1;j<=1;j++){
      var x=j*6,y=last?14:9;
      stroke(g,x-4,-y,x+2,y+5*q,6,6-3*u,coal,fire);
      stroke(g,x-4,-y,x+2,y+5*q,6,3-2*u,gold,white);
    }
    if(last&&!small)for(j=-1;j<=1;j+=2){
      flame(g,j*(7+10*q),-8*sin(pi*u),.76-u*.47,14*u+j);
    }
    g.restore();
  }
  for(i=0;i<b.guards.length;i++){
    w=v.vu[b.guards[i]];if(!w||w.gone||w.u.veil)continue;
    var gx=w.x*16+8-5*s,gy=w.y*16+5;
    stroke(g,gx,gy-8,gx,gy+9,8*s,5,blue,ice);
  }
  g.restore();
}
X.kind('emberHook',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var b=a.taps[a.taps.length-1],small=M.compactCast(v);
  if(!a.end)sweep(g,a,v,v.gclk-a.at,b,small);
  if(b)impact(g,a,v,b,v.gclk-b.at,small);
}});
// 밀어낸 거리만큼만 숯 자국이 늘어난다. 벽에 막히면 맞은 자리에서 불씨만 남는다.
X.kind('emberFurrow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  if(!a.end){
    if(!M.visibleCaster(v,a))return;
    var t=v.calmN?0:v.gclk-a.at;
    flame(g,a.x-7*a.sign,a.y+10,.83+.2*sin(14*t),14*t);
    return;
  }
  var u=v.calmN?.4:sat((v.gclk-a.end.at)/.73);
  g.save();g.globalAlpha*=1-ramp((u-.38)/.62);
  for(var i=0;i<a.end.hits.length;i++){
    var h=a.end.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var x=h.x,y=h.y+8;
    if(!a.big&&!i){
      // 손바닥이 닿은 곳에서 갈라진 지면은 다음 타격 없이 식는다.
      var grow=out(5*u);
      for(var side=-1;side<=1;side+=2){
        place(g,x,y,0,1);g.scale(side*grow,1);
        poly(g,ink,[0,-6,16,-2,25,-3,23,0,48,7,15,3,18,1,0,3]);
        poly(g,u<.4?fire:red,[0,-3,16,0,21,-1,20,1,35,5,17,2,19,0,0,1]);
        if(u<.5)stroke(g,1,-1,16,1,1,2,gold,lemon);
        g.restore();
      }
    }
    for(var j=-1;j<=1;j++)stroke(g,x-8,y+j*3,x+9,y+j*3-3,2,3,ink,fire);
  }
  for(i=0;i<a.push.length;i++){
    h=a.push[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var z=out(u*3);
    stroke(g,h.x,h.y,h.x+h.dx*z,h.y+h.dy*z,0,7,coal,gold);
  }
  g.restore();
}});
M.solo.sabo={floor:1,delay:.08,span:.72,
  scene:function(g,p){
    var a=p.hook;if(!a||a.cut||a.end)return;
    var z=.5+.12*sin(12*p.t);
    flame(g,a.x-11*a.sign,a.y-3,z,p.t*15);
  },
  draw:function(g,p,t,v){
    var a=p.hook;if(!a||a.cut||!a.end||v.sim.result)return;
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      for(var j=-1;j<=1;j+=2){
        var q=out(t),x=h.x+j*(4+12*q),y=h.y+7-12*sin(t*pi);
        place(g,x,y,j*(.5+t*3),1-.53*t);
        poly(g,coal,[-6,-3,1,-4,6,0,2,4,-5,2]);
        poly(g,fire,[-5,-2,1,-3,5,0,1,3,-4,2]);
        poly(g,lemon,[-4,-2,0,-3,4,0,-1,0]);g.restore();
      }
    }
  }
};
})(DS);
