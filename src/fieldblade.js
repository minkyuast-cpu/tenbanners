// 꽃밭의 두 칼길과 네 송이의 빛. 도발은 검에, 보호막은 꽃받침에 따로 남긴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111735',night='#1a2e66',blue='#2650ce',sky='#33a9ff',ice='#82f4ff',white='#f7ffff',
    bronze='#a45126',gold='#ffbd38',sun='#fff29a',mint='#50ffbd',rose='#ff759c',lilac='#bd94ff';
var colors=[mint,rose,sun,lilac];
function read(c,ev,i){
  var a=c.fieldblade,v=c.V,e=ev[i],ids=e.ids||[],b={i:e.i,at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last){
    a.end=b;a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  }
  // 한 화면 안에서 여러 번 맞아도 실제 피해, 밀린 거리와 가호를 각각 확인한다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(e.last){
      if(h.t==='taunt')M.readTaunt(c,h,ids,sword);
      if(h.id===a.id)M.wardEvent(c,w,ev,i,guard);
      if(a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0&&w&&w.u.side===c.u.side)a.gifts.push(h.id);
    }
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(e.t!=='beat')return;
  if(!e.last){
    if(b.hits.length)c.sfx(a.big?'starFall':'slash').shake(a.big?.14:.11);
    if(e.i===a.beats.length-2){a.lift=b.at;if(a.big)c.sfx('fallWhistle');}
    return;
  }
  c.boom(a.big?'quakeHit':'starFall').shake(a.big?.45:.28);
  if(b.hits.length)c.stop(a.big?.09:.06);
  if(c.v&&c.v.vow&&c.v.vow.a===a)c.sfx('shield');
  if(v.calmN)return;
  c.light(e.from[0],e.from[1],a.big?44:34,ice,.73,.42);
  if(a.big)c.flash(sun,.073).wash(blue,.074,.64);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('himmel',big),{tier:big?5:4,own:1,guest:'himmel',
    motion:big?'네 송이의 빛을 모아 큰 검 내리기':'꽃밭을 두 번 베고 칼 꽂기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.51).castPose(ice).sfx(big?'chant':'swoosh');
      M.windup(c,'rise',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'fieldblade',read,{owner:c.u,big:big,s:c.u.face<0?-1:1,
        beats:c.S.beats,span:c.e.dur-c.S.beats[c.S.beats.length-2],taps:[],calls:[],gifts:[],push:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('blueMeadow',{a:a,dur:c.e.dur+1.56});
      c.fx('bloomBlade',{a:a,dur:c.e.dur+1.24});
    },cancel:M.cancelCast
  });
});
function gleam(g,x,y,z,col){
  place(g,x,y,0,z);
  poly(g,col,[0,-10,2,-2,8,0,2,2,0,10,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,6,0,1,1,0,6,-1,1,-6,0,-1,-1]);g.restore();
}
// 칼등 사이에 박힌 네 보석. 내려찍는 순간 꽃받침이 옆으로 펼쳐진다.
function steel(g,b,open,small){
  poly(g,ink,[-4,-17,0,-21,4,-17,3,-13,3,4,7,8,5,31,0,44,-5,31,-7,8,-3,4,-3,-13]);
  poly(g,blue,[-2,-16,2,-16,2,0,-2,0]);poly(g,gold,[-3,-17,0,-19,3,-17,2,-14,-2,-14]);
  if(!small)for(var j=-13;j<=-8;j+=3)poly(g,sun,[-2,j,2,j-1,2,j,-2,j+1]);
  poly(g,ice,[0,0,5,8,4,31,0,41,-4,31,-5,8]);
  poly(g,white,[0,0,0,41,-4,31,-5,8]);
  poly(g,b?blue:sky,[0,1,4,9,3,26,0,38]);
  poly(g,sky,[0,9,2,17,0,34,-2,17]);
  poly(g,ink,[0,3,3,8,0,16,-3,8]);poly(g,gold,[0,4,2,8,0,13,-2,8]);
  if(!small){
    poly(g,white,[0,29,4,21,4,24,0,32]);
    poly(g,white,[0,19,4,12,4,14,0,21]);
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(.47*(1-open));
    if(b){
      poly(g,ink,[0,0,6,-7,11,-6,19,-13,18,-5,14,1,6,4]);
      poly(g,bronze,[3,0,7,-6,12,-4,17,-10,16,-4,13,0,6,3]);
      poly(g,gold,[2,1,7,-5,11,-4,17,-10,14,-3,9,0]);
      poly(g,sun,[4,-1,7,-5,11,-4,17,-10,12,-3,8,-3]);
    }
    poly(g,ink,[0,-3,9,0,15,-4,13,3,9,6,5,5,0,8]);
    poly(g,b?sky:gold,[1,-2,10,1,13,-2,12,2,9,4,5,3,0,6]);
    poly(g,b?ice:sun,[1,-2,10,1,13,-2,10,3,6,2]);
    g.restore();
  }
  poly(g,ink,[-7,0,-3,-5,0,-7,3,-5,7,0,0,8]);
  poly(g,gold,[-5,0,0,-6,5,0,0,6]);poly(g,night,[-4,0,0,-4,4,0,0,4]);
  poly(g,b?mint:ice,[-3,0,0,-3,3,0,0,3]);poly(g,white,[-3,0,0,-3,0,0]);
  if(b&&!small)for(var i=0;i<4;i++){
    var x=(i<2?-1:1)*(i%2?11:7);
    poly(g,ink,[x-2,-1,x,-4,x+2,-1,x,2]);poly(g,colors[i],[x-1,-1,x,-3,x+1,-1,x,1]);
  }
}
// 작은 꽃의 외곽은 계단 모양으로 두고, 양옆 잎은 바람이 지나는 쪽으로 기울인다.
function flower(g,x,y,z,col,lean){
  place(g,x,y,lean,z);
  poly(g,ink,[-1,6,-5,4,-6,1,-3,1,0,3,4,1,6,1,4,5,1,6]);
  poly(g,'#25c792',[-5,2,-2,3,0,4,4,2,3,4,0,5]);
  poly(g,night,[-5,0,-5,-4,-2,-4,-2,-6,2,-6,2,-4,5,-4,5,0,4,0,4,2,2,2,0,1,-2,2,-4,2,-4,0]);
  poly(g,col,[-4,-1,-4,-3,-1,-3,-1,-5,1,-5,1,-3,4,-3,4,-1,2,-1,3,1,1,1,0,0,-1,1,-3,1,-2,-1]);
  g.fillStyle=white;g.fillRect(-3.5,-3,2,1);g.fillRect(-1,-5,2,1);
  g.fillStyle=gold;g.fillRect(-1,-2,2,2);g.restore();
}
function petal(g,col){
  poly(g,blue,[0,0,-6,-6,-7,-15,-3,-20,0,-18,3,-20,7,-15,6,-6]);
  poly(g,col,[0,0,-5,-7,-6,-14,-3,-19,0,-16,3,-19,6,-14,5,-7]);
  poly(g,white,[0,-1,-5,-7,-6,-14,-3,-19,-3,-10]);
  poly(g,sky,[0,-1,0,-10,2,-6,5,-9,3,-4]);
}
// 중심은 비워 두고 바깥으로 잎이 터진다. 발밑 꽃은 충격이 지나간 뒤에도 조금 남는다.
function meadow(g,a,t,d,small,still){
  var b=a.big,r=b?50:39,u=still?1:out((t+.04)/(b?.64:.36)),i;
  var hit=d<0?0:still?1:out((d+.022)/.32);
  var n=small?10:b?24:18;
  g.save();g.scale(1,.66);
  g.save();g.globalAlpha*=.68;
  oval(g,0,0,r*u,r*u,ink);g.restore();
  if(!small){
    g.save();g.scale(u,u);
    for(i=0;i<12;i++){
      g.rotate(pi/6);
      poly(g,'#123e51',[r-24,0,r-10,-10,r+1,-11,r-4,-3,r+6,-1,r-3,4,r-15,6]);
      poly(g,'#147e79',[r-20,0,r-9,-7,r,-10,r-4,-5,r-12,-1,r+3,-1,r-3,2,r-16,3]);
    }
    g.restore();
  }
  if(d>=0){
    g.save();g.globalAlpha*=.83*(1-ramp((d-.42)/.61));g.scale(hit,hit);
    for(i=0;i<(b?8:6);i++){
      place(g,0,0,2*pi*i/(b?8:6)+(still?0:.41*hit),b?2.88:2.26);
      g.scale(b?.71:.84,1);
      petal(g,b?colors[i%4]:i%2?sky:ice);
      if(!small){
        poly(g,white,[-1,-4,0,-14,1,-10,0,-6]);
        poly(g,sun,[0,-6,3,-12,4,-15,4,-11]);
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
  for(i=0;i<n;i++){
    var q=2*pi*i/n,dist=r*((d<0?1:1+.066*hit)+.14*cos(i*2.73)),k=still?1:out(3*u-1.76*(i%5)/5);
    if(!k)continue;
    var sway=still?0:.27*sin(i*3+t*6),xx=cos(q)*dist,yy=sin(q)*dist*.66;
    flower(g,xx*k,yy*k,k*(.86+.17*cos(i*7)+.13*hit),b&&i%3===0?colors[i%4]:i%2?sky:ice,sway);
  }
}
X.kind('blueMeadow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  if(d>=1.46)return;
  var x=a.end?a.x:w.x*16+8,y=a.end?a.y:w.y*16+8;
  place(g,x,y+5,0,1);g.globalAlpha*=1-ramp((d-.68)/.78);
  meadow(g,a,t,d,M.compactCast(v),v.calmN);g.restore();
  if(d<0||d>=.49||v.calmN)return;
  for(var j=0;j<a.push.length;j++){
    var h=a.push[j],q=out(d/.23),k=ramp((d-.11)/.38);
    stroke(g,h.x+h.dx*k,h.y+h.dy*k,h.x+h.dx*q,h.y+h.dy*q,3,7*(1-k),blue,ice);
  }
}});
// 한 번은 바깥으로 휘두르고 다음엔 반대쪽에서 되밴다.
function slice(g,angle,len,small){
  var n=small?10:21;
  for(var i=0;i<3;i++){
    g.beginPath();
    var span=len*(1-.08*i);
    for(var j=0;j<=n;j++){
      var t=j/n,q=angle-t*span,r=40-(i?2:0)*sin(t*pi);
      g.lineTo(cos(q)*r,sin(q)*r);
    }
    for(j=n;j>=0;j--){
      t=j/n;q=angle-t*span;r=40-(14-i*5)*sin(t*pi);
      g.lineTo(cos(q)*r,sin(q)*r);
    }
    g.closePath();g.fillStyle=i===0?blue:i===1?ice:white;g.fill();
  }
}
function sweep(g,a,t,small){
  var back=t>a.beats[0],k=back?sat((t-a.beats[0])/(a.beats[1]-a.beats[0])):sat(t/a.beats[0]);
  var turn=back?-1:1,theta=back?pi-1.42*pi+1.67:-1.67;
  var q=theta+pi*1.42*ramp(k),x=cos(q),y=.67*sin(q);
  g.save();g.scale(turn,1);
  if(k>.01){
    g.save();g.scale(1,.67);
    slice(g,q,3.78*out(k*2.3),small);
    if(!small)for(var j=0;j<4;j++){
      place(g,39*cos(q-.57*j),39*sin(q-.57*j),q+2*j,.32);
      petal(g,j%2?sky:ice);g.restore();
    }
    g.restore();
  }
  var z=Math.hypot(x,y);
  place(g,7*x,7*y,Math.atan2(y,x)-pi/2,.8*z);
  steel(g,false,1,small);g.restore();g.restore();
}
// 네 꽃이 차례로 안쪽을 벤다. 마지막 꽃이 닫힌 뒤에만 빛이 칼자루로 모인다.
function compass(g,a,t,lift,small){
  var q=lift<0?0:ramp(lift/.51);
  if(q>=1)return;
  for(var i=0;i<4;i++){
    var s=i%2?1:-1,row=i<2?-1:1;
    var pulse=sat((t-a.beats[i]+.24)/.31),f=sin(pi*pulse);
    var x=s*(49-15*f)*(1-q)+10*q,y=row*(24-8*f)*(1-q)-45*q-12*sin(pi*q);
    var z=(.44+.25*out((t+.04)/.19)+.42*f)*(1-.7*q);
    if(f>.01){
      stroke(g,x,y,-x*1.21,-y-.1,s*26,12*f,colors[i],white);
      if(!small)stroke(g,x,y,-x,-y,-s*15,4*f,ice,white);
    }
    place(g,x,y,.7+row*s*(.26*t+pulse*1.13+q),z);
    for(var j=0;j<5;j++){
      g.rotate(pi*.4);
      place(g,0,-1,0,.68);g.scale(1.19,1);petal(g,colors[i]);g.restore();
    }
    oval(g,0,0,5,5,ink);oval(g,0,0,3.8,3.8,gold);
    gleam(g,0,0,.79,sun);g.restore();
  }
}
// 0.1초씩 넘겨도 검 끝이 닿는 때는 마지막 타격이다. 큰 검은 공중에서 세운 뒤 가속한다.
function plant(g,a,u,d,small,still){
  var b=a.big,fall=still||d>=0?1:b?sat((u-.52)/.48):u;
  var q=fall*fall,settle=still?1:out(d/.19),pull=still?0:ramp((d-.53)/.43);
  var z=b?.48+.77*q:1.12,angle=b?0:.58-.35*q;
  var x=10+(b?1:5)*(1-q),y=7-(1-q)*(b?33:16)-6*pull;
  var open=b?(.14+.86*settle):1;
  if(!b&&fall<1){
    // 거꾸로 벤 칼끝이 위에서 돌아서며 땅을 향한다.
    var flip=out(fall/.8);
    x=-4+(x+4)*flip+28*sin(pi*flip);y=-28+(y+28)*flip-9*sin(pi*flip);
    angle=3+(angle-3)*flip;z=.54+.58*flip;
  }
  if(b&&u<.2&&!still)return;
  place(g,x,y,angle,z);g.globalAlpha*=(still?1:b?out((u-.2)/.22):1)*(1-ramp((d-.55)/.42));
  if(b&&!still){
    for(var i=-1;i<=1;i+=2){
      var h=1-ramp((d-.05)/.34);
      stroke(g,0,-95,4*i,-16,23*i,7*h,sky,ice);
      stroke(g,i*12,-84,i*17,-41,-13*i,4*h,gold,sun);
    }
  }
  g.translate(0,-43);
  steel(g,b,open,small);
  if(!still){
    if(b)gleam(g,0,-1,.68+.42*sin(pi*fall),sun);
    gleam(g,-2,9+25*sat((d+.1)*1.78),.73,ice);
  }
  g.restore();
}
// 칼끝에서 튄 꽃잎은 앞뒤로 다른 높이에서 뒤집혀 떨어진다.
function shower(g,a,d,small){
  var n=small?6:a.big?16:12;
  for(var i=0;i<n;i++){
    var q=sat(d/(.71+.14*(i%4))),angle=2*pi*i/n;
    if(!q||q===1)continue;
    var k=out(q),h=4*q*(1-q),height=(a.big?41:32)+11*cos(i*2.85);
    var x=9+cos(angle)*k*(a.big?61:45),y=6+sin(angle)*k*27-height*h;
    place(g,x,y,i+q*6,.38*(1-q*q));
    g.scale(cos(8*q+i),1);
    petal(g,a.big?colors[i%4]:ice);g.restore();
  }
  if(d>=.45)return;
  var rise=out((d+.015)/.26),fade=1-ramp((d-.055)/.395);
  place(g,10,7,0,rise*(a.big?1:.75));
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,fade);
    poly(g,blue,[0,3,7,-7,25,-12,18,-6,38,-10,55,-3,25,-4,16,-1,35,2,9,5]);
    poly(g,ice,[0,3,8,-6,22,-10,12,-4,37,-9,54,-3,29,-5,19,-3,9,2]);
    poly(g,white,[0,3,6,-4,16,-7,10,-2,38,-8,23,-3,10,2]);g.restore();
  }
  gleam(g,0,0,2*fade,sun);g.restore();
}
X.kind('bloomBlade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:-1;if(d>=1.16)return;
  var t=v.gclk-a.at,small=M.compactCast(v),still=v.calmN;
  var lift=a.lift==null?-1:sat((v.gclk-a.lift)/a.span);
  place(g,a.end?a.x:w.x*16+8,a.end?a.y:w.y*16+8,0,1);g.scale(a.s,1);
  if(still||lift>=0||a.end)plant(g,a,a.end||still?1:lift,d,small,still);
  else if(!a.big)sweep(g,a,t,small);
  if(!still&&a.big&&!a.end)compass(g,a,t,lift,small);
  if(!still&&a.end)shower(g,a,d,small);
  g.restore();
  // 1틱에 연달아 맞았을 때는 마지막 칼끝만 남겨 대상의 얼굴을 가리지 않는다.
  var j=a.taps.length-1,b=a.taps[j];
  if(!b||still)return;
  var k=1-sat((v.gclk-b.at)/.135);if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var m=v.vu[b.hits[i]];if(!m||m.gone||m.u.veil)continue;
    place(g,m.x*16+8,m.y*16+6,j%2?.82:-.72,k);
    stroke(g,-11,0,12,0,3,5,a.big?colors[b.i%4]:sky,white);g.restore();
  }
}});
// 걷는 발에 맞춰 검을 들고, 평타 때만 상대 쪽으로 내민다.
function sway(w,v,step){return !v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;}
function sword(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),walk=sway(w,v,step),l=!v.calmN&&w.lunge;
  var k=l?sin(pi*sat(l.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var angle=h.angle-.94+.22*walk-.48*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+1.2*k-hit,h.y+.69*walk,angle-pi/2,h.z*(a.big?.33:.29)*(1+.22*k));
  if(k>.01)stroke(g,-23*k,12,1,44,-7*k,13*k,a.big?gold:sky,white);
  g.translate(0,5);steel(g,a.big,.57+.43*k,true);g.restore();
}
// 막아 낼 수 있는 양이 줄어들면 꽃잎도 안쪽으로 접힌다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),walk=sway(w,v,step);
  var block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.26);
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-5+9*block+1.2*k,-4.5+.65*walk-block,.33*walk+.71*block,.23+.08*left+.15*block);
  poly(g,ink,[0,-18,15,-7,11,9,0,18,-11,9,-15,-7]);
  poly(g,a.big?gold:sky,[0,-16,13,-6,10,8,0,16,-10,8,-13,-6]);
  poly(g,night,[0,-13,11,-5,8,7,0,13,-8,7,-11,-5]);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);place(g,0,0,.13+.56*(1-left),.37+.31*left);
    petal(g,a.big?colors[i]:ice);g.restore();
  }
  gleam(g,0,0,.81+block,sun);g.restore();
}
M.solo.himmel={floor:0,delay:.23,span:.89,
  scene:function(g,p){
    var a=p.fieldblade;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    for(var i=-1;i<=1;i+=2){
      var r=(a.big?49:39)*(.62+.38*p.h);
      stroke(g,p.x-r,p.y+5,p.x+r,p.y+5,i*r*1.39,3,a.big?gold:sky,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.fieldblade,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    var r=M.worn(v,w,'vow'),q=ramp(t),h=sin(pi*q);
    // 게이지를 실제로 받은 동료에게 꽃씨를 보내고 네 빛은 아직 남아 있는 보호막으로 돌아간다.
    if(r&&r.a===a)for(var i=0;i<4;i++){
      var x=(i%2?1:-1)*44,y=(i<2?-1:1)*21;
      var dx=w.x*16+8+(w.u.face<0?5:-5)-a.x,dy=w.y*16+11-a.y;
      place(g,a.x+x*(1-q)+dx*q,a.y+y*(1-q)+dy*q-17*h,i*1.57+2*q,.54-.34*q);
      petal(g,colors[i]);g.restore();
    }
    for(i=0;i<a.gifts.length;i++){
      var m=v.vu[a.gifts[i]];if(!m||m.gone||m.u.dead||m.u.veil)continue;
      var xx=a.x+(m.x*16+8-a.x)*q,yy=a.y+(m.y*16+5-a.y)*q-28*h;
      flower(g,xx,yy,1.33,colors[i%4],q*4);
      gleam(g,xx,yy,.81*h,sun);
    }
  }
};
})(DS);
