// 첫 타에 붙인 끈이 적을 따라간다. 적은 제자리에 두고 늘어난 끈과 패만 손으로 되감는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,stroke=P.stroke,place=P.place,oval=P.oval,poly=P.poly;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#2d1638',wine='#861649',rose='#df2c70',pink='#ff79b0',blush='#ffc0da',ivory='#fff9e7',red='#d72d44';
function read(c,ev,i){
  var a=c.resin,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,ids:ids,hits:[],blocked:0,loss:0};
  a.taps.push(b);a.last=b;
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.blocked++;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss-=h.v;
    if(a.big&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',knot);a.marked.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocked)c.sfx('guard');return;}
  if(!e.last){c.sfx(a.taps.length===1?'hook':'swoosh');return;}
  c.boom('whirl').shake(a.big?.43:.32).stop(a.big?.078:.06);
  if(c.calm)return;
  c.light(c.ux,c.uy,44,pink,.7,.4);
  c.fx('shock',{x:c.ux,y:c.uy,r0:8,r:a.big?52:39,w:3,c:pink,dust:wine,dur:.45});
  c.burst(c.ux,c.uy-.4,[rose,pink,ivory],a.big?14:9,{spd:82,up:50,life:.52,size:3});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hisoka',big),{guest:'hisoka',tier:big?5:4,own:1,
    motion:big?'패를 뒤집어 천을 짜고 세 번 당겨 매듭 묶기':'패 다섯 장을 펴고 늘어난 끈 되감기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.64).castPose(pink).sfx('swoosh');
      var mark=c.S.eff.find(function(e){return e.s==='mark';});
      var a=M.bindCast(c,'resin',read,{big:big,source:c.v,s:c.u.face<0?-1:1,span:c.e.dur,
        plan:M.beatTimes(c.S),power:mark&&mark.p,taps:[],marked:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.span,4);
      c.fx('resinSilk',{a:a,dur:a.span+.69});
      c.fx('resinFan',{a:a,dur:a.span+.71});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 패 가장자리와 접힌 모서리. 뒤집히면 대각선으로 박음질한 안감이 보인다.
function card(g,x,y,r,k,flip,dark,small){
  place(g,x,y,r,k);g.scale(.12+.88*Math.abs(flip),1);
  box(g,ink,-7,-10,14,20);box(g,blush,-6,-9,12,18);
  box(g,flip<0?wine:ivory,-6,-9,12,16);
  var c=flip<0?pink:dark?ink:red;
  poly(g,c,[0,-6,4,-1,0,5,-4,-1]);
  if(!small){
    box(g,c,-5,-8,2,2);box(g,c,3,4,2,2);
    poly(g,flip<0?ivory:blush,[1,-1,3,-1,0,3]);
    poly(g,rose,[6,-9,6,-5,2,-9]);
    if(flip<0){box(g,wine,-1,-3,2,4);box(g,ivory,-4,6,5,1);}
  }
  g.restore();
}
function visible(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
}
// 기본 끈은 한 번 길게 늘어난다. 각성은 두 올을 엇갈려 감고 타격마다 반대로 튕긴다.
X.kind('resinSilk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a),b=a.last;if(!u||!b||v.calmN)return;
  var t=v.gclk-b.at,end=a.end,returning=end?out(t/.34):0;
  if(end&&b.hits.length)recoil(g,a,u.x*16+8,u.y*16+8,t,M.compactCast(v));
  if(returning>=1)return;
  var ox=u.x*16+8,oy=u.y*16+7,small=M.compactCast(v),n=Math.min(b.ids.length,small?5:9);
  var pull=ramp((v.gclk-a.at-.35)/.6),kick=(1-ramp(t/.19))*sin(t*32);
  for(var i=0;i<n;i++){
    var id=b.ids[i],w=visible(v,id);if(!w)continue;
    var x=ox+(w.x*16+8-ox)*(1-returning),y=oy+(w.y*16+8-oy)*(1-returning);
    var s=(i+a.taps.length)%2?-1:1,slack=(19-15*pull+8*kick)*s;
    var width=end?8*(1-returning):4.5-2*pull;
    if(a.big){
      stroke(g,ox,oy,x,y,-slack-9*s,width+1.5,wine,rose);
      if(!small)stroke(g,ox,oy,x,y,-slack-9*s,width*.43,pink,blush);
    }
    stroke(g,ox,oy,x,y,slack,width+1.8,wine,rose);
    stroke(g,ox,oy,x,y,slack,width,pink,ivory);
    if(b.hits.indexOf(id)>=0){
      var z=1-ramp(t/.22);
      oval(g,x,y,3+4*z,2.2+z,wine);oval(g,x,y-.7,2.6+3*z,1.9+z,pink);
      if(z>0)stroke(g,x-9*z,y+7*s*z,x+10*z,y-7*s*z,0,5*z,rose,ivory);
    }
  }
}});
function recoil(g,a,ox,oy,dt,small){
  var j,r;
  // 끈이 되감겨 한 덩어리로 눌렸다가 양쪽으로 갈라진다.
  var fold=out(dt/.33),snap=ramp((dt-.31)/.36),r0=(a.big?19:16)*fold*(1-snap);
  if(r0>.2){
    place(g,ox,oy+3,.25*sin(14*dt),r0);
    g.scale(1.13+.31*sin(17*dt),.86-.26*sin(17*dt));
    oval(g,0,0,1.09,1.12,wine);oval(g,0,0,1,1,rose);
    oval(g,-.06,-.11,.91,.79,pink);oval(g,-.32,-.41,.32,.21,ivory);
    if(a.big)poly(g,blush,[-.86,.19,-.5,.42,.63,-.58,.91,-.28,.28,.52,-.36,.78]);
    g.restore();
  }
  // 마지막에 튕긴 끈은 바깥으로 비틀리며 가늘어진다. 각성은 두 겹이 반대로 풀린다.
  if(snap>0&&snap<1)for(j=0;j<4;j++){
    r=pi*(j+.5)/2+.26*snap;
    var len=15+(a.big?44:33)*out(snap),dx=cos(r)*len,dy=sin(r)*len,w=8*sin(pi*snap);
    stroke(g,ox+dx*snap,oy+dy*snap,ox+dx,oy+dy,12,w,rose,ivory);
    if(a.big&&!small)stroke(g,ox+dx*snap,oy+dy*snap,ox+dx,oy+dy,-13,w*.72,wine,pink);
  }
}
X.kind('resinFan',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var b=a.last,still=v.calmN,small=M.compactCast(v),n=small?3:5;
  var t=still?(a.big?.68:.32):v.gclk-a.at,ox=u.x*16+8,oy=u.y*16+6,dt=a.end?v.gclk-a.end.at:0;
  var spread=out(t/.28),turn=a.big?ramp((t-.3)/.35):0,wind=ramp((t-.46)/.34);
  var j,d,r,x,y;
  if(a.end&&dt>=.21)return;
  for(j=0;j<n;j++){
    d=j-(n-1)*.5;
    r=d*(.4+.11*turn)*spread;
    x=ox+sin(r)*(22+9*turn);y=oy-16-cos(r)*(12+8*spread)+2*wind;
    var w=b&&b.ids.length&&visible(v,b.ids[j%b.ids.length]);
    var q=still?0:ramp((t-a.plan[1]+.32-.018*j)/.244);
    if(w){
      x+=(w.x*16+8-x)*q;
      y+=(w.y*16+5-y)*q-9*sin(pi*q);
    }
    var scale=(.58+.4*spread)*(1-.6*q)*(a.end?1-ramp(dt/.21):1);
    if(q&&w&&!small)stroke(g,ox+d*13,oy-25,x,y,8*d,3*(1-ramp((q-.7)/.3)),rose,blush);
    card(g,x,y,r+(a.big?pi*turn:0)+a.s*pi*q,scale,cos(pi*turn),j%2,small);
  }
}});
// 표식이 붙은 어깨에만 접힌 천 조각이 남는다. 공격으로 팔이 나가면 한 올이 손을 따라 풀린다.
function knot(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var x=-5+atk-hit,y=-6+.6*walk+hit;
  var dx=x-6-1.8*walk+11*atk,dy=y+5+walk-5*hit-3*atk;
  stroke(g,x,y,dx,dy,3+walk,3,wine,pink);
  if(atk)stroke(g,x,y+1,6+3*atk,-3,7,2.6*atk,rose,blush);
  place(g,x,y,.23*walk+.38*atk-.6*hit,1-hit*.18);
  poly(g,ink,[-4,-3,0,-1,3,-3,3,2,0,1,-3,3]);
  poly(g,rose,[-3,-2,0,-.4,2,-2,2,1,0,.3,-2,2]);
  box(g,blush,-1,-1,2,2);g.restore();
}
M.solo.hisoka={floor:0,delay:.22,span:.72,
  scene:function(g,p){
    var a=p.resin,u=a&&a.source;
    if(!u||u.gone||u.u.dead||u.u.veil||a.cut||a.end)return;
    var h=1-ramp((p.t-.41)/.35);
    if(h)stroke(g,p.x+a.s*5,p.y-7,p.x,p.y-26,-a.s*8,4*h,rose,blush);
  },
  draw:function(g,p,t,v){
    var a=p.resin;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var ox=p.x,oy=p.y,travel=out(t),lift=sin(t*pi);
    for(var i=0;i<a.marked.length&&i<7;i++){
      var w=v.vu[a.marked[i]],r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var tx=w.x*16+8-(w.u.face<0?-5:5),ty=w.y*16+3;
      var x=ox+(tx-ox)*travel,y=oy+(ty-oy)*travel-18*lift;
      stroke(g,ox+(x-ox)*t,oy+(y-oy)*t,x,y,(i%2?-18:18)*lift,5*lift,wine,pink);
      card(g,x,y,(i%2?-1:1)*t*pi,.56*lift,-1,false,true);
    }
  }
};
})(DS);
