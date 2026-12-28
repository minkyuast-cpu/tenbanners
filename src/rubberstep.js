// 기영이. 돌아서 달아나도 신 한 짝은 방금 밟은 자리에서 튕겨 발을 따라온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#111126',rim='#fff7d5',gum='#29273e',blue='#676d95',milk='#fffefa',
    brown='#72331f',orange='#ff9221',gold='#ffdc25',lemon='#fff988';
function read(c,ev,i){
  var v=c.V,a=c.rubber,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,ids,feet);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(!e.last)continue;
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st','slow',skid);a.slow.push(h.id);
    }
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!e.last){
    c.sfx('step');if(a.taps.length===3)c.sfx('whirl');
    if(b.hits.length)c.shake(.09);
    return;
  }
  if(a.calls.length)c.sfx('taunt');
  if(!b.hits.length)return;
  c.boom(a.big?'slam':'punch').shake(a.big?.4:.29).stop(a.big?.075:.055);
  if(c.calm)return;
  for(var j=0;j<b.hits.length;j++){
    var k=b.hits[j];
    c.spray((k.x-8)/16,(k.y-8)/16,[gold,milk,a.big?orange:blue],M.compact(v)?2:6,-pi/2,2.4,
      {spd:53,up:18,life:.51,grav:118,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kiyoung',big),{guest:'kiyoung',tier:big?5:4,own:1,
    motion:big?'세 발 구르고 바나나 껍질에 쭉 미끄러지기':'고무신 한 짝을 차올려 다시 신기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(gold).sfx('leap');
      var o=c.e.from||[c.ux,c.uy],t=c.tiles,last=t[t.length-1]||o;
      var a=M.bindCast(c,'rubber',read,{big:big,owner:c.u,ang:c.ang,face:c.dx<0?-1:1,
        x:o[0]*16+8,y:o[1]*16+12,dx:(last[0]-o[0])*16,dy:(last[1]-o[1])*16,
        times:M.beatTimes(c.S),taps:[],calls:[],push:[],slow:[]});
      M.windup(c,'back',a.times[0],3);
      if(!c.on&&!t.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.light(c.ux,c.uy,34,gold,.47,.37);
      c.fx('rubberTrail',{a:a,dur:c.e.dur+.89});
      c.fx('rubberKick',{a:a,dur:c.e.dur+.81});
    },cancel:M.cancelCast
  });
});
// 앞코를 세워도 밑창과 뒤축이 갈라지지 않게 한 곡선으로 휜다.
function shoe(g,bend,big,small){
  var h=8*bend,k=3*bend;
  g.beginPath();g.moveTo(-19,-11-h);
  g.quadraticCurveTo(-8,-7-h,2,-12-k);
  g.bezierCurveTo(9,-15-k,16,-8,23,-15);
  g.quadraticCurveTo(23,0,11,1);
  g.quadraticCurveTo(-8,4-h,-18,-h);
  g.quadraticCurveTo(-22,-4-h,-19,-11-h);g.closePath();
  g.lineWidth=2.7;g.strokeStyle=big?lemon:rim;g.stroke();g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-18,-8-h);g.quadraticCurveTo(-7,-6-h,2,-11-k);
  g.bezierCurveTo(10,-14-k,14,-7,21,-12);g.quadraticCurveTo(18,-1,8,-2-k);
  g.quadraticCurveTo(-6,-h,-18,-4-h);g.fillStyle=gum;g.fill();
  stroke(g,-17,-2-h,19,-5,6,big?3:2,big?orange:blue,big?gold:rim);
  oval(g,-6,-8.6-h*.75,10,3.9,blue);oval(g,-6,-8.4-h*.75,8.6,2.8,rim);
  if(!small){
    stroke(g,-14,-8-h,2,-9-k,-3,2,blue,ink);
    stroke(g,4,-10-k,20,-11,5,4,blue,milk);
    oval(g,7,-9.5-k,2,1,milk);
    for(var i=0;i<4;i++){g.fillStyle=ink;g.fillRect(1+4*i,-.9-i*.5,1.4,1.9);}
  }
}
// 세 번째 발에서 벗겨진 껍질은 꼭지를 축으로 벌어져 바닥에 깔린다.
function peel(g,open){
  var d=17+4*open,h=10-9*open;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(8,-3,d,-h);
    g.quadraticCurveTo(d-2,8,0,4);g.closePath();
    g.lineWidth=2;g.strokeStyle=brown;g.stroke();g.fillStyle=gold;g.fill();
    stroke(g,0,1,d,-h,5,3,orange,lemon);g.restore();
  }
  g.save();g.scale(.44+.56*open,.18+.82*open);
  poly(g,brown,[-5,1,-3,-10,2,-14,6,-13,4,-9,4,2,9,8,1,10,-6,6]);
  poly(g,gold,[-4,1,-2,-9,3,-10,2,-4,3,2,7,7,1,8,-5,5]);
  poly(g,lemon,[-3,1,-1,-8,1,-8,0,1,4,7]);g.restore();
}
function fruit(g){
  g.beginPath();g.moveTo(-18,-12);g.bezierCurveTo(-10,1,8,1,20,-10);
  g.bezierCurveTo(14,15,-15,13,-20,-8);g.closePath();
  g.lineWidth=2.5;g.strokeStyle=brown;g.stroke();g.fillStyle=gold;g.fill();
  stroke(g,-18,-9,19,-9,25,6,orange,lemon);
  poly(g,brown,[-19,-8,-23,-15,-19,-17,-16,-10]);oval(g,20,-10,2,2,brown);
}
// 세 번의 짧은 보폭 뒤 마지막 긴 체공. 사건이 오기 전에는 내리찍지 않는다.
function distance(a,t){
  if(a.end)return 1;
  if(!a.big)return sat(t/a.times[0]);
  if(t<a.times[2])return .62*t/a.times[2];
  return .62+.38*sat((t-a.times[2])/(a.times[3]-a.times[2]));
}
X.kind('rubberTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>=.83||still&&a.end)return;
  var r=Math.hypot(a.dx,a.dy),q=still?.63:distance(a,v.gclk-a.at);
  place(g,a.x,a.y,a.ang,1);g.globalAlpha*=.86*(1-ramp((d-.29)/.53));
  var n=small?4:7;
  for(var i=0;i<n;i++){
    var t=(i+.4)/n;if(t>q)break;
    var s=i%2?-1:1,x=r*t,y=s*6;
    place(g,x,y,.13*s,.85);
    oval(g,2,0,4.7,3,ink);oval(g,-4,0,2,2.4,ink);
    stroke(g,-3,2,6,-1,2,2,orange,rim);
    if(!small){
      var drift=sat(q-t+d*2);
      g.globalAlpha*=1-drift;
      oval(g,-10-drift*7,10*s*drift,4+drift*4,3+drift*3,rim);
    }
    g.restore();
  }
  if(!still&&a.end){
    var k=out(d/.21);
    for(i=-1;i<=1;i+=2)stroke(g,r-34,i*4,r+14*k,i*9,4*i,6,ink,a.big?gold:rim);
  }
  g.restore();
  if(d<.36)for(i=0;i<a.push.length;i++){
    var h=a.push[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var u=out((d+.01)/.21);
    stroke(g,h.x,h.y,h.x+h.dx*u,h.y+h.dy*u,4,7*(1-d/.36),orange,lemon);
  }
}});
function contact(g,a,b,v){
  var t=(v.gclk-b.at)/(a.end?.29:.105);if(t>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,a.ang+.66*a.taps.length,(1-t)*(a.end?1.13:.74));
    poly(g,ink,[-13,3,-5,-1,-4,-10,2,-4,12,-7,6,1,8,10,1,5,-6,9,-5,4]);
    poly(g,gold,[-10,2,-3,-1,-4,-8,2,-3,10,-6,4,1,6,8,1,3,-5,8,-3,3]);
    poly(g,milk,[-4,2,1,-4,4,2,-1,4]);g.restore();
  }
}
X.kind('rubberKick',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,small=M.compact(v),still=v.calmN;
  if(d>=.77||still&&a.end)return;
  var q=still?.45:distance(a,t),x=a.x+a.dx*q,y=a.y+a.dy*q;
  var send=a.big?sat((q-.62)/.38):q,hop=sin(pi*send);
  var back=ramp((d-.08)/.68),arc=sin(pi*back);
  if(!still&&a.taps.length)contact(g,a,a.taps[a.taps.length-1],v);
  if(a.big){
    var open=still?0:ramp((send-.32)/.55),h=still?0:sin(pi*sat(q/.62)*3);
    // 껍질이 먼저 닿고 신이 그 위를 미끄러진다. 땅에 닿은 다음에는 신과 함께 돌지 않는다.
    var fall=out(open*.93),high=39+5*Math.abs(h)+13*hop;
    place(g,x-4*a.face*fall,y-high*(1-fall)+12*fall,a.face*(-.23+2.4*send)*(1-ramp((send-.34)/.52)),1.22+.12*hop);
    g.globalAlpha*=1-ramp((d-.09)/.29);
    if(open)peel(g,open);
    if(open<.28){g.globalAlpha*=1-ramp(open/.28);fruit(g);}
    g.restore();
  }
  // 한쪽은 뒤로 접히고 한쪽은 앞으로 튀어나와 빈 발을 찾아간다.
  for(var i=0;i<2;i++){
    var s=i?1:-1,z=(a.big?Math.min(q/.62,1)*1.5:q*.5)+i*.5;
    var lift=Math.max(0,sin(z*2*pi))*(1-back),stride=-Math.cos(z*2*pi)*12*(1-back);
    var glide=sin(pi*out(d/.34))*(i?15:-8);
    var px=x+(a.dx?a.face*(stride+glide):s*12),py=y+(a.dy?Math.sign(a.dy)*(stride+glide):s*6);
    px+=(w.x*16+8+s*3-px)*back;py+=(w.y*16+15-py)*back;
    var up=lift*13+(a.big?hop*18:0)+arc*(i?43:8);
    var spin=still?0:i?back*2*pi:-.55*arc;
    var bend=still?.23:.76*lift+sin(pi*sat(d/.23))-.25*arc;
    var scale=(i?1:.79)*(a.big?1.1:1.06)*(1-.83*back);
    place(g,px,py-up,0,scale);
    g.globalAlpha*=1-ramp((back-.82)/.18);
    if(!small&&q>0&&back<.1)
      stroke(g,-46*Math.cos(a.ang),-46*sin(a.ang)-8,0,-2,s*10,7,orange,rim);
    g.scale(a.face,1);g.rotate(spin-.33*lift-.2*hop);
    shoe(g,bend,a.big,small);g.restore();
  }
}});
function walk(w,v,step){
  if(v.calmN||!step||w.t>=1)return 0;
  return (step===1?1:-1)*Math.abs(sin(2*pi*w.t));
}
// 도발 중 발을 내딛을 때마다 고무창이 휘고 평타에서는 앞코를 상대 쪽으로 차올린다.
function feet(g,a,w,v,front,name,pose,step){
  var stride=walk(w,v,step),s=front?1:-1,l=!v.calmN&&w.lunge;
  var kick=l&&front?sin(pi*sat(l.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var dir=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var hop=Math.max(0,s*stride);
  place(g,s*(2+stride*2)+(front?6*kick*Math.cos(dir):-hit),-.3-2*hop-hit+kick*(5*sin(dir)-4),
    dir*kick-.5*kick+.29*hop,.22+.16*kick);
  if(kick&&!M.compact(v))stroke(g,-35,11,15,0,18,9*kick,orange,lemon);
  shoe(g,hop+.8*kick-hit*.37,a.big,true);g.restore();
}
function skid(g,a,w,v,front,name,pose,step){
  var s=walk(w,v,step),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  // 느린 적이 공격할 때는 발부터 앞으로 쭉 빠진다.
  var l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var dir=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  place(g,-1+s*2+3*k*Math.cos(dir),-.5-2*hit+2*k*sin(dir),s*.24+hit*.48+dir*k,.32+.06*hit+.09*k);
  if(k&&!M.compact(v))stroke(g,-33,5,8,-1,3,6*k,a.big?orange:blue,rim);
  if(a.big)peel(g,1-.38*Math.abs(s));
  else{
    poly(g,ink,[-21,-2,-10,-4,-4,-2,9,-6,21,-3,17,3,6,6,-18,4]);
    for(var j=-1;j<=1;j++)stroke(g,-18,j*3,18,j*3,1,3,blue,rim);
  }
  g.restore();
}
M.solo.kiyoung={floor:1,delay:.07,span:.52,
  scene:function(g,p){
    var a=p.rubber;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y,a.ang,1);
    stroke(g,-23,3,0,-3,-6,5,gold,rim);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rubber;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var q=ramp(t),s=i%2?1:-1,h=sin(pi*q);
      var x=a.x+a.dx,y=a.y+a.dy;
      place(g,x+(w.x*16+8-x)*q+s*13*h,y+(w.y*16+15-y)*q-(24+4*i)*h,s*2*pi*q,.8-.48*q);
      stroke(g,-16,0,10,-3,15,12,orange,gold);stroke(g,-12,2,8,-1,8,4,lemon,milk);
      g.restore();
    }
  }
};
})(DS);
