// 회축. 발뒤꿈치가 적을 만나는 순간만 쇠테가 펴진다. 청룡은 처음 네 타를 따라 솟은 뒤 발과 함께 떨어진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0b1137',navy='#152878',blue='#185be8',azure='#219cff',sky='#4fe8ff',mist='#b8ffff',white='#fffef7',
    bronze='#ad4121',orange='#ff8328',gold='#ffce45',lemon='#fff592';
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.source.u.side)return w;
}
function read(c,ev,i){
  var a=c.skyheel,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  var w=target(v,a);if(!w)return;
  // 보간 중인 몸에 뒤축을 붙인다. 미끄러지는 길은 원래 디딜 칸에서 시작한다.
  b.x=w.x*16+8;b.y=w.y*16+6;
  b.angle=Math.atan2(b.y-c.v.y*16-6,b.x-c.v.x*16-8);
  if(e.last&&a.big)while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='gauge'&&h.by===a.id&&h.id===a.target&&h.v<0)a.drain=-h.v;
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    c.sfx(b.main?'kick':'swoosh').shake(b.main?.24:.09);
    if(b.main){
      if(v.skLast[a.id]===c)M.windup(c,'hop',a.times[a.pieces]-a.times[a.pieces-1],15);
      if(!v.calmN)c.light(w.x,w.y,32,mist,.64,.2);
    }
    return;
  }
  var big=a.big;
  c.boom('kick').shake(big?.48:.32).stop(big?.085:.064);
  if(v.calmN)return;
  if(v.skLast[a.id]===c){
    M.windup(c,big?'sink':'spin',big?.23:.18,big?4:2);
    c.lunge(cos(b.angle),sin(b.angle));
  }
  c.light(w.x,w.y,big?54:39,white,.84,.38);
  c.fx('shock',{x:w.x,y:w.y+.2,r0:4,r:big?52:36,w:4,c:sky,dur:.47});
  if(M.compactCast(v))return;
  c.ghost(-cos(b.angle)*.45,-sin(b.angle)*.45-(big?.62:0),sky,.23,.43);
  c.flash(mist,big?.091:.055).spray(w.x,w.y-.2,[white,azure,sky,gold],big?16:10,big?pi/2:b.angle,.54,{spd:156,up:18,life:.46,size:2});
  if(big)c.boom('quakeHit').fx('crack',{x:w.x,y:w.y+.35,r:32,n:8,c:blue,dur:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mori',big),{guest:'mori',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'청룡을 감아 차고 솟아올라 내려찍기':'몸을 틀어 뒤꿈치로 바람 차기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.68).castPose(azure).sfx('swoosh');
      var a=M.bindVolley(c,'skyheel',big,read);
      a.target=M.castTarget(c);a.drain=0;a.s=c.dx?c.dx<0?-1:1:c.u.face<0?-1:1;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'spin',c.S.beats[0],3.6);
      if(!c.calm)c.fx('skyheel',{a:a,L:0,dur:c.e.dur+1.02});
      c.fx('skyheel',{a:a,dur:c.e.dur+.94});
    }});
});
// 뒤축의 금속 덧댐이 원점이다. 발목과 무릎의 회전축을 각각 따로 둔다.
function shoe(g,big,k,small){
  poly(g,ink,[-15,2,-18,-8,-14,-13,-11,-26,-7,-30,-1,-29,3,-23,1,-10,2,-4,0,2]);
  poly(g,white,[-14,0,-16,-8,-12,-13,-10,-25,-6,-28,-2,-27,1,-23,-2,-6,0,0]);
  poly(g,sky,[-15,-8,-11,-14,-10,-25,-7,-27,-9,-14,-7,-8,-12,-4]);
  poly(g,navy,[-13,-9,-10,-19,-5,-12,-6,-7,-9,-13]);
  poly(g,blue,[-11,-9,-10,-15,-6,-12,-6,-8,-9,-12]);
  poly(g,ink,[-3,-29,1,-28,4,-23,2,-11,4,-8,4,-1,0,3,-13,3,-14,-1,-5,-2,-2,-10,0,-21]);
  poly(g,big?orange:azure,[0,-27,3,-23,1,-11,3,-7,3,-2,-1,1,-11,1,-3,-2,0,-10,1,-22]);
  poly(g,big?lemon:mist,[2,-9,3,-3,-1,0,-6,0,-1,-3]);
  place(g,-11,-4,-.43*k,1);
  poly(g,ink,[4,4,-3,6,-16,2,-9,-1,-14,-6,-3,-5,4,-2]);
  poly(g,big?gold:sky,[3,3,-2,4,-11,2,-5,0,-10,-4,-3,-3,2,-1]);
  if(!small)poly(g,white,[-10,2,1,0,2,2,-2,3]);g.restore();
}
function joint(g,big,k){
  oval(g,0,0,7,7,ink);oval(g,0,0,5.4,5.4,big?bronze:blue);
  oval(g,0,0,4,4,big?gold:sky);oval(g,0,0,2.5,2.5,ink);
  place(g,0,0,pi*k,1);
  poly(g,white,[-5,0,-1,-1,0,-4,1,-1,5,0,1,1,0,4,-1,1]);g.restore();
}
function greave(g,big,k,bend,tilt,small){
  place(g,-10,-7,bend,1);
  poly(g,ink,[1,6,-22,9,-31,6,-33,-6,-26,-10,-3,-6,3,-4]);
  poly(g,navy,[0,5,-22,7,-30,5,-31,-5,-25,-8,-2,-5]);
  for(var i=0;i<3;i++){
    place(g,-7-7*i,-i*.6,-.11+.12*k,1+i*.1);
    poly(g,ink,[3,6,-5,6,-8,-3,-6,-8,2,-5,5,0]);
    poly(g,blue,[2,5,-4,4,-7,-3,-5,-7,1,-4,4,0]);
    poly(g,sky,[-6,-3,-5,-6,1,-4,4,0,0,-1,-3,-1,-2,4]);
    if(!small)poly(g,white,[-6,-3,-5,-6,1,-4,-4,-4]);
    g.restore();
  }
  place(g,-29,0,-bend*1.55,1);
  poly(g,ink,[0,-7,-21,-7,-27,0,-22,5,-1,7]);
  poly(g,navy,[0,-5,-20,-6,-25,0,-20,4,-1,5]);
  poly(g,big?gold:mist,[-3,-5,-22,-4,-16,-1,-2,-1]);
  joint(g,big,k);g.restore();g.restore();
  place(g,-10,-7,tilt,1);g.translate(10,7);shoe(g,big,k,small);g.restore();
}
// 청룡 머리와 뒤따르는 물결을 같은 호에 얹는다. 도감의 낮은 천장에서는 솟는 높이만 줄인다.
function point(t,height){
  var q=pi*(1.07-1.94*Math.min(.79,t)),h=sat((t-.79)/.21);
  return [48*cos(q)+9+15*h*h,sin(q)*(q>0?32:height-7)+(height-24)*h*h];
}
function dragon(g,k,height,small){
  var n=small?10:19,tail=.61,pts=[],i;
  for(i=0;i<=n;i++)pts.push(point(k-tail*(1-i/n),height));
  var head=pts[n],prev=pts[n-1],q=Math.atan2(head[1]-prev[1],head[0]-prev[0]);
  for(i=1;i<=n;i++){
    var z=pts[i],p=pts[i-1],d=i/n;
    place(g,z[0],z[1],Math.atan2(z[1]-p[1],z[0]-p[0]),.21+d*.9);
    oval(g,-4,0,small?19:13,10,ink);
    oval(g,-4,-.4,small?17:11,8,blue);
    poly(g,sky,[-18,-4,-10,-8,-15,-14,-1,-8,5,-1,-4,-3,-2,1,-9,-2]);
    poly(g,mist,[-10,4,4,2,7,5,-5,7]);
    if(!small)poly(g,white,[-12,-10,-2,-6,-6,-6]);g.restore();
  }
  place(g,head[0],head[1],q,1);
  D.ultfx.dragonHead(g,1.57,g.globalAlpha);
  if(!small)for(var s=-1;s<=1;s+=2)stroke(g,16,-6,-29,s*17,21*s,2.7,bronze,lemon);
  g.restore();
}
// 바람 한가운데를 지난 뒤에도 날은 더 뻗고 뒤축은 접혀 돌아온다.
function crescent(g,k,small){
  var q=-1.4+2.95*k;
  function blade(r,w,c,a){
    var pts=[],n=small?10:20;
    for(var i=0;i<=2*n;i++){
      var f=i<=n?i/n:2-i/n,b=q-f*a,R=r+(i<=n?1:-1)*w*(1-f);
      pts.push(cos(b)*R-35,sin(b)*R*.73);
    }
    poly(g,c,pts);
  }
  blade(57,11,ink,2.75);blade(57,9,azure,2.7);blade(61,5,sky,2.58);blade(62,2.7,white,2.4);
  if(!small){blade(44,2.1,mist,2.04);blade(74,1.6,sky,1.88);}
}
function kick(g,a,x,y,angle,travel,age,small,height){
  var big=a.big,end=a.end,drop=big&&a.taps.length>=a.pieces;
  var fall=drop?ramp((travel-.63)/.37):0,up=drop?ramp(travel/.46):0;
  var k=drop?1:a.taps.length?1:ramp((travel-.27)/.73);
  var wind=a.taps.length?0:sin(pi*sat(travel/.55));
  var recoil=drop?0:a.taps.length&&!end?sin(pi*travel):0;
  var fold=end?ramp((age-.07)/.29):0;
  if(fold===1)return;
  var bend=.19+(1-k)*1.19+recoil*.44+sin(pi*travel)*up*.82+.85*fold;
  var reach=1-k;
  var dx=-wind*9-reach*38-11*sin(pi*k)-recoil*8-15*fold;
  var dy=wind*10-reach*8-31*sin(pi*k)+4*recoil;
  var roll=angle*(1-up)+(.06+1.47*fall)*up;
  if(drop){
    // 하늘에서는 무릎을 먼저 접고, 떨어질 때만 뒤축이 아래를 보게 한다.
    dx-=8*up*(1-fall);
    dy-=Math.min(41,height*.52)*up*(1-fall);
  }
  place(g,x,y,0,1);g.scale(a.s,1);g.globalAlpha*=1-fold;
  if(!big||drop&&fall){
    place(g,0,0,roll,1);
    g.globalAlpha*=big?fall*.79:.36+.64*k;
    crescent(g,.41*(big?fall:k)+(end?.59*out(age/.22):0),small);
    g.restore();
  }
  if(!drop)g.rotate(roll);
  var scale=(big?.77:.85)+.16*k+.22*fall;
  if(drop)scale=Math.min(scale,Math.max(.62,(height+dy+9)/(34+37*fall)));
  place(g,dx,dy,drop?roll:-reach*.71+.33*recoil-.61*wind,scale);
  greave(g,big,k-recoil,bend,-.29*reach+.37*fold,small);
  g.restore();g.restore();
}
function impact(g,a,b,age){
  var end=!!a.end,k=1-ramp(age/(end?.27:.12));if(!k)return;
  place(g,b.x,b.y,b.angle+.51*(a.taps.length%2?1:-1),k*(end?1.35:.81));
  if(b.blocks.length){
    for(var i=-1;i<=1;i+=2)stroke(g,-3,i*13,2,0,-6*i,6,ink,mist);
  }
  if(b.hits.length){
    poly(g,ink,[-8,1,-2,-5,2,-14,4,-5,19,-11,11,-1,26,0,7,4,12,14,2,7,-3,12,-2,4]);
    poly(g,gold,[-7,1,-1,-4,2,-10,3,-3,15,-8,8,0,21,0,5,3,9,11,1,5,-2,9,-1,3]);
    poly(g,white,[-11,0,1,-2,3,-7,3,-1,19,0,3,2,4,8,1,2]);
  }
  g.restore();
}
// 뒤꿈치에서 갈라져 나가는 바람. 실제로 닿은 한 점에서만 꺾인다.
function blast(g,a,b,t,small){
  var fade=1-ramp((t-.18)/.53),d=out(t/.44),big=a.big;
  if(!fade)return;
  place(g,b.x,b.y,big?pi/2:b.angle,1);
  g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    for(var j=0;j<(small?1:3);j++){
      var x=(big?-7:36)*d-j*14*d,y=(big?79:55)*d-j*5;
      var u=big?45:27;
      stroke(g,1,1,x,y,-u,18-j*4,navy,blue);
      stroke(g,2,1,x,y,-u-2,10-j*2,sky,white);
    }
    g.restore();
  }
  g.restore();
}
function ground(g,a,b,t,small,w){
  if(!a.end){
    var r=24+sin(t*17)*4;
    place(g,a.x,a.y+7,t*.33,1);g.scale(1,.47);
    for(var i=0;i<3;i++){
      g.rotate(pi*2/3);
      stroke(g,-r,0,18,12,33,6,blue,sky);
    }
    g.restore();return;
  }
  var h=b.push[0],z=1-ramp((t-.21)/.64);if(!z||!h)return;
  var l=Math.hypot(h.dx,h.dy);
  var moved=sat(((w.x*16+8-h.x)*h.dx+(w.y*16+14-h.y)*h.dy)/(l*l));
  if(!moved)return;
  place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);
  g.globalAlpha*=z;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,s*2,l*moved,s*3,s*6,6,navy,sky);
    if(!small)stroke(g,0,s*3,l*moved,s*7,s*9,2,blue,mist);
  }
  g.restore();
}
X.kind('skyheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=target(v,a),caster=M.visibleCaster(v,a);
  if(!caster||!w||p.t>=p.dur)return;
  var count=a.taps.length,b=a.taps[count-1],end=a.end,small=M.compactCast(v);
  if(b&&b.x==null)return;
  var x=end?b.x:w.x*16+8,y=end?b.y:w.y*16+6;
  var age=v.gclk-(b?b.at:a.at);
  var angle=end?b.angle:Math.atan2(y-caster.y*16-6,x-caster.x*16-8);
  if(a.s<0)angle=pi-angle;
  angle=Math.atan2(sin(angle),cos(angle));
  if(v.calmN){
    if(p.L&&!end){
      place(g,a.x,a.y+5,0,.55);g.scale(a.s,1);greave(g,a.big,0,.56,0,true);g.restore();
    }
    return;
  }
  if(!p.L){ground(g,a,b,end?age:v.gclk-a.at,small,w);return;}
  var prev=count?a.times[count-1]:0;
  var travel=end?1:Math.min(.999,sat(age/(a.times[count]-prev)));
  var height=Math.max(29,Math.min(64,y-v.cam.y-13));
  if(a.big&&(!end||age<.32)){
    var q=count<a.pieces?.58*(count+travel)/a.pieces:.58+.42*travel;
    place(g,x,y,0,1);g.scale(a.s,1);
    g.globalAlpha*=end?1-ramp(age/.32):.49+.51*ramp(q*3);
    dragon(g,q,height,small);g.restore();
  }
  if(end&&b.hits.length)blast(g,a,b,age,small);
  kick(g,a,x,y,angle,travel,age,small,height);
  if(b)impact(g,a,b,age);
  if(a.drain&&age<.58){
    var u=sat(age/.58);
    place(g,x+14*a.s,y+20*u,0,(1-u*u)*(.44+a.drain*.011));
    poly(g,ink,[-11,-5,0,0,11,-5,11,3,0,10,-11,3]);
    poly(g,orange,[-9,-2,0,2,9,-2,9,2,0,8,-9,2]);g.restore();
  }
}});
// 발밑에 말려든 구름은 끝 타격 뒤에야 밖으로 흐른다.
M.solo.mori={floor:1,delay:.08,span:.93,
  scene:function(g,p){
    var a=p.skyheel,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    for(var i=0;i<3;i++){
      var d=i*8+9,q=p.h*7+2*i;
      stroke(g,p.x-24*a.s,p.y+d*sin(q),p.x,p.y,14*cos(q),3,blue,mist);
    }
  },
  draw:function(g,p,t,v){
    var a=p.skyheel,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||!target(v,a)||M.compactCast(v))return;
    for(var s=-1;s<=1;s+=2){
      for(var i=0;i<4;i++){
        var f=sat((t-.04*i)/.87),k=sin(pi*f);
        if(!k)continue;
        place(g,b.x+s*(27+54*out(f)-i*8),b.y+9-i*3-(14+i*6)*k,s*f*3,k);
        poly(g,ink,[-9,0,1,-5,6,-1,3,5,-4,4]);poly(g,blue,[-7,0,1,-4,5,-1,2,4,-4,3]);
        poly(g,sky,[-7,0,1,-4,5,-1,-2,0]);g.restore();
      }
    }
  }
};
})(DS);
