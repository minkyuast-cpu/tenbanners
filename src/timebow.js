// 활이 네 줄을 차례로 켜고 긴 쉼에서 시곗바늘이 거꾸로 돈다. 시계와 모래는 싸움의 시간만 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#170e30',wood='#6b1834',red='#ce3831',amber='#ff802c',gold='#ffc641',sun='#fff5a6',white='#fffef3',
    plum='#48206c',violet='#9636d6',rose='#ff68c5',blue='#244a91',aqua='#50f8ff',ice='#cefffe';
function spot(w,n){return {id:w.u.id,x:w.x*16+8,y:w.y*16+5,n:n};}
function read(c,ev,i){
  var a=c.timebow,e=ev[i],v=c.V,ids=e.ids||[];
  if(a.end||a.cut||e.id!==a.id||e.qid!==c.qid||e.sk!==c.e.sk)return;
  var b={at:v.gclk,n:a.taps.length,hits:[],guards:[],gains:[],x:c.v.x*16+8,y:c.v.y*16+8};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+8};
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0&&!w.u.veil)b.gains.push(spot(w,h.v));
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(!w.u.veil){
      if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(spot(w,h.v));
      if(h.t==='shd'&&h.v>0)b.guards.push(spot(w,h.v));
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var st=M.activeStatus(c,w,ev,i,a.power);
      if(st){M.clasp(c,w,'st','mark',sand);w.seam.full=st.t;a.mark.push(h.id);}
    }
  }
  if(e.last)M.wearLinked(c,a.mark,'seam',instrument);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.guards.length)c.sfx('guard');return;}
  if(e.last){
    c.boom('starFall').stop(a.big?.068:.048).shake(a.big?.32:.19);
    if(!v.calmN)c.light(c.ux,c.uy,a.big?42:32,a.big?aqua:gold,.61,.39);
  }else if(v.gclk-a.sound>.076){
    a.sound=v.gclk;c.sfx('swoosh').shake(.09);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('douner',big),{guest:'douner',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'시곗바늘을 거꾸로 돌려 시간 뛰어넘기':'바이올린을 타고 별빛 줄 튕기기',
    cast:function(c){
      var mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
      D.WI_FXH.con(c);c.dim(c.e.dur+.53).castPose(big?aqua:gold).sfx('leap');
      var a=M.bindCast(c,'timebow',read,{big:big,power:mark.p,s:c.u.face<0?-1:1,w:c.v,sound:-1,
        plan:M.beatTimes(c.S),taps:[],mark:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'rise':'hop',big?c.e.dur:.38,big?8:6);a.pose=c.windup;
      // 등 뒤에 시계를 놓을 자리가 없으면 전장 안쪽에 연다. 화면이 따라갈 때도 한 번 고른 쪽을 지킨다.
      var v=c.V,x=c.ux*16+8-v.cam.x;
      a.gate=(a.s>0?x:v.W/v.k-x)<76?78*a.s:-44*a.s;
      c.fx('timebow',{a:a,L:0,dur:c.e.dur+1.05});
      c.fx('timebow',{a:a,L:1,dur:c.e.dur+1.05});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.19,-.19,.8,0,.19,.19,0,1,-.19,.19,-.8,0,-.19,-.19]);
  poly(g,white,[0,-.75,.1,0,0,.75,-.1,0]);g.restore();
}
function motion(w,v,step){
  if(v.calmN)return {step:0,push:0,hit:0};
  return {step:step===1?1:step===2?-1:0,push:w.lunge?sin(pi*sat(w.lunge.t)):0,hit:w.hit?sin(pi*sat(w.hit.t)):0};
}
// 새로 받은 표식의 실제 길이로 모래를 나눈다. 맞으면 유리병이 튀고 공격할 땐 앞으로 기운다.
function sand(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),l=sat(w.u.st.mark.t/w.seam.full),k=m.step,h=m.hit,f=m.push;
  place(g,-5.6+k*.6+f*2-h,-5.2-h*2+k*.6,.24*k+.63*f-.86*h,1.06);
  poly(g,ink,[-3,-4,3,-4,2.7,-1,1,0,2.7,1,3,4,-3,4,-2.7,1,-1,0,-2.7,-1]);
  bar(g,gold,-3,-4,6,1);bar(g,amber,-3,3,6,1);
  poly(g,blue,[-2,-3,2,-3,0,0,2,3,-2,3,0,0]);
  var c=a.big?aqua:sun;
  poly(g,c,[-2*l,-3*l,2*l,-3*l,0,0]);
  poly(g,c,[-2,3,0,.6+2.4*l,2,3]);
  bar(g,white,-.42,0,.84,1.6);g.restore();
}
function instrument(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),k=m.step,h=m.hit,f=m.push,c=a.big?aqua:sun;
  var z=v.calmN?1:ramp((v.gclk-a.end.at-.57)/.29);if(!z)return;
  if(!front){
    place(g,-2.5+k,.7-h-f*1.5,.13*k+.29*h-.4*f,1.19*z);
    stroke(g,-5,0,-12-6*f,2+k,3,2.3,plum,c);
    poly(g,ink,[-8,-1,-6,-3,-3,-3,0,-1,2,-2,4,-1,9,-1,9,1,4,1,2,2,0,1,-4,3,-7,2]);
    oval(g,-4.7,0,2.8,2,red);oval(g,1.7,0,2.1,1.4,amber);
    bar(g,c,-6,-.5,15,1);bar(g,gold,-7,-1.8,1.2,3.6);bar(g,gold,7,-2,1,4);g.restore();return;
  }
  var hand=M.wrist(a,name,v.calmN?'':pose);
  place(g,hand.x+2*f-h,hand.y+.67*k-h,hand.angle-1.16+.23*k+1.47*f-.62*h,1.16*z*hand.z);
  poly(g,ink,[-4,-1,6,-2,10,0,8,1,-4,1]);bar(g,gold,-3,-1,11,1);bar(g,white,-2,0,10,.65);
  bar(g,c,-1,-2,2,3);
  if(f)stroke(g,0,-9,11+5*f,0,7,3*f,rose,white);
  g.restore();
}
// 옆판, 앞판, 줄받침, 조리개와 줄감개. 활이 지나는 줄에서만 빛이 번진다.
function violin(g,big,small,t,pull){
  var c=big?aqua:sun;
  poly(g,ink,[-33,-3,-30,-10,-23,-14,-14,-14,-8,-10,-5,-11,-6,-7,1,-6,3,-10,6,-9,12,-11,19,-8,22,-3,
    22,5,18,11,11,13,5,11,2,12,2,8,-6,9,-5,12,-9,12,-15,16,-25,15,-31,10,-33,5]);
  poly(g,wood,[-31,-3,-25,-10,-12,-10,-6,-6,4,-6,16,-8,20,-3,19,7,14,11,4,9,3,6,-8,7,-12,12,-21,14,-30,9]);
  poly(g,gold,[-31,-5,-27,-10,-21,-12,-14,-12,-8,-8,-7,-9,-7,-6,1,-5,4,-8,11,-9,17,-7,20,-3,
    20,3,15,8,8,9,3,7,3,5,-7,6,-7,9,-10,8,-16,12,-23,12,-29,8,-31,4]);
  poly(g,red,[-30,-4,-25,-9,-17,-11,-8,-6,0,-4,8,-8,16,-6,19,0,15,6,8,8,2,4,-8,5,-16,10,-23,10,-29,6]);
  poly(g,amber,[-30,-2,-24,-9,-17,-10,-9,-5,1,-4,9,-7,16,-4,18,1,8,4,-12,4,-22,7,-28,3]);
  poly(g,sun,[-30,-4,-25,-10,-20,-11,-26,-6]);
  poly(g,ink,[-32,-4,-17,-2,-17,2,-32,4]);
  bar(g,c,-29,-1,7,2);bar(g,wood,-11,-5,3,10);
  poly(g,ink,[2,-3,39,-2,43,2,2,3]);bar(g,wood,20,-1,20,3);
  for(var j=0;j<4;j++){
    var x=28+j*3,s=j%2?-1:1;
    bar(g,ink,x,s<0?-7:1,2,6);bar(g,gold,x-1,s*6-1,4,2);
  }
  oval(g,43,0,5.3,5.3,ink);oval(g,43,0,4,4,gold);oval(g,43,0,2.5,2.5,big?blue:red);
  star(g,43,0,2.6,c);
  for(j=0;j<4;j++){
    var y=j*1.14-1.71,d=Math.max(0,1-Math.abs(3*pull-j));
    bar(g,d>.45?white:ink,-18,y,54,.64);
    if(d>0)stroke(g,-14,y,27,y,sin(t*87)*4*d,1.7,c,white);
  }
  if(!small){
    for(s=-1;s<=1;s+=2){
      place(g,-2,s*3.6,0,1);g.scale(1,s);
      poly(g,wood,[-5,1,-3,-.8,2,0,5,-1,4,1,0,1,-3,.4]);
      g.restore();
    }
    star(g,-24,-8,3.2,c);
  }
  // 활털의 양 끝은 활대에 고정하고 활 전체를 줄에 걸쳐 민다.
  place(g,-2,13-26*pull,-.34+.27*pull,1);
  poly(g,ink,[-3,-25,1,-24,2,24,-3,24,-4,17,-2,16,-2,-20]);
  bar(g,gold,-1,-23,1.8,45);bar(g,c,-2,-20,.86,39);bar(g,wood,-4,17,6,6);bar(g,sun,-3,18,3,2);
  g.restore();star(g,-2,0,3+3*pull,c);
}
// 열두 눈금은 한자리에 두고 바깥 톱니와 긴 바늘을 반대로 감는다.
function arc(g,r,a,b,w,c){
  g.beginPath();g.arc(0,0,r,a,b);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function dial(g,x,y,scale,turn,small,front){
  if(scale<=.01)return;
  place(g,x,y,-.19,scale);
  g.scale(.94,1);
  if(!front){
    oval(g,0,0,34,34,'#100829ca');
    arc(g,34,0,pi*2,6,ink);arc(g,30,0,pi*2,6,blue);
    if(!small){
      arc(g,20,0,pi*2,1,rose);
      for(var j=0;j<8;j++){
        poly(g,plum,[0,-7,0,-20,4,-5,17,-9,6,2]);g.rotate(pi/4);
      }
    }
    g.restore();return;
  }
  arc(g,34,0,pi*2,2.9,amber);
  arc(g,32,0,pi*2,1.3,aqua);arc(g,34.9,-2.5,-.45,1.4,sun);
  var i;
  if(!small){
    place(g,0,0,-turn/3,1);
    for(i=0;i<12;i++){
      poly(g,ink,[-4,-35,-3,-40,3,-40,4,-35]);
      bar(g,gold,-2,-39,4,4);bar(g,sun,-2,-39,4,1);
      arc(g,38,.16,.36,1,rose);g.rotate(pi/6);
    }
    g.restore();
  }
  for(i=0;i<12;i++){
    if(i%3===0){
      poly(g,gold,[0,-33,3,-28,0,-23,-3,-28]);bar(g,white,-1,-30,2,4);
    }else bar(g,aqua,-.85,-31,1.7,4);
    if(!small)bar(g,ice,7,-29,1,2);
    g.rotate(pi/6);
  }
  if(!small){
    arc(g,24,turn-2.97,turn-pi/2,2.5,violet);
    arc(g,24,turn-2.58,turn-pi/2,1.25,rose);
    star(g,24*sin(turn),-24*cos(turn),5.4,sun);
  }
  for(i=0;i<2;i++){
    place(g,0,0,i?turn:2.1+turn*.25,i?1:.72);
    poly(g,i?rose:gold,[-2,7,-1,-19,-3,-19,0,-30,3,-19,1,-19,2,7,0,11]);
    bar(g,white,-.53,-24,1.06,28);g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);star(g,0,0,4,white);g.restore();
}
// 네 줄은 한꺼번에 닿고, 각성에서는 먼저 세 번 끊어 켠 뒤 네 번째에 함께 풀린다.
function contacts(g,a,b,v,age,small,front){
  var u=sat(age/(a.end?.42:.17)),k=out(u);
  if(u<1){
    g.save();g.globalAlpha*=1-u*u;
    for(var i=0;i<b.hits.length;i++){
      var q=b.hits[i],w=v.vu[q.id];if(!w||w.gone||w.u.veil)continue;
      var side=i%2?-1:1,angle=a.big?b.n*pi/3+.34:-.95+.3*i;
      if(!front){
        var bend=side*(6+9*k)+i*3;
        stroke(g,b.x,b.y+8,q.x,q.y,bend,5*(1-u),a.big?violet:red,a.big?aqua:gold);
        if(!small)stroke(g,b.x,b.y+10,q.x,q.y,bend+5,2*(1-u),rose,white);
      }else{
        place(g,q.x,q.y,angle+side*k*.46,1);
        var len=(a.end?15:9)+k*6;
        if(a.big){
          // 한 번의 짧은 타격이 시곗바늘을 한 칸씩 민다.
          poly(g,b.n%2?rose:aqua,[-6,0,0,-1.4,len-4,-2,len,0,len-4,2,0,1.4]);
          if(!small)arc(g,9+k*3,-1.1,.32,1.6,gold);
        }else{
          stroke(g,-len,-3,len,3,4,5,red,gold);
          stroke(g,-len,-3,len,3,3,2,sun,white);
        }
        star(g,0,0,(a.end?11:7)*(1-u),a.big?ice:sun);
        if(!small&&a.end)star(g,len*.84,0,4.6,rose);
        g.restore();
      }
    }
    if(front)for(i=0;i<b.guards.length;i++){
      q=b.guards[i];w=v.vu[q.id];if(!w||w.gone||w.u.veil)continue;
      place(g,q.x,q.y,0,1);arc(g,6+3*k,-2.68,-.46,2.4,ice);g.restore();
    }
    g.restore();
  }
  // 실제로 찬 게이지에 맞춰 푸른 결정이 솟는다. 이미 가득 찬 동료에게는 그리지 않는다.
  if(!front||age>.62)return;
  var f=age/.62;
  for(var j=0;j<b.gains.length;j++){
    q=b.gains[j];w=v.vu[q.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
    place(g,q.x-6*a.s,q.y+7-(13+q.n*.5)*out(f),0,1-f*f);
    poly(g,blue,[0,-7,4,0,0,6,-4,0]);poly(g,aqua,[0,-6,3,0,0,5,-3,0]);
    poly(g,white,[0,-5,0,3,-2,0]);
    if(!small)stroke(g,0,0,0,10+q.n*.3,3,2,blue,ice);
    g.restore();
  }
}
X.kind('timebow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.24:v.gclk-a.at;
  var b=a.taps[a.taps.length-1],age=b?still?.05:Math.max(0,v.gclk-b.at):0;
  var shift=!still&&a.pose&&w.skp===a.pose&&a.pose;
  var x=w.x*16+8+(shift?shift.ox:0),y=w.y*16+8+(shift?shift.oy:0);
  var wind=a.big?ramp((t-a.plan[2])/(a.plan[3]-a.plan[2])):0;
  var turn=1.25+Math.min(3,t*10)-wind*2*pi,open=out(t/.21),close=a.end?ramp((age-.49)/.49):0;
  if(close>=1)return;
  g.save();g.globalAlpha*=1-close;
  if(a.big){
    var d=a.end?1-ramp(age/.49):1;
    var gx=(a.end?b.x:x)+a.gate*(.7+.3*d),gy=(a.end?b.y:y)-4;
    if(!p.L&&!small&&d>0)stroke(g,gx,gy,a.end?b.x:x,(a.end?b.y:y)+9,-22,7*d,blue,aqua);
    dial(g,gx,gy,(.35+.57*open)*d,turn-(a.end?age*6:0),small,!!p.L);
  }
  if(b)contacts(g,a,b,v,age,small,!!p.L);
  if(!p.L){
    if(a.jump&&!still){
      // 출발점의 시계가 접히면 그 호가 도착점에서 두 겹으로 풀린다.
      if(a.big&&!small){
        for(var i=0;i<2;i++){
          var wave=ramp((age-.19-.13*i)/.63);
          if(!wave||wave>=1)continue;
          var dy=Math.max(0,Math.min(40,a.jump.y+48-v.cam.y-v.H/v.k));
          place(g,a.jump.x,a.jump.y-dy*wave,-.35+wave*(i?-1:1),1);
          g.globalAlpha*=sin(pi*wave)*.72;
          var radius=14+57*wave;
          arc(g,radius,0,1.89*pi,7,plum);
          arc(g,radius,0,1.89*pi,4,i?rose:aqua);
          arc(g,radius-2,.08,.95*pi,1.6,ice);
          star(g,radius,0,5,white);g.restore();
        }
      }
      var u=out(age/.38);
      stroke(g,b.x,b.y,a.jump.x,a.jump.y,a.s*28,11*(1-u),plum,rose);
      stroke(g,b.x,b.y,a.jump.x,a.jump.y,a.s*29,5*(1-u),aqua,white);
    }
  }else{
    var j=a.jump&&!still,go=j?ramp(age/.49):0,bank=sin(pi*go);
    if(j){
      // 활은 출발점에서 문을 스치고 실제 도착점으로 난다. 갈 자리가 없으면 제자리에서 접는다.
      x=b.x+(a.jump.x-b.x)*go+.67*a.gate*bank;
      y=b.y+(a.jump.y-b.y)*go-21*bank;
    }
    var tilt=a.big?-.26+.31*wind-1.28*bank+.34*go:-.69+.87*out(t/.37)-.57*ramp((t-.37)/.51);
    var size=(.57+.47*open)*(1-.65*close)*(1-.21*bank);
    var pull=still?.63:a.big?sat(t/a.plan[2])*(1-wind)+go:out(t/.35)-ramp((t-.35)/.58);
    // 아래에 이름표가 뜨는 큰 전장에서는 꼬리를 늘린다. 화면 아래로 도착하면 악기를 비스듬히 올려 받는다.
    var gap=19+18*ramp((v.H/v.k-152)/75),room=v.cam.y+v.H/v.k-y;
    var lift=ramp((gap+25-room)/35);
    var bx=x+a.s*(-6+7*sin(t*6)-19*lift),by=y+(gap-4+6*open)*(1-lift)-23*lift;
    if(!small){
      stroke(g,x,y+6,bx-15*a.s,by,11*a.s,4,a.big?violet:red,a.big?aqua:sun);
      star(g,x,y+6,3,white);
    }
    place(g,bx,by,0,size);g.scale(a.s,1);g.rotate(tilt+.26*lift);
    if(!small){
      stroke(g,-16,3,-53,5-7*open,-12,8,a.big?plum:wood,a.big?rose:amber);
      stroke(g,-14,0,-56,-12*open,-9,4,a.big?aqua:gold,white);
      star(g,-40,11-6*open,4,white);
    }
    violin(g,a.big,small,t,pull);g.restore();
  }
  g.restore();
}});
M.solo.douner={floor:1,delay:.095,span:.77,
  scene:function(g,p){
    var a=p.timebow,w=a&&a.w;
    if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var k=out(p.t/a.plan[0]);
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    stroke(g,-30,-8,4,12+7*k,12,4,plum,a.big?aqua:gold);
    star(g,-30,-8,3+k*3,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.timebow;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var j=a.jump||a.end,k=ramp(t),r=(1-k)*28+8;
    place(g,j.x,j.y+5,0,1);g.scale(1,.61);
    // 도착점의 시계에서 눈금이 풀려 발밑으로 감긴다.
    for(var i=0;i<2;i++){
      place(g,0,0,pi*(i-2*k),1);
      arc(g,r,0,2.35,4,plum);arc(g,r,.1,2.33,2,i?gold:aqua);
      for(var q=0;q<6;q++){
        bar(g,sun,r-6,-.75,5,1.5);g.rotate(pi/6);
      }
      star(g,-r,0,6,white);g.restore();
    }
    g.restore();
  }
};
})(DS);
