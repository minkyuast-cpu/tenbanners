// 손목 거울에 비친 주먹. 네 번 뻗은 뒤에는 위로 치고, 각성하면 양쪽 주먹이 맞부딪쳐 거울이 깨진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#12112d',navy='#23235b',blue='#2153c7',sky='#29dbff',ice='#b6ffff',white='#fffdf4';
var plum='#5c164f',rose='#d32567',pink='#ff70aa',pearl='#ffccd9',bronze='#b85220',gold='#ffb631',sun='#fff491';
function read(c,ev,i){
  var a=c.mirrorfist,e=ev[i],v=c.V;
  if(a.cut||a.end||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b=M.readFall(c,ev,i,null,ankle);
  b.n=a.taps.length-1;b.blocks=[];b.points=[];
  // 마지막 사건에 찍힌 칸으로만 옮긴다. 깎일 게이지가 없었던 적에게서는 조각이 나오지 않는다.
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)
      a.chips.push({id:h.id,x:w.x*16+8,y:w.y*16+6,n:-h.v});
  }
  if(e.last)M.wearLinked(c,a.slow,'snare',bracer);
  if(!M.visibleCaster(v,a))return;
  // 맞은 자리와 몸이 옮겨 갈 자리가 다르다. 멀리 떨어진 적이 있어도 가장 많이 모여 맞은 곳에 마지막 주먹을 놓는다.
  for(j=0;j<b.hits.length;j++){
    w=v.vu[b.hits[j]];if(w.u.veil||w.gone)continue;
    b.points.push({id:w.u.id,x:w.x*16+8,y:w.y*16+6});
  }
  if(!b.points.length){if(b.blocks.length&&(!b.n||e.last))c.sfx('guard');return;}
  var focus=Infinity;
  for(j=0;j<b.points.length;j++){
    var p=b.points[j],score=0;
    for(var t=0;t<b.points.length;t++){
      var dx=p.x-b.points[t].x,dy=p.y-b.points[t].y;score+=Math.sqrt(dx*dx+dy*dy);
    }
    if(score<focus){focus=score;b.x=p.x;b.y=p.y;}
  }
  var x=(b.x-8)/16,y=(b.y-6)/16;
  if(!e.last&&b.n%(a.big?3:2))return;
  if(e.last)c.boom('punch').sfx(a.big?'iceBreak':'blink').shake(a.big?.45:.31).stop(a.big?.09:.065);
  else c.sfx(b.n%2?'whirl':'punch').shake(.12);
  if(v.calmN||!c.vis(x,y))return;
  if(e.last)c.lunge(a.s,0);
  c.light(x,y,e.last?42:24,a.big?pink:sky,e.last?.78:.47,e.last?.37:.14);
  if(M.compactCast(v))return;
  if(e.last){
    c.flash(ice,a.big?.1:.07);
    if(a.big)c.wash(blue,.09,.65);
  }
  c.spray(x,y,[ice,white,a.big?pink:sky,gold],e.last?a.big?21:14:6,-pi/2,2.6,
    {spd:e.last?137:77,up:18,life:e.last?.53:.24,grav:176,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hyungseok',big),{own:1,guest:'hyungseok',tier:big?5:4,cancel:M.cancelCast,
    motion:big?'두 주먹을 맞부딪쳐 거울 깨기':'거울 속 주먹을 따라 올려 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(big?pink:sky).sfx('ready');
      var q=c.e.from||[c.ux,c.uy];
      // 승려의 평타와 달리 이 주먹의 피해는 기공이다. 물려받은 뒤에도 기술에 담긴 종류를 읽는다.
      var a=M.bindCast(c,'mirrorfist',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        hitType:c.S.eff.find(function(h){return h.t==='dmg';}).type,
        x:q[0]*16+8,y:q[1]*16+6,times:M.beatTimes(c.S),taps:[],slow:[],chips:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],big?5:3);
      if(!c.calm)c.fx('mirrorfist',{a:a,L:0,dur:c.e.dur+1.32});
      c.fx('mirrorfist',{a:a,dur:c.e.dur+1.04});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,r,c){
  place(g,x,y,.17,r);
  poly(g,c,[0,-1,.18,-.19,.81,0,.18,.18,0,1,-.2,.2,-.78,0,-.17,-.18]);
  poly(g,white,[0,-.53,.13,0,0,.56,-.13,0]);g.restore();
}
// 같은 금테 거울을 손등과 발목에 쓴다. 밝은 줄이 면을 가로지르며 반대쪽으로 넘어간다.
function glass(g,hot,q,small){
  poly(g,ink,[-11,-12,-5,-18,6,-18,12,-11,12,11,5,18,-6,18,-12,11]);
  poly(g,gold,[-10,-11,-5,-16,5,-16,10,-11,10,10,5,16,-5,16,-10,10]);
  poly(g,bronze,[10,-11,10,10,5,16,-5,16,-10,10,1,10,6,4]);
  poly(g,hot?plum:navy,[-8,-10,-4,-14,4,-14,8,-10,8,9,4,14,-4,14,-8,9]);
  poly(g,hot?rose:blue,[-7,-9,-3,-13,2,-13,7,-8,7,7,-1,12,-7,9]);
  poly(g,hot?pink:sky,[-7,-8,-3,-13,4,-13,7,-8,-7,6]);
  poly(g,white,[-7,-4,1,-13,4,-13,-7,0]);
  if(!small){
    poly(g,hot?pearl:ice,[-5,11,7,-2,7,2,-2,12]);
    spark(g,-9+18*q,11-23*q,4,white);
  }
}
// 주먹의 네 마디와 포갠 엄지. 손목을 젖히면 고정쇠가 열리며 두 번째 빛이 보인다.
function fist(g,hot,k,small){
  var d=hot?plum:navy,c=hot?rose:blue,l=hot?pink:sky,h=hot?pearl:ice;
  place(g,-12,2,.18-.32*k,1);
  poly(g,ink,[-12,-10,5,-11,8,8,-13,12]);
  poly(g,d,[-11,-8,5,-8,7,7,-11,10]);
  bar(g,gold,-11,-9,4,19);bar(g,sun,-11,-8,2,8);bar(g,c,-6,-7,5,15);
  place(g,-6,0,-.2,.51);glass(g,hot,k,true);g.restore();g.restore();
  poly(g,ink,[-11,-8,-1,-15,13,-14,20,-10,20,8,12,14,-2,13,-12,7]);
  poly(g,d,[-10,-7,1,-13,14,-11,17,6,11,12,0,11,-10,6]);
  poly(g,c,[-10,-7,0,-13,12,-11,8,1,1,7,-8,5]);
  poly(g,l,[-10,-7,0,-13,11,-11,8,-7,-4,-7,-8,1]);
  poly(g,white,[-9,-7,0,-13,8,-12,-1,-11]);
  for(var j=0;j<4;j++){
    place(g,j===1?15:j===3?11:14,-10+j*6,.11*j,1);
    poly(g,ink,[-7,-4,3,-4,7,-1,6,3,0,4,-6,3]);
    poly(g,c,[-5,-3,2,-3,5,-1,4,2,-4,2]);
    poly(g,l,[-5,-3,2,-3,5,-1,4,1,0,-1,-4,-1]);
    if(!small)bar(g,h,1,-3,2,2);
    g.restore();
  }
  poly(g,ink,[-8,6,-5,-1,1,-4,12,0,12,6,6,8,0,7,-1,10]);
  poly(g,c,[-6,5,-4,0,1,-2,10,1,10,5,6,6,1,5,-1,8]);
  poly(g,h,[-4,0,1,-2,10,1,10,3,1,1,-5,3]);
  if(!small)spark(g,14,-12,4+4*k,white);
}
// 느려진 동안 발목의 거울이 땅에 끌린다. 디딜 때와 발을 들 때 끈의 길이를 다르게 한다.
function ankle(g,a,w,v,front,name,pose,step){
  var still=v.calmN,k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var h=!still&&w.hit?sin(pi*sat(w.hit.t)):0,p=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var x=-3.8-2*p+1.5*k,y=-.4-2.5*h-1.2*Math.max(0,k);
  place(g,-.41*k,-1+.45*k,.16*k,.87);
  bar(g,ink,-3,-1,7,3);bar(g,a.big?pink:sky,-2,0,6,1);
  stroke(g,2,-1,x,y,3-4*p,3,ink,gold);
  place(g,x,y,-.35+.42*k-.77*h+.82*p,still?.25:.21+.06*ramp(4*w.u.st.slow.t/w.snare.full));
  glass(g,a.big,0,true);g.restore();g.restore();
}
// 손등의 거울은 주먹과 함께 돈다. 평타에는 손목을 풀고 맞으면 팔을 들어 얼굴을 막는다.
function bracer(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),p=l?sin(pi*sat(l.t)):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,angle=h.angle-.35+.3*k-.87*hit;
  var z=still?1:ramp((v.gclk-a.end.at-.17)/.26);if(!z)return;
  if(p){
    var aim=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-angle;
    angle+=p*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+.74*k,h.y-.6*k-1.3*hit,angle,z*h.z);
  if(p&&!M.compact(v)){
    stroke(g,-8,2,11,-1,7,4*p,blue,white);
    if(a.big)stroke(g,-7,-3,12,-1,-6,4*p,rose,pearl);
  }
  place(g,1+p*4,-.4-hit,0,.24+.083*p);
  fist(g,a.big,p,true);g.restore();
  place(g,-2,-1-.52*k,-.29+.42*k+.66*p,.21+.09*hit);
  glass(g,false,0,true);g.restore();g.restore();
}
function visible(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil;}
function echo(g,x,y,r,hot,k){
  place(g,x,y,r,.54);g.globalAlpha*=1-k;
  stroke(g,-36,-3,8,0,5,12,hot?rose:blue,hot?pink:sky);
  poly(g,ink,[-13,-6,-6,-11,6,-10,9,-6,8,6,3,9,-12,7]);
  poly(g,hot?pink:sky,[-11,-5,-5,-9,5,-8,6,-5,5,6,-11,5]);
  poly(g,white,[-8,-4,-4,-9,5,-8,7,-5,1,-6,1,4,-3,1,-2,-5]);
  bar(g,gold,-13,-4,3,10);g.restore();
}
// 0.05초 안에 두 타가 겹치면 앞 주먹의 잔상도 남긴다. 나중에 비킨 적의 새 자리에 옮겨 찍지 않는다.
function contact(g,a,v,small){
  var n=a.taps.length;
  for(var j=n-1;j>=0&&j>=n-(small?1:2);j--){
    var b=a.taps[j],q=sat((v.gclk-b.at)/(a.end===b?.29:.117));
    if(q===1)break;
    for(var i=0;i<b.points.length;i++){
      var h=b.points[i];if(!visible(v,h.id))continue;
      var side=(b.n+i)%2?1:-1,r=Math.atan2(h.y-a.y,h.x-a.x)+side*.49;
      var push=-3+q*9;
      echo(g,h.x+push*cos(r),h.y+push*sin(r),r,a.big&&side<0,q);
      if(!small)spark(g,h.x+6*cos(r),h.y+6*sin(r),8*(1-q),ice);
    }
    for(i=0;i<b.blocks.length;i++){
      h=b.blocks[i];if(visible(v,h.id))stroke(g,h.x,h.y-8,h.x,h.y+8,-4,4*(1-q),blue,white);
    }
  }
}
// 손목 거울이 열리면 그 안에서 주먹이 따라 나온다. 각성은 두 거울이 번갈아 앞을 향한다.
function wind(g,a,k,small){
  var z=out(k*3),q=a.big?sin(pi*k*4):sin(pi*k*2);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  for(var s=1;s>=(a.big?-1:1);s-=2){
    var p=.5+.5*s*q,hot=s<0,y=a.big?s*(-13-2*q):0;
    place(g,5-6*p,y,.2*s+.26*q,.84+.18*z);
    glass(g,hot,p,small);g.restore();
    place(g,9+12*p+7*z,y,(-.43+.32*p)*s,.46+.23*p+.14*z);
    if(!small)stroke(g,-33,7,16,0,13*s,10,hot?rose:blue,hot?pink:ice);
    fist(g,hot,p,small);g.restore();
  }
  g.restore();
}
function shatter(g,k,q,small){
  for(var i=0;i<(small?6:12);i++){
    var r=i*pi/(small?3:6),d=10+k*(i%2?36:42)+8*q;
    place(g,d*cos(r),d*sin(r)*.77+13*q,r+k*(i%2?-1:1),1-.62*q);
    poly(g,ink,[-6,-2,1,-6,10,1,1,5,-3,4]);
    poly(g,i%2?pink:sky,[-5,-2,1,-5,8,1,0,4]);
    poly(g,white,[-4,-2,1,-5,7,1,0,-1]);g.restore();
  }
}
function finish(g,a,b,t,small){
  var k=out(t/.2),end=ramp((t-.2)/.64);
  place(g,b.x,b.y,0,1);g.scale(a.s,1);g.globalAlpha*=1-end;
  if(a.big){
    shatter(g,k,end,small);
    for(var s=-1;s<=1;s+=2){
      var hot=s<0;
      place(g,-s*(22+19*end),s*(7-7*k+14*end),.24-.28*k-.4*end,1+.1*k-.28*end);
      g.scale(s,1);
      stroke(g,-48,7,17,1,-7,19,hot?rose:blue,hot?pink:sky);
      if(!small)stroke(g,-46,-13,13,1,-19,7,hot?rose:navy,white);
      fist(g,hot,k,small);g.restore();
    }
    spark(g,0,0,30-18*k,white);
  }else{
    var x=-19+22*k+10*end,y=12-23*k-16*end;
    stroke(g,-53,24,24,-25,45,27,blue,sky);
    stroke(g,-47,29,21,-23,31,9,sky,white);
    if(!small){
      stroke(g,-58,19,31,-28,54,6,navy,ice);
      for(var j=0;j<4;j++)spark(g,7+j*7,-j*8+7-17*k,(7-j)*(1-end),sun);
    }
    place(g,x,y,-.35-.65*k-.3*end,1.16+.23*k-.37*end);
    fist(g,false,k,small);g.restore();
  }
  g.restore();
}
// 실제 순간이동한 두 자리 사이에만 발밑의 거울 조각을 남긴다.
function trail(g,a,t,small){
  if(!a.jump)return;
  var k=out(t/.27),fade=ramp((t-.35)/.85);if(fade===1)return;
  var x=a.jump.x,y=a.jump.y+5,dx=x-a.x,dy=y-a.y-6;
  g.save();g.globalAlpha*=1-fade;
  stroke(g,a.x,a.y+6,x,y,-9,6,navy,ice);
  if(!small)for(var i=0;i<5;i++){
    var q=(i+.6)/5;
    place(g,a.x+q*dx,a.y+6+q*dy-11*k*sin(pi*q),k*pi+q,.34*(1-.55*fade));
    glass(g,a.big&&i%2,0,true);g.restore();
  }
  place(g,x,y,0,.6+k*.74);g.scale(1,.4);
  glass(g,a.big,k,small);g.restore();g.restore();
}
X.kind('mirrorfist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-(b?b.at:a.at),small=M.compactCast(v);
  if(!p.L){if(a.end&&!v.calmN)trail(g,a,t,small);return;}
  if(!a.end){
    var q=sat(t/(a.times[n]-(a.times[n-1]||0)));
    wind(g,a,v.calmN?.17:(n+q)/a.times.length,small);
  }else if(v.calmN||t>=.84)return;
  else if(b.points.length)finish(g,a,b,t,small);
  if(!v.calmN)contact(g,a,v,small);
}});
M.solo.hyungseok={floor:0,delay:.065,span:.9,
  scene:function(g,p){
    var a=p.mirrorfist,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    place(g,a.x,a.y,0,1);g.scale(a.s,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-17,s*5,37,s*7,s*(24+10*p.pulse),5,navy,s<0&&a.big?pink:ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.mirrorfist;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 줄어든 게이지에 비례해 유리 속 금빛 조각도 작아진다.
    for(var i=0;i<a.chips.length;i++){
      var h=a.chips[i],q=sat((t-i*.045)/.79);
      if(!q||q===1||!visible(v,h.id))continue;
      var lift=sin(pi*q),r=lift*(.36+.64*sat(h.n/25));
      place(g,h.x+(i%2?14:-14)*q,h.y-36*lift+9*q,pi*q*2.5,r);
      poly(g,ink,[-5,-2,-1,-10,5,-2,3,7,-2,8]);
      poly(g,gold,[-4,-2,-1,-8,4,-2,2,6,-1,7]);
      poly(g,sun,[-3,-3,-1,-7,0,3,-2,5]);spark(g,3,-2,5,white);g.restore();
    }
  }
};
})(DS);
