// 바람개비가 끌어 올린 돌개바람. 각성하면 네 장의 날이 접혀 쇠주먹 마디를 잠근다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#151836',deep='#184968',teal='#008b91',mint='#50efcc',ice='#bffff1',white='#ffffee',
  bronze='#873821',brick='#c85121',amber='#ff9528',gold='#ffd951',cream='#fff6ae',leaf='#a8e939';
// 벽에 막혀도 밀기 사건은 온다. 직전 도착 칸에서 달라진 거리만 흙먼지를 낸다.
function read(c,ev,i){
  var a=c.gust,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var b={at:v.gclk,loss:0,hit:0};
  a.taps.push(b);a.tap=b;
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.aim=id;b.x=w.tx*16+8;b.y=w.ty*16+10;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))b.hit+=h.v;
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push={dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16};
    if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss-=h.v;
  }
  if(!M.visibleCaster(v,a)||!b.hit)return;
  if(e.t==='beat'){
    c.sfx(e.last?(a.big?'punch':'boom'):'whirl').shake(e.last?(a.big?.44:.3):.1);
    if(!v.calmN)c.burst(w.tx,w.ty-.6,[white,a.big?gold:mint,leaf],e.last?8:4,{spd:60,up:40,life:.45});
  }
  if(e.last){
    c.stop(a.big?.08:.05).light(w.tx,w.ty,50,a.big?cream:ice,.6,.4);
    if(!v.calmN)c.flash(a.big?gold:ice,.065);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('denken',big),{own:1,guest:'denken',tier:big?5:4,
    motion:big?'바람개비 날을 접어 쇠주먹 내리꽂기':'바람개비로 잎을 감아 돌개바람 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(ice).sfx('wind');
      M.windup(c,'rise',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'gust',read,{big:big,aim:M.castTarget(c),span:c.e.dur,
        s:c.dx<-.01?-1:1,source:c.v,taps:[],turn:c.S.beats[1]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('gustFunnel',{a:a,dur:a.span+1.04});
      c.fx('gustKnuckle',{a:a,dur:a.span+.94});
    },cancel:M.cancelCast
  });
});
function vane(g,b,small){
  poly(g,ink,[-2,1,-5,-6,-2,-16,9,-23,6,-12,3,-4]);
  poly(g,b?bronze:deep,[-1,0,-4,-6,-1,-15,7,-21,4,-10]);
  poly(g,b?amber:mint,[-1,0,-4,-6,-1,-15,7,-21,0,-11]);
  poly(g,b?cream:white,[-2,-8,-1,-15,7,-21,1,-14]);
  if(!small)poly(g,b?gold:ice,[0,-4,1,-10,5,-15,3,-9]);
}
function hub(g,b,k){
  oval(g,0,0,k,k,ink);oval(g,0,0,k*.79,k*.79,b?gold:mint);
  oval(g,0,0,k*.44,k*.44,b?brick:deep);oval(g,-.7,-.7,k*.23,k*.23,white);
}
// 몸에서 떨어져 날아가는 바람개비. 다가간 뒤엔 같은 방향으로 도는 잎사귀가 길을 잇는다.
function wheel(g,a,w,z,t,still,small){
  var q=still?.34:sat(t/(a.big?.42:.28));if(q===1)return;
  var f=ramp(q),x=w.x*16+8+a.s*7,y=w.y*16+2;
  var dx=z.x*16+8-x,dy=z.y*16+2-y;
  var px=x+dx*f,py=y+dy*f-14*sin(pi*f);
  if(!still)stroke(g,x,y,px,py,-a.s*12,5*sin(pi*q),a.big?bronze:teal,a.big?gold:ice);
  place(g,px,py,t*11*a.s,.51+.28*sin(q*pi));
  g.globalAlpha*=1-ramp((q-.67)/.33);
  for(var i=0;i<4;i++){g.rotate(pi/2);vane(g,a.big,small);}
  hub(g,a.big,5);g.restore();
}
// 한 줄의 앞뒤를 나눠 적의 발목만 휘감는다. 바람 끝이 올라갈수록 폭과 반지름이 커진다.
function spiral(g,k,r,h,b,small,front){
  var n=small?15:27,turn=small?2:2.75;
  for(var j=0;j<2;j++){
    var ox,oy;
    for(var i=0;i<=n;i++){
      var f=i/n,angle=k+2*pi*turn*f+pi*j,rr=7+f*r;
      var x=cos(angle)*rr+4*sin(f*5+k*.24),y=sin(angle)*rr*.31-f*h;
      if(i&&((sin(angle-turn*pi/n)>0)===front)){
        var w=(.52+1.69*f)*(1-.68*ramp((f-.83)/.17));
        if(!front)w*=.82;
        g.beginPath();g.moveTo(ox,oy);g.lineTo(x,y);
        g.lineWidth=w*3.4;g.strokeStyle=b?bronze:deep;g.stroke();
        g.lineWidth=w*2.53;g.strokeStyle=b?(j?amber:gold):(j?teal:mint);g.stroke();
        g.lineWidth=w*.92;g.strokeStyle=j?(b?cream:ice):white;g.stroke();
      }
      ox=x;oy=y;
    }
  }
}
function leaves(g,k,r,h,b,small){
  for(var i=0;i<(small?5:13);i++){
    var f=(k*.045+i*.233)%1,theta=k*.81+2.4*i,d=14+f*r;
    place(g,cos(theta)*d,sin(theta)*d*.41-h*f,theta+i*.74,.51+.48*f);
    poly(g,ink,[-6,0,-2,-3,4,-2,7,1,2,3,-2,2]);
    poly(g,i%3?leaf:b?amber:mint,[-5,0,-2,-2,4,-1,6,1,0,2]);
    poly(g,cream,[-4,0,-2,-2,5,0]);g.restore();
  }
}
function target(v,a){
  var w=v.vu[a.aim];
  if(w&&!w.gone&&!w.u.veil&&(!w.u.dead||a.end&&a.end.hit))return w;
}
function funnel(g,a,z,v,front,small){
  var still=v.calmN,b=a.big,t=still?.33:v.gclk-a.at,dt=a.end?v.gclk-a.end.at:0;
  var lift=out(t/.39),squash=still?0:b?ramp((t-a.turn)/(a.span-a.turn)):0;
  var collapse=still?0:out(dt/.56),pulse=!still&&a.tap&&a.tap.hit?1-ramp((v.gclk-a.tap.at)/.19):0;
  var r=(b?27:24)*lift+4*pulse+13*collapse,h=(7+45*lift)*(1-.57*squash)*(1-collapse);
  var k=(t*10+t*t*5+a.taps.length*.34),x=a.end?a.end.x:z.x*16+8,y=a.end?a.end.y:z.y*16+10;
  if(x==null||dt>.6||a.end&&!a.end.hit)return;
  place(g,x,y,0,1);g.scale(a.s,1);
  g.globalAlpha*=(1-collapse)*(front?.82:1);
  g.lineCap='round';
  if(!front){
    g.save();g.globalAlpha*=.43;oval(g,0,1,r+4,7,ink);g.restore();
    for(var j=-1;j<=1;j+=2)stroke(g,-j*18,1,j*17,-1,10,4,b?amber:teal,b?cream:ice);
  }
  spiral(g,k,r,h,b,small,front);
  if(front)leaves(g,k,r,h,b,small);
  g.restore();
}
// 1칸씩 밀린 자리의 잔해는 담장이나 큰 몸을 뚫지 않는다.
function track(g,b,v,big,small){
  var u=v.calmN?.55:sat((v.gclk-b.at)/.67);if(!b.push||u>=1)return;
  place(g,b.x,b.y+3,Math.atan2(b.push.dy,b.push.dx),1);
  g.globalAlpha*=1-ramp((u-.52)/.48);
  var d=Math.hypot(b.push.dx,b.push.dy)*out(u*3);
  for(var j=-1;j<=1;j+=2){
    stroke(g,0,0,d,j*5,j*8,5,ink,big?amber:mint);
    if(!small)for(var i=1;i<4;i++){
      place(g,d*i/4,j*(5+4*u),j*u*3,.6+.4*u);
      poly(g,bronze,[-2,-2,3,-2,2,1,-1,2]);g.fillStyle=cream;g.fillRect(-1,-1,3,1);g.restore();
    }
  }
  g.restore();
}
X.kind('gustFunnel',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=target(v,a);if(!w||!z)return;
  var small=M.compactCast(v);
  funnel(g,a,z,v,false,small);
  for(var j=0;j<a.taps.length;j++)track(g,a.taps[j],v,a.big,small);
  if(a.end&&a.end.hit){
    var t=v.calmN?.44:sat((v.gclk-a.end.at)/.84);if(t===1)return;
    var u=out(t),r=a.big?38:32;
    place(g,a.end.x,a.end.y+3,0,1);g.globalAlpha*=1-ramp((t-.52)/.48);
    for(var i=0;i<(small?7:12);i++){
      var angle=i*pi*2/(small?7:12),dx=cos(angle)*r,dy=sin(angle)*r*.58;
      stroke(g,dx*(u-.27),dy*(u-.27),dx*u,dy*u,a.big?7:13,6*(1-t),a.big?amber:teal,a.big?cream:ice);
    }
    g.restore();
  }
}});
// 네 장의 날이 손목에 끼워지고 뒤이어 손가락이 안으로 접힌다. 아래 두꺼운 마디가 닿는 점을 원점으로 한다.
function gauntlet(g,k,t,small){
  for(var j=-1;j<=1;j+=2){
    place(g,j*9,-23,j*(.35+1.22*(1-k)),.89);g.scale(j,1);vane(g,true,small);g.restore();
    place(g,j*13,-15,j*(.92+1.21*(1-k)),.67);g.scale(j,1);vane(g,true,small);g.restore();
  }
  poly(g,ink,[-12,-38,11,-38,13,-24,18,-15,16,-3,10,0,-11,0,-17,-8,-12,-24]);
  poly(g,bronze,[-10,-36,9,-36,11,-22,16,-13,14,-5,8,-2,-11,-2,-15,-9,-9,-24]);
  poly(g,brick,[-9,-35,9,-35,11,-20,6,-9,-9,-6,-13,-12,-8,-22]);
  poly(g,amber,[-9,-35,4,-35,0,-21,-10,-16]);
  for(var i=0;i<2;i++){
    var y=-34+i*8+(1-k)*(i?3:-3);
    poly(g,ink,[-14,y-4,-1,y-1,14,y-4,13,y+2,0,y+6,-13,y+2]);
    poly(g,gold,[-12,y-2,-1,y+1,12,y-2,12,y+1,0,y+4,-12,y+1]);
    poly(g,cream,[-12,y-2,-1,y+1,12,y-2,0,y+3]);
  }

  for(i=0;i<4;i++){
    var x=i*7-9,y0=i===1?0:i===2?-1:-3;
    place(g,x,y0-(1-k)*(3-i)*3,(i-1.5)*(.1+.28*(1-k)),1);
    poly(g,ink,[-5,-12,-2,-14,3,-13,5,-9,5,-2,2,1,-3,1,-5,-3]);
    poly(g,bronze,[-4,-10,-1,-12,3,-11,4,-3,1,-1,-3,-1]);
    poly(g,amber,[-4,-9,-1,-12,3,-11,3,-5,-3,-4]);
    poly(g,gold,[-3,-9,-2,-11,3,-10,3,-8,-3,-6]);
    g.fillStyle=white;g.fillRect(-3,-10,2,4);g.restore();
  }
  poly(g,ink,[-19,-10,-17,-18,-11,-21,1,-18,3,-13,-2,-9,-10,-11,-13,-6,-18,-6]);
  poly(g,brick,[-17,-10,-15,-17,-10,-19,0,-16,0,-13,-3,-11,-11,-13,-15,-8]);
  poly(g,gold,[-15,-17,-10,-19,0,-16,0,-13,-5,-14,-10,-15,-17,-10]);
  poly(g,white,[-15,-17,-10,-19,-4,-17,-12,-16]);
  place(g,1,-25,t*.31,.84);hub(g,false,6);g.restore();
}
X.kind('gustKnuckle',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=target(v,a);if(!w||!z)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.35:v.gclk-a.at,b=a.tap;
  if(!a.end)wheel(g,a,w,z,t,still,small);
  funnel(g,a,z,v,true,small);
  if(!still&&b&&b.hit){
    var j,u=sat((v.gclk-b.at)/.21);
    if(u<1)for(j=-1;j<=1;j+=2)
      stroke(g,b.x,b.y-3,b.x+j*(9+13*u),b.y-12-10*u,6*j,(1-u)*8,a.big?gold:mint,white);
  }
  if(!a.big||a.end&&!a.end.hit)return;
  var dt=a.end?v.gclk-a.end.at:0;if(dt>.78)return;
  var k=a.end?1:still?.62:sat((t-a.turn+.17)/(a.span-a.turn+.17));if(k<=0)return;
  var close=out(k*1.42),down=ramp((k-.58)/.42),rise=still?0:ramp((dt-.13)/.58);
  var x=a.end?a.end.x:z.x*16+8,y=a.end?a.end.y:z.y*16+10;
  place(g,x-a.s*(15*(1-down)+rise*9),y-5-14*(1-down)-rise*16,a.s*(-.38+.48*down-.41*rise),(.35+.84*close)*(small?.81:1));
  g.scale(a.s,1);g.globalAlpha*=close*(1-rise);
  gauntlet(g,close,t,small);g.restore();
}});
// 모래시계의 윗칸이 비면서 실제로 줄어든 만큼만 모래가 쏟아진다. 게이지가 비어 있으면 바람만 걷힌다.
M.solo.denken={delay:.04,span:.88,floor:0,
  scene:function(g,p){
    var a=p.gust;
    if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    stroke(g,p.x-a.s*11,p.y+6,p.x+a.s*8,p.y+3,7*a.s,3,deep,a.big?gold:mint);
  },
  draw:function(g,p,t,v){
    var a=p.gust,b=a&&a.end;if(!b||!M.visibleCaster(v,a)||!target(v,a))return;
    var q=out(t),z=sin(t*pi),x=b.x+(b.push?b.push.dx:0),y=b.y+(b.push?b.push.dy:0);
    if(x==null||!isFinite(x))return;
    if(b.hit)for(var j=-1;j<=1;j+=2)
      stroke(g,b.x,b.y,x+j*(15+28*q),y-5-34*q,29*j,9*z,teal,ice);
    if(!b.loss)return;
    var frac=sat(b.loss/40),drain=ramp((t-.14)/.61);
    place(g,x-32*a.s,y-14-z*9,-.16*a.s,.7+.43*z);
    for(j=-1;j<=1;j+=2){
      place(g,0,0,0,1);g.scale(1,j);
      poly(g,ink,[-10,-13,10,-13,8,-6,2,1,-2,1,-8,-6]);
      poly(g,deep,[-8,-11,8,-11,6,-6,1,0,-1,0,-6,-6]);
      poly(g,mint,[-8,-11,-5,-10,-4,-6,0,0,-6,-6]);
      var h=8*frac*(j===1?1-drain:drain);
      poly(g,gold,[-h*.7,-h,h*.7,-h,0,0]);
      g.fillStyle=ink;g.fillRect(-11,-14,22,4);g.fillStyle=amber;g.fillRect(-10,-13,20,2);
      g.fillStyle=white;g.fillRect(-7,-13,5,1);g.restore();
    }
    g.fillStyle=cream;g.fillRect(-.7,-1,1.4,10*z*frac);g.restore();
  }
};
})(DS);
