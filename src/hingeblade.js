// 마디 칼은 두 차례 휘고, 각성하면 맞물린 두 톱날 사이에서 붉은 빛이 나간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#1c1229',slate='#62759b',ice='#afddff',white='#fffff1',
    bone='#ffe9be',brass='#c7844b',gold='#ffb03c',sun='#fff994',
    plum='#750f36',red='#df173b',hot='#ff5538',peach='#ffb57a';
function beat(c,ev,i){
  var b=M.readVolley(c,ev,i,null,latch),a=c.hinge;
  if(!b||!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  if(a.end){
    c.boom(a.big?'fireRoar':'slash').shake(a.big?.45:.3).stop(a.big?.07:.045);
    if(a.big)c.light(c.cx,c.cy,48,hot,.8,.35).wash('#3a0a08',.1,.6);
    if(!c.calm)c.lunge(a.dx,a.dy);
  }else if(b.main){
    c.sfx('slash').shake(.14);
    M.windup(c,'back',a.big?.18:.11,3.4);
  }else if(a.taps.length%a.pieces===1)c.sfx('whirl');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('renji',big),{guest:'renji',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 번 물고 턱 사이로 붉은 빛 쏘기':'마디 칼을 위아래로 두 번 뻗기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(red).sfx('swoosh').light(c.ux,c.uy,26,red,.5,.28);
      var a=M.bindVolley(c,'hinge',big,beat),o=c.e.from||[c.ux,c.uy],z=a.tiles[a.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1],n=Math.hypot(dx,dy);
      a.dx=n?dx/n:c.dx;a.dy=n?dy/n:c.dy;a.s=a.dx<0?-1:1;
      a.angle=Math.atan2(a.dy,Math.abs(a.dx));a.len=n*16;
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],4);
      c.fx('hingeRail',{a:a,L:0,dur:c.e.dur+.72});
      c.fx('hingeRail',{a:a,dur:c.e.dur+.72});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function pin(g,c){
  box(g,ink,-3,-2,6,4);box(g,ink,-2,-3,4,6);
  box(g,c,-2,-2,4,4);box(g,white,-2,-2,2,1);box(g,plum,-1,0,2,1);
}
// 살에 닿은 두 톱니는 달릴 때 흔들리고 치려고 팔을 들면 벌어진다. 맞는 순간 뒤쪽 못이 잠긴다.
function clamp(g,k){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.23+.47*k),1);g.scale(1,s);
    poly(g,ink,[-2,0,0,-4,5,-4,8,-2,6,2,5,-1,1,-1]);
    poly(g,bone,[-1,-1,1,-3,5,-3,7,-2,6,0,5,-2,2,-2]);g.restore();
  }
  pin(g,hot);
}
function latch(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var jab=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var q=sat(w.u.st.mark.t);
  place(g,-5.1-jab+hit,-4.25+.7*walk-.6*hit,-.32+.32*walk+.46*jab,.57+.16*q);
  stroke(g,0,0,-4-jab*3,5+walk,2+walk,2.8,plum,red);
  clamp(g,.2+.8*jab-.4*hit+.6*(1-q));
  if(hit)box(g,white,-1,-1,2,2);
  g.restore();
}
// 한 마디에 축 하나와 접히는 날 하나. 뼈로 바뀌면 반대쪽에 짧은 갈비가 더 붙는다.
function plate(g,len,big,tall,small){
  box(g,ink,0,-3,len+1,6);box(g,red,0,-2,len,4);box(g,peach,0,-2,len,1);
  var h=tall?14:10;
  poly(g,ink,[-2,2,-4,-5,-3,-h,2,-h+3,2,-h+5,7,-4,6,3,1,6,-2,6]);
  poly(g,big?brass:slate,[-1,2,-3,-4,-2,-h+2,1,-h+4,1,-h+6,6,-4,5,2,0,5,-1,4]);
  poly(g,big?bone:ice,[-2,-4,-2,-h+2,1,-h+4,1,-h+6,6,-4,3,-1,0,-3]);
  poly(g,white,[-2,-h+2,1,-h+4,1,-h+6,6,-4,2,-5,0,-h+5]);
  if(big){
    poly(g,ink,[-1,3,6,2,6,6,1,11,-2,12,1,6]);
    poly(g,bone,[1,4,5,4,5,6,0,10,2,6]);
  }
  if(!small)pin(g,big?red:gold);
}
// 위아래로 갈라지는 쇠턱은 한 축을 쓴다. 긴 윗니와 아랫니는 닫힐 때 엇갈린다.
function jaw(g,open,small,charge){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.055+open*(s<0?.46:.67)),1);g.scale(1,-s);
    var l=s<0?34:30;
    poly(g,ink,[-9,1,-13,-9,-8,-8,-14,-19,-4,-15,0,-16,9,-12,17,-12,22,-9,l,-7,l+3,-2,l+2,1,13,1,2,5]);
    poly(g,brass,[-7,0,-10,-7,-5,-5,-11,-16,-4,-13,0,-14,8,-10,16,-10,21,-7,l-1,-6,l+1,-1,12,-1,2,3]);
    poly(g,bone,[-10,-16,-2,-11,0,-13,8,-9,16,-9,21,-7,l-1,-6,l,-3,20,-4,15,-6,10,-3,0,-5]);
    poly(g,white,[-2,-11,0,-13,8,-9,16,-9,22,-7,9,-8]);
    poly(g,ink,[2,-8,13,-6,8,-2,2,-2,-1,-4]);
    poly(g,charge>.45?sun:red,[1,-6,10,-5,6,-3,2,-3]);
    for(var i=0;i<3;i++){
      var x=l-6-i*8,h=i?4:8;
      poly(g,ink,[x-2,-2,x+5,-2,x+2,h,x,h+1]);
      poly(g,white,[x-1,-2,x+4,-2,x+1,h-1]);
    }
    if(!small){box(g,ink,17,-6,2,3);box(g,white,l-6,-6,5,1);}
    g.restore();
  }
  box(g,ink,-6,-4,12,8);box(g,ink,-4,-6,8,12);box(g,brass,-4,-4,8,8);pin(g,hot);
}
function flash(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.25,-.15,0,-1,.17,-.2,1,0,.22,.13,0,1,-.16,.2]);
  box(g,white,-.15,-.15,.3,.3);g.restore();
}
function visible(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);
}
// 발밑의 홈은 정말 밀린 거리만 남긴다. 막은 칸에서는 푸른 쇳소리만 튄다.
function ground(g,a,b,d,small,v){
  if(!b)return;
  var u=out(d/.23);
  for(var i=0;i<b.push.length;i++){
    var h=b.push[i];if(!visible(v,h.id))continue;
    for(var s=-1;s<=1;s+=2){
      var x=h.x-s*a.dy*3,y=h.y+s*a.dx*3;
      stroke(g,x,y,x+h.dx*u,y+h.dy*u,s*3,4,plum,hot);
    }
  }
  if(u===1)return;
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];if(visible(v,h.id))flash(g,h.x,h.y-4,9*(1-u),ice);
  }
}
function beam(g,x,l,d,small){
  var k=1-ramp((d-.13)/.29);
  if(!k)return;
  place(g,x,0,0,1);g.scale(1,k);
  var len=l+4-x;
  poly(g,plum,[0,-6,len,-12,len+10,0,len,12,0,6]);
  poly(g,red,[0,-4,len,-10,len+8,0,len,10,0,4]);
  poly(g,hot,[0,-3,len,-7,len+6,0,len,7,0,3]);
  poly(g,sun,[0,-2,len,-4,len+3,0,len,4,0,2]);
  box(g,white,0,-1,len+1,2);
  if(!small)for(var s=-1;s<=1;s+=2){
    var z=out(d/.26);
    stroke(g,3,s*6,len*z,s*(11+9*z),s*9,4,red,peach);
    stroke(g,len,s*4,len+8*z,s*21*z,s*6,5,red,white);
  }
  flash(g,len,0,13,sun);g.restore();
}
// 첫 물림 뒤에 고리를 접었다 펴서 아랫길로 보낸다. 두 번째 물림 뒤에는 턱이 뒤로 물러나 포구가 된다.
X.kind('hingeRail',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1],last=!!a.end;
  var t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  if(last&&d>(a.big?.65:.49))return;
  if(still){t=a.times[0];d=.04;}
  var fade=last?ramp((d-.14)/(a.big?.51:.35)):0;
  g.save();g.globalAlpha*=1-fade;
  if(!p.L){ground(g,a,b,d,small,v);g.restore();return;}
  var one=a.times[a.pieces-1],two=a.times[2*a.pieces-1];
  var side=still?-1:-1+2*ramp((t-one)/(a.times[a.pieces]-one));
  var fold=still?0:sin(pi*sat((t-one)/(a.times[a.pieces]-one)));
  var go=out(t/a.times[0]),bite=b?1-ramp(d/.1):0;
  var load=a.big?(last?1:ramp((t-two)/(a.times[2*a.pieces]-two))):0;
  var recoil=last?out(d/.13):0;
  var top=(a.big?1.22:1)*(1-.37*fade),full=Math.max(8,a.len-(a.big?29:6));
  var reach=(8+(full-8)*go-11*fold)*(1-.62*load)*(1-.7*fade);
  var dx=Math.max(6,reach+(last&&a.big?-6*recoil:3*bite));
  var lift=side*((1-go)*19+15*fold+5*(1-bite))*(1-load);
  var count=Math.max(2,Math.round(full/(small?12:8))),x=4,y=0,i;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.rotate(a.angle);
  if(!small){
    stroke(g,0,3,dx+8,lift,side*(31-12*go),7,plum,red);
    stroke(g,0,4,dx+4,lift,side*(43-19*go),2.5,red,peach);
  }
  for(i=1;i<=count;i++){
    var u=i/count,xx=4+(dx-4)*u;
    var bend=sin(pi*u)*((1-go)*18+6+10*fold+10*fade);
    var yy=lift*u+side*bend*sin(6*u-14*t);
    place(g,x,y,Math.atan2(yy-y,xx-x),1);
    var length=Math.hypot(xx-x,yy-y);
    if(!a.big&&side>0)g.scale(1,-1);
    plate(g,length,a.big,i%2===1,small);g.restore();
    x=xx;y=yy;
  }
  if(a.big){
    var open=last?1-ramp((d-.26)/.2):.12+(1-load)*(.8-.79*bite)+.88*load;
    place(g,x,y,side*.22*(1-load)*(1-bite),top);
    jaw(g,open,small,load);
    if(load&&!last)flash(g,14,0,13*load,sun);
    g.restore();
    if(last)beam(g,x+6,a.len,d,small);
  }else{
    place(g,x,y,.23*side*(1-bite),top);g.scale(1,side<0?1:-1);
    poly(g,ink,[-4,-3,4,-5,11,-11,11,-4,17,-5,10,4,1,5,-4,3]);
    poly(g,ice,[-3,-2,4,-4,10,-9,9,-2,15,-4,9,3,1,4,-3,2]);
    poly(g,white,[-1,2,9,1,15,-4,9,3,0,4]);
    pin(g,red);g.restore();
  }
  g.restore();
  if(b&&bite>0)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(!visible(v,h.id))continue;
    place(g,h.x,h.y,(n%2?.66:-.66),1);
    stroke(g,-3,10,2,-15,4,(last?7:5)*bite,hot,white);
    if(!small)flash(g,0,-4,8*bite,sun);g.restore();
  }
  g.restore();
}});
M.solo.renji={floor:0,delay:.18,span:.61,
  scene:function(g,p){
    var a=p.hinge,w=a&&a.source;
    if(!w||a.end||a.cut||w.u.dead||w.u.veil||w.gone)return;
    place(g,a.x,a.y,0,1);g.scale(a.s,1);g.rotate(a.angle);
    box(g,ink,-7,-2,13,4);box(g,brass,-7,-1,13,2);
    place(g,4,0,p.h*2*pi,1);pin(g,hot);g.restore();g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.hinge;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a||!visible(v,h.id))continue;
      var s=w.u.face<0?-1:1,k=ramp((t-h.j*.045)/.8),jump=sin(pi*k);
      var x=w.x*16+8-6*s-(1-k)*a.dx*16,y=w.y*16+9-(1-k)*a.dy*16;
      place(g,x,y-23*jump,0,.9+.53*jump);g.scale(s,1);
      g.rotate(-.32+pi*2*(1-k));clamp(g,.2+jump);g.restore();
    }
  }
};
})(DS);
