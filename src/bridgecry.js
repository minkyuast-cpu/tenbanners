// 장비. 첫 외침에 강물이 갈라지고, 두 북을 거친 메아리가 돌아오면 다리가 꺾인다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#20172b',wood='#65313a',plank='#cc7141',amber='#ffb55a',gold='#ffdb76',paper='#fff8d5';
var wine='#961334',red='#f93135',deep='#152859',blue='#25689e',jade='#1ba99f',mist='#89fff0';
// 적에게 실제로 걸린 시간으로 발밑에 빗장을 긋는다. 우두머리에게는 절반만 걸린다.
function read(c,events,i){
  var a=c.bridgeCry,e,w;
  if(!a.fin)return;
  if(!a.big&&events[i].from){a.x=events[i].from[0];a.y=events[i].from[1];}
  while(++i<events.length){
    e=events[i];
    if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat'||e.t==='ultPulse')break;
    if(e.t!=='wiHold'||e.by!==c.u.id||a.hits.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(w&&!w.u.dead)a.holds.push({id:e.id,dur:e.dur});
  }
}
D.bridgeCry={
  start:function(c,big){
    // 여진은 시전자가 떠나도 처음 밟은 칸에 남는다. 몸짓이나 다음 기술을 따라가지 않는다.
    var z=c.e.from||[c.ux,c.uy],t=c.V.gclk,a=c.bridgeCry={x:z[0],y:z[1],big:big,
      at:t,mark:t,wait:c.S.beats[0],fin:false,cancel:false,n:0,hits:[],holds:[]};
    c.readBeat=read;
    c.dim(.32).castPose(amber);
    a.cast=c.v&&c.v.cast;
    c.fx('bridgecry',{x:a.x,y:a.y,a:a,dur:a.wait+1.09});
  },
  strike:function(c,last){
    var a=c.bridgeCry;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push(w.id);},13);
    if(!a.hits.length)return;
    var echo=a.big&&last;
    c.boom(echo?'quakeHit':'shout').shake(echo?.29:.13);
    if(!c.calm)c.light(a.x,a.y,34,echo?mist:amber,.4,.23);
    if(last)c.stop(echo?.052:.028);
  },
  cancel:function(c){
    var a=c.bridgeCry;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function line(g,x,y,b,c,col,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(b,c);g.lineWidth=w;g.strokeStyle=col;g.stroke();
}
// 북가죽이 눌렸다가 튀어 오르고, 다리 양끝에서 술이 한 박자 늦게 펄럭인다.
function drum(g,x,y,k,s,q,small){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,ink,[-12,18,-4,5,4,5,12,18,6,18,0,12,-6,18]);
  line(g,-10,17,0,7,plank,2);line(g,10,17,0,7,plank,2);
  if(!small){
    stroke(g,5,-8,20+q*6,-17-7*q,6,6,wine,red);
    stroke(g,7,-6,22+q*5,-6-5*q,7,4,red,gold);
  }
  oval(g,2,0,13,14,ink);oval(g,3,0,11,12,wine);oval(g,2,-1,10,11,red);
  place(g,-2+q*3,0,0,1);g.scale(1-q*.16,1+.06*q);
  oval(g,0,0,12,14,ink);oval(g,0,0,11,13,gold);
  oval(g,0,0,10,12,wine);oval(g,0,0,8,9.6,amber);
  oval(g,0,-.7,7.6,8.4,paper);
  if(!small)for(var i=0;i<12;i++)oval(g,9*cos(i*pi/6),11*sin(i*pi/6),.72,.72,gold);
  poly(g,red,[-5,0,0,-6,5,0,0,6]);oval(g,0,0,2,2,wine);
  g.restore();g.restore();
}
// 다리 한쪽씩 기둥을 축으로 떨어진다. 난간의 밧줄은 먼저 끊어져 늘어진다.
function span(g,s,r,fall,bend,small){
  g.save();g.scale(s,1);g.translate(r,0);
  g.rotate(-fall*.41);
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
  g.quadraticCurveTo(-r*.88,-11+9*fall,-r,-14+16*fall);
  g.lineWidth=2.1;g.strokeStyle=wood;g.stroke();
  g.lineWidth=.9;g.strokeStyle=gold;g.stroke();
  g.restore();
}
function water(g,r,q,small){
  oval(g,0,2,r,8,deep);oval(g,0,3,r*.93,6,jade);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,2,4,r,6,4,3,blue,mist);
    stroke(g,6,0,r*.84,-3,-4,4,blue,paper);
    if(q>.01){
      var h=q*21;
      poly(g,blue,[2,3,7,-h,11,-h*.3,22,-h*.8,17,-4,33,-h*.44,25,4]);
      stroke(g,4,4,8,-h,4,4,jade,mist);
      stroke(g,11,4,22,-h*.8,-2,6,mist,paper);
      if(!small)for(var i=0;i<3;i++)
        oval(g,13+i*5+q*12,-h*(1.3-i*.31),1.4,2.2,mist);
    }
    g.restore();
  }
}
// 첫 소리는 양쪽으로 퍼지고, 둘째 소리는 다리 양끝에서 거꾸로 밀려와 물보라를 세운다.
function waves(g,echo,d,small,calm){
  if(d>=.49)return;
  var u=calm?.54:out(d/.49);
  g.save();g.globalAlpha*=1-ramp((d-.19)/.3);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<(small?1:3);i++){
      var r=echo?56-44*u+6*i:14+39*u-5*i;
      var h=r*.7+4;
      stroke(g,r*.55,-h,r*.55,h,echo?-r*.6:r*.83,6-1.4*i,
        echo?blue:wine,i===0?paper:echo?mist:gold);
    }
    g.restore();
  }
  g.restore();
}
function marks(g,v,a,x,y,d,calm){
  var i,w,b;
  if(d<.26)for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.u.veil||w.gone)continue;
    place(g,w.x*16+8-x,w.y*16+14-y,0,calm?.72:1);
    g.globalAlpha*=1-ramp(d/.26);
    poly(g,a.big&&a.fin?mist:gold,[-12,-7,-5,-2,-6,-6,0,-1,8,-6,5,-1,12,-4,6,2,-7,2]);
    g.restore();
  }
  for(i=0;i<a.holds.length;i++){
    b=a.holds[i];w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||d>=b.dur)continue;
    place(g,w.x*16+8-x,w.y*16+15-y,0,1);
    var h=calm?1:out(d/.16);
    rect(g,-8,-1,16,3,ink);rect(g,-7,0,14*h,1.5,b.dur>3?mist:gold);
    for(var s=-1;s<=1;s+=2){
      rect(g,s*(10-3*h)-1,-3,2,6,red);
      rect(g,s*(10-3*h)-1,-3,2,2,gold);
    }
    g.restore();
  }
}
D.skfx.kind('bridgecry',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var x=a.x*16+8,y=a.y*16+8,d=v.gclk-a.mark,t=v.gclk-a.at;
  var calm=v.calmN,small=calm||v.lowFx||v.lite||v.fxK<1;
  var echo=a.big&&a.fin,r=a.big?52:40,drop=echo?(calm?.48:ramp((d-.06)/.49)):0;
  var swell=calm||!a.n?0:sin(pi*Math.min(1,d/.39));
  var thump=calm||!a.n?0:1-ramp(d/.22),k=calm?1:.53+.47*out(t/.19);
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.5)/.46);
    if(a.n&&a.hits.length)waves(g,echo,d,small,calm);
    g.save();g.translate(0,26);g.scale(k,1);
    water(g,r+7,echo?swell:.4*swell,small);
    for(var s=-1;s<=1;s+=2){
      span(g,s,r,drop,3*swell,small);
      if(a.big)drum(g,s*r,-13,.96,s,thump,small);
    }
    if(!a.big)drum(g,0,4,.87,1,thump,small);
    if(echo&&drop>.05){
      g.translate(0,drop*13);
      water(g,22,swell,small);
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
      var d=50*sin(pi*u);
      stroke(g,x,y+21,x+d*s,y+11,-12,3,red,amber);
      oval(g,x+d*s,y+11,3,3,paper);
    }
  },
  draw:function(g,p,t){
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
