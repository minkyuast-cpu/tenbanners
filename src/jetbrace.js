// 두 번 구른 장화가 돌아 차고, 각성하면 양쪽에서 발사한 쇠장갑이 맞물린다.
// 충돌 뒤에는 보호막의 푸른 판과 도발의 붉은 분사구가 따로 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#10162e',navy='#1c346e',blue='#2069cb',sky='#42d9fa',ice='#b5f6ff',steel='#647fa9',
    white='#fffde9',wine='#842034',red='#ed3035',orange='#ff851a',gold='#ffcf34',sun='#fff59b';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.jet,e=ev[i],v=c.V,b={at:v.gclk,x:e.from[0]*16+8,y:e.from[1]*16+8,hits:[],push:[],blocked:[],gift:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt'){
      M.readTaunt(c,h,e.ids);
      if(a.calls.length)M.wearWhile(c,M.taunting,flare,suit);
    }
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.id===a.id&&M.wardEvent(c,w,ev,i,guard))a.ward=w.vow.shd;
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)b.gift.push(h.id);
    }else if(!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0){
      if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid))b.hits.push(h.id);
      if(h.t==='shd'&&h.v>0)b.blocked.push(h.id);
      if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
        b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(a.ward)c.sfx('shield');
  if(!b.hits.length){if(b.blocked.length)c.sfx('guard');return;}
  var big=a.big,x=e.from[0],y=e.from[1],cols=[gold,ice,red];
  if(e.last){
    c.boom(big?'boom':'slam').shake(big?.45:.28).stop(big?.09:.06).light(x,y-(big?1:0),44,sun,.75,.3);
    if(v.calmN)return;
    if(big)c.flash(sun,.09).wash(red,.08,.62);
    c.spray(x,y-.2,cols,big?18:12,-pi/2,3,{spd:125,up:44,life:.55,size:2});
    c.fx('shock',{x:x,y:y+.2,r0:8,r:big?62:50,w:5,c:gold,dust:ice,dur:.5});
  }else if(e.t==='beat'){
    c.boom(big?'punch':'slam').shake(big?.18:.28);
    if(!big&&!v.calmN){
      var side=(e.i?1:-1)*a.s*2.45;
      c.fx('crack',{x:x+side,y:y+.5,r:22,n:7,c:gold,dur:1.18});
      c.ring(x+side,y+.4,31,sun,{dur:.35,w:2});
    }
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hooni',big),{guest:'hooni',tier:big?5:4,own:1,
    motion:big?'두 주먹을 맞부딪쳐 쇠장갑 끼기':'쇠 장화로 두 번 구르고 돌려 차기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.5).castPose(gold).sfx('ready').light(c.ux,c.uy,36,gold,.45,.5);
      if(big)c.sfx('fire');
      M.windup(c,big?'rise':'hop',big?.4:c.e.dur,4);
      var a=M.bindCast(c,'jet',read,{big:big,owner:c.u,s:c.u.face<0?-1:1,T:c.S.beats,taps:[],calls:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('jetSkid',{a:a,dur:c.e.dur+1.04});
      c.fx('wi_kr_hooni',{a:a,dur:c.e.dur+.81});
    },cancel:M.cancelCast
  });
});
// 손등의 경첩은 정강이와 같은 두꺼운 유리 덮개를 쓴다.
function cap(g,small){
  poly(g,ink,[-12,-8,-6,-13,7,-13,12,-7,10,7,1,13,-9,8]);
  poly(g,blue,[-10,-7,-5,-11,6,-11,10,-6,8,6,1,10,-7,7]);
  poly(g,sky,[-10,-7,-5,-11,6,-11,9,-6,2,-2,-7,3]);
  poly(g,white,[-10,-7,-5,-11,6,-11,0,-8,-8,-3]);
  poly(g,navy,[-7,4,2,-1,9,-4,8,5,1,10]);
  poly(g,ice,[-6,5,2,2,8,-2,6,3,1,7]);
  if(!small){oval(g,-3,-4,3,3,ink);oval(g,-3,-4,1.8,1.8,gold);box(g,white,-4,-6,2,2);}
}
function jet(g,k,small){
  if(k<=0)return;
  place(g,0,0,0,1);g.scale(k,1);
  poly(g,wine,[1,-10,-28,-7,-20,-4,-47,0,-19,5,-24,9,1,10]);
  poly(g,orange,[1,-8,-23,-6,-15,-3,-42,0,-14,4,-21,6,1,8]);
  poly(g,sun,[1,-6,-14,-3,-9,-1,-33,0,-12,2,-15,5,1,6]);
  poly(g,white,[1,-4,-22,0,1,4]);
  if(!small){stroke(g,-3,-9,-35,-12,2,3,red,gold);stroke(g,-5,10,-44,14,-4,3,orange,sun);}
  g.restore();
}
function fist(g,k,small){
  place(g,-30,0,0,1);jet(g,k,small);g.restore();
  poly(g,ink,[-33,-12,-22,-11,-16,-16,4,-15,15,-10,14,11,5,15,-19,14,-23,10,-33,12]);
  poly(g,steel,[-31,-9,-20,-8,-15,-13,6,-12,10,10,-18,12,-21,8,-31,9]);
  poly(g,blue,[-24,-9,-16,-13,6,-12,-1,10,-17,11,-23,7]);
  poly(g,white,[-24,-9,-16,-13,6,-12,-9,-10,-22,-4]);
  box(g,wine,-31,-10,5,20);box(g,red,-31,-10,5,13);box(g,sun,-31,-9,5,4);
  for(var j=0;j<4;j++){
    place(g,j===0||j===3?15:18,-10.4+j*6.9,.05*(j-1),1);
    poly(g,ink,[-14,-4,-2,-4,1,-1,0,3,-4,5,-14,4,-17,0]);
    poly(g,steel,[-13,-2.6,-3,-2.6,-1,0,-3,2.6,-13,2.6]);
    poly(g,ice,[-13,-2.6,-3,-2.6,-1,0,-8,1,-13,0]);
    poly(g,white,[-12,-2.6,-3,-2.6,-2,-1,-9,-1]);
    if(!small)box(g,navy,-7,-2,1.7,4);
    g.restore();
  }
  place(g,-11,-1,.21,.98);cap(g,small);g.restore();
  poly(g,ink,[-13,10,-6,2,4,4,5,10,0,11,-4,16,-11,15]);
  poly(g,red,[-11,10,-5,4,2,5,3,9,-2,9,-6,14,-10,13]);
  poly(g,gold,[-10,10,-5,4,2,5,2,7,-4,7]);
}
function boot(g,small){
  poly(g,ink,[-16,-62,13,-62,15,-25,31,-18,40,-10,40,1,-21,1,-19,-20,-14,-24]);
  poly(g,steel,[-14,-60,11,-60,13,-24,31,-15,37,-9,37,-3,-18,-3,-17,-18,-12,-23]);
  poly(g,ice,[-11,-54,6,-54,9,-24,-3,-19,-13,-23]);
  poly(g,white,[-10,-54,-4,-54,-5,-21,-13,-23]);
  poly(g,blue,[-16,-18,8,-23,24,-17,35,-10,15,-9,1,-5,-17,-7]);
  poly(g,ice,[4,-19,11,-21,27,-15,34,-10,21,-13]);
  box(g,ink,-19,-64,35,11);box(g,red,-17,-62,31,7);box(g,gold,-17,-62,31,2);
  box(g,wine,-19,-7,57,6);box(g,red,-19,-7,57,3);
  for(var i=0;i<6;i++)box(g,ink,-16+9*i,-4,4,4);
  place(g,-1,-32,.1,1.12);cap(g,small);g.restore();
  if(!small)for(i=0;i<3;i++)box(g,navy,3+i*5,-17+i,2,5);
}
// 손목과 종아리에 닿은 쇠판은 피격 때 앞으로 포개지고 흡수량에 따라 빛이 줄어든다.
function arm(a,w,v,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,r=M.wrist(a,name,still?'':pose);
  var k=l?sin(pi*sat(l.t)):0,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0,j=still?0:step===1?1:step===2?-1:0;
  return {x:r.x+.48*j+1.7*k+.8*h,y:r.y-.65*j-h,angle:r.angle-.24+.17*j-.6*h+(l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))*k:0),
    z:r.z*(still?1:.55+.45*out((v.gclk-a.end.at)/.32)),walk:j,hit:h,k:k};
}
function suit(a,w,v){return v.calmN?1:1+(a.big?.22:.16)*out((v.gclk-a.end.at)/.34);}
function flare(g,a,w,v,front,name,pose,step){
  var r=arm(a,w,v,name,pose,step),k=r.k,bright=v.calmN?.44:.55+.14*sin(14*v.gclk)+k*.55;
  if(!front){
    place(g,-5+r.walk*.46,-5-r.walk*.81-.44*r.hit,-.27+.21*r.walk,.28*r.z);
    place(g,0,0,1.22,.67);jet(g,bright,true);g.restore();
    box(g,ink,-8,-10,16,21);box(g,red,-6,-8,12,17);box(g,sun,-5,-6,10,4);
    g.restore();return;
  }
  place(g,r.x+.7,r.y,r.angle,.32*r.z);
  place(g,-8,0,1.13,.53);jet(g,bright,true);g.restore();
  box(g,ink,-9,-10,22+k*10,20);box(g,wine,-7,-8,18+k*10,16);box(g,red,-7,-8,18+k*10,9);
  box(g,gold,-6,-7,16+k*10,3);
  for(var i=0;i<3;i++)box(g,sun,11+k*10,-8+6*i,4,4);
  g.restore();
}
function guard(g,a,w,v,front,name,pose,step){
  var r=arm(a,w,v,name,pose,step),ratio=sat(w.vow.shd.p/w.vow.full);
  place(g,r.x+3.9+r.k*2,r.y,r.angle,.29*r.z*(1+.29*r.hit));
  cap(g,true);
  box(g,navy,-8,-6,15,4);box(g,white,-8,-6,15*ratio,3);
  g.restore();
  for(var s=-1;s<=1;s+=2){
    place(g,(2.9+r.hit+s*r.walk*.36)*s,-1.9+r.walk*s*.55+.32*r.k,.19*s*r.walk,.14*r.z);
    cap(g,true);g.restore();
  }
}
// 쇠 장화가 두 박자를 찍고 발등의 푸른 판이 부채꼴 궤적을 그린다.
function sweep(g,z,len,w,c){
  g.beginPath();g.arc(0,0,51+w,z-len,z);g.arc(0,0,51-w,z,z-len,true);g.closePath();
  g.fillStyle=c;g.fill();
}
function stamp(g,a,v,t,d,small){
  var T=a.T,q=a.end?1:sat((t-T[1])/(T[2]-T[1]));
  for(var i=0;i<2;i++){
    var u=sat((t-(T[i-1]||0))/(T[i]-(T[i-1]||0))),s=i?1:-1;
    if(i&&!u||!i&&q||q>.55)continue;
    var lift=1-u*u,up=ramp(q*2);
    place(g,41*s,9-49*lift-24*up,s*(-.17*lift+.33*up),.84);
    g.scale(s,1-.1*(1-lift));g.globalAlpha*=1-up;
    if(!small)for(var j=0;j<3;j++)stroke(g,-14+j*14,-18,-14+j*14,-67-9*j,0,5,blue,ice);
    boot(g,small);g.restore();
  }
  if(!q)return;
  var back=ramp((d-.12)/.48),z=-2.72+3.2*q+2.53*out(d/.34);
  g.save();g.globalAlpha*=1-back;
  g.save();g.scale(1,.59);
  g.globalAlpha*=.43;sweep(g,z,2.83*q,12,orange);g.globalAlpha*=2;
  sweep(g,z,2.22*q,7,gold);sweep(g,z,1.89*q,3,white);g.restore();
  place(g,cos(z)*52,sin(z)*30-3,z+pi*.5,.79-.32*back);
  g.translate(-14,17);boot(g,small);g.restore();g.restore();
}
// 한 바퀴 반을 엇갈려 돈 뒤 양옆에서 멈춘다. 마지막 박자에만 두 주먹이 맞닿는다.
function flight(g,a,v,t,d,small){
  var T=a.T,spin=a.end?1:sat(t/T[2]),q=a.end?1:sat((t-T[2])/(T[3]-T[2]));
  var z=pi*(.5+2.5*spin),close=ramp(q),lift=sin(q*pi),back=ramp((d-.12)/.5),pulse=1-ramp(d/.2);
  if(v.calmN){z=pi;spin=.8;close=.12;lift=back=0;}
  for(var j=0;j<2;j++){
    var s=j?-1:1,r=z+j*pi,radius=35+23*out(spin*6);
    var x=cos(r)*radius*(1-close)-s*(17*close+14*lift+14*back);
    var y=sin(r)*radius*.55*(1-close)-4-12*close-17*lift-14*sin(pi*back);
    var dir=r+pi*.5+pi*.5*ramp((spin-.8)*5),size=(.76+.23*out(spin*6)+.04*close)*(1-.65*back);
    if(v.calmN)dir=j?pi:0;
    g.save();g.globalAlpha*=1-back;
    if(!v.calmN&&close<1){
      g.save();g.scale(1,.55);g.translate(0,-6);g.scale(radius/51,radius/51);
      g.globalAlpha*=.79*(1-close);
      sweep(g,r,2*sat(spin*6+.12),7,red);sweep(g,r,1.59*sat(spin*6+.12),4,gold);
      sweep(g,r,1.43*sat(spin*6+.12),1.8,white);g.restore();
    }
    place(g,x,y,dir+s*.8*back,size);
    g.scale(1-.08*(a.end?pulse:0),cos(dir)<0?-1:1);
    fist(g,v.calmN?.34:(.54+.19*sin(49*t)+.47*lift)*(1-back),small);
    g.restore();g.restore();
  }
}
function strike(g,a,b,v,small){
  var d=v.gclk-b.at,last=a.end===b,k=1-sat(d/(last?.35:.13)),big=a.big;
  if(!k)return;
  var hits=b.hits,blocked=b.blocked;
  for(var i=0;i<hits.length+blocked.length;i++){
    var block=i>=hits.length,w=v.vu[block?blocked[i-hits.length]:hits[i]];
    if(!w||w.gone||w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+6;
    place(g,x,y,Math.atan2(y-b.y+2,x-b.x),k*(last?1:.55));
    if(block){
      poly(g,sky,[-1,-10,6,0,-1,10,2,0]);
      poly(g,white,[-2,-9,4,0,-2,9,1,0]);
    }else{
      g.scale(1,a.taps.length%2?1:-1);
      poly(g,wine,[-6,-1,4,-4,13,-16,10,-7,23,-9,13,-1,17,6,2,3]);
      poly(g,big?gold:ice,[-5,0,4,-3,11,-12,9,-5,20,-8,11,0,14,5,0,2]);
      poly(g,white,[-5,0,9,-7,6,-3,16,-5,9,0,12,4]);
      if(!small)stroke(g,-4,8,22,11,-8,4,orange,sun);
    }
    g.restore();
  }
}
X.kind('wi_kr_hooni',{L:1,draw:function(g,p,f,time,v,x,y){
  // 한 조각만 보는 장비 견본도 전장의 같은 장화와 주먹을 돌린다.
  var a=p.a;
  if(!a){
    place(g,x,y,Math.atan2(p.dy,p.dx),.87);
    if(p.up)fist(g,p.still?.45:sin(pi*f),p.lean);else boot(g,p.lean);
    g.restore();return;
  }
  var w=M.visibleCaster(v,a);if(!w||v.calmN&&a.end)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(d>.62)return;
  place(g,a.end?a.end.x:w.x*16+8,a.end?a.end.y:w.y*16+8,0,small?.83:1);g.scale(a.s,1);
  if(a.big)flight(g,a,v,t,d,small);
  else if(v.calmN){place(g,-43,8,0,.69);boot(g,true);g.restore();}
  else stamp(g,a,v,t,d,small);
  if(a.big&&a.end&&d<.32&&a.end.hits.length){
    var h=1-d/.32;
    for(var i=0;i<8;i++){
      var z=i*pi/4;
      stroke(g,0,-16,cos(z)*23,-16+sin(z)*32,4,11*h,orange,white);
    }
    oval(g,0,-16,6*h,16*h,sun);oval(g,0,-16,4*h,13*h,white);
  }
  g.restore();
  if(!v.calmN&&a.taps.length)strike(g,a,a.taps[a.taps.length-1],v,small);
}});
// 밀릴 수 없었던 적에게는 바닥을 긁은 자국이 남지 않는다.
X.kind('jetSkid',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end;if(!b||!M.visibleCaster(v,a)||v.calmN)return;
  var d=v.gclk-b.at,k=out((d+.02)/.22);
  if(d>=1)return;
  for(var i=0;i<b.push.length;i++){
    var h=b.push[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var len=Math.hypot(h.dx,h.dy)*k;
    place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);g.globalAlpha*=1-ramp((d-.28)/.72);
    poly(g,ink,[0,-1,len,-4,len,4,0,1]);
    for(var s=-1;s<=1;s+=2)stroke(g,0,s,len,s*3,-s,3,a.big?red:blue,a.big?gold:ice);
    g.restore();
  }
}});
M.solo.hooni={floor:0,delay:.04,span:.76,
  scene:function(g,p){
    var a=p.jet;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*(40+6*p.pulse),p.y+8,s*.1,1);g.scale(s,1);
      poly(g,navy,[-22,0,-14,-5,16,-5,26,0,14,5,-14,5]);
      poly(g,blue,[-20,0,-13,-4,16,-4,23,0,13,3,-13,3]);
      for(var j=0;j<4;j++)box(g,j===a.taps.length%4?white:gold,-11+j*7,-3,4,4);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.jet,w=a&&M.visibleCaster(v,a),b=a&&a.end;if(!w||!b||v.calmN)return;
    var k=ramp(t),x=w.x*16+8,y=w.y*16+8,r=M.worn(v,w,'vow');
    if(r&&r.a===a)for(var s=-1;s<=1;s+=2){
      var px=b.x+s*36,py=b.y-16,tx=px*(1-k)+(x+s*4)*k,ty=py*(1-k)+y*k-25*sin(pi*k);
      stroke(g,px,py,tx,ty,-21*s,8,blue,sky);
      place(g,tx,ty,s*(1-k)*pi,.76-.58*k);cap(g,false);g.restore();
    }
    for(var i=0;i<b.gift.length;i++){
      var ally=v.vu[b.gift[i]];
      if(!ally||ally.gone||ally.u.dead||ally.u.veil||ally===w)continue;
      var dx=(ally.x-w.x)*16,dy=(ally.y-w.y)*16;
      stroke(g,x+dx*k*.66,y+dy*k*.66,x+dx*k,y+dy*k,6,6,orange,sun);
    }
  }
};
})(DS);
