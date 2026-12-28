// 유인으로 물러날 때도 밧줄의 한쪽 끝은 손에 남는다. 도발은 손의 방울, 둔화는 적의 발목 매듭이다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#34162b',tan='#e38c37',gold='#ffd449',cream='#fff4b7',light='#ffffee',
  plum='#781334',red='#e52636',pink='#ff7850',ice='#97f5ff';
function read(c,events,i){
  var a=c.saddle,v=c.V,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[],last:e.last};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,ids,grip);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil)b.hits.push(h.id);
    if(e.last&&h.t==='status'&&h.s==='slow'){
      var sign=w.u.st.slow;
      if(sign&&sign.p===0&&(!c.ally||sign.by===a.id))M.clasp(c,w,'st','slow',snare);
    }
  }
  if(!b.hits.length)return;
  if(!e.last){
    if(a.taps.length%3===1)c.sfx('hf_whip');
    return;
  }
  c.boom('cav_gallop').sfx('hf_whip').shake(a.big?.36:.26).stop(.05);
  if(c.calm)return;
  for(var k=0;k<Math.min(6,b.hits.length);k++){
    var t=v.vu[b.hits[k]];
    c.burst(t.x,t.y,[tan,gold,cream],5,{spd:50,up:40,life:.5,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jessie',big),{guest:'jessie',tier:big?5:4,own:1,
    motion:big?'두 줄로 여섯 번 감고 방울로 유인하기':'올가미를 던지고 발목에 매듭 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(1.6).castPose(red).sfx('chant');
      var a=M.bindCast(c,'saddle',read,{big:big,taps:[],calls:[],ang:c.ang,
        times:M.beatTimes(c.S),x:c.cx*16+8,y:c.cy*16+8,r:Math.max(14,c.tiles.length*8+4),
        face:c.u.face<0?-1:1,owner:c.u});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('saddleLoop',{a:a,dur:c.e.dur+.69});
      c.fx('saddleSnap',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,z,col){
  place(g,x,y,.17,z);
  poly(g,col,[0,-1,.21,-.22,.85,0,.24,.22,0,1,-.19,.21,-.85,0,-.19,-.2]);g.restore();
}
// 세 겹으로 감은 줄. 밧줄이 빠져나갈 때 밝은 실도 따라 흐른다.
function rope(g,w,t,scarlet,fine){
  g.save();g.lineCap='round';
  g.lineWidth=w+1.4;g.strokeStyle=ink;g.stroke();
  g.lineWidth=w;g.strokeStyle=scarlet?red:tan;g.stroke();
  if(fine){
    g.setLineDash([3.4,2.6]);g.lineDashOffset=t;g.lineCap='butt';
    g.lineWidth=w*.6;g.strokeStyle=scarlet?pink:cream;g.stroke();
  }
  g.restore();
}
function bell(g,x,y,r,z){
  place(g,x,y,r,z);
  oval(g,0,4,2.2,2.3,ink);
  poly(g,ink,[-6,4,-6,2,-4,0,-3,-4,0,-6,3,-4,4,0,6,2,6,4]);
  poly(g,tan,[-5,3,-3,0,-2,-3,0,-4.5,2,-3,3,0,5,3]);
  poly(g,gold,[-5,3,-3,0,-2,-3,0,-4.5,1,0,4,2]);
  poly(g,cream,[-3,0,-2,-3,0,-4,-1,0]);
  poly(g,light,[-5,2,4,2,5,3,-5,3]);g.restore();
}
function hat(g,x,y,r,z,big){
  place(g,x,y,r,z);
  poly(g,ink,[-17,-3,-9,-1,-7,-10,-3,-12,2,-10,7,-11,10,-2,17,-5,14,3,7,6,-8,6,-15,3]);
  poly(g,plum,[-15,-1,-9,0,-6,-9,-3,-10,1,-8,6,-9,9,0,15,-3,13,2,6,5,-7,5,-14,2]);
  poly(g,red,[-9,0,-6,-9,-3,-10,2,-7,6,-9,7,-5,4,-2]);
  poly(g,pink,[-7,-6,-6,-9,-3,-10,1,-7,-4,-8]);
  poly(g,ink,[-9,-3,0,-2,9,-4,10,1,-10,1]);
  poly(g,big?gold:tan,[-9,-2,0,-1,9,-3,10,-1,1,1,-9,0]);
  poly(g,red,[-15,-1,-9,0,4,1,15,-3,11,2,3,4,-9,3]);
  poly(g,cream,[-15,-1,-2,1,9,-.8,15,-3,12,0,0,2,-12,1]);
  if(big)star(g,3,-2,4,light);
  g.restore();
}
// 던지기 전에는 손 위에서 돌고, 줄을 던진 뒤엔 실제로 맞은 이들의 이동을 따라 조인다.
X.kind('saddleLoop',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(d>=.65||still&&a.end)return;
  var x=w.x*16+8,y=w.y*16+5,ang=a.ang,c=cos(ang),s=sin(ang);
  var send=still?1:ramp(t/(a.big?.26:.45)),pull=ramp((d-.14)/.49),close=out(d/.23);
  var cx=a.x,cy=a.y,r=a.r;
  if(a.end){
    var lo=Infinity,hi=-Infinity;
    for(var i=0;i<a.end.hits.length;i++){
      var h=v.vu[a.end.hits[i]];if(!h||h.gone||h.u.veil)continue;
      var z=(h.x*16+8-cx)*c+(h.y*16+8-cy)*s;
      lo=Math.min(lo,z);hi=Math.max(hi,z);
    }
    if(lo<=hi){cx+=c*(lo+hi)*.5*close;cy+=s*(lo+hi)*.5*close;r+=((hi-lo)*.5+10-r)*close;}
  }
  var u=send*(1-pull),lx=x+(cx-x)*u,ly=y+(cy-y)*u-(1-send)*21-13*sin(pi*send)-14*sin(pi*pull);
  var turn=still?0:t*13,bend=still?0:sin(turn),scale=(1-pull*.86)*(small?.84:1);
  var rx=(27+(r-27)*send)*scale,ry=(12+send*(a.big?13:6)+bend*3)*(1-.62*close)*scale;
  place(g,lx,ly,ang,1);g.globalAlpha*=1-pull;
  var dx=(x-lx)*c+(y-ly)*s,dy=(y-ly)*c-(x-lx)*s;
  for(var j=a.big&&!small?1:0;j>=0;j--){
    var tilt=(j?-.22:a.big?.22:0)*(1-close)+bend*.15;
    var q=j?-turn:turn,tx=cos(q)*rx,ty=sin(q)*ry;
    var kx=tx*cos(tilt)-ty*sin(tilt),ky=tx*sin(tilt)+ty*cos(tilt);
    g.beginPath();g.moveTo(dx,dy);
    g.quadraticCurveTo((dx+kx)*.5,(dy+ky)*.5+(j?1:-1)*(18-15*close),kx,ky);
    g.ellipse(0,0,rx,ry,tilt,q,q+2*pi);
    rope(g,j?2.4:3.2,2*q,j,!small);
    if(!small)bell(g,kx,ky,-ang+bend*.52,j?.77:.97);
  }
  g.restore();
}});
X.kind('saddleSnap',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),span=a.times[a.times.length-1];
  var f0=still?.2:sat((v.gclk-a.at)/(span+.62)),x=w.x*16+8,y=w.y*16+8;
  if(still&&a.end)return;
  var arc=sin(pi*f0);
  hat(g,x+a.face*(4-arc*10+22*ramp((f0-.53)*3)),y-18-arc*25,a.face*(still?-.18:2*pi*ramp(f0)-.24),
    (1-ramp((f0-.74)/.26))*(small?.69:a.big?1.24:1),a.big);
  if(still)return;
  for(var j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],t=(v.gclk-b.at)/(b.last?.34:a.big?.12:.25);
    if(t>=1||small&&j<a.taps.length-1)break;
    var side=j%2?1:-1;
    for(var i=0;i<b.hits.length;i++){
      var h=v.vu[b.hits[i]];if(!h||h.gone||h.u.veil)continue;
      var xx=h.x*16+8,yy=h.y*16+8;
      var size=(1-t)*(b.last?9:6.5);
      if(!small)stroke(g,xx-6*side,yy+7,xx+7*side,yy-8,-side*8,size*.5,red,gold);
      star(g,xx+side*4,yy-6*t,size,j%2?cream:light);
    }
  }
}});
// 발걸음과 피격에 따라 매듭의 무게가 한쪽으로 쏠린다.
function snare(g,a,w,v,front,name,pose,step){
  var still=v.calmN,land=still?0:1-out((v.gclk-a.end.at)/.31);
  var kick=still?0:w.hit?sin(pi*sat(w.hit.t)):step===1?.43:step===2?-.43:0;
  place(g,0,-1.4-3*land,.35*kick,.88+land*.51);
  g.beginPath();g.ellipse(0,0,6,1.8,0,0,2*pi);
  rope(g,1.3,0,false,false);
  poly(g,ink,[2,-1,5,-3,9,0,6,1,8,4,3,2]);
  poly(g,ice,[3,-1,5,-2,8,0,5,0,7,3,4,1]);
  if(a.big)oval(g,4,0,1.4,1.1,gold);
  g.restore();
}
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,pose),l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?.45:-.45):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,swing=l?sin(pi*sat(l.t)):0;
  var ang=h.angle-.82+walk-hit*.88;
  if(l){
    var dir=Math.atan2(l.dy,(w.u.face<0?-1:1)*l.dx)-ang;
    ang+=Math.atan2(sin(dir),cos(dir))*swing;
  }
  var d=5+11*swing;
  place(g,h.x,h.y,ang,h.z);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.5,2-6*swing,d,0);
  g.ellipse(d,0,3+4*swing,2.5,0,pi,3*pi);rope(g,1.3,0,false,false);
  if(!still&&swing&&!M.compact(v))stroke(g,0,0,d+6,-3,-15*swing,4*swing,red,gold);
  poly(g,plum,[d-1,0,d+2,1,d,7,d-2,5,d-5,6]);
  poly(g,red,[d-1,0,d+1,1,d,5,d-2,4,d-4,5]);
  bell(g,d,1,-ang*.5+walk-hit,a.big?.77:.62);g.restore();
}
M.solo.jessie={floor:0,delay:.34,span:.84,
  scene:function(g,p){
    var a=p.saddle;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x-14*a.face,p.y+9*i,p.x+9*a.face,p.y+6*i,-11*i,4*sin(p.h*pi),red,gold);
  },
  draw:function(g,p,t,v){
    var a=p.saddle,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+5,q=ramp(t);
    for(var i=-1;i<=1;i+=2){
      var xx=x+(a.x-x+i*22)*(1-q),yy=y+(a.y-y+i*15)*(1-q)-34*sin(pi*q);
      stroke(g,xx,yy,x,y,-i*14,4*sin(pi*q),red,cream);
      bell(g,xx,yy,i*(1-q),1.5-q);
    }
  }
};
})(DS);
