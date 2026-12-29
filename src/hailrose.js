// 눈꽃 나침반. 얼음판은 디딘 칸에 남고, 얼어붙은 두 신발은 둔화에 걸린 적과 함께 걷는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#101539',deep='#212e79',blue='#275ed5',lake='#159fe9',cyan='#51e7ff',ice='#b1fbff',white='#fffefd',
    plum='#761963',ruby='#d3287a',rose='#ff65a7',peach='#ffc4cd',gold='#ffd778';
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function read(c,ev,i){
  var a=c.hail,v=c.V,e=ev[i],b=M.readFall(c,ev,i,null,shoes);
  // 한 번 내지르는 중에도 맞는 박자는 여럿이다. 옮겨 선 뒤에는 새 발밑에서 시작한다.
  b.major=e.t==='beat';b.turn=e.i;
  var count=c.S.tempo.pieces[e.i];
  b.step=((a.taps.length-1)%count+1)/count;
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+13;
  if(e.last){
    // 게이지가 이미 찼거나 빈 사람은 바늘이 오가지 않는다.
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];
      if(h.t!=='gauge'||h.by!==a.id||!w||w.gone||w.u.dead)continue;
      if(h.v<0&&w.u.side!==c.u.side&&e.ids.indexOf(h.id)>=0)a.loss.push({id:h.id,n:-h.v});
      if(a.big&&h.v>0&&w.u.side===c.u.side)a.gift.push({id:h.id,n:h.v});
    }
  }
  if(!b.hits.length||!M.visibleCaster(v,a))return;
  a.blow=b;
  if(!b.major)return;
  var target=seen(v,b.hits[e.i%b.hits.length]);
  if(target&&!v.calmN){
    var angle=Math.atan2(target.y-c.v.y,target.x-c.v.x);
    c.lunge(.76*cos(angle),.76*sin(angle));a.jab=c.v.lunge;
  }
  if(!e.last){
    c.sfx('punch');if(!v.calmN)c.light(c.v.x,c.v.y,22,cyan,.45,.12);
    return;
  }
  c.boom('iceBreak').shake(a.big?.4:.26).stop(a.big?.08:.05);
  if(v.calmN)return;
  c.light(c.v.x,c.v.y,a.big?44:34,ice,.78,.3);
  if(!M.compactCast(v))c.burst(c.v.x,c.v.y-.2,[ice,white,rose],a.big?14:7,{spd:116,up:15,life:.48,size:2,flat:1});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akaza',big),{tier:big?5:4,own:1,guest:'akaza',
    motion:big?'두 겹 눈꽃을 깨고 동료에게 바늘 보내기':'눈꽃 바늘을 돌려 얼음 주먹 뻗기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.52).castPose(cyan).sfx('freeze');
      var a=M.bindCast(c,'hail',read,{big:big,s:c.u.face<0?-1:1,source:c.v,x:c.ux*16+8,y:c.uy*16+13,
        taps:[],slow:[],loss:[],gift:[],ready:c.S.beats[0]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'sink',c.S.beats[0],big?6:4);
      c.fx('hailrose',{a:a,L:0,dur:c.e.dur+.94});
      c.fx('hailrose',{a:a,L:1,dur:c.e.dur+.61});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.hail.jab&&c.v.lunge===c.hail.jab)c.v.lunge=null;
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 두 면의 빛이 다른 바늘. 판에서 떨어진 뒤에도 같은 면이 앞을 본다.
function point(g,pink){
  poly(g,ink,[-10,0,0,-6,12,0,0,6]);
  poly(g,pink?ruby:blue,[-8,0,0,-5,10,0,0,5]);
  poly(g,pink?rose:cyan,[-8,0,0,-5,10,0,0,2]);
  poly(g,pink?peach:white,[-8,0,0,-5,10,0,0,-2]);
  poly(g,white,[-3,0,0,-2,3,0,0,2]);
}
// 얼음 덧신의 날은 두 발이 엇갈릴 때 어긋난다. 발을 뻗으면 뒤에 서리가 끌리고 맞으면 날이 갈라진다.
function shoes(g,a,w,v,front,name,pose,step){
  var k=sat(w.u.st.slow.t/w.snare.full),still=v.calmN;
  var stride=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var kick=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?.64:0;
  var hit=still?0:w.hit?1-ramp(w.hit.t):pose==='hit'?.76:0,cast=!still&&pose==='cast'?1:0;
  for(var j=-1;j<=1;j+=2){
    var foot=j*stride,lift=Math.max(foot,0)+(j>0?kick:0);
    var x=j*(2.8+hit+kick+stride*1.6),y=-.6-lift*1.7-.8*cast;
    place(g,x,y,.2*foot-.38*j*hit-.27*kick,.77+.23*k);
    if(!M.compact(v)&&lift>.1)stroke(g,1,0,-4-7*lift,1+2*lift,1,2*lift,blue,ice);
    poly(g,ink,[-4,0,-3,-4,2,-3,4,0,3,1,-3,1]);
    poly(g,blue,[-3,0,-2,-3,2,-2,3,0]);
    poly(g,ice,[-3,0,-2,-3,0,-1,2,-2,3,0,0,0]);
    place(g,-2,-1,-2.18-j*(hit*.58+cast*.31),(.15+.23*k)*(a.big?1.24:1));point(g,a.big&&j>0);g.restore();
    g.restore();
  }
}
// 눈금 네 곳은 고정하고 그 사이에서 여섯 갈래가 핀다. 각성하면 안팎의 가지가 반대로 돈다.
function flake(g,rot,small,big,lit){
  place(g,0,0,rot,1);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,deep,[4,0,28,-5,49,0,28,5]);
    poly(g,cyan,[6,0,31,-3,52,0,31,3]);
    poly(g,white,[8,0,31,-3,52,0]);
    for(var s=-1;s<=1;s+=2){
      poly(g,blue,[20,0,35,s*13,43,s*14,32,0]);
      poly(g,lit?white:ice,[23,0,36,s*12,42,s*14,28,0]);
      if(!small)poly(g,cyan,[34,0,47,s*10,49,s*10,40,0]);
    }
    place(g,51,0,0,.75);point(g,big&&j%2);g.restore();
  }
  g.restore();
}
function dial(g,a,t,end,k,small,still){
  var open=still?1:out((t+.032)/(a.big?.32:.14)),q=still?0:ramp((end-.13)/.62);
  var rot=still?.21:a.s*(.94*open+1.35*t),z=(a.big?1.11:.93)*(.35+.65*open+.045*k);
  place(g,a.x,a.y,0,z);g.scale(1,.64);
  g.globalAlpha*=1-q;
  oval(g,0,0,58,58,'rgba(12,29,84,.65)');
  oval(g,0,0,46,46,'rgba(18,106,187,.49)');
  function rim(r,w,c){
    g.beginPath();g.arc(0,0,r,0,2*pi);g.strokeStyle=c;g.lineWidth=w;g.stroke();
  }
  rim(56,5,deep);rim(58,1.7,ice);rim(53,1.4,cyan);
  if(!small){
    place(g,0,0,-rot*.43,1);
    for(var i=0;i<36;i++){
      g.rotate(pi/18);box(g,i%3?cyan:white,i%3?53:49,-.94,i%3?3:7,1.88);
    }
    g.restore();
  }
  flake(g,rot+q*.9,small,a.big,k>.76);
  if(a.big&&!small){
    place(g,0,0,0,.61);flake(g,-rot,true,false,false);g.restore();
  }
  for(var j=0;j<4;j++){
    g.rotate(pi/2);place(g,60+q*6,0,0,.91);point(g,true);g.restore();
  }
  place(g,0,0,-2.27*rot+.4,1);
  for(j=0;j<2;j++){
    g.rotate(pi);
    poly(g,ink,[0,-8,56,0,0,8]);
    poly(g,j?rose:cyan,[0,-6,53,0,0,6]);
    poly(g,j?peach:white,[0,-6,53,0,0,0]);
  }
  g.restore();
  oval(g,0,0,8,8,deep);oval(g,0,0,5,5,gold);
  g.restore();
  if(end>0&&!still){
    var shock=sat(end/.45),r=(a.big?76:63)*out(shock);
    place(g,a.x,a.y,0,1);g.scale(1,.64);
    if(shock<1){g.globalAlpha*=1-shock;rim(r,5,blue);rim(r+2,2.5,white);}
    g.restore();
  }
}
// 장갑의 마디는 한 칸씩 어긋나고 손등의 얼음 쐐기가 주먹을 내지를 때 뒤로 빠진다.
function glove(g,blueSide,press,small){
  var low=blueSide?deep:plum,mid=blueSide?lake:ruby,high=blueSide?cyan:rose,glow=blueSide?ice:peach;
  poly(g,ink,[-14,-5,-10,-5,-7,-9,7,-9,11,-6,11,6,7,9,-6,9,-10,6,-14,6]);
  poly(g,low,[-10,-4,-6,-8,7,-8,10,-5,10,5,7,8,-6,8,-10,4]);
  poly(g,high,[-8,-4,-6,-7,5,-7,7,-5,7,5,-5,5,-8,2]);
  poly(g,glow,[-8,-4,-6,-7,6,-7,2,-5,-2,-5,-5,0]);
  poly(g,mid,[-7,1,6,-1,5,6,-4,6]);
  for(var i=0;i<4;i++){
    var x=i===0||i===3?3:4,y=-8+4*i;
    box(g,ink,x,y,7,5);box(g,mid,x+1,y+1,5,3);box(g,high,x+1,y+1,4,2);
    if(!small)box(g,white,x+3,y+1,2,1);
  }
  poly(g,ink,[-6,4,2,1,6,4,4,8,-5,8]);
  poly(g,high,[-5,4,2,2,5,4,3,7,-4,7]);poly(g,glow,[-5,4,2,2,5,4,1,3]);
  box(g,ink,-13,-7,6,14);box(g,blue,-12,-6,4,12);box(g,ice,-10,-6,2,10);
  if(!small){
    place(g,-10-4*press,0,0,.65);point(g,blueSide);g.restore();
  }
}
// 한 줄기마다 실제로 맞은 적의 위치를 다시 본다. 같은 프레임에 들어온 연타는 마지막 주먹에 모은다.
function jabs(g,v,a,b,age,small,still){
  var last=!still&&b===a.end,f=still?.37:sat(age/(last?.43:b.major?.21:.135));
  var r=still?.48:out(f*2.6+(last?.12:.1+.48*b.step));
  if(f>=1)return;
  var n=b.hits.length,lim=small?3:last?6:b.major?5:3,angles=[];
  var from=still?0:b.turn;
  for(var j=0;j<n&&j<lim;j++){
    var id=b.hits[(j+from)%n],w=seen(v,id);if(!w)continue;
    var dx=w.x*16+8-a.x,dy=w.y*16+13-a.y,dist=Math.max(10,Math.sqrt(dx*dx+dy*dy));
    // 일렬로 선 적들은 같은 주먹이 꿰뚫는다. 겹친 장갑으로 적을 가리지 않는다.
    var theta=Math.atan2(dy,dx),l;
    for(l=0;l<angles.length;l++)if(cos(theta-angles[l])>.92)break;
    if(l<angles.length)continue;
    angles.push(theta);
    var reach=still?dist+15:dist+4+r*(last?176:84),flip=still?1:(j+b.turn)%2?-1:1;
    var force=still?.78:last?1.09:b.major?.89:.69;
    place(g,a.x,a.y-10,theta,1);
    g.globalAlpha*=1-ramp((f-.49)*2);
    var edge=dist+(last?28:15)*r-4,tail=8+(dist-8)*f;
    poly(g,'rgba(20,136,246,.42)',[tail,0,dist+9,-8*force,reach,0,dist+9,8*force]);
    poly(g,deep,[tail,0,dist+11,-3,reach,0,dist+11,3]);
    poly(g,ice,[tail,0,dist+11,-1.7,reach,0,dist+11,1.7]);
    if(!small&&last){
      for(var s=-1;s<=1;s+=2)poly(g,white,[dist+3,s*3,dist+11,s*7,dist+18,s*16,dist+8,s*8]);
    }
    if(still?angles.length===1:last||angles.length<=(a.big?2:1)||b.major){
      place(g,edge,0,0,force*(small?.79:1));g.scale(1,flip);
      glove(g,a.big&&flip<0,r,small);g.restore();
    }
    g.restore();
  }
}
X.kind('hailrose',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,end=a.end?v.gclk-a.end.at:0,b=a.blow;
  var age=b?v.gclk-b.at:1,k=still?0:1-ramp(age/.14);
  if(p.L){if(b&&end<.45)jabs(g,v,a,b,age,small,still);return;}
  if(end>.77)return;
  dial(g,a,t,end,k,small,still);
  // 쪼그려 앉는 동안 두 손을 뒤로 당긴 뒤 바늘을 놓는다.
  if(!still&&t<a.ready&&!a.end){
    var prep=t/a.ready,draw=sin(prep*pi);
    for(var side=-1;side<=1;side+=2){
      place(g,a.x-a.s*(21+16*draw),a.y-8+side*(11+6*draw),0,.52+.27*draw);
      g.globalAlpha*=1-ramp((prep-.57)/.43);
      g.scale(a.s,side);g.rotate(-.34*draw);glove(g,a.big&&side<0,1-draw,small);g.restore();
    }
  }
  if(a.end&&!still){
    for(var j=0;j<a.loss.length&&j<(small?3:8);j++){
      var h=a.loss[j],w=seen(v,h.id);if(!w)continue;
      var x=w.x*16+8,y=w.y*16+11,q=sat(end/.61),arc=sin(q*pi);
      if(q<1){
        place(g,x+(a.x-x)*q,y+(a.y-y)*q-24*arc,pi*q,.36+arc*h.n*.013);
        point(g,true);g.restore();
      }
    }
  }
}});
M.solo.akaza={floor:0,delay:.055,span:.93,
  scene:function(g,p){
    var a=p.hail;if(!a||a.cut||a.end||a.source.gone||a.source.u.veil||a.source.u.dead)return;
    for(var j=0;j<6;j++){
      var angle=a.s*(p.h*2.3+j*pi/3),r=(a.big?71:60)+11*(1-out(p.h*4));
      place(g,a.x+cos(angle)*r,a.y+sin(angle)*r*.63,angle,.62);
      poly(g,blue,[-5,-10,6,0,-5,10,-1,0]);poly(g,white,[-4,-9,6,0,-4,9,3,0]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.hail;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 여섯 조각으로 깨진 바깥 판이 꽃잎처럼 솟았다가, 게이지를 받은 동료에게 날아간다.
    for(var j=0;j<6;j++){
      var angle=j*pi/3+.27+a.s*t*.94,r=(1-ramp((t-.2)/.8))*67,q=ramp((t-.28)/.72);
      var gift=a.gift.length&&a.gift[j%a.gift.length],w=gift&&seen(v,gift.id),x=w?w.x*16+8:a.x,y=w?w.y*16+12:a.y;
      var h=sin(t*pi),px=a.x+(x-a.x)*q+cos(angle)*r,py=a.y+(y-a.y)*q+sin(angle)*r*.64-h*(j%2?14:32);
      stroke(g,px,py,px+12*sin(angle),py+14*h,3,5*h,lake,ice);
      place(g,px,py,angle+pi*t,1.04-.6*q);point(g,j%2);g.restore();
    }
  }
};
})(DS);
