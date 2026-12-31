// 장비. 첫 외침에 강물이 갈라지고, 두 북을 거친 메아리가 돌아오면 다리가 꺾인다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#20172b',wood='#65313a',plank='#cc7141',amber='#ffb55a',gold='#ffdb76',paper='#fff8d5';
var wine='#961334',red='#f93135',deep='#152859',blue='#25689e',jade='#1ba99f',mist='#89fff0';
// 여진 전에 다음 기술을 쓸 수 있으므로 마지막 시전자 정보 대신 같은 사건을 확인한다.
var handled=new WeakSet();
// 적에게 실제로 걸린 시간으로 발밑에 빗장을 긋는다. 우두머리에게는 절반만 걸린다.
function read(c,events,i){
  var a=c.bridgeCry,e,w,duration=0;
  if(!a.fin)return;
  if(!a.big&&events[i].from){a.x=events[i].from[0];a.y=events[i].from[1];}
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiHold'||e.by!==c.u.id)continue;
    handled.add(e);
    if(a.hits.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.dead||!(w.u._wHoldT>c.V.sim.t))continue;
    // 한 화면에 두 기술이 들어왔으면 나중에 건 쪽만 빗장을 그린다.
    var j=i+1;
    for(;j<events.length;j++)if(events[j].t==='wiHold'&&events[j].id===e.id)break;
    if(j<events.length)continue;
    a.holds.push({id:e.id,dur:e.dur,until:w.u._wHoldT});
    duration=Math.max(duration,e.dur);
  }
  if(duration)c.fx('bridgepin',{holds:a.holds,mark:a.mark,dur:duration+c.V.gdt+.03});
}
D.bridgeCry={
  handled:function(e){return handled.has(e);},
  start:function(c,big){
    // 여진은 시전자가 떠나도 처음 밟은 칸에 남는다. 몸짓이나 다음 기술을 따라가지 않는다.
    var z=c.e.from||[c.ux,c.uy],t=c.V.gclk,a=c.bridgeCry={x:z[0],y:z[1],big:big,
      id:c.u.id,side:c.u.face<0?-1:1,at:t,mark:t,wait:c.S.beats[0],fin:false,cancel:false,n:0,hits:[],holds:[]};
    c.readBeat=read;
    c.dim(.66).castPose(amber);
    a.cast=c.v&&c.v.cast;
    c.fx('bridgecry',{x:a.x,y:a.y,a:a,dur:a.wait+1.09});
  },
  strike:function(c,last){
    var a=c.bridgeCry;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push(w.id);},13);
    if(!a.hits.length)return;
    var echo=a.big&&last;
    c.boom(echo?'quakeHit':'shout').shake(echo?.33:last?.23:.14);
    if(!c.calm)c.light(a.x,a.y,34,echo?mist:amber,.4,.23);
    if(last)c.stop(echo?.052:.039);
  },
  cancel:function(c){
    var a=c.bridgeCry;a.cancel=true;
    M.cancelPose(c,a);
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 예전 장판교의 말 그림자는 병사 뒤로 옮겼다. 노을과 그림자는 한 번만 찍어 둔다.
var sunset,skin;
function plate(w,h){
  var cv=document.createElement('canvas');
  cv.width=w*2;cv.height=h*2;
  var g=cv.getContext('2d');g.scale(2,2);return g;
}
function horizon(){
  var g=plate(98,72);g.translate(49,68);
  for(var i=-36;i<=26;i+=2){
    var r=Math.round(Math.sqrt(37*37-i*i)),y=i-27;
    if(i>9&&i%6===0)continue;
    rect(g,-r,y,r*2,2,i<-29?'#ff5b39':i<-20?'#ff7d3e':i<-9?'#ff9e4b':i<2?amber:gold);
  }
  rect(g,-46,-29,24,1,amber);rect(g,-43,-26,17,1,gold);rect(g,19,-39,23,1,red);
  // 말발굽과 꼬리, 말의 옆선은 다리에 고정하고 장팔사모만 외침과 함께 뻗는다.
  poly(g,ink,[-24,-22,-10,-26,10,-26,18,-26,23,-32,28,-43,34,-46,39,-45,45,-40,44,-36,40,-36,36,-39,32,-29,29,-18,18,-14,-14,-14,-24,-16,-28,-20]);
  g.lineWidth=1.3;g.strokeStyle=amber;g.stroke();
  poly(g,ink,[21,-35,27,-43,27,-49,32,-44,34,-51,37,-44,33,-39]);
  poly(g,ink,[-23,-22,-33,-21,-44,-12,-35,-15,-44,-6,-30,-12,-23,-20]);
  for(i=0;i<4;i++){
    var x=i<2?-21+10*i:14+(i-2)*10,b=i%2?2:-3;
    poly(g,ink,[x-3,-18,x+3,-18,x+b+2,-8,x+b*2+4,0,x+b*2-2,0,x+b-3,-8]);
  }
  rect(g,-32,-1,63,2,ink);rect(g,35,-43,2,2,red);
  poly(g,red,[-15,-26,8,-25,6,-19,-5,-16,-15,-21]);
  poly(g,gold,[-14,-23,-4,-19,6,-22,-4,-17]);
  // 기수와 말이 한 덩어리로 보이지 않도록 투구 끝과 안장에 노을을 남긴다.
  poly(g,ink,[-8,-25,-6,-34,-11,-40,-8,-45,-4,-46,-4,-50,2,-50,3,-46,8,-44,10,-39,6,-33,7,-26]);
  poly(g,ink,[-5,-48,-10,-50,-6,-52,-7,-57,-12,-62,-4,-59,-2,-65,0,-59,4,-57,5,-54,9,-53,5,-52,7,-48,2,-46,-1,-49]);
  poly(g,wine,[-4,-57,-16,-60,-23,-55,-14,-57,-18,-52,-5,-55]);
  poly(g,gold,[-8,-56,6,-56,7,-55,-8,-54]);
  rect(g,1,-54,3,2,'#ff713f');rect(g,4,-52,4,1,paper);
  poly(g,amber,[-10,-42,-6,-45,4,-45,-3,-43,-6,-40]);
  poly(g,ink,[3,-39,8,-42,13,-37,19,-36,19,-32,10,-32,6,-35]);
  rect(g,16,-37,2,5,red);
  return g.canvas;
}
function dusk(g,a,d,t,calm){
  var echo=a.big&&a.fin,k=calm?1:out((t+.04)/.16),q=!a.n||calm?0:out(d/.14)*(1-ramp((d-.21)/.38));
  var u=echo?(calm?1:out(d/.17)):0;
  g.save();g.scale(a.side,1);
  g.translate(-45,-4);g.globalAlpha*=k;
  var z=(a.big?.88:.83)+.07*u;
  g.scale(z,z);
  g.drawImage(sunset||(sunset=horizon()),-49,-68,98,72);
  place(g,3+q*7,-31,-.18+.13*q+.3*u,1);
  rect(g,-39,-2,106,4,ink);rect(g,-39,-2,102,1,gold);
  rect(g,57,-3,6,6,amber);rect(g,59,-3,2,6,ink);
  poly(g,ink,[62,-2,70,-6,80,-2,89,-5,108,0,89,1,81,5,71,2,62,4]);
  g.lineWidth=1.1;g.strokeStyle=gold;g.stroke();
  poly(g,paper,[64,-1,70,-5,80,-1,89,-4,103,0,89,-2,80,2,70,-2]);
  poly(g,red,[57,1,50,11,32-9*q,12+6*q,43,7,29,7,45,4]);
  g.restore();g.restore();
}
// 하나의 북은 다리 뒤쪽에서 울린다. 두 북은 메아리가 돌아올 때 같이 움푹 들어간다.
function drumSkin(){
  var g=plate(26,30);g.translate(13,15);
  oval(g,0,0,12,14,ink);oval(g,0,0,11,13,gold);
  oval(g,0,0,10,12,wine);oval(g,0,0,8,9.6,paper);
  for(var i=0;i<12;i++)rect(g,9*cos(i*pi/6)-.6,11*sin(i*pi/6)-.6,1.2,1.2,gold);
  poly(g,red,[-5,0,0,-6,5,0,0,6]);rect(g,-1,-1,2,2,gold);
  return g.canvas;
}
function drum(g,x,y,k,s,q,small){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,ink,[-12,18,-4,5,4,5,12,18,6,18,0,12,-6,18]);
  if(!small)poly(g,red,[4,-8,22+q*6,-17-7*q,15,-7,23+q*5,-6-5*q,7,3]);
  oval(g,2,0,13,14,ink);oval(g,3,0,11,12,red);
  g.translate(-2+q*3,0);g.scale(1-q*.16,1+.06*q);
  g.drawImage(skin||(skin=drumSkin()),-13,-15,26,30);
  g.restore();
}
// 다리 한쪽씩 기둥을 축으로 떨어진다. 난간의 밧줄은 먼저 끊어져 늘어진다.
function span(g,s,r,fall,bend,small){
  g.save();g.scale(s,1);g.translate(r,0);
  g.rotate(-fall*.46);
  poly(g,ink,[0,4,-r,0,-r,-10,0,-4]);
  for(var i=0;i<6;i++){
    var x=-r*(i+1)/6,y=2-i*.7-bend*sin(i*pi/6);
    rect(g,x+.4,y-8,r/6-1,7,i%2?plank:wood);
    rect(g,x+.4,y-8,r/6-1,1.4,amber);
    if(!small)rect(g,x+1,y-5,2,1,ink);
  }
  for(i=0;i<=2;i++){
    x=-i*r/3-1;y=-i*1.5;
    rect(g,x-2,y-14,4,19,ink);rect(g,x-1,y-12,1.4,15,plank);
    rect(g,x-2,y-13,4,2,gold);
  }
  g.beginPath();g.moveTo(0,-11);
  g.quadraticCurveTo(-r*.46,-6,-r*.68,-14);
  g.quadraticCurveTo(-r*.88,-11+9*fall,-r+8*fall,-14+16*fall);
  g.lineWidth=2.1;g.strokeStyle=wood;g.stroke();
  g.lineWidth=.9;g.strokeStyle=gold;g.stroke();
  g.restore();
}
// 다리 밑의 강물. 널이 닿은 자리를 따라 물살 두 줄기가 갈라진다.
function water(g,r,q,small,front){
  if(!front)oval(g,0,3,r,8,deep);
  oval(g,0,4,r*.92,front?4:6,jade);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,5,3,r*.8,1,mist);rect(g,12,6,r*.47,1,blue);rect(g,3,8,12,1,paper);
    if(q>.01){
      var h=q*26;
      poly(g,blue,[2,3,7,-h,11,-h*.3,22,-h*.8,17,-4,33,-h*.44,25,4]);
      poly(g,mist,[3,2,7,-h,10,-h*.4,7,-h*.6,8,2,22,-h*.8,17,-4,33,-h*.44,21,2]);
      rect(g,7,-h,1.5,h*.29,paper);rect(g,20,-h*.77,2,2,paper);
      if(!small)for(var i=0;i<3;i++)rect(g,13+i*5+q*11,-h*(1.3-i*.31),2,3,paper);
    }
    g.restore();
  }
}
// 첫 소리는 창끝 너머로 퍼지고, 둘째 소리는 두 북에서 다리로 몰려온다.
function waves(g,echo,d,small,calm,side){
  if(d>=.49)return;
  var u=calm?.54:out(d/.49);
  g.save();g.globalAlpha*=1-ramp((d-.19)/.3);
  for(var s=-1;s<=1;s+=2){
    if(!echo&&s!==side)continue;
    g.save();g.scale(s,1);
    for(var i=0;i<(small?1:3);i++){
      var r=echo?66-49*u+6*i:16+66*u-9*i;
      g.beginPath();
      for(var j=-8;j<=8;j++){
        var v=j*.1,x=echo?r+v*v*23:r*(1-v*v*.5)+(j%2?4:-1);
        g.lineTo(x,(echo?-2:-17)+v*(echo?42:r*.67));
      }
      g.lineJoin='bevel';g.lineWidth=7-1.5*i;g.strokeStyle=echo?blue:wine;g.stroke();
      g.lineWidth-=2;g.strokeStyle=i?echo?mist:gold:paper;g.stroke();
    }
    g.restore();
  }
  g.restore();
}
function marks(g,v,a,x,y,d,calm){
  var i,w;
  if(d<.26)for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.u.veil||w.gone)continue;
    place(g,w.x*16+8-x,w.y*16+14-y,0,calm?.72:1);
    g.globalAlpha*=1-ramp(d/.26);
    poly(g,a.big&&a.fin?mist:gold,[-12,-7,-5,-2,-6,-6,0,-1,8,-6,5,-1,12,-4,6,2,-7,2]);
    g.restore();
  }
}
D.skfx.kind('bridgepin',{L:1,draw:function(g,a,f,time,v){
  if(v.sim.result)return;
  var d=v.gclk-a.mark,calm=v.calmN;
  for(var i=0;i<a.holds.length;i++){
    var b=a.holds[i],w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==b.until||v.sim.t>=b.until)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    var h=calm?1:out(d/.16);
    g.globalAlpha*=ramp((b.until-v.sim.t)/.17);
    var c=b.dur>3?mist:gold;
    rect(g,-6,-1,12,3,ink);rect(g,-6,0,12*h,1,c);
    for(var s=-1;s<=1;s+=2){
      var x=s*(9-3*h);
      rect(g,x-1.5,-4,3,6,ink);rect(g,x-1,-3,2,4,wood);
      rect(g,x-1.5,-3,3,1,c);
    }
    g.restore();
  }
}});
D.skfx.kind('bridgecry',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var x=a.x*16+8,y=a.y*16+8,d=v.gclk-a.mark,t=v.gclk-a.at;
  var calm=v.calmN,small=M.compactCast(v),echo=a.big&&a.fin,r=a.big?54:46;
  var drop=a.fin?(calm?.76:ramp((d-.09)/.46)):0;
  var swell=calm||!a.n?0:sin(pi*Math.min(1,d/.39));
  var thump=calm||!a.n?0:1-ramp(d/.22),k=calm?1:.7+.3*out(t/.15);
  var w=v.vu[a.id];
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.55)/.41);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.x===a.x&&w.u.y===a.y)dusk(g,a,d,t,calm);
    if(a.n&&a.hits.length)waves(g,echo,d,small,calm,a.side);
    g.save();g.translate(0,26);g.scale(k,1);
    g.save();g.scale(1,1+.84*drop);
    water(g,r+7,drop?0:.4*swell,small);
    g.restore();
    for(var s=-1;s<=1;s+=2){
      span(g,s,r,echo||s===a.side?drop:0,3*swell,small);
      if(a.big||s!==a.side)drum(g,s*r,-13,a.big?.96:.87,s,thump,small);
    }
    if(drop>.05){
      g.translate(echo?0:a.side*drop*11,drop*12);
      water(g,32,calm?.58:sin(pi*ramp((d-.15)/.58))*(echo?1.24:.82),small,true);
    }
    g.restore();
    if(a.n)marks(g,v,a,x,y,d,calm);
  }finally{g.restore();}
}});
M.solo.zhangfei={floor:1,delay:.08,span:.93,
  scene:function(g,p){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,u=p.h;
    if(!p.aw){
      // 외침 한 번에 맞춰 북의 두 끈이 모였다가 다리 양끝으로 튕겨 나간다.
      var spread=p.landed?out(1-p.pulse):1-u;
      if(p.landed&&!p.pulse)return;
      for(var side=-1;side<=1;side+=2){
        var tip=x+side*(6+24*spread);
        stroke(g,x+side*3,y+20,tip,y+12-5*spread,5,2,red,gold);
        oval(g,tip,y+12-5*spread,2,1.4,paper);
      }
      return;
    }
    if(p.landed)return;
    // 반환점은 양쪽 북. 끝에 닿기 직전까지 다리를 부수지 않는다.
    for(var s=-1;s<=1;s+=2){
      var d=54*sin(pi*u);
      stroke(g,x,y+21,x+d*s,y+11,-12,3,red,amber);
      oval(g,x+d*s,y+11,3,3,paper);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+40;
    var h=sin(t*pi),u=out(t/.46);
    // 부서진 널이 강물에 떠내려가고 남은 물결이 잦아든다.
    for(var s=-1;s<=1;s+=2){
      g.save();g.translate(x,y);g.scale(s,1);
      stroke(g,0,0,48*u,-8*h,17*h,7*h,blue,mist);
      stroke(g,7,1,46*u,-16*h,20*h,3*h,mist,paper);
      for(var i=0;i<5;i++){
        var q=i/5;
        place(g,(11+32*q)*u,6*t-16*sin((.5+q)*pi*t),s*(t*5+i),h);
        rect(g,-3,-1,6,3,wood);rect(g,-3,-1,6,1,amber);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
