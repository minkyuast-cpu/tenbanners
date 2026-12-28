// 청백색 칼바람은 끝에서 흩어지고 검은 칼바람은 둘로 갈라져 위아래가 맞물린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#100c21',white='#fffde9',gold='#ffba49',sun='#fff394',
    sky={deep:'#102779',mid:'#185ae3',rim:'#1ecaff',light:'#a3ffff',core:'#ecfcff'},
    coal={deep:'#540e2c',mid:'#a30b39',rim:'#ff2241',light:'#ff965e',core:'#10091b'};
function read(c,events,i){
  var v=c.V,a=c.moonedge,e=events[i],b={at:v.gclk,hits:[],blocks:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,e.ids,carry);
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&M.wardEvent(c,w,events,i,guard))a.allies.push(h.id);
      continue;
    }
    if(w.u.veil||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(a.beats.length===1){
    c.sfx('ichigoRoar');
    if(!v.calmN)c.lunge(a.dx,a.dy);
  }
  if(e.last&&a.allies.length)c.sfx('shield');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    var strike=e.t==='beat';
    c.sfx(strike?'slash':'swoosh').shake(strike?(a.big?.18:.12):.08);
    return;
  }
  c.boom('ichigoRoar').shake(a.big?.45:.3).stop(a.big?.09:.06);
  if(v.calmN)return;
  var d=a.big?(a.len+16)/2:a.len;
  c.light((a.x-8+d*a.dx)/16,(a.y-8+d*a.dy)/16,a.big?44:36,a.col.light,.8,.35);
  if(a.big)c.flash(sun,.084).wash(coal.mid,.09,.69);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ichigo',big),{tier:big?5:4,guest:'ichigo',own:1,
    motion:big?'검은 초승달을 갈라 송곳니 맞물리기':'푸른 초승달로 한 줄을 네 번 베기',
    cast:function(c){
      var times=M.beatTimes(c.S),col=big?coal:sky,o=c.e.from,tip=c.tiles[c.tiles.length-1];
      // 여진이 남아 있는 동안에도 걸어갈 수 있다. 칼바람은 처음 겨눈 줄에 남는다.
      var dx=tip?tip[0]-o[0]:0,dy=tip?tip[1]-o[1]:0,len=Math.hypot(dx,dy);
      var angle=len?Math.atan2(dy,dx):c.ang;
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(col.rim).sfx('charge');
      M.windup(c,'back',times[0],big?6:5);
      var a=M.bindCast(c,'moonedge',read,{big:big,col:col,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,
        dx:cos(angle),dy:sin(angle),angle:angle,len:16*len,times:times,beats:[],calls:[],allies:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('moonRift',{a:a,dur:c.e.dur+1.68});
      c.fx('lunarFang',{a:a,dur:c.e.dur+1.09});
      if(!c.calm)c.light(c.ux,c.uy-.6,38,col.rim,.5,times[0]);
    },cancel:M.cancelCast
  });
});
function flash(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[0,-11,2,-2,9,0,2,2,0,11,-2,2,-9,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,6,0,1,1,0,6,-1,1,-6,0,-1,-1]);g.restore();
}
// 넓은 칼등을 파내고 끝에 짧은 갈고리를 남긴다. 손잡이 앞에는 작은 맞물림쇠 두 개.
function blade(g,c,small){
  poly(g,ink,[-11,0,-8,-3,5,-2,11,-6,22,-6,19,-3,30,-5,41,-12,37,-2,28,4,10,5,5,2,-8,3]);
  poly(g,gold,[-10,0,-7,-2,6,-1,6,1,-7,2]);
  poly(g,c.rim,[6,1,11,-5,20,-5,17,-2,31,-4,40,-11,36,-2,28,3,11,4]);
  poly(g,c.core,[9,0,12,-4,18,-4,15,-1,31,-3,38,-8,34,-2,24,2,10,3]);
  poly(g,c.mid,[9,0,12,-3,14,-3,13,0,28,-2,21,1]);
  poly(g,white,[11,3,26,1,35,-3,39,-9,36,-2,28,3,11,4]);
  if(!small){
    poly(g,c.light,[17,2,22,-2,26,-2,21,2]);
    poly(g,c.light,[24,1,28,-2,30,-2,27,1]);
  }
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,ink,[1,0,-2,8,4,7,10,2,7,0]);
    poly(g,c.rim,[2,0,0,6,4,5,9,1]);
    poly(g,gold,[2,1,0,6,4,5,5,3]);
    g.restore();
  }
  poly(g,ink,[0,0,5,-4,10,0,5,4]);poly(g,sun,[2,0,5,-3,8,0,5,3]);
}
// 칼바람 안쪽에 생긴 깊은 홈이 뒤로 길어지며 조각이 뜯겨 나간다.
function crest(g,c,phase,small){
  var w=3*sin(phase);
  poly(g,c.deep,[-25,-43,-3,-35,10,-24,17,-11,19,1,15,16,6,28,-6,37,-28,43,-12,33,-19,34,-6,23,-19,26,-7,16,-27+w,15,-8,9,-33-w,-1,-4,-4,-22,-15,-5,-12,-11,-21,-23,-27,-10,-26]);
  poly(g,c.rim,[-25,-43,-3,-34,9,-23,16,-10,18,1,14,16,4,28,-7,37,-28,43,-6,31,-14,32,-2,21,-14,24,-3,15,-23+w,15,-3,9,-29-w,0,0,-3,-17,-13,-2,-10,-10,-22,-18,-26,-7,-24]);
  poly(g,c.core,[-18,-39,-3,-31,8,-20,14,-8,15,2,11,16,2,27,-9,35,-22,40,-6,30,-10,30,1,19,-10,22,1,13,-18+w,14,1,9,-23-w,1,3,-2,-11,-11,2,-8,-7,-22,-13,-25,-4,-22]);
  poly(g,c.light,[-19,-40,-5,-34,6,-25,15,-12,18,1,14,16,4,28,-9,38,-19,40,-6,34,5,23,12,12,15,0,12,-12,3,-26]);
  poly(g,white,[6,-25,15,-12,18,1,14,16,7,24,13,11,16,0,13,-12]);
  if(small)return;
  poly(g,c.mid,[-15,1,2,0,10,5,3,5,6,9,-5,4]);
  poly(g,c.light,[-15,1,2,0,6,3,0,2]);
  for(var j=0;j<5;j++){
    var k=(phase*.16+.38*j)%1,x=-16-20*k-j%2*8,y=(j-2)*(10+3*k);
    poly(g,j%2?c.light:c.rim,[x,y,x-9*(1-k),y+1,x-14*(1-k),y,x-4*(1-k),y-2]);
  }
}
// 위아래 톱니가 반 칸씩 엇갈린다. 안쪽 날부터 빛이 차오르고 바깥 갈퀴는 물리는 순간에 펼쳐진다.
function fang(g,c,h,lock,small){
  poly(g,c.rim,[-9,0,-7,-9,-4,-15,4,-h,6,-15,9,-7,9,0]);
  poly(g,ink,[-8,0,-5,-11,3,4-h,4,-14,8,-6,8,0]);
  poly(g,c.light,[-8,-6,-5,-14,4,-h,3,6-h,-2,-12]);
  poly(g,white,[-5,-14,4,-h,1,5-h]);
  poly(g,c.mid,[-3,-1,2,-14,2,-8,6,-3,5,-1]);
  if(!small){
    poly(g,c.rim,[0,-2,2,-8,5,-3]);
    poly(g,sun,[-2,-1,1,-5,3,-1]);
  }
  if(lock>.1)flash(g,3,2-h,.47*lock,sun);
}
function jaw(g,a,gap,open,lock,small){
  var c=a.col;
  g.save();g.translate((a.len+16)/2,0);g.scale(a.len/80,1);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,j);g.translate(0,gap+12);g.scale(1,open);
    poly(g,c.rim,[-51,-13,-39,-6,-23,-4,-15,-8,10,-6,28,-4,48,-11,39,5,27,10,8,15,-14,12,-25,14,-41,6]);
    poly(g,ink,[-48,-10,-32,-3,26,-3,46,-9,38,4,26,9,8,13,-16,10,-24,12,-40,5]);
    poly(g,c.mid,[-37,4,-21,6,-28,2,-2,6,13,4,6,9,26,5,40,-2,29,7,11,12,-14,9,-23,11]);
    for(var i=0;i<5;i++){
      place(g,-36+16*i,0,0,1);fang(g,c,i===0?26:i%2?19:23,lock,small);g.restore();
    }
    poly(g,c.rim,[-44,-5,-30,-3,-15,-5,1,-1,21,-4,40,-5,34,0,20,1,7,5,-15,0,-26,2,-40,0]);
    poly(g,c.light,[-40,-4,-27,-3,-15,-5,1,-1,27,-4,14,-1,2,1,-15,-3,-25,-1]);
    if(!small){
      for(i=0;i<3;i++){
        var x=-22+i*19,z=14+lock*8;
        poly(g,c.rim,[x,6,x+10,5,x-7,z,x-5,10,x-11,12]);
        poly(g,c.core,[x,8,x+7,6,x-6,z-2,x-3,10,x-8,11]);
      }
    }
    g.restore();
  }
  g.restore();
}
// 땅이 갈라진 자리. 표적이 바뀌어도 길이는 처음 정한 칸을 넘지 않는다.
X.kind('moonRift',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.len)return;
  var c=a.col,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  if(d>=1.55)return;
  var rise=v.calmN?1:out((t+.025)/a.times[0]),k=a.beats.length?(v.calmN?1:out((t-a.times[0]+.04)/a.times[3])):0;
  place(g,a.x,a.y+6,a.angle,1);g.globalAlpha*=1-ramp((d-.36)/1.19);
  if(!a.beats.length){
    for(var s=-1;s<=1;s+=2)stroke(g,-18*rise,0,18*rise,0,s*21*rise,6,c.mid,c.light);
  }else{
    g.scale(a.len*k/80,1);
    poly(g,ink,[7,0,25,-4,34,-2,50,-6,61,-2,82,-4,87,0,68,3,52,2,45,6,19,2]);
    poly(g,c.rim,[8,0,24,-2,39,-1,51,-4,63,0,84,-2,74,1,58,1,45,4,32,1]);
    poly(g,c.light,[14,0,36,0,55,-2,42,2]);
    if(!M.compactCast(v))for(var i=0;i<5;i++){
      var x=16+16*i,b=i%2?1:-1;
      poly(g,c.mid,[x-6,0,x-1,-b*10,x-3,-b*5,x+8,-b*16,x,-b*3,x+5,-b*6,x,1]);
    }
  }
  g.restore();
  if(!a.beats.length)wake(g,w,c,rise,M.compactCast(v));
}});
function wake(g,w,c,r,small){
  var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+6+(w.skp?w.skp.oy:0);
  place(g,x,y,0,1);
  // 양옆에서 밀려 올라온 힘이 칼날로 모인다.
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);g.scale(.48+.52*r,.24+.76*r);
    poly(g,c.mid,[0,7,14,3,17,-6,12,-4,18,-18,14,-15,19,-32,10,-20,9,-28,5,-14,6,-4,0,2]);
    poly(g,c.rim,[2,5,13,2,15,-4,10,-2,16,-16,11,-11,19,-32,10,-16,9,-24,6,-11,8,-6]);
    poly(g,c.light,[7,1,12,-7,9,-6,13,-19,6,-9,8,-5]);
    if(!small)stroke(g,0,5,23,-26,-19,3,c.rim,white);
    g.restore();
  }
  g.restore();
}
function drawSteel(g,w,a,t,still,small){
  var c=a.col,k=still?1:sat(t/a.times[0]),r=out(k),lift=still?0:ramp((k-.48)/.52);
  var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+6+(w.skp?w.skp.oy:0);
  place(g,x,y,0,1);g.scale(a.dx<0?-1:1,1);
  var aim=Math.atan2(a.dy,Math.abs(a.dx)),angle=-1.07-.29*r+lift*(aim+1.36);
  place(g,8.5,-3,angle,.54+.54*r);
  blade(g,c,small);
  if(!still)flash(g,11+21*k,-2,.6+.32*sin(k*pi),c.light);
  g.restore();g.restore();
}
// 첫 네 박자에 칼날이 줄 끝까지 전진한다. 각성한 날은 되돌아오며 두 짝으로 갈라진다.
function gust(g,a,t,d,small){
  var n=a.beats.length,c=a.col,b=a.beats[n-1],dt=t-(b.at-a.at);
  var part=n<4?sat(dt/(a.times[n]-a.times[n-1])):0;
  var slide=sat((n-1+part)/3),k=1-sat(dt/.18),fade=d<0?1:1-ramp((d-.15)/.42);
  var x=16+(a.len-16)*slide,z=(a.big?1.1:.86)*(.83+.14*k+.13*slide);
  var split=a.big&&n>=4?ramp((t-a.times[3])/(a.times[4]-a.times[3]+.11)):0;
  if(!fade||split>=1)return;
  var s=split?2:1;
  for(var i=0;i<s;i++){
    var side=i?-1:1;
    place(g,x-(a.len-16)*.48*split,side*split*33,.13*sin(9*t)+side*split*pi*.52,z);
    g.globalAlpha*=fade*(1-ramp((split-.65)/.35));
    if(!small&&!split){
      g.save();g.globalAlpha*=.46;g.translate(-12,0);g.scale(.72,.82);crest(g,c,t*9,true);g.restore();
      stroke(g,-38,-19,10,-25,15,3,c.rim,c.light);
      stroke(g,-41,28,10,22,-15,3,c.rim,c.light);
    }
    g.scale((1+.15*k)*(1-.74*split),(i?-1:1)*(1-.28*split));
    crest(g,c,t*12,small||!!split);
    flash(g,15,9*sin(12*t),.55+.37*k,c.light);g.restore();
  }
}
function interlock(g,a,t,d,small,still){
  if(!still&&a.beats.length<5)return;
  var k=still?1:out((t-a.times[4]+.04)/(a.times[5]-a.times[4]));
  var close=d>=0||still?1:ramp((t-a.times[5])/(a.times[6]-a.times[5]));
  var lock=still||d<0?0:1-ramp((d-.06)/.24),fade=1-ramp((d-.21)/.56);
  if(!fade)return;
  g.save();g.globalAlpha*=fade;
  // 마지막 타가 들리기 전에는 송곳니 사이를 조금 비워 둔다.
  var gap=d<0?(still?0:14+9*(1-close)):0;
  jaw(g,a,gap+(still?0:15*(1-fade)),k,lock,small);
  if(lock){
    var x=(a.len+16)/2;
    stroke(g,1,0,a.len+15,0,0,12*lock,coal.light,white);
    flash(g,x,0,1.42*lock,sun);
  }
  g.restore();
}
// 부서진 칼등 조각을 앞으로 쏟고, 검은 송곳니가 닫힐 때는 위아래로 튀긴다.
function scatter(g,a,d,small){
  var c=a.col,b=a.big,n=small?6:b?18:14;
  for(var i=0;i<n;i++){
    var f=sat(d/(.57+.13*(i%4)));if(!f||f>=1)continue;
    var side=i%2?-1:1,r=out(f),z=1.3*(1-f*f);
    var x=b?12+(a.len-8)*i/n+12*r*cos(i*3):a.len+r*(27*cos(i*2.4)+9);
    var y=side*(b?13:3)+side*(b?31:42)*r*(.61+.39*sin(i*3.7))+f*f*19;
    place(g,x,y,side*(.8+f*4.5)+i*.64,z);
    poly(g,c.mid,[-8,1,5,-3,3,1,-2,3]);poly(g,i%3?c.light:white,[-8,1,5,-3,1,0]);g.restore();
  }
  if(!b&&d<.43){
    var h=1-ramp(d/.43);
    place(g,a.len,0,0,.5+.64*out((d+.03)/.36));
    for(i=0;i<6;i++){
      g.rotate(pi/3);
      stroke(g,0,0,37,0,i%2?17:-16,10*h,c.rim,white);
    }
    flash(g,0,0,1.8*h,c.light);g.restore();
  }
}
X.kind('lunarFang',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.98)return;
  if(!a.beats.length){drawSteel(g,w,a,t,still,small);return;}
  if(!a.len)return;
  place(g,a.x,a.y-3,a.angle,1);
  if(still){
    g.globalAlpha*=.74*(1-ramp((d-.23)/.53));
    if(a.big)interlock(g,a,t,d,true,true);
    else{place(g,a.len,0,0,.83);crest(g,a.col,0,true);g.restore();}
  }else{
    gust(g,a,t,d,small);
    if(a.big)interlock(g,a,t,d,small,false);
    if(a.end)scatter(g,a,d,small);
  }
  g.restore();
  if(still||d>=0)return;
  // 적이 즉시 비키거나 쓰러질 수 있으므로 직선 위의 가상 표적을 그리지 않는다.
  var n=a.beats.length,b=a.beats[n-1],k=1-sat((v.gclk-b.at)/.15);
  if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var h=v.vu[b.hits[i]];if(!h||h.gone||h.u.veil)continue;
    place(g,h.x*16+8,h.y*16+6,a.angle+(n%2?.93:-.93),k);
    stroke(g,-12,0,13,0,6,5,a.col.rim,white);g.restore();
  }
}});
function stride(w,v,step){return !v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;}
// 평타의 공격 방향은 칼을 휘두르는 동안 바뀔 수 있다. 손목에서 바로 그 방향으로 돌린다.
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hand=M.wrist(a,name,pose),walk=stride(w,v,step),l=!v.calmN&&w.lunge;
  var k=l?sin(pi*sat(l.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var angle=hand.angle-.97+.25*walk-.65*hit;
  if(l){
    var q=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*(Math.atan2(sin(q),cos(q))+.58*(2*l.t-1));
  }
  place(g,hand.x+.85*k-hit,hand.y+.82*walk,angle,hand.z*(a.big?.41:.36)*(1+.19*k));
  if(k>.04){
    stroke(g,22,-26,42,7,-13,12*k,a.col.rim,a.col.light);
    if(!M.compactCast(v))flash(g,39,-9,k,sun);
  }
  blade(g,a.col,true);g.restore();
}
// 보호막을 받은 사람마다 남은 양만큼 두 겹의 초승달을 펼친다. 막아 내는 순간에만 앞으로 내민다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),c=a.col,walk=stride(w,v,step);
  var block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block-.038)/.26);
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-5.4+11*block+1.28*k,-4+.65*walk-block,.24*walk-.21*block,.23+.13*left+.16*block);
  poly(g,ink,[0,-15,13,-10,11,4,6,11,0,16,-6,11,-11,4,-13,-10]);
  poly(g,c.rim,[0,-13,11,-9,9,4,0,14,-9,4,-11,-9]);
  poly(g,c.core,[0,-11,8,-7,7,4,0,11,-7,4,-8,-7]);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);g.rotate(.55*(1-left));
    poly(g,ink,[0,15,6,5,8,-3,15,-13,14,0,10,9]);
    poly(g,c.light,[0,15,8,4,10,-4,14,-11,12,2,9,8]);
    poly(g,white,[0,15,10,4,13,-7,12,3,9,8]);
    g.restore();
  }
  poly(g,c.mid,[-6,0,0,-10,6,0,0,10]);
  flash(g,0,0,.44+.46*left+.81*block,sun);g.restore();
}
M.solo.ichigo={floor:0,delay:.14,span:.83,
  scene:function(g,p){
    var a=p.moonedge;
    if(!a||a.cut||a.end||a.owner.dead||a.owner.veil||!a.len)return;
    place(g,a.x,a.y-4,a.angle,1);
    var k=1-ramp((p.h-.25)/.75),z=7+16*k;
    for(var j=-1;j<=1;j+=2)
      stroke(g,3,j*5,a.len+3,j*4,j*z,1.8+2*p.pulse,a.col.mid,a.col.light);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.moonedge;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    // 맞물린 이빨의 조각이 보호막을 받은 사람에게 날아간다. 깨진 방패에서는 멈춘다.
    var q=ramp(t),h=sin(pi*q);
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var d=8+a.len*(i+.5)/a.allies.length;
      var x=a.x+a.dx*d,y=a.y+a.dy*d,side=i%2?-1:1;
      var tx=w.x*16+8+(w.u.face<0?5:-5),ty=w.y*16+5;
      var xx=x+(tx-x)*q,yy=y+(ty-y)*q+side*28*h;
      place(g,xx,yy,side*q*4,.38+.15*h);
      fang(g,a.col,24,0,true);flash(g,0,-4,.77+h,sun);g.restore();
    }
  }
};
})(DS);
