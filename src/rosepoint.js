// 금바늘 한 쌍이 마주치며 장미의 겹을 연다. 찌른 자리, 방어가 깎인 사람, 순간이동한 자리를 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#1f1128',velvet='#43102e',wine='#8b1231',scarlet='#d51a3c',rose='#ff3856',pink='#ff8192',pale='#ffc5b7',
    brass='#a85324',gold='#ffbf34',sun='#ffec97',white='#fffbe0',leaf='#28846b',jade='#9fe077';
function read(c,events,i){
  var e=events[i],a=c.rose,v=c.V,b={at:v.gclk,hits:[],x:0,y:0},seen=Object.create(null);
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.blink={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.quick.push(h.id);
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.series===c.qid&&h.by===a.id&&!w.u.veil){
      var x=w.x*16+8,y=w.y*16+8;
      b.hits.push({id:h.id,x:x,y:y});b.x+=x;b.y+=y;
    }
    if(e.last&&!seen[h.id]&&h.t==='buff'&&h.s==='def'&&h.p<0&&!w.u.dead){
      seen[h.id]=true;
      var z=w.u.buffs.def;
      if(z&&z.p===h.p&&z.t>0&&M.lastBuff(events,i)){
        M.clasp(c,w,'buffs','def',thorn);a.torn.push(h.id);
      }
    }
  }
  var n=b.hits.length;if(!n)return;
  b.x/=n;b.y/=n;
  if(e.last){
    c.boom('slash').shake(a.big?.4:.26).stop(a.big?.08:.06);
    if(!v.calmN){
      c.flash(pink,a.big?.09:.06).light(b.x/16-.5,b.y/16-.5,44,rose,.75,.5);
      if(a.big)c.wash(scarlet,.1,.8);
    }
  }else if(e.t==='beat')c.sfx('arrow').shake(.12);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yor',big),{guest:'yor',own:1,tier:big?5:4,
    motion:big?'금바늘로 장미를 수놓고 꽃잎 거두기':'금바늘 두 자루를 돌려 장미 피우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.52).castPose(pink).sfx('whirl');
      var q=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'rose',read,{big:big,s:c.u.face<0?-1:1,x:q[0]*16+8,y:q[1]*16+8,
        span:c.e.dur,source:c.v,plan:M.beatTimes(c.S),taps:[],quick:[],torn:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('roseVines',{a:a,dur:a.span+1.14});
        c.fx('roseThrust',{a:a,dur:a.span+1.16});
      }
    },cancel:M.cancelCast
  });
});
// 방어가 깎인 동안만 견갑에 가시가 박혀 있다. 걸음마다 이파리가 들리고 피격 때 두 조각이 벌어진다.
function thorn(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:step===1?1:step===2?-1:0,l=!v.calmN&&w.lunge,h=l?sin(l.t*pi):0;
  var hit=v.calmN?0:pose==='hit'?1:w.hit&&w.hit.t>0?sin(w.hit.t*pi):0;
  place(g,-4.1-2*h,-6+k*.8,-.28+k*.2-.35*h,.83);
  poly(g,ink,[-3,-3,4,-3,5,2,0,6,-4,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(hit,0);
    poly(g,brass,[0,-2,3,-2,3,2,.4,5,1,1]);
    poly(g,sun,[0,-2,3,-2,3,1,2,-1,.8,2]);
    g.restore();
  }
  poly(g,scarlet,[-5,-5,-1,-1,4,-1,2,2,0,2,-5,0]);
  poly(g,pink,[-5,-5,1,0,-3,-1]);
  poly(g,a.big?jade:leaf,[-3,0,-7,2-k,-4,3,-1,1]);g.restore();
}
function pin(g,x,y,r,k,small){
  place(g,x,y,r,k);
  poly(g,ink,[-4,-3,5,-3,26,-1.7,34,0,26,1.7,5,3,-4,3]);
  poly(g,gold,[-3,-2,5,-2,26,-1,33,0,26,1,5,2,-3,2]);
  poly(g,white,[0,-1.7,26,-1,33,0,7,0]);
  poly(g,brass,[3,0,24,.4,3,2]);
  oval(g,-4,0,6,5.4,ink);oval(g,-4,0,5,4.4,gold);oval(g,-4,0,3.2,2.8,ink);
  if(!small){
    poly(g,ink,[-1,0,3,-5,10,0,3,5]);poly(g,scarlet,[0,0,3,-4,8,0,3,4]);
    poly(g,pale,[0,0,3,-4,5,-1]);poly(g,white,[-8,-2,-5,-4,-2,-3,-5,-2]);
  }
  g.restore();
}
// 꽃잎의 가장자리는 접힌 밝은 면과 짙은 안쪽 면으로 나눈다.
function petal(g,k,base,light,small){
  place(g,0,0,0,k);
  poly(g,velvet,[-5,2,-7,-3,-3,-9,2,-12,6,-11,10,-7,8,-2,4,3,-1,4]);
  poly(g,base,[-4,2,-6,-3,-2,-9,2,-11,6,-10,9,-7,7,-2,4,2,-1,3]);
  poly(g,light,[-5,-4,-2,-9,2,-11,6,-10,9,-7,4,-8,0,-7]);
  if(!small&&base!==pale)poly(g,pale,[1,-9,3,-10,6,-9,3,-9]);
  g.restore();
}
function seed(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,wine,[-4,0,-3,-3,2,-4,5,0,1,3,-3,3]);
  poly(g,rose,[-4,0,-3,-3,2,-4,5,0,0,1]);
  poly(g,pink,[-3,-1,-2,-3,2,-4,3,-2]);g.restore();
}
var petals=[wine,'#b20e32',scarlet,rose,pink,pale,white];
function bloom(g,x,y,d,big,small,still){
  var t=still?.5:out(d/.38),f=still?1:1-ramp((d-.51)/.43);
  if(f<=0)return;
  place(g,x,y-4-5*t,.12+.28*t,(big?2.95:2.18)*(.32+.68*t)*(.72+.28*f)*(small?.7:1));
  g.scale(1,.81);g.globalAlpha*=f;
  var L=small?3:big?6:4;
  for(var i=0;i<L;i++){
    var u=still?1:out((d-.024*i+.06)/.37),r=1-i/L*.83;
    if(!u)continue;
    var n=i<2?6:i<4?5:3,col=Math.floor(i*5/(L-1));
    for(var j=0;j<n;j++){
      var angle=j*pi*2/n+i*.71+u*(i%2?.52:-.51);
      place(g,sin(angle)*r*u*4,-cos(angle)*r*u*4-i*.53,angle,r*u);
      petal(g,1,petals[col],petals[col+1],small);g.restore();
    }
  }
  g.restore();
}
// 같은 면은 한 번에 채운다. 줄기마다 아홉 토막을 따로 칠하면 개화 순간에 그림 수가 몰린다.
function vine(g,t,rot,small){
  g.beginPath();g.moveTo(0,0);
  for(var j=1;j<=9;j++){
    var q=t*j/9,b=rot+q*1.62,r=10+q*58;
    g.lineTo(cos(b)*r,sin(b)*r*.58-sin(q*pi)*8);
  }
  g.lineWidth=4.1;g.strokeStyle=ink;g.stroke();g.lineWidth=2.1;g.strokeStyle=leaf;g.stroke();
  for(var k=0;k<(small?1:2);k++){
    g.beginPath();
    for(j=2;j<=9;j+=2){
      q=t*j/9;b=rot+q*1.62;r=10+q*58;
      place(g,cos(b)*r,sin(b)*r*.58-sin(q*pi)*8,b+.95,t);
      g.moveTo(-3,0);
      if(k){g.lineTo(3,8);g.lineTo(10,9);g.lineTo(7,3);}
      else{g.lineTo(5,-13);g.lineTo(3,0);}
      g.closePath();g.restore();
    }
    g.lineWidth=1.5;g.strokeStyle=ink;g.stroke();g.fillStyle=k?jade:sun;g.fill();
  }
}
X.kind('roseVines',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end;if(!M.visibleCaster(v,a))return;
  if(!M.compact(v))orbit(g,a,v.gclk-a.at,false,false,true);
  if(!b||!b.hits.length)return;
  var d=v.gclk-b.at;if(d>=.92)return;
  var small=M.compact(v),t=v.calmN?.55:out((d+.045)/.35),n=small?3:a.big?6:4;
  place(g,b.x,b.y+5,0,(a.big?1:.75)*(small?.72:1));
  g.globalAlpha*=1-ramp((d-.55)/.37);
  oval(g,0,0,52*t,22*t,'rgba(96,0,44,.39)');
  for(var j=0;j<n;j++)vine(g,t,.23+2*pi*j/n,small);
  g.restore();
}});
// 손에서 풀린 두 자루가 처음 맞은 적에게 건너간다. 가속할수록 바늘귀가 좁은 궤도를 그린다.
function orbit(g,a,t,still,small,shadow){
  var n=a.taps.length,b=n?a.taps[n-1]:null,d=a.end?t+a.at-a.end.at:0;
  if(d>.18)return;
  var q=still?.4:sat(t/a.span),r=still?.1:pi*(q+q*q)*1.31;
  var x=a.x,y=a.y,k=still?.63:out((t+.04)/.16);
  if(b&&b.hits.length&&!still){
    var u=out((t-a.plan[0]+.04)/.18);
    x+=(b.x-x)*u;y+=(b.y-y)*u;
  }
  var scale=(a.big?1.02:.96)*(.86+.14*k)*(1-.13*q);
  if(shadow){
    place(g,x,y-2,0,scale);g.scale(a.s,1);
    g.globalAlpha*=1-ramp(d/.11);
    D.ultfx.roseShadow(g,cos(r));g.restore();return;
  }
  place(g,x,y-2-33*scale,0,(small?.72:1)*scale);
  g.scale(a.s,1);g.globalAlpha*=1-ramp(d/.18);
  for(var i=-1;i<=1;i+=2){
    var a0=r+(i===1?0:pi),rx=37+4*sin(r);
    if(!small){
      g.beginPath();g.ellipse(0,0,rx,11,.04,a0-2.4,a0);
      g.lineWidth=4.5;g.strokeStyle=ink;g.stroke();g.lineWidth=2.8;g.strokeStyle=gold;g.stroke();
      g.lineWidth=1.1;g.strokeStyle=white;g.stroke();
    }
    var c=cos(a0),s=sin(a0);
    pin(g,c*26,s*4,Math.atan2(c*.24,-s),.95+.13*s,small);
  }
  if(!small&&!a.end){
    place(g,0,0,r,.36);
    for(var j=0;j<5;j++){
      g.rotate(2*pi/5);
      poly(g,ink,[-7,-5,-10,-15,-4,-23,3,-19,8,-10,4,-4]);
      poly(g,velvet,[-6,-6,-8,-15,-4,-21,3,-18,7,-10,3,-4]);
      poly(g,rose,[-8,-15,-4,-21,3,-18,-3,-18]);
      petal(g,1,scarlet,pink,true);
    }
    oval(g,0,0,4,4,gold);oval(g,0,0,2,2,white);g.restore();
  }
  g.restore();
}
function thrust(g,a,b,v,rank,small){
  var dt=v.gclk-b.at;if(dt>.21)return;
  var t=v.calmN?.43:out(dt/.21),front=rank===0,n=b.hits.length;
  if((small||a.end)&&!front||!n)return;
  g.save();g.globalAlpha*=(1-ramp((dt-.09)/.12))*(front?1:.57);
  for(var i=0;i<n;i++){
    var o=b.hits[i],j=(a.taps.length-rank+i)%5;
    var r=v.calmN?1.14:pi*.5+a.s*(j-2)*.39;
    var h=front?(small?15:a.big?34:30):19;
    place(g,o.x,o.y-5,r,1);
    if(front){
      stroke(g,-h*1.65,0,10,0,0,5*(1-.45*t),gold,white);
      pin(g,-h-7*t,0,0,h/33,small);
      stroke(g,-3,-9,0,8,0,3,rose,white);
      if(!small)seed(g,sin(j)*t*16,cos(j)*t*22,j+3*t,.71);
    }else stroke(g,-h,0,5,0,0,3.5,scarlet,sun);
    g.restore();
  }
  g.restore();
}
// 순식간에 옮긴 길과 실제로 기운을 받은 동료만 잇는다.
function jump(g,a,d,v){
  if(d>.46)return;
  var t=v.calmN?.54:out(d/.46),z=a.blink;
  g.save();g.globalAlpha*=1-ramp((d-.2)/.26);
  if(z&&!v.calmN){
    stroke(g,a.x,a.y-2,z.x,z.y-7,-27*a.s,9*(1-t),velvet,pink);
    stroke(g,a.x,a.y,z.x,z.y-6,19*a.s,5*(1-t),gold,white);
    for(var j=0;j<4;j++){
      var r=j*pi/2+t*2;
      seed(g,z.x+17*t*cos(r),z.y-5+11*t*sin(r),r,.83);
    }
  }
  for(var i=0;i<a.quick.length&&i<6;i++){
    var w=v.vu[a.quick[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+13-8*t,0,1);
    poly(g,brass,[-5,2,0,-4,5,2,0,0]);poly(g,sun,[-4,1,0,-4,4,1,0,-1]);g.restore();
  }
  g.restore();
}
X.kind('roseThrust',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,n=a.taps.length,small=M.compact(v),d=b?v.gclk-b.at:0;
  orbit(g,a,v.gclk-a.at,v.calmN,small);
  if(!b||d<.12){
    for(var i=Math.max(0,n-4);i<n;i++)thrust(g,a,a.taps[i],v,n-i-1,small);
  }
  if(!b)return;
  jump(g,a,d,v);
  if(!b.hits.length||d>=.94)return;
  bloom(g,b.x,b.y,d,a.big,small,v.calmN);
  if(small)return;
  var q=out(d/.65),cnt=a.big?16:11;
  g.save();g.globalAlpha*=1-ramp((d-.47)/.45);
  for(var j=0;j<cnt;j++){
    var r=j*2*pi/cnt+.37*q,z=10+q*((a.big?50:36)+j%4*3);
    seed(g,b.x+cos(r)*z,b.y-11+sin(r)*z*.76+8*d,r+d*7,.56+.19*(j%3));
  }
  g.restore();
}});
M.solo.yor={floor:0,delay:.06,span:1.05,
  scene:function(g,p){
    var a=p.rose,w=a&&a.source;
    if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var t=sin(pi*p.h);
    place(g,p.x,p.y-7,0,1);g.scale(a.s,1);
    for(var j=-1;j<=1;j+=2)pin(g,6+j*3,2*j,-.43+j*(.5+.57*t),.54,true);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rose,w=a&&a.end&&M.visibleCaster(v,a);
    if(!w||!a.end.hits.length)return;
    var b=a.end,u=ramp((t-.09)/.85),f=sin(pi*u);
    var tx=w.x*16+8,ty=w.y*16+3;
    for(var s=-1;s<=1;s+=2){
      var x=b.x+(tx-b.x)*u+s*(17+21*f)*(1-u),y=b.y-11+(ty-b.y+11)*u-45*f;
      var r=pi/2+s*(.51+pi*2*u),k=1.1-.64*u;
      stroke(g,b.x,b.y-9,x,y,-24*s,5*f,rose,sun);
      pin(g,x-cos(r)*29*k,y-sin(r)*29*k,r,k,false);
      seed(g,x+s*7,y-5,r,.86);
    }
  }
};
})(DS);
