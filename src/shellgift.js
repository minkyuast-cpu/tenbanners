// 종이 쪽지를 접어 가슴에 달고, 나눠 먹은 땅콩 껍질은 팔을 감싼다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,sat=D.stellar.brush.sat,ramp=P.ramp;
var ink='#401c36',wine='#8c3244',red='#dc4655',pink='#ff8292',petal='#ffd4c0',
    bark='#884033',husk='#cb7136',toast='#faa84c',gold='#ffdb80',cream='#fff4c9',white='#fffdf7',mint='#86ebbc';
var guard={key:'def',draw:cuff};
function read(c,ev,i){
  M.careBeat(c,ev,i,null,guard);
  var a=c.parcel;
  if(a.end&&c.pouch)c.pouch.dur=c.pouch.t+.88;
  if(!M.visibleCaster(c.V,a))return;
  if(a.end)c.boom(a.big?'iceBreak':'heart').sfx('heal').shake(a.big?.19:.09);
  else c.sfx(a.beats.length===1?'flip':'coinLand');
  if(!c.V.calmN)c.light(c.v.x,c.v.y-.75,a.end?50:24,a.big?gold:pink,.46,.26);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('anya',big),{guest:'anya',tier:big?5:4,own:1,
    motion:big?'땅콩을 갈라 나누고 팔에 껍질 채우기':'마음이 담긴 쪽지 접어 보내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(big?gold:pink);
      var a=M.bindCast(c,'parcel',read,{big:big,s:c.u.face<0?-1:1,beats:[],party:[],source:c.v});
      c.pouch=c.fx('foldParcel',{a:a,dur:c.e.dur+1});
    },cancel:M.cancelCast
  });
});
// 양쪽 끝의 두꺼운 테와 얇은 주름은 껍질이 벌어질 때도 한 덩이로 돌아간다.
function half(g,small){
  poly(g,ink,[-34,1,-34,-8,-31,-14,-25,-19,-17,-21,-10,-20,-2,-16,3,-16,12,-20,22,-19,30,-15,34,-9,35,-5,34,1,19,3,7,2,-4,4,-20,3]);
  poly(g,bark,[-32,0,-31,-8,-27,-14,-18,-18,-10,-17,0,-13,13,-18,24,-16,31,-10,33,-2,15,0,-4,2]);
  poly(g,husk,[-31,-4,-29,-11,-22,-16,-13,-18,-4,-14,4,-14,13,-17,23,-15,29,-10,30,-6,18,-4,0,-2]);
  poly(g,toast,[-30,-8,-25,-14,-17,-19,-10,-17,0,-14,13,-18,22,-16,28,-11,16,-9,5,-7,-7,-9,-18,-10]);
  poly(g,gold,[-28,-12,-22,-17,-17,-19,-11,-17,-7,-15,-18,-15,-25,-11]);
  if(!small){
    for(var i=-3;i<=3;i++){
      var x=i*8,h=i===0?13:Math.abs(i)===3?14:17;
      stroke(g,x,-h,x,-2,i*1.8,1.6,bark,toast);
    }
    stroke(g,4,-13,24,-13,-5,3,gold,cream);
    stroke(g,-30,-5,30,-6,5,2,bark,gold);
    poly(g,cream,[-23,-15,-18,-17,-15,-17,-20,-13,-23,-13]);
  }
  poly(g,cream,[-32,0,-21,-2,0,0,20,-3,32,-2,20,0,0,2,-20,1]);
}
function kernel(g,x,y,r,z){
  place(g,x,y,r,z);
  oval(g,0,0,8,5.6,ink);oval(g,0,0,6.8,4.4,red);
  oval(g,-.6,-.7,6,3.4,toast);stroke(g,-6,0,6,-1,-2,2,cream,white);
  g.restore();
}
// 종이가 접힐 때 왼쪽과 오른쪽의 앞뒷면을 바꿔 보여 준다.
function note(g,q){
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,j*(1-q)*.32,1);g.scale(j,1);
    poly(g,ink,[-1,-6,6,-14,15,-14,21,-7,21,2,0,20]);
    poly(g,wine,[0,-4,7,-12,14,-12,19,-6,19,1,0,17]);
    poly(g,red,[0,-4,7,-12,14,-12,17,-6,13,1,0,16]);
    poly(g,pink,[0,-4,7,-12,14,-12,16,-7,0,6]);
    poly(g,petal,[6,-9,9,-11,13,-11,15,-8,11,-9,7,-6]);
    var u=1-q;
    poly(g,ink,[0,17,18,-1,28+9*u,2-18*u,19,10-12*u]);
    poly(g,cream,[1,15,18,1,26+9*u,3-18*u,18,8-11*u]);
    poly(g,j>0?pink:petal,[2,15,26+9*u,3-18*u,18,8-11*u]);g.restore();
  }
  poly(g,petal,[0,-3,2,9,0,16,-2,7]);
}
function cuff(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?1:-1);
  var strike=v.calmN||!w.lunge?0:sin(pi*w.lunge.t),hit=!v.calmN&&(pose==='hit'||w.hit);
  place(g,h.x+.65*walk+.74*strike,h.y+.5*walk,h.angle-.47+.35*walk+.58*strike,h.z);
  if(strike>.03){
    stroke(g,-2,2,9+6*strike,-1,-6,3*strike,a.big?toast:pink,cream);
    stroke(g,0,3,8+4*strike,0,3,1.5*strike,a.big?gold:petal,white);
  }
  if(!a.big){
    place(g,0,0,.25,hit?.16:.12);note(g,hit?0:1-.48*strike);g.restore();
  }else{
    for(var i=-1;i<=1;i+=2){
      place(g,0,i*(hit?.1:.58+strike),i*(.16*strike+.09*walk),hit?.155:.132);
      g.scale(1,-i);half(g,true);g.restore();
    }
    kernel(g,0,0,0,.3);
  }
  g.restore();
}
function seen(v,id){
  var w=v.vu[id];if(w&&!w.u.dead&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function shell(g,n,t,d,small){
  var end=n>=2,split=end?ramp(d/.24):0;
  var gap=split*18+(n===1?4*sin(pi*sat(d/.43)):0);
  for(var j=-1;j<=1;j+=2){
    place(g,0,j*gap,j*(.22*split+.045*sin(15*t)),1);
    g.scale(1,-j);half(g,small);g.restore();
  }
  if(gap>1){
    kernel(g,-15,0,-.28-.7*split,.9);kernel(g,14,0,.6+split,.9);
    if(!small)stroke(g,-28,0,29,0,1,Math.max(0,6-gap*.4),gold,white);
  }
}
X.kind('foldParcel',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!v.onScreen(w.x,w.y))return;
  var small=M.compactCast(v),n=a.beats.length-1,b=a.beats[n];
  var dt=b?v.gclk-b.at:0,d=v.calmN?.09:dt,t=v.calmN?.36:v.gclk-a.at;
  var press=sin(pi*sat(d/.28)),fall=ramp(t/.32),open=a.end?ramp(d/.29):0;
  var release=a.end?ramp((dt-.24)/.46):0;if(release===1)return;
  var x=w.x*16+8+a.s*(a.big?7:9)*fall,y=Math.max(14,w.y*16-(a.big?27:34)-(1-fall)*12+press*4);
  var z=(.4+.61*fall+.14*press)*(small?.69:1)*(1-.8*release);
  g.save();g.globalAlpha*=1-release;
  place(g,x,y,a.s*(a.big?-.28+.16*fall+.25*release:.16*(1-fall)),z);
  g.scale(1+press*.08,1-press*.1);
  if(a.big)shell(g,n,t,d,small);else note(g,fall*(1-open));
  g.restore();
  if(!small&&!v.calmN){
    for(var j=-1;j<=1;j+=2){
      var u=sat(d/.6);
      stroke(g,x+j*13,y+4,x+j*(30+41*u),y+18-22*u,j*-28,6*(1-u),a.big?toast:pink,cream);
    }
  }
  g.restore();
  if(!b)return;
  for(var i=0;i<b.heal.length&&i<(small?4:9);i++){
    var o=seen(v,b.heal[i].id);if(!o)continue;
    var k=v.calmN?.86:sat((dt-i*.014)/.39);if(k<=0||k>=1)continue;
    var tx=o.x*16+8,ty=o.y*16+6,lift=sin(k*pi),s=tx<x?-1:1;
    var px=x+(tx-x)*k+s*lift*(13+i*2),py=y+(ty-y)*k-lift*(12+i*3);
    place(g,px,py,s*(1-k)*3,.4+.6*lift);
    if(a.big)kernel(g,0,0,0,.79);
    else{g.scale(.23,.23);note(g,k);}
    g.restore();
    if(!small)stroke(g,px-s*5,py-3,tx,ty,-7,2*lift,mint,cream);
  }
}});
M.solo.anya={delay:.04,span:.78,floor:1,
  scene:function(g,p){
    var a=p.parcel;
    if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    var t=sat((p.t-p.mark)/.56);
    stroke(g,p.x-17,p.y+2,p.x+17,p.y+2,9,3*sin(t*pi),wine,gold);
  },
  draw:function(g,p,t,v){
    var a=p.parcel;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<8;i++){
      var w=seen(v,a.party[i]),r=w&&M.worn(v,w,'plate');if(!r||r.a!==a)continue;
      var q=sat(1.25*t-.026*i),z=P.fade(q,.1,.7);if(!z)continue;
      var x=w.x*16+8+(w.u.face<0?-4:4),y=w.y*16+9;
      for(var j=-1;j<=1;j+=2){
        place(g,x+j*11*(1-q),y+j*13*(1-q)-7*sin(q*pi),j*(1-q)*3.2,.23*z);
        g.scale(1,-j);half(g,true);g.restore();
      }
    }
  }
};
})(DS);
