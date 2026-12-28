// 펼쳤던 흰 날개를 접어 동료의 방패로 쓴다. 예고한 칸과 맞은 적, 보호막을 받은 동료는 따로 기억한다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#21173e',rim='#8a8aa8',white='#f4f4f8',purple='#7a3ab8',plum='#48216e',violet='#a15aff',
    lilac='#c8b8ff',green='#5ad84a',lime='#c5ff69',red='#e8303a',cream='#fff6c8';
function land(c,a){
  var x=c.cx,y=c.cy,b=a.big;
  c.boom('meteorHit');
  if(a.end.hits.length)c.shake(b?.46:.34).stop(b?.08:.06);
  if(!c.calm){
    c.light(x,y,50,green,.7,.4);
    c.fx('shock',{x:x,y:y,r0:6,r:b?56:46,w:5,c:white,dust:purple,dur:.5});
    c.fx('crack',{x:x,y:y+.2,r:b?34:28,n:9,c:purple,dur:2});
    c.burst(x,y-.4,[cream,green,purple,white],b?18:12,{spd:90,up:60,life:.6,size:3});
  }
  if(a.allies.length)c.sfx('shield');
}
function read(c,events,i){
  var v=c.V,a=c.slip,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))
      a.allies.push(h.id);
    if(w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+9});
    if(h.t==='knock'&&(w.tx!==h.x||w.ty!==h.y))a.push.push({x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(e.last){a.end=b;land(c,a);}
  else if(a.big&&a.taps.length%2)c.sfx('tap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('buzz',big),{guest:'buzz',own:1,tier:big?5:4,
    motion:big?'양 날개로 번갈아 여덟 번 쏘고 동료 감싸기':'날개를 펴고 네 번 내리친 뒤 방패로 접기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.6:.77).castPose(purple).sfx('fly_swoop');
      if(!c.calm)c.pose('rise',c.e.fall,4);
      var times=M.beatTimes(c.S);
      var a=M.bindCast(c,'slip',read,{big:big,x:c.cx*16+8,y:c.cy*16+10,ox:c.ux*16+8,oy:c.uy*16+6,
        s:c.dx<0?-1:1,pose:!c.calm&&c.v&&c.v.skp,first:c.e.fall+times[0],times:times,
        span:c.e.dur,taps:[],allies:[],push:[]});
      if(c.on||c.tiles.some(function(p){return c.vis(p[0],p[1]);})){
        c.fx('slipWake',{a:a,dur:a.span+.58});
        c.fx('slipWing',{a:a,dur:a.span+.91});
      }
    },
    mark:function(c,e){c.slip.first=e.dur;},
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.slip.pose)c.v.skp=null;
    }
  });
});
function star(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,col,[0,-1,.21,-.21,.87,0,.21,.21,0,1,-.21,.21,-.87,0,-.21,-.21]);
  g.restore();
}
// 흰 판 아래에 잠금쇠가 달린 보랏빛 경첩. 날개 끝과 방패 앞면이 같은 모양으로 맞물린다.
function plate(g,x,y,r,k,b){
  place(g,x,y,r,k);
  poly(g,ink,[-3,-8,3,-5,5,1,-1,9,-5,5,-5,-3]);
  poly(g,rim,[-2,-6,2,-4,4,1,-1,7,-4,4,-4,-3]);
  poly(g,white,[-2,-6,2,-4,3,0,-4,4,-4,-3]);
  poly(g,purple,[-4,-2,1,-4,2,-2,-4,1]);
  poly(g,b?lime:green,[-4,4,3,0,-1,7]);
  g.restore();
}
// 양쪽 날개는 원래의 줄무늬와 항공등을 남기고, 아래쪽 판만 돌아간다.
function foil(g,b,small,t,tip,roll){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(roll*(s===tip?1:-.42));
    if(!small){
      var jet=8+sin(t*23+s)+3*(s===tip);
      poly(g,plum,[7,-7,13,-9,12,-10-jet,10,-6-jet,7,-11-jet*.63]);
      poly(g,violet,[8,-7,12,-9,12,-7-jet,10,-3-jet,8,-10-jet*.64]);
      poly(g,cream,[9,-7,11,-8,11,-5-jet*.84]);
      if(b)star(g,34,-15,s===tip?3.3:1.6,lime);
    }
    if(b){
      poly(g,ink,[3,1,14,-4,39,-5,30,3,10,7]);
      poly(g,violet,[6,2,35,-4,30,1,12,6]);
      poly(g,lime,[12,4,29,-1,23,3]);
    }
    poly(g,ink,[0,-7,46,-19,51,-12,45,-3,0,5]);
    poly(g,rim,[0,-6,46,-18,50,-12,44,-4,0,4]);
    poly(g,white,[0,-5,44,-16,47,-12,42,-6,0,2]);
    poly(g,purple,[8,-7,34,-14,34,-11,8,-4]);
    poly(g,green,[42,-16,48,-13,44,-6,40,-9]);
    poly(g,red,[46,-14,49,-12,47,-10,45,-11]);
    if(!small){
      poly(g,plum,[13,-2,26,-6,24,-3,12,0]);
      poly(g,lilac,[27,-8,38,-12,36,-8,26,-5]);
      star(g,47,-12,s===tip?4:1.7,cream);
    }
    plate(g,8,-2,-.37,.82,b);
    g.restore();
  }
  poly(g,ink,[-7,-8,0,-11,7,-8,6,5,0,13,-6,5]);
  poly(g,rim,[-6,-8,6,-8,5,8,0,11,-5,8]);
  poly(g,white,[-5,-7,5,-7,4,7,0,10,-4,7]);
  poly(g,plum,[-4,-5,4,-5,4,1,0,6,-4,1]);
  poly(g,green,[-3,-4,3,-4,3,-1,0,4,-3,-1]);
  star(g,0,-1,b?5:3,cream);
}
// 날개를 띄우는 높이는 화면 안에서 잡는다. 마지막 타격 직전에는 양쪽 끝을 모아 내리꽂는다.
function flight(g,a,v,small){
  var still=v.calmN,t=still?a.first*.72:v.gclk-a.at,b=a.big;
  var n=a.taps.length,d=n?v.gclk-a.taps[n-1].at:1;
  if(a.end&&(d>.15||still))return;
  var up=still?1:out(t/(a.first*.74)),travel=still?1:ramp(t/(a.first*1.22));
  var fall=still?0:ramp((t-a.span+(b?.19:.14))/(b?.19:.14));
  var recoil=still?0:1-out(d/(b?.18:.08)),s=a.s*(n%2?-1:1);
  // 여덟 타를 날리는 동안 뒤로 선회해 맞은 적과 타수가 보이게 한다.
  var arc=b&&!still?ramp((t-a.first+.08)/.38)*(1-ramp((t-a.span+.41)/.35)):0;
  var bank=still?0:(s*.084*recoil+a.s*(.088*sin(t*6.6)-.18*arc))*(1-fall);
  var x=a.ox+(a.x-a.ox)*travel-9*a.s*up*(1-fall)-arc*a.s*(32+6*sin(6*t));
  var lift=Math.min(39,Math.max(14,a.y-v.cam.y-(b?36:32)));
  var y=(a.oy+(a.y-a.oy)*up)-(lift+recoil*2+arc*3)*up*(1-fall)-6*fall;
  var size=(b?1.4:1.2)*(small?.68:1)*(.22+.78*up)*(1-.33*fall-.38*arc);
  if(!small&&t<a.first){
    var len=1-ramp(t/a.first);
    for(var j=1;j<=8;j++){
      var h=j/9;
      star(g,x+(a.ox-x)*h*len+5*sin(j+t*12),y+(a.oy-y)*h*len-21*h*(1-len),4.4-4*h,lilac);
    }
  }
  if(!a.end&&!still){
    var mx=s*(b?27:14)*size*(1-fall),dx=x-a.x+mx*cos(bank),dy=y-a.y+mx*sin(bank);
    var due=a.first+a.times[n]-a.times[0],lead=n?Math.min(.208,a.times[n]-a.times[n-1]):.25;
    var prep=ramp((t-due+lead)/lead),trail=1-ramp((prep-.52)/.58);
    if(prep>0){
      var tx=a.x+dx*(1-prep),ty=a.y+dy*(1-prep)-4;
      stroke(g,a.x+dx*trail,a.y+dy*trail,tx,ty,4*s,9,b?violet:purple,lime);
      if(!small){
        stroke(g,a.x+dx*trail+5,a.y+dy*trail,tx+3,ty,2*s,3,purple,white);
        star(g,tx,ty,5,cream);
      }
    }
  }
  var tail=a.end?out(d/.15):0;
  place(g,x,y,bank+a.s*.25*(1-up),size*(1-tail*.45));
  g.globalAlpha*=1-tail;g.scale(1-.42*fall,1);
  foil(g,b,small,t,s,-.49*(1-up)-.37*fall-.12*recoil);
  g.restore();
}
X.kind('slipWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length;
  if(!a.end||still&&v.gclk-a.end.at<.2){
    var angle=still?0:(v.gclk-a.at)*a.s*2.3;
    place(g,a.x,a.y,0,1);g.scale(1,.54);
    for(var j=0;j<4;j++){
      place(g,0,0,angle+j*pi/2,1);
      poly(g,plum,[21,0,31,-8,28,0,31,8]);
      poly(g,a.end||!still&&j===n%4?lime:lilac,[23,0,30,-6,26,0,30,6]);g.restore();
    }
    g.restore();
  }
  if(still||!n)return;
  var d=v.gclk-a.taps[n-1].at;
  if(d<.21){
    var r=out(d/.21);
    place(g,a.x,a.y,.02,1);g.globalAlpha*=1-ramp(d/.21);
    for(var j=0;j<(small?4:8);j++){
      var h=j*pi/(small?2:4);
      stroke(g,0,0,cos(h)*(12+33*r),sin(h)*(8+19*r),4*a.s,8,purple,lime);
    }
    g.restore();
  }
  if(a.end&&d<.36)for(var i=0;i<a.push.length;i++){
    var q=a.push[i],k=out(d/.23);
    stroke(g,q.x,q.y,q.x+q.dx*k,q.y+q.dy*k,3,7*(1-d/.36),purple,cream);
  }
}});
// 보호막을 받은 동료가 움직이면 도착점도 바뀐다. 도중에 보호막이 풀린 동료에게는 날아가지 않는다.
function gifts(g,a,v,t){
  if(t<=0||t>=1||v.calmN)return;
  var small=M.compact(v),k=ramp(t),lift=sin(pi*k);
  for(var i=0;i<a.allies.length;i++){
    var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.x,dy=w.y*16+9-a.y,s=i%2?-1:1;
    var x=a.x+dx*k+s*7*lift,y=a.y+dy*k-(13+8*(i%3))*lift;
    if(!small){
      stroke(g,x-dx*.4*lift,y-dy*.34*lift+11*cos(pi*k),x,y,12*s,7,violet,lilac);
      if(a.big)stroke(g,x-dx*.31*lift,y-dy*.32*lift,x,y,6*s,4,green,cream);
    }
    var z=(a.big?1.06:.81)*(.67+.48*lift);
    plate(g,x,y,s*(1-k)*pi,z,a.big);
    if(!small)star(g,x+s*4,y-4,5.5*lift,cream);
  }
}
X.kind('slipWing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v);
  flight(g,a,v,small);
  if(!a.taps.length||v.calmN)return;
  var n=a.taps.length,b=a.taps[n-1],d=v.gclk-b.at;
  if(d<.19)for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,n%2?.24:-.24,(small?.72:1)*(1-ramp((d-.02)/.17)));
    if(!small)stroke(g,0,a.end?-14:-10,0,5,0,a.end?7:5,purple,lime);
    star(g,0,0,a.end?7:4,cream);g.restore();
  }
  if(!a.big&&a.end)gifts(g,a,v,(d-.06)/.55);
}});
// 걸을 땐 뒷판을 펴고, 치거나 막을 땐 앞판을 세운다. 소모된 보호막만큼 작은 판부터 벗겨진다.
function guard(g,a,w,v){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,small=M.compact(v);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.043)/.28);
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,brace=Math.max(block,hit);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,b=a.big;
  var lock=still?1:ramp((v.gclk-a.end.at-.18)/.37);
  var n=Math.ceil(k*(b?3:2)),z=((b?.67:.58)+.12*k+.19*brace)*(.58+.42*lock);
  var x=6.7+6*h-2*brace-step,y=2-3*h-2*brace+step;
  if(n>1){
    if(!small&&step)stroke(g,-6,-3,-19*step,-1,-2,5,green,cream);
    plate(g,-7-3*step+8*brace,-3-step+.7*h,-.73-.58*step+.76*brace,z*.82,b);
  }
  place(g,0,-6,turn,1);
  if(n>2)plate(g,x-5,y+3,1.27-.2*step-.76*brace,z*.72,b);
  if(h&&!small)stroke(g,x-7,y+5,x+4,y-7,8,8*h,violet,cream);
  if(brace){
    place(g,x,y,0,brace);
    poly(g,plum,[-3,-7,4,-9,8,-1,6,6,-1,10,-5,4]);
    poly(g,lime,[0,-7,4,-8,7,0,5,5,-1,9,3,2]);g.restore();
  }
  plate(g,x,y,.65-.45*brace-.37*h+.21*step,z,b);
  if(brace)star(g,x+5,y-2,6*brace,cream);
  g.restore();
}
M.solo.buzz={floor:0,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.slip;if(!a||a.cut||a.end)return;
    var u=sin(pi*p.h);
    for(var i=-1;i<=1;i+=2)plate(g,p.x+i*(7+3*u),p.y+2-6*u,i*(.45+.62*u),.52,a.big);
  },
  draw:function(g,p,t,v){
    var a=p.slip;if(!a||!a.end||!M.visibleCaster(v,a))return;
    gifts(g,a,v,t);
  }
};
})(DS);
