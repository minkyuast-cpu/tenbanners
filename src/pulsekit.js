// 왕진 가방의 잠금쇠가 열릴 때와 붕대를 조일 때. 각성한 주먹은 두 번째 응급처치에 맞춰 땅을 울린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#171b34',navy='#233b67',blue='#3659a2',sky='#579de5',teal='#156673',jade='#16b29b',mint='#76efbe',
    milk='#fff6da',snow='#f6ffff',linen='#c7ac8b',wine='#522737',hide='#944128',tan='#d17b45',brass='#ffca6a';
function beat(c,ev,i){
  var a=c.kit;
  M.careBeat(c,ev,i,a.big&&brace);
  if(!M.visibleCaster(c.V,a))return;
  if(a.end)c.boom(a.big?'punch':'heal').sfx('heal').shake(a.big?.33:.13);
  else c.sfx(a.big?'shieldUp':'open');
  if(!c.calm)c.light(c.v.x,c.v.y,47,a.big?mint:brass,.58,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('leorio',big),{own:1,guest:'leorio',tier:big?5:4,
    motion:big?'주먹으로 땅을 울려 동료의 손목에 붕대 감기':'왕진 가방을 열고 붕대를 두 번 당겨 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.46).castPose(mint);
      var a=M.bindCast(c,'kit',beat,{big:big,s:c.u.face<0?-1:1,beats:[],party:[],source:c.v,last:M.beatTimes(c.S)[1]});
      M.windup(c,big?'sink':'hop',big?.44:.27,big?5:3);
      c.fx('pulsekit',{a:a,L:0,dur:c.e.dur+.84});
      c.fx('pulsekit',{a:a,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function member(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 약병은 먼저 튀어 오르고 뒤이어 가위가 벌어졌다 오므라든다.
function bag(g,t,d,small){
  var open=ramp(t/.24)*(1-ramp((d-.19)/.21)),snap=sin(pi*sat(t/.22));
  place(g,0,2*snap,.08*snap,1);g.scale(1+.09*snap,1-.14*snap);
  poly(g,ink,[-31,-3,-32,-8,-26,-8-11*open,26,-8-11*open,32,-8,31,-3]);
  poly(g,tan,[-28,-4,-30,-8,-25,-8-8*open,25,-8-8*open,30,-8,28,-4]);
  oval(g,0,-6,30,3+7*open,wine);
  for(var i=-1;i<=1;i+=2){
    var rise=ramp((t-(i+1)*.051)/.27)*(1-ramp((d-.03)/.29));
    place(g,i*16,-1-17*rise,i*rise*.23,1);
    poly(g,ink,[-6,-7,-3,-9,-3,-12,3,-12,3,-9,6,-7,6,5,-6,5]);
    rect(g,-4,-6,8,10,milk);rect(g,-4,-3,8,6,i>0?jade:blue);
    rect(g,-3,-14,6,4,brass);rect(g,-3,-5,2,5,snow);g.restore();
  }
  if(!small){
    place(g,0,-1-18*ramp((t-.1)/.25)*(1-ramp((d-.06)/.32)),.18*snap,1);
    for(i=-1;i<=1;i+=2){
      place(g,0,0,i*(.21+.31*sin(pi*sat((t-.17)/.37))),1);
      poly(g,ink,[-2,10,-2,-13,1,-16,2,10]);rect(g,-1,-12,2,19,milk);
      oval(g,0,9,5,5,ink);oval(g,0,9,3.4,3.4,brass);oval(g,0,9,1.7,1.7,wine);g.restore();
    }
    g.restore();
  }
  poly(g,ink,[-31,-7,31,-7,36,13,33,20,-33,20,-36,13]);
  poly(g,wine,[-29,-5,29,-5,34,13,31,17,-31,17,-34,13]);
  poly(g,hide,[-28,-4,28,-4,32,10,29,14,-29,14,-32,10]);
  rect(g,-29,-5,58,4,tan);
  for(i=-1;i<=1;i+=2){
    rect(g,i*21-4,-6,8,23,wine);rect(g,i*21-3,-6,6,19,tan);
    rect(g,i*21-4,-5,8,7,brass);rect(g,i*21-2,-3,4,3,wine);
    rect(g,i*21-2,9,3,2,brass);
  }
  // 여닫는 가죽 덮개와 황동 잠금쇠
  poly(g,wine,[-14,-4,14,-4,14,4,7,9,-7,9,-14,4]);
  poly(g,tan,[-13,-5,13,-5,13,3,7,6,-7,6,-13,3]);
  rect(g,-5,1,10,12,wine);rect(g,-4,2,8,9,brass);
  rect(g,-3,3,6,2,milk);rect(g,-1,6,2,4,wine);
  g.restore();
}
// 압력을 받는 손등의 판 세 장. 줄어든 보호량만큼 손목 쪽부터 접힌다.
function brace(g,a,w,v,front,name,pose,step){
  var r=w.vow,calm=v.calmN,h=M.wrist(r,name,calm?'':pose),amount=sat(r.shd.p/r.full);
  var walk=calm||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1),hit=calm||r.block==null?0:1-ramp((v.gclk-r.block)/.29);
  var fist=calm||!w.lunge?0:sin(pi*w.lunge.t);
  place(g,h.x+1.7+1.9*fist-hit,h.y+1.24*walk,h.angle+.36*walk-.55*fist+.66*hit,h.z*(.51+.16*fist+.22*hit));
  if(fist||hit)stroke(g,-18*fist,5,9,-9,7,7*(fist+hit),jade,milk);
  poly(g,ink,[-8,-5,4,-6,8,-4,8,4,4,6,-8,4]);
  poly(g,navy,[-7,-4,5,-5,7,-3,7,3,3,5,-7,3]);
  for(var i=0;i<3;i++){
    var k=sat(amount*3-i);if(!k)break;
    var x=4-4*i;
    place(g,x,0,hit*(i-1)*.46,k);
    poly(g,i===1?mint:milk,[-3,-5,1,-5,3,3,0,5]);
    poly(g,i===1?jade:linen,[-2,0,2,0,3,3,0,5]);g.restore();
  }
  g.restore();
}
// 손등을 돌려 충격을 받는다. 마지막에 동료 쪽으로 엄지가 선다.
function glove(g,thumb,small){
  poly(g,ink,[-9,-28,12,-28,15,-3,11,7,-10,7,-15,-3]);
  poly(g,navy,[-7,-27,10,-27,13,-3,9,5,-9,5,-13,-3]);
  poly(g,blue,[-7,-26,3,-26,2,-5,-11,-3]);
  poly(g,sky,[-7,-26,-4,-26,-8,-5,-11,-5]);
  rect(g,-13,-12,26,8,ink);rect(g,-11,-11,22,5,mint);rect(g,-10,-10,7,2,milk);
  poly(g,ink,[-15,-6,9,-6,17,3,16,14,11,19,-12,19,-18,14,-18,0]);
  poly(g,teal,[-14,-4,9,-4,15,3,14,12,11,17,-11,17,-16,13,-16,0]);
  for(var i=0;i<4;i++){
    var x=-15+i*7,h=i===0?12:i===3?15:17;
    poly(g,ink,[x,1,x+7,0,x+8,h-2,x+6,h+1,x+1,h+1,x,h-2]);
    poly(g,milk,[x+1,2,x+6,1,x+7,h-2,x+5,h,x+2,h,x+1,h-2]);
    rect(g,x+1,6,5,h-7,i%2?jade:mint);
    if(!small)rect(g,x+1,h-5,5,2,snow);
  }
  place(g,11,0,-.55-1.08*thumb,1);
  poly(g,ink,[-3,-1,5,-3,9,6,6,15,0,16,-4,13,-2,6]);
  poly(g,mint,[-1,0,4,-1,7,6,5,13,1,14,-2,12,0,5]);
  poly(g,snow,[2,1,4,1,6,7,3,10]);g.restore();
}
// 약과 붕대는 체력이 오른 동료에게만 건넨다. 아물며 감기는 앞면을 얇게 남겨 숫자를 가리지 않는다.
function dressings(g,v,b,from,d,small,big){
  var u=v.calmN?.48:sat(d/(big?.56:.48)),flow=sin(pi*u),k=out(u);
  if(!flow||u>=1)return;
  var i,h,w,x,y;
  for(i=0;i<b.heal.length&&i<(small?4:10);i++){
    h=b.heal[i];w=member(v,h.id);if(!w)continue;
    x=w.x*16+8;y=w.y*16+12;
    var wide=.63+.41*sat(h.n/(w.u.mhp*.28));
    if(!small){
      stroke(g,from.x,from.y,x,y,(big?12:-12)*from.s,6*flow*wide,big?jade:linen,big?mint:milk);
      var tip=out(u*1.4);
      oval(g,from.x+(x-from.x)*tip,from.y+(y-from.y)*tip,2.7*flow,2.7*flow,milk);
    }
    for(var j=-1;j<=1;j+=2){
      stroke(g,x-13,y-9*k+j*4,x+13,y-8*k-j*4,9,7*flow*wide,big?jade:linen,milk);
      stroke(g,x+12*j,y,x+15*j,y-19*k,j*8,5*flow,big?sky:jade,mint);
    }
  }
  for(i=0;i<b.clean.length&&i<9;i++){
    w=member(v,b.clean[i]);if(!w)continue;
    x=w.x*16+8;y=w.y*16+3;
    stroke(g,x-6,y,x+13*k,y-24*k,14,5*flow,blue,snow);
  }
  for(i=0;i<b.gauge.length&&i<9;i++){
    w=member(v,b.gauge[i]);if(!w)continue;
    y=w.y*16+21-7*k;x=w.x*16+8;
    stroke(g,x-13,y,x+13,y,8,5*flow,brass,milk);
  }
}
// 가방은 사람이 있는 높이의 반대쪽 빈 자리에서 연다. 각성 때는 그 자리가 압력을 보낸 출발점이다.
function station(w,v,a){
  var x=w.x*16+8,y=w.y*16+8,W=v.W/v.k,H=v.H/v.k;
  var side=x-v.cam.x-W/2,s=Math.abs(side)<8?a.s:side<0?1:-1,up=y-v.cam.y>H/2;
  var z=Math.min(1,W/139,H/125),w0=41*z;
  return {x:Math.max(v.cam.x+w0,Math.min(v.cam.x+W-w0,x+s*56*z)),
    y:Math.max(v.cam.y+(a.big?54:45)*z,Math.min(v.cam.y+H-32*z,y+(up?-29:37)*z)),s:s,z:z};
}
X.kind('pulsekit',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||!b||!v.onScreen(w.x,w.y))return;
  var from=station(w,v,a),small=M.compactCast(v),still=v.calmN,t=still?.41:v.gclk-a.at;
  var d=still?.12:v.gclk-b.at,age=a.end?d:0,fade=still?0:ramp((age-.34)/.37);
  if(fade>=1)return;
  var x=from.x,y=from.y,z=from.z,s=from.s;
  if(!p.L){
    if(!small){
      g.save();g.globalAlpha*=.45*(1-fade);
      oval(g,x,y+18*z,z*(a.big?28:39),z*7,ink);g.restore();
    }
    dressings(g,v,b,from,d,small,a.big);return;
  }
  place(g,x,y,0,z*(1-.57*fade));g.globalAlpha*=1-fade;
  if(a.big){
    // 첫 박자에 손등을 대고 다음 응급처치를 앞두고 들어 올린다. 마지막 박자에만 규모가 큰 충격이 퍼진다.
    var pull=still?.48:a.end?.33*sin(pi*sat(d/.39)):ramp(t/.68)*(1-ramp((t-a.last+.19)/.19));
    var q=still?.52:sin(pi*sat(d/(a.end?.53:.35)));
    g.scale(-s,1);
    oval(g,0,17,25+11*q,6+4*q,teal);oval(g,0,16,22+8*q,5+3*q,mint);oval(g,0,16,19+6*q,4+2*q,navy);
    for(var i=-1;i<=1;i+=2){
      stroke(g,6*i,18,i*(29+12*q),12-21*q,-12*i,q*(a.end?10:6),jade,snow);
      if(!small)stroke(g,16*i,18,i*34,19-14*q,-8*i,4*q,sky,mint);
    }
    // 보호막을 채운 뒤 손목을 반 바퀴 돌리고 엄지를 세워 답한다.
    var sign=still?0:ramp((age-.14)/.19);
    place(g,3-9*pull-3*sign,-4-15*pull-8*fade,.22+.46*pull-1.81*sign,1.23+.17*q-.13*pull);
    glove(g,sign,small);g.restore();
  }else{
    var spring=still?0:sin(pi*sat(t/.33));
    place(g,0,-8*spring,-.12*spring,.78+.17*out(t/.22));bag(g,t,age,small);g.restore();
  }
  g.restore();
}});
M.solo.leorio={floor:1,delay:.02,span:.83,
  draw:function(g,p,t,v){
    var a=p.kit;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<9;i++){
      var w=member(v,a.party[i]),r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+14,s=w.x===a.source.x?a.s:w.x<a.source.x?-1:1;
      var u=sat(1.16*t-.02*i),lift=out(u*4)*(1-ramp((u-.61)/.39));
      if(!lift)continue;
      var offset=s*(13+10*lift);
      stroke(g,x,y,x+offset,y-2,6,7*lift,jade,mint);
      place(g,x+offset,y-15*lift,0,lift*(.49+.18*sat(r.shd.p/r.full)));
      g.scale(s,-1);glove(g,ramp((u-.21)/.26),true);g.restore();
    }
  }
};
})(DS);
