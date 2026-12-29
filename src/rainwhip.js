// 츠유의 연못. 세 차례 휘두른 뒤 채찍은 감겨 돌아오고, 빗물은 잎 끝에서 떨어진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#10203b',deep='#123c70',pool='#126499',sky='#16aadc',aqua='#36e2eb',dew='#affff3',white='#ffffef';
var pine='#0d584d',jade='#13a568',lime='#87da48',tip='#e1ff80',berry='#671541',rose='#dc3060',
    pink='#ff7592',shell='#ffe2cb',sun='#ffcb45';
function read(c,ev,i){
  var a=c.rainwhip,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],push:[],loss:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s==='wet'&&e.last&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st','wet',drip);
      w.spray.full=w.u.st.wet.t;
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    // 줄 끝이 막혀 제자리인 경우도 밀기 사건이 온다. 실제로 옮긴 구간에만 물자국을 낸다.
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({id:h.id,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('water');
    if(b.hits.length)c.shake(a.big?.34:.21).stop(a.big?.064:.04);
    if(!c.calm)c.light(c.cx,c.cy,45,dew,.51,.3);
  }else if(e.t==='beat'){
    c.sfx('swoosh');
    if(b.hits.length)c.shake(.13);
    if(!a.big)M.windup(c,'hop',.24,3);
  }else if(b.hits.length)c.sfx('water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tsuyu',big),{guest:'tsuyu',own:1,tier:big?5:4,
    motion:big?'연잎에 모은 빗물을 혀 채찍으로 쏟기':'혀 채찍을 휘감아 연못 위로 여섯 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.24).castPose(pink).sfx('whirl');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=(last[0]-o[0])*16,dy=(last[1]-o[1])*16;
      var a=M.bindCast(c,'rainwhip',read,{big:big,source:c.v,x:o[0]*16+8,y:o[1]*16+8,
        dx:dx,dy:dy,len:Math.hypot(dx,dy),s:dx<0?-1:1,angle:Math.atan2(dy,dx),
        taps:[],times:M.beatTimes(c.S)});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'hop':'back',big?.29:.16,big?5:3);
      c.fx('rainPond',{a:a,dur:c.e.dur+1.04});
      c.fx('rainWhip',{a:a,dur:c.e.dur+.73});
    },cancel:M.cancelCast
  });
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
// 빗방울은 길게 늘어졌다가 수면에서 튀면 납작해진다.
function bead(g,x,y,z){
  if(z<=.01)return;
  place(g,x,y,0,z);
  poly(g,deep,[-4,0,-1,-5,1,-5,4,0,4,3,2,5,-2,5,-4,3]);
  poly(g,sky,[-3,0,0,-5,3,0,3,3,1,4,-2,4,-3,2]);
  poly(g,dew,[-3,0,0,-5,2,-1,0,2,-3,2]);
  rect(g,white,-2,-1,2,2);rect(g,aqua,1,2,2,1);g.restore();
}
// 빗물이 맺힌 어깨의 연잎. 걸음, 공격, 피격에 따라 젖혀지는 방향과 물방울이 튀는 거리가 다르다.
function drip(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(a,name,calm?'':pose);
  var walk=calm||!step?0:(step===1?1:-1)*sin(pi*w.t);
  var atk=calm?0:w.lunge?sin(pi*w.lunge.t):pose==='atk'?1:0;
  var hit=calm?0:w.hit?sin(pi*w.hit.t):pose==='hit'?1:0;
  var full=w.u.st.wet.t/w.spray.full,f=calm?.28:((v.gclk-a.end.at)*1.38)%1;
  place(g,1.6+h.x*.46+.8*walk,-5.2+h.y*.19-.4*walk,h.angle*.5+.21*walk-.55*atk+.73*hit,h.z);
  poly(g,ink,[-3,0,-1,-2,3,-2,6,1,5,3,1,2,-1,3]);
  poly(g,jade,[-2,0,0,-1,3,-1,5,2,1,1,-1,2]);
  poly(g,lime,[-2,0,-1,-1,3,-1,5,1,1,0]);
  rect(g,a.big?pink:tip,-1,-2,2,2);
  g.rotate(-.5*h.angle-.21*walk+.55*atk-.73*hit);
  bead(g,4+walk+5*atk-7*hit,1+6*f*f-4*atk-6*hit,(.25+.24*sat(full*3))*(1-f*f*.55));
  if(!M.compact(v)&&atk+hit>0)rect(g,white,3+7*atk-8*hit,2-7*(atk+hit),1,2);
  g.restore();
}
// 부채 모양으로 펼친 연잎의 가장자리와 안쪽 잎맥. 꽃잎은 봉오리 바깥쪽부터 벌어진다.
function pad(g,x,y,z,tilt,bloom,small){
  if(z<.04)return;
  place(g,x,y,tilt,z);
  poly(g,ink,[-19,-2,-15,-6,-8,-9,8,-9,16,-6,19,-3,19,2,15,6,6,9,1,1,-4,9,-13,7,-19,3]);
  poly(g,pine,[-18,-2,-10,-7,10,-7,18,-3,18,2,13,6,6,8,1,0,-5,8,-13,6,-18,2]);
  poly(g,jade,[-18,-2,-14,-5,-8,-8,8,-8,15,-5,18,-2,16,2,6,6,1,-1,-5,6,-14,4]);
  poly(g,lime,[-18,-2,-14,-5,-8,-8,8,-8,15,-5,18,-2,8,-4,2,-2,-6,-4,-11,0]);
  poly(g,tip,[-15,-4,-8,-8,7,-8,-6,-6]);
  if(!small){
    poly(g,pine,[-17,-2,-1,-1,-12,4,-5,0]);
    poly(g,pine,[1,-1,9,-6,5,-2,16,0]);
    rect(g,dew,-11,-4,3,1);rect(g,white,-9,-5,1,1);
    bead(g,10,0,.44);
  }
  if(bloom>0){
    for(var i=-2;i<=2;i++){
      place(g,0,-1,i*(.27+.37*bloom),1-.09*Math.abs(i));
      poly(g,berry,[0,2,-5,-4,-5,-10,-1,-17,1,-17,5,-10,5,-4]);
      poly(g,pink,[0,1,-4,-4,-4,-10,0,-16,4,-10,4,-4]);
      poly(g,shell,[-4,-7,-4,-10,0,-16,4,-10,1,-12,-1,-6]);
      poly(g,rose,[0,0,-2,-7,3,-4]);g.restore();
    }
    rect(g,berry,-5,-4,10,5);rect(g,sun,-4,-4,8,3);rect(g,white,-2,-5,4,2);
  }
  g.restore();
}
function local(g,a){
  place(g,a.x,a.y+5,a.angle,1);g.scale(1,a.s);
}
// 연못 가장자리의 얕은 곳은 맑고 물이 빠지는 가운데는 짙다. 걷힌 물은 연잎 밑으로 빨려든다.
function pond(g,a,t,d,small){
  var z=out(t/.25),down=ramp((d-.34)/.62),l=a.len+7;
  local(g,a);g.globalAlpha*=1-down;
  g.scale(1,(a.big?1.05:.74)*(.3+.7*z)*(1-.64*down));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,deep,[-8,-1,-9,6,2,12,l*.28,11,l*.52,15,l*.69,14,l*.74,12,l,11,l+5,5,l,-1]);
    poly(g,pool,[-7,0,-3,6,3,10,l*.31,10,l*.56,14,l*.69,12,l*.73,9,l,10,l+4,4,l,1]);
    poly(g,sky,[-7,0,-3,6,3,10,l*.31,10,l*.56,14,l*.69,12,l*.73,9,l,10,l+4,4,l-4,7,l*.6,8,l*.5,11,4,7]);
    stroke(g,-5,6,l,7,10,3,aqua,dew);
    if(!small)for(var i=0;i<6;i++){
      var u=(t*.52+i/6)%1;
      rect(g,i%2?white:aqua,l*u,5+4*sin(pi*u)+2*sin(13*u),5,1);
    }
    g.restore();
  }
  g.restore();
  for(i=0;i<(small?2:4);i++){
    u=i*.28+.04;s=i%2?-1:1;
    var drop=sat((d-.04*i)/.53),lift=sin(pi*drop),x=a.x+a.dx*u+(a.dy?s*11:0),y=a.y+a.dy*u+(a.dy?5:5+12*s);
    g.save();g.globalAlpha*=1-down;
    pad(g,x+lift*a.s*5,y-lift*8,(i===0?.69:.53)*(.32+.68*z),s*(.09+.24*lift),0,small);
    if(!small&&lift>0)bead(g,x+9,y-20*lift,.54*lift);
    g.restore();
  }
}
// 물길이 어느 쪽을 향해도 비는 아래로 내리고, 잎에 닿을 때만 동그랗게 번진다.
function rainfall(g,a,t,d,small){
  var n=small?9:24;
  g.save();g.globalAlpha*=.8*(1-ramp(d/.44));
  for(var i=0;i<n;i++){
    var u=(i*.618)%1,q=(t*(1.75+.16*(i%3))+i*.73)%1;
    var x=a.x+a.dx*u+(a.dy?(i%7-3)*5:0),y=a.y+a.dy*u+(a.dy?5:6+(i%5-2)*6);
    if(q<.8){
      var h=75*(.8-q);
      poly(g,i%3?dew:white,[x+9+h*.21,y-h-16,x+2+h*.21,y-h,x+h*.21,y-h]);
    }else if(!small)stroke(g,x-7,y,x+7,y,4,2*(1-q)*5,sky,white);
  }
  g.restore();
}
// 3타씩 묶일 때마다 커다란 연잎 하나가 젖혀진다. 위에 고인 물이 먼저 쏟아진 뒤 빈 잎이 접힌다.
function pour(g,a,t,d,small){
  for(var i=0;i<3;i++){
    var begin=i?a.times[3*i-1]:0,end=a.times[i*3+2];
    var f=sat((t-begin)/(end-begin)),tail=sat((t-end)/.32);
    if(!f||tail>=1)continue;
    var up=out(f*2.3),tilt=ramp((f-.38)/.59),z=(1-.84*tail)*up,s=i===1?-a.s:a.s;
    var u=.13+i*.33,tx=a.x+a.dx*u,ty=a.y+a.dy*u,x=tx-s*7,y=ty-29-7*up+6*tilt+16*tail;
    if(a.dy){x+=s*41;y+=7;s=-s;}
    g.save();g.globalAlpha*=(1-tail);
    stroke(g,tx-10*s,ty+4,x,y,10*s,4*z,pine,lime);
    if(tilt>0){
      var xx=x+s*14,yy=y+tilt*9,r=(i===2?26:20)*tilt,reach=out(tilt*1.6);
      for(var j=0;j<(small?1:3);j++){
        var w=(j?3:10)*z,dx=j===0?0:j===1?-12:12;
        stroke(g,xx,yy,xx+(r+dx)*s*reach,yy+(ty-yy+9)*reach,-s*(19-j*4),w,pool,aqua);
        stroke(g,xx,yy-1,xx+(r+dx)*s*reach,yy+(ty-yy+7)*reach,-s*(19-j*4),w*.41,dew,white);
      }
    }
    pad(g,x,y,1.24*z,s*(tilt*.79-.13+tail),0,small);
    if(tilt<1){
      place(g,x+s*tilt*16,y-7+tilt*11,tilt*.6*s,z);
      var h=1-tilt;
      oval(g,0,0,14*h,7*h,deep);oval(g,0,-1,13*h,6*h,aqua);oval(g,-2,-3*h,10*h,3*h,dew);
      rect(g,white,-7,-5,4,2);g.restore();
    }
    g.restore();
  }
}
X.kind('rainPond',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,calm=v.calmN;if(!M.visibleCaster(v,a)||calm&&a.end)return;
  var t=calm?.33:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(d>=.96)return;
  pond(g,a,t,d,small);
  if(a.big){rainfall(g,a,t,d,small);pour(g,a,t,d,small);}
  if(!front(a,v))lash(g,a,v,t,d,small);
  if(calm)return;
  for(var j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],r=(v.gclk-b.at)/.42;if(r>=1)break;
    for(var i=0;i<b.push.length;i++){
      var h=b.push[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      for(var s=-1;s<=1;s+=2)
        stroke(g,h.x,h.y,h.x+h.dx,h.y+h.dy,13*s,7*(1-r),sky,white);
    }
  }
}});
// 낮게 휘두를 땐 등 뒤로 넘겨 적의 얼굴을 비운다. 닿는 순간에만 발치 앞으로 튕긴다.
function front(a,v){
  var b=a.taps[a.taps.length-1];
  return !v.calmN&&(!b||v.gclk-b.at<.058);
}
// 잎에서 풀려나는 채찍. 감아 둔 끝은 펼수록 작아지고, 박자 사이에는 반대쪽부터 휜다.
function lash(g,a,v,t,d,small){
  var calm=v.calmN,n=calm?1:a.taps.length,b=a.taps[n-1],next=a.times[n],prev=a.times[n-1]||0;
  var cast=out(t/a.times[0]),r=ramp((d-.09)/.46);
  if(r>.93||!a.len)return;
  var wait=next==null?0:sat((t-prev)/(next-prev)),s=n%2===0?-1:1;
  var snap=b&&!calm?1-ramp((v.gclk-b.at)/.102):0,wind=sin(pi*wait)*(1-r);
  var length=(a.len-5)*(.04+.96*cast)*(1-r)*(.95+.07*snap-.18*wind);
  var h=(a.big?27:19)*(s*wind+.73*sin(pi*r)-.74*(1-cast)),curl=1-cast+.53*wind+.78*r;
  var size=(a.big?.89:.79)*(1-r*r);
  // 여진 도중 자리를 벗어나도 공격은 처음 정한 물길을 벗어나지 않는다.
  place(g,a.x,a.y-3,a.angle,1);g.scale(1,a.s);g.translate(6,0);
  g.globalAlpha*=1-r*r;
  var xx=0,yy=0,u,j,k,m=small?12:25;
  g.beginPath();g.moveTo(0,0);
  for(j=1;j<=m;j++){
    u=j/m;
    xx=Math.round(length*u);
    yy=Math.round(h*sin(pi*u)*(1.1*cos(pi*u+t*2)+.72)-3*sin(pi*u)+snap*7*sat(u*6));
    g.lineTo(xx,yy);
  }
  var rad=(a.big?15:12)*curl;
  if(rad>1)for(j=1;j<=14;j++){
    u=j/14;k=u*5.2;
    xx=length+rad*sin(k)*(1-.48*u);
    yy=-rad*(1-cos(k)*(1-.48*u));
    g.lineTo(Math.round(xx),Math.round(yy));
  }
  g.lineCap=g.lineJoin='round';
  if(a.big){
    g.save();g.globalAlpha*=.67;
    g.strokeStyle=pool;g.lineWidth=16*size;g.stroke();
    g.strokeStyle=aqua;g.lineWidth=13*size;g.stroke();
    g.strokeStyle=white;g.lineWidth=10*size;g.stroke();g.restore();
  }
  g.strokeStyle=berry;g.lineWidth=9.5*size;g.stroke();
  g.strokeStyle=rose;g.lineWidth=7*size;g.stroke();
  g.strokeStyle=pink;g.lineWidth=4.6*size;g.stroke();
  g.strokeStyle=snap>.7?white:shell;g.lineWidth=1.6*size;g.stroke();
  place(g,xx,yy,r*3-(rad>1?1:0),size*(1+.14*snap));
  poly(g,berry,[-8,-2,-5,-5,3,-6,7,-3,7,3,3,6,-4,5,-8,2]);
  poly(g,rose,[-6,-2,-4,-4,3,-5,6,-2,6,2,3,5,-3,4,-6,2]);
  poly(g,pink,[-6,-2,-4,-4,3,-5,6,-2,5,1,-3,2,-6,1]);
  poly(g,shell,[-5,-1,-3,-4,2,-4,4,-2,0,-2,-2,0]);rect(g,white,0,-4,3,2);
  g.restore();
  if(!small)for(j=0;j<4;j++){
    k=(.16*j+.4+t*1.7)%1;
    bead(g,xx-10*k,yy+5+12*k*k,.56*(1-k));
  }
  g.restore();
}
// 맞은 칸에서만 터지는 흰 물꽃. 행동 게이지가 줄어든 만큼 금빛 방울이 아래로 빠진다.
function spray(g,a,b,v,d,small){
  var kick=1-ramp(d/(a.end?.32:a.big?.19:.14)),i,w;
  if(kick>0)for(i=0;i<b.hits.length;i++){
    w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    var s=(i+a.taps.length)%2?-1:1;
    place(g,w.x*16+8+s*3,w.y*16+11,.28*s,kick*(a.end?.96:.67));
    g.scale(s,1);
    poly(g,sky,[-6,1,-2,-2,-4,-9,1,-6,5,-12,10,-13,7,-11,5,-5,9,-8,12,-6,6,-4,4,0]);
    poly(g,dew,[-6,1,0,-1,-3,-7,2,-4,5,-11,10,-13,6,-10,3,-3,9,-7,11,-6,5,-3,3,0]);
    poly(g,white,[-3,0,1,-1,5,-9,3,-2,7,-4,4,-1]);
    if(!small)bead(g,7,-18+kick*5,.56);
    g.restore();
  }
  if(d>=.6)return;
  for(i=0;i<b.loss.length;i++){
    var drop=b.loss[i];w=v.vu[drop.id];if(!w||w.gone||w.u.veil)continue;
    var z=1-ramp((d-.28)/.32);
    place(g,w.x*16+8,w.y*16+9+16*ramp(d/.6),0,z*(.5+.5*sat(drop.n/40)));
    poly(g,ink,[-6,-3,0,0,6,-3,6,1,0,6,-6,1]);poly(g,sun,[-5,-2,0,1,5,-2,5,1,0,4,-5,1]);
    rect(g,white,-1,1,2,2);g.restore();
  }
}
X.kind('rainWhip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,calm=v.calmN;if(!M.visibleCaster(v,a)||calm&&a.end)return;
  var now=v.gclk,d=a.end?now-a.end.at:0,small=M.compactCast(v);
  if(d>.61)return;
  if(front(a,v))lash(g,a,v,now-a.at,d,small);
  var b=a.taps[a.taps.length-1];
  if(b&&!calm)spray(g,a,b,v,now-b.at,small);
}});
// 마지막에 빗줄기가 가늘어지면 채찍이 지나간 자리에서만 꽃이 핀다.
M.solo.tsuyu={floor:1,delay:.06,span:.94,
  scene:function(g,p){
    var a=p.rainwhip;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    local(g,a);
    var y=(p.aw?13:9)*sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)
      stroke(g,0,4,a.len,4,s*(14+y),1.45,sky,white);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rainwhip;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<3;i++){
      var q=sat((t-i*.098)/.79);if(!q||q>=1)continue;
      var u=.82-.31*i,z=out(3*q)*(1-ramp((q-.67)/.33)),s=i%2?-1:1;
      var x=a.x+a.dx*u+(a.dy?s*16:0),y=a.y+a.dy*u+(a.dy?6:s>0?26:-12);
      pad(g,x,y+4*sin(pi*q*2),z*(i===1?1.1:.82),.13*s*cos(9*q),out(q*1.58),false);
      for(var j=-1;j<=1;j+=2)bead(g,x+j*(5+15*q),y-26*sin(pi*q),.65*z);
    }
  }
};
})(DS);
