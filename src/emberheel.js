// 비취 장화로 길을 열고, 각성하면 뒤축에서 뿜은 붉은 김이 휘어져 용으로 솟는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1b112a',steel='#3a3356',wine='#771236',red='#eb1736',scarlet='#ff4331',coral='#ff9a6a',
    pine='#075444',jade='#109a60',lime='#89f948',mint='#c3ffbb',ice='#58ecff',
    bronze='#bb4a1d',fire='#ff8526',gold='#ffd440',sun='#fff8a1',white='#ffffed';
function read(c,ev,i){
  var a=c.emberheel,v=c.V,b=M.readVolley(c,ev,i,a.big&&clamp,!a.big&&spur);
  if(!b||!a.end)return;
  var slot=a.big?'snare':'seam',key=a.big?'slow':'mark';
  // 길 끝이 막히면 덜 달리거나 아예 못 움직인다. 착지와 발에 남을 표식은 따로 읽는다.
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    if(e.id===a.id&&e.t==='leap'&&e.dash)a.land={x:e.x*16+8,y:e.y*16+14};
    if(e.id===a.id&&e.t==='ride'&&e.kind==='split')a.split=e.to;
    if(e.t!=='status'||e.s!==key)continue;
    var w=v.vu[e.id],r=w&&w[slot];
    if(!r||r.a!==a||a.linked.indexOf(e.id)>=0)continue;
    r.full=w.u.st[key].t;a.linked.push(e.id);
  }
  M.wearLinked(c,a.linked,slot,boots);
  var tip;
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j],d=(h.x-a.x)*a.dx+(h.y-a.y)*a.dy;
    if(!tip||d>b.reach){tip=b.tip=h;b.reach=d;}
  }
  if(!M.visibleCaster(v,a))return;
  if(!tip){if(b.blocks.length)c.sfx('guard');return;}
  c.boom(a.big?'quakeHit':'kick').sfx(a.big?'ichigoRoar':'swoosh').shake(a.big?.5:.32).stop(a.big?.09:.064);
  if(v.calmN)return;
  c.light((tip.x-8)/16,(tip.y-6)/16,a.big?56:43,a.big?scarlet:lime,.78,.37);
  if(!M.compactCast(v)){
    c.flash(a.big?coral:mint,a.big?.1:.06);
    if(a.big)c.wash(wine,.09,.71);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('maitogai',big),{guest:'maitogai',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'붉은 김을 뿜어 용을 띄우고 발목 묶기':'날아 차기로 길을 열고 표식 남기기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+(big?.93:.76)).castPose(big?red:lime).sfx(big?'charge':'leap');
      var a=M.bindVolley(c,'emberheel',big,read),o=c.e.from||[c.ux,c.uy],z=a.tiles[0];
      a.dx=z?z[0]-o[0]:a.s;a.dy=z?z[1]-o[1]:0;
      a.s=a.dx||(c.u.face<0?-1:1);a.r=Math.atan2(a.dy,a.dx);
      a.linked=[];a.forks=[];a.len=0;
      // 전법의 양옆 칸에는 돌진 대신 발끝에서 갈라진 바람만 보낸다.
      a.tiles.forEach(function(t){
        var x=(t[0]-o[0])*16,y=(t[1]-o[1])*16,d=x*a.dx+y*a.dy,h=y*a.dx-x*a.dy;
        if(h)a.forks.push({d:d,h:h});else a.len=Math.max(a.len,d);
      });
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'sink':'back',a.times[0],big?5:3);
      if(!c.calm)c.fx('emberheel',{a:a,L:0,dur:c.e.dur+1.28});
      c.fx('emberheel',{a:a,dur:c.e.dur+(big?1.43:.94)});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 무릎 쪽의 세 판은 차는 순간 펴지고, 뒤축의 작은 구멍에서 김을 뿜는다.
function boot(g,big,open,small){
  var dark=big?wine:pine,light=big?scarlet:jade,edge=big?coral:lime;
  place(g,-11,-5,-.45-.82*open,1);
  poly(g,ink,[-10,4,-9,-15,-13,-25,9,-26,8,-9,11,3,0,7]);
  poly(g,dark,[-8,3,-8,-17,-11,-24,7,-24,7,-7,9,1,-1,5]);
  for(var j=0;j<3;j++){
    place(g,0,-8-5*j,.02*open*j,1);
    poly(g,ink,[-8,-3,9,-5,8,2,0,5,-9,2]);
    poly(g,light,[-7,-2,8,-4,7,1,0,4,-7,1]);
    poly(g,edge,[0,3,2,-1,8,-4,7,1]);g.restore();
  }
  box(g,ink,-12,-25,22,5);box(g,fire,-11,-24,20,3);box(g,gold,-10,-24,18,1);
  g.restore();
  poly(g,ink,[-23,9,-22,-8,-16,-12,-6,-14,6,-5,16,-6,24,-2,27,4,21,10,3,11,-6,7,-8,10]);
  poly(g,dark,[-21,6,-19,-8,-10,-12,3,-5,16,-4,23,-1,24,4,15,8,2,7,-6,4,-14,6]);
  poly(g,light,[-18,-6,-10,-11,3,-4,17,-3,21,-1,9,3,-2,1,-8,-3]);
  poly(g,edge,[-12,-10,-7,-10,4,-4,16,-3,5,-1,0,-2]);
  poly(g,bronze,[-21,8,-21,4,-10,2,3,5,11,3,12,-4,17,-5,24,-1,26,4,21,8,3,10,-6,6,-10,9]);
  poly(g,gold,[-21,5,-10,2,3,5,11,3,13,-4,18,-4,24,0,23,4,18,6,3,8,-6,4,-13,6]);
  poly(g,white,[12,3,14,-3,18,-3,24,0,17,0,15,3]);
  poly(g,ink,[-20,-4,-14,-10,-7,-7,-6,0,-14,4,-21,1]);
  poly(g,fire,[-19,-3,-14,-8,-8,-6,-7,0,-14,3,-20,0]);
  poly(g,sun,[-18,-3,-14,-7,-10,-5,-14,-2,-15,2]);
  if(small)return;
  box(g,ink,-24,-4,6,7);box(g,edge,-24,-3,5,2);box(g,white,-24,0,5,1);
  for(j=0;j<3;j++){
    place(g,-4+j*4,-6+j,1.94,1);box(g,ink,-1,-2,7,4);box(g,sun,-1,-1,6,2);g.restore();
    box(g,ink,3+6*j,7-j,3,3);
  }
}
function move(w,v,step){
  return {k:v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    h:!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,p:!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0};
}
// 표식이 남은 어깨에 발끝의 금빛 못이 걸린다. 빛나는 홈의 길이로 남은 시간을 읽는다.
function spur(g,a,w,v,front,name,pose,step){
  var m=move(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var left=v.calmN?1:sat(w.u.st.mark.t/w.seam.full);
  place(g,h.x*.61+m.k*.54,h.y*.57-2+.56*m.k-m.p,h.angle-.37*m.h+.18*m.k+.41*m.p,h.z);
  poly(g,ink,[-5,-1,0,-5,5,-1,3,1,0,5,-3,1]);
  poly(g,pine,[-4,-1,0,-4,4,-1,0,3]);poly(g,gold,[-3,-2,0,-4,3,-2,0,-1]);
  poly(g,lime,[-3,0,0,1,3,0,0,4]);box(g,white,-.75,-1,1.5,4*left);
  g.restore();
}
// 둔화가 풀리면 양쪽 갈고리를 함께 걷는다.
function clamp(g,a,w,v,front,name,pose,step){
  var m=move(w,v,step),left=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,2+m.k-m.p,-1.1-.4*m.k-m.p,.2*m.k-.39*m.h+.53*m.p,.88);
  box(g,ink,-5,-3,10,5);box(g,wine,-4,-2,8,3);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.19*m.h-.22*m.p),1);g.scale(s,1);
    poly(g,ink,[1,2,3,-3,8,-5,6,-2,9,1,3,4]);
    poly(g,red,[2,1,4,-2,6,-3,5,-1,7,1,3,3]);poly(g,gold,[3,2,5,0,7,1]);g.restore();
  }
  box(g,sun,-3,-2,6*left,1.7);g.restore();
}
function boots(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var m=move(w,v,step),q=v.calmN?1:ramp((v.gclk-a.end.at-.27)/.25);
  if(!q)return;
  for(var s=-1;s<=1;s+=2){
    var p=s>0?m.p:0,k=s*m.k,aim=p?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
    var rot=.28*k+.48*m.h+p*(aim-.28);
    place(g,s*3+2*k+p*6-m.h,.04-Math.max(k,0)*1.7-p*4+m.h,rot,q*(.216+.065*p));
    if(p&&!M.compact(v))stroke(g,-53,-1,6,2,9,11*p,a.big?red:jade,a.big?gold:mint);
    boot(g,a.big,p,true);g.restore();
  }
}
function shine(g,x,y,r,c){
  place(g,x,y,.18,r);
  poly(g,c,[-1,0,-.16,-.16,0,-1.31,.14,-.14,1,0,.13,.12,0,1.31,-.15,.14]);
  box(g,white,-.14,-.14,.28,.28);g.restore();
}
// 불을 먹은 용머리 장식. 위턱과 뿔은 고정하고 아래턱과 수염만 따로 벌린다.
function crest(g,q,t,small){
  if(!small)for(var j=0;j<3;j++){
    var h=4*j,k=sin(13*t+j*1.5)*5;
    stroke(g,-8,2-h,-34-h,k+5-2*h,16-h,10,wine,scarlet);
    stroke(g,-7,2-h,-32-h,k+5-2*h,16-h,4,fire,sun);
  }
  poly(g,ink,[-14,-3,-28,-17,-18,-15,-24,-27,-8,-16,-7,-23,3,-9,0,4,-15,13,-28,14]);
  poly(g,red,[-12,-4,-25,-16,-14,-12,-21,-24,-6,-13,-6,-20,1,-8,-13,10,-25,12]);
  poly(g,fire,[-12,-8,-18,-20,-6,-11,-6,-15,0,-7]);
  poly(g,gold,[-10,-3,-28,-9,-22,-13,-11,-10,-20,-18,-6,-12,-2,-4]);
  poly(g,sun,[-11,-6,-26,-10,-21,-12,-15,-9,-8,-8]);
  poly(g,ink,[-15,-5,-10,-14,1,-16,8,-10,17,-10,23,-5,22,0,12,1,10,5,0,4,-6,10,-15,5]);
  poly(g,red,[-14,-3,-9,-13,0,-14,8,-8,17,-9,22,-5,21,-1,4,-1,0,4,-7,9,-13,5]);
  poly(g,scarlet,[-11,-12,-1,-14,8,-8,16,-9,20,-6,9,-5,0,-8]);
  poly(g,ink,[-11,-11,3,-6,0,-2,-6,-3]);poly(g,sun,[-8,-9,1,-6,-2,-4,-6,-5]);
  box(g,white,-5,-7,4,2);box(g,ink,15,-7,3,2);
  poly(g,gold,[-13,-1,-5,0,1,-1,-5,4,-12,6]);poly(g,sun,[-11,2,-4,1,-9,4]);
  poly(g,white,[8,-1,13,-1,11,4]);poly(g,white,[16,-1,20,-1,17,6]);
  place(g,-6,4,.13+.39*q,1);
  poly(g,ink,[-8,-1,6,-3,21,-1,26,-4,25,2,19,6,6,6,-4,5]);
  poly(g,red,[-6,1,6,-2,21,0,24,-2,23,2,18,5,6,5]);
  poly(g,coral,[1,3,14,3,23,1,18,5,7,5]);poly(g,white,[16,0,18,-4,20,0]);
  g.restore();
  if(!small){
    stroke(g,15,-3,-14,15+4*sin(t*17),-24,2.8,fire,sun);
    stroke(g,14,-3,-26,12+5*sin(t*12),-23,1.7,gold,white);
    shine(g,-4,-6,4*q,white);
  }
}
// 불길은 발이 실제로 닿은 적에게서 솟는다. 목은 먼저 꺾이고 등마디는 앞 마디 자리를 뒤따른다.
function ascent(g,a,age,small){
  if(age<.07||age>=1.29||!a.end.hits.length)return;
  var t=age-.07,k=out(t/.26),fade=1-ramp((t-.77)/.45),s=a.s;
  var x=a.end.tip.x,y=a.end.tip.y;
  place(g,x,y,0,1);g.scale(s,1);g.globalAlpha*=fade;
  var n=small?8:13,xx=0,yy=0,turn=0;
  for(var j=0;j<=n;j++){
    var q=j/n,z=sat((t-(1-q)*.39)/.77);
    var px=18*sin(z*5.3-.13)-18*(1-out(z*3.9)),py=-56*z+3*sin(pi*z*2);
    var dx=px-xx,dy=py-yy,len=Math.hypot(dx,dy);
    if(j&&len>.01){
      turn=Math.atan2(dy,dx);
      place(g,px,py,turn,(.38+.62*q)*k);
      var r=Math.min(26,len/Math.max(.29,(.38+.62*q)*k)+7);
      poly(g,wine,[-r,-7,2,-10,6,-8,8,8,-r,7]);
      poly(g,red,[-r,-5,-9,-16,1,-9,6,-7,7,6,-r,5]);
      poly(g,scarlet,[-r,-4,-7,-13,0,-8,6,-6,-6,-4]);
      poly(g,coral,[-r,5,-3,1,5,4,6,7,-r,7]);
      if(!small)poly(g,sun,[-6,2,2,4,6,7,-1,6]);g.restore();
    }
    xx=px;yy=py;
  }
  place(g,xx,yy,-.15-.56*ramp(t/.62)+.14*sin(8*t),1.17*k);
  crest(g,sin(pi*sat(t/.81)),t,small);g.restore();g.restore();
}
function seen(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil;}
function impact(g,a,v,age,small){
  var b=a.end,i,h,k=1-ramp(age/.28);
  if(!k)return;
  for(i=0;i<b.hits.length;i++){
    h=b.hits[i];if(!seen(v,h))continue;
    place(g,h.x,h.y,a.r+.19*(i%2?1:-1),k);
    poly(g,a.big?red:pine,[-12,0,-3,-3,0,-15,4,-2,17,0,3,3,0,12,-4,3]);
    poly(g,a.big?fire:lime,[-10,0,-2,-2,0,-13,3,-1,16,0,2,2,0,11,-3,2]);
    poly(g,white,[-8,0,-1,-1,0,-9,2,-1,11,0,1,1,0,8,-2,1]);g.restore();
    if(!small)for(var s=-1;s<=1;s+=2){
      var d=out(age/.28)*(15+6*(i%2));
      shine(g,h.x+s*d,h.y-d*.63+4*s,k*4,gold);
    }
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];if(seen(v,h))stroke(g,h.x-5,h.y-9,h.x+3,h.y+6,-11,k*6,steel,ice);
  }
}
// 큰 별은 실제로 맞은 가장 먼 칸에 찍는다. 빈 줄과 온전히 막힌 줄에는 발과 바람만 지나간다.
function burst(g,a,age){
  var b=a.end;if(!b.hits.length||age>=.56)return;
  var z=(.4+.6*out(age/.14))*(1-ramp((age-.2)/.36)),r=a.big?36:31;
  place(g,b.tip.x,b.tip.y,a.r+.12,z);
  if(!a.big)g.globalAlpha*=ramp((age-.07)/.13)*(1-ramp((age-.27)/.23));
  for(var j=0;j<3;j++){
    var col=j===2?white:j===1?gold:a.big?red:pine;
    g.beginPath();
    for(var i=0;i<18;i++){
      var q=pi*i/9,l=r*(i%2?.36:.83+.13*(i%3))*(1-.2*j);
      g.lineTo(cos(q)*l,sin(q)*l*.89);
    }
    g.closePath();g.fillStyle=col;g.fill();
  }
  g.restore();
}
function road(g,a,v,t,age,small){
  var b=a.end,lit=a.big?scarlet:lime,dark=a.big?wine:pine;
  var progress=b?1:ramp(t/a.times[0]),d=progress*a.len,fade=1-ramp((age-.26)/.77);
  if(!fade)return;
  place(g,a.x,a.y+6,a.r,1);g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    var bend=s*(a.big?17+13*sin(t*7):12);
    stroke(g,0,0,d,0,bend,7,dark,lit);
    stroke(g,1,0,d,0,bend,2,gold,white);
  }
  if(b){
    for(var i=0;i<a.forks.length;i++){
      var f=a.forks[i];
      stroke(g,5,0,f.d,f.h,-f.h,8,dark,lit);
      stroke(g,5,0,f.d,f.h,-f.h,3,lit,sun);
    }
  }
  g.restore();
  if(!b)return;
  var k=out(age/.2);
  for(i=0;i<b.push.length;i++){
    var h=b.push[i];if(!seen(v,h))continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,3,6*fade,ink,lit);
  }
  if(!a.land||age>.81)return;
  var x=a.land.x,y=a.land.y;
  place(g,x,y,a.r,1);g.globalAlpha*=1-ramp((age-.28)/.53);
  poly(g,ink,[-11,-4,0,-4,2,-6,12,-5,14,0,12,5,2,6,0,3,-12,3]);
  for(i=-2;i<=3;i++)box(g,i%2?lit:gold,3*i-1,-3,2,6);
  if(!small)for(s=-1;s<=1;s+=2)stroke(g,-7,0,15*k,s*17*k,s*12,5*(1-k),dark,sun);
  g.restore();
}
function kick(g,a,t,age,small){
  var b=a.end,q=b?1:sat(t/a.times[0]),big=a.big;
  var z=1-ramp((age-(big?.12:.24))/(big?.26:.35));if(!z)return;
  var d=b?(b.reach||a.len)+8*out(age/.16):(-9+13*q),lift=b?7*(1-ramp(age/.2)):8+10*q;
  var x=a.x+a.dx*d,y=a.y+a.dy*d-lift;
  place(g,x,y,a.r,1);if(a.dx<0)g.scale(1,-1);
  g.globalAlpha*=z;
  var span=b?Math.max(55,d+24):19+34*q,hot=big?scarlet:lime,dark=big?wine:pine;
  var pitch=b?-.14+.37*out(age/.23):-.55+.36*q;
  for(var s=-1;s<=1;s+=2){
    var k=(big?1.5:1)*sin(t*12+s);
    stroke(g,-span,s*(11+6*k),-6,-7,s*(16+9*k),16,dark,big?red:jade);
    stroke(g,-span,s*(11+6*k),-6,-7,s*(16+9*k),7,hot,sun);
    if(!small){
      stroke(g,-span*.86,s*(18+k*5),-11,-4,s*(29+k*7),4,hot,white);
      for(var j=0;j<4;j++){
        var f=(j*.25+3*t)%1;
        shine(g,-19-span*f*.7,s*(16+6*sin(f*9+s)),3*(1-f),hot);
      }
    }
  }
  place(g,-10,0,pitch,(b?1.26:.59+.43*q)*(big?.94:1));
  boot(g,big,q,small);g.restore();g.restore();
}
X.kind('emberheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var t=v.gclk-a.at,age=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(v.calmN){
    if(!p.L||age>.46)return;
    place(g,a.x+a.dx*12,a.y+a.dy*12-10,a.r,.68);if(a.dx<0)g.scale(1,-1);
    boot(g,a.big,.65,true);g.restore();return;
  }
  if(!p.L){
    road(g,a,v,t,age,small);
    if(a.big&&a.end)burst(g,a,age);
    return;
  }
  kick(g,a,t,age,small);
  if(!a.end)return;
  impact(g,a,v,age,small);
  if(a.big)ascent(g,a,age,small);
  else burst(g,a,age);
}});
// 착지한 발자국의 양옆으로만 뒤축에서 빠진 비늘이 떴다가 식는다.
M.solo.maitogai={floor:1,delay:.04,span:1.09,
  scene:function(g,p){
    var a=p.emberheel,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    place(g,a.x,a.y+6,a.r,1);
    stroke(g,-25,4,10,1,6,4,a.big?red:jade,gold);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.emberheel;
    if(!a||!a.land||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var j=0;j<8;j++){
      var f=sat((t-j*.043)/.69),s=j%2?1:-1;
      if(!f||f===1)continue;
      var d=s*(8+(27+5*(j%3))*out(f)),h=-(24+3*j)*sin(pi*f);
      place(g,a.land.x+d,a.land.y+h,s*(f*5+j),sin(pi*f));
      poly(g,wine,[-7,-5,4,-3,6,1,-3,5]);poly(g,scarlet,[-5,-4,3,-2,5,1,-2,4]);
      poly(g,gold,[-3,-3,3,-2,5,1,2,0]);g.restore();
    }
  }
};
})(DS);
