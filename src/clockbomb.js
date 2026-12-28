// 로켓. 착지 때는 태엽만 열린다. 폭발과 화상은 예고가 아니라 매번 새로 맞은 적을 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15132b',black='#2c2942',iron='#555379',steel='#a7b8d5',white='#ffffe6';
var coal='#631c30',red='#f53428',flame='#ff730b',gold='#ffc327',sun='#fff392';
var sea='#12658c',blue='#09c2ea',cyan='#a7ffff',violet='#9532d5';
// 같은 묶음에 상태가 바뀌면 마지막 화상만 남긴다. 더 센 불이 남아 있을 때도 장비를 덮지 않는다.
function burning(c,w,events,i){
  var b=w.u.st.burn;
  if(!b||b.p!==c.timer.heat||b.t<=0||c.ally&&b.by!==c.u.id||w.u.dead)return;
  while(++i<events.length){
    var h=events[i];
    if(h.id===w.u.id&&(h.t==='cleanse'||h.s==='burn'&&(h.t==='status'||h.t==='statusEnd')))return;
  }
  return b;
}
function read(c,ev,i){
  var a=c.timer,v=c.V,e=ev[i],b={at:v.gclk,hits:[],group:e.i,main:e.t==='beat'};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||(e.ids||[]).indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys')
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(!e.last)continue;
    if(h.t==='status'&&h.s==='burn'&&burning(c,w,ev,i)){
      M.clasp(c,w,'st','burn',gauntlet);a.burns.push(h.id);
    }
    if(h.t==='gauge'&&h.v<0&&h.by===a.id)a.drain.push({id:h.id,v:h.v});
  }
  if(b.main)c.boom(e.last?'meteorHit':'boom');
  else c.sfx('emberPop');
  if(!b.hits.length||v.calmN)return;
  if(e.last)c.shake(a.big?.4:.3).stop(.056);
  else if(b.main)c.shake(.14);
  if(b.main)c.light(a.x,a.y,e.last?44:29,a.big?gold:flame,e.last?.62:.37,.23);
}
// 가장자리는 잘린 예고 칸들의 평균과 겨눈 자리가 다르다. 전투가 기억한 중심 칸을 우선한다.
function mark(c,e){
  var a=c.timer,sq=c.V.sim.sq;
  a.tiles=e.tiles;a.warn=e.dur;
  for(var i=0;i<sq.length;i++)if(sq[i].id===c.qid&&sq[i].c){
    a.x=sq[i].c[0];a.y=sq[i].c[1];break;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rocket',big),{guest:'rocket',own:1,tier:big?5:4,
    motion:big?'태엽을 풀어 열여섯 번 터뜨리기':'시계 폭탄을 던져 여덟 번 터뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(.32).castPose(big?cyan:gold).sfx('swoosh');
      M.windup(c,'back',.22,3);
      var a=M.bindCast(c,'timer',read,{big:big,s:c.dx<0?-1:1,source:c.v,
        ox:c.ux*16+8,oy:c.uy*16+6,x:Math.round(c.cx),y:Math.round(c.cy),fall:c.e.fall,
        heat:c.S.eff.find(function(h){return h.s==='burn';}).p,taps:[],burns:[],drain:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('clockThrow',{a:a,dur:c.e.dur+.87});
        c.fx('clockField',{a:a,dur:c.e.dur+1.21});
      }
    },mark:mark,cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function ember(g,x,y,r,k,big){
  place(g,x,y,r,k);
  poly(g,ink,[0,-15,4,-6,7,-8,8,2,4,7,-4,7,-8,1,-5,-9,-3,-4]);
  poly(g,big?flame:red,[0,-12,3,-3,6,-5,6,2,3,5,-3,5,-6,1,-5,-5,-2,-2]);
  poly(g,big?white:gold,[0,-6,3,1,1,5,-3,2]);g.restore();
}
// 뜨거워진 쇠장갑. 손을 뻗으면 불꽃이 손등 쪽으로 눕고 걸음마다 달궈진 조각이 흔들린다.
function gauntlet(g,a,w,v,front,name,pose,step){
  var still=v.calmN,q=M.wrist(w.cinder,name,still?'':pose),l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,push=l?sin(pi*sat(l.t)):0;
  var d=still?0:sin((v.gclk-a.end.at)*14),angle=-.5+q.angle+.27*walk-.57*hit;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=push*Math.atan2(sin(turn),cos(turn));
  }
  place(g,q.x,q.y,angle,(a.big?.54:.49)*q.z*(1+.14*push));
  poly(g,ink,[-4,-6,6,-7,11,-4,11,3,4,6,-4,5]);
  box(g,a.big?sea:iron,-3,-4,11,8);box(g,gold,-2,-5,3,9);box(g,red,5,-4,4,7);
  ember(g,7+push*3,-6,.56+.27*walk-.21*d-push*1.8,.85+.09*d+.12*hit,a.big);
  if(a.big&&!M.compact(v))ember(g,1,-7,.05-push,.51+.1*walk,false);
  g.restore();
}
function spark(g,x,y,r,k,col){
  place(g,x,y,r,k);
  poly(g,col,[0,-11,2,-3,9,0,2,3,0,11,-2,3,-9,0,-2,-3]);
  poly(g,white,[0,-7,1,-1,5,0,1,1,0,7,-1,1,-5,0,-1,-1]);g.restore();
}
// 회전하는 큰 황동 열쇠와 반대로 시계 바늘이 돌아간다. 심지 끝이 줄어들어도 착지 전에는 터지지 않는다.
function clock(g,big,q,small){
  var c=big?cyan:sun;
  if(big){
    place(g,0,0,pi*q*1.45,1);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      poly(g,ink,[8,0,12,-8,21,-9,18,-3,17,3,11,6]);
      poly(g,blue,[12,-1,14,-6,19,-7,16,-3,15,2,11,4]);
      poly(g,cyan,[13,0,18,-6,15,1]);
    }
    g.restore();
    box(g,ink,-3,-21,6,11);box(g,gold,-1.5,-20,3,9);
    var k=.12+.88*Math.abs(cos(q*pi*3));
    for(var s=-1;s<=1;s+=2){
      oval(g,4*s*k,-19,5*k,5,ink);oval(g,4*s*k,-19,4*k,4,gold);oval(g,4*s*k,-19,1.8*k,2,ink);
    }
  }
  var x=9+6*(1-q),y=-11-9*(1-q);
  g.beginPath();g.moveTo(7,-8);g.quadraticCurveTo(7,-19+6*q,x,y);
  g.lineWidth=3.4;g.strokeStyle=ink;g.stroke();g.lineWidth=1.5;g.strokeStyle=gold;g.stroke();
  spark(g,x,y,q*8,.62+.22*sin(q*16),big?blue:flame);
  oval(g,0,0,15,15,ink);oval(g,0,0,13.5,13.5,big?sea:iron);
  oval(g,-1,-1,12.5,12.5,big?blue:steel);oval(g,0,0,11,11,black);
  if(!small){
    place(g,0,0,q*pi,1);
    for(i=0;i<8;i++){
      g.rotate(pi/4);box(g,ink,-1.6,-13.5,3.2,3.2);box(g,white,-1.2,-13.2,1.8,1.8);
    }
    g.restore();
  }
  oval(g,0,0,9.1,9.1,big?gold:red);oval(g,0,0,7.3,7.3,ink);
  place(g,0,0,pi*(q*3-.6),1);
  box(g,c,-1,-7,2,8);box(g,white,-5,-1,6,2);g.restore();
  oval(g,0,0,2.4,2.4,big?blue:red);oval(g,-.4,-.5,1.1,1.1,white);
}
// 탄성으로 튀어 오르는 받침. 시전자가 움직여도 던진 물체는 처음 겨눈 칸까지 간다.
function spring(g,a,t){
  var q=out((t-.06)/.16)*(1-ramp((t-.25)/.18)),x=11+14*q;
  place(g,a.ox+5*a.s,a.oy-5,0,.81);g.scale(a.s,1);g.rotate(-.93+.31*q);
  box(g,ink,-9,-5,x+9,10);box(g,a.big?sea:iron,-8,-3,x+7,6);
  for(var i=0;i<4;i++){
    var b=-4+i*(x+2)/4;
    poly(g,i%2?gold:steel,[b,-4,b+3,-4,b+6,4,b+3,4]);
  }
  box(g,ink,x-4,-9,6,18);box(g,a.big?blue:red,x-3,-8,4,16);box(g,white,x,-7,1,12);g.restore();
}
function throwClock(g,v,a,t){
  var still=v.calmN,small=M.compact(v),q=still?.52:sat((t-.11)/(a.fall-.11));
  var tx=a.x*16+8,ty=a.y*16+5,x0=a.ox+10*a.s,y0=a.oy-13;
  var k=(a.big?1:.82)*(.77+.25*sin(q*pi)),head=y0+(ty-y0)*q-v.cam.y;
  var lift=Math.min(49,Math.max(0,head-k*31-2));
  var x=x0+(tx-x0)*q,y=y0+(ty-y0)*q-lift*4*q*(1-q);
  if(!still&&t<.43)spring(g,a,t);
  if(!small&&q>0&&q<1){
    for(var i=1;i<=4;i++){
      var j=Math.max(0,q-.06*i),px=x0+(tx-x0)*j,py=y0+(ty-y0)*j-lift*4*j*(1-j);
      oval(g,px,py,6-i,6-i,i%2?(a.big?blue:flame):white);
    }
  }
  place(g,x,y,a.s*(q*2-.4),k);clock(g,a.big,q,small);g.restore();
}
function star(g,r,c){
  g.beginPath();
  for(var i=0;i<16;i++){
    var a=i*pi/8,b=r*(i%2?.31:i%4?.74:1);
    g[i?'lineTo':'moveTo'](cos(a)*b,sin(a)*b);
  }
  g.closePath();g.fillStyle=c;g.fill();
}
// 네 차례의 큰 불꽃 사이에도 따로 맞는 탄이 있다. 연기는 뒤에 두고 앞에는 잠깐 튀는 불티만 둔다.
function blast(g,x,y,d,big,last,small,still){
  var u=still?.44:sat(d/(last?.69:.32)),r=(last?big?52:41:big?31:24)*out((u+.08)/.4);
  place(g,x,y,0,1);g.globalAlpha*=1-ramp((u-.41)/.59);
  for(var i=0;i<(small?5:8);i++){
    var ang=i*pi/4+.2,dx=r*.68*cos(ang),dy=r*(.55*sin(ang)-u*.57);
    oval(g,dx,dy,r*.42,r*.36,black);oval(g,dx,dy-2,r*.36,r*.32,iron);
    if(!small)oval(g,dx,dy-5,r*.25,r*.18,big?violet:steel);
  }
  g.rotate(-.2+.53*u);
  star(g,r*1.28,ink);star(g,r*1.19,big?blue:red);
  star(g,r*.97,big?cyan:flame);star(g,r*.77,gold);star(g,r*.54,white);g.restore();
}
// 바닥에 닿으면 네 날이 펼쳐져 실제 박자만큼 한 칸씩 돌고, 마지막엔 바닥이 갈라진다.
function rotor(g,a,v,x,y){
  var n=a.taps.length,b=a.taps[n-1],d=b?v.gclk-b.at:0;
  var step=pi*2/(a.big?16:8),still=v.calmN,k=still?1:out((v.gclk-a.at-a.fall+.04)/.19);
  place(g,x,y,0,k);g.scale(1,.68);
  oval(g,0,0,37,37,ink);oval(g,0,0,35,35,iron);oval(g,0,0,32,32,black);
  g.rotate(a.s*(n-(b&&!still?1-out(d/.11):0))*step);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    poly(g,ink,[17,-8,43,-6,47,0,43,6,17,8]);
    poly(g,a.big?blue:flame,[19,-6,41,-4,44,0,41,4,19,6]);
    poly(g,white,[29,-3,40,-3,42,0,30,0]);
    box(g,ink,23,-5,3,10);
  }
  oval(g,0,0,21,21,ink);oval(g,0,0,18,18,a.big?sea:coal);
  if(!M.compact(v))for(i=0;i<(a.big?16:8);i++){
    g.rotate(step);box(g,i<n?gold:ink,28,-2,6,4);
  }
  g.restore();
}
function cracks(g,a,x,y,d,still){
  var k=still?.77:out(d/.32),r=a.big?47:38;
  place(g,x,y,0,k);g.scale(1,.66);g.globalAlpha*=1-ramp((d-.6)/.51);
  oval(g,0,0,r*.68,r*.62,black);
  for(var j=0;j<9;j++){
    g.rotate(pi*2/9);var l=r*(.87+.21*(j%3));
    poly(g,ink,[9,-8,l*.67,0,l*.61,4,l,2,l*.56,9,l*.59,3,8,5]);
    poly(g,j%2?flame:a.big?blue:red,[17,-3,l*.61,1,l*.51,6,20,1]);
  }
  g.restore();
}
X.kind('clockField',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.tiles)return;
  var t=v.gclk-a.at,n=a.taps.length,x=a.x*16+8,y=a.y*16+9,small=M.compact(v),still=v.calmN;
  if(t<a.fall&&!n){
    var q=still?.5:sat(t/a.warn);
    oval(g,x,y,7+11*q,3+4*q,ink);
    if(!small)for(var j=0;j<a.tiles.length;j++){
      var z=a.tiles[j],dx=z[0]*16,dy=z[1]*16;
      box(g,ink,dx+2,dy+12,12,3);box(g,a.big?cyan:gold,dx+3,dy+13,10*q,1.4);
    }
    return;
  }
  if(a.end)cracks(g,a,x,y,v.gclk-a.end.at,still);
  else rotor(g,a,v,x,y);
  // 몰아 들어온 박자는 마지막 큰 폭발만 남긴다.
  for(var i=n-1;i>=0;i--){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>(b===a.end?.69:.32))break;
    if(!b.main)continue;
    var r=b===a.end?0:18,theta=b.group*pi*.5+.41;
    blast(g,x+a.s*r*cos(theta),y-3+r*.82*sin(theta),d,a.big,b===a.end,small,still);break;
  }
}});
X.kind('clockThrow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.tiles)return;
  var t=v.gclk-a.at,n=a.taps.length,small=M.compact(v),still=v.calmN;
  if(!n){if(t<a.fall)throwClock(g,v,a,t);return;}
  var b=a.taps[n-1],d=v.gclk-b.at;
  if(d<.17)for(var i=0;i<Math.min(small?5:10,b.hits.length);i++){
    var h=b.hits[i],q=still?.4:sat(d/.17),side=i%2?a.s:-a.s;
    spark(g,h.x+side*7*q,h.y-9*q,n+.8*q,(b.main?.94:.71)*(1-q),a.big?cyan:gold);
  }
  if(!a.end||d>.58||small)return;
  var u=sat(d/.58),x=a.x*16+8,y=a.y*16+7;
  for(i=0;i<12;i++){
    var theta=i*pi/6+.42,r=out(u)*(34+i%4*7),dx=cos(theta),dy=.61*sin(theta);
    var px=x+dx*r,py=y+dy*r-11*sin(pi*u);
    stroke(g,px-dx*19,py-dy*19,px,py,6*dx,5*(1-u),a.big?blue:red,white);
    spark(g,px,py,u*3,(1-u)*.89,i%2?gold:a.big?cyan:flame);
  }
}});
// 각성 때 깎인 게이지만큼 불붙은 톱니가 떨어진다. 화상의 잔불은 실제로 불이 남은 장비만 따른다.
M.solo.rocket={floor:1,delay:.07,span:1.01,
  scene:function(g,p){
    var a=p.timer;if(!a||a.cut||!a.source||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    if(!a.taps.length)return;
    var t=sat((p.t-p.mark)/.22);if(t>=1)return;
    var r=24+out(t)*20,x=a.x*16+8,y=a.y*16+9;
    for(var s=-1;s<=1;s+=2)stroke(g,x+s*r,y-5,x+s*(r+10),y+7,-s*9,6*(1-t),a.big?blue:red,white);
  },
  draw:function(g,p,t,v){
    var a=p.timer;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compact(v)&&!D.direction.finishPreview(v))return;
    var x=a.x*16+8,y=a.y*16+9,i;
    for(i=0;i<Math.min(8,a.drain.length);i++){
      var h=a.drain[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var u=sat(1.21*t-.028*i),s=(i%2?-1:1)*a.s,k=sin(pi*u),len=16-h.v*.67;
      var px=w.x*16+8+s*(9+u*len),py=w.y*16+7+u*22-k*36;
      place(g,px,py,s*u*6,k);
      poly(g,ink,[-6,-5,0,-3,6,-5,5,1,0,6,-5,1]);poly(g,blue,[-4,-3,0,-1,4,-3,4,0,0,4,-4,0]);
      poly(g,white,[-4,0,0,1,4,0,0,4]);g.restore();
    }
    for(i=0;i<Math.min(8,a.burns.length);i++){
      var z=v.vu[a.burns[i]],item=z&&M.worn(v,z,'cinder');if(!item||item.a!==a)continue;
      u=sat(t*1.39-.049*i);s=(i%2?1:-1)*a.s;
      var dx=z.x*16+8+(z.u.face<0?-6:6),dy=z.y*16+6;
      var f=out(u),lift=sin(pi*u);
      ember(g,x+(dx-x)*f+s*lift*14,y+(dy-y)*f-lift*15,s*(u-.4),.65*lift,true);
    }
  }
};
})(DS);
