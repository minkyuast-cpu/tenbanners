// 가시 채찍을 당기면 천장의 빗장이 풀린다. 첫 묶음의 둔화와 마지막 방어 감소는 수명이 다르다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#120918',plum='#38152b',wine='#7d1636',red='#e12447',rose='#ff6682',ivory='#ffeacb',
    snow='#fffdf3',slate='#272337',tile='#514058',bronze='#ab5232',amber='#ff9b35',gold='#ffce54',sun='#fff697',ice='#81edff';
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.thornvault,b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  // 여진은 처음 고른 땅에 남고, 각성은 박자마다 다시 잡은 칸을 따른다.
  if(a.big){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.x=a.x;b.y=a.y;
  if(b.main){
    if(!e.last)a.snag=b;
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var z=v.vu[h.id];if(!z||z.gone||z.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
      if(!e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0&&!z.u.veil)
        a.drain.push({x:z.x*16+8,y:z.y*16+6,id:h.id,n:-h.v});
      if(z.u.dead)continue;
      if(!e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,z,ev,i,0)){
        M.clasp(c,z,'st','slow',snare);
        z.snare.full=z.u.st.slow.t;
        a.links.push({id:h.id,slot:'snare'});
      }
      if(e.last&&h.t==='buff'&&h.s==='def'){
        M.claspLoss(c,z,ev,i,shard);
        if(z.splinter&&z.splinter.a===a){
          z.splinter.full=z.u.buffs.def.t;
          a.links.push({id:h.id,slot:'splinter'});
        }
      }
    }
    // 이미 풀린 가시에 새 무기가 생기거나, 이동 중 쓴 다른 기술의 장비를 덮지 않게 한다.
    if(v.skLast[a.id]===c&&a.links.some(function(l){return l.slot===(e.last?'splinter':'snare');}))
      M.wearLinked(c,a.links,null,coil);
  }
  if(!M.visibleCaster(v,a))return;
  if(b.main&&v.skLast[a.id]===c&&a.x===e.from[0]*16+8&&a.y===e.from[1]*16+6)
    M.windup(c,e.last?'sink':'rise',e.last?.22:.39,e.last?6:4);
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=(a.y-6)/16;
  if(!e.last){
    c.sfx(b.main?'whirl':b.group?'slam':'slash');
    if(b.main){
      c.shake(.19).stop(.03);
      if(!v.calmN)c.light(x,y,40,red,.62,.42);
    }
    return;
  }
  c.boom('quakeHit').shake(a.big?.46:.33).stop(a.big?.09:.07);
  if(v.calmN)return;
  c.light(x,y,a.big?53:44,amber,.8,.5);
  if(M.compactCast(v))return;
  c.flash(sun,a.big?.08:.06);
  if(a.big)c.wash(wine,.1,.8);
  c.burst(x,y,[bronze,slate,gold,ivory],a.big?26:16,{spd:140,up:80,grav:200,life:.7,size:3});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('phantom',big),{guest:'phantom',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'채찍으로 묶어 다섯 누각 떨어뜨리기':'가시 채찍을 당겨 천장 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.73).castPose(red).sfx('curse');
      var a=M.bindVolley(c,'thornvault',big,read);
      a.s=c.u.face<0?-1:1;a.links=[];a.drain=[];
      a.mid=c.S.beats[0];a.stop=c.S.beats[1];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'back',a.mid,4);
      c.fx('thornvault',{L:0,a:a,dur:a.stop+2.5});
      c.fx('thornvault',{L:1,a:a,dur:a.stop+1.04});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,z,c){
  place(g,x,y,0,z);poly(g,c,[-7,0,-1,-1,0,-10,1,-1,7,0,1,1,0,10,-1,1]);bar(g,snow,-1,-1,2,2);g.restore();
}
// 두 갈래로 갈린 채찍 끝. 움켜쥘 때 안쪽 날과 금테가 드러난다.
function prong(g,hot){
  poly(g,ink,[-6,-4,2,-6,10,-4,19,-8,14,1,5,5,0,4,-4,8,-3,2]);
  poly(g,hot?gold:ivory,[-4,-3,2,-5,10,-3,17,-6,13,0,5,4,0,3,-3,6,-2,1]);
  poly(g,snow,[-4,-3,2,-5,10,-3,17,-6,11,-1,1,-2]);
  poly(g,wine,[-4,-2,4,-2,11,-1,4,1,0,1,-2,4]);
  bar(g,ink,-7,-5,4,10);bar(g,gold,-6,-4,2,8);bar(g,sun,-6,-4,2,2);
}
function gait(w,v,s){
  return {step:v.calmN?0:s===1?1:s===2?-1:0,hit:!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,
    slash:!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0};
}
function coil(g,a,w,v,front,name,pose,s){
  var b=gait(w,v,s),d=b.step,k=b.slash,h=b.hit;
  if(!front){
    if(M.compact(v))return;
    stroke(g,0,-5,-10-3*d-3*h,-10+4*k,-8,5,ink,red);
    place(g,-10-3*d-3*h,-10+4*k,-1.88-.5*d-k,.28);prong(g,a.big);g.restore();return;
  }
  var hand=M.wrist(a,name,v.calmN?'':pose),q=k?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,hand.x-h,hand.y+.6*d-h,(hand.angle-.62+.21*d)*(1-k)+q*k-.56*h,hand.z);
  var len=6+10*k,y=-1+2*d-3*h;
  stroke(g,-1,1,len,y,4-9*k,6,ink,red);
  place(g,len,y,-.35+.39*k,.36);prong(g,a.big);g.restore();
  bar(g,ink,-2,-2,5,5);bar(g,wine,-1,-1,3,3);bar(g,gold,0,-2,1,5);
  g.restore();
}
function snare(g,a,w,v,front,name,pose,s){
  var b=gait(w,v,s),h=b.hit,k=b.slash,d=b.step;
  g.globalAlpha*=ramp(5*w.u.st.slow.t/w.snare.full);
  place(g,-1+d+k,-.3-.6*d-h,.18*d-.31*k+.42*h,1);
  poly(g,ink,[-6,-2,4,-1,7,-3,6,1,-3,2,-7,0]);
  poly(g,red,[-5,-1,5,0,5,1,-3,1]);
  place(g,-4,0,-2.3+.46*d-.44*k,.29);prong(g,a.big);g.restore();g.restore();
}
function shard(g,a,w,v,front,name,pose,s){
  var b=gait(w,v,s),d=b.step,k=b.slash,h=b.hit;
  g.globalAlpha*=ramp(5*w.u.buffs.def.t/w.splinter.full);
  place(g,4+.53*d+2*k-h,-6-.45*d-1.5*k-h,.21*d+.42*k-.53*h,.65);
  poly(g,ink,[-4,-4,0,-6,5,-4,5,2,2,5,0,4,-2,5,-5,1]);
  poly(g,bronze,[-3,-3,0,-5,4,-3,4,1,1,4,-3,2]);
  poly(g,gold,[-3,-3,0,-5,4,-3,3,-2,0,-3,-3,-1]);
  poly(g,ink,[0,-6,3,-2,0,0,2,2,-1,6,0,2,-3,0,0,-2]);g.restore();
}
// 채찍은 처음에는 안으로 감고, 휘두를 때 손잡이에서 날 쪽으로 굽이가 넘어간다.
// 지면에 닿은 줄만 앞에 두어 몸과 맞는 자리가 보이게 한다.
function lash(g,a,t,front,small){
  var n=a.big?8:6,p=sat(t/a.mid),k=out(t/(a.big?.18:.33)),r=a.big?71:57;
  var fold=ramp((t-a.mid-.04)/.38),turn=.76*(1-p)+.18*sin(7*t)-fold*.91;
  if(fold>=1)return;
  place(g,a.x,a.y-3,0,.24+.76*k-.41*fold);g.scale(a.s,1);
  g.globalAlpha*=1-fold;
  for(var i=0;i<n;i++){
    var q=(i+.5)*2*pi/n,low=sin(q)>.66;
    if(front!==low)continue;
    var f=sin(t*13+i*2.3),len=r*(.88+.12*f+.12*p),angle=q+turn+.2*f;
    var x=len*cos(angle),y=len*.67*sin(angle)-9;
    var dx=-sin(angle),dy=cos(angle),arc=19+13*cos(t*11-i*.75);
    var bx=x*.26-arc*dx,by=y*.26-arc*dy-12,cx=x*.8+arc*dx,cy=y*.8+arc*dy-5;
    var sx=cos(q)*6,sy=sin(q)*6+4;
    g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(bx,by,cx,cy,x,y);
    g.lineWidth=10;g.strokeStyle=ink;g.stroke();
    g.lineWidth=7;g.strokeStyle=wine;g.stroke();
    g.lineWidth=2.6;g.strokeStyle=red;g.stroke();
    if(!small){
      for(var j=1;j<=2;j++){
        var u=.17+j*.24,v=1-u,px=v*v*v*sx+3*v*v*u*bx+3*v*u*u*cx+u*u*u*x;
        var py=v*v*v*sy+3*v*v*u*by+3*v*u*u*cy+u*u*u*y;
        place(g,px,py,Math.atan2(v*v*(by-sy)+2*v*u*(cy-by)+u*u*(y-cy),v*v*(bx-sx)+2*v*u*(cx-bx)+u*u*(x-cx)),.84);
        if(j===2)g.scale(1,-1);
        poly(g,ink,[-6,-3,-8,-16,3,-6,6,-2]);
        poly(g,ivory,[-4,-4,-7,-14,3,-5,4,-3]);poly(g,rose,[-4,-4,-5,-10,-1,-4]);g.restore();
      }
    }
    place(g,x,y,Math.atan2(y-cy,x-cx),.92+.12*p);prong(g,a.big);g.restore();
  }
  g.restore();
}
// 기와의 금선과 불 켜진 살창은 같은 층을 다시 쓴다. 층별로 떨어지는 높이와 무너지는 각도만 바뀐다.
var floors=[];
function storey(j){
  if(floors[j])return floors[j];
  var cv=document.createElement('canvas');cv.width=192;cv.height=64;
  var g=cv.getContext('2d'),w=15+j*6;
  g.scale(2,2);g.translate(48,31);
  bar(g,ink,-w-2,-30,w*2+4,20);bar(g,wine,-w,-28,w*2,16);
  bar(g,bronze,-w-3,-29,w*2+6,2);
  bar(g,gold,-w-2,-28,w*2+4,.7);
  for(var i=-j-2;i<=j+2;i++){
    var x=i*6-2.25;
    bar(g,ink,x-.6,-26,5.7,14);
    bar(g,amber,x,-25.5,4.5,11);
    bar(g,sun,x,-23.5,4.5,7);
    bar(g,ivory,x+1,-24,1.5,9);
  }
  bar(g,plum,-w,-19,w*2,1.25);
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    bar(g,ink,w-1,-28,4,16);
    bar(g,red,w,-28,2,14);
    bar(g,gold,w,-26,2,1.6);
    bar(g,bronze,w+4,-26,1.5,12);
    poly(g,ink,[-1,1,w*.52,1,w+7,-9,w+13,-4,w+9,-15,-1,-15]);
    poly(g,slate,[-1,-1,w*.5,-1,w+7,-11,w+11,-7,w+8,-13,-1,-13]);
    poly(g,tile,[-1,-1,w*.5,-1,w+6,-10,w*.24,-6,-1,-6]);
    poly(g,bronze,[-1,0,w*.52,0,w+7,-10,w+11,-7,w+8,-13,w*.57,-4,-1,-3]);
    poly(g,gold,[0,-2,w*.55,-3,w+7,-12,w+10,-8,w+7,-10,w*.58,-1,0,-.7]);
    bar(g,red,0,-14,w+9,2);bar(g,amber,0,-14,w+8,.8);
    bar(g,gold,w+6,-16,2,4);
    g.restore();
  }
  poly(g,ink,[-4,-4,-4,-12,0,-16,4,-12,4,-4,0,0]);
  poly(g,gold,[-3,-5,-3,-11,0,-14,3,-11,3,-5,0,-2]);
  poly(g,red,[0,-12,2,-8,0,-4,-2,-8]);
  return floors[j]=cv;
}
function lamp(g,x,y,q){
  place(g,x,y,q,.85);
  bar(g,ink,-1,-1,2,14);
  bar(g,gold,-.5,0,1,6);bar(g,red,-.7,12,1.4,5);
  poly(g,ink,[-4,6,-3,3,3,3,4,6,4,11,2,13,-2,13,-4,11]);
  bar(g,red,-3,5,6,6);bar(g,amber,-2,5,4,6);bar(g,sun,-1,5,2,6);
  bar(g,gold,-2,12,4,1);g.restore();
}
// 두 옆채, 정면 두 채, 가운데 큰 누각 순서로 빗장이 빠진다. 마지막 기와는 타격 사건까지 공중에 남는다.
function tower(g,a,t,age,slot,small){
  var side=Math.sign(slot),r=Math.abs(slot),j=a.big?5-r:1;
  var hit=a.taps[j],dt=hit?t+a.at-hit.at:0,at=a.times[j],u=sat((t-at+.28)/.28);
  var enter=out((t-(a.big?.12:.35)-.033*(2-r))/.21);
  var fade=1-ramp((age-.21-.05*r)/.43);
  if(!enter||!fade)return;
  var k=hit?1:.91*u*u*u,bounce=hit?sin(pi*sat(dt/.21)):0;
  var x=(a.big?r===2?53:36:39)*side*a.s,y=(r===2?-9:r===1?19:5);
  var tilt=side*a.s*(.08*(1-k)-.29*(1-fade));
  var scale=(r===2?.8:r===1?a.big?.8:.73:a.big?1.37:1.08);
  var levels=r===2?3:r===1?2:a.big?4:3;
  place(g,a.x+x,a.y+y-(1-k)*(r?61:73)-30*(1-enter)-6*bounce+10*(1-fade),tilt,scale);
  g.globalAlpha*=enter*fade;
  g.scale(1+.1*bounce,1-.14*bounce);
  if(!small&&k>.09&&!hit)for(var s=-1;s<=1;s+=2){
    stroke(g,22*s,-84,23*s,-3,2,5*k,wine,sun);
    stroke(g,27*s,-69,27*s,-9,1,2*k,amber,sun);
  }
  poly(g,ink,[-7,-19,0,1,7,-19]);poly(g,bronze,[-5,-18,0,-1,5,-18]);poly(g,gold,[-3,-16,0,-2,1,-14]);
  for(var i=levels-1;i>=0;i--){
    var breakage=(1-fade)*(1+i),dir=i%2?-1:1;
    place(g,dir*breakage*7,-12-i*27+breakage*5,dir*breakage*.13,1);
    g.drawImage(storey(i),-48,-31,96,32);
    if(!small&&i===(r?0:1)){
      var swing=sin(15*t)*.26+.43*bounce;
      lamp(g,-23-6*i,-9,swing);lamp(g,23+6*i,-9,-swing);
    }
    g.restore();
  }
  if(hit&&!small)glint(g,0,-3,(1-ramp(dt/.37))*1.32,sun);
  g.restore();
}
function ground(g,a,t,age,small){
  var k=out(t/.39),boom=a.end&&a.end.hits.length,release=boom?out(age/.27):0;
  var fade=1-ramp(age/.72);
  place(g,a.x,a.y+8,0,1);
  if(fade){
    g.save();g.globalAlpha*=fade;
    oval(g,0,0,10+46*k,4+22*k,'#17091d8c');
    if(!small)for(var i=-1;i<=1;i+=2){
      stroke(g,-53*k,0,53*k,0,47*i*k,6,plum,red);
      if(a.snag)stroke(g,-44*k,0,44*k,0,40*i*k,3,red,gold);
    }
    g.restore();
  }
  if(boom){
    var n=small?7:11;
    g.globalAlpha*=1-ramp((age-1.24)/1.21);
    for(i=0;i<n;i++){
      var q=2*pi*i/n+.21,d=(a.big?58:46)*(.79+i%3*.14)*release,dx=cos(q)*d,dy=sin(q)*d*.65;
      stroke(g,0,0,dx,dy,7,6,ink,red);
      if(!small)stroke(g,dx*.55,dy*.55,dx*.86-sin(q)*9,dy*.86+cos(q)*8,1,3,ink,amber);
    }
  }
  g.restore();
}
// 기와가 들린 자리에서 쇳조각과 쐐기가 튀고, 발목에 걸린 채찍을 따라 잃은 게이지만큼 불씨가 모인다.
function debris(g,a,t,small){
  if(t>.95||!a.end.hits.length)return;
  var n=small?8:a.big?16:12,k=out(t/.34),z=1-ramp((t-.37)/.55);
  for(var i=0;i<n;i++){
    var q=i*2*pi/n+.24,d=(a.big?77:63)*(.77+.1*(i%3))*k;
    var x=cos(q)*d,y=sin(q)*d*.57+7;
    var lift=sin(pi*sat(t/.66))*(i%2?11:35);
    if(t<.43)stroke(g,a.x+x*k*.71,a.y+y*k*.71,a.x+x,a.y+y-lift,6,(1-ramp(t/.43))*19,red,sun);
    place(g,a.x+x,a.y+y-lift,q+(i%2?1:-1)*t*8,z);
    poly(g,ink,[-8,-3,5,-4,8,0,-3,4,-8,2]);poly(g,i%2?wine:bronze,[-7,-2,5,-3,6,0,-3,3,-7,1]);
    poly(g,gold,[-7,-2,5,-3,6,-1,-6,0]);g.restore();
  }
}
function seen(v,h){var z=v.vu[h.id];return z&&!z.gone&&!z.u.veil;}
function impacts(g,a,v,t){
  var j,h,b=a.taps[a.taps.length-1];if(!b)return;
  var k=1-ramp((v.gclk-b.at)/(b===a.end?.41:.21));
  if(k){
    for(j=0;j<b.hits.length;j++){
      h=b.hits[j];if(!seen(v,h))continue;
      var q=b.group?pi*.47:Math.atan2(h.y-b.y,h.x-b.x)+.44*(a.taps.length%2?1:-1);
      place(g,h.x,h.y,q,k);stroke(g,-18,0,18,0,3,7,wine,b.group?gold:rose);
      stroke(g,-16,0,15,0,2,3,b.group?amber:red,snow);g.restore();
    }
    for(j=0;j<b.blocks.length;j++){
      h=b.blocks[j];if(seen(v,h))glint(g,h.x,h.y,.6*k,ice);
    }
  }
  if(!a.snag)return;
  var u=ramp((t+a.at-a.snag.at)/.36);
  if(!u||u>=1)return;
  for(j=0;j<a.drain.length;j++){
    h=a.drain[j];if(!seen(v,h))continue;
    glint(g,h.x+(a.snag.x-h.x)*u,h.y+(a.snag.y-h.y)*u-18*sin(pi*u),.3+.012*h.n,sun);
  }
}
X.kind('thornvault',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var t=v.gclk-a.at,age=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(v.calmN){
    if(age>=.31)return;
    if(!p.L)lash(g,a,.19,false,true);
    else{
      place(g,a.x,a.y-15,0,a.big?.77:.57);
      g.drawImage(storey(1),-48,-31,96,32);g.restore();
    }
    return;
  }
  if(!p.L){
    ground(g,a,t,age,small);
    if(a.big){tower(g,a,t,age,-2,small);tower(g,a,t,age,2,small);}
    if(!a.end)lash(g,a,t,false,small);
    return;
  }
  tower(g,a,t,age,0,small);
  tower(g,a,t,age,-1,small);tower(g,a,t,age,1,small);
  if(!a.end)lash(g,a,t,true,small);
  if(a.end)debris(g,a,age,small);
  impacts(g,a,v,t);
}});
// 마지막 순간 금이 간 갑옷에만 처마의 등이 내려앉는다.
M.solo.phantom={floor:0,delay:.23,span:.83,
  scene:function(g,p){
    var a=p.thornvault,w=a&&a.source;
    if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    for(var i=-1;i<=1;i+=2)stroke(g,a.x+i*37,a.y-36,a.x+i*31,a.y+6,i*13,4,wine,red);
  },
  draw:function(g,p,t,v){
    var a=p.thornvault;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.links.length;i++){
      var h=a.links[i];if(h.slot!=='splinter')continue;
      var z=v.vu[h.id],r=z&&M.worn(v,z,h.slot);if(!r||r.a!==a)continue;
      var k=ramp((t-.02*(i%5))/.84);if(!k||k>=1)continue;
      var x=z.x*16+8+(1-k)*(i%2?-16:16),y=z.y*16-3-45*(1-k);
      place(g,x,y,0,sin(pi*k));lamp(g,0,0,.55*sin(7*k+i));g.restore();
    }
  }
};
})(DS);
