// 빙벽에 매단 다섯 종과 얼음 궁궐. 발목에는 마지막에 정말 느려진 적만 작은 종을 찬다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,pi=Math.PI,abs=Math.abs,round=Math.round;
var ink='#0b163f',deep='#152d73',indigo='#284bb0',blue='#257ddb',teal='#2abede',
    sky='#74f1ff',ice='#c6fbff',snow='#ffffff',iris='#9775f6',lilac='#e0bdff',
    brass='#c36b3c',gold='#ffbb53',lit='#fff6ac';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
function ring(c,ev,i){
  var a=c.chimes,e=ev[i],v=c.V,b=M.readFall(c,ev,i,null,fetter);
  // 벽이나 다른 병사에게 막혔다면 미끄러지는 자국도 내지 않는다.
  if(a.big&&e.last)while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='knock'||h.pull||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||w.tx===h.x&&w.ty===h.y)continue;
    a.skids.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('iceBreak').shake(a.big?.4:.25).stop(a.big?.07:.04);
    if(!v.calmN){
      c.light((a.x-8)/16,(a.y-8)/16-1,60,ice,.8,.6);
      if(a.big)c.flash(ice,.08);
    }
  }else c.sfx(a.taps.length%2?'iceShot':'runeTick').shake(b.hits.length?.1:0);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('elssa',big),{tier:big?5:4,guest:'elssa',own:1,
    motion:big?'얼음 궁궐을 쌓고 문을 열어 밀어내기':'빙벽의 얼음 종을 세 번 울리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.61).castPose(ice).sfx('freeze');
      var pt=M.diamondCenter(c,c.tiles);
      var a=M.bindCast(c,'chimes',ring,{big:big,x:pt.x,y:pt.y,source:c.v,s:c.dx<0?-1:1,
        wait:c.e.fall,taps:[],slow:[],skids:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'rise',a.wait,big?5:3);
      c.fx('wi_guest_elssa',{a:a,L:0,dur:c.e.dur+(big?1.3:1.05)});
      c.fx('wi_guest_elssa',{a:a,L:1,dur:c.e.dur+.85});
    },cancel:M.cancelCast
  });
});
// 작은 종은 축에서 흔들리고, 안쪽 추는 반대로 따라온다.
function bell(g,x,y,z,turn,glow){
  place(g,x,y,turn,z);
  rect(g,ink,-1,0,3,5);rect(g,gold,0,0,1,5);
  place(g,0,3,-turn*1.5,1);
  rect(g,ink,-1,4,3,6);rect(g,brass,-2,9,5,3);rect(g,lit,-1,9,2,2);g.restore();
  poly(g,ink,[-5,7,-4,4,-1,2,2,2,5,5,5,8,7,11,-6,11]);
  poly(g,glow?gold:blue,[-4,8,-3,5,0,3,3,5,4,8,5,10,-5,10]);
  poly(g,glow?lit:sky,[-4,8,-3,5,0,3,1,6,0,9,-4,9]);
  rect(g,snow,-2,5,1,3);rect(g,glow?lit:ice,-5,9,10,1);g.restore();
}
function fetter(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var jab=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var k=still?1:ramp(4*w.u.st.slow.t/w.snare.full);
  g.globalAlpha*=.55+.45*k;
  for(var s=-1;s<=1;s+=2){
    var up=Math.max(0,s*walk);
    place(g,s*(2.6+jab)-hit,-1.6*up-hit,.24*walk-.36*jab+s*.53*hit,.64);
    poly(g,ink,[-5,2,-5,-5,-1,-3,3,-6,5,1]);
    poly(g,a.big?iris:blue,[-4,1,-4,-3,-1,-2,2,-4,4,0]);
    poly(g,sky,[-4,0,-4,-3,-1,-2,2,-4,0,0]);
    rect(g,snow,-3,-2,2,1);
    if(!M.compact(v)&&up+jab>0)rect(g,ice,-7-3*jab,up+1,3,1);
    if(s<0)bell(g,-4.8,-6,.55+.12*k,.65*walk+1.04*jab-.84*hit,a.big||hit>.2);
    g.restore();
  }
}
// 안쪽 결정은 짙은 남색, 햇빛이 닿는 한 면은 희게 남겨 서로 붙은 봉우리도 갈라 보인다.
function peak(g,x,y,w,h,lean,litUp){
  if(h<1)return;
  place(g,x,y,lean,1);g.scale(w/9,h/36);
  poly(g,ink,[-10,-3,-7,-26,2,-37,8,-25,10,-5,3,0,-6,0]);
  poly(g,litUp?iris:indigo,[-9,-4,-6,-25,2,-35,7,-25,9,-6,3,-1,-6,-1]);
  poly(g,blue,[-8,-4,-6,-25,2,-35,0,-14,4,-4,-4,-1]);
  poly(g,teal,[-8,-4,-6,-25,2,-35,-1,-13]);
  poly(g,sky,[-7,-10,-6,-25,2,-35,6,-26,-1,-22]);
  poly(g,ice,[2,-35,6,-26,7,-14,3,-20,1,-17]);
  poly(g,snow,[-6,-25,2,-35,-2,-24,-3,-18,-4,-23]);
  poly(g,litUp?lilac:sky,[-7,-4,4,-14,1,-8,-3,-5]);g.restore();
}
// 눈꽃 하나의 같은 빛깔은 한 번에 칠한다. 회전축과 가지의 각도는 그대로다.
function flake(g,x,y,r,angle){
  place(g,x,y,angle,r/12);
  for(var layer=0;layer<3;layer++){
    g.beginPath();
    for(var j=0;j<6;j++){
      g.rotate(pi/3);
      if(!layer)g.rect(-1,-12,2,12);
      else if(layer===1){
        g.moveTo(-5,-10);g.lineTo(0,-7);g.lineTo(5,-10);g.lineTo(1,-5);g.lineTo(-1,-5);g.closePath();
      }else g.rect(0,-11,1,10);
    }
    g.fillStyle=!layer?sky:layer===1?ice:snow;g.fill();
  }
  rect(g,lit,-2,-2,4,4);g.restore();
}
// 얼음판은 아래 단면을 먼저 보이고, 타격이 들어올 때마다 눈꽃 가지를 따라 금이 간다.
function lake(g,k,pulse,small){
  place(g,0,6,0,k);
  poly(g,ink,[-45,-3,-30,-20,12,-24,38,-15,47,4,28,20,-3,24,-35,16]);
  poly(g,indigo,[-44,-3,-30,-20,12,-24,38,-15,46,4,27,19,-3,23,-34,15]);
  poly(g,teal,[-40,0,-24,11,6,15,27,10,45,0,41,7,25,16,10,16,7,20,-20,17,-36,10]);
  poly(g,sky,[-45,-3,-29,-21,12,-24,38,-15,46,0,26,13,-3,19,-34,11]);
  poly(g,blue,[-43,-4,-29,-19,11,-22,36,-15,44,-1,24,12,-3,17,-34,10]);
  poly(g,deep,[-34,-5,-24,-17,11,-22,36,-14,24,0,5,8,-16,6]);
  if(!small)for(var j=0;j<9;j++){
    var y=4+j*1.5,x=(j*31)%45-23;
    rect(g,j%2?ice:teal,x,y,j%3+5,1);
  }
  g.scale(1,.53);
  flake(g,0,-3,31+7*pulse,pi/6);
  g.restore();
}
// 작은 종을 번갈아 당겼다가 세 번째 울림에 다섯 기둥을 함께 솟구친다.
function chimes(g,t,n,pulse,shut,still,small){
  var rise=out((t+.04)/.52),end=n===3,drop=end?1-pulse:0;
  var y=-11-rise*32+shut*26;
  for(var i=-2;i<=2;i++){
    var z=abs(i),h=(z===2?24:z===1?16:30)*rise+drop*(z===2?13:z===1?29:24);
    peak(g,i*15,-2,10,h,i*.13,end);
  }
  place(g,0,y,0,rise);
  var curve=-18+6*pulse;
  stroke(g,-36,5,36,5,curve,6,deep,sky);
  stroke(g,-35,4,35,4,curve,2,ice,snow);
  for(i=-2;i<=2;i++){
    var side=n%2?-1:1,hot=pulse>.27&&(end||side*i>0);
    var turn=still?0:sin(6*t+i*.7)*.22+side*pulse*(hot?.73:.25);
    var x=i*15,dy=-4+i*i*1.35+2*drop;
    bell(g,x,dy,i?1:1.27,turn,hot);
    if(hot&&!small)B.spark(g,x-turn*9,dy+12,8*pulse,lit,1);
  }
  flake(g,0,-7,8+3*pulse,still?0:t*.87);
  g.restore();
}
// 처마 끝을 들어 올려 고드름이 달린 도리와 지붕의 눈이 따로 움직인다.
function eave(g,y,k,bend,small){
  place(g,0,y,0,k);
  var e=-8-bend;
  poly(g,ink,[-33,e-2,-18,-6,-8,-12,8,-12,18,-6,33,e-2,29,-1,22,3,-22,3,-29,-1]);
  poly(g,indigo,[-31,e,-18,-5,-8,-11,8,-11,18,-5,31,e,27,-1,18,1,-18,1,-27,-1]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,teal,[0,-10,9,-11,17,-6,30,e,24,-3,16,-2,0,-2]);
    if(!small)for(var i=1;i<6;i++)poly(g,blue,[i*2,-10,i*4,-3,i*4+2,-3,i*2+1,-10]);
    poly(g,ice,[0,-10,7,-13,19,-7,31,e-1,30,e+2,18,-4,7,-9,0,-8]);
    poly(g,snow,[0,-10,8,-13,19,-7,12,-8,6,-11,0,-9]);
    poly(g,sky,[12,2,14,8,16,2,19,2,21,6,22,2]);
    rect(g,snow,13,2,1,4);
    g.restore();
  }
  rect(g,brass,-23,0,46,2);rect(g,lit,-21,0,42,1);
  g.restore();
}
// 두 짝 문과 문설주는 대칭이다. 칸마다 좌우를 함께 채워 문이 열릴 때도 한 번만 그린다.
function pair(g,c,x,y,w,h){
  y=round(y);g.fillStyle=c;g.beginPath();
  g.rect(-x-w,y,w,h);g.rect(x,y,w,h);g.fill();
}
function palace(g,t,n,pulse,open,shut,still,small){
  var base=out((t+.06)/.76),top=ramp((t-.63)/.7),last=n===6;
  var roof=-13-21*top-2*pulse,spread=1+.21*open;
  for(var i=-3;i<=3;i++){
    var z=abs(i),stage=n>=z;
    var h=(z===3?21:z===2?36:z===1?31:42)*base+(stage?5:0)+(z===3?11:7)*open;
    peak(g,i*13*spread,-3+z,10,h,.11*i*(1+open*.69),last||stage&&pulse>.4);
  }
  place(g,0,-4+shut*28,0,base);
  rect(g,ink,-23,roof,46,-roof+6);rect(g,deep,-22,roof+1,44,-roof+4);
  rect(g,indigo,-18,roof+1,36,-roof+3);
  if(open>0){
    rect(g,sky,-14,roof+1,28,-roof+3);
    rect(g,deep,-13,roof+3,26,-roof);
    poly(g,ink,[-12,-28,-4,-24,-8,-18,-2,-15,4,-23,12,-25,12,2,-12,2]);
    poly(g,blue,[-13,-17,-6,-8,0,-13,7,-5,11,-18,13,-14,13,2,-13,2]);
    poly(g,teal,[-11,2,-4,-6,2,-5,-2,-1,9,2]);
    poly(g,ice,[-13,roof+3,-8,-22,-5,-28,-2,-24,1,-30,9,-23,13,roof+3]);
    flake(g,0,roof/2,4+4*open,open*.57);
  }
  pair(g,teal,15,roof,6,-roof+4);pair(g,ice,16,roof,2,-roof+4);
  pair(g,gold,14,-3,8,2);pair(g,lit,14,-3,6,1);
  var width=1-.53*open,dx=round(open*14)/width;
  g.save();g.scale(width,1);
  pair(g,ink,dx,roof+2,14,-roof+2);pair(g,indigo,dx+1,roof+3,12,-roof);
  pair(g,n>=4?gold:iris,dx+2,roof+4,10,-roof-9);
  pair(g,n>=5?lit:lilac,dx+3,roof+5,8,-roof-11);
  pair(g,deep,dx+6,roof+3,2,-roof-7);
  pair(g,ink,dx+1,roof*.56,12,2);
  pair(g,brass,dx+1,-7,3,3);pair(g,lit,dx+1,-7,2,2);g.restore();
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    bell(g,26,roof-3,.79,still?0:sin(7*t)*.24-pulse*.7,n>=3);
    g.restore();
  }
  rect(g,deep,-26,3,52,4);rect(g,sky,-25,3,50,2);rect(g,snow,-18,3,27,1);
  if(top>.03){
    rect(g,ink,-13,roof-12*top,26,13);rect(g,iris,-11,roof-11*top,22,12);
    eave(g,roof-12*top,.76*top,4*pulse,small);
  }
  eave(g,roof,1,4*pulse,small);
  flake(g,0,roof-8-9*top,7+3*top+2*pulse,still?0:t*.63+open*.85);
  g.restore();
}
// 숫자가 올라오는 머리 위와 가슴은 비우고 발치에서만 얼음이 튄다.
function impact(g,a,b,pulse,small,v){
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+13,0,(a.end?1:.73)*pulse);
    poly(g,sky,[-12,-6,-3,-1,2,-5,3,-1,13,-9,6,2,1,3,-8,2]);
    poly(g,snow,[-11,-5,-4,0,4,0,10,-5,5,2,-6,1]);
    if(!small)rect(g,snow,11,-12,2,3);
    g.restore();
  }
}
X.kind('wi_guest_elssa',{L:0,draw:function(g,p,f,time,v,x,y){
  // 전장 없이 조각만 볼 때에도 빙벽에 달린 종과 같은 축으로 흔든다.
  if(!p.a){
    var swing=p.still?0:sin(f*2*pi)*(p.dx||p.dy)*.62;
    bell(g,x,y-6,p.up?1.3:1,swing,p.up);
    if(p.up&&!p.lean)flake(g,x,y-8,6,swing);
    return;
  }
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var t=still?1.6:v.gclk-a.at,d=b?still?.09:v.gclk-b.at:0;
  var pulse=b?1-ramp(d/(a.end?.44:a.big?.23:.36)):0;
  var open=a.end?still?1:out(d/.32):0;
  var shut=a.end?ramp((d-(a.big?.57:.4))/.62):0;
  if(shut>=1)return;
  if(p.L){
    if(pulse)impact(g,a,b,pulse,small,v);
    return;
  }
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-shut;
  lake(g,out((t+.039)/a.wait),pulse,small);
  if(a.big)palace(g,t,n,pulse,open,shut,still,small);
  else chimes(g,t,n,pulse,shut,still,small);
  if(!small)for(var i=0;i<19;i++){
    var q=(t*.54+i*.31)%1;
    rect(g,i%3?snow:sky,i*37%105-55+sin(i+t*4)*4,-65+q*86,i%3?1:2,2);
  }
  g.restore();
  for(i=0;i<a.skids.length;i++){
    var h=a.skids[i],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    stroke(g,h.x,h.y,h.x+h.dx*open,h.y+h.dy*open,3,7*(1-shut),blue,ice);
  }
}});
M.solo.elssa={floor:1,delay:.04,span:1.12,
  scene:function(g,p){
    var a=p.chimes,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.u.veil||w.gone)return;
    var s=a.s;
    place(g,p.x+10*s,p.y-7,0,.84);g.scale(s,1);
    rect(g,ink,-1,-7,3,16);rect(g,gold,0,-7,1,16);
    flake(g,0,-8,6+p.pulse*2,p.t);
    bell(g,3,-4,.68,.48*sin(p.t*8)+p.pulse*.65,p.pulse>.3);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.chimes;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 문고리에서 튀어나온 종은 밀려난 뒤에도 그 사람 발을 따라간다.
    for(var i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],r=w&&M.worn(v,w,'snare');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      var s=w.x*16+8>=a.x?1:-1,q=sat((t-.022*i)/.74),k=sin(pi*q);
      if(!k||q===1)continue;
      var x=a.x+s*(22+18*k),y=a.y-21-14*k;
      var tx=w.x*16+8+(w.u.face<0?6:-6),ty=w.y*16+10;
      bell(g,x+(tx-x)*q,y+(ty-y)*q,.69+.42*k,-s*k,true);
    }
  }
};
})(DS);
