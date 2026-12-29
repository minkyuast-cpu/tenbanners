// 막대에 꽂은 두 빛깔 얼음과자. 각성하면 처음에 맞은 과자가 되튀어 오르고, 두 번째 타격에 와르르 쏟아진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1d143a',wine='#952049',jam='#ef214c',rose='#ff6781',peach='#ffc390',
    indigo='#303592',sea='#1877cf',aqua='#20dbfa',ice='#adfff4',white='#fffef0',
    bark='#923c1c',copper='#ec6b19',gold='#ffbe22',lemon='#fff57b';
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil)return w;
}
function read(c,ev,i){
  var a=c.sherbet,v=c.V,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  // 한 박자만 숨었다가 나타나도 바닥에 남은 얼음은 맞은 자리에 있어야 한다.
  var b=M.readFall(c,ev,i,null,splint),w=v.vu[a.target];
  if(w){b.x=w.x*16+8;b.y=w.y*16+6;}
  // 도약 전까지 걷는 기술이다. 첫 시전 칸이 아니라 마지막 순간에 서 있던 곳에서 길을 잇는다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='shd'&&h.id===a.target&&h.v>0)b.block=h.v;
    if(e.last&&a.big&&h.t==='blink'&&h.id===a.id&&c.v)
      a.jump={x:c.v.x*16+8,y:c.v.y*16+10,tx:h.x*16+8,ty:h.y*16+10};
  }
  if(e.last){
    M.wearLinked(c,a.slow,'snare',grip);
    a.coins=Math.ceil(b.drain/10);
  }
  if(!target(v,a)||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.block)c.sfx('guard');return;}
  if(e.last){
    c.boom('iceBreak').shake(a.big?.47:.31).stop(a.big?.085:.055);
    if(a.coins)c.sfx('coin');
  }else c.boom('iceShot').shake(.16).stop(.03);
  if(v.calmN)return;
  c.light(w.x,w.y,e.last?47:28,e.last?ice:rose,.75,.39);
  if(!e.last||M.compactCast(v))return;
  c.flash(white,a.big?.1:.065);
  if(a.big)c.wash(indigo,.095,.6);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nick',big),{guest:'nick',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'튕겨 오른 얼음과자를 내리치고 동전 따라 건너뛰기':'막대 과자를 던져 얼음 조각 터뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(big?aqua:jam).sfx('swoosh');
      var a=M.bindCast(c,'sherbet',read,{big:big,target:M.castTarget(c),source:c.v,s:c.dx<0?-1:1,
        x:c.ux*16+8,y:c.uy*16+5,times:M.beatTimes(c.S),taps:[],slow:[],hitType:c.u.dtype||'phys'});
      var w=target(c.V,a);
      if(!c.on&&!(w?c.vis(w.x,w.y):c.vis(c.cx,c.cy)))return;
      M.windup(c,'back',big?.28:.19,big?3:2);
      if(!c.calm)c.fx('sherbet',{a:a,L:0,dur:c.e.dur+1.26});
      c.fx('sherbet',{a:a,dur:c.e.dur+1.32});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function flare(g,x,y,size,c){
  place(g,x,y,0,size);
  poly(g,c,[-9,0,-2,-2,0,-12,2,-2,9,0,2,2,0,12,-2,2]);
  box(g,white,-1.5,-2,3,4);g.restore();
}
// 두 조각 사이를 비스듬히 갈라 안쪽의 새하얀 얼음이 보이게 한다.
function lolly(g,big,split,small){
  var c=big?indigo:wine,d=big?sea:jam,h=big?aqua:rose;
  place(g,split*14,-split*5,.77*split,1);
  poly(g,ink,[-13,-4,-13,-14,-9,-20,7,-20,13,-14,13,-5,9,0,0,0,-5,6,-6,1,-13,4]);
  poly(g,c,[-11,-13,-8,-18,6,-18,11,-13,11,-6,7,-1,0,-2,-4,3,-6,-1,-11,2]);
  poly(g,d,[-11,-13,-8,-18,6,-18,9,-15,9,-9,4,-4,0,-5,-6,0,-11,2]);
  poly(g,h,[-11,-13,-8,-18,6,-18,9,-15,0,-15,-6,-9,-7,-2,-11,2]);
  poly(g,white,[-10,-12,-7,-17,6,-17,0,-14,-6,-14,-10,-7]);
  poly(g,split?white:ice,[-11,-1,-2,-6,0,-4,11,-9,11,-5,7,-1,0,-2,-4,3,-6,-1,-11,2]);
  if(!small){
    box(g,white,-9,-7,2,3);box(g,big?ice:peach,4,-12,3,3);
    box(g,big?gold:peach,-3,-11,2,3);box(g,white,1,-9,2,2);
  }
  g.restore();
  place(g,-split*15,split*4,-.62*split,1);
  poly(g,ink,[-4,7,4,7,4,26,2,29,-2,29,-4,26]);
  box(g,bark,-2,9,5,17);box(g,peach,-2,10,3,17);
  poly(g,ink,[-13,1,-5,-3,-4,1,0,-3,7,-3,13,-8,13,8,9,13,-10,13,-13,9]);
  poly(g,c,[-11,2,-6,0,-5,3,1,-1,6,0,11,-5,11,8,8,11,-9,11,-11,8]);
  poly(g,d,[-11,2,-6,0,-5,3,1,-1,6,0,9,-3,9,5,-2,9,-10,8]);
  poly(g,big?gold:ice,[-11,2,-6,0,-5,3,1,-1,6,0,11,-5,10,-1,7,3,3,2,-4,6,-8,3,-11,5]);
  box(g,white,-10,5,3,3);box(g,h,-5,8,4,2);
  if(big){box(g,ink,-6,13,12,5);box(g,gold,-5,14,10,3);box(g,lemon,-3,14,3,2);}
  g.restore();
}
// 동전 하나에 게이지 열 칸. 덜 깎였으면 마지막 동전만 작다.
function coin(g,x,y,z,spin){
  place(g,x,y,.18*sin(spin),z);
  g.scale(.26+.74*Math.abs(cos(spin)),1);
  poly(g,ink,[-9,-5,-5,-9,5,-9,10,-5,10,5,5,10,-5,10,-9,5]);
  poly(g,copper,[-8,-4,-4,-8,4,-8,9,-4,9,4,4,8,-4,8,-8,4]);
  poly(g,gold,[-8,-4,-4,-8,4,-8,7,-4,7,3,3,7,-4,7,-8,3]);
  poly(g,lemon,[-8,-4,-4,-8,4,-8,6,-6,-2,-5,-8,2]);
  box(g,bark,-4,-4,8,8);box(g,lemon,-3,-3,6,6);box(g,copper,-2,-2,4,4);
  box(g,white,-6,-6,3,3);g.restore();
}
function shard(g,x,y,r,z,berry){
  place(g,x,y,r,z);
  poly(g,ink,[-7,2,-3,-10,3,-8,7,3,1,9]);
  poly(g,berry?wine:sea,[-5,2,-2,-8,2,-7,5,3,1,7]);
  poly(g,berry?jam:aqua,[-5,2,-2,-8,2,-7,-1,4]);
  poly(g,berry?peach:ice,[-2,-8,2,-7,5,3,0,0]);
  box(g,white,-3,-5,2,3);g.restore();
}
// 첫 과자는 손에서 상대에게 바로 닿는다. 마지막에 발이 움직여도 끝점은 같은 사람이다.
function throwBar(g,a,w,t,small,still){
  var q=still?.5:sat(t/a.times[0]),x=w.x*16+8,y=w.y*16+6;
  var s=a.s,h=a.big?7:21,z=a.big?.56:.73+.42*sin(pi*q);
  var px=a.x+(x-a.x)*q,py=a.y+(y-a.y)*q-4*q*(1-q)*h;
  if(!still){
    stroke(g,a.x,a.y,px,py,-s*h*q,11,jam,peach);
    if(!small)stroke(g,a.x,a.y+3,px,py+3,-s*h*q-5,5,sea,ice);
  }
  place(g,px,py,s*(-.32+1.31*q),z);
  lolly(g,a.big,0,small);g.restore();
}
// 각성은 튕기는 동안 양옆에 얇은 얼음 날개가 펴진다. 모였을 때는 뾰족한 쪽이 아래를 향한다.
function vault(g,a,b,w,t,small){
  var q=sat(t/(a.times[1]-a.times[0])),k=out(q/.46),drop=ramp((q-.72)/.28);
  var x=w.x*16+8,y=w.y*16+6,s=a.s,open=ramp((q-.18)/.34)*(1-drop);
  if(q<.28){
    stroke(g,a.x,a.y,b.x,b.y,-17*s,9*(1-q/.28),jam,peach);
    if(b.hits.length)flare(g,b.x,b.y,1.54*(1-q/.28),ice);
  }
  var px=x-s*14*sin(q*pi),py=y-28*(k-drop);
  var r=(.99+k*5.29+drop*pi)*s;
  if(!small&&q<.49)stroke(g,x,y,px,py,-20*s,10*(1-k),sea,white);
  for(var j=-1;j<=1;j+=2){
    var tx=px+j*23*open,ty=py+7*open;
    if(!open)continue;
    if(!small)stroke(g,px,py+9,tx,ty,20*j,7*open,indigo,aqua);
    place(g,tx,ty,j*.57*open+r,.82*open);
    lolly(g,false,0,true);g.restore();
  }
  place(g,px,py,r,.56+.61*k);
  lolly(g,true,0,small);
  if(!small)flare(g,-10,-14,.65+.24*sin(14*q),lemon);g.restore();
}
// 바닥에 박힌 얼음은 적이 떠나도 그 자리에 남는다. 발목에 붙은 것만 적의 걸음을 따른다.
function ridge(g,x,y,r,z,berry,small){
  place(g,x,y,r,z);
  poly(g,ink,[-11,0,-10,-15,-15,-21,-8,-19,-10,-31,-2,-45,5,-30,4,-20,11,-25,8,-11,12,-4,4,2]);
  poly(g,berry?wine:indigo,[-9,-1,-8,-15,-12,-19,-6,-16,-8,-30,-2,-42,4,-30,3,-17,9,-22,7,-11,10,-5,3,0]);
  poly(g,berry?jam:sea,[-7,-1,-6,-13,-8,-17,-3,-14,-7,-30,-2,-42,4,-30,-1,-11,8,-21,4,-7,6,-3,1,-4]);
  poly(g,berry?rose:aqua,[-7,-30,-2,-42,0,-30,-3,-7,-4,-23]);
  poly(g,berry?peach:ice,[-8,-30,-2,-42,3,-31,-2,-35,-6,-26,-3,-12]);
  poly(g,white,[-7,-32,-2,-42,-2,-36,-5,-31]);
  if(!small){
    poly(g,white,[-2,-4,3,-15,8,-20,5,-13]);box(g,ice,-9,-15,3,6);
  }
  g.restore();
}
function burst(g,a,b,t,small){
  var q=out(t/.29),fade=1-ramp((t-.33)/.75);if(!fade)return;
  var big=a.big,r=big?56:43;
  place(g,b.x,b.y+7,0,.48+.52*q);
  g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,-8,0,r+6,0,18,14,indigo,ice);
    if(!small)stroke(g,-6,1,r+14,-2,-15,8,big?copper:wine,big?lemon:rose);
    poly(g,ink,[0,0,9,-15,15,-7,41,-12,29,-3,48,0,28,5,35,10,18,9,7,13]);
    poly(g,sea,[1,0,9,-12,14,-5,38,-11,25,-2,44,0,25,4,32,9,17,7,8,12]);
    poly(g,aqua,[3,0,10,-6,17,-4,29,-7,20,-1,37,1,19,4,12,9,5,5]);
    poly(g,white,[0,0,10,-4,16,-2,29,0,19,1,12,5]);
    if(big){
      ridge(g,14,0,.34,.94+.23*q,false,small);
      ridge(g,31,0,.81,.85,true,small);
      if(!small)ridge(g,41,1,1.22,.67,false,true);
    }else{
      ridge(g,11,1,.79,.7,s===-1,small);
      if(!small)ridge(g,24,3,1.19,.53,s===1,true);
    }
    g.restore();
  }
  if(big){
    stroke(g,-57,-2,61,-5,50,11*fade,copper,lemon);
    stroke(g,-54,1,55,-1,41,7*fade,aqua,white);
  }
  g.restore();
}
// 뛰어넘은 두 자리에만 금빛 테가 열린다. 자리가 없으면 바닥에 길을 만들지 않는다.
function crossing(g,j,t,small){
  if(!j)return;
  var q=out(t/.32),k=1-ramp((t-.19)/.64);
  if(!k)return;
  g.save();g.globalAlpha*=k;
  stroke(g,j.x,j.y,j.tx,j.ty,-23,9*k,indigo,aqua);
  if(!small)stroke(g,j.x,j.y,j.tx,j.ty,-32,5*k,copper,lemon);
  for(var i=0;i<2;i++){
    place(g,i?j.tx:j.x,i?j.ty:j.y,0,i?.47+.72*q:1.1-.8*q);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-17,1,17,1,16*s,6,copper,lemon);
      if(!small)flare(g,13*s,-6-9*q,.69,white);
    }
    g.restore();
  }
  g.restore();
}
// 조각이 흩어질 때 동전은 반대로 시전자에게 모인다. 한 번 건너뛴 뒤에도 현재 위치를 다시 읽는다.
function change(g,a,b,w,t,small){
  if(!b.drain)return;
  for(var i=0;i<a.coins;i++){
    var q=sat((t-.074-.041*i)/.79);if(q<=0||q>=1)continue;
    var s=a.s,k=4*q*(1-q),side=i%2?1:-1,u=ramp((q-.26)/.74);
    var x=b.x+(w.x*16+8-b.x)*u+s*side*k*(14+5*i);
    var y=b.y+(w.y*16+3-b.y)*u-k*(43-i*9);
    var z=(.68+.21*k)*out(q*7)*(1-ramp((q-.72)/.28));
    if(!small&&q<.41)stroke(g,b.x,b.y,x,y,side*12,4*(1-q/.41),copper,lemon);
    coin(g,x,y,z*(.55+.45*sat((b.drain-i*10)/10)),i*.78+q*9);
  }
}
function smash(g,a,b,t,small){
  var q=out(t/.39),k=1-ramp((t-.13)/.37),s=a.s;
  if(t<.51){
    place(g,b.x,b.y-8*q,a.big?pi*s+.29*q:(1.31+1.6*q)*s,(a.big?1.17:.93)*k);
    lolly(g,a.big,q,small);g.restore();
    if(b.hits.length)flare(g,b.x,b.y,(a.big?1.91:1.41)*(1-ramp(t/.29)),a.big?lemon:ice);
    else if(b.block)stroke(g,b.x-14,b.y+6,b.x+14,b.y+6,-32,6*k,sea,ice);
  }
  if(!b.hits.length)return;
  for(var i=0;i<(small?4:a.big?12:8);i++){
    var f=sat(t/(.57+i%4*.1));if(!f||f>=1)continue;
    var r=i*2.4,dx=cos(r)*(23+i%3*16),dy=sin(r)*21;
    var x=b.x+dx*out(f),y=b.y+dy*f-4*f*(1-f)*(13+i%4*9)+f*18;
    shard(g,x,y,r+f*7,.36*(1+i%3*.52)*(1-f*f),i%3===1);
  }
}
X.kind('sherbet',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=target(v,a);
  if(!w||!z)return;
  var small=M.compactCast(v),b=a.taps[a.taps.length-1],d=b?v.gclk-b.at:0;
  if(b&&b.x==null)return;
  if(!p.L){
    if(!a.end||v.calmN)return;
    crossing(g,a.jump,d,small);
    if(b.hits.length)burst(g,a,b,d,small);
    return;
  }
  if(v.calmN){
    if(!a.end||d<.26)throwBar(g,a,z,0,true,true);
    return;
  }
  if(!b)throwBar(g,a,z,v.gclk-a.at,small,false);
  else if(!a.end)vault(g,a,b,z,d,small);
  else{
    smash(g,a,b,d,small);
    change(g,a,b,w,d,small);
  }
}});
// 도약한 뒤 한 발 늦게 금빛 얼음이 쫓아온다. 이 길은 목표로 삼았던 적의 길과 다르다.
M.solo.nick={floor:0,delay:.05,span:.88,
  scene:function(g,p){
    var a=p.sherbet,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    stroke(g,-12,4,12,1,10,5,indigo,ice);
    if(a.big)flare(g,8,-4+3*sin(17*p.t),.57,lemon);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sherbet,j=a&&a.jump;
    if(!j||!a.end||!M.visibleCaster(v,a)||!target(v,a)||M.compactCast(v))return;
    for(var i=0;i<5;i++){
      var q=sat((t-.065*i)/.68);if(!q||q>=1)continue;
      var x=j.x+(j.tx-j.x)*q,y=j.y+(j.ty-j.y)*q-4*q*(1-q)*(19+4*i);
      flare(g,x,y,(.41+.09*i)*sin(pi*q),i%2?aqua:lemon);
    }
  }
};
function move(w,v,step){
  var calm=v.calmN;
  return {stride:calm||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    reach:calm||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit:calm||!w.hit?0:sin(pi*sat(w.hit.t))};
}
// 발을 번갈아 내디디면 발바닥에 붙은 얼음도 들린다. 녹을수록 모서리부터 낮아진다.
function splint(g,a,w,v,front,name,pose,step){
  var m=move(w,v,step),k=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  for(var s=-1;s<=1;s+=2){
    var q=s*m.stride;
    place(g,s*(3+1.36*m.reach)-m.hit,-.7-1.57*Math.max(0,q)-m.hit,.23*q-.39*m.reach+s*.43*m.hit,.72+.18*k);
    poly(g,ink,[-5,0,-6,-5,-2,-3,1,-6,3,-2,5,-3,5,1,1,3,-4,2]);
    poly(g,a.big?indigo:sea,[-4,0,-5,-4,-1,-2,1,-5,3,0,4,-1,4,1,0,2,-3,1]);
    poly(g,a.big?gold:ice,[-4,-3,0,-1,1,-4,3,0,0,1,-3,1]);
    box(g,white,-2,-1,3,1);g.restore();
  }
}
// 사격할 때 손목을 따라 돌아가는 막대. 화살촉의 조각이 실제 평타를 쏜 쪽으로 떨어져 나간다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var m=move(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var angle=.37+.27*m.stride-.62*m.hit,l=w.lunge;
  if(m.reach)angle+=m.reach*(Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))+.94);
  place(g,h.x,h.y+.42*m.stride,h.angle+angle,h.z*(.32+.08*m.reach));
  if(m.reach&&!M.compact(v)){
    var f=sat(l.t/.8);
    stroke(g,-10,-28,0,-32-48*f,13,10*m.reach,jam,ice);
    shard(g,0,-31-48*f,f*4,m.reach,a.big);
  }
  g.translate(0,-20);lolly(g,a.big,0,true);g.restore();
}
})(DS);
