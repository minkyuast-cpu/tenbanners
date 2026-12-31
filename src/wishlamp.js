// 램프에서 피어난 연기가 겹겹이 감긴다. 소원마다 작은 별빛이 흘러나와 회복한 동료에게 닿는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,stamp=P.stamps(true);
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
    if(M.wardEvent(c,w,events,i,ward))a.guards.push({id:e.id,shield:w.u.buffs.shd});
  }
  if(a.pulses.length===1&&a.clean.length)c.sfx('star');
  else if(b.heals.length)c.sfx(a.pulses.length===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genie',big),{guest:'genie',tier:big?5:4,own:1,
    motion:big?'세 번 연기를 감아 연꽃 보호막 두르기':'램프 연기로 두 번 별빛 나누기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.18).castPose(big?pink:mint);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0;
      // 구름이 짧은 도감 위로 잘리지 않게 넓은 쪽에 두고, 긴 전장에서는 더 크게 펼친다.
      var w=v.W/v.k,h=v.H/v.k,k=Math.min(1.36,w/196,h/122),side=x-l>w*.5?-1:1;
      var a=M.bindCast(c,'lamp',read,{big:big,count:c.S.tempo.count,
        x:Math.max(l+36*k,Math.min(l+w-36*k,x+side*78*k)),side:side,on:c.on,
        y:Math.max(t+92*k,Math.min(t+h-19*k,y+26*k)),scale:k,sim:v.sim,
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
// 주둥이가 들리는 동안 손잡이와 받침도 같은 축을 따라 움직인다.
function lamp(g){
  for(var i=0;i<3;i++){
    g.beginPath();g.arc(15,-5,7.2,-2,1.92);
    g.strokeStyle=[ink,brass,gold][i];g.lineWidth=[6,4,2.3][i];g.stroke();
  }
  poly(g,ink,[-11,13,-5,7,5,7,11,13,8,15,-8,15]);
  poly(g,gold,[-9,13,-4,9,4,9,9,13]);
  g.beginPath();g.moveTo(-30,-14);
  g.bezierCurveTo(-24,-8,-17,12,0,11);
  g.quadraticCurveTo(15,11,17,-5);g.lineTo(-10,-5);
  g.quadraticCurveTo(-19,-4,-22,-14);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=brass;g.fill();
  g.beginPath();g.moveTo(-29,-14);
  g.bezierCurveTo(-21,-1,7,18,16,-4);g.lineTo(-11,-4);
  g.quadraticCurveTo(-19,-4,-22,-14);g.fillStyle=gold;g.fill();
  stroke(g,-27,-12,-8,-2,5,3,gold,white);
  stroke(g,-15,-4,14,-4,5,4,sun,white);
  poly(g,ink,[-16,-4,-10,-9,-4,-10,0,-15,4,-10,10,-9,16,-4]);
  poly(g,gold,[-13,-5,-8,-8,-3,-9,0,-13,3,-9,9,-8,13,-5]);
  poly(g,sun,[-11,-5,-3,-9,0,-13,-2,-6]);
  gem(g,0,-14,.78,mint);gem(g,0,2,1.22,jade);
  oval(g,-26,-14,5,1.8,ink);oval(g,-26,-14,4,1,aqua);
}
function star(g){
  poly(g,brass,[0,-10,2.9,-2.9,8,0,2.9,2.9,0,10,-2.9,2.9,-8,0,-2.9,-2.9]);
  poly(g,gold,[0,-9,2.4,-2.4,7,0,2.4,2.4,0,9,-2.4,2.4,-7,0,-2.4,-2.4]);
  poly(g,white,[0,-6,1.5,-1.5,5,0,1.5,1.5,0,6,-1.5,1.5,-5,0,-1.5,-1.5]);
}
function spark(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'star',-9,-11,18,22,star);g.restore();
}
// 뭉게구름 바깥부터 중심으로 가늘어지는 연기. 어깨를 말듯 좌우로 뒤집어 겹친다.
function curl(g){
  g.beginPath();g.moveTo(-19,7);
  g.bezierCurveTo(-8,8,-16,-11,-1,-12);
  g.bezierCurveTo(9,-14,16,-2,9,6);
  g.bezierCurveTo(3,14,-8,12,-19,7);
  g.strokeStyle=deep;g.lineWidth=2;g.stroke();g.fillStyle=sky;g.fill();
  g.beginPath();g.moveTo(-17,7);
  g.bezierCurveTo(-6,6,-14,-11,1,-11);
  g.bezierCurveTo(15,-9,10,9,0,5);
  g.bezierCurveTo(-8,2,0,-7,4,-1);
  g.bezierCurveTo(-1,-4,-2,3,3,2);
  g.bezierCurveTo(11,-2,1,-13,-5,-4);
  g.quadraticCurveTo(-8,8,-17,7);g.fillStyle=aqua;g.fill();
  stroke(g,-8,-5,7,-8,-8,3,aqua,white);
}
function roll(g,x,y,r,k,side){
  place(g,x,y,r,k);g.scale(side,1);
  stamp(g,'curl',-20,-14,34,28,curl);g.restore();
}
function flower(g){petal(g,0,1);}
function leaf(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'petal',-8,-16,16,27,flower);g.restore();
}
// 연기 끝을 따라 구름을 키운다. 마지막 회복량이 0이어도 소원의 별은 모두 뜬다.
function wish(g,a,n,t,d,small,still){
  var last=n===a.count,beat=still?.52:sin(pi*B.sat(d/.54));
  var rise=still?1:out(t/.56),open=still?1:ramp((t-.16)/.34);
  var release=still?0:last?ramp((d-.24)/.65):0;
  var x=-26+26*rise,y=-14-(a.big?47:42)*rise;
  var sway=still?0:sin(t*8)*5,span=rise*(a.big?1:.8);
  g.save();g.globalAlpha*=1-release;
  g.beginPath();g.moveTo(-26,-14);
  g.bezierCurveTo(-26-9*span,-14-27*span,-26+(40+sway)*rise,-14-6*span,-26+18*rise,-14-23*span);
  g.bezierCurveTo(-26-(8+sway)*rise,-14-39*span,-26+(47+sway)*rise,y+19*span,x,y);
  g.lineCap='round';
  for(var i=0;i<4;i++){
    g.strokeStyle=[deep,sky,aqua,white][i];g.lineWidth=[12,9,5,1.6][i]*(.25+.75*rise+.14*beat);
    g.stroke();
  }
  if(open>0){
    place(g,x,y,0,open*(a.big?1:.85)*(1+beat*.09));
    var z=still?0:sin(t*5),spread=last?beat*6:0;
    roll(g,12+spread,-3+z*6,-.3+.25*z,1.18,1);
    roll(g,-13-spread,3-z*7,.3-.4*z,1.26,-1);
    if(a.big){
      roll(g,-5+z*7,-10,.35+.48*z,1.22,-1);
      roll(g,13-z*4,12+z*4,.7-.32*z,1.04,1);
    }
    roll(g,1-z*6,4+z*2,z*.61,1.24,1);
    for(i=0;i<n;i++){
      var u=still?.5:(t*1.33+i*.37)%1;
      spark(g,18*sin(4*u+i*2),14-32*u,.82+(.24+beat*.11)*sin(pi*u));
    }
    g.restore();
  }
  g.restore();
  if(last&&!still)for(i=0;i<(small?5:a.big?16:10);i++){
    var f=(d-.12-i%4*.063)/.65;
    if(f<=0||f>=1)continue;
    spark(g,x+((i*23)%61-30)*out(f*3),y+74*f*f,.46*sin(pi*f));
  }
  stamp(g,'lamp',-33,-19,60,36,lamp);
}
function friend(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
// 등에서 발치로 흐르는 한 줄기 위를 방울이 따라간다. 멀리 떨어진 동료에게는 발치만 밝힌다.
function spray(g){
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*11,-7,s,0,5*s,4,jade,mint);
    B.spark(g,7*s,-7,3,mint,1);
  }
}
function stream(g,x,y,w,f,link,small){
  var tx=w.x*16+8,ty=w.y*16+14,dx=tx-x,dy=ty-y;
  var wave=out(f),bow=ty>y?19:13;
  if(link&&Math.hypot(dx,dy)<156){
    var mx=x+dx*(dy>30?.1:.53),my=ty+bow;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,tx,ty);
    g.lineWidth=small?2:3.6;g.strokeStyle=jade;g.stroke();
    g.lineWidth=small?1:1.7;g.strokeStyle=mint;g.stroke();
    if(!small){
      var z=1-wave;
      spark(g,z*z*x+2*z*wave*mx+wave*wave*tx,z*z*y+2*z*wave*my+wave*wave*ty,.74);
    }
  }
  place(g,tx,ty,0,.74+.3*wave);
  stamp(g,'spray',-13,-12,26,18,spray);g.restore();
}
function rinse(g){
  stroke(g,0,0,10,-13,11,4,sky,aqua);gem(g,10,-13,.76,aqua);
}
function gain(g){
  poly(g,ink,[-6,3,0,-5,6,3,0,1]);poly(g,sun,[-5,2,0,-4,5,2,0,0]);
}
function wash(g,a,v,k){
  for(var i=0;i<a.clean.length;i++){
    var w=friend(v,a.clean[i]);if(!w)continue;
    for(var s=-1;s<=1;s+=2){
      place(g,w.x*16+8,w.y*16+12,0,1);g.scale(s*(.48+.6*k),.32+.68*k);
      stamp(g,'rinse',-1,-18,16,20,rinse);g.restore();
    }
  }
  for(i=0;i<a.gains.length;i++){
    var h=a.gains[i];w=friend(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+16-k*5,0,.54+.014*h.n);
    stamp(g,'gain',-7,-6,14,10,gain);g.restore();
  }
}
// 꽃잎은 맞아서 남은 보호막만큼 오므라든다. 다른 보호막을 새로 받으면 이어서 그리지 않는다.
function ward(g,a,w,v){
  if(!a.cut&&(a.pulses.length<a.count||v.gclk-a.pulses[a.count-1].at<.68))return;
  var k=w.vow.shd.p/w.vow.full;
  for(var s=-1;s<=1;s+=2)leaf(g,2*s,-1,s*(.48+k*.68),.19+k*.21);
}
function guard(v,h){
  var w=friend(v,h.id),r=w&&M.worn(v,w,'vow');
  return r&&r.shd===h.shield?w:null;
}
function rim(g){
  for(var s=-1;s<=1;s+=2)stroke(g,s*9,-6,0,3,-5*s,3,deep,aqua);
}
X.kind('wishLamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.pulses.length;if(a.cut||!n||v.sim.result)return;
  var b=a.pulses[n-1],small=M.compactCast(v),still=v.calmN;
  var t=still?.22:v.gclk-b.at,k=ramp(t/.58),q=still?.8:sin(pi*B.sat(t/.6));
  var age=v.gclk-a.at,x=a.x,y=a.y-3*q;
  g.save();g.globalAlpha*=B.sat((1-f)*6);
  if(k<1){
    g.save();g.globalAlpha*=1-ramp((k-.6)/.4);
    var links=0;
    for(var i=0;i<b.heals.length;i++){
      var w=friend(v,b.heals[i]);if(!w)continue;
      // 첫 소원은 막 피어나는 주둥이에서, 다음은 구름 속에서 빛이 내려온다.
      var high=n>1;
      stream(g,x-a.side*a.scale*(high?10:26),y-a.scale*(high?54:14),w,k,
        a.on&&links++<(small?2:4),small);
    }
    if(n===1)wash(g,a,v,k);
    g.restore();
  }
  if(a.on&&M.visibleCaster(v,a)){
    place(g,x,y,still?0:.055*a.side*sin(age*6),a.scale);
    g.scale(a.side,1);
    wish(g,a,n,age,t,small,still);
    g.restore();
  }
  for(i=0;i<a.guards.length;i++){
    w=guard(v,a.guards[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    if(n===a.count)for(var s=-1;s<=1;s+=2){
      leaf(g,2*s,1,s*(.37+q*.85),.48+.26*q);
      leaf(g,s,2,s*(.18+q*.54),.42+.17*q);
    }
    stamp(g,'rim',-11,-8,22,14,rim);
    g.restore();
  }
  g.restore();
}});
M.solo.genie={floor:1,delay:.08,span:.62,
  scene:function(g,p){
    var a=p.lamp;if(!a||a.cut||p.landed||a.sim.result||!a.on)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*20,a.y+14,a.x,a.y+19,4*s,2,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cut||a.pulses.length!==a.count||v.sim.result)return;
    for(var i=0;i<a.guards.length;i++){
      var w=guard(v,a.guards[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,.52);
      for(var s=-1;s<=1;s+=2)leaf(g,0,9,s*(1.34-out(t)*.74),1);
      spark(g,0,4,.78);g.restore();
    }
  }
};
})(DS);
