// 두 톱날을 맞대고 들이받는다. 각성하면 엇갈려 베고, 부서진 어깨받이에서 쐐기가 튀어나온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#11162d',steel='#344775',sky='#32eaff',sea='#1468bb',ice='#b3fcff',white='#ffffec';
var copper='#ac3920',fire='#ff7426',gold='#ffd246',pale='#fff69f';
function read(c,ev,i){
  var a=c.sawtooth,v=c.V,b=M.readBreach(c,ev,i,shoulder,grip);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length&&(!b.n||a.end))c.sfx('guard');return;}
  // 둘째 타에 적이 비켜도 그 자리에 마지막 충격을 그리지 않는다.
  var edge=b.hits[0];
  for(var j=1;j<b.hits.length;j++)if(b.hits[j].j>edge.j)edge=b.hits[j];
  b.reach=(edge.j+1)*16;
  // 한 화면에 여러 타가 겹칠 때는 칼날만 따로 찍고 큰 소리와 멈춤은 끝에 한 번만 준다.
  if(!a.end&&b.n%(a.big?3:2))return;
  if(a.end)c.boom('quakeHit').sfx('slash').shake(a.big?.45:.32).stop(a.big?.09:.067);
  else c.sfx(b.n?'slash':'whirl').shake(.13);
  var x=(edge.x-8)/16,y=(edge.y-6)/16;
  if(v.calmN||!c.vis(x,y))return;
  if(a.end)c.lunge(a.dx,a.dy);
  c.light(x,y,a.end?44:24,a.big?gold:sky,a.end?.75:.5,a.end?.37:.17);
  if(M.compactCast(v))return;
  if(a.end){
    c.flash(a.big?pale:ice,a.big?.09:.067);
    if(a.big)c.wash(copper,.085,.58);
  }
  c.spray(x,y,[white,sky,gold,fire],a.end?a.big?19:12:5,a.angle+(a.end?0:pi),1.23,
    {spd:a.end?137:91,up:22,life:a.end?.5:.24,grav:125,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tanjiru',big),{guest:'tanjiru',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'두 톱날을 엇갈려 갑옷 가르기':'두 톱날을 모아 들이받기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.56).castPose(big?gold:sky).sfx('charge');
      var a=M.bindBreach(c,'sawtooth',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'sink',a.times[a.times.length-1],big?5:4);
      if(!c.calm)c.fx('wi_guest_tanjiru',{a:a,L:0,dur:c.e.dur+1.42});
      c.fx('wi_guest_tanjiru',{a:a,dur:c.e.dur+1});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,c){
  place(g,x,y,.21,r);
  poly(g,c,[0,-1,.21,-.22,1.23,0,.2,.19,0,1,-.18,.2,-1.23,0,-.2,-.15]);
  bar(g,white,-.16,-.24,.32,.48);g.restore();
}
// 굽은 등과 이가 네 개 달린 날. 손잡이와 날밑은 그대로 두고 끝만 길게 뽑는다.
function saw(g,len,hot,q,small){
  var c=hot?gold:sky,d=hot?copper:sea,h=hot?pale:ice;
  g.save();g.scale(len/60,1);
  poly(g,ink,[0,-5,12,-6,8,-11,23,-7,19,-13,35,-8,31,-14,47,-9,44,-15,54,-10,62,3,46,5,27,5,3,3]);
  poly(g,d,[1,-4,15,-5,12,-9,26,-5,23,-11,38,-6,35,-11,50,-7,48,-12,53,-9,59,2,29,4,2,2]);
  poly(g,c,[2,-3,17,-4,13,-8,28,-3,24,-10,40,-4,36,-11,52,-5,49,-11,58,1,31,-1,5,1]);
  poly(g,white,[4,1,28,1,53,-1,60,2,45,3,27,4]);
  poly(g,h,[10,-5,13,-9,23,-5,14,-7,16,-5,29,-3,23,-11,35,-6,27,-8,30,-3,41,-4,35,-12,45,-7,39,-9,44,-4,52,-5,48,-13,54,-9,60,2,51,-8,54,-3,29,-2]);
  if(!small){
    for(var j=0;j<3;j++)poly(g,d,[7+5*j,-3,10+5*j,-3,13+5*j,-1,10+5*j,-1]);
    glint(g,5+53*q,-3,7*sin(pi*q),white);
  }
  g.restore();
  poly(g,ink,[-17,-4,-13,-4,-11,-3,-3,-3,-5,-9,0,-8,5,-4,7,5,1,8,-4,8,-2,2,-12,2,-16,3]);
  bar(g,d,-15,-2,15,3);bar(g,c,-15,-2,11,1);bar(g,gold,-16,-3,3,5);
  poly(g,gold,[-3,-7,2,-5,5,-1,4,5,-2,7,0,2]);
  poly(g,ink,[-1,-3,4,-3,6,0,3,3,-1,2]);
  bar(g,c,0,-2,4,3);bar(g,white,0,-2,2,1.5);
}
// 어깨받이를 물고 있는 부러진 이. 팔을 내밀면 쇠 비늘이 포개지고 맞으면 튀어 오른다.
function shoulder(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose);
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var l=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,r=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var c=a.big?gold:sky;
  place(g,h.x*.62+k*.41,h.y*.52-3.5+.42*k,h.angle+.28*k-.41*r+.26*l,h.z*.92);
  for(var i=1;i>=0;i--){
    place(g,i*(.72+.58*k),i*(2.4-1.23*l+1.8*r),i*(.21*k-.42*l+.17*r),1);
    poly(g,ink,[-4,1,-4,-1,-2,-3,2,-3,4,-1,4,2,1,1,0,3,-1,1]);
    poly(g,steel,[-3,0,-2,-2,2,-2,3,1,1,0,0,2,-1,0]);
    poly(g,c,[-3,1,-3,0,0,-1,3,0,3,1,0,0]);
    g.restore();
  }
  place(g,-.6,-.5-1.3*r,-.18-.62*r+.47*l,1);
  poly(g,ink,[-2,-4,2,-4,.4,-1,1.6,-1,-1.4,3,-1,0,-2,0]);
  poly(g,c,[-1.5,-3,1,-3,-.6,-.6,.8,-.6,-1,2]);
  bar(g,white,-1.5,-3,1.6,1);g.restore();g.restore();
}
// 평타 때 두 날을 앞으로 모으고, 맞으면 손목을 접어 한쪽 날로 감싼다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var z=still?1:ramp((v.gclk-a.end.at-.23)/.21);
  if(!z)return;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,p=l?sin(pi*sat(l.t)):0;
  var angle=h.angle-.59+.23*k-.66*hit;
  if(p){
    var turn=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-angle;
    angle+=p*Math.atan2(sin(turn),cos(turn));
  }
  place(g,h.x-.94*hit,h.y+k*.68,angle,z*h.z);
  for(var s=-1;s<=1;s+=2){
    place(g,1+s*k*.64,-s*.87,-s*(.44-.48*p-.2*hit+.09*k),.27);g.scale(1,s);
    if(p&&!M.compact(v))stroke(g,-21,-18,62,-4,8,11*p,sea,white);
    saw(g,37+6*s+20*p,a.big&&s>0,p,true);g.restore();
  }
  g.restore();
}
function seen(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil;}
// 칼이 오가는 사이 실제로 맞은 칸에만 짧은 빗금을 낸다. 방패에 막힌 곳은 날 대신 작은 불똥.
function touch(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=0&&i>=n-(small?1:3);i--){
    var b=a.taps[i],last=b===a.end,q=sat((v.gclk-b.at)/(last?.28:.11));
    if(q===1)break;
    var s=i%2?1:-1;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];if(!seen(v,h))continue;
      place(g,h.x,h.y,a.angle+s*.91,1);g.globalAlpha*=1-q;
      stroke(g,-15,-2,15,1,1,5*(1-q),s>0&&a.big?fire:sea,white);
      if(last)glint(g,0,0,9*(1-q),a.big?gold:ice);
      g.restore();
    }
    for(j=0;j<b.blocks.length;j++){
      h=b.blocks[j];if(seen(v,h))glint(g,h.x,h.y,4*(1-q),ice);
    }
  }
}
// 기본은 날 두 개를 차례로 내민다. 각성은 손잡이 둘이 서로 자리를 바꿔 가며 달린다.
function drawBlades(g,big,k,len,small){
  var open=out(3*k),turn=pi*2*k;
  for(var s=-1;s<=1;s+=2){
    var hot=big&&s>0;
    var x=6+open*(len*.4-10)+s*(big?15*sin(turn):8*sin(turn*2));
    var y=-(big?19*cos(turn):6+12*open)*s;
    var r=s*(big?.68*sin(turn):-.53+.87*open);
    place(g,x,y,r,.62+.3*open);g.scale(1,s);
    if(!small)stroke(g,-24,3,52,1,16,7,hot?copper:sea,hot?gold:sky);
    saw(g,35+15*open,hot,k,small);g.restore();
  }
}
// 뒤에 남은 빛은 날이 꺾이는 곳마다 갈라진다.
function wake(g,l,hot,k,small){
  var c=hot?gold:sky,d=hot?copper:sea;
  stroke(g,-32,-1,l+13,2,-7,17*k,d,c);
  stroke(g,-25,2,l+17,2,4,8*k,c,white);
  if(!small){
    stroke(g,-36,-13,l+7,0,-19,4*k,d,c);
    stroke(g,-24,9,l,3,11,5*k,d,white);
    for(var i=0;i<4;i++){
      var x=l*(.31+i*.18);
      poly(g,c,[x,-7,x-(11+i)*k,-(19+i*2)*k-4,x+10,-6]);
    }
  }
}
// 넷째 타에는 두 칼끝이 만난다. 각성의 열째 타에는 긴 두 날이 교차한 뒤 반대쪽으로 빠진다.
function finish(g,a,b,t,small){
  var big=a.big,k=out(t/.21),away=ramp((t-.17)/.55),tail=1-away;
  var reach=b.reach,l=big?55+reach*.48:41+reach*.36;
  g.globalAlpha*=tail;
  for(var s=-1;s<=1;s+=2){
    var hot=big&&s>0;
    if(big){
      place(g,reach*.55+9*k,1+s*29*away,s*(.2+.43*k-.64*away),1-.25*away);
      g.scale(1,s);g.translate(-l*.53+14*away,0);
    }else{
      place(g,reach-l-10+23*k+5*away,-s*(22-9*k+17*away),s*(.11+.06*k-.26*away),1-.16*away);
      g.scale(1,s);
    }
    g.save();g.globalAlpha*=.8*tail;wake(g,l,hot,tail,small);g.restore();
    g.scale(1,1.03+.23*k-.29*away);
    saw(g,l,hot,sat(t/.43),small);g.restore();
  }
  if(!small)glint(g,big?reach*.55+9*k:reach+13*k,big?1:0,tail*(17-11*k),white);
}
// 달린 자리와 밀린 거리를 구별한다. 발밑에 팬 홈의 양쪽에서 돌 조각이 솟는다.
function furrow(g,a,b,t,v,small){
  if(!a.end)return;
  var k=out(t/.21),fade=ramp((t-.36)/.98);
  if(fade===1)return;
  g.save();g.globalAlpha*=1-fade;
  if(a.land)stroke(g,a.x,a.y+8,a.land.x,a.land.y+8,5,7,ink,sky);
  for(var j=0;j<b.push.length;j++){
    var h=b.push[j];if(!seen(v,h))continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,2,7,copper,gold);
  }
  if(b.reach){
    place(g,a.x,a.y+7,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var y=9+9*k,c=a.big?gold:ice;
      stroke(g,-9,8,b.reach+11*k,9,y*1.36,6,ink,c);
      if(!small)for(j=0;j<b.hits.length;j++){
        h=b.hits[j];if(!seen(v,h))continue;
        var x=(h.j+1)*16,air=sat(t/(.54+.06*((h.j+s+1)%3)));
        var crack=11+(y-9)*sin(pi*x/(b.reach+4));
        poly(g,ink,[x-11,crack+1,x-4,crack,x-8,crack+9*k,x+5,crack-3]);
        poly(g,c,[x-6,crack,x-5,crack+5*k,x+2,crack-2]);
        // 돌은 어느 쪽을 향해 달리든 화면 아래로 떨어진다. 돌진 방향만큼 거꾸로 돌려 놓는다.
        var lift=57*air*(1-air),dy=(h.j%2?7:13)*k-s*lift*a.dx;
        place(g,x+10*air-lift*a.dy,y+dy,3.7*air+3*j,.78-.42*fade);
        poly(g,ink,[-5,1,-2,-6,4,-4,5,1,-1,5]);
        poly(g,steel,[-4,1,-2,-4,3,-3,3,2,-1,4]);
        poly(g,c,[-4,0,-2,-5,3,-4,1,-2]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
X.kind('wi_guest_tanjiru',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){
    place(g,x,y,Math.atan2(p.dy,p.dx),1);
    drawBlades(g,p.up,p.still?.1:f,p.reach,p.lean);g.restore();return;
  }
  if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-(b?b.at:a.at),small=M.compactCast(v);
  if(!p.L){if(!v.calmN)furrow(g,a,b,t,v,small);return;}
  if(a.end&&(v.calmN||t>=.72))return;
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  if(!a.end){
    var q=sat(t/(a.times[n]-(a.times[n-1]||0)));
    drawBlades(g,a.big,v.calmN?.1:(n+q)/a.times.length,a.len,small);
  }else if(b.reach)finish(g,a,b,t,small);
  g.restore();
  if(!v.calmN)touch(g,a,v,small);
}});
M.solo.tanjiru={floor:0,delay:.07,span:.92,
  scene:function(g,p){
    var a=p.sawtooth,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-24,12*s,a.len,0,s*(8+27*p.h),6,sea,a.big?gold:ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sawtooth;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.broken.length;i++){
      var id=a.broken[i],w=v.vu[id],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var k=sat((t-.042*i)/.81);if(!k||k===1)continue;
      var x=w.x*16+8+(i%2?17:-18)*k,y=w.y*16+6-(i%2?41:33)*sin(pi*k)+12*k;
      place(g,x,y,(i%2?1:-1)*k*6.7,1-.62*k);
      poly(g,ink,[-5,-6,5,-6,3,1,-6,8,-3,0]);
      poly(g,fire,[-4,-5,4,-5,2,0,-4,6,-2,0]);
      poly(g,pale,[-4,-5,1,-5,-1,-1,-4,6,-2,0]);
      glint(g,1,-4,4,white);g.restore();
    }
  }
};
})(DS);
