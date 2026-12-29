// 여섯 연사에는 한 줌의 화살을 한꺼번에 걸고, 열두 연사에는 방패의 날을 바꿔 타며 다시 메긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#14152c',bark='#53313c',oak='#945535',wood='#e6974f',sun='#ffdf81';
var pine='#09403b',fern='#168257',green='#60d562',lime='#ceff70',mint='#82ffcd';
var steel='#466286',silver='#a9dcdf',white='#fffde7';
function read(c,ev,i){
  var a=c.leaf,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var pos=body(a,v),b={at:v.gclk,hits:[],guards:[],ids:ids,x:pos?pos.x:c.ux*16+8,y:pos?pos.y-5:c.uy*16+3};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&(h.s==='slow'||a.big&&h.s==='mark')){
      var mark=h.s==='mark',st=M.activeStatus(c,w,ev,i,mark?a.power:0);
      if(st){
        M.clasp(c,w,'st',h.s,mark?pin:bramble);
        w[mark?'seam':'snare'].full=st.t;
        a[h.s].push(h.id);
      }
    }
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+6;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.guards.push({id:h.id,x:x,y:y});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){
    if(b.guards.length&&e.t==='beat')c.sfx('guard');
    return;
  }
  if(e.last){
    c.boom('slash').shake(a.big?.25:.14).stop(a.big?.05:.025);
    if(!v.calmN)c.light(c.ux,c.uy,26,mint,.55,.19);
  }else if(a.taps.length%3===1)c.sfx('arrow');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('legolas',big),{guest:'legolas',own:1,tier:big?5:4,
    motion:big?'방패 날을 바꿔 타며 잎깃 화살 쏘기':'활시위 위아래로 잎깃 화살 놓기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.38).castPose(mint).sfx('arrow');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'leaf',read,{big:big,source:c.v,ids:[],span:c.e.dur,power:mark&&mark.p,
        s:c.cx===c.ux?c.u.face<0?-1:1:c.cx<c.ux?-1:1,plan:M.beatTimes(c.S),taps:[],slow:[],mark:[]});
      c.who(false,function(x,y,k,u){a.ids.push(u.id);},c.S.n);
      M.windup(c,'back',a.span+.12,big?10:2.7);
      if(c.windup){c.windup.dx=a.s;c.windup.dy=big?.29:0;a.ride=c.windup;}
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('leafTrack',{a:a,dur:a.span+.59});c.fx('leafNock',{a:a,dur:a.span+.69});
      }
    },cancel:M.cancelCast
  });
});
function vane(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,pine,[-8,-3,-3,-5,2,-3,6,1,1,3,-5,1]);
  poly(g,c,[-7,-3,-3,-4,2,-2,5,1,-2,-1,-4,0]);
  poly(g,white,[-5,-3,-2,-3,4,1,-1,-1]);g.restore();
}
// 둔화는 발을 디딜 때 당겨지는 줄기다. 표식은 어깨에 박힌 촉이 피격 때 파고든다.
function bramble(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,walk=calm?0:step===1?1:step===2?-1:0;
  var thrust=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var z=calm?1:.6+.4*out(w.u.st.slow.t/w.snare.full*5);
  place(g,-1,.15-walk*.53+hit*.7,-.13*walk+.2*thrust,z);
  var left=-7-2*walk-4*thrust,right=5-walk;
  stroke(g,left,0,right,-2,3,3,ink,fern);
  stroke(g,left,-2,right,1,-3,2.3,fern,lime);
  vane(g,left+.4,-1,.31*walk-.31,.55,green);
  if(!M.compact(v))vane(g,4,-.8,2.5+.3*walk,.37+hit*.2,mint);
  g.restore();
}
function pin(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,walk=calm?0:step===1?1:step===2?-1:0;
  var thrust=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var z=calm?1:.62+.38*out(w.u.st.mark.t/w.seam.full*4);
  place(g,-3.7+1.8*hit-.8*thrust,-5.7+.63*walk,.4+.32*thrust-.17*walk+.35*hit,z);
  poly(g,ink,[-6,-1,-3,-1,-4,-4,4,0,-4,4,-3,1,-6,1]);
  poly(g,sun,[-5,0,-2,-.8,-3,-2.5,3,0,-3,2.5,-2,.7]);
  vane(g,-4,0,.4*hit-.2,.62,lime);
  if(hit>.08){
    stroke(g,-4,-5*hit,4,5*hit,0,2.8,sun,white);
    stroke(g,5,-6*hit,-4,7*hit,0,3,lime,white);
  }
  g.restore();
}
function shield(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[-19,-4,-6,-7,9,-6,21,-1,16,3,1,7,-13,5,-21,1]);
  poly(g,steel,[-18,-2,-3,-5,9,-4,19,0,14,2,1,5,-11,4,-19,1]);
  poly(g,silver,[-19,0,-10,2,4,3,19,-1,14,2,1,5,-12,4]);
  poly(g,white,[-14,3,4,3,15,1,4,4]);
  poly(g,bark,[-19,-3,-5,-6,9,-5,19,-1,6,2,-11,1]);
  poly(g,oak,[-16,-3,-7,-5,8,-4,15,-1,4,1,-11,0]);
  poly(g,wood,[-17,-3,-10,-5,9,-4,-7,-3,-6,-2]);
  poly(g,pine,[-14,-1,-6,-4,7,-3,14,-1,6,0,1,-1,-7,0]);
  poly(g,lime,[-12,-2,-4,-3,13,-1,-3,-2]);
  if(!small){
    poly(g,sun,[-11,-5,-9,-5,-7,2,-9,2]);
    poly(g,sun,[8,-5,10,-5,7,2,5,2]);
    poly(g,white,[11,-2,20,-1,11,1,15,-1]);
  }
  g.restore();
}
// 방패와 활은 실제 시전 자세와 같은 좌표에서 움직인다. 이동 판정은 바꾸지 않는다.
function body(a,v){
  var w=M.visibleCaster(v,a);
  if(!w||!v.onScreen(w.x,w.y))return;
  var ride=!v.calmN&&w.skp===a.ride&&a.ride;
  return {x:w.x*16+8+(ride?ride.ox:0),y:w.y*16+8+(ride?ride.oy:0)};
}
X.kind('leafTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=body(a,v);if(!b)return;
  var small=M.compact(v),d=a.end?v.gclk-a.end.at:0;
  var t=v.calmN?.19:v.gclk-a.at,q=out(t/.27),k=v.calmN?0:sin(t*pi*3/a.span);
  var fade=1-ramp((d-.1)/.47);
  place(g,b.x,b.y+6,0,1);g.scale(a.s,1);g.globalAlpha*=fade;
  oval(g,-4,2,11+8*q,2.7,'rgba(14,20,32,.43)');
  if(a.big){
    var len=20*q+17;
    stroke(g,-len,-3-5*k,-9,6,8+5*k,3,pine,mint);
    if(!small)for(var i=0;i<3;i++){
      var u=(t*2.7+i/3)%1;
      vane(g,-20-18*u,2-11*sin(pi*u)+(i%2)*5,-5*u,.63-.3*u,i%2?lime:green);
    }
    shield(g,-5,2,.19*k-.1,.96+.13*q,small);
  }else{
    stroke(g,-6-10*q,2,8,0,3,2,pine,mint);
    vane(g,-8-8*q,-2,-.47-k,.69,green);
  }
  g.restore();
}});
// 시위를 당기면 위아래 줌통이 조금씩 돌아와 양 끝이 뒤로 젖는다.
function bow(g,a,b,draw,bank,small){
  place(g,b.x+6*a.s,b.y-5,a.s*bank,a.big?1.16:.94);g.scale(a.s,1);
  var pull=7+5*draw,tip=-4-2.4*draw;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-pull,0,tip,-19,0,1.3,mint,white);
    poly(g,ink,[-2,0,3,0,5,-7,tip+3,-16,tip+5,-23,tip,-19,tip-1,-15,0,-7]);
    poly(g,oak,[0,0,2,0,4,-7,tip+2,-16,tip+4,-20,tip+1,-17,tip+1,-15,1,-7]);
    poly(g,sun,[3,-6,4,-7,tip+2,-17,tip+1,-16]);
    poly(g,fern,[1,-4,6,-10,3,-10,tip+3,-16,2,-7]);
    poly(g,lime,[1,-4,6,-10,4,-9,3,-10,1,-10,3,-7]);
    if(!small){
      poly(g,white,[tip,-17,tip+4,-22,tip+3,-18]);
      if(a.big)vane(g,tip+1,-15,.57*draw,.75,mint);
    }
    g.restore();
  }
  poly(g,ink,[-2,-4,3,-4,3,4,-2,4]);
  poly(g,sun,[-1,-3,2,-3,1,3,-1,3]);g.restore();
}
function shaft(g,x,y,r,z,l,small,light){
  place(g,x,y,r,z);
  g.fillStyle=ink;g.fillRect(-l,-1.6,l,3.2);
  g.fillStyle=light?sun:wood;g.fillRect(-l+1,-.86,l-1,1.45);
  poly(g,ink,[-9,-4.6,3,0,-9,4.6,-7,0]);
  poly(g,silver,[-7.5,-3.1,1,0,-7.5,3.1,-5,0]);
  poly(g,white,[-7,-3,1,0,-5,0]);
  if(!small){
    poly(g,ink,[-l-2,-4.5,-l+6,-4,-l+11,0,-l+6,4,-l-2,4.5,-l,0]);
    poly(g,fern,[-l,4,-l+1,0,-l+10,0,-l+5,3]);
    poly(g,light?lime:mint,[-l,-3.5,-l+6,-3,-l+10,0,-l+2,0]);
    g.fillStyle=white;g.fillRect(-l+9,-1,2,2);
  }
  g.restore();
}
// 한 표적에 다음 화살이 닿기 전까지 남는 앞선 화살. 실제로 막힌 자리에는 반사각만 그린다.
function arrival(g,v,a,b,d,small){
  var last=a.end===b,u=v.calmN?.36:sat(d/(last?.47:.115)),q=out(u);
  if(u>=1)return;
  g.save();g.globalAlpha*=1-ramp((u-.46)/.54);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var r=Math.atan2(h.y-b.y,h.x-b.x),s=i%2?1:-1,x=h.x,y=h.y;
    place(g,x,y,r,1);
    if(!small||last){
      g.save();g.globalAlpha*=last?.94:.68;
      shaft(g,0,0,s*.075*(1-q),last?.88:.59,18+(last?12:4)*(1-q),small,last);
      g.restore();
    }
    var z=last?1.16-.63*u:.69-.31*u;
    place(g,0,0,-.32*s,z);
    poly(g,green,[-12,0,-3,-2,1,-10,2,-2,10,0,2,2,-1,10,-2,2]);
    poly(g,white,[-10,0,-2,-1,1,-8,1,-1,9,0,1,1,-1,8,-1,1]);
    g.restore();
    if(last&&!small){
      for(var j=-1;j<=1;j+=2){
        var dx=6+15*q,dy=(6+9*q)*j;
        stroke(g,0,0,dx,dy,-7*j,4*(1-u),fern,lime);
        vane(g,dx,dy,j*(.5+u*3),.58*(1-.53*u),j<0?mint:lime);
      }
    }
    g.restore();
  }
  for(i=0;i<b.guards.length;i++){
    h=b.guards[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    stroke(g,h.x-a.s*9,h.y+6,h.x-a.s*4,h.y-8,-10*a.s,4,steel,white);
    if(!small)shaft(g,h.x-a.s*(5+11*q),h.y+3+7*q,2.71*a.s,.65,16,true,false);
  }
  g.restore();
}
function flight(g,v,a,b,t,small){
  var n=a.taps.length,last=a.taps[n-1],ids=last?last.ids:a.ids;
  var prev=n?a.plan[n-1]:0,dt=a.plan[n]-prev,now=v.calmN?prev+dt*.19:t;
  var delay=Math.max(0,dt-.09),u=sat((now-prev-delay)/(dt-delay)),q=ramp(u);
  var draw=v.calmN?.68:delay&&now<prev+delay?ramp((now-prev)/delay):1-ramp(u*2.7);
  var bank=v.calmN?0:.19*sin(t*12)+(a.big?.17:-.09)*(1-draw);
  bow(g,a,b,draw,bank,small);
  var lane=n%3-1;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];if(!w||w.gone||w.u.veil||w.u.dead||!v.onScreen(w.x,w.y))continue;
    if(q<.18&&i!==0)continue;
    var x=b.x+a.s*(10-4*draw),y=b.y-5+lane*3;
    var dx=w.x*16+8-x,dy=w.y*16+6-y;
    var side=(i%2?1:-1)*(n%2?1:-1),arc=side*(a.big?13:6)*sin(q*pi);
    var len=Math.hypot(dx,dy)||1,px=x+dx*q-dy/len*arc,py=y+dy*q+dx/len*arc;
    var angle=Math.atan2(dy,dx)+side*.29*cos(q*pi);
    if(!small&&q>.09)stroke(g,x,y,px,py,arc*.72,4,green,white);
    var z=(a.big?.97:.87)*(small?.73:1);
    shaft(g,px,py,angle,z,Math.min(33,10+q*len),small||q<.64||q*len<13,a.big);
  }
}
X.kind('leafNock',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,b=body(a,v),n=a.taps.length,small=M.compact(v);
  if(b&&!a.end&&n<a.plan.length)flight(g,v,a,b,t,small);
  if(n)arrival(g,v,a,a.taps[n-1],v.gclk-a.taps[n-1].at,small);
}});
// 잔상은 미끄러진 경로를 짧게 따른다. 멈춘 다음에는 박힌 화살에서 흩어진 잎만 바닥으로 떨어진다.
M.solo.legolas={floor:1,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.leaf,w=a&&a.source;
    if(!w||!a.big||a.cut||a.end||w.u.dead||w.gone||w.u.veil||!a.ride||w.skp!==a.ride)return;
    var x=w.x*16+8+a.ride.ox,y=w.y*16+8+a.ride.oy;
    var q=out(p.t/.24),r=sin(p.t*6);
    for(var s=1;s<=2;s++){
      var dx=q*a.s*s*12,dy=s*(1+3*r);
      g.save();g.globalAlpha*=s===1?.31:.16;
      shield(g,x-dx-5*a.s,y+8-dy,.28*r,.74,true);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.leaf;if(!a||a.cut||!a.end||v.sim.result)return;
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var s=i%2?1:-1,u=out(t),y=h.y+9;
      stroke(g,h.x-10*u,y+2,h.x+14*u,y-3,1,3*(1-t),pine,lime);
      vane(g,h.x+s*(3+14*u),y-13*sin(pi*t),s*t*4,.67*(1-.38*t),i%2?lime:mint);
    }
  }
};
})(DS);
