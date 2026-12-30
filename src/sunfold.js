// 노을이 열린 돌문. 양쪽 문설주가 한 칸씩 돌아가며 각성 때는 밤과 새벽까지 한곳에 접는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var dark='#1c102b',stone='#472a3b',rust='#a03f30',fire='#fa5923',amber='#ffab31',gold='#ffda65',cream='#fffabd';
var blue='#21335b',sea='#246484',ice='#96ffed',plum='#65305d';
function read(c,ev,i){
  var a=c.fold,b=M.readVolley(c,ev,i,drag,null,'magic');
  if(!b)return;
  if(a.end)M.wearLinked(c,Object.keys(a.tags),'snare',key);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    c.sfx(a.taps.length%2?'runeTick':'swoosh').shake(.1);
    return;
  }
  c.boom('quakeHit').shake(a.big?.44:.31).stop(a.big?.09:.065);
  if(c.V.calmN)return;
  var x=a.x/16-.5,y=a.y/16-.5;
  c.light(x,y,52,gold,.84,.51);
  c.fx('shock',{x:x,y:y,r0:6,r:a.big?54:41,w:3,c:amber,dust:rust,dur:.44});
  if(M.compactCast(c.V))return;
  c.flash(cream,.075).burst(x,y,[fire,amber,cream],a.big?23:14,{spd:105,up:76,grav:194,life:.61,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('toru',big),{guest:'toru',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'세 하늘을 접어 일곱 번째에 닫기':'돌문을 돌려 불티를 다섯 번 내리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.34).castPose(amber).sfx('runeTick');
      var a=M.bindVolley(c,'fold',big,read),pt=M.diamondCenter(c,a.tiles);
      a.x=pt.x;a.y=pt.y;a.open=c.e.fall;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',c.e.dur,big?6:4);a.pose=c.windup;
      for(var j=0;j<2;j++)c.fx('sunfold',{L:j,a:a,dur:c.e.dur+.87});
    }
  });
});
function tile(g,k){
  poly(g,dark,[-5,-5,4,-4,6,1,3,5,-4,5,-6,0]);
  poly(g,stone,[-4,-4,3,-3,4,1,2,4,-3,4]);
  poly(g,rust,[-4,-4,3,-3,4,1,-2,0]);
  poly(g,k,[-5,-4,3,-4,5,-1,-2,-2]);
  g.fillStyle=cream;g.fillRect(-3,-4,3,1);
}
// 문에 남은 조각이 적의 뒤꿈치에 맞물린다. 발을 옮길 때마다 뒤쪽 돌이 들린다.
function drag(g,a,w,v,front,name,pose,step){
  var m=v.calmN?0:step===1?1:step===2?-1:0,k=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-2-m,1-k,.23*m,.65);
  stroke(g,-9,-2,5,0,3,3,dark,amber);
  for(var i=0;i<(a.big?3:2);i++){
    place(g,-10+i*5,-1-(2-i)*(1+m),k+.23*i,.68);
    tile(g,i===2?ice:fire);g.restore();
  }
  g.restore();
}
function key(g,a,w,v,front,name,pose){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),q=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,h.x,h.y,h.angle-.7+.9*q,h.z*.72);
  if(q)stroke(g,2,0,6+14*q,-2,7*q,4*q,fire,cream);
  tile(g,amber);
  if(a.big){place(g,4,1,.6,.63);tile(g,ice);g.restore();}
  g.restore();
}
function sky(g,s,t){
  g.save();g.beginPath();g.ellipse(0,0,13,21,0,0,2*pi);g.clip();
  g.fillStyle=s<0?blue:s?plum:rust;g.fillRect(-13,-21,26,42);
  g.fillStyle=s<0?sea:s?'#e55754':fire;g.fillRect(-13,-7,26,28);
  g.fillStyle=s<0?ice:s?'#ff9790':gold;g.fillRect(-13,1,26,7);
  var x=3*sin(t*2+s);
  oval(g,x,-3,6,6,s<0?ice:cream);
  if(s<0)oval(g,x-2,-5,5,5,blue);
  poly(g,s<0?blue:plum,[-13,-2,-6,5,4,1,10,2,13,-4,13,21,-13,21]);
  poly(g,dark,[-13,6,-8,4,2,11,10,5,13,3,13,21,-13,21]);
  g.fillStyle=s<0?ice:cream;
  g.beginPath();
  for(var j=0;j<5;j++)g.rect(-10+j*4,-13+Math.round(3*sin(j*13+t)),1.4,1.4);
  g.fill();
  g.restore();
}
// 돌문 세 개가 한꺼번에 돌아도 문설주 무늬는 두 색만 한 번씩 그려 둔다.
var stones=[];
function brick(moon){
  var i=moon?1:0;
  if(!stones[i]){
    var cv=document.createElement('canvas');cv.width=42;cv.height=36;
    var g=cv.getContext('2d');g.scale(3,3);g.translate(7,6);
    tile(g,moon?ice:amber);stones[i]=cv;
  }
  return stones[i];
}
function gate(g,t,s,k,small){
  sky(g,s,t);
  var n=small?8:12,rock=brick(s<0);
  for(var i=0;i<n;i++){
    var a=2*pi*i/n+.33*t*(s||1);
    place(g,cos(a)*(15+3*k),sin(a)*(22+4*k),a+pi*.5,.96);
    g.drawImage(rock,-7,-6,14,12);g.restore();
  }
  for(i=0;i<2;i++){
    g.beginPath();g.ellipse(0,0,13,21,0,0,2*pi);
    g.lineWidth=i?1.35:4;g.strokeStyle=i?cream:s<0?sea:fire;g.stroke();
  }
  g.fillStyle=s<0?ice:gold;g.beginPath();
  for(i=0;i<n;i++){
    var b=2*pi*i/n+t*3,r=2+4*sin(i*5+t*7)+5*k;
    g.rect(cos(b)*(17+r),sin(b)*(24+r),2,1.5);
  }
  g.fill();
}
function ground(g,a,t,k,z,small){
  if(z<=0)return;
  place(g,a.x,a.y+4,0,z);g.scale(1,.47);
  g.globalAlpha*=.79;
  for(var i=0;i<(a.big?2:1);i++){
    g.rotate((i?-2:1)*t);g.strokeStyle=i?gold:fire;g.lineWidth=1.6;
    var r=(i?26:a.big?40:30)+6*k;
    g.beginPath();g.arc(0,0,r,0,pi*2);g.stroke();
    if(!small)for(var j=0;j<8;j++){
      g.rotate(pi/4);poly(g,i?amber:gold,[r,-1,r+4,0,r,2,r-7,0]);
    }
  }
  g.restore();
}
X.kind('sunfold',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.52:v.gclk-a.at,n=a.taps.length,b=a.taps[n-1];
  var age=b?v.gclk-b.at:0,k=still?0:b?1-ramp(age/.25):0,u=.1+.9*out(t/a.open);
  var close=a.end?(still?1:ramp(age/.26)):0,z=u*(1-close);
  if(!p.L){
    ground(g,a,t,k,u*(a.end?1-ramp(age/.61):1),small);
    if(!z)return;
    var fan=a.big?ramp(t/.67)*(1-close):0;
    for(var s=a.big?-1:0;s<=(a.big?1:0);s++){
      if(!s&&a.big)continue;
      place(g,a.x+s*fan*24,a.y-23+(s?4:0)-3*k,s*fan*.49,1);
      g.scale(z*(s?.62:1),u*(s?.87:1));gate(g,t,s,k,small||!!s);g.restore();
    }
    if(a.big){
      place(g,a.x,a.y-29-3*k,0,1);g.scale(z*(1+.17*k),u*1.15);gate(g,t,0,k,small);g.restore();
    }
    return;
  }
  if(z){
    var pose=w.skp===a.pose&&a.pose,x=w.x*16+8,y=w.y*16+2+(pose?pose.oy:0);
    place(g,x,y,Math.atan2(a.y-y,a.x-x),1);
    for(var j=-1;j<=1;j+=2){
      place(g,8+u*5+k*4,j*(3+u*3-2*k),t*j*4,.45+.28*z);tile(g,amber);g.restore();
    }
    if(t<a.open)stroke(g,12,0,12+u*(Math.hypot(a.x-x,a.y-y)-12),-u*19,-11,2.3,fire,cream);
    g.restore();
  }
  // 적과 체력 막대는 돌문 위에 두고, 해가 지는 쪽의 얇은 불길만 앞에서 다시 밝힌다.
  if(z){
    place(g,a.x,a.y-(a.big?29:23)-3*k,0,1);
    g.scale(z*(a.big?1+.17*k:1),u*(a.big?1.15:1));
    g.beginPath();g.ellipse(0,0,13,21,0,pi*.91,pi*1.81);
    g.lineWidth=1.35;g.strokeStyle=cream;g.stroke();g.restore();
  }
  if(!b||still)return;
  if(k)for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],side=(n+i)%2?1:-1;
    stroke(g,a.x+side*(a.big?26:10),a.y-21,h.x,h.y,side*11,4*k,fire,cream);
    place(g,h.x,h.y,side*.52,k);
    poly(g,gold,[0,-13,2,-3,8,0,1,2,0,9,-2,1,-7,0,-2,-2]);g.restore();
  }
  if(!a.end||age>.6)return;
  var d=out(age/.48),q=1-ramp(age/.6);
  for(i=0;i<b.push.length;i++){
    var h1=b.push[i];
    stroke(g,h1.x,h1.y,h1.x+h1.dx*d,h1.y+h1.dy*d,-3,4*q,rust,amber);
  }
  place(g,a.x,a.y-10,0,1);g.globalAlpha*=q;
  for(i=0;i<(small?6:12);i++){
    var angle=i*pi/(small?3:6)+.22;
    place(g,cos(angle)*d*(a.big?58:42),sin(angle)*d*32+15*d*d,angle+4*d,q);
    tile(g,i%3||!a.big?amber:ice);g.restore();
  }
  if(k)stroke(g,0,-46,0,20,1,11*k,fire,cream);
  g.restore();
}});
M.solo.toru={floor:1,delay:.16,span:.74,draw:function(g,p,t,v){
  var a=p.fold;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
  for(var i=-1;i<=1;i++){
    var d=out(t),k=1-ramp(t);
    place(g,a.x+i*(18+d*16),a.y+6-6*sin(t*pi*2)*k,.22*i,k);
    stroke(g,-13,0,11,0,3,3,rust,a.big&&i<0?ice:gold);
    g.rotate(i*(.2+d*2));tile(g,a.big&&i<0?ice:amber);g.restore();
  }
}};
})(DS);
