// 장갑의 불씨가 터진 다음 남는 불은 땅이 아니라 화상을 입은 사람에게 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#25172f',blue='#264489',slate='#959cbb',silk='#fffaf0',red='#ab2022',hot='#ff5919',
    orange='#ff9426',gold='#ffcf43',core='#fff6b4',white='#ffffef';
function read(c,ev,i){
  var a=c.flint,v=c.V,e=ev[i],b={at:v.gclk,hits:[],major:e.t==='beat'};
  a.taps.push(b);
  // 마지막 불길은 손을 떠난 칸에 남고 옷의 불씨만 적을 따라간다.
  if(e.last){a.end=b;b.x=e.from[0]*16+8;b.y=e.from[1]*16+14;}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(!e.last)continue;
    if(h.t==='status'&&h.s==='burn'){
      var st=M.activeStatus(c,w,ev,i,a.heat);
      if(st){
        M.clasp(c,w,'st','burn',wick);
        w.cinder.full=st.t;
      }
    }
    // 길이 막혀도 밀침 사건은 온다. 떠난 칸에서만 불똥이 뻗는다.
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y)){
      a.pushed.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last){
    c.boom('fireRoar').shake(a.big?.4:.28).stop(a.big?.08:.055);
    if(!c.calm)c.light(e.from[0],e.from[1],47,orange,.81,.53);
    if(!M.compactCast(v))c.flash(gold,.065);
  }else if(b.major)c.sfx('boom').shake(.11);
  else if(!c.lite)c.sfx('emberPop');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mustang',big),{tier:big?5:4,guest:'mustang',own:1,
    motion:big?'불씨를 모아 두 겹 불길로 밀어내기':'장갑을 튕겨 옷자락에 불씨 붙이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(gold).sfx('guard');
      var a=M.bindCast(c,'flint',read,{big:big,s:c.u.face<0?-1:1,plan:M.beatTimes(c.S),
        heat:c.S.eff.find(function(h){return h.s==='burn';}).p,taps:[],pushed:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',.28,big?4:3);
      c.fx('flintSnap',{a:a,L:0,dur:c.e.dur+1});
      c.fx('flintSnap',{a:a,L:1,dur:c.e.dur+.54});
    },cancel:M.cancelCast
  });
});
// 끝이 휘는 원래 불꽃을 겹겹이 그린다.
function leaf(g,x,y,w,h,bend,big){
  place(g,x,y,0,1);
  function skin(z,color){
    var u=w*z,v=h*z;
    g.fillStyle=color;g.beginPath();g.moveTo(-u*.64,0);
    g.quadraticCurveTo(-u*1.55,-v*.46,-u*.23+bend*.25,-v*.62);
    g.quadraticCurveTo(bend*.22,-v*.8,bend*z,-v);
    g.quadraticCurveTo(bend*.45+u*.92,-v*.72,u*.67+bend*.19,-v*.44);
    g.quadraticCurveTo(u*1.35,-v*.16,u*.6,0);
    g.quadraticCurveTo(0,u*.55,-u*.64,0);g.fill();
  }
  skin(1.13,red);skin(.99,hot);skin(.71,big?gold:orange);skin(.4,big?white:core);
  g.restore();
}
function star(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,hot,[0,-12,2,-2,11,0,2,2,0,12,-2,2,-11,0,-2,-2]);
  poly(g,gold,[-7,-7,0,-3,7,-7,3,0,7,7,0,3,-7,7,-3,0]);
  poly(g,white,[0,-9,1,-1,8,0,1,1,0,9,-1,1,-8,0,-1,-1]);g.restore();
}
// 가운데 손가락이 접히면서 엄지가 펴진다. 손목을 뒤로 젖혔다가 다시 맞댄다.
function glove(g,snap,big,small){
  var tip=16-9*snap,dy=-11-10*snap;
  function finger(x,y,k,l,tx,ty,w){
    g.beginPath();g.moveTo(x,y);g.lineTo(k,l);g.lineTo(tx,ty);
    g.strokeStyle=ink;g.lineWidth=w+2.6;g.stroke();
    g.strokeStyle=slate;g.lineWidth=w;g.stroke();
    g.strokeStyle=silk;g.lineWidth=w*.65;g.stroke();
  }
  g.lineCap=g.lineJoin='round';
  finger(-9,1,-14,-6,-15,-11-3*snap,5);
  finger(-5,-3,-8,-12,-7,-18-4*snap,5.6);
  finger(6,-1,13,-4,17,-1+7*snap,5.5);
  poly(g,ink,[-13,-2,-3,-8,11,-6,14,5,9,18,-12,18]);
  poly(g,slate,[-11,-1,-3,-6,9,-5,12,4,8,17,-10,17]);
  poly(g,silk,[-10,-2,-3,-6,9,-5,11,4,5,12,-6,14,-10,6]);
  finger(2,-2,8,-12+11*snap,15-8*snap,-13+19*snap,6.2);
  finger(-6,7,5,-3-4*snap,tip,dy,6.6);
  poly(g,ink,[-14,14,11,11,15,31,-17,34]);
  poly(g,blue,[-12,16,9,13,13,29,-15,32]);
  poly(g,gold,[-13,16,10,13,11,17,-13,20]);
  poly(g,core,[-12,16,10,13,-7,17.4,-12,18]);
  if(big)poly(g,orange,[-13,24,11,21,12,24,-14,27]);
  if(!small){
    oval(g,-7,24,3,3,ink);oval(g,-7,23.5,2.2,2.2,gold);oval(g,-7.5,23,1,1,white);
  }
  star(g,tip+3,dy-2,snap*.53,.27+snap*(big?1.18:.86));
}
// 마지막 손짓을 누르며 불씨가 가장자리에서 손끝으로 모인다.
function kindle(g,x,y,t,s,n){
  for(var i=0;i<n;i++){
    var angle=pi*2*i/n-t*.68,d=29*(1-t)+4;
    var dx=s*cos(angle),dy=.48*sin(angle);
    stroke(g,x+dx*d,y+dy*d,x+dx*(d+22),y+dy*(d+22),-s*6,3.8,hot,core);
    oval(g,x+dx*d,y+dy*d,1.9,1.9,core);
  }
}
// 실 같은 불씨는 장갑에서 출발해 맞은 사람의 현재 위치까지 휘어 내려온다.
function fuse(g,x,y,tx,ty,bend,k){
  var w=1+2*k;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(tx-x)*.64+bend,y-3,tx,ty);
  g.strokeStyle=hot;g.lineWidth=w;g.stroke();
  g.strokeStyle=core;g.lineWidth=w*.45;g.stroke();
}
// 큰 불은 뒤에, 발에 튀는 불티만 앞에 그린다. 바깥 불길이 높아진 뒤 두 번째 물결이 올라온다.
function wave(g,x,y,f,big,inner,small,still){
  if(f<0||f>=1)return;
  var t=still?.48:f,o=out(t*1.64),n=small?9:inner?11:big?18:14;
  var r=inner?40:big?63:51;
  r*=.23+.77*o;
  var h=inner?35:big?36:29;
  g.save();g.globalAlpha*=1-ramp((t-.56)/.44);
  oval(g,x,y,r,r*.53,'rgba(238,63,17,.24)');
  for(var i=0;i<n;i++){
    var b=i*2*pi/n+(inner?.37:.12),dx=cos(b),dy=sin(b);
    var height=h*(.6+.37*o+.21*sin(t*14-3*b))*(dy>0?.68:1+.17*dy);
    var px=x+dx*r,py=y+dy*r*.58;
    if(!small)stroke(g,x+dx*r*.52,y+dy*r*.31,px,py,6,7,red,orange);
    leaf(g,px,py,(small?6:inner?7:9)*(.44+.56*o),height,dx*height*.61+sin(b+t*5)*4,big);
    if(!small&&i%2===0)oval(g,px+dx*11,py-height-7*t,1.5,2.7,gold);
  }
  g.restore();
}
X.kind('flintSnap',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,caster=M.visibleCaster(v,a);if(!caster)return;
  var still=v.calmN,small=M.compactCast(v),big=a.big,s=a.s;
  var n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:1;
  var x=caster.x*16+8,y=caster.y*16+8;
  if(!p.L){
    if(a.end){
      wave(g,b.x,b.y,age/(big?.87:.72),big,false,small,still);
      if(big&&!small)wave(g,b.x,b.y,(age-.18)/.62,true,true,false,false);
    }else if(b&&age<.22){
      for(var i=0;i<b.hits.length&&i<10;i++){
        var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
        var q=still?.38:sat(age/.22),z=still?1:((n+i)%2?-1:1);
        var h=(b.major?23:15)*(.33+.67*sin(pi*q));
        g.save();g.globalAlpha*=1-ramp((q-.58)/.42);
        leaf(g,w.x*16+8-z*4,w.y*16+13,small?4:6,h,z*h*.54,big);g.restore();
      }
    }
    return;
  }
  if(a.end&&age>.51)return;
  var pull=!a.end&&big&&n===a.plan.length-1?(still?.55:ramp(1-(a.plan[n]-(v.gclk-a.at))/.65)):0;
  var kick=still?.33:b?1-ramp(age/(a.end?.35:b.major?.18:.11)):0;
  var scale=(small?.59:big?.88:.77)*(1+.15*pull);
  var hx=x-s*(38+10*pull-7*kick),hy=y-31-5*pull+3*kick;
  var rot=.63+.39*kick-.54*pull;
  g.save();
  if(a.end)g.globalAlpha*=1-ramp((age-.05)/.39);
  place(g,hx,hy,0,scale);g.scale(s,1);g.rotate(rot);
  glove(g,kick,big,small);g.restore();
  var tx=19-9*kick,ty=-13-10*kick;
  var sx=hx+s*scale*(cos(rot)*tx-sin(rot)*ty),sy=hy+scale*(sin(rot)*tx+cos(rot)*ty);
  if(pull&&!small)kindle(g,sx,sy,pull,s,8);
  if(b&&age<.2){
    for(var j=0;j<b.hits.length&&j<10;j++){
      var u=v.vu[b.hits[j]];if(!u||u.gone||u.u.veil)continue;
      var ex=u.x*16+8,ey=u.y*16+10;
      if(!small&&kick>0&&(a.end||j%2===n%2||b.hits.length<=2))fuse(g,sx,sy,ex,ey,j%2?8:-9,kick);
      star(g,ex,ey,.41,.28+.4*kick);
    }
  }
  g.restore();
}});
// 옷자락의 숯은 디딘 발을 따라 흔들리고 공격할 때 뒤로 날린다. 화상이 풀리면 함께 꺼진다.
function wick(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),st=w.u.st.burn;
  var move=still?0:step===1?1:step===2?-1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var heat=sat(st.t/w.cinder.full),t=still?0:v.gclk*11,flare=still?0:1-ramp((st.acc||0)*3);
  place(g,-6-move-2*push,-2+move,move*.21-push*.49,.65+.29*heat+.12*hit+.14*push);
  poly(g,ink,[-4,1,-6,-3,-2,-3,-2,-7,3,-4,5,0,2,2]);
  leaf(g,0,0,3.2,6+heat*3+2*flare+sin(t),-3-3*push+sin(t+.6)*1.5,a.big);
  if(a.big)leaf(g,3,.5,1.9,5+sin(t+2),1,true);
  if(!small){
    var q=(v.gclk*1.63)%1;
    oval(g,-3-3*q-5*push,-6-7*q,1.1,1.6,core);
    if(push||move)stroke(g,1,0,-7-8*push,-1-move,-1,2.3,hot,core);
  }
  g.restore();
}
M.solo.mustang={floor:1,delay:.04,span:.78,
  scene:function(g,p){
    var a=p.flint;if(!a||a.cut||a.end)return;
    var r=18+21*p.h;
    for(var i=0;i<(a.big?6:4);i++){
      var b=i*2*pi/(a.big?6:4)+p.h*.88;
      place(g,p.x+cos(b)*r,p.y+6+sin(b)*r*.55,b,.82);
      poly(g,red,[-8,0,6,-5,3,0,6,5]);poly(g,gold,[-6,0,4,-3,1,0,4,3]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.flint;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.pushed.length;i++){
      var z=a.pushed[i],w=v.vu[z.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var h=sin(pi*t),q=out(t*1.85);
      stroke(g,z.x,z.y,z.x+z.dx*q,z.y+z.dy*q,3,6*h,hot,core);
      place(g,z.x+z.dx*q,z.y+z.dy*q-19*h,6*t,.42+h*.66);
      poly(g,ink,[-4,1,0,-5,4,0,2,3]);poly(g,hot,[-3,0,0,-4,3,-1,2,1]);
      poly(g,core,[-2,0,0,-4,1,-1]);g.restore();
    }
  }
};
})(DS);
