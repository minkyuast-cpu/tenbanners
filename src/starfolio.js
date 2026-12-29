// 재주넘기 강의. 펼친 별자리 책이 도약대가 되고 세 갈래로 갈린 책갈피가 발톱을 따라간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var pi=Math.PI,cos=Math.cos,sin=Math.sin,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#11112e',navy='#1f2c70',blue='#3650ce',sky='#3d9eff',ice='#8fe5ff',mint='#9affea',
    red='#f04859',brass='#aa5c23',gold='#ffb528',sun='#ffeb72',paper='#ffe4aa',white='#ffffef';
function read(c,ev,i){
  var e=ev[i],a=c.folio,v=c.V,b={at:v.gclk,hits:[],blocks:[],x:0,y:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(!w.u.veil&&h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid)){
      var x=w.x*16+8,y=w.y*16+6;
      b.hits.push({id:h.id,x:x,y:y});b.x+=x;b.y+=y;
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0){
      M.claspLoss(c,w,ev,i,split);
      if(w.splinter&&w.splinter.a===a)a.cracks.push(h.id);
    }
  }
  if(!b.hits.length){
    b.x=a.tx;b.y=a.ty;
    if(b.blocks.length)c.sfx('guard');
  }else{
    b.x/=b.hits.length;b.y/=b.hits.length;
    if(e.last){
      c.sfx('slash').boom('slam').shake(a.big?.4:.32).stop(a.big?.075:.05).light((b.x-8)/16,(b.y-6)/16,42,ice,.65,.29);
      if(!c.calm&&a.big)c.flash(ice,.07);
    }else if(e.t==='beat')c.sfx('whirl').shake(.12);
    if(!c.calm&&e.t==='beat')b.hits.forEach(function(t){
      c.burst((t.x-8)/16,(t.y-12)/16,[ice,white,a.big?gold:blue],c.lite?2:4,{spd:60,up:30,life:.4});
    });
  }
  if(e.last&&a.big&&(a.gifts.length||b.hits.length))c.sfx('star');
}
function cast(c){
  var q=c.e.from||[c.ux,c.uy],big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(ice).sfx('leap').light(q[0],q[1],24,ice,.5,c.S.beats[0]);
  M.windup(c,'hop',.2,8);
  var a=M.bindCast(c,'folio',read,{big:big,owner:c.u,s:c.u.face<0?-1:1,span:c.e.dur,
    x:q[0]*16+8,y:q[1]*16+8,tx:c.cx*16+8,ty:c.cy*16+6,taps:[],gifts:[],cracks:[]});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('starAtlas',{a:a,dur:a.span+1.14});
  c.fx('wi_doom_beast',{a:a,dur:a.span+.95});
}
D.WI_DOOM_FX.kinds.beast='wi_doom_beast';
D.WI_VFX.doom_beast={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('beast',big),{guest:'beast',own:1,tier:big?5:4,
    motion:big?'별 화환을 돌려 동료에게 별 건네기':'책장을 딛고 뛰어올라 세 줄로 할퀴기',
    cast:cast,cancel:M.cancelCast});
});
// 방어가 약해진 어깨의 책갈피. 금이 간 두 쪽이 벌어질 때 붉은 끈이 밖으로 튄다.
function split(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var j=still?0:step===1?1:step===2?-1:0,k=l?sin(pi*sat(l.t)):0;
  place(g,-5-.9*k+.42*j,-6-.53*j+h,.16*j-.36*k,1);
  poly(g,ink,[-3,-3,1,-4,4,4+h,2,4,1,7,-2,3]);
  poly(g,red,[-2,-2,0,-3,3,3+h,1,3,1,5,-1,2]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.4+h),0,s*(.17+.31*h),1);g.scale(s,1);
    poly(g,ink,[0,-4,3,-4,4,1,1,4,1,1,-1,0]);
    poly(g,a.big?gold:sky,[.4,-3,2.5,-3,3,.7,1.4,2,2,.5,.2,0]);
    poly(g,white,[0,-3,2,-3,1,-1,2,0,1,2,1,0,0,0]);
    g.restore();
  }
  g.restore();
}
function star(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[-1,0,-.3,-.26,0,-1.33,.3,-.26,1,0,.3,.26,0,1.33,-.3,.26]);
  poly(g,white,[-.62,0,0,-.84,.62,0,0,.84]);g.restore();
}
// 등은 아래로 볼록하게, 책장은 위로 솟게 그린다. 가운데만 접혀 넘어가야 양쪽 책등이 뜨지 않는다.
function folio(g,t,big,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,-6,12,-13,34,-15,40,5,37,10,16,11,0,16]);
    poly(g,blue,[0,-4,12,-10,32,-13,38,5,35,8,14,9,0,13]);
    poly(g,brass,[0,-6,13,-11,32,-13,37,6,14,8,0,12]);
    poly(g,paper,[0,-6,13,-11,31,-14,36,4,14,6,0,10]);
    poly(g,white,[0,-6,11,-13,31,-14,35,1,13,3,0,8]);
    poly(g,navy,[2,-5,11,-11,29,-12,32,0,13,2,2,6]);
    poly(g,blue,[3,-4,10,-9,26,-10,13,-4,3,4]);
    var prev=0;
    for(var i=0;i<3;i++){
      var y=-2-(i===1?5:0);
      if(i)stroke(g,i*9-2,prev,i*9+7,y,0,1.6,sky,white);
      star(g,i*9+7,y,i===1?3.8:2.4,big?sun:ice);prev=y;
    }
    if(!small)poly(g,gold,[30,-16,34,-15,36,-9,33,-12,27,-12]);
    g.restore();
  }
  poly(g,ink,[-4,8,5,8,6,22,1,19,-3,23]);
  poly(g,red,[-3,8,4,8,5,20,1,17,-2,20]);
  for(i=0;i<(small?1:2);i++){
    var z=pi*((t*3.2+i*.38)%1),w=31*cos(z),h=18*sin(z);
    poly(g,paper,[0,-6,w*.37,-12-h,w,-13-h*.75,w*1.13,2-h*.71,w*.36,3-h,0,9]);
    poly(g,white,[0,-6,w*.37,-12-h,w,-13-h*.75,w*1.1,-3-h*.71,w*.36,-2-h,0,6]);
  }
  star(g,0,9,4,big?gold:sky);
}
function leaf(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,ink,[-7,0,-3,-4,8,-4,4,2,0,3]);
  poly(g,c,[-5,0,-2,-3,6,-3,2,1,0,2]);
  poly(g,white,[-5,0,-2,-3,6,-3,-2,-1]);g.restore();
}
// 별 화환의 뒤쪽은 발밑, 앞쪽은 적의 손 앞으로 지나간다.
function garland(g,a,v,d,front,small){
  var b=a.end;if(!a.big||!b||!b.hits.length||d>=1.06||v.calmN)return;
  var n=small?10:16,r=49*out((d+.02)/.39),u=ramp((d-.58)/.48);
  place(g,b.x,b.y-5,0,1-.31*u);g.globalAlpha*=1-u;
  g.beginPath();g.ellipse(0,0,r,r*.48,0,front?0:pi,front?pi:2*pi);
  g.lineWidth=3;g.strokeStyle=navy;g.stroke();g.lineWidth=1.5;g.strokeStyle=mint;g.stroke();
  for(var j=0;j<n;j++){
    var z=2*pi*j/n+2.9*d;
    if((sin(z)>0)!==front)continue;
    var x=r*cos(z),y=r*.48*sin(z),k=(1-u)*sat(r/29);
    if(j%2)leaf(g,x,y,z+.74,.82*k,mint);
    else star(g,x,y,(j%4?5:7)*k,sun);
  }
  g.restore();
}
X.kind('starAtlas',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,still=v.calmN,small=M.compactCast(v);
  if(still&&a.end)return;
  var t=still?.3:v.gclk-a.at,q=still?.4:sat(t/a.span);
  if(d<.54){
    var back=ramp(d/.54),turn=sin(pi*q);
    place(g,a.x+(a.tx-a.x)*q*.38,a.y+4-8*turn,0,.62+.26*turn);
    g.globalAlpha*=1-back;
    g.scale(a.s,1);folio(g,t,a.big,small);g.restore();
  }
  if(still)return;
  garland(g,a,v,d,false,small);
  if(a.jump&&d<.8){
    var u=out(d/.56),fade=1-ramp((d-.4)/.4),tx=a.jump.x,ty=a.jump.y+6;
    g.save();g.globalAlpha*=fade;
    stroke(g,a.x,a.y,tx,ty,-19*a.s,8,blue,ice);
    for(var i=0;i<3;i++){
      var h=sat(u*1.4-.16*i);
      leaf(g,a.x+(tx-a.x)*h,a.y+(ty-a.y)*h-11*sin(pi*h),i+6*h,.88,ice);
    }
    oval(g,tx,ty,16,4,navy);oval(g,tx,ty-1,13,3,sky);oval(g,tx,ty-1,9,2,ink);
    g.restore();
  }
}});
// 궤적의 세 줄은 맞은 사람을 따르고 보호막에 막힌 자리에는 파란 반달만 튄다.
function claws(g,a,b,v,small){
  var last=b===a.end,d=v.gclk-b.at,k=1-ramp(d/(last?.6:.21));if(!k||v.calmN)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var s=(a.taps.length%2?1:-1)*a.s;
    place(g,w.x*16+8,w.y*16+4,-s*.79,k*(last?1:.65));
    for(var j=-1;j<=1;j++){
      var wide=16-Math.abs(j)*3;
      stroke(g,-wide,j*4.7,wide,j*4.7,2,5,navy,a.big?gold:sky);
      stroke(g,-wide,j*4.7-1,wide,j*4.7-1,2,2.5,a.big?sun:ice,white);
      if(!small&&last)star(g,wide-3,j*4.7,2.5,a.big?gold:ice);
    }
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    w=v.vu[b.blocks[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+4,.45,k);
    stroke(g,-9,-6,9,-6,11,6,sky,white);g.restore();
  }
}
X.kind('wi_doom_beast',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,d=b?v.gclk-b.at:0,still=v.calmN,small=M.compactCast(v);
  if(d>.86||still&&b)return;
  var t=still?.53:b?1:sat((v.gclk-a.at)/a.span),u=out(t),arc=sin(pi*t);
  // 첫 도약은 미리 본 지점으로, 마지막 착지는 실제로 남은 과녁의 무게중심으로 향한다.
  var x=a.x+((b?b.x:a.tx)-a.x)*u,y=a.y+((b?b.y:a.ty)-a.y)*u-12-22*arc;
  if(d<.32){
    var back=ramp((d-.075)/.245),z=(.58+.73*u)*(a.big?.72:.62)*(small?.84:1);
    place(g,x,y+back*7,a.s*(arc*.22-back*.28),z*(1-.32*back));
    g.scale(a.s,1-.17*back);
    if(!small)for(var s=-1;s<=1;s+=2){
      stroke(g,s*25,-19,s*49,35,-17*s,10,navy,sky);
      stroke(g,s*28,-22,s*46,23,-14*s,4,ice,white);
    }
    D.ultfx.beastFront(g,1-back,1-.76*t);g.restore();
  }
  var last=a.taps[a.taps.length-1];
  if(last)claws(g,a,last,v,small);
  garland(g,a,v,d,true,small);
}});
M.solo.beast={floor:1,delay:.04,span:.91,
  scene:function(g,p){
    var a=p.folio;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    var k=out(p.h),x=a.x+(a.tx-a.x)*k,y=a.y+(a.ty-a.y)*k-22*sin(pi*p.h);
    for(var s=-1;s<=1;s+=2){
      var r=sin(pi*p.h);
      stroke(g,a.x,a.y,x+s*29*r,y,-26*s,8,blue,ice);
      leaf(g,x+s*31*r,y,s*(p.h*6+.3),.95,p.aw?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    var a=p.folio;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var b=a.end;
    for(var i=0;i<a.gifts.length;i++){
      var h=a.gifts[i],w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var u=ramp((t-i*.032)/.84),k=.62+.38*sat(h.n/20);
      var dx=w.x*16+8-b.x,dy=w.y*16-2-b.y;
      var x=b.x+u*dx,y=b.y+u*dy-26*sin(pi*u);
      stroke(g,b.x+u*.36*dx,b.y+u*.36*dy,x,y,-14,8*k,brass,sun);
      star(g,x,y,8*k,sun);
    }
  }
};
})(DS);
