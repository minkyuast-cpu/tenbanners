// 우디. 나무 말의 고삐에서 풀려난 올가미는 표식으로, 장화에서 나온 뱀은 발목으로 간다.
(function(D){
'use strict';
var M=D.ultMotion,U=D.ultfx,X=D.skfx,P=M.pen,place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#3a1b26',rust='#ab4928',red='#ed3527',gold='#ffbf2e',rope='#ffde86',cream='#fffad0',
    pine='#0e4433',leaf='#6ad83e',lime='#dcff70',sand='#e4a866';
function read(c,ev,i){
  var a=c.rawhide,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id&&h.t==='leap'&&h.dash){a.land=[h.x,h.y];continue;}
    var w=v.vu[h.id];
    if(!w||w.gone||ids.indexOf(h.id)<0||w.u.side===c.u.side)continue;
    if(e.last&&h.t==='status'&&h.s===a.key){
      var st=M.activeStatus(c,w,ev,i,a.power);
      if(st){
        M.clasp(c,w,'st',a.key,a.big?ankle:badge);
        w[a.slot].full=st.t;a.bound.push(h.id);
      }
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  var last=e.last,col=a.big?lime:rope;
  if(last)c.boom(a.big?'kick':'slam').shake(a.big?.37:.25).stop(a.big?.076:.055);
  else if(a.taps.length===1)c.sfx('step').shake(.12);
  else c.boom('slam').sfx('curse').shake(.25);
  if(v.calmN)return;
  if(last)c.flash(col,.055);
  c.light((a.cx-8)/16,(a.cy-8)/16,last?41:30,col,last?.68:.44,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('woody',big),{own:1,guest:'woody',tier:big?5:4,
    motion:big?'장화를 내려찍고 뱀이 발목을 휘감기':'달리는 나무 말에서 올가미를 던져 별 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.65).castPose(gold).sfx(big?'leap':'whirl');
      var o=c.e.from||[c.ux,c.uy],tiles=c.tiles,first=tiles[0]||o,dx=first[0]-o[0],dy=first[1]-o[1];
      var n=0,x=o[0]*16+8,y=o[1]*16+8,st=c.S.eff.find(function(h){return h.t==='status';});
      // 전열을 가르면 옆구리 두 칸은 발굽이 지날 길에 넣지 않는다.
      while(n<tiles.length&&tiles[n][0]===o[0]+dx*(n+1)&&tiles[n][1]===o[1]+dy*(n+1))n++;
      var a=M.bindCast(c,'rawhide',read,{big:big,x:x,y:y,dx:dx,dy:dy,s:dx||c.u.face||1,
        len:n*16,tiles:tiles,cx:c.cx*16+8,cy:c.cy*16+8,owner:c.u,times:M.beatTimes(c.S),
        key:st.s,power:st.p||0,slot:big?'snare':'seam',taps:[],bound:[],push:[]});
      M.windup(c,'hop',big?.41:.18,3);
      if(c.on||tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('toyTrail',{a:a,dur:c.e.dur+1.02});
        c.fx('toyThrow',{a:a,dur:c.e.dur+1.08});
      }
    },cancel:M.cancelCast
  });
});
function rim(g,c,r){g.lineWidth=r;g.strokeStyle=c;g.stroke();}
function star(g,x,y,r,turn){
  place(g,x,y,turn,r);
  g.beginPath();
  for(var j=0;j<12;j++){
    var z=j*pi/6,d=j%2?.51:1;
    g.lineTo(sin(z)*d,-cos(z)*d);
  }
  g.closePath();g.lineJoin='round';rim(g,ink,.33);g.fillStyle=gold;g.fill();
  poly(g,cream,[0,-1,.17,-.36,.88,-.5,0,.14,-.88,.5,-.26,0]);
  oval(g,0,0,.26,.26,rust);oval(g,-.05,-.07,.13,.13,cream);g.restore();
}
// 걸음과 피격은 각각 아래 매듭과 금속 장식에 전달된다. 줄어든 시간은 저항을 적용한 시간부터 센다.
function badge(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.mark.t/w.seam.full),k=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var h=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),j=v.calmN||w.t>=1?0:sin(w.t*pi)*(step===1?-1:1);
  place(g,-4.6-1.1*k+j,-3.4-1.4*h-.6*j,.24*j-.48*k+.4*h,.61+.17*f);
  g.beginPath();g.ellipse(0,0,4.4,4.2,0,0,2*pi);rim(g,ink,1.8);rim(g,rope,1);
  poly(g,red,[-2,2,2,2,3+k,7,0,5,-2+j,7]);
  star(g,0,0,3.65+.75*h,.17+j*.09);g.restore();
}
function ankle(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.slow.t/w.snare.full),k=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var h=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),j=v.calmN||w.t>=1?0:sin(w.t*pi)*(step===1?-1:1);
  place(g,0,-1.1-.5*j-k,.17*j-.26*k,.8+.2*f);
  g.beginPath();g.moveTo(-8+j,-3+h);g.bezierCurveTo(-6,3,4,3,5,-1-j);rim(g,pine,3.7);rim(g,leaf,2.1);
  for(var i=-1;i<=1;i++)oval(g,-1+i*2.4,1.2-i*i*.42,.5,.7,lime);
  place(g,4-k,-1.9-j-h,-.08-.36*h,.16+.04*f);
  U.toyFangs(g,k);g.restore();g.restore();
}
// 나무 바퀴 아래의 모래와 편자 자국. 밀린 거리는 막히기 전 실제로 간 만큼만 남긴다.
X.kind('toyTrail',{L:0,draw:function(g,p,r,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,still=v.calmN;
  if(d>=.83)return;
  var small=M.compactCast(v),run=still?1:out(t/.43);
  g.save();g.globalAlpha*=still?.65:1-ramp((d-.27)/.56);
  for(var i=0;i<a.tiles.length;i++){
    var q=a.tiles[i],x=q[0]*16+8,y=q[1]*16+12;
    place(g,x,y,Math.atan2(a.dy,a.dx),1);
    g.globalAlpha*=.74;
    var h=(i%2?-1:1)*3;
    g.beginPath();g.arc(0,h,3,-2.22,2.22);rim(g,ink,2.7);rim(g,gold,1.3);
    if(!small&&i*16<run*a.len){
      var f=sat((t-.21*i/a.tiles.length)/.6);
      for(var j=0;j<3;j++){
        oval(g,-7*f-j*4,h+sin(i+j)*f*12,(1-f)*7,(1-f)*4,j?sand:rope);
      }
    }
    g.restore();
  }
  if(!still)for(i=0;i<a.push.length;i++){
    var b=a.push[i],w=v.vu[b.id];if(!w||w.gone||w.u.veil)continue;
    var u=out(d/.27),z=ramp(d/.72);
    stroke(g,b.x+z*b.dx,b.y+z*b.dy,b.x+u*b.dx,b.y+u*b.dy,0,7*(1-z),a.big?pine:rust,a.big?lime:rope);
  }
  g.restore();
}});
function braid(g){
  rim(g,ink,4.1);rim(g,gold,2.65);rim(g,cream,1.2);
}
// 고삐가 풀려 멀리 날아갔다가 조여진다. 매듭과 작은 뱀은 지금도 걸려 있는 적에게만 이어진다.
function throwRope(g,a,v,t,d,handX,handY){
  if(d>=.67)return;
  var u=out(t/.31),f=ramp((d-.25)/.34),rx=(19+u*23)*(1-.72*f),ry=rx*.4;
  var x=handX+(a.cx-handX)*u,y=handY+(a.cy-handY)*u-12*sin(pi*u);
  var b=t*11,tx=x-a.s*rx*cos(b)*(1-u)-a.s*rx*u,ty=y+ry*sin(b)*(1-u);
  g.save();g.globalAlpha*=1-ramp((d-.36)/.31);
  g.beginPath();g.moveTo(handX,handY);
  g.quadraticCurveTo((handX+tx)/2,(handY+ty)/2+24*(1-f),tx,ty);
  g.moveTo(x+rx,y);g.ellipse(x,y,rx,ry,0,0,2*pi);braid(g);
  if(!M.compactCast(v)){
    g.beginPath();
    for(var i=0;i<24;i++){
      var k=i*pi/12+b*.37,m=x+cos(k)*rx,n=y+sin(k)*ry;
      g.moveTo(m-1,n-1);g.lineTo(m+1,n+1);
    }
    rim(g,rust,.82);
  }
  star(g,tx,ty,6,b*.26);g.restore();
}
function links(g,a,v,x,y,u){
  if(u<=0||u>=1)return;
  var q=out(u*1.45),f=ramp((u-.34)/.66),bend=sin(pi*u);
  for(var i=0;i<a.bound.length;i++){
    var w=v.vu[a.bound[i]],r=w&&M.worn(v,w,a.slot);if(!r||r.a!==a)continue;
    var tx=w.x*16+8+(a.big?4:-4)*(w.u.face<0?-1:1),ty=w.y*16+(a.big?13:12.6);
    var j=(i%2?-1:1)*bend;
    g.save();g.globalAlpha*=1-f*f;
    g.beginPath();g.moveTo(x+(tx-x)*f,y+(ty-y)*f);
    g.bezierCurveTo(x+(tx-x)*f+14*j,y+(ty-y)*f-17*bend,tx-13*j,ty+17*j,x+(tx-x)*q,y+(ty-y)*q);
    if(a.big){rim(g,pine,4.8);rim(g,leaf,3.25);rim(g,lime,1.25);}
    else braid(g);
    if(!a.big)star(g,x+(tx-x)*q,y+(ty-y)*q,5.6-2*u,u*2);
    g.restore();
  }
}
// 두 번째 충격에 장화 밑창이 눌리고, 세 번째에 뱀이 튀어나와 턱을 닫는다.
function boot(g,a,v,t,d){
  var b=a.taps[1],still=v.calmN,drop=still?1:ramp((t-a.times[1]+.32)/.32);
  if(!drop||d>=.62)return;
  var age=b?v.gclk-b.at:0,up=still?1:out(age/.32),sq=still?0:sin(pi*sat(age/.18));
  var bite=still?0:ramp((t-a.times[2]+.19)/.19)*(1-ramp((d-.05)/.33));
  var lean=still?0:sin(age*15)*.065,sz=.72*(1-.46*ramp(d/.62));
  place(g,a.cx-a.s*19,a.cy+6-(1-drop*drop)*68,a.s*(.39*(1-drop)+lean),sz);
  g.scale(a.s*(1+.22*sq),1-.24*sq);g.globalAlpha*=1-ramp((d-.22)/.4);
  U.toyBoot(g);
  if(up){
    var x=-11,y=-49,k=still?0:age*7;
    g.beginPath();g.moveTo(x,y);
    for(var i=1;i<=20;i++){
      var f=i/20;
      x=-11+up*(f*(22+15*bite)+sin(6*f+k)*14*sin(pi*f));
      y=-49-up*(32*f-59*bite*f*f*f);
      g.lineTo(x,y);
    }
    rim(g,ink,16);rim(g,pine,13);rim(g,leaf,10);
    if(!M.compactCast(v)){
      g.setLineDash([3,5]);rim(g,lime,5);g.setLineDash([]);
    }
    place(g,x,y,-.21+.96*bite,up);U.toyFangs(g,1-bite);g.restore();
  }
  g.restore();
}
function hit(g,a,v,b){
  var f=(v.gclk-b.at)/.29;if(f>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var u=out(f),r=(b===a.end?13:9)*(1-u*.71);
    place(g,w.u.dead?h.x:w.x*16+8,w.u.dead?h.y:w.y*16+7,(i%2?1:-1)*(.28+.56*f),r);
    g.globalAlpha*=1-f*f;
    poly(g,a.big?leaf:gold,[0,-1.5,.3,-.28,1,0,.28,.23,0,1.4,-.27,.25,-1,0,-.21,-.25]);
    poly(g,cream,[0,-1,.22,-.18,.81,0,.2,.21,0,.95,-.16,.17,-.72,0,-.15,-.15]);g.restore();
  }
}
X.kind('toyThrow',{L:1,draw:function(g,p,r,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,t=still?.28:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(d>=.9)return;
  var run=ramp(t/(a.big?.48:.58)),f=still?0:ramp((t-(a.big?.29:.48))/.25);
  // 발굽이 닿는 길은 겨눈 줄 한가운데까지다. 실제로 뛰어넘었을 때만 끝 칸으로 한 번 더 뻗는다.
  var leap=a.land&&!still?ramp((d-.13)/.36):0;
  var tx=a.cx+(a.land?a.land[0]*16+8-a.cx:0)*leap,ty=a.cy+(a.land?a.land[1]*16+8-a.cy:0)*leap;
  var x=a.x+(tx-a.x)*run,y=a.y+(ty-a.y)*run+5;
  var k=still?0:t*19,angle=still?0:-.125*sin(k),z=(a.big?.68:.71)*(1-f*.45);
  if(!still)y-=Math.max(0,sin(k))*6;
  if(!a.big){
    var hx=x+a.s*z*(-6*cos(angle)+72*sin(angle)),hy=y+z*(-72*cos(angle)-6*sin(angle));
    if(still){hx=a.x;hy=a.y-22;}
    else{hx+=(a.cx-hx)*f;hy+=(a.cy-hy)*f;}
    throwRope(g,a,v,t,d,hx,hy);
    if(a.end&&!still&&!M.compactCast(v))links(g,a,v,a.cx,a.cy,(d-.32)/.54);
  }
  if(f<1&&(!still||!a.big)){
    place(g,x,y,0,z);g.scale(a.s,1);g.rotate(angle);
    g.globalAlpha*=(1-f)*(still?.78:1);U.woodToy(g,cos(k));g.restore();
  }
  if(a.big)boot(g,a,v,t,d);
  if(!still)for(var i=a.taps.length-1;i>=0;i--)hit(g,a,v,a.taps[i]);
}});
M.solo.woody={floor:1,delay:.04,span:.81,
  scene:function(g,p){
    var a=p.rawhide;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    for(var i=0;i<3;i++){
      var q=(p.t*2+i/3)%1,x=a.x+a.dx*a.len*q,y=a.y+a.dy*a.len*q;
      stroke(g,x,y,x-a.dx*13,y-a.dy*13,6,3*sin(q*pi),rust,rope);
    }
  },
  draw:function(g,p,t,v){
    var a=p.rawhide;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    links(g,a,v,a.cx+a.s*9,a.cy-6,t);
  }
};
})(DS);
