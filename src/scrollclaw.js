// 타이렁의 급소 찌르기와 용의 두루마리. 피해와 둔화, 게이지 변화가 서로 막힐 수 있어 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#192034',indigo='#473a88',blue='#268dee',ice='#93ecff',white='#f4fbff',
    brass='#b05a2d',gold='#ffd279',paper='#fff3c3',red='#cd4346',plum='#742345';
function read(c,events,i){
  var e=events[i],a=c.scroll,v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[],last:e.last};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.v>0&&h.by===a.id)a.gifts.push(h.id);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',bind);w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
    }
    if(w.u.veil)continue;
    if(e.last&&h.t==='gauge'&&h.v<0&&h.by===a.id)a.drain.push(h.id);
    if(h.t==='hit'&&h.type==='magic'&&h.v>0&&h.by===a.id&&(!h.series||h.series===c.qid))
      b.hits.push(h.id);
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last){
    c.boom('freeze').shake(a.big?.36:.24).stop(a.big?.07:.05).light(c.cx,c.cy,a.big?40:32,ice,.7,.3);
    M.windup(c,'sink',.19,3);
  }else if(a.taps.length%(a.big?4:2)===1){
    c.sfx('slash');M.windup(c,a.taps.length%4===1?'hop':'back',.13,2.4);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tailung',big),{guest:'tailung',tier:big?5:4,own:1,
    motion:big?'두루마리를 펴고 열셋째 타에 접어 기운 나누기':'도약하며 손끝으로 급소를 거듭 짚기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.43).castPose(blue).sfx('swoosh');
      var a=M.bindCast(c,'scroll',read,{big:big,owner:c.u,side:c.u.face<0?-1:1,
        times:M.beatTimes(c.S),taps:[],slow:[],gifts:[],drain:[]});
      M.windup(c,'sink',a.times[0],3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('snowScroll',{a:a,dur:c.e.dur+.86});
      c.fx('snowCut',{a:a,dur:c.e.dur+.86});
    },cancel:M.cancelCast
  });
});
// 느려진 적의 발뒤꿈치를 가로지르는 손톱 자국. 움직임에 밀리고, 맞을 때 잠깐 펼쳐진다.
function bind(g,a,w,v,front,name,pose,step){
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,walk=v.calmN?0:step===1?1:step===2?-1:0;
  var push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,left=sat(w.u.st.slow.t/w.snare.full);
  place(g,-3-walk-2*push,-.7-1.5*hit,.21*walk-.64*push,1);
  for(var j=-1;j<=1;j++){
    var x=j*(2.7+1.3*hit),r=2+2*left+4*hit+(j===0?1:0);
    poly(g,ink,[x-2-push*4,1,x,-r,x+3,-r-1,x+1,1]);
    poly(g,a.big?indigo:blue,[x-1-push*4,0,x+.4,-r+.5,x+2,-r,x+.4,0]);
    poly(g,a.big?ice:white,[x-1-push*4,0,x+1,-r,x,-1,x+1,0]);
  }
  g.restore();
}
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function rod(g,x,y,tilt){
  place(g,x,y,tilt,1);
  rect(g,ink,-3,-11,6,22);rect(g,plum,-2,-10,4,20);rect(g,red,-1,-9,2,18);
  rect(g,'#ff9572',-1,-9,1,17);
  for(var j=-1;j<=1;j+=2){
    rect(g,ink,-4,j*9-2,8,4);rect(g,brass,-3,j*9-1,6,2);
    rect(g,gold,-3,j*9-1,4,1);rect(g,paper,-2,j*9-1,1,2);
  }
  g.restore();
}
// 양쪽 축에서 풀린 비단을 바닥에 깐다. 마지막 도약 때부터 다시 감는다.
function scroll(g,l,q,lean){
  var sag=2+4*sin(pi*q),h=8;
  poly(g,ink,[-l,-h,0,-h+sag,l,-h,l,h,0,h+sag,-l,h]);
  poly(g,brass,[-l,1-h,0,1-h+sag,l,1-h,l,h-1,0,h+sag-1,-l,h-1]);
  poly(g,paper,[-l,2-h,0,2-h+sag,l,2-h,l,h-3,0,h+sag-3,-l,h-3]);
  if(!lean&&l>11){
    for(var j=-1;j<=1;j+=2){
      var x=j*l*.72,y=sag*.28;
      stroke(g,x,y-4,x-6*j,y+2,-2*j,3,indigo,blue);
      stroke(g,x-3*j,y-3,x-8*j,y+4,-3*j,2,blue,ice);
    }
  }
  rod(g,-l,0,-.23*(1-q));rod(g,l,0,.23*(1-q));
}
X.kind('snowScroll',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var lean=M.compactCast(v),still=v.calmN,t=v.gclk-a.at,back=a.end?v.gclk-a.end.at:0;
  if(still&&a.end||back>=.52)return;
  var x=w.x*16+8,y=w.y*16+6,span=a.times[a.times.length-1];
  var q=still?.52:ramp(t/span),lift=sin(pi*q),s=a.side;
  if(a.big){
    var open=still?.65:out(t/.47)*(1-ramp((t-span+.29)/.51));
    place(g,x,y+8+3*lift,-s*.08*(1-q),1-ramp(back/.36));
    scroll(g,3+36*open,open,lean);g.restore();
  }
  if(still||back>.25)return;
  // 점프의 앞발이 땅을 차고 나가는 자리에만 옅은 바람길을 남긴다.
  if(!lean)for(var j=-1;j<=1;j+=2)
    stroke(g,x-26*s,y+3*j,x+(q*54-22)*s,y-6*j,-s*j*(18+13*lift),
      5*lift,indigo,blue);
  var z=(a.big?1.25:1.05)*out(t/.14)*(1-ramp(back/.25));
  if(z<=.01)return;
  place(g,x+s*(42*q-17),y-10-lift*(a.big?31:25),s*(q-.5)*.93,1);
  g.scale(s,1);
  D.ultfx.snowLeap(g,z,t*18);g.restore();
}});
function slash(g,x,y,angle,l,z,last,lean){
  place(g,x,y,angle,z);
  var n=last&&!lean?1:0;
  for(var j=-n;j<=n;j++){
    var r=j?l*.76:l,y0=j*5;
    stroke(g,-r,y0+3,r,y0-1,-8,5.6,indigo,blue);
    stroke(g,-r+1,y0+2,r,y0-1,-8,3.5,blue,white);
    stroke(g,-r+4,y0+1,r-1,y0-2,-8,2.2,white,ice);
  }
  g.restore();
}
function charge(g,a,v,x,y,back,lean){
  var q=out(back/.47),t=sin(pi*q);
  if(t<=.01)return;
  for(var j=0;j<a.gifts.length;j++){
    var ally=v.vu[a.gifts[j]];if(!ally||ally.gone||ally.u.dead||ally.u.veil)continue;
    var dx=ally.x*16+8-x,dy=ally.y*16+4-y;
    place(g,x+dx*q,y+dy*q-t*9,0,t);
    poly(g,brass,[-7,2,0,0,7,2,7,-2,0,-5,-7,-2]);
    poly(g,paper,[-6,0,0,-2,6,0,6,-2,0,-4,-6,-2]);
    if(!lean)poly(g,gold,[-4,5,0,3,4,5,4,3,0,1,-4,3]);
    g.restore();
  }
}
X.kind('snowCut',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,lean=M.compactCast(v),t=v.gclk-a.at,back=a.end?v.gclk-a.end.at:0;
  if(still&&a.end||back>.71)return;
  var x=w.x*16+8,y=w.y*16+5,k=still?.4:ramp(t/a.times[0]);
  if(!a.end){
    place(g,x,y,a.side*(k-.48),1);
    for(var j=-1;j<=1;j+=2){
      var r=6+7*k;
      stroke(g,j*3,5,j*r,-r,-9*j,4,indigo,ice);
      if(!lean)stroke(g,j*6,7,j*(r+7),-r+6,-10*j,3,blue,white);
    }
    g.restore();
  }
  if(still)return;
  if(a.end&&a.gifts.length)charge(g,a,v,x,y,back,lean);
  for(j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],age=v.gclk-b.at,d=age/(b.last?.47:.13);
    if(d>=1||lean&&j<a.taps.length-1)break;
    for(var i=0;i<b.hits.length;i++){
      var h=v.vu[b.hits[i]];if(!h||h.gone||h.u.veil)continue;
      var hx=h.x*16+8,hy=h.y*16+3,ang=Math.atan2(hy-y,hx-x)+(j%2?.55:-.55);
      var z=(b.last?1:.68)*(1-ramp((d-.29)/.71));
      slash(g,hx,hy,ang,(a.big?20:16)*(.63+.37*out(d*6)),z,b.last,lean);
    }
  }
  if(!a.end||back>.48)return;
  for(i=0;i<a.drain.length;i++){
    h=v.vu[a.drain[i]];if(!h||h.gone||h.u.dead||h.u.veil)continue;
    var u=ramp(back/.47);
    place(g,h.x*16+8,h.y*16+2+10*u,.08,1-u);
    poly(g,indigo,[-6,-3,0,-1,6,-3,4,1,0,3,-4,1]);
    poly(g,ice,[-5,-2,0,0,5,-2,0,2]);g.restore();
  }
}});
M.solo.tailung={floor:0,delay:.06,span:.68,
  scene:function(g,p){
    var a=p.scroll;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    var r=12+21*p.h,s=a.side;
    stroke(g,p.x-r*s,p.y+6,p.x+r*s,p.y-4,-s*27,5*sin(pi*p.h),blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.scroll,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||!a.end.hits.length||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+8,q=out(t),z=sin(pi*t);
    for(var j=-1;j<=1;j+=2){
      var d=j*38*q;
      stroke(g,x,y+5,x+d,y-12*j,-j*24,6*z,blue,ice);
      stroke(g,x,y+1,x+d,y-12*j-6,-j*25,3*z,indigo,white);
    }
  }
};
})(DS);
