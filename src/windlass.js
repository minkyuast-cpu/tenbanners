// 양팔의 울림포. 한 번에 양쪽을 울리거나, 한쪽씩 쏜 뒤 둘을 함께 울린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#21132a',wine='#742433',rust='#bf4020',fire='#ff691d',gold='#ffc339',cream='#fff3ae',
  white='#fffef1',deep='#163952',teal='#087781',aqua='#59ffe8';

function read(c,events,i){
  var a=c.windlass,v=c.V,e=events[i],ids=e.ids||[],w=c.v;
  var b={at:v.gclk,x:(w?w.x:c.ux)*16+8,y:(w?w.y:c.uy)*16+7,hits:[],shoves:[],
    side:e.last?0:a.taps.length?-a.s:a.s,last:!!e.last};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',carry);
    var z=v.vu[h.id];
    if(!z||z.gone||z.u.veil||z.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(h.id);
    // 밀림은 피해와 따로 판정한다. 뒤가 막혀 제자리에 남았으면 자국도 남지 않는다.
    if(h.t==='knock'&&!h.pull&&(z.tx!==h.x||z.ty!==h.y))
      b.shoves.push({id:h.id,x:z.x*16+8,y:z.y*16+12,tx:h.x*16+8,ty:h.y*16+12});
  }
  if(!e.last){
    if(b.hits.length)c.sfx('punch').shake(.15);
    if(!c.calm){c.pose('back',.14,3,b.side,0);a.pose=w&&w.skp;}
    return;
  }
  c.boom('shout');
  if(b.hits.length)c.sfx('punch').shake(a.big?.44:.34).stop(a.big?.08:.06);
  if(c.calm)return;
  c.light(c.ux,c.uy,a.big?52:44,gold,.68,.32);
  if(M.compact(v))return;
  for(var j=0;j<b.hits.length&&j<8;j++){
    var t=v.vu[b.hits[j]];
    c.burst(t.x,t.y-.25,[rust,gold,cream,teal],4,{spd:66,up:38,life:.46,grav:160,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chewie',big),{guest:'chewie',tier:big?5:4,own:1,
    motion:big?'양팔의 포를 번갈아 쏜 뒤 함께 쏘기':'두 팔을 벌려 포 소리로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.77).castPose(gold).sfx('wolfHowl');
      var times=M.beatTimes(c.S);
      if(!c.calm)c.pose('rise',times[0],3);
      var a=M.bindCast(c,'windlass',read,{big:big,times:times,taps:[],s:c.u.face<0?-1:1,pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
      c.fx('windlassWake',{a:a,dur:c.e.dur+.92});
      c.fx('windlassGuns',{a:a,dur:c.e.dur+.84});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.windlass.pose)c.v.skp=null;
    }
  });
});

// 구리 나팔의 푸른 입, 뒤로 밀리는 관, 열린 틈으로 새는 불빛.
function horn(g,big,k,small){
  var rim=big?aqua:cream;
  if(small){
    // 손목에서는 겹친 테와 가는 선을 생략하고, 움직이는 포구와 축만 남긴다.
    var x=21-7*k;
    poly(g,ink,[-12,-6,5,-8,x,-15,x+6,-9,x+6,10,x,15,6,8,-12,6]);
    poly(g,rust,[-10,-4,7,-5,x,-12,x,12,7,5,-10,4]);
    poly(g,gold,[-10,-4,7,-5,x,-12,x,2,4,-1,-10,2]);
    oval(g,x,0,4,12,deep);oval(g,x,0,2,6+k*4,rim);
    oval(g,0,0,10,10,ink);oval(g,0,0,8,8,big?teal:fire);
    // 포가 뒤로 밀리면 휘어진 틈 사이로 안쪽 관이 드러난다.
    g.fillStyle=ink;g.fillRect(-4,-3,8,6);g.fillStyle=rim;g.fillRect(-3,-2,2+4*k,4);return;
  }
  if(big){
    place(g,-5,0,.49*k,1);
    poly(g,ink,[-2,-3,-16,-17,-4,-14,4,-3,0,6,-16,11]);
    poly(g,teal,[-1,-4,-13,-15,-5,-12,3,-3,0,4,-12,9]);
    poly(g,aqua,[-1,-4,-13,-15,-5,-11]);g.restore();
  }
  poly(g,ink,[-15,-3,-12,-7,5,-8,16,-5,16,5,5,8,-12,7,-15,3]);
  poly(g,wine,[-13,-3,-11,-5,4,-6,11,-4,10,4,3,6,-11,5,-13,2]);
  poly(g,fire,[-13,-2,-10,-5,6,-5,6,0,-8,2]);
  g.fillStyle=gold;g.fillRect(-11,-6,2,12);g.fillRect(-7,-6,2,12);
  place(g,-7*k,0,0,1);
  poly(g,ink,[3,-5,13,-8,22,-15,22,15,13,8,3,5]);
  poly(g,rust,[4,-4,14,-7,21,-13,21,13,14,7,4,4]);
  poly(g,gold,[4,-4,14,-7,21,-13,21,2,8,1]);
  poly(g,cream,[6,-3,13,-6,20,-10,20,-7]);
  oval(g,21,0,6,15,ink);oval(g,21,0,4.5,13,gold);
  oval(g,22,0,3.4,11,deep);oval(g,22,0,2,5+4*k,rim);
  if(k>.04){
    poly(g,gold,[19,0,22,-10*k,25,-4*k,23+18*k,0,25,4*k,22,10*k]);
    poly(g,white,[19,0,22,-6*k,23+13*k,0,22,6*k]);
  }
  g.restore();
  // 위쪽은 마모된 구리판, 아래쪽은 그늘진 주철. 반동 때 밀대가 두 고정쇠 사이를 오간다.
  poly(g,ink,[-10,-6,-7,-10,3,-10,9,-6,8,7,3,10,-7,9,-10,5]);
  poly(g,wine,[-8,-5,-6,-9,3,-8,8,-6,6,6,2,8,-6,7,-8,4]);
  poly(g,gold,[-9,-4,-6,-9,2,-9,8,-5,4,-3,-7,-3]);
  poly(g,cream,[-7,-7,-6,-9,2,-9,5,-7]);
  g.fillStyle=ink;g.fillRect(-7,-4,14,8);
  g.fillStyle=big?teal:rust;g.fillRect(-6,-3,12,5);
  var stop=4-8*k;
  g.fillStyle=rim;g.fillRect(-6,-2,stop+6,2);
  g.fillStyle=ink;g.fillRect(stop-2,-6,4,12);
  g.fillStyle=gold;g.fillRect(stop-1,-6,2,11);
  g.fillStyle=cream;g.fillRect(stop-1,-5,2,3);
  g.fillStyle=rust;g.fillRect(-5,5,8,1);
}
// 두꺼운 쇠줄이 활처럼 당겨졌다가 반동으로 처진다.
function pair(g,a,v,w){
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(a.end&&(d>.67||still))return;
  var fold=ramp((d-.28)/.39),up=still?.65:out((t+.03)/a.times[0]);
  for(var s=-1;s<=1;s+=2){
    var arm=s===a.s?0:1,b=a.end||(a.big&&a.taps[arm]),age=b?v.gclk-b.at:0;
    // 0.1초 전부터 관을 눕히되 장전된 포의 반동은 실제 판정에서 시작한다.
    var next=a.big&&!b?a.times[arm]:a.times[a.times.length-1];
    var aim=still||a.end?0:ramp(1-(next-t)/.1);
    var open=still?0:b?1-ramp(age/(b.last?.34:.22)):0;
    var kick=open*(1-.4*open),turn=still?0:a.big?ramp((t-a.times[1])/.34):up;
    var swing=aim*.79+open;
    var angle=(-1.14+.34*up-.57*turn)*(1-swing)+.35*open;
    if(a.end)angle=.08+.68*ramp(d/.22)-1.73*fold;
    var size=(a.big?1.15:.98)*(small?.72:1)*(.74+.26*up)*(1-.68*fold);
    var x=(16+17*up+7*turn-14*kick)*(1-.8*fold),y=(-5-10*up-4*turn+18*swing+13*ramp(d/.29))*(1-fold);
    place(g,w.x*16+8,w.y*16+6,0,1);g.scale(s,1);g.globalAlpha*=1-fold;
    if(!small){
      stroke(g,5,0,x,y,11+18*kick,6,ink,fire);
      stroke(g,5,0,x,y,11+18*kick,2,gold,cream);
    }
    place(g,x,y,angle,size);
    if(open>.01&&!small){
      stroke(g,20,-10,26+19*open,-14*open,-9,6*open,fire,cream);
      stroke(g,20,10,26+19*open,14*open,9,6*open,fire,cream);
    }
    horn(g,a.big,open,small);g.restore();g.restore();
  }
}

// 울음소리가 밀어낸 자리에는 짧은 흙먼지와 두 줄의 홈만 남긴다.
X.kind('windlassWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end;if(!b||v.calmN||!M.visibleCaster(v,a))return;
  var t=(v.gclk-b.at)/.88;if(t>=1)return;
  g.save();g.globalAlpha*=1-ramp((t-.29)/.71);
  for(var i=0;i<b.shoves.length;i++){
    var r=b.shoves[i],w=v.vu[r.id];if(!w||w.gone||w.u.veil)continue;
    var x=r.tx-r.x,y=r.ty-r.y,len=Math.hypot(x,y)*out(t/.31);
    place(g,r.x,r.y,Math.atan2(y,x),1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,s*2,len,s*3,0,3.5,ink,rust);
      if(!M.compact(v))stroke(g,len*.4,s*3,len+2,s*(3+10*t),s*4,3*(1-t),gold,cream);
    }
    g.restore();
  }
  g.restore();
}});
function roar(g,a,b,v){
  var small=M.compact(v),q=(v.gclk-b.at)/(b.last?.72:.3);
  if(q>=1)return;
  var z=out(q),wide=b.last?(a.big?66:57):43;
  for(var s=-1;s<=1;s+=2){
    if(b.side&&s!==b.side)continue;
    var radius=18+wide*z,h=radius*.69;
    place(g,b.x,b.y,0,1);g.scale(s,1);g.globalAlpha*=(1-q)*.92;
    stroke(g,radius*.31,-h,radius*.31,h,-radius*1.34,small?4:10,fire,cream);
    if(!small){
      stroke(g,radius*.51,-h*.91,radius*.48,h*.91,-radius*1.27,4,gold,white);
      for(var j=-1;j<=1;j++){
        place(g,cos(j*.54)*radius,sin(j*.54)*h,.54*j,1-q*.78);
        poly(g,a.big?aqua:cream,[-10,-5,9,0,-10,5,-5,0]);g.restore();
      }
    }
    g.restore();
  }
}
X.kind('windlassGuns',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  if(!v.calmN)for(var i=0;i<a.taps.length;i++)roar(g,a,a.taps[i],v);
  pair(g,a,v,w);
  if(v.calmN)return;
  // 맞은 적을 따라가며 그 순간의 포구 쪽으로 꺾인 불꽃을 그린다.
  for(i=0;i<a.taps.length;i++){
    var b=a.taps[i],q=(v.gclk-b.at)/(b.last?.21:.13);if(q>=1)continue;
    for(var j=0;j<b.hits.length;j++){
      var u=v.vu[b.hits[j]];if(!u||u.gone||u.u.veil)continue;
      var x=u.x*16+8,y=u.y*16+7;
      place(g,x,y,Math.atan2(y-b.y,x-b.x)+b.side*.54,(b.last?1:.7)*(1-q));
      poly(g,fire,[-12,0,-2,-2,1,-10,4,-2,14,0,4,2,1,10,-2,2]);
      poly(g,white,[-8,0,0,-1,1,-7,3,-1,10,0,3,1,1,7,0,1]);g.restore();
    }
  }
}});

// 남은 공격 강화의 실제 주인에게만 작은 포가 달린다. 발걸음마다 포의 무게가 앞뒤로 쏠린다.
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,pose),l=!still&&w.lunge;
  var stride=!still&&step&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var recoil=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var load=still?1:out((v.gclk-a.end.at+.02)/.53);
  var kick=l?sin(pi*sat(l.t)):0;
  if(!front){
    place(g,-4.5,-6+stride*.75,.7+stride*.18+.35*recoil,h.z*load*.29);
    g.scale(-1,1);horn(g,a.big,.45*kick,true);g.restore();return;
  }
  var angle=h.angle-.48+.24*stride-.69*recoil;
  if(l){
    var dir=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(dir),cos(dir))*kick;
  }
  place(g,h.x,h.y,angle,h.z*load*(.39+.08*kick));
  if(kick&&!M.compact(v)){
    stroke(g,20,-15,20,15,-41*kick,10*kick,fire,cream);
    poly(g,white,[17,0,24,-6*kick,25+22*kick,0,24,6*kick]);
  }
  horn(g,a.big,kick,true);g.restore();
}
M.solo.chewie={floor:0,delay:.19,span:.79,
  scene:function(g,p){
    var a=p.windlass;if(!a||a.cut||a.end)return;
    var q=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(66-20*q),p.y-5,p.x+s*20,p.y-24,s*13,6*q,gold,cream);
  },
  draw:function(g,p,t,v){
    var a=p.windlass,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;
    // 포에서 빠져나온 두 개의 쇠뭉치가 서로 반대편 손목에 다시 걸린다.
    var k=ramp(t),h=sin(pi*k),x=w.x*16+8,y=w.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var dx=s*(42-49*k),dy=-4-h*(s===a.s?39:22);
      stroke(g,x+dx+22*s*h,y+dy+14*h,x+dx,y+dy,-10*s*h,5*h,teal,aqua);
      place(g,x+dx,y+dy,s*k*pi*2,.94-.68*k);
      poly(g,ink,[-12,-4,-4,-4,0,-7,7,-7,11,0,7,7,0,7,-4,4,-12,4]);
      poly(g,gold,[-10,-2,-2,-2,1,-5,6,-5,9,0,6,5,1,5,-2,2,-10,2]);
      oval(g,3,0,4,4,deep);oval(g,3,0,2.5,2.5,aqua);g.restore();
    }
  }
};
})(DS);
