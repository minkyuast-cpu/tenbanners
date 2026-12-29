// 마음의 손은 마디마다 접힌다. 펼친 날개에는 아직 떨어지지 않은 불깃이 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var shade='#521346',wine='#ae2366',rose='#ff689e',opal='#ffbddb',white='#fff9ee',
    rust='#a52226',red='#ed4114',flame='#ff8317',gold='#ffc838',hot='#fff49c';
function read(c,ev,i){
  var a=c.ember,v=c.V,b=M.readFall(c,ev,i),last=ev[i].last;
  var w=v.vu[b.hits[0]];
  if(w&&!w.gone&&!w.u.veil){a.x=w.x*16+8;a.y=w.y*16+9;}
  if(!last){
    if(b.hits.length)c.sfx(a.big?'runeTick':'magic').shake(a.big?.09:.19);
    return;
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='chain'&&h.id===a.id)M.addChain(c,h,a.links);
  }
  if(!b.hits.length&&!a.links.length)return;
  var x=(a.x-8)/16,y=(a.y-8)/16;
  c.boom(a.big?'fireRoar':'slam').shake(a.big?.45:.32).stop(a.big?.09:.06);
  if(v.calmN)return;
  c.light(x,y,64,a.big?gold:rose,.85,.5).flash(a.big?hot:opal,.065);
  c.fx('shock',{x:x,y:y,r:a.big?52:38,c:a.big?gold:rose,w:4,dur:.53});
  if(!M.compact(v))c.spray(x,y,a.big?[gold,flame,hot]:[opal,rose,white],a.big?23:13,-pi/2,2.8,
    {spd:83,up:34,life:.68,grav:130,size:3});
}
D.emberwing={start:function(c,big){
  D.WI_FXH.con(c);
  var v=c.V,color=big?flame:rose,times=M.beatTimes(c.S),first=c.e.fall+times[0];
  c.dim(c.e.dur+.46).castPose(color).sfx(big?'fireRoar':'magic');
  var a=M.bindCast(c,'ember',read,{big:big,x:c.cx*16+8,y:c.cy*16+9,target:M.castTarget(c),
    first:first,taps:[],links:[],owner:c.u});
  M.windup(c,'rise',first,big?5:3);
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!v.calmN){
    c.light(c.ux,c.uy-1,big?38:28,color,.55,first);
    if(big)c.wash(flame,.08,first+.4);
  }
  c.fx('emberWing',{a:a,dur:c.e.dur+1.2});
}};
// 손등 뒤에 오는 첫마디, 손바닥 앞으로 굽는 끝마디와 엄지를 따로 움직인다.
function hand(g,grip,press){
  var i,q,x,y;
  poly(g,shade,[-13,-44,10,-46,13,-25,18,-18,14,-3,-12,0,-18,-19,-12,-28]);
  poly(g,wine,[-12,-43,9,-45,12,-23,16,-17,12,-3,-11,-2,-16,-19,-10,-27]);
  poly(g,rose,[-10,-43,8,-45,7,-27,-6,-25,-10,-29]);
  poly(g,opal,[-9,-43,-3,-44,-5,-26,-10,-30]);
  poly(g,rose,[-15,-19,-9,-26,10,-24,16,-16,9,-6,-10,-5]);
  poly(g,opal,[-15,-19,-8,-26,10,-24,1,-21,-8,-21,-13,-11]);
  poly(g,white,[-14,-19,-8,-25,-3,-24,-10,-21,-14,-15]);
  for(i=0;i<4;i++){
    q=ramp(grip*1.48-i*.16);x=-11.5+7*i;y=-7+sin(i*.97)*2;
    place(g,x,y,(1.5-i)*(.12-.19*q),1);
    var h=(i===0?9:13)-6*q+press;
    poly(g,shade,[-4,-3,4,-3,4,h,1,h+3,-4,h]);
    poly(g,rose,[-3,-3,3,-3,3,h,1,h+2,-3,h]);
    poly(g,opal,[-3,-3,1,-3,-1,h,-3,h]);
    place(g,0,h-1,0,1);
    var l=7-14*q;
    poly(g,wine,[-3,-2,4,-1,3,l+2,-2,l+2]);
    poly(g,opal,[-3,-1,2,-1,2,l,-2,l]);
    poly(g,white,[-3,-1,-1,-1,-2,l,-3,l]);g.restore();g.restore();
  }
  place(g,13,-19,.1+.9*grip,1);
  poly(g,shade,[-3,0,5,0,10,10,6,22,-1,20,1,10]);
  poly(g,rose,[-3,0,4,1,8,11,5,20,0,19,2,9]);
  poly(g,opal,[-3,0,1,0,5,8,3,17,2,10]);
  poly(g,white,[4,13,7,12,5,19,2,18]);g.restore();
}
// 접힌 면을 따라 깃대를 돌리고 끝깃부터 흘려 보낸다.
function quill(g,x,y,angle,l,z){
  place(g,x,y,angle,z);
  poly(g,rust,[0,-3,l*.6,-6,l,0,l*.46,5,0,2]);
  poly(g,flame,[0,-3,l*.63,-5,l,0,l*.4,3,0,1]);
  poly(g,gold,[1,-2,l*.61,-5,l,0,l*.52,-1]);
  poly(g,hot,[1,-1,l*.49,-2,l*.75,0,l*.41,0]);g.restore();
}
function bird(g,open,n,d,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(-1.15+open*1.45);
    for(var i=3;i>=0;i--){
      var lost=i<3&&2*i+(s>0?1:0)<n;
      if(!lost||d>=0)quill(g,14,-9+i*4,-.83+.28*i,55-6*i,lost?.81:1);
    }
    poly(g,rust,[1,0,14,-20,50,-27,35,-10,40,-11,24,3,14,2,7,9]);
    poly(g,red,[2,2,15,-19,48,-26,31,-9,38,-10,24,1,15,0,6,7]);
    poly(g,flame,[2,-1,15,-19,44,-25,22,-11,29,-12,13,1]);
    poly(g,gold,[2,-1,15,-19,36,-23,16,-15,10,-3]);
    poly(g,hot,[6,-6,15,-19,24,-20,14,-16]);
    if(!small)for(i=0;i<3;i++)quill(g,9,-4+i*2,-.9+i*.31,22-i*3,.83);
    g.restore();
    stroke(g,s*16,-32,s*2,0,-12*s,8,red,gold);
  }
  // 몸은 급강하하며 작아지고, 위로 휘던 꼬리는 뒤늦게 꺾인다.
  var sweep=d<0?0:out(d/.32);
  for(var k=-1;k<=1;k++)
    stroke(g,k*13,-36-18*sweep,0,-4,-14*k,12-2*k*k,red,k?gold:hot);
  place(g,0,0,-.39*(1-sweep),1);
  poly(g,rust,[-10,-9,-4,-21,7,-16,10,-4,6,5,-3,9,-8,4]);
  poly(g,red,[-9,-8,-3,-21,6,-16,8,-6,5,5,-5,6]);
  poly(g,flame,[-6,-9,-2,-19,6,-10,2,2,-2,6]);
  poly(g,hot,[-4,-7,-1,-17,4,-9,1,1]);
  poly(g,wine,[-13,-9,-4,-4,2,-7,8,-3,10,6,4,4,-1,8,-7,6,-10,0,-6,1]);
  poly(g,gold,[-12,-8,-4,-3,2,-6,7,-3,9,4,4,2,-2,5,-8,1,-3,2]);
  poly(g,white,[-7,-4,-1,-3,2,-5,6,-2,2,-2,-2,0]);
  poly(g,shade,[-2,-1,5,0,3,2,1,2]);
  poly(g,hot,[5,2,10,3,9,7,7,5,3,4]);
  g.restore();
}
X.kind('emberWing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var w=!a.end&&v.vu[a.target],x=a.x,y=a.y;
  if(w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+9;}
  var small=M.compact(v),n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0;
  var t=v.gclk-a.at,q=ramp(t/a.first),d=a.end?age:-1;
  if(d>.85)return;
  if(v.calmN){if(d<0)P.oval(g,x,y+5,9,2,a.big?gold:rose);return;}
  var z=small?.74:1,r=d<0?0:ramp(d/.49);
  if(!a.big){
    var squeeze=n?1-ramp(age/.34):0,press=n===3?1-ramp(d/.23):0;
    var grip=n===3?1:Math.min(1,q*.47+squeeze*.56);
    var reach=out(q),lift=n?sin(pi*ramp(age/.42))*12:9*(1-reach);
    if(!small&&d<0){
      var handX=a.owner.x*16+8,handY=a.owner.y*16+6;
      stroke(g,handX,handY,x,y-32-lift,-22,3.4+1.6*squeeze,wine,opal);
    }
    place(g,x+9*(1-reach),y-lift-8+9*press-21*r,-.24*(1-reach)+.08*sin(q*pi*2),z*(.62+.48*reach));
    g.globalAlpha*=(.36+.54*reach)*(1-r);
    hand(g,grip*(1-r),2*press);g.restore();
    if(b&&b.hits.length&&age<.31)for(var s=-1;s<=1;s+=2)
      stroke(g,x,y,x+s*(a.end?34:18),y+4,-s*13,9*(1-age/.31),wine,opal);
    return;
  }
  var flare=out((q-.06)/.82),fall=n===6?ramp(age/.4):n===7?1:0;
  var offset=(1-fall*fall)*(12+13*flare)+14*r;
  place(g,x,y-offset,0,z*(.71+.41*flare+.22*sin(pi*r)));
  g.globalAlpha*=1-r*r;
  bird(g,n===7?1-r*.63:flare-.36*fall,n,d,small);g.restore();
  for(var i=Math.max(0,n-3);i<Math.min(6,n);i++){
    var k=ramp((v.gclk-a.taps[i].at)/.23),side=i%2?-1:1;
    if(k>=1)continue;
    stroke(g,x+side*(40-i*3),y-31,x,y,side*8,8*(1-k),red,hot);
    quill(g,x,y,side>0?2.43:.71,24*(1-k),1-k);
  }
  if(d>=0)for(i=0;i<a.links.length;i++){
    var link=a.links[i],u=link.from,l=link.to;
    var bend=i%2?-16:15,travel=out(d/.28);
    stroke(g,u.x,u.y,l.x,l.y,bend,11*(1-d/.85),red,hot);
    quill(g,u.x+(l.x-u.x)*travel,u.y+(l.y-u.y)*travel,Math.atan2(l.y-u.y,l.x-u.x),16,1-r);
  }
}});
M.solo.jeangrey={floor:1,delay:.04,span:.79,
  scene:function(g,p){
    var a=p.ember;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var s=a.x>p.x?1:-1;
    stroke(g,p.x-9*s,p.y-6,p.x+12*s,p.y-4,-16*s,7*sin(pi*p.h),wine,opal);
  },
  draw:function(g,p,t,v){
    var a=p.ember;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    if(a.end.drain)for(var s=-1;s<=1;s+=2)
      stroke(g,a.x+s*35*(1-t),a.y-21*sin(pi*t),a.x,a.y+6,11*s,7*(1-t),rose,white);
    for(var i=0;i<a.links.length;i++){
      var u=a.links[i].to;
      quill(g,u.x,u.y,pi*(t-1),17,1-t);
    }
  }
};
})(DS);
