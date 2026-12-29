// 돌격 신호. 칼을 세워 색 연기를 쏘고, 칼끝을 따라 달린 군기가 마지막 칸에 꽂힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#131d30',slate='#3d5272',steel='#89c2d9',ice='#d4f8ff',snow='#ffffec',
    pine='#103e45',jade='#008562',leaf='#35d57b',lime='#ceff74',rust='#ae4521',
    coral='#ff5343',gold='#ffb838',sun='#fff09a';
// 5칸 밖으로 몰아가지 않는다. 맵 가장자리와 다음 박자의 예고가 바뀌는 경우를 함께 처리한다.
function lane(a,e){
  var r=e.tiles;if(!r||!r.length)return;
  var from=e.from||a.origin,t=r[r.length-1],x=from[0],y=from[1];
  a.x=x*16+8;a.y=y*16+8;a.angle=Math.atan2(t[1]-y,t[0]-x);
  a.len=16*Math.hypot(t[0]-x,t[1]-y);a.tx=t[0]*16+8;a.ty=t[1]*16+8;
}
function read(c,ev,i){
  var a=c.standard,e=ev[i],v=c.V,b={at:v.gclk,hits:[],major:e.t==='beat'};
  if(a.cut||a.end)return;
  lane(a,e);a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.v>0&&h.by===a.id)a.gifts.push({id:h.id,n:h.v});
      continue;
    }
    // 사이 타격은 명단이 없다. 이번 연타의 실제 피해만 세며, 보호막과 방어 약화는 따로 본다.
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(e.last&&h.t==='buff'&&h.s==='def')M.claspLoss(c,w,ev,i,split);
  }
  if(!M.visibleCaster(v,a))return;
  if(a.big&&a.taps.length===1)c.sfx('fallWhistle');
  if(!b.hits.length)return;
  if(e.last){
    c.boom('shout').shake(a.big?.39:.28).stop(a.big?.085:.059);
    if(!v.calmN)c.light(c.cx,c.cy,41,lime,.64,.42);
    if(!M.compactCast(v))c.flash(sun,.07).streak(a.big?8:5,a.angle,ice,.27,.19);
  }else if(a.sound!==b.at){
    a.sound=b.at;
    if(b.major)c.sfx('slash').shake(.1);
    else if(!M.compactCast(v))c.sfx('swoosh');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('erwin',big),{guest:'erwin',tier:big?5:4,own:1,
    motion:big?'바위를 가르고 돌격 깃발 꽂기':'신호탄을 올리고 칼끝으로 돌격 지시',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.46).castPose(leaf).sfx('gandalHorn');
      var from=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'standard',read,{big:big,plan:M.beatTimes(c.S),taps:[],gifts:[],source:c.v,origin:from,
        s:c.cx===from[0]?(c.u.face<0?-1:1):c.cx<from[0]?-1:1});
      lane(a,c.e);
      if(!a.len||!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.plan[0]*1.47,big?5:4);
      // 신호탄은 각자 연기가 흩어질 때까지만 그린다. 붐비는 화면에서도 칼과 행렬의 두 자리를 남긴다.
      if(!c.V.calmN){
        var shots=M.compactCast(c.V)?1:big?3:2;
        for(var i=0;i<shots&&c.V.skfx.length+2<X.CAP.fx&&c.sn+2<c.B.shapes;i++)
          c.fx('marchSignal',{a:a,index:i,dur:1+i*.062});
      }
      c.fx('marchLine',{a:a,dur:c.e.dur+.85});
      c.fx('marchBlade',{a:a,dur:c.e.dur+.93});
    },cancel:M.cancelCast
  });
});
// 가죽 끈이 끊어진 손방패. 보폭에 따라 흔들리고, 공격할 때는 칼과 함께 나간다.
function split(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose);
  var stride=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var gap=.45+1.3*hit+.9*push+(still?0:2.5*(1-out((v.gclk-a.end.at)/.4)));
  place(g,h.x+.95+.84*stride+1.34*push,h.y-1+stride*.48+hit,h.angle-.23+.33*stride-.42*push+hit*.27,h.z);
  poly(g,ink,[-4,-3,0,-4,1,-1,0,0,1,1,0,5,-3,3,-4,1]);
  poly(g,gold,[-3.4,-2.5,0,-3.3,.3,-1,-1,0,0,1,-.4,4,-2.5,2,-3.4,1]);
  poly(g,pine,[-2.5,-1.8,0,-2.5,-1.5,0,0,2,-.5,3,-2.5,1]);
  poly(g,leaf,[-2.5,-1.8,0,-2.5,-1.5,0,-2.5,1]);
  g.translate(gap,.6*gap);g.rotate(.2*gap);
  poly(g,ink,[0,-4,4,-3,4,1,3,3,0,5,1,1,0,0,1,-1]);
  poly(g,a.big?coral:gold,[1,-3,3.4,-2.5,3.4,1,1,3.5,1.9,1,.9,0,2,-1]);
  poly(g,slate,[2,-2,3,-1.8,2.7,1.4,2,2,2.5,-1]);
  g.restore();
}
// 바람에 벌어지는 두 갈래 천. 끝자락은 중심보다 한 박자 늦게 물결친다.
function pennon(g,t,big){
  var h=3*sin(t),k=4*sin(t-1.4);
  poly(g,ink,[1,-8,-12,h-10,-31,k-8,-24,k,-32,k+9,-12,h+8,1,8]);
  poly(g,gold,[0,-7,-12,h-9,-29,k-7,-22,k,-29,k+8,-12,h+7,0,7]);
  poly(g,pine,[0,-5,-12,h-7,-26,k-6,-20,k,-26,k+6,-12,h+5,0,5]);
  poly(g,jade,[0,-5,-12,h-7,-26,k-6,-20,k,-26,k+4,-12,h+1,0,3]);
  poly(g,leaf,[-1,-5,-12,h-7,-26,k-6,-14,h-4,-6,-2]);
  poly(g,sun,[-13,h-6,-9,h,-13,h+6,-9,h+6,-4,0,-9,h-6]);
  if(big)poly(g,snow,[-20,h-4,-17,h,-20,h+4,-17,h+4,-13,h,-17,h-4]);
}
function blade(g,big,small,glint){
  poly(g,ink,[-14,-2,-9,-4,6,-3,8,-5,39,-5,58,-9,47,2,37,4,4,4,-11,3]);
  poly(g,steel,[4,-3,39,-3,54,-7,45,1,36,3,4,3]);
  poly(g,big?jade:slate,[5,0,36,0,50,-5,45,0,35,2,5,2]);
  poly(g,snow,[5,-3,39,-3,54,-7,37,-1,5,-1]);
  poly(g,big?sun:ice,[5,2,36,2,45,0,51,-4,46,1,36,3,5,3]);
  if(big){
    poly(g,ink,[7,-3,12,-10,14,-7,28,-9,18,-3]);
    poly(g,gold,[8,-3,12,-8,14,-6,24,-8,17,-4]);
    poly(g,sun,[12,-8,14,-6,24,-8,13,-5]);
  }
  if(!small)for(var i=0;i<4;i++){
    var x=12+i*6;poly(g,slate,[x,-3,x+1,-3,x-1,0,x-2,0]);
  }
  g.fillStyle=rust;g.fillRect(-11,-2,14,4);
  g.fillStyle=gold;g.fillRect(-13,-2,3,4);g.fillRect(-7,-2,2,4);
  poly(g,ink,[-5,-11,4,-7,9,-11,7,-4,6,5,10,10,3,9,-6,13,0,4,0,-4]);
  poly(g,gold,[-3,-9,3,-6,7,-8,5,-3,5,6,8,8,2,7,-4,11,1,3,1,-4]);
  poly(g,sun,[-2,-8,3,-6,6,-7,4,-4,2,-4]);
  oval(g,2,0,4,4,pine);oval(g,2,0,3,3,big?coral:leaf);
  g.fillStyle=snow;g.fillRect(1,-2,2,2);
  if(glint>0)D.stellar.brush.spark(g,8+44*glint,-2-3*glint,5,snow,1);
}
// 빨강과 초록이 다른 높이에서 갈라진다. 연기 끝만 바람을 타고, 아래쪽은 천천히 흩어진다.
X.kind('marchSignal',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,i=p.index,small=M.compactCast(v);
  if(v.calmN||small&&i||!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at;
  var start=t-i*.062;if(start<0)return;
  var k=sat(start/.39),n=small?7:13,u=1-ramp((start-.37)/.54);
  if(u<=0)return;
  var red=i===1;
  var alpha=g.globalAlpha*u;g.save();
  for(var j=0;j<=n;j++){
    var q=j/n*k,d=start-.39*q;
    var x=a.x+a.s*((43-30*i)*q*q+sin(q*9+3*i)*d*4+8*d-5);
    var y=a.y-10-q*(47-i*5)-5*sin(pi*q)-d*7,r=(1+3*d)*(2+sin(q*17));
    g.globalAlpha=alpha*(.87-.43*d);
    g.fillStyle=red?rust:jade;g.fillRect(Math.round(x-r),Math.round(y-r),2*r,2*r+1);
    g.fillStyle=red?coral:leaf;g.fillRect(Math.round(x-.7*r),Math.round(y-r),1.5*r,1.46*r);
    g.fillStyle=red?sun:lime;g.fillRect(Math.round(x-.3*r),Math.round(y-r),.9*r,.73*r);
  }
  if(k<1){
    g.globalAlpha=alpha;
    D.stellar.brush.spark(g,x,y,10,red?coral:leaf,1);
    D.stellar.brush.spark(g,x,y,6,snow,1);
  }
  g.restore();
}});
// 적의 눈앞을 가리지 않도록 달리는 발자국과 깃창은 뒷겹에 놓는다.
function rank(g,d,y,phase,big,small){
  var s=y>0?1:-1;
  for(var i=0;i<(small?1:big?3:2);i++){
    var x=d-18*i,h=y+s*(i*3+2*sin(phase+i));
    if(x<0)continue;
    place(g,x,h,-s*.08,i?.84:1);
    stroke(g,-43,0,1,0,-s*2,5,jade,leaf);
    g.fillStyle=ink;g.fillRect(-34,-1.5,29,3);
    g.fillStyle=gold;g.fillRect(-33,-.8,26,1.4);
    poly(g,ink,[-13,-5,2,0,-13,5,-11,0]);
    poly(g,ice,[-11,-3,0,0,-11,3,-9,0]);
    poly(g,steel,[-9,0,0,0,-11,3]);
    poly(g,i===1?coral:lime,[-12,-2,-18,-5,-29,-4,-21,-2,-27,3,-15,2]);
    g.fillStyle=sun;g.fillRect(-16,-2,2,4);
    g.restore();
  }
}
X.kind('marchLine',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,small=M.compactCast(v),still=v.calmN;
  var n=a.taps.length,b=a.taps[n-1],age=a.end?v.gclk-a.end.at:0;
  if(age>.78||still&&a.end)return;
  place(g,a.x,a.y+6,a.angle,1);
  g.globalAlpha*=1-ramp((age-.18)/.6);
  var q=still?1:sat(t/a.plan[a.plan.length-1]),d=a.len*q;
  for(var s=-1;s<=1;s+=2){
    var y=s*(a.big?11:9)-(s<0?3:0);
    stroke(g,-7,y*.5,d+5,y,y*.49,4,pine,leaf);
    if(!small)for(var j=0;j<10;j++){
      var x=j*9;
      if(x>d)break;
      place(g,x,y+(j%2?1:-1)*2,.15*s,1);
      g.fillStyle=ink;g.fillRect(-3,-1.5,2,3);g.fillRect(.2,-2,4,3.8);
      g.fillStyle=gold;g.fillRect(.5,-1,3.5,1);g.restore();
    }
    if(!still){
      var lead=(q+.57*q*(1-q))*a.len+(s>0?8:2)+10*sat(age/.22);
      var jab=b?4*(1-ramp((v.gclk-b.at)/.118)):0;
      // 뒷줄에는 원래 달리던 병사를 둔다. 창줄보다 반걸음 늦게 딛고 칼끝 뒤에서 멈춘다.
      if(!small){
        var step=t*17+s,run=lead-19-7*sat(age/.22);
        place(g,run,y+(s<0?-2:12)-1.7*Math.abs(sin(step)),0,a.big?.53:.44);
        D.ultfx.scout(g,sin(step)>0?1:0,.94,pine);g.restore();
      }
      rank(g,lead+jab,y+s*2,t*25,a.big,small);
    }
  }
  g.restore();
}});
// 각성은 돌이 먼저 날아든다. 칼이 닿은 돌부터 양쪽으로 갈라져 날아간다.
function boulders(g,a,t,v,small){
  for(var i=1;i<a.plan.length;i+=2){
    var b=a.taps[i],q=b?1:sat(1-(a.plan[i]-t)/.36),z=b?sat((v.gclk-b.at)/.4):0;
    if(!q||z>=1||small&&i!==a.plan.length-1)continue;
    var side=i%4===1?-1:1,d=a.len*(.33+i*.067)+41*(1-q);
    var x=a.x+cos(a.angle)*d-sin(a.angle)*side*15;
    var y=a.y+sin(a.angle)*d+cos(a.angle)*side*15-7-22*(1-q);
    var size=(i===a.plan.length-1?1.15:.77)*(.56+.44*q);
    if(!b)stroke(g,x+cos(a.angle)*34,y+sin(a.angle)*34-10,x,y,0,7,slate,ice);
    else if(!small){
      for(var j=0;j<4;j++){
        var spin=1.52*j+i,dx=cos(spin)*23*z,dy=sin(spin)*20*z+18*z*z;
        place(g,x+dx,y+dy,spin+z*6,1-z);
        poly(g,ink,[-3,-3,3,-1,1,3,-3,1]);
        poly(g,j%2?gold:'#e2b797',[-3,-3,3,-1,-2,0]);g.restore();
      }
    }
    for(var s=-1;s<=1;s+=2){
      place(g,x+s*(16*z+2*out(z)),y+29*z*z-(s>0?21:9)*z,.71*q+s*3*z,size*(1-.58*z));
      g.scale(s,1);g.globalAlpha*=1-z*z;
      poly(g,ink,[0,-11,7,-9,11,-2,10,5,4,10,0,11,2,3,-1,-1,2,-5]);
      poly(g,slate,[1,-9,6,-7,10,-2,8,5,4,8,1,9,3,3,0,-1,3,-5]);
      poly(g,'#92726b',[1,-9,6,-7,10,-2,5,0,3,4,0,-1,3,-5]);
      poly(g,'#e2b797',[1,-9,6,-7,9,-3,6,-5,3,-5]);
      if(z)poly(g,sun,[0,-10,3,-5,0,-1,3,3,0,11,1,4,-1,-1,1,-5]);
      g.restore();
    }
  }
}
function flash(g,a,b,n,v,age){
  var q=sat(age/(a.end?.34:.14));
  if(q>=1)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];
    if(!w||w.gone||w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+6,z=1-q*q;
    place(g,x,y,a.angle+((n+j)%2?-.64:.64),z);
    var d=(a.end?22:b.major?15:10);
    stroke(g,-d,0,d,0,-1,4.4,jade,snow);
    poly(g,a.end?sun:lime,[-6,0,-1,-1,0,-7,1,-1,7,0,1,1,0,7,-1,1]);
    g.restore();
  }
}
// 게이지가 실제로 오른 아군에게만 금빛 매듭을 돌려보낸다.
function relay(g,a,v,age){
  if(age>.79)return;
  var q=ramp(age/.51);
  for(var i=0;i<a.gifts.length;i++){
    var b=a.gifts[i],w=v.vu[b.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var x=a.x+(w.x*16+8-a.x)*q,y=a.y-18+(w.y*16+7-a.y)*q-13*sin(q*pi);
    var r=(.65+b.n/60)*(1-ramp((age-.54)/.25));
    if(q<1)stroke(g,a.x,a.y-18,x,y,10,3,gold,sun);
    place(g,x,y,0,r);
    poly(g,ink,[-7,4,0,-4,7,4,0,1]);poly(g,sun,[-6,3,0,-3,6,3,0,0]);
    g.restore();
  }
}
X.kind('marchBlade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compactCast(v);
  var age=b?v.gclk-b.at:0;
  if(a.end&&age>(still?.15:.82))return;
  if(a.big&&!still)boulders(g,a,t,v,small);
  var go=still?1:ramp((t/a.plan[0]-.48)/.58),kick=!still&&b?1-ramp(age/(a.end?.29:.14)):0;
  var back=!still&&a.end?ramp((age-.18)/.47):0;
  var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+3+(w.skp?w.skp.oy:0);
  var reach=4+5*go+5*kick,rot=Math.atan2(sin(a.angle),cos(a.angle)*a.s);
  var dir=-1.47+(rot+1.34)*go+(n%2?-.19:.17)*kick-back*1.17;
  var z=(small?.68:a.big?1.04:.91)*(1-.64*back)*(still?1:.52+.48*out(t*9));
  if(back<1){
    place(g,x+a.s*reach,y-8-4*go+back*5,0,z);g.scale(a.s,1);
    g.globalAlpha*=1-back;
    place(g,-4,-5,.06+.15*kick-.34*back,a.big?1.17:1);
    pennon(g,still?0:t*14,a.big);g.restore();
    g.rotate(dir);blade(g,a.big,small,still?0:1-kick);g.restore();
  }
  if(b&&!still)flash(g,a,b,n,v,age);
  if(a.end&&!still)relay(g,a,v,age);
}});
// 깃창이 달린 줄의 끝에만 꽂는다. 추가 타격 없이 바닥에 박힌 쇠끝의 떨림만 잦아든다.
M.solo.erwin={floor:0,delay:.04,span:.96,
  scene:function(g,p){
    var a=p.standard,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    place(g,p.x,p.y+3,p.a,1);
    var d=p.len*(.17+.83*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,-7,s*8,d,s*5,s*17*(1-p.h),2+2*p.pulse,jade,sun);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.standard;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var q=ramp(t/.27),bounce=sin(21*t)*(1-q*.87),back=ramp((t-.72)/.28);
    place(g,a.tx,a.ty+6,0,1);g.scale(a.s,1);
    oval(g,0,0,13*q,3*q,'#15152d88');
    g.translate(0,-20*(1-q)+6*back);g.rotate(.16+.24*bounce);
    g.fillStyle=ink;g.fillRect(-2,-42,4,43);g.fillStyle=gold;g.fillRect(-1,-42,2,43);
    place(g,-1,-30,.02,1.15-.44*back);pennon(g,t*12,true);g.restore();
    poly(g,ink,[-5,-39,0,-53,5,-39,0,-36]);poly(g,gold,[-4,-39,0,-50,4,-39,0,-37]);
    poly(g,sun,[0,-50,0,-37,-4,-39]);g.restore();
  }
};
})(DS);
