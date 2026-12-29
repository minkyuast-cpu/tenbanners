// 퀵실버. 은날이 걷어 올린 물은 발이 닿는 순간까지 공중에 머문다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111932',cobalt='#254799',blue='#499cee',ice='#98e6fc',white='#fffef6',ember='#f56542',gold='#ffcf7c';
function read(c,ev,i){
  var a=c.skate,b=M.readVolley(c,ev,i,null,tag);
  if(!b)return;
  b.n=a.taps.length-1;
  if(a.end){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='blink'&&h.id===a.id)a.landing={x:16*h.x+8,y:16*h.y+10};
    }
    M.wearLinked(c,a.marks.map(function(m){return m.id;}),'seam',shoe);
  }
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(a.end&&b.blocks.length)c.sfx('guard');return;}
  if(a.end)c.boom('water').shake(a.big?.42:.29).stop(a.big?.076:.052);
  else if(b.n%6===0)c.sfx(b.n%12?'whirl':'swoosh');
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(ice).sfx('blink');
  M.windup(c,'spin',c.e.dur,big?2.8:2);
  var a=M.bindVolley(c,'skate',big,read);
  if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  c.fx('skaterun',{a:a,L:0,dur:c.e.dur+1.18});
  c.fx('skaterun',{a:a,L:1,dur:c.e.dur+1.18});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('quicksilver',big),{guest:'quicksilver',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'두 은날로 물길을 꺾어 돌아 솟구치기':'발끝으로 물을 띄워 한 줄로 가르기'});
});
function blade(g,x,y,r,z,big){
  place(g,x,y,r,z);
  poly(g,ink,[-10,-5,-2,-3,0,-5,2,-2,7,-1,5,2,-4,2,-5,0,-8,0]);
  poly(g,cobalt,[-8,-4,1,-2,5,0,-4,0]);
  poly(g,white,[-9,-5,-1,-3,2,-1,-3,-2]);
  poly(g,ice,[-6,0,6,0,4,1,-4,1]);
  if(big)poly(g,ember,[-11,-1,-3,-1,0,0,-6,0,-9,1]);
  g.restore();
}
function tag(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-hit,-5+hit,v.calmN?0:-.2+.25*step-.6*hit,1);
  poly(g,cobalt,[-4,-4,1,-1,2,2,-1,4,-2,1]);
  poly(g,ice,[-3,-3,1,0,0,2]);
  if(a.big)poly(g,gold,[-5,1,-1,2,-1,3,-4,3]);
  g.restore();
}
// 남은 표식이 있는 동안만 발목의 날이 발걸음을 따르고 손등까지 물살이 잇는다.
function shoe(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,d=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    stroke(g,-14-4*walk-6*k,-2-2*k,1,0,-3*walk,2.5,blue,white);
    if(a.big)blade(g,-3-walk,-1+walk,.3*walk,.75,true);
    return;
  }
  blade(g,2+walk+k,-1-walk-d,.23*walk-.37*k+.6*d,.86,a.big);
  if(k>0){
    var h=M.wrist(a,name,pose);
    stroke(g,-7,-1,h.x+8*k,h.y-1,-11*k,4*k,cobalt,white);
    if(a.big)stroke(g,-3,-1,h.x+8*k,h.y-1,7*k,3*k,ember,gold);
  }
}
function bead(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,cobalt,[0,-4,2,0,2,2,0,3,-2,2,-2,0]);
  poly(g,ice,[0,-3,1,0,1,2,-1,1,-1,0]);
  g.fillStyle=white;g.fillRect(-1,-1,1,1);g.restore();
}
// 물이 튀어 오른 뒤에는 시간만 멎는다. 끝 발이 닿으면 방울부터 아래쪽이 길어진다.
function suspended(g,a,age,small,still,rise){
  var b=a.end||a.taps[a.taps.length-1];
  if(!b||!b.hits.length)return;
  var x=0,y=0,n=b.hits.length;
  for(var i=0;i<n;i++){x+=b.hits[i].x;y+=b.hits[i].y;}
  x/=n;y/=n;
  var f=still?0:ramp((age-.36)/.58),k=small?5:10;
  g.save();g.globalAlpha*=.94*(1-ramp((age-.7)/.38));
  for(i=0;i<k;i++){
    var r=2*pi*i/k+.25,dx=cos(r)*(59+6*(i%2)),dy=sin(r)*(33+6*(i%2))-10;
    var z=(a.big?2.1:1.86)*(i%3===0?1.24:i%3===1?.68:1);
    place(g,x+dx*rise,y+dy*rise+47*f*f,0,z*(1-.38*f));
    g.scale(1,1+f*.4);
    poly(g,cobalt,[0,-5,2,-2,3,0,3,2,1,4,-1,4,-3,2,-3,0,-2,-2]);
    poly(g,blue,[0,-4,2,0,2,2,1,3,-1,3,-2,2,-2,0]);
    poly(g,ice,[0,-4,2,0,1,2,-1,2,-2,1,-2,0]);
    poly(g,white,[0,-3,0,0,-1,1,-1,-1]);
    g.restore();
  }
  g.restore();
}
function spray(g,x,y,t,big,n){
  for(var j=0;j<n;j++){
    var u=(j+.5)/n*2-1,z=1-t*.6;
    bead(g,x+u*(8+(big?32:21)*out(t)),y-(7+10*(j%3))*sin(pi*t)+t*6,z);
  }
}
X.kind('skaterun',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,b=a.taps[a.taps.length-1];
  var t=still?.19:v.gclk-a.at,age=a.end?(still?.05:v.gclk-a.end.at):0;
  var rise=out(t/a.times[0]),fall=ramp(age/.66),big=a.big;
  if(p.L)suspended(g,a,age,small,still,still?1:out(t/.28));
  if(fall>=1)return;
  g.save();g.globalAlpha*=1-fall;
  if(!p.L){
    var z=big?1.25:1;
    blade(g,a.x-a.s*rise*7,a.y+5,-.25*a.s,z,big);
  }
  if(b&&b.hits.length){
    var n=b.hits.length,flip=big&&(b.n>>2)%2,side=flip?-1:1;
    var prev={x:a.x,y:a.y+4},kick=still?0:sin(1.15*b.n);
    for(var i=0;i<n;i++){
      var h=b.hits[flip?n-i-1:i];
      var bend=(i%2?-1:1)*side*(big?19:9)*(1+.26*kick);
      if(!p.L){
        stroke(g,prev.x,prev.y,h.x,h.y,bend,a.end?12:6,cobalt,blue);
        stroke(g,prev.x,prev.y,h.x,h.y,bend,3,ice,white);
        if(big&&!small)stroke(g,prev.x,prev.y+2,h.x,h.y,-bend*.72,2,ember,gold);
      }else{
        if(a.end)stroke(g,prev.x,prev.y,h.x,h.y,bend,3.4,ice,white);
        var r=(i%2?-1:1)*side;
        place(g,h.x,h.y,r*(.64+.3*kick),(a.end?1.6:.85)*(1+fall*.55));
        stroke(g,-12,0,15,0,1,4,blue,white);
        stroke(g,0,-8,0,9,0,2,ice,white);
        g.restore();
        if(a.end&&!small)spray(g,h.x,h.y,fall,big,3);
      }
      prev=h;
    }
    if(a.landing&&!p.L)stroke(g,prev.x,prev.y,a.landing.x,a.landing.y,side*23,7,blue,white);
  }
  g.restore();
}});
M.solo.quicksilver={floor:1,delay:.04,span:.78,
  scene:function(g,p){
    var a=p.skate;if(!a||a.cut||a.taps.length||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    stroke(g,p.x-17,p.y+5,p.x+12,p.y+5,4,4,cobalt,ice);
  },
  draw:function(g,p,t,v){
    var a=p.skate,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||!a.end.hits.length)return;
    var h=a.landing||a.end.hits[0],k=ramp(t),x=h.x,y=h.y;
    spray(g,x,y,k,a.big,M.compactCast(v)?4:9);
    for(var s=-1;s<=1;s+=2){
      stroke(g,x,y,x+s*(11+31*k),y-8*sin(k*pi),10*sin(k*pi),6*(1-k),blue,white);
      if(a.big)stroke(g,x,y,x+s*(8+24*k),y-18*sin(k*pi),-8,3*(1-k),ember,gold);
    }
  }
};
})(DS);
