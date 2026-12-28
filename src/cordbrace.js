// 세 겹 금줄은 당겨서 거두고, 두 팔의 쇠판은 마주 닿을 때마다 접혔다 펴진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#180f2a',rust='#95292a',red='#ff5a1b',gold='#ffb623',sun='#fff26c',snow='#fffdee',
    navy='#142957',blue='#1855b8',sea='#10c1d8',ice='#94fff4';
function read(c,ev,i){
  var a=c.cordbrace,v=c.V,e=ev[i],b={at:v.gclk,hits:[],blocks:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,e.ids,carry);
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&M.wardEvent(c,w,ev,i,guard))a.allies.push(h.id);
      continue;
    }
    if(w.u.veil||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type===(c.u.dtype||'phys')&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.allies.length)c.sfx('shieldUp');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    if(!v.calmN&&a.beats.length===1)c.lunge(a.dx,a.dy);
    if(a.big){var clapHit=e.t==='beat';c.sfx(clapHit?'shieldSlam':'swoosh').shake(clapHit?.16:.07);}
    else c.sfx(e.i?'whirl':'hf_whip').shake(.15);
    return;
  }
  c.boom(a.big?'stibuClang':'hf_whip').shake(a.big?.43:.27).stop(a.big?.085:.06);
  if(v.calmN)return;
  c.light((a.x-8+a.dx*12)/16,(a.y-8+a.dy*12)/16,a.big?44:35,a.big?ice:sun,.74,.34);
  if(a.big)c.flash(ice,.085).wash(blue,.09,.51);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('wonder',big),{tier:big?5:4,guest:'wonder',own:1,
    motion:big?'팔찌를 맞부딪쳐 여덟 겹 물결 보내기':'금줄을 꼬아 던지고 조여 당기기',
    cast:function(c){
      var o=c.e.from,tip=c.tiles[c.tiles.length-1]||o,times=M.beatTimes(c.S);
      var dx=tip[0]-o[0],dy=tip[1]-o[1],len=Math.hypot(dx,dy),angle=len?Math.atan2(dy,dx):c.ang;
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(big?ice:gold).sfx(big?'charge':'swoosh');
      M.windup(c,big?'rise':'back',times[0],big?3:6);
      // 1타 뒤에 움직일 수 있다. 줄은 처음 겨눈 칸에 두고 방패는 받는 이의 새 자리를 찾는다.
      var a=M.bindCast(c,'cordbrace',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,
        angle:angle,dx:cos(angle),dy:sin(angle),len:16*len,times:times,beats:[],calls:[],allies:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('braceLoom',{a:a,dur:c.e.dur+1.45});
      c.fx('braceSurge',{a:a,dur:c.e.dur+1.02});
      if(!c.calm)c.light(c.ux,c.uy,35,big?sea:gold,.51,times[0]);
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[0,-13,3,-3,10,0,3,3,0,13,-3,3,-10,0,-3,-3]);
  poly(g,snow,[0,-9,1,-1,7,0,1,1,0,9,-1,1,-7,0,-1,-1]);g.restore();
}
// 줄을 잠그는 쐐기와 팔찌의 축, 방패의 한가운데가 같은 모양이다.
function pin(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,ink,[-9,0,-5,-7,4,-7,9,0,4,7,-5,7]);
  poly(g,gold,[-7,0,-4,-6,4,-6,7,0,4,6,-4,6]);
  poly(g,sun,[-7,0,-4,-6,4,-6,7,0,3,-3,-3,-3,-5,1]);
  poly(g,navy,[-5,0,0,-5,5,0,0,5]);poly(g,sea,[-3,0,0,-4,3,0,0,3]);
  poly(g,snow,[-3,0,0,-4,2,-1,-1,-1]);g.restore();
}
// 한쪽 가장자리 가닥을 가운데로 넘긴 다음 반대편을 넘긴다. 세 가닥이 한 번씩 위로 온다.
function twist(g,len,amp,w,small,bend){
  var n=Math.max(2,Math.round(len/(small?15:8))),dx=len/n,arc=bend||0;
  g.save();g.lineJoin=g.lineCap='round';
  for(var j=0;j<3;j++){
    for(var pass=0;pass<3;pass++){
      g.beginPath();
      for(var i=0;i<n;i++){
        var x=i*dx,d=i%2?1:-1,y=arc*sin(pi*i/n),z=arc*sin(pi*(i+1)/n);
        var p=y+(j===0?-d:j===1?0:d)*amp,r=z+(j===0?-d:j===1?d:0)*amp;
        g.moveTo(x,p);g.bezierCurveTo(x+.35*dx,p,x+.65*dx,r,x+dx,r);
      }
      g.strokeStyle=pass===0?rust:pass===1?j===0?red:gold:j===2?snow:sun;
      g.lineWidth=w*(pass===0?1.63:pass===1?1:.38);g.stroke();
    }
  }
  g.restore();
}
function loop(g,x,y,r,k,a,w){
  place(g,x,y,a,1);
  for(var i=0;i<3;i++){
    g.beginPath();g.ellipse(0,0,r,r*k,0,0,pi*2);
    g.strokeStyle=i===0?rust:i===1?gold:snow;
    g.lineWidth=w*(i===0?1.75:i===1?1:.35);g.stroke();
  }
  g.restore();
}
function coil(g,a,t,d,small,still){
  var n=a.beats.length,T=a.times;
  var launch=still?1:ramp((t/T[0]-.22)/.78),tight=still?.52:ramp((t-T[0])/(T[1]-T[0]));
  var pull=still?0:ramp((t-T[1])/(T[2]-T[1])),back=still?0:ramp(d/.42);
  var len=a.len*(.08+.92*launch)*(1-back),r=20+6*(1-launch)-12*tight+6*back;
  var wave=still?0:sin(15*t),spin=still?0:2.7*(launch-1)+.45*wave;
  if(!len)return;
  g.save();g.globalAlpha*=1-back;
  var open=still?.52:1-ramp((t-T[0])/.21);
  var bow=(a.dx<0?-1:1)*(1-back)*(9+10*open+5*sin(pi*pull));
  if(open){
    g.save();g.globalAlpha*=open;
    var bend=31*open+14;
    stroke(g,0,0,len,0,-bend,6,red,sun);
    if(!small)stroke(g,-7,0,len+8,0,-bend*1.31,3,rust,gold);
    g.restore();
  }
  twist(g,len,1.6+3.1*open,2.4+.85*open,small,bow);
  if(open){
    g.save();g.globalAlpha*=open;
    loop(g,len,0,r,.66,spin,4);
    if(!small)loop(g,len,0,r+3,.63,spin+.39,1.6);
    glint(g,len+r*cos(spin),r*sin(spin),1.1-.37*tight,sun);
    g.restore();
  }
  var x=len*(1-pull)-r*.73*open,y=bow*sin(pi*pull);
  pin(g,x,y,.78+pull*.34);
  if(n&&!still&&pull>.02)glint(g,x,y-5,.86,sun);
  g.restore();
}
// 굽은 소매 끝의 날개판은 핀을 중심으로 젖힌다. 안으로 접으면 금테가 한 줄로 닫힌다.
function vane(g,k,small){
  poly(g,ink,[2,7,-7,8,-18,5,-29,0,-36,-8,-21,-6,-25,-11,-6,-8,3,-3]);
  poly(g,gold,[0,6,-8,6,-18,4,-29,-2,-33,-6,-18,-4,-22,-9,-6,-6,2,-2]);
  poly(g,navy,[-3,4,-13,4,-27,-3,-14,0,-18,-6,-6,-5,0,-2]);
  poly(g,k>.6?ice:sea,[-4,3,-10,2,-23,-3,-11,0,-14,-4,-7,-2]);
  if(!small)poly(g,snow,[-33,-6,-19,-2,-12,-2,-28,-2]);
}
function cuff(g,k,small){
  // 팔 안쪽은 짙은 쪽빛, 바깥 판은 금빛으로 칠해 뒤집혀도 두 짝이 갈린다.
  poly(g,ink,[-20,-15,-3,-13,11,-10,15,-6,16,8,8,13,-9,14,-20,16,-23,10,-20,2,-24,-10]);
  poly(g,gold,[-19,-13,-3,-11,11,-8,13,-5,14,8,8,11,-18,14,-21,10,-18,2,-22,-9]);
  poly(g,navy,[-16,-10,8,-8,10,8,7,10,-15,11,-17,4]);
  poly(g,blue,[-14,-8,5,-6,7,5,-15,1]);
  poly(g,ice,[-20,-9,-18,-13,4,-9,8,-7,-16,-9,-17,-2]);
  poly(g,rust,[-19,4,-16,11,6,10,-18,14,-21,10]);
  poly(g,sun,[7,-9,12,-6,13,7,10,9,10,-3]);
  if(!small)for(var j=0;j<3;j++){
    place(g,-8,0,.21-j*.12-(.17+j*.31)*k,.88-.08*j);
    vane(g,k,small);g.restore();
  }
  else{place(g,-6,0,-.52*k,.85);vane(g,k,true);g.restore();}
  // 앞에 네 마디로 접히는 손등과 엄지 덮개가 있다.
  poly(g,ink,[12,-8,21,-10,26,-7,28,3,24,9,15,9,11,5]);
  for(var i=0;i<4;i++){
    var x=14+(i===0||i===3?-1:1),y=-8+i*4.1;
    poly(g,i<2?ice:sea,[x,y,x+7,y-.6,x+10,y+1,x+9,y+3,x+1,y+3.5]);
    if(!small)poly(g,i<2?snow:blue,[x+3,y+.3,x+7,y-.6,x+10,y+1,x+8,y+2]);
  }
  poly(g,ink,[9,-7,14,-11,21,-9,18,-4,15,0,9,-1]);
  poly(g,gold,[10,-7,14,-9,19,-8,14,-2,10,-3]);
  pin(g,-2,0,1.27);
}
// 잇달아 부딪칠 때마다 쇠판이 벌어지며 다음 짝이 들어올 틈을 만든다.
function clap(g,a,t,d,still,small){
  var n=a.beats.length,T=a.times,fade=ramp((d-.21)/.46);
  if(fade===1)return;
  var part=n===T.length?0:sat((t-(T[n-1]||0))/(T[n]-(T[n-1]||0)));
  var beat=still?.6:n===0?1-ramp(part):n===T.length?out(d/.4):sin(part*pi);
  var power=still?0:ramp((t-T[4])/(T[6]-T[4]));
  var z=(.59+.32*power+(still?0:.05*(n%2)))*(1-.6*fade)*(small?.87:1);
  var split=(still?13:n===0?24:7+power*9)*beat;
  var offset=5+13*power;
  g.save();g.globalAlpha*=1-fade;
  for(var s=-1;s<=1;s+=2){
    var swing=still?.4:(n%2?s:-s)*sin(part*pi);
    g.save();g.scale(1,s);
    g.translate(offset+3*swing,11*z+split+fade*13);g.rotate(-.53+.37*beat);
    g.scale(z,z);
    cuff(g,beat,small);g.restore();
  }
  if(!still&&n)glint(g,offset+6,0,(1-beat)*(.91+.74*power),sun);
  g.restore();
}
// 접어 넣은 쇠판의 V자 모서리에서 같은 모양의 물결이 나간다.
function ripple(g,x,z,cold,small){
  place(g,x,0,0,z);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,cold?navy:rust,[-19,0,-7,0,-16,10,-10,9,-19,18,-34,21,-20,25,-33,42,-11,31,1,15,6,0]);
    poly(g,cold?blue:red,[-6,0,-11,8,-6,7,-17,19,-29,21,-17,24,-31,40,-12,30,-2,16,4,0]);
    poly(g,cold?sea:gold,[-4,0,-8,7,-3,6,-12,19,-23,21,-14,23,-29,39,-12,29,-2,16,4,0]);
    poly(g,cold?ice:sun,[0,0,-4,13,-13,26,-28,38,-12,30,-1,15,5,0]);
    poly(g,snow,[2,0,-4,15,-14,29,-2,16,5,0]);
    if(!small){
      stroke(g,-7,0,-32,26,-8,3,cold?sea:red,snow);
      stroke(g,-1,4,-24,35,-12,3,cold?blue:gold,snow);
    }
    g.restore();
  }
  pin(g,1,0,.72);
  g.restore();
}
function surf(g,a,t,d,small,still){
  var n=a.beats.length;
  if(still)ripple(g,a.len,.77,true,true);
  else for(var i=Math.max(0,n-3);i<n;i++){
    var b=a.beats[i],last=b===a.end,age=t-(b.at-a.at),q=sat(age/(last?.68:.28));
    if(q>=1||small&&!last&&i<n-1)continue;
    var z=(last?1.23:i%2?.82:.61)*(.58+.42*out(q*3));
    var x=12+(a.len-12)*(last?out(q*1.61):out(q*.81));
    g.save();g.globalAlpha*=(last?1:.88)*(1-ramp((q-.49)/.51));
    if(last&&!small){
      g.save();g.globalAlpha*=.45;ripple(g,x-11,z*.92,false,true);g.restore();
    }
    ripple(g,x,z,i%2===0||last,small);
    g.restore();
  }
  clap(g,a,t,d,still,small);
}
// 바닥에서는 당기는 금줄과 앞으로 밀어내는 물결이 서로 반대로 잦아든다.
X.kind('braceLoom',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len||v.calmN)return;
  var T=a.times,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v);
  var fade=1-ramp((d-.35)/.93);if(!fade)return;
  var k=out((t+.04)/T[0]),len=a.len*k;
  place(g,a.x,a.y+6,a.angle,1);
  g.globalAlpha*=fade;
  var n=Math.round(a.len/16),s,z;
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,1,0,len+9,0,22+9*k,4,a.big?navy:rust,a.big?sea:gold);
    if(!small)for(var i=0;i<n;i++){
      var u=(t*2+(a.big?-i:i)*.18+1)%1;
      z=1+sin(pi*u)*4;
      var x=len*(i+.62)/n;
      place(g,x,15+out(d/.7)*(4+i%2*6),0,k*.74);
      g.scale(a.big?1:-1,1);
      poly(g,a.big?blue:rust,[-9,0,0,-3,8,0,-1,z,-8,z+3,-3,0]);
      poly(g,a.big?ice:sun,[-9,0,0,-3,7,0,-1,z,2,0,-1,-1]);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 실제로 맞은 사람의 몸을 감는다. 막힌 자리에는 쇠판에 튕긴 불똥만 보인다.
function contacts(g,a,v,b,small){
  var age=v.gclk-b.at,q=sat(age/(a.big?.16:b===a.end?.32:.39));
  if(q>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    var s=i%2?-1:1;
    place(g,w.x*16+8,w.y*16+5,0,1);
    if(a.big){
      g.rotate(a.angle);g.scale(1,s);
      stroke(g,-6,-10,10,8,-8,6*(1-q),sea,snow);
      if(!small)glint(g,6,6,.74*(1-q),ice);
    }else{
      var r=6.8+3.5*(1-out(q)),lock=b===a.end;
      g.globalAlpha*=lock?1-ramp(q):1;
      loop(g,0,3,r,.47,s*(.53-.32*q),2.1);
      if(b!==a.beats[0]&&q<.63)loop(g,0,2,r,.49,-s*.4,1.55);
      if(!small)glint(g,r*.8,3+s*3,.48*(1-q),sun);
    }
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    w=v.vu[b.blocks[i]];if(!w||w.gone||w.u.veil)continue;
    glint(g,w.x*16+8,w.y*16+3,(1-q)*.73,ice);
  }
}
X.kind('braceSurge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.94)return;
  place(g,a.x,a.y-3,a.angle,1);
  if(still)g.globalAlpha*=.8*(1-ramp((d-.16)/.51));
  if(a.big)surf(g,a,t,d,small,still);
  else coil(g,a,t,d,small,still);
  if(!still&&d>=0){
    var n=small?6:18;
    for(var i=0;i<n;i++){
      var k=sat(d/(.54+i%3*.17)),q=out(k),s=i%2?1:-1;
      if(k>=1)continue;
      var x=a.big?15+(a.len-12)*q*(.4+.6*i/n):a.len*(i+.5)/n*(1-.78*q);
      var y=s*(6+q*(13+29*sin(2.73*i)));
      place(g,x,y,s*(i+k*4),1-k*k);
      poly(g,a.big?blue:red,[-9,0,4,-3,8,0,1,2]);poly(g,i%3?sun:ice,[-9,0,4,-3,1,0]);g.restore();
    }
  }
  g.restore();
  if(!still&&a.beats.length)contacts(g,a,v,a.beats[a.beats.length-1],small);
}});
function walk(w,v,step){return !v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;}
// 손은 도발이 끝날 때까지 움직인다. 평타로 내지르면 줄을 풀고, 각성한 팔찌는 손등을 덮는다.
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),stride=walk(w,v,step),l=!v.calmN&&w.lunge;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,k=l?sin(pi*sat(l.t)):0;
  var ang=h.angle-.44+.31*stride-.52*hit;
  if(l){
    var q=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-ang;
    ang+=k*Math.atan2(sin(q),cos(q));
  }
  place(g,h.x+2*k-hit,h.y+.79*stride,ang,h.z*(.25+.055*k));
  if(a.big){
    if(k>.1)ripple(g,25+13*k,.48*k,true,true);
    cuff(g,1-k,true);
  }else{
    var x=12+25*k;
    if(k>.05)twist(g,x,4,3,true);
    loop(g,x,0,13,.68,-.54+.52*k,4);loop(g,x,0,12,.66,.35,3);
    pin(g,2,0,1.16);if(k>.05)glint(g,x+11,1,k,sun);
  }
  g.restore();
}
// 동료의 방패는 등 쪽에 접어 두고 보호막이 깎일 때만 앞으로 펼친다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),stride=walk(w,v,step);
  var block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block-.044)/.29);
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-5.8+12*block+1.45*k,-4+stride*.71-block,.19*stride+.36*k,.29+.11*left+.18*block);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);g.rotate(-.91-.48*block+.36*(1-left));
    g.scale(.57+.23*block,.74);vane(g,left,true);g.restore();
  }
  pin(g,0,0,1);
  if(block)glint(g,1,0,1.28*block,a.big?ice:sun);
  g.restore();
}
M.solo.wonder={floor:0,delay:.12,span:.8,
  scene:function(g,p){
    var a=p.cordbrace;
    if(!a||a.cut||a.end||a.owner.dead||a.owner.veil||!a.len||!a.big&&!a.beats.length)return;
    place(g,a.x,a.y-3,a.angle,1);
    var t=p.h;
    for(var s=-1;s<=1;s+=2){
      var x=a.len*(a.big?t:1.5*(1-t));
      stroke(g,x-9,0,x+12,0,s*(18+13*sin(t*pi)),3+p.pulse*2,a.big?blue:red,a.big?ice:sun);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.cordbrace;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    // 8타 때 풀려난 판이 돌아온다. 보호받은 쪽이 움직이면 착지점도 옮긴다.
    var q=ramp(t),h=sin(q*pi);
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
      var z=a.len*(.57+.41*(i+1)/a.allies.length),s=i%2?-1:1,x=a.x+z*a.dx,y=a.y+z*a.dy;
      var tx=w.x*16+8+(w.u.face<0?5:-5),ty=w.y*16+4;
      place(g,x+(tx-x)*q,y+(ty-y)*q+s*33*h,s*(1-q)*5,.33+.26*h);
      g.globalAlpha*=1-ramp((t-.82)/.18);
      vane(g,1,true);pin(g,0,0,1);glint(g,0,-4,h,ice);g.restore();
    }
  }
};
})(DS);
