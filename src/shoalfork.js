// 첫 물길은 창을 던진 자리에 남는다. 큰 물결은 두 차례 찌른 뒤 셋째 묶음에 말려든다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,out=P.out,ramp=P.ramp,stroke=P.stroke;
var sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,round=Math.round;
var ink='#0a1737',navy='#132c7a',blue='#1669cc',sea='#029fd5',jade='#07d9cd',mint='#90ffef',ice='#b9eeff',
    white='#fcffff',rust='#a44422',red='#fc6033',gold='#ffae19',sun='#ffe55d',pearl='#fffaca';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
function read(c,ev,i){
  var a=c.shoal,e=ev[i],v=c.V;
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[]},ids=e.ids||[];
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&(!h.series||h.series===c.qid))
      b.hits.push(h.id);
    if(!e.last)continue;
    if(h.t==='knock'&&!h.pull&&!w.u.veil&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(h.t==='status'&&(h.s==='wet'||a.big&&h.s==='slow')&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st',h.s,h.s==='wet'?cuff:net);
      a[h.s].push(h.id);
    }
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last)c.boom('water').shake(a.big?.4:.26).stop(a.big?.065:.04);
  else if(e.t==='beat'||a.taps.length===1)c.sfx('swoosh').shake(.14);
  if(!c.calm&&e.t==='beat'){
    c.light(c.cx,c.cy,40,ice,.6,.25);
    if(!e.last)M.windup(c,'hop',.19,2);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akua',big),{guest:'akua',own:1,tier:big?5:4,
    motion:big?'삼지창을 두 번 뻗고 큰 파도 말아 올리기':'금빛 삼지창을 따라 물고기 떼가 뛰어오르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.49:.33).castPose(ice).sfx('water');
      var o=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||o;
      var dx=(end[0]-o[0])*16,dy=(end[1]-o[1])*16;
      var a=M.bindCast(c,'shoal',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),sign:dx<0?-1:1,len:Math.hypot(dx,dy),
        times:M.beatTimes(c.S),span:c.e.dur,taps:[],wet:[],slow:[],push:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',big?.23:.15,3);
      c.fx('shoalRun',{a:a,dur:a.span+1.21});
      c.fx('wi_guest_akua',{a:a,dur:a.span+1.21});
    },cancel:M.cancelCast
  });
});
// 젖은 손에 비늘이 감기고 손을 내지를 때 손목을 따라 물이 튄다.
function cuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var t=still?.32:((v.gclk-a.end.at)*1.6+w.u.x*.2)%1;
  place(g,h.x+1+atk-hit,h.y-.5+.9*walk,h.angle+.26*walk-.5*atk+.6*hit,h.z);
  rect(g,ink,-2,-2,6,4);rect(g,ink,-3,-1,8,2);
  rect(g,blue,-1,-1,4,3);rect(g,jade,0,-1,3,2);rect(g,white,0,-1,2,1);
  poly(g,ink,[2,0,4,-4,6,-4,5,-1,7,1,4,2]);
  poly(g,mint,[3,0,5,-3,4,-1,6,1,4,1]);
  var x=2+walk+5*atk-5*hit,y=2+5*t*t-5*atk-7*hit;
  rect(g,navy,x-1,y,3,3);rect(g,jade,x,y-1,2,3);rect(g,white,x,y,1,1);
  if(!M.compact(v))rect(g,ice,x-3-3*hit,y+2*atk,1,2);
  g.restore();
}
// 둔화 그물의 납추는 뻗는 발보다 한 걸음 늦게 끌려온다.
function net(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  place(g,-1+walk-2*atk+hit,-1.7-.7*walk,.11*walk+.19*atk-.3*hit,.94);
  rect(g,ink,-7,-2,14,3);rect(g,gold,-6,-1,12,1);
  for(var i=-6;i<6;i+=4){
    poly(g,ink,[i-1,0,i+2,2,i+5,0,i+2,4]);
    poly(g,sun,[i,0,i+2,1,i+4,0,i+2,3]);
    rect(g,blue,i+1,2,2,2);rect(g,ice,i+1,2,1,1);
  }
  rect(g,ink,-9,-2,4,5);rect(g,rust,-8,-1,2,3);rect(g,pearl,-8,-1,2,1);g.restore();
}
function aim(g,a){
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.sign);
}
// 등과 배, 꼬리지느러미를 따로 움직여 앞쪽의 물고기가 물 밖에서 몸을 튼다.
function fish(g,x,y,angle,z,t,warm){
  place(g,x,y,angle,z);
  place(g,-5,0,.45*sin(t),1);
  poly(g,ink,[1,0,-8,-6,-6,0,-8,6]);
  poly(g,warm?gold:jade,[0,0,-6,-4,-5,0,-6,4]);g.restore();
  poly(g,ink,[-8,0,-3,-4,-4,-7,2,-5,6,-4,10,0,6,4,2,4,0,6,-2,4,-5,3]);
  poly(g,warm?red:blue,[-7,0,-2,-3,-3,-5,2,-4,5,-3,8,0,5,3,-2,3]);
  poly(g,warm?gold:jade,[-6,0,-1,-3,5,-3,8,0,4,1,-2,1]);
  poly(g,white,[-5,1,8,0,5,3,-1,3]);
  rect(g,ink,4,-2,2,2);rect(g,white,3,-2,1,1);rect(g,white,-2,-2,3,1);g.restore();
}
// 창날 사이를 비워 세 갈래가 구분되도록 하고 세 번의 충격이 날마다 번갈아 번진다.
function fork(g,small,n,shine){
  rect(g,ink,-72,-4,76,8);rect(g,rust,-72,-2,76,5);
  rect(g,gold,-72,-2,76,3);rect(g,pearl,-72,-2,76,1);
  for(var i=-62;i<-9;i+=12){
    rect(g,ink,i,-4,5,8);rect(g,jade,i+1,-3,2,6);rect(g,white,i+1,-3,2,2);
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-13,1,-6,9,-8,15,1,14,8,18,25,18,21,22,43,14,27,8,28,11,13,11,7,4,11,0]);
    poly(g,rust,[-10,1,-4,9,-5,13,2,12,9,16,29,16,27,18,39,14,30,11,31,13,12,13,5,5,8,0]);
    poly(g,gold,[-9,1,-3,8,8,14,36,14,28,17,29,15,8,16,1,11,-4,12,-3,9]);
    poly(g,sun,[-9,1,-3,8,8,14,39,14,31,12,31,13,12,13,5,5,8,0]);
    rect(g,pearl,13,13,17,1);
    if(!small&&n===s){g.globalAlpha*=shine;rect(g,white,19,13,16,3);rect(g,white,27,8,2,13);}
    g.restore();
  }
  poly(g,ink,[-15,0,0,-11,14,-4,24,-4,20,-9,42,-5,57,0,42,5,20,9,24,4,14,4,0,11]);
  poly(g,rust,[-12,0,0,-9,14,-2,28,-2,25,-6,40,-4,52,0,40,4,25,6,28,2,14,2,0,9]);
  poly(g,gold,[-11,0,0,-8,14,-2,28,-2,25,-6,40,-4,52,0,27,4,29,1,13,1,0,7]);
  poly(g,pearl,[4,0,14,-2,28,-2,25,-6,40,-4,52,0,31,-1,33,-3,28,0]);
  poly(g,ink,[-9,0,1,-7,13,0,1,7]);poly(g,sea,[-6,0,1,-5,10,0,1,5]);
  poly(g,mint,[-6,0,1,-5,10,0,1,2]);rect(g,white,-1,-2,4,3);
  if(!small&&!n){g.globalAlpha*=shine;rect(g,white,36,-2,16,3);rect(g,white,44,-6,2,13);}
}
// 바닥에 먼저 빠른 물길이 열리고, 실제로 밀린 구간만 흰 거품이 늘어난다.
X.kind('shoalRun',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,still=v.calmN;if(!M.visibleCaster(v,a)||still&&a.end)return;
  var t=still?.26:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(d>=1.06)return;
  var l=a.len,k=out(t/.34),fall=ramp((d-.5)/.56);
  aim(g,a);g.translate(0,4*a.sign);
  g.globalAlpha*=1-fall;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.45+.55*k+.26*sin(pi*d)));
    poly(g,navy,[0,0,l*.24,10,l*.44,9,l*.56,13,l*.95,6,l,0]);
    poly(g,blue,[0,0,l*.23,8,l*.44,7,l*.6,11,l*.98,3,l,0]);
    stroke(g,0,0,l,0,13,6,sea,jade);
    stroke(g,l*.27,0,l,0,9,4,jade,mint);
    if(!small)for(var i=0;i<5;i++){
      var x=(i*.2+t*.9)%1;
      rect(g,i%2?white:ice,x*l,8*sin(pi*x)+sin(17*x),4,2);
    }
    g.restore();
  }
  g.restore();
  aim(g,a);
  if(a.big&&!still&&(!a.end||d>.16))wave(g,a,t,d,small);
  if(!strike(a,v))thrust(g,a,t,d,small,still);
  if(!a.end)school(g,a,t,small);
  else if(!a.big)leap(g,a,d,small);
  g.restore();
  if(!a.end||d>.46)return;
  for(var j=0;j<a.push.length;j++){
    var h=a.push[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    for(s=-1;s<=1;s+=2)
      stroke(g,h.x,h.y,h.x+h.dx,h.y+h.dy,9*s,9*(1-d/.46),sea,white);
  }
}});
// 일곱째 타격에 솟은 파도는 마루가 먼저 앞으로 쏠리고, 물기둥 뒤쪽은 늦게 꺼진다.
function wave(g,a,t,d,small){
  if(a.taps.length<6)return;
  var start=a.taps[5].at-a.at,rise=a.end?1:out((t-start)/.44),roll=ramp((d-.08)/.53),fall=ramp((d-.36)/.62);
  if(!rise||fall>=1)return;
  var x=a.len*(.17+.38*rise+.32*out(d/.7)),height=.14+.98*rise-.87*fall;
  place(g,x,7*a.sign,0,1);g.scale(.76+.24*rise,height);
  g.globalAlpha*=1-ramp((d-.68)/.3);
  // 파도의 빈속을 파고드는 쪽만 아래로 말리게 한다.
  var y=round(roll*30),z=round(roll*9);
  poly(g,ink,[-82,1,-56,-7,-39,-17,-26,-32,-16,-51,-9,-58,3,-63,19,-62,31,-57,40+z,-46+y,41+z,-34+y,
    36+z,-37+y,34+z,-29+y,27+z,-35+y,21+z,-34+y,19+z,-41+y,13,-40,7,-34,6,-23,13,-10,32,2,14,6,-40,5]);
  poly(g,navy,[-77,0,-55,-5,-36,-16,-23,-31,-14,-49,-7,-56,4,-61,19,-60,30,-55,37+z,-45+y,34+z,-33+y,
    28+z,-37+y,22+z,-37+y,20+z,-43+y,12,-42,5,-35,4,-22,11,-9,25,1,12,4,-39,3]);
  poly(g,blue,[-72,0,-53,-5,-36,-16,-23,-31,-14,-49,-7,-56,5,-61,19,-60,30,-55,36+z,-44+y,31+z,-37+y,
    22+z,-40+y,19+z,-45+y,10,-44,1,-35,-3,-21,3,-8,-15,-12,-5,-3,-29,-5,-36,0]);
  poly(g,sea,[-55,-5,-36,-16,-23,-31,-14,-49,-7,-56,5,-61,19,-60,30,-55,38+z,-43+y,33+z,-36+y,
    21+z,-42+y,17,-47,10,-48,1,-41,-11,-21,-6,-36,-29,-12,-21,-27,-36,-12]);
  poly(g,jade,[-34,-17,-23,-31,-14,-49,-7,-56,5,-61,19,-60,30,-55,38+z,-43+y,32+z,-39+y,24+z,-44+y,
    17,-51,8,-51,-4,-43,-13,-31,-9,-42,-17,-36]);
  poly(g,mint,[-22,-32,-14,-49,-7,-56,5,-61,19,-60,30,-55,39+z,-46+y,39+z,-38+y,35+z,-40+y,33+z,-32+y,
    27+z,-37+y,22+z,-36+y,23+z,-42+y,17,-49,21,-49,13,-54,5,-53,-5,-47,-3,-51,-11,-45,-12,-41,-16,-42]);
  poly(g,white,[-17,-45,-8,-57,5,-61,19,-60,30,-55,39+z,-46+y,39+z,-39+y,34+z,-44+y,34+z,-36+y,27+z,-42+y,
    24+z,-41+y,27+z,-48+y,24,-53,18,-54,15,-56,8,-55,6,-57,-3,-54,-2,-57,-9,-51,-13,-51]);
  stroke(g,-53,-5,-15,-37,12,5,jade,white);
  stroke(g,-39,-4,-7,-35,9,4,sea,mint);
  stroke(g,-2,-35,16,1,17,8,sea,ice);
  for(var i=0;i<(small?6:16);i++){
    var u=(i*.31+t*1.37)%1,xx=(i%3===0?-17:32)+u*(i%3===0?-18:26)+i%5,yy=-47-19*sin(pi*u)+18*u*u+y*u;
    rect(g,i%2?white:mint,xx,yy,2+i%4,2+i%3);
  }
  for(i=0;i<(small?4:10);i++){
    var q=(i*.1+t*.54)%1;
    rect(g,i%3?ice:white,-54+79*q,-1+sin(q*16)*2,4+i%4,2+i%3);
  }
  g.restore();
}
// 두 차례 창을 거두는 동안 바깥 물고기가 번갈아 수면을 박차고 올라온다.
function school(g,a,t,small){
  var n=small?3:7,run=t/a.span;
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,u=run*(a.big?1.64:1.2)-i*.107;
    if(u<-.16||u>1.45)continue;
    var q=sat((u+.16)/1.61),h=sin(pi*q),x=a.len*q;
    var y=s*(9+h*(i%3*4+14)+4*sin(q*12+i));
    var z=(i<2?1.04:.72)*(.76+.24*h)*sat(q*6)*sat((1-q)*7);
    fish(g,x,y,.54*s*cos(q*pi),z,t*22+i,i===0||i===3);
    if(!small)rect(g,mint,x-12*z,y+1,4,1);
  }
}
// 창끝이 닿을 때만 한순간 몸 앞으로 나온다.
function strike(a,v){
  var n=a.taps.length;
  return !v.calmN&&n&&(!a.big||n===3||n===6)&&v.gclk-a.taps[n-1].at<(a.end?.18:.1);
}
// 마지막 박자에는 창끝에서 흩어진 물고기들이 등 뒤 물길을 박차고 수면 위로 솟는다.
function leap(g,a,d,small){
  if(d>.94)return;
  for(var i=0;i<(small?3:5);i++){
    var q=sat((d-i*.052)/.66),r=4*q*(1-q),x=a.len*(.03+.245*(i%3)+q*.61);
    var h=22+i%3*7+(i>=3?13:0),y=3-h*r;
    if(!r)continue;
    stroke(g,x-q*32,3,x,y,-11*r,5*r,sea,mint);
    fish(g,x,y,(q-.5)*2.18,(i===4?1.38:.94)*sat(r*2),d*19+i,i===1||i===4);
    if(!small)rect(g,white,x-6,y+8,2,2);
  }
}
function thrust(g,a,t,d,small,still){
  var b=a.taps[a.taps.length-1],n=still?0:a.taps.length;
  var away=ramp((d-.06)/.42);
  if(a.big&&a.taps.length>=6&&!still)away=a.end?1:ramp((t+a.at-a.taps[5].at)/.19);
  if(away>=1)return;
  var k=out(t/(a.big?.35:.24)),charge=still?0:sin(pi*sat((t-(a.big?.37:.71))/(a.big?.32:.42)));
  var kick=b&&!still?1-ramp((t+a.at-b.at)/.17):0;
  var x=a.len*(.29+.31*k-.23*charge+.09*kick),y=-a.sign*(18-6*kick+9*charge);
  place(g,x,y,a.sign*(-.29*(1-k)+.2*charge-.09*kick+.52*away),
    (.56+.44*k)*(a.big?1.12:.98)*(1-.33*away));
  g.globalAlpha*=1-away;
  if(!small)for(var s=-1;s<=1;s+=2)
    stroke(g,-38,s*7,34,s*15,s*(14+6*kick),5,sea,ice);
  fork(g,small,n%3===0?0:n%3===1?-1:1,kick);g.restore();
}
X.kind('wi_guest_akua',{L:1,draw:function(g,p,f,time,v,x,y){
  // 옛 조각 보기는 전투나 시전자 없이 방향과 재생 비율만 건넨다.
  if(!p.a){
    var sample={x:x,y:y,angle:Math.atan2(p.dy,p.dx),sign:p.dx<0?-1:1,len:Math.min(80,p.reach),
      big:p.up,span:p.dur,taps:[]},at=(p.still?.42:f)*p.dur;
    aim(g,sample);
    school(g,sample,at,p.lean);
    thrust(g,sample,at,0,p.lean,p.still);
    g.restore();return;
  }
  var a=p.a,still=v.calmN;if(!M.visibleCaster(v,a)||still&&a.end)return;
  var t=still?.26:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  aim(g,a);
  if(a.big&&a.end&&d<=.16)wave(g,a,t,d,small);
  if(strike(a,v))thrust(g,a,t,d,small,still);
  g.restore();
  var b=a.taps[a.taps.length-1];if(still||!b)return;
  var k=1-ramp((v.gclk-b.at)/(a.end?.37:a.big?.128:.25));if(!k)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+8,a.angle+(a.taps.length%2?.54:-.54),k*(a.end?1.14:.8));
    poly(g,a.end?sun:mint,[-12,1,-3,-2,-6,-9,0,-4,10,-7,5,0,9,6,1,4,-3,9,-4,3]);
    poly(g,white,[-10,0,0,-2,9,-6,2,1,-2,5,-2,2]);g.restore();
  }
}});
// 큰 파도가 꺼질 때 흰 물보라를 뚫고 금빛 물고기가 한 번 더 높이 뛴다.
M.solo.akua={floor:0,delay:.1,span:1.05,
  scene:function(g,p){
    var a=p.shoal;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    aim(g,a);
    for(var s=-1;s<=1;s+=2)
      stroke(g,0,s*10,a.len,s*8,s*(9+15*ramp(p.t/a.span)),2,blue,mint);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.shoal;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    aim(g,a);
    var u=ramp(t),x=a.len*(.08+.96*u),h=4*u*(1-u),y=5-47*h;
    stroke(g,0,5,x,y,-32*h,7,sea,ice);
    for(var i=0;i<7;i++){
      var q=sat(u-i*.052);
      rect(g,i%2?white:mint,x-5-i*3,y+6+20*(u-q)+i%3*3,3,2);
    }
    fish(g,x,y,(u-.5)*2.3,1.62,t*15,true);
    g.restore();
  }
};
})(DS);
