// 자전거. 앞바퀴가 먼저 닿고 뒷바퀴가 들렸다 내려온다. 바퀴를 빼서 팔 앞으로 받친다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,sat=D.stellar.brush.sat;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var tire='#151627',slate='#393849',chrome='#a5c5d5',white='#fffde3',green='#058779',mint='#61ffce';
var rust='#872d22',orange='#ff571a',gold='#ffbf29',sun='#fff397',brick='#a86f45';
function read(c,ev,i){
  var v=c.V,a=c.freewheel,e=ev[i],ids=e.ids||[],h={at:v.gclk,hits:[]};
  a.steps.push(h);
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    var w=v.vu[k.id];
    if(w&&!w.gone&&!w.u.veil&&ids.indexOf(k.id)>=0){
      if(k.t==='hit'&&k.by===a.id&&k.type!=='reflect'&&k.v>0)h.hits.push({id:k.id,x:w.x*16+8,y:w.y*16+10});
      // 벽에 막혀도 밀림 사건은 온다. 한 칸 움직였을 때만 그 자리에 바퀴 자국을 낸다.
      if(k.t==='knock'&&!k.pull&&(w.tx!==k.x||w.ty!==k.y))
        a.pushed.push({id:k.id,x:w.tx*16+8,y:w.ty*16+14,toX:k.x*16+8,toY:k.y*16+14});
    }
    if(!e.last||k.id!==a.id)continue;
    if(k.t==='buff'&&k.s==='shd'&&k.p>0&&c.u.buffs.shd&&Math.round(c.u.buffs.shd.mx)===k.p){
      a.shd=c.u.buffs.shd;a.full=a.shd.p;
      M.wear(c,'shd',brace);
    }
    if(k.t==='taunt'&&k.sk&&!k.g&&k.ids)a.called=k.ids.slice();
    if(k.t==='leap'&&k.dash)a.land=[k.x*16+8,k.y*16+8];
  }
  if(e.last){
    a.end=h;
    if(!a.land)a.land=[a.x,a.y];
    if(a.shd)c.sfx('shieldUp');
    if(h.hits.length)c.boom('slam').shake(a.big?.38:.26).stop(a.big?.066:.045);
  }else if(h.hits.length&&a.sound!==h.at){
    c.sfx(a.steps.length===1?'charge':'guard').shake(.13);a.sound=h.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mumen',big),{guest:'mumen',tier:big?5:4,own:1,
    motion:big?'앞바퀴로 찍고 뒷바퀴로 쳐서 밀어내기':'힘껏 달려 부딪치고 바퀴를 방패로 쓰기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.83:.66).castPose(big?mint:sun).sfx('coin');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var dx=to[0]-f[0],dy=to[1]-f[1],s=dx?Math.sign(dx):c.u.face<0?-1:1;
      var a=M.bindCast(c,'freewheel',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,s:s,
        ang:Math.atan2(dy,Math.abs(dx)),len:Math.hypot(dx,dy)*16,times:M.beatTimes(c.S),
        steps:[],pushed:[],called:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('tread',{a:a,dur:c.e.dur+.84});
        c.fx('chainring',{a:a,dur:c.e.dur+.76});
      }
    },cancel:M.cancelCast
  });
});
function arc(g,r,w,c,s,l){
  g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.arc(0,0,r,s,s+l);g.stroke();
}
function bar(g,x,y,tx,ty,w,c){
  g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(tx,ty);g.stroke();
}
// 회전하는 반사판과 금속에 반사된 빛을 따로 그린다.
function wheel(g,r,big,small,charge){
  var edge=big?mint:gold;
  if(charge){
    oval(g,0,0,9,9,big?green:rust);
    arc(g,13,3.5,tire,-pi*charge,2*pi*charge);
    arc(g,13,2,edge,-pi*charge,2*pi*charge);
  }
  g.save();g.rotate(r);g.beginPath();
  for(var i=0;i<(small?3:5);i++){
    var t=i*pi/(small?3:5),x=cos(t)*8,y=sin(t)*8;
    g.moveTo(-x,-y);g.lineTo(x,y);
  }
  g.lineWidth=small?1.7:1;g.strokeStyle=white;g.stroke();
  arc(g,9,5,tire,0,2*pi);arc(g,7.8,1.45,edge,0,2*pi);
  for(i=0;i<2;i++){
    g.rotate(pi);arc(g,9.9,1.6,slate,.1,1.5);arc(g,9.6,1.5,white,.25,.47);
    if(!small){arc(g,6,2,orange,1,.53);arc(g,9.7,1.5,edge,2.2,.44);}
  }
  g.restore();
  arc(g,11,.95,chrome,3.65,.94);
  oval(g,0,0,3,3,tire);oval(g,0,0,2,2,edge);oval(g,-.4,-.6,.9,.9,white);
}
function tube(g,x,y,tx,ty,c,h){
  bar(g,x,y,tx,ty,4.6,tire);bar(g,x,y,tx,ty,2.8,c);bar(g,x,y-.65,tx,ty-.65,.95,h);
}
function chassis(g,r,big,small){
  var color=big?green:orange,light=big?mint:sun;
  g.save();g.translate(-30,0);wheel(g,r,big,small);g.restore();
  g.lineCap='round';
  tube(g,-30,0,-19,-13,color,light);
  tube(g,-19,-13,-4,-14,color,light);
  tube(g,-4,-14,-16,1,color,light);
  tube(g,-16,1,-21,-17,color,light);
  bar(g,-30,0,-16,1,3.5,tire);bar(g,-30,-1,-16,0,1,chrome);
  // 차체의 작은 톱니보다 페달이 더 천천히 돈다.
  oval(g,-16,1,4.2,4.2,tire);oval(g,-16,1,3,3,gold);
  var x=-16+4*cos(r*.55),y=1+4*sin(r*.55);
  bar(g,-16,1,x,y,2,slate);bar(g,x-2,y,x+2,y,2.6,tire);bar(g,x-2,y-1,x+2,y-1,1.2,white);
  tube(g,0,0,-6,-19,chrome,white);
  poly(g,tire,[-27,-20,-17,-19,-14,-16,-24,-15,-27,-17]);
  poly(g,rust,[-26,-19,-18,-18,-16,-17,-24,-16]);
  bar(g,-7,-19,0,-21,4,tire);bar(g,-6,-19,0,-21,1.4,chrome);
  poly(g,tire,[-5,-16,-2,-18,2,-18,2,-12,-2,-12]);
  poly(g,gold,[-4,-16,1,-17,1,-13,-3,-14]);bar(g,1,-16,1,-14,2,white);
  if(!small){
    poly(g,tire,[-39,-9,-33,-13,-26,-13,-22,-10,-29,-11,-34,-10,-39,-5]);
    bar(g,-35,-11,-29,-12,1.6,light);
    poly(g,orange,[-38,-12,-34,-12,-35,-9,-39,-9]);
    poly(g,sun,[-19,-12,-11,-12,-15,-9,-17,-9]);
  }
}
function track(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);g.rotate(a.ang);
}
// 첫 타에 앞바퀴가 닿는다. 앞브레이크를 잡으면 바퀴 축을 중심으로 차체 뒤가 들린다.
function phase(a,v){
  var n=a.steps.length,t=v.gclk-a.at,last=a.end,start=n?a.times[n-1]:0;
  var q=last?1:v.calmN?.62:sat((t-start)/(a.times[n]-start));
  var swing=v.calmN?0:sin(pi*q),z=M.compact(v)?.6:.76;
  var x=n?a.len-(a.big?5:14)*swing:13+(a.len-13)*q*q;
  var turn=n?(n===1?(a.big?.68:.34):-.29)*swing:a.big?-.48*swing:0;
  return {x:x,z:z,r:v.calmN?0:x/(11*z),turn:turn,y:14-(11-30*Math.min(0,sin(turn)))*z};
}
X.kind('tread',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=phase(a,v),d=a.end?v.gclk-a.end.at:0;
  if(d>.77)return;
  track(g,a);g.globalAlpha*=1-ramp((d-.23)/.53);
  for(var x=0;x<b.x-3;x+=5){
    poly(g,tire,[x,13,x+3,13,x+5,16,x+2,16]);
    if(!M.compact(v))bar(g,x,12,x+2,12,1,brick);
  }
  if(!a.end)oval(g,b.x-12,14,20,1.8,tire);
  if(!M.compact(v))for(var j=0;j<5;j++){
    var q=(j*.2+(v.gclk-a.at)*2.9)%1;
    place(g,b.x-23-31*q,13-13*sin(pi*q)*(j%2?.44:.75),-q*4,1-q);
    poly(g,tire,[-4,-2,1,-3,4,1,1,3,-3,1]);
    poly(g,brick,[-3,-1,1,-2,3,1,-2,1]);g.restore();
  }
  g.restore();
}});
function spark(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,tire,[0,-1,.24,-.3,.78,-.5,.4,.12,1,.42,.19,.4,-.19,1,-.27,.28,-1,.16,-.27,-.15]);
  poly(g,gold,[0,-.78,.18,-.2,.57,-.32,.28,.13,.7,.34,.12,.27,-.16,.72,-.17,.21,-.74,.12,-.2,-.12]);
  poly(g,white,[0,-.5,.17,0,.42,.2,0,.19,-.13,.48,-.22,0]);g.restore();
}
function impact(g,a,v,d){
  var n=a.steps.length,h=a.steps[n-1],small=M.compact(v),i;
  if(!h)return;
  var q=v.calmN?.23:sat((v.gclk-h.at)/(a.end?.35:.22));
  if(q<1)for(i=0;i<h.hits.length;i++){
    var z=h.hits[i];
    place(g,z.x,z.y,0,(small?.61:1)*(1-q*.7));
    g.scale(a.s,1);g.rotate(a.ang);g.globalAlpha*=1-q*q;
    spark(g,3+6*q,-6*q,a.end?11:8);
    if(!small)stroke(g,0,2,13+12*q,-11-10*q,0,3,orange,sun);
    g.restore();
  }
  if(!a.end||d>.66)return;
  var k=v.calmN?.55:out(d/.32);
  g.save();g.globalAlpha*=1-ramp((d-.31)/.35);
  for(i=0;i<a.pushed.length;i++){
    var m=a.pushed[i];
    stroke(g,m.x,m.y,m.x+(m.toX-m.x)*k,m.y+(m.toY-m.y)*k,0,7,green,mint);
  }
  for(i=0;i<a.called.length;i++){
    var w=v.vu[a.called[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,16*w.x+8,16*w.y+16,0,small?.65:.85);
    g.rotate(.25*sin(pi*k));
    poly(g,tire,[-6,2,-4,-1,-3,-4,0,-6,3,-4,4,-1,6,2,1,2,0,4,-2,2]);
    poly(g,orange,[-4,1,-2,-3,0,-4,2,-3,4,1]);
    g.fillStyle=sun;g.fillRect(-2,-2,2,2);g.fillRect(-1,1,2,1.6);g.restore();
  }
  g.restore();
}
X.kind('chainring',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=phase(a,v),small=M.compact(v),d=a.end?v.gclk-a.end.at:0;
  var k=a.end?(v.calmN?1:ramp(d/.34)):0;
  if(k<1){
    track(g,a);
    place(g,b.x-15*k,b.y+5*k,b.turn+.45*k,b.z*(1-.27*k));
    g.globalAlpha*=1-k;
    if(!small){
      var len=a.steps.length?19:42;
      stroke(g,-30,0,-30-len,-4,1,4,a.big?green:rust,a.big?mint:sun);
      if(!a.steps.length){
        poly(g,'#ffda5a55',[0,-17,21,-22,21,-9,0,-13]);
        stroke(g,0,-15,19,-15,0,3,gold,white);
      }
      stroke(g,-27,-10,-27-len*.6,-12,1,2,chrome,white);
    }
    chassis(g,b.r,a.big,small);
    g.restore();g.restore();
    // 앞바퀴가 앞으로 한 번 더 튀고 착지한 몸으로 되돌아온다.
    var x=a.x+a.s*(b.x*cos(a.ang)-b.y*sin(a.ang)),y=a.y+b.x*sin(a.ang)+b.y*cos(a.ang);
    x+=k*((a.land?a.land[0]:a.x)+a.s*7-x);y+=k*((a.land?a.land[1]:a.y)-y);
    place(g,x+a.s*20*sin(pi*k),y-14*sin(pi*k),0,b.z-.27*k);
    g.scale(a.s,1);g.globalAlpha*=1-k*k;
    wheel(g,b.r+k*7,a.big,small);g.restore();
  }
  impact(g,a,v,d);
}});
// 보호막을 깎는 타격은 체력 피격을 남기지 않는다. 남은 양으로 테를 줄이고 닿은 순간에만 불꽃을 튀긴다.
function brace(g,a,w,v,front){
  if(!front)return;
  var still=v.calmN;
  var hit=!still&&w.react&&w.react.kind==='block'&&w.react;
  var block=hit?1-ramp((v.time-hit.at)/.26):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,j=!still&&w.lunge?sin(pi*w.lunge.t):0;
  var t=still?1:out((v.gclk-a.end.at)/.35);
  var angle=block?Math.atan2(-hit.y,-hit.x*(w.u.face<0?-1:1)):0;
  place(g,0,-5,angle*block,1);
  place(g,7+2*block+3*j,-step,0,.43+.11*block);
  g.scale(.8-.34*step+.16*j,1);g.globalAlpha*=.38+.62*t;
  wheel(g,step*2+block*1.4+j,a.big,true,a.shd.p/a.full);
  if(block)spark(g,12,0,12*block);
  g.restore();g.restore();
}
M.solo.mumen={floor:1,delay:.16,span:.84,
  scene:function(g,p){
    var a=p.freewheel;if(!a||a.cut||a.end)return;
    track(g,a);stroke(g,0,15,a.len,15,0,2,brick,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.freewheel,w=a&&v.vu[a.id];
    if(!a||a.cut||!a.end||!a.shd||!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==a.shd||a.shd.t<=0||a.shd.p<=0)return;
    // 방패로 바뀐 앞바퀴의 바깥쪽에만 흙받이가 차례로 물린다. 축과 얼굴을 가리지 않는다.
    var fold=ramp((t-.5)/.5),side=w.u.face<0?-1:1;
    place(g,w.x*16+8+7*side,w.y*16+11,0,1);
    g.scale(side,1);g.globalAlpha*=1-fold*fold;
    for(var i=0;i<5;i++){
      var lock=out((t-i*.043)/.32),r=7+4*(1-lock)-fold,ang=(i-2)*.49-.3*(1-lock);
      if(lock<=0)continue;
      place(g,0,0,ang,1);g.translate(r,0);g.globalAlpha*=lock;
      poly(g,tire,[-1,-1.6,1,-2,3,-1,2,1.5,-1,2]);
      poly(g,i===2?gold:chrome,[0,-1.4,1,-1.6,2,-.9,1,1.1,-.5,1.3]);
      if(lock>.82)stroke(g,1,-1,1.5,.5,0,.85,green,mint);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
