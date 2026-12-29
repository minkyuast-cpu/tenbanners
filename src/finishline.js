// 첫발부터 달린다. 전열을 가르는 때는 가운데 세 칸이 달릴 길이고 양옆 두 칸은 충격이 닿는 곳이다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1c1229',clay='#7f2031',track='#dc5032',pink='#ff9292',
    blood='#971432',red='#f02036',coral='#ff6352',white='#fffded',steel='#91c1e3',
    orange='#ff7a15',gold='#ffc729',sun='#fff994',sky='#83ffff';
// 직선 이동과 양옆 충격을 분리한다. 쓰러진 뒤 밀린 자리까지 걸린 둔화만 각자의 발에 남긴다.
M.sprintPath=function(c,big,read){
  var o=c.e.from||[c.ux,c.uy],tiles=c.tiles,first=tiles[0]||o,dx=first[0]-o[0],dy=first[1]-o[1];
  if(!dx&&!dy)dx=c.u.face<0?-1:1;
  var n=0;
  while(n<tiles.length&&tiles[n][0]===o[0]+dx*(n+1)&&tiles[n][1]===o[1]+dy*(n+1))n++;
  var x=o[0]*16+8,y=o[1]*16+8,len=n*16;
  return M.bindCast(c,'sprint',read,{big:big,owner:c.u,x:x,y:y,dx:dx,dy:dy,angle:Math.atan2(dy,dx),
    fx:x+dx*len,fy:y+dy*len,len:len,wide:n<tiles.length,span:c.e.dur,taps:[],tied:[],push:[]});
};
M.readSprint=function(c,events,i,lace){
  var v=c.V,a=c.sprint,e=events[i],ids=e.ids||[],tap={at:v.gclk,hits:[]};
  a.taps.push(tap);if(e.last)a.end=tap;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id&&e.last){
      if(h.t==='leap'&&h.dash)a.land=[h.x,h.y];
      if(h.t==='ride'&&h.kind==='split')a.split=h.to;
      continue;
    }
    if(h.t!=='hit'&&h.t!=='knock'&&h.t!=='status')continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid))
      tap.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+9});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    // 보호막에 막혀도 둔화는 따로 걸린다. 한꺼번에 풀렸거나 더 센 둔화에 밀린 끈은 달지 않는다.
    if(a.big&&e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',lace);a.tied.push(h.id);
    }
  }
  return tap;
};
function read(c,events,i){
  var v=c.V,a=c.sprint,e=events[i],tap=M.readSprint(c,events,i,lace);
  var b=a.big;
  if(!e.last){
    if(tap.hits.length&&(!b||a.taps.length%2))c.sfx('step').shake(.11);
    if(b&&a.taps.length===7)c.sfx('swoosh');
    return;
  }
  c.boom(b?'slam':'punch').sfx('win').shake(b?.45:.32);
  if(tap.hits.length)c.stop(b?.085:.061);
  if(v.calmN)return;
  var x=(a.fx-8)/16,y=(a.fy-8)/16;
  c.light(x,y,b?44:35,gold,.75,.4).flash(sun,b?.08:.045)
   .spray(x,y-.75,[red,gold,white,sky],b?24:15,-pi/2,2.7,{spd:90,up:37,life:.84,grav:105,size:3});
  c.fx('shock',{x:x,y:y+.2,r0:5,r:b?55:38,w:4,c:gold,dust:track,dur:.5});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hani',big),{guest:'hani',tier:big?5:4,own:1,
    motion:big?'한 바퀴 돌아 끊은 결승 띠로 발목 묶기':'두 발을 번갈아 굴러 결승 띠 끊기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(red).sfx('leap');
      var a=M.sprintPath(c,big,read);
      a.lap=big?c.e.dur*.53:0;a.rx=a.dy?32:40;a.ry=a.dy?24:17;a.bend=a.dy?0:15;
      M.windup(c,'back',big?a.lap:.18,4);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.light(c.ux,c.uy,35,gold,.48,.4);
      c.fx('sprintLanes',{a:a,dur:a.span+1.27});
      c.fx('sprintFinish',{a:a,dur:a.span+.96});
    },cancel:M.cancelCast
  });
});
// 앞창이 땅을 밀 때 뒤축만 먼저 들린다. 끈 두 가닥은 들린 발보다 늦게 따라온다.
function shoe(g,b,lift,swing,small){
  place(g,8,0,lift*.37,1);
  g.translate(-8,0);
  if(b){
    poly(g,ink,[-10,-2,-22,-5,-32,-18,-22,-15,-25,-20,-7,-13]);
    poly(g,orange,[-10,-3,-21,-6,-29,-16,-19,-13,-22,-18,-8,-12]);
    poly(g,gold,[-11,-5,-23,-10,-29,-16,-16,-11,-22,-18,-9,-11]);
    poly(g,sun,[-12,-8,-26,-15,-12,-11]);
  }
  poly(g,ink,[-16,3,-16,-5,-13,-16,-7,-14,-4,-14,-2,-19,3,-17,4,-13,13,-6,13,2,4,4,-7,6,-14,5]);
  poly(g,blood,[-14,1,-14,-6,-12,-13,-3,-11,-1,-17,2,-15,3,-12,12,-5,11,1,-8,3]);
  poly(g,red,[-14,-1,-10,-12,-4,-10,0,-15,10,-5,8,-1,0,-2,-6,1]);
  poly(g,coral,[-14,-5,-11,-12,-3,-10,4,-8,0,-6,-9,-9]);
  poly(g,ink,[-13,-15,-6,-13,-1,-15,-3,-11,-8,-11]);
  poly(g,white,[-9,-1,-5,-8,1,-6,-3,-5,0,-3,-5,-1,-2,-4]);
  poly(g,b?gold:steel,[-15,-1,-4,1,9,-1,13,1,-5,5,-14,4]);
  poly(g,b?sun:white,[-15,-1,-5,1,8,-1,10,1,-4,3,-14,2]);
  for(var i=0;i<3;i++){
    place(g,1+3*i,-12+2.3*i,-.54,1);g.fillStyle=white;g.fillRect(-2,-1,4.6,1.8);g.restore();
  }
  if(!small){
    stroke(g,-1,-14,-19,-18+swing,6,2,steel,white);
    stroke(g,-1,-14,-14,-22-swing*.57,-5,2,b?gold:steel,white);
    oval(g,-9,-5,2.5,2.5,blood);oval(g,-9,-5,1.65,1.65,b?sun:steel);
  }
  g.restore();
  poly(g,ink,[6,-6,10,-7,20,-6,25,-2,24,2,19,5,4,5,3,2]);
  poly(g,blood,[5,1,9,-6,19,-5,23,-2,18,1]);
  poly(g,red,[6,-1,10,-6,19,-5,22,-3,17,-2]);
  poly(g,white,[15,-5,20,-5,24,-2,19,-2]);
  poly(g,b?gold:steel,[4,1,16,0,24,-2,22,2,19,4,4,4]);
  poly(g,b?sun:white,[4,1,15,0,24,-2,20,1,4,3]);
  poly(g,red,[2,0,5,-4,11,-5,9,-1]);poly(g,b?gold:steel,[1,1,10,.3,9,3,2,3.5]);
  if(!small)for(i=0;i<3;i++){
    g.fillStyle=ink;g.fillRect(7+4*i,3,1.7,2);
  }
}
// 활주로 끝에 딱 닿는 바퀴다. 마지막 접선은 직선 주로와 같아서 방향이 바뀌어도 발이 튀지 않는다.
function loop(g,a,q,small,still){
  var start=Math.atan2(a.dx,-a.dy),rx=a.rx,ry=a.ry;
  var cx=a.x+a.dy*rx+a.dx*a.bend,cy=a.y-a.dx*ry+5,z=start-2*pi*q;
  place(g,cx,cy,0,1);
  // 좁은 화면에서도 바깥 발끝이 보이도록 먼 쪽 주로를 결승선 앞으로 기울인다.
  g.transform(1,0,-a.bend/ry,1,0,0);
  g.globalAlpha*=still?.71:1-ramp((q-.81)/.37);
  for(var j=0;j<5;j++){
    var b=j===2?-1:j===3?1:0;
    g.beginPath();g.ellipse(0,0,rx+b*9,ry+b*6,0,0,2*pi);
    g.lineWidth=j===0?18:j===1?16:1;g.strokeStyle=j===0?clay:j===1?track:white;g.stroke();
  }
  if(!still){
    var n=small?8:17,step=Math.min(2.65,2*pi*q)/n;
    for(j=0;j<n;j++){
      var t=z+step*(n-j),k=(j+1)/n;
      stroke(g,rx*cos(t),ry*sin(t),rx*cos(t-step*1.5),ry*sin(t-step*1.5),1,10*k,orange,sun);
    }
  }
  g.restore();
}
function progress(a,v){
  if(v.calmN)return .54;
  if(a.end)return 1;
  var f=sat((v.gclk-a.at-a.lap)/(a.span-a.lap));
  return .96*f*(.66+.34*f);
}
function lane(g,a,t,d,still,small){
  var k=still?1:out((t-a.lap+.16)/.39),r=a.len,s;
  if(!k)return;
  place(g,a.x,a.y+5,a.angle,1);g.scale(k,1);
  g.globalAlpha*=.84*(1-ramp((d-.31)/.81));
  g.fillStyle=clay;g.fillRect(-5,-13,r+11,26);
  g.fillStyle=track;g.fillRect(-5,-11,r+11,22);
  g.fillStyle=white;
  for(var i=0;i<4;i++)g.fillRect(-5,-11+i*7,r+11,1);
  if(!small){
    for(i=5;i<r-5;i+=12){
      g.fillStyle=clay;g.fillRect(i,-9,1.5,4);g.fillRect(i,5,1.5,4);
    }
  }
  for(i=0;i<12;i++){
    g.fillStyle=i%2?ink:white;g.fillRect(r-3,-12+2*i,3,2.2);
    g.fillStyle=i%2?white:ink;g.fillRect(r,-12+2*i,3,2.2);
  }
  if(a.wide)for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,clay,[25,11,39,11,32,24]);poly(g,gold,[26,10,38,10,32,21]);
    poly(g,white,[28,9,36,9,32,16]);g.restore();
  }
  g.restore();
}
X.kind('sprintLanes',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>=1.17||still&&a.end)return;
  if(a.big&&(still||t<a.lap*1.18))loop(g,a,still?.55:t/a.lap,small,still);
  lane(g,a,t,d,still,small);
  if(still)return;
  if(a.end&&d<.43)for(var i=0;i<a.push.length;i++){
    var h=a.push[i],k=out((d+.01)/.24);
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,6,8*(1-d/.43),clay,gold);
  }
  // 앞발과 뒷발이 번갈아 닿은 곳에만 밑창 자국이 찍힌다.
  var q=progress(a,v);
  if(!q)return;
  place(g,a.x,a.y+5,a.angle,1);
  g.globalAlpha*=.78*(1-ramp((d-.38)/.79));
  for(i=0;i<5;i++){
    if(q<(i+.4)/5)break;
    place(g,a.len*(i+.4)/5,i%2?5:-5,i%2?.19:-.19,.65);
    poly(g,ink,[-6,-2,-3,-2,-3,2,-6,2]);
    poly(g,ink,[-1,-2,4,-3,7,-1,6,2,0,3]);poly(g,gold,[0,-2,4,-2,5,0,0,1]);g.restore();
  }
  g.restore();
}});
function lap(g,a,t,small){
  var q=sat(t/a.lap),z=Math.atan2(a.dx,-a.dy)-2*pi*q;
  var x=a.x+(cos(z)+a.dy)*a.rx+(a.dx-sin(z))*a.bend,y=a.y+(sin(z)-a.dx)*a.ry;
  var dx=sin(z)*a.rx+cos(z)*a.bend,dy=-cos(z)*a.ry,s=dx<0?-1:1,hop=Math.abs(sin(pi*q*4));
  place(g,x,y-2*hop,0,.98-.14*sin(pi*q)+.13*hop);
  g.scale(s,1);g.rotate(.46*Math.atan2(dy,Math.abs(dx))+.26*hop);
  stroke(g,-55,3,-7,-2,12,10,red,orange);stroke(g,-47,0,-12,-6,11,5,gold,sun);
  shoe(g,true,hop,5*sin(pi*q*8),small);g.restore();
}
// 발을 내린 동안에는 밑창이 밀리지 않게 주로를 달린 거리만큼 발을 뒤로 보낸다.
function stride(g,a,w,q,d,still,small){
  var x=a.x+a.dx*a.len*q,y=a.y+a.dy*a.len*q;
  var brake=still?0:ramp((d-.1)/.31),fold=still?0:ramp((d-.33)/.36);
  var land=a.split||a.land,tx=land?land[0]*16+8:a.x,ty=land?land[1]*16+8:a.y;
  x+=(tx-x)*brake+(w.x*16+8-tx)*fold;y+=(ty-y)*brake+(w.y*16+8-ty)*fold;
  var glide=still?0:11*sin(pi*out(d/.44)),drive=1-brake;
  var dir=a.dx||a.owner.face||1;
  for(var i=0;i<2;i++){
    var phase=(q*2.5+.5*i+.13)%1,hold=phase<.39,u=hold?0:(phase-.39)/.61;
    var rise=sin(pi*u),foot=hold?.195-phase:.39*ramp(u)-.195;
    var lift=hold?phase/.39:1-u,reach=(foot*a.len/2.5-7*sin(u*2*pi))*drive+glide-4;
    var tilt=hold?0:.66*sin(2*pi*u);
    var side=i?1:-1,h=rise*18*drive+glide*(i?.56:1.12),wide=side*(a.dx?4:11);
    reach+=side*11*brake;
    var px=x+a.dx*reach-a.dy*wide,py=y+a.dy*reach+a.dx*wide-h;
    var size=(a.big?1.17:1.03)*(i?1:.86)*(1-.72*fold);
    place(g,px,py,0,size);g.globalAlpha*=1-fold;
    if(!still&&drive>.05){
      for(var j=0;j<(small?1:3);j++){
        var len=(27+10*j)*drive;
        stroke(g,-len*a.dx+5*j*a.dy,-len*a.dy-7+j*4,0,-5,6*side,5*drive,a.big?orange:red,a.big?sun:white);
      }
    }
    g.scale(dir,1);g.rotate(tilt*drive+side*.32*brake);
    shoe(g,a.big,lift*drive,still?0:5*sin(phase*pi*2),small);g.restore();
  }
}
// 양쪽 막대는 그대로 둔다. 신발에 밀린 띠의 가운데부터 찢어져 두 끝이 따로 펄럭인다.
function ribbon(g,x,y,dx,dy,wave,small){
  var n=small?5:10;
  g.beginPath();g.moveTo(x,y);
  for(var i=1;i<=n;i++){
    var t=i/n;
    g.lineTo(x+dx*t,y+dy*t+wave*sin(t*pi*2)*t);
  }
  g.lineWidth=7;g.strokeStyle=blood;g.stroke();
  g.lineWidth=5.6;g.strokeStyle=red;g.stroke();
  g.lineWidth=1.6;g.strokeStyle=white;g.stroke();
}
function gate(g,a,t,d,small,still){
  var k=still?1:out((t-a.lap+.1)/.24),snap=still?0:out(d/.33),fold=ramp((d-.43)/.45);
  if(!k)return;
  var sx=a.dy?23:7,sy=a.dy?2:16;
  place(g,a.fx,a.fy+4,0,1);g.globalAlpha*=k*(1-fold);
  for(var s=-1;s<=1;s+=2){
    var x=sx*s,y=sy*s,top=y-34*k;
    oval(g,x,y,5,2,ink);
    g.fillStyle=ink;g.fillRect(x-1.8,top,3.6,34*k);
    g.fillStyle=white;g.fillRect(x-.9,top,1.7,33*k);
    oval(g,x,top,3.7,3.7,ink);oval(g,x,top,2.8,2.8,gold);oval(g,x-.6,top-.7,1.4,1.4,sun);
    if(!small){
      place(g,x,top+1,0,1);g.scale(s,1);
      poly(g,ink,[1,0,15,2,10,5,14,10,1,8]);
      poly(g,white,[2,1,12,3,8,5,11,8,2,7]);
      poly(g,ink,[2,1,6,2,6,5,9,5,10,8,6,7,6,4,2,4]);g.restore();
    }
    var xx=a.dx*25*snap+s*19*snap,yy=a.dy*25*snap+s*9*snap-21*k-6*snap;
    ribbon(g,x,y-21*k,xx-x,yy-y+21*k,9*snap*sin(19*d+s),small);
  }
  g.restore();
}
function pop(g,a,b,v,d,small){
  var u=(v.gclk-b.at)/(a.end?.25:.14),s=a.taps.length%2?-1:1;
  if(u<1)for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,a.angle+.54*s,(1-u)*(a.end?1.13:.75));
    poly(g,red,[-12,-3,-4,-3,-1,-12,2,-5,14,-7,4,-1,12,5,2,3,1,9,-4,1]);
    poly(g,gold,[-8,-2,-2,-1,-1,-8,2,-2,11,-5,2,0,8,3,1,2,0,5]);
    poly(g,white,[-5,0,5,-3,2,0,6,2]);g.restore();
  }
  if(!a.end||d>=.58)return;
  var k=out((d+.012)/.34),hue=a.big?gold:pink;
  place(g,a.fx,a.fy-5,a.angle,1);g.globalAlpha*=1-ramp((d-.15)/.43);
  for(i=0;i<(small?6:10);i++){
    var z=1+.16*cos(i*7.48);
    place(g,0,0,pi*i/(small?3:5),z*(a.big?1.1:.87));
    stroke(g,4+15*k,0,9+k*39,4,4,10*(1-.6*k),red,hue);
    stroke(g,6+18*k,0,10+k*45,1,-2,4,orange,white);
    g.restore();
  }
  g.restore();
}
X.kind('sprintFinish',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>=.88||still&&a.end)return;
  if(!still&&a.big&&t<a.lap&&!a.end)lap(g,a,t,small);
  else if(d<.69)stride(g,a,w,progress(a,v),d,still,small);
  gate(g,a,t,d,small,still);
  if(!still&&a.taps.length)pop(g,a,a.taps[a.taps.length-1],v,d,small);
}});
// 매듭은 발목에 남고 평타를 내딛으면 조각난 띠가 뒤로 팽팽해진다.
function lace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=!still&&step&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var l=!still&&w.lunge,k=l?sin(pi*sat(l.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var tilt=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,wide=4.1+1.3*k-.6*hit;
  var y=-1.4-.4*s-.8*hit,drop=still?0:1-out((v.gclk-a.end.at)/.28);
  place(g,0,y-4*drop,s*.17-.5*hit,1+.52*drop);
  poly(g,ink,[-wide,-2,wide,-1,wide+.6,1,-wide,2]);
  poly(g,red,[-wide,-1.6,wide,-.6,wide,.9,-wide,1.5]);
  poly(g,white,[-wide,-1,wide,-.6,wide,0,-wide,.25]);
  place(g,-wide+.4,0,k*tilt+.41*s+.63*hit,1+.44*k);
  poly(g,ink,[1,-1,-4,-3,-8,-2,-6,0,-8,2,-4,1,0,2]);
  poly(g,red,[0,-1,-5,-2,-7,-2,-5,0,-7,1,-4,.5,0,1]);
  poly(g,white,[0,0,-4,-1,-6,-1,-4,0]);
  poly(g,blood,[1,-1,-1,-3,-3,0,-1,2,1,1]);
  oval(g,-1,-.4,1.4,1.4,gold);g.restore();g.restore();
}
M.solo.hani={floor:1,delay:.04,span:.71,
  scene:function(g,p){
    var a=p.sprint;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-14,s*10,5,s*8,s*8,5*sin(pi*p.h),red,sun);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sprint;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    for(var i=0;i<a.tied.length;i++){
      var w=v.vu[a.tied[i]],r=w&&M.worn(v,w,'snare');
      if(!r||r.a!==a)continue;
      // 밀리며 흩어진 적을 따라간다. 누군가의 끈이 풀리면 그 한 조각만 사라진다.
      var q=ramp((t-.03*i)/.86),s=i%2?1:-1,k=sin(pi*q);
      var x=a.fx+(w.x*16+8-a.fx)*q+13*s*k;
      var y=a.fy-17+(w.y*16+29-a.fy)*q-19*k;
      place(g,x,y,pi*s*q,.94-.61*q);
      stroke(g,-17*k,0,2,0,14*s*k,7,red,white);
      poly(g,blood,[-9,-3,5,-4,10,0,5,3,-9,4,-5,1]);
      poly(g,red,[-7,-2,5,-3,8,0,5,2,-6,3,-3,1]);poly(g,white,[-5,-1,7,-1,6,0,-3,1]);
      g.restore();
    }
  }
};
})(DS);
