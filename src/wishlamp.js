// 등불의 유리문이 두 번 열린다. 각성하면 세 번 피는 연꽃과 함께 보호막이 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#231a40',brass='#a85424',gold='#ffba33',sun='#fff19c',white='#ffffed';
var deep='#103b67',jade='#058b75',mint='#69ffa9',aqua='#75fbff',sky='#4996ff';
var plum='#81255d',pink='#ff6286',blush='#ffbec0';
// 체력이 가득 찬 동료도 해제와 보호만 받을 수 있다. 회복이 없는 박자에는 빛줄기도 쉬게 한다.
function read(c,events,i){
  var a=c.lamp,ids=events[i].ids||[],b={at:c.V.gclk,heals:[]};
  a.pulses.push(b);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)b.heals.push(e.id);
    if(a.pulses.length!==1)continue;
    if(e.t==='cleanse')a.clean.push(e.id);
    if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gains.push({id:e.id,n:e.v});
    if(e.t==='buff'&&e.s==='shd'&&e.p>0)a.guards.push({id:e.id,shield:w.u.buffs.shd});
  }
  if(a.pulses.length===1&&a.clean.length)c.sfx('star');
  else if(b.heals.length)c.sfx(a.pulses.length===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genie',big),{guest:'genie',tier:big?5:4,own:1,
    motion:big?'연꽃등을 세 번 피우고 보호막 두르기':'등불을 두 번 열어 빛 나누기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.57:.37).castPose(big?pink:mint);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-(v.cam?v.cam.x:0),top=y-(v.cam?v.cam.y:0);
      var side=left>v.W/v.k*.5?-1:1;
      var a=M.bindCast(c,'lamp',read,{big:big,count:c.S.tempo.count,
        x:x+side*56,y:y+(top+47>v.H/v.k?-22:14),side:side,on:c.on,
        pulses:[],clean:[],gains:[],guards:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('wishLamp',{a:a,dur:c.e.dur+.7});
    },cancel:M.cancelCast
  });
});
function gem(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,ink,[0,-5,4,0,0,5,-4,0]);
  poly(g,col,[0,-4,3,0,0,4,-3,0]);
  poly(g,white,[0,-4,0,1,-3,0]);
  g.restore();
}
// 꽃잎의 뿌리를 등받침에 고정하고 끝만 펼친다.
function petal(g,angle,k){
  place(g,0,9,angle,k);
  poly(g,plum,[0,1,-6,-6,-6,-13,-2,-19,0,-24,5,-17,7,-9,5,-4]);
  poly(g,pink,[0,0,-5,-7,-5,-13,0,-21,4,-16,6,-9,4,-5]);
  poly(g,blush,[0,0,-5,-7,-5,-13,0,-21,-2,-12]);
  poly(g,sun,[0,0,1,-12,3,-7]);
  g.restore();
}
function lantern(g,big,n,q,small){
  var rise=big?5*q:0;
  if(big)for(var s=-1;s<=1;s+=2)petal(g,s*(.52+q*.73),1);
  // 불꽃을 위아래의 금테 사이에 띄운다.
  poly(g,ink,[-12,-9-rise,12,-9-rise,10,7,5,11,-5,11,-10,7]);
  poly(g,deep,[-10,-7-rise,10,-7-rise,8,6,4,9,-4,9,-8,6]);
  oval(g,0,0,7,8,jade);
  place(g,0,4,.17*(q-.5),.83+.4*q);
  poly(g,mint,[0,3,-5,0,-6,-6,-2,-4,-2,-9,3,-15,2,-9,6,-5,5,0]);
  poly(g,white,[0,2,-3,-1,1,-9,3,-1]);
  g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    place(g,9,6,.4*q,1);
    poly(g,ink,[-4,2,-5,-14,3,-16,4,0]);
    poly(g,brass,[-3,1,-4,-13,2,-15,3,0]);
    poly(g,gold,[-2,1,-3,-13,1,-14,2,0]);
    poly(g,sun,[-2,0,-3,-13,-1,-13]);
    gem(g,0,-7,.75,big?pink:jade);
    g.restore();g.restore();
  }
  place(g,0,-rise,0,1);
  if(!small)for(var i=0;i<2;i++){
    g.beginPath();g.arc(0,-18,4,0,2*pi);g.strokeStyle=i?gold:ink;g.lineWidth=i?2:4;g.stroke();
  }
  poly(g,ink,[-15,-7,-14,-11,-7,-13,-2,-18,2,-18,7,-13,14,-11,15,-7]);
  poly(g,brass,[-14,-8,-12,-10,-5,-13,-1,-17,2,-17,6,-13,13,-10,14,-8]);
  poly(g,gold,[-13,-9,-5,-13,-1,-17,2,-17,5,-13,13,-9]);
  poly(g,sun,[-12,-9,-5,-13,-1,-17,-2,-12]);
  gem(g,0,-12,.92,big?pink:mint);
  g.restore();
  if(big)for(s=-1;s<=1;s+=2)petal(g,s*(.61+.54*q),.68);
  poly(g,ink,[-12,6,12,6,9,12,3,13,0,17,-3,13,-9,12]);
  poly(g,brass,[-10,7,10,7,8,11,0,14,-8,11]);
  poly(g,gold,[-10,7,10,7,8,9,0,12,-8,9]);
  for(i=0;i<(big?3:2);i++)gem(g,(i-(big?1:.5))*6,10,.72,i<n?white:deep);
}
function friend(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
// 등에서 발치로 흐르는 한 줄기 위를 방울이 따라간다. 멀리 떨어진 동료에게는 발치만 밝힌다.
function stream(g,x,y,w,f,link,small,still){
  var tx=w.x*16+8,ty=w.y*16+14,dx=tx-x,dy=ty-y;
  var wave=out(f),bow=ty>y?19:13;
  if(link&&Math.hypot(dx,dy)<124){
    var mx=x+dx*.53,my=y+dy*.53+bow;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,tx,ty);
    g.lineWidth=small?2:3.6;g.strokeStyle=jade;g.stroke();
    g.lineWidth=small?1:1.7;g.strokeStyle=mint;g.stroke();
    if(!small){
      var z=1-wave;
      gem(g,z*z*x+2*z*wave*mx+wave*wave*tx,z*z*y+2*z*wave*my+wave*wave*ty,.86,sun);
    }
  }
  place(g,tx,ty,0,1);
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*(8+wave*3),-7,s,0,5*s,4,jade,mint);
    if(!small&&!still)B.spark(g,7*s,-wave*10,3,mint,1);
  }
  g.restore();
}
function wash(g,a,v,k,small){
  for(var i=0;i<a.clean.length;i++){
    var w=friend(v,a.clean[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+12,0,1);
    for(var s=-1;s<=1;s+=2){
      var x=s*(5+k*6);
      stroke(g,0,0,x,-13*k,11*s,4,sky,aqua);
      if(!small)gem(g,x,-13*k,.76,aqua);
    }
    g.restore();
  }
  for(i=0;i<a.gains.length;i++){
    var h=a.gains[i];w=friend(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+16-k*5,0,.54+.014*h.n);
    poly(g,ink,[-6,3,0,-5,6,3,0,1]);poly(g,sun,[-5,2,0,-4,5,2,0,0]);
    g.restore();
  }
}
function guard(v,h){
  var w=friend(v,h.id),b=h.shield;
  return w&&b&&b===w.u.buffs.shd&&b.t>0&&b.p>0?w:null;
}
X.kind('wishLamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.pulses.length;if(a.cut||!n)return;
  var b=a.pulses[n-1],small=M.compact(v),still=v.calmN;
  var t=still?.22:v.gclk-b.at,k=ramp(t/.58),q=still?.8:sin(pi*B.sat(t/.6));
  var x=a.x+a.side*(still?0:4*cos((v.gclk-a.at)*5)),y=a.y-7*q;
  g.save();g.globalAlpha*=B.sat((1-f)*6);
  if(k<1){
    g.save();g.globalAlpha*=1-ramp((k-.6)/.4);
    var links=0;
    for(var i=0;i<b.heals.length;i++){
      var w=friend(v,b.heals[i]);if(!w)continue;
      stream(g,x,y+10,w,k,a.on&&links++<(small?2:4),small,still);
    }
    if(n===1)wash(g,a,v,k,small);
    g.restore();
  }
  if(a.on){
    place(g,x,y,still?0:.13*a.side*sin((v.gclk-a.at)*5),small?.74:1);
    lantern(g,a.big,n,q,small);
    g.restore();
  }
  for(i=0;i<a.guards.length;i++){
    w=guard(v,a.guards[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*9,-6,0,3,-5*s,3,deep,aqua);
    g.restore();
  }
  g.restore();
}});
M.solo.genie={floor:1,delay:.08,span:.62,
  scene:function(g,p){
    var a=p.lamp;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*20,a.y+14,a.x,a.y+19,4*s,2,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cut||a.pulses.length!==a.count)return;
    for(var i=0;i<a.guards.length;i++){
      var w=guard(v,a.guards[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,.52);
      for(var s=-1;s<=1;s+=2)petal(g,s*(1.34-out(t)*.74),1);
      gem(g,0,4,1.1,aqua);g.restore();
    }
  }
};
})(DS);
