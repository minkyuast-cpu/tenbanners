// 와이어가 잡아당기는 갈고리 날. 두 날 사이에 황동 날이 펴지면 회전이 점차 빨라진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat;
var ink='#0c1830',blue='#1c3a60',steel='#537ca4',silver='#b3e6ff',white='#fffef1',
    pine='#07595d',jade='#0ac69c',mint='#72ffd7',rust='#913b28',brass='#ef882a',gold='#ffe477';
function spot(w,n){return {id:w.u.id,x:w.x*16+8,y:w.y*16+5,n:n};}
function read(c,ev,i){
  var a=c.cable,e=ev[i],v=c.V,ids=e.ids||[];
  if(a.end||a.cut||e.id!==a.id||e.qid!==c.qid||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],guards:[],loss:[],x:0,y:0,n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id&&c.v)
      a.jump={x:c.v.x*16+8,y:c.v.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(!w.u.veil){
      if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)){
        var q=spot(w,h.v);b.hits.push(q);
        if(v.onScreen(w.x,w.y)){
          b.x+=q.x;b.y+=q.y;b.seen=(b.seen||0)+1;
        }
      }
      if(h.t==='shd'&&h.v>0)b.guards.push(spot(w,h.v));
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push(spot(w,-h.v));
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var st=M.activeStatus(c,w,ev,i,a.power);
      if(st){M.clasp(c,w,'st','mark',pin);w.seam.full=st.t;a.mark.push(h.id);}
    }
  }
  M.wearLinked(c,a.mark,'seam',grip);
  if(b.seen){b.x/=b.seen;b.y/=b.seen;}
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(e.last&&b.guards.length)c.sfx('guard');return;}
  if(e.last)c.boom('slash').shake(a.big?.39:.26).stop(a.big?.075:.05);
  else if(b.n%(a.big?5:4)===0)c.sfx(b.n%2?'sword':'whirl');
}
function cast(c){
  var big=!!c.S.wa,mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
  D.WI_FXH.con(c);c.dim(c.e.dur+.44).castPose(mint).sfx('swoosh');
  M.windup(c,'spin',c.e.dur,big?2.7:1.9);
  var a=M.bindCast(c,'cable',read,{big:big,power:mark.p,w:c.v,pose:c.windup,s:c.u.face<0?-1:1,
    taps:[],mark:[],plan:M.beatTimes(c.S)});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('wi_guest_ribawi',{a:a,L:0,dur:c.e.dur+.69});
  c.fx('wi_guest_ribawi',{a:a,L:1,dur:c.e.dur+.69});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ribawi',big),{guest:'ribawi',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'황동 날을 펴서 가속하고 줄을 되감기':'줄 끝의 두 날로 돌려 베고 건너뛰기'});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,d,c){
  poly(g,c,[x,y-d,x+1,y-1,x+d,y,x+1,y+1,x,y+d,x-1,y+1,x-d,y,x-1,y-1]);
}
function reel(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-3,-3,-5,3,-5,5,-3,5,3,3,5,-3,5,-5,3]);
  box(g,gold,-3,-3,6,6);
  box(g,blue,-2,-2,4,4);box(g,white,-1,-1,2,2);g.restore();
}
function pin(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var life=sat(w.u.st.mark.t/w.seam.full);
  place(g,-4+hit-push,-6-walk*.6,.22*walk-.55*push+.47*hit,1);
  g.globalAlpha*=ramp(life*5);
  stroke(g,0,-1,-3-4*push,4+walk+hit,3,3,pine,mint);
  poly(g,ink,[-2,-3,2,-3,2,1,-2,4,-3,0]);
  poly(g,a.big?gold:mint,[-1,-2,1,-2,1,0,-2,2,-1,0]);
  box(g,white,0,-2,1,1);
  if(a.big)box(g,brass,-2,3,2,1);
  g.restore();
}
function grip(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var x=h.x+1.5*push-hit,y=h.y+.66*walk+hit;
  if(!front){
    stroke(g,-4,-5,x,y,8+walk-5*push,2,blue,mint);
    reel(g,-4,-5-walk*.6,walk*.45+push*2-hit,.62);return;
  }
  place(g,x,y,h.angle-.77+.67*push+walk*.19-.75*hit,h.z);
  poly(g,ink,[-3,-1,6,-2,10,-5,9,0,6,1,-3,1]);
  poly(g,a.big?gold:mint,[0,-.5,6,-1,9,-4,7,0,0,.5]);
  box(g,white,3,-1,3,1);box(g,brass,-1,-2,1,4);
  if(push)stroke(g,2,-1,9+push*5,-5,3,2,pine,white);
  g.restore();
}
// 한쪽 끝은 황동 축에 물리고 다른 끝은 안으로 휘어 들어가는 갈고리.
function hook(g,hot,small){
  var shade=hot?rust:pine,body=hot?brass:jade,lit=hot?gold:mint;
  poly(g,ink,[-5,-4,3,-5,8,-2,14,-2,22,2,29,9,34,20,34,28,29,20,21,13,11,11,5,6,-5,5]);
  poly(g,shade,[-3,-3,3,-3,8,0,14,-1,22,4,29,11,32,21,21,12,11,10,4,4,-3,4]);
  poly(g,body,[1,-2,13,0,22,5,26,10,14,5,8,6]);
  poly(g,white,[8,0,15,-1,23,3,29,9,33,19,34,26,28,12,20,5]);
  poly(g,lit,[11,8,21,9,29,14,33,23,24,14,14,11]);
  if(!small){
    poly(g,blue,[7,0,14,2,18,5,10,4]);
    poly(g,white,[11,1,15,2,16,3,12,3]);
  }
  reel(g,0,0,.4,.84);
}
function rotor(g,b,a,t,age,small,still,hx,hy,front){
  var u=a.end?out(age/.36):0,close=a.end?ramp((age-.18)/.43):0;
  if(close>=1)return;
  var speed=a.big?7+t*2.3:11,turn=(still?.12:t*speed)+u*1.43;
  var z=(a.big?1.07:.91)*(b.seen===1?.78:1)*(1+.39*u)*(1-.78*close);
  var tilt=still?-.26:sin(t*6)*.37;
  if(!front){
    // 손에서 회전축까지 줄을 잡아당긴다. 줄 끝은 기울어진 궤도의 두 핀을 따라간다.
    var rx=sin(turn)*35*z,ry=-cos(turn)*35*z*(.71+.19*u);
    var tx=(rx*cos(tilt)-ry*sin(tilt))*a.s,ty=rx*sin(tilt)+ry*cos(tilt);
    stroke(g,hx,hy,b.x+tx,b.y+ty,-12+6*sin(t*10),3.4,blue,silver);
    if(!small)stroke(g,hx,hy,b.x-tx,b.y-ty,12-5*sin(t*12),3,ink,mint);
  }
  place(g,b.x,b.y,0,z);g.scale(a.s,1);
  g.globalAlpha*=1-close;
  g.rotate(tilt);
  g.scale(1,.71+.19*u);g.rotate(turn);
  for(var i=0;i<(a.big&&!small?4:2);i++){
    var hot=i>1,k=hot?out((t-.08)/.33):1;
    var theta=i%2*pi+(hot?pi/2:0);
    if(!k||front!==(cos(turn+theta+.46)<0))continue;
    place(g,0,0,theta,k);
    // 줄에 걸린 축은 먼저 움직이고 휘어진 날이 뒤따른다.
    if(!small){
      stroke(g,-38,11,0,-36,-28,8,hot?rust:pine,hot?brass:jade);
      stroke(g,-35,-19,19,-33,-16,3,hot?gold:mint,white);
      if(a.end){
        // 되감을 때 안쪽 날부터 반사가 번져 한 바퀴의 끝을 드러낸다.
        stroke(g,-38,7,13,-36,-33,(hot?14:17)*u,hot?brass:steel,hot?gold:silver);
        stroke(g,-36,7,13,-36,-38,8*u,white,hot?gold:mint);
      }
      glint(g,-36,-16,3+3*u,hot?gold:white);
    }
    place(g,0,-35,-.08+.22*u,1);
    hook(g,hot,small);g.restore();g.restore();
  }
  g.restore();
}
function contacts(g,a,b,age,small,still){
  var t=sat(age/(a.end?.39:.15)),k=out(t);
  if(t<1){
    g.save();g.globalAlpha*=1-t*t;
    b.guards.forEach(function(q){glint(g,q.x,q.y,4,silver);});
    b.hits.forEach(function(q,i){
      var dir=(i+(still?0:b.n))%2?1:-1,l=(a.end?18:10)+7*k;
      place(g,q.x,q.y,dir*(.55+.24*k),1);
      if(!small)stroke(g,-l-2,0,l,1,7,7*(1-t),pine,jade);
      stroke(g,-l,0,l,-2,7,4*(1-t),mint,white);
      if(a.end)stroke(g,-8,-11,7,14,-3,4*(1-t),a.big?brass:jade,white);
      if(!small)glint(g,l*.8,-3,4*(1-t),gold);
      g.restore();
    });
    g.restore();
  }
  // 빠진 게이지만큼 황동 이가 떨어진다. 0인 곳에는 생기지 않는다.
  if(!b.loss.length||age>=.54)return;
  var d=age/.54;
  b.loss.forEach(function(q){
    for(var j=0;j<(small?1:Math.ceil(q.n/10));j++){
      place(g,q.x+(j-1)*(3+12*d),q.y+26*d*d-9*sin(pi*d),j+.8+5*d,1-d*d);
      poly(g,rust,[-2,-4,2,-4,2,4,-2,4]);poly(g,gold,[-1,-3,1,-3,1,2,-1,2]);
      g.restore();
    }
  });
}
X.kind('wi_guest_ribawi',{L:1,draw:function(g,p,f,time,v,x,y){
  if(!p.a){
    place(g,x,y-6,p.still?0:f*2*pi*(p.dx||p.dy),.8);
    hook(g,p.up,p.lean);g.restore();return;
  }
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=still?.25:v.gclk-a.at;
  var b=a.taps[a.taps.length-1],age=b?still?.044:Math.max(0,v.gclk-b.at):0;
  var pose=!still&&a.pose&&w.skp===a.pose&&a.pose;
  var hx=w.x*16+8+(pose?pose.ox:0)+a.s*4,hy=w.y*16+6+(pose?pose.oy:0);
  var open=out(t/a.plan[0]),close=a.end?ramp((age-.13)/.47):0;
  if(close>=1)return;
  g.save();g.globalAlpha*=1-close;
  if(b&&b.seen)rotor(g,b,a,t,age,small,still,hx,hy,!!p.L);
  if(!p.L){
    if(!b||!b.seen){
      stroke(g,hx-a.s*15,hy+5,hx+a.s*(13+14*open),hy-7,11,5,pine,mint);
    }
    var j=a.jump;
    if(j&&!still&&age<.32){
      var k=out(age/.32),dx=j.x+(j.tx-j.x)*k,dy=j.y+(j.ty-j.y)*k;
      stroke(g,j.x,j.y+4,dx,dy+4,-16,10*(1-k),blue,jade);
      stroke(g,j.x,j.y+6,dx,dy+6,-16,5*(1-k),mint,white);
    }
  }else{
    reel(g,hx,hy,t*9,.98-.27*open);
    if(b)contacts(g,a,b,age,small,still);
    if(!b||!b.seen){
      place(g,hx,hy,0,1);g.scale(a.s,1);
      place(g,2+open*10,-4,-1.35+open*.9,.61);
      hook(g,a.big,small);g.restore();g.restore();
    }
  }
  g.restore();
}});
M.solo.ribawi={floor:1,delay:.075,span:.83,
  scene:function(g,p){
    var a=p.cable,w=a&&a.w;if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var k=1-ramp(p.t/a.plan[0]);
    if(k>0)stroke(g,p.x-14,p.y+7,p.x+14,p.y+7,-17,5*k,blue,silver);
  },
  draw:function(g,p,t,v){
    var a=p.cable,w=a&&M.visibleCaster(v,a),b=a&&a.end;
    if(!w||!b||!b.seen)return;
    var k=ramp(t/.95),x=w.x*16+8,y=w.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var dx=b.x+(x-b.x)*k+s*28*sin(k*pi),dy=b.y+(y-b.y)*k+s*(26-21*k)-11*sin(k*pi);
      stroke(g,x,y,dx,dy,s*28*(1-k),3,blue,s<0?gold:mint);
      place(g,dx,dy,s*(.74+pi*2*k),.83-.63*k);
      hook(g,s<0,false);g.restore();
    }
    reel(g,x,y,pi*k*5,1);
  }
};
})(DS);
