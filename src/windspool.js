// 손목에 감긴 바람이 풀려나간다. 첫 매듭을 푼 뒤 쓰러져도 이미 뛰어나간 분신은 남는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#16233d',denim='#244d88',sea='#1888ce',sky='#69dbff',foam='#efffff',
    rust='#9d442c',clay='#ef8030',flax='#ffdc83';
// 금속 심을 감싼 납작한 북. 젖힌 양 끝에 서로 다른 길이의 날을 댄다.
function spool(g,b){
  poly(g,ink,[-11,1,-8,-6,5,-7,15,-4,8,1,5,6,-7,6]);
  poly(g,rust,[-9,0,-6,-5,11,-4,5,1,4,4,-6,5]);
  poly(g,clay,[-9,0,-7,-5,6,-6,11,-4,2,-2,-2,2,-7,3]);
  poly(g,flax,[-9,0,-7,-5,6,-6,11,-4,-5,-3]);
  poly(g,ink,[-5,-5,-1,-5,-4,5,-8,4]);
  poly(g,sky,[-4,-5,-2,-5,-5,4,-6,4]);
  poly(g,denim,[0,3,11,-1,16,-7,14,1,9,5,-4,7]);
  poly(g,foam,[-4,6,9,3,16,-7,12,3,7,5]);
  if(b){
    poly(g,ink,[-6,-6,4,-12,17,-12,9,-9,3,-5]);
    poly(g,sky,[-5,-6,5,-11,16,-12,3,-6]);
    poly(g,foam,[1,-7,5,-11,16,-12,7,-10]);
  }
}
function cuff(g,a,w,v,front,name,pose,step){
  var f=!v.calmN&&step?(step===1?1:-1):0,l=!v.calmN&&w.lunge;
  var hit=!v.calmN&&pose==='hit',t=l?sat(l.t/.59):0,k=sin(t*pi),b=a.big;
  if(!front){
    var x=hit?-5:-11+f-3*k,y=-8+f*2+k*4;
    stroke(g,-1,-9,x,y,hit?-6:3,3.2,rust,flax);
    if(b)stroke(g,-1,-8,x-3,y+2,-2,2,sea,sky);
    return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose);
  place(g,h.x,h.y,l?Math.atan2(l.dy,Math.abs(l.dx)):0,1);
  if(k>.05){
    stroke(g,-4,3,10+6*k,-3,-10*k,5*k,sea,foam);
    if(b)stroke(g,0,5,14*k+3,-6,9*k,4*k,denim,sky);
  }
  place(g,2.6*k,-1.5*k,hit?-1.2:l?-.94+1.42*k:-.21+f*.25,.32+.08*k);
  spool(g,b);g.restore();g.restore();
}
function read(c,ev,i){
  var a=c.spool,v=c.V,e=ev[i];
  a.n++;a.tap=v.gclk;a.pts.length=0;
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(M.beatBoundary(h.t))break;
    if(h.t==='spawn')M.issueSword(c,h,cuff);
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.series&&h.series!==c.qid||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.pts.push(w.x*16+8,w.y*16+10);a.hits++;
  }
  if(e.t!=='beat')return;
  if(!e.last){c.sfx('punch').shake(.12).light(c.ux,c.uy,30,flax,.6,.23);return;}
  a.end=a.tap;
  c.boom(a.big?'wind':'water').shake(a.big?.4:.26).stop(a.big?.08:.05)
   .light(c.ux,c.uy,a.big?48:36,sky,.8,.42);
}
[false,true].forEach(function(b){
  X.reg(D.wiUlt('naruto',b),{guest:'naruto',own:1,tier:b?5:4,
    motion:b?'다섯 갈래 바람을 엮어 날을 뒤집고 풀어 내기':'넷이 손목에 감은 바람을 모아 한쪽으로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.S.beats[1]+.69).castPose(clay).sfx('swoosh');
      var a=M.bindCast(c,'spool',read,{big:b,issued:[],pts:[],n:0,hits:0,s:c.u.face<0?-1:1,
        x:c.ux*16+8,y:c.uy*16+8,first:c.S.beats[0],last:c.S.beats[1]});
      M.windup(c,'rise',a.first+.1,b?4:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('spoolWake',{a:a,dur:a.last+1.2});
        c.fx('spoolFold',{a:a,dur:a.last+.53});
      }
    },cancel:M.cancelCast
  });
});
// 발밑에 모인 바람은 마지막 주먹에 한꺼번에 바깥으로 뒤집힌다.
X.kind('spoolWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var dt=v.gclk-a.at,k=sat(dt/a.last),d=a.end==null?0:v.gclk-a.end;
  var q=v.calmN?(a.end==null?0:1):out(d/.54),turn=v.calmN?0:k*3.5,lean=M.compact(v);
  place(g,a.x,a.y+5,0,1);g.scale(a.s,.57);g.globalAlpha*=1-ramp((d-.19)/.81);
  var alpha=g.globalAlpha,r=(a.big?49:39)*(1-.45*k+.85*q);
  g.globalAlpha=alpha*.45;oval(g,0,0,r,r,ink);g.globalAlpha=alpha*.86;
  for(var i=0;i<(lean?4:8);i++){
    place(g,0,0,turn+i*pi/(lean?2:4),r/40);
    stroke(g,35,-19,34,21,-13,5,denim,i%2?sky:foam);
    if(a.end!=null){
      poly(g,ink,[7,-1,22,2,25,-2,41,1,25,0,23,5]);
      stroke(g,11,0,40,1,5,2,sea,sky);
    }
    g.restore();
  }
  g.restore();
}});
X.kind('spoolFold',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,dt=v.gclk-a.at,u=sat(dt/a.first),k=ramp((dt-a.first)/(a.last-a.first));
  var d=a.end==null?0:v.gclk-a.end,lean=M.compact(v),q=v.calmN?0:out(d/.37);
  var turn=v.calmN?0:u*2.1+k*2.8+q*1.6,n=b?5:4;
  place(g,a.x+a.s*(v.calmN?6:4+7*k),a.y-6,0,1);
  g.scale(a.s,1);g.globalAlpha*=(.83+.17*k)*(1-ramp(d/.42));
  for(var i=0;i<n;i++){
    var angle=turn+i*2*pi/n,r=v.calmN?18:40-28*out(u)+q*27;
    place(g,r*cos(angle),r*sin(angle)*.74,angle+pi*.61,.64-.32*k+.48*q);
    stroke(g,-32,11,4,0,-11,7,sea,foam);
    if(!lean)stroke(g,-29,17,6,2,-7,4,denim,sky);
    spool(g,b);g.restore();
  }
  // 각성은 모여들 때 안쪽에 접힌 날이 바깥으로 펼쳐진다.
  var z=(b?1.17:1)*(.28+.49*out(u)+.44*k+.23*q);
  if(b)for(i=0;i<5;i++){
    place(g,0,0,turn+i*2*pi/5,z);
    stroke(g,6,0,15+20*k,-3,-16+11*q,10,sea,foam);
    if(!lean)stroke(g,11,2,18+18*k,1,-7,3,denim,sky);
    g.restore();
  }
  place(g,0,0,-turn,z);oval(g,0,0,13,13,denim);oval(g,0,-1,11,11,sky);
  for(i=0;i<3;i++){
    g.rotate(pi*2/3);
    stroke(g,-6,-9,12,3,-8,6,sea,foam);
    stroke(g,0,0,10,4,-8,5,denim,foam);
  }
  oval(g,-1,-1,4,4,foam);g.restore();g.restore();
  if(!a.n)return;
  var t=sat((v.gclk-a.tap)/.19),s=a.n%2?1:-1;
  g.save();g.globalAlpha*=1-t;
  for(i=0;i<a.pts.length;i+=2){
    var x=a.pts[i],y=a.pts[i+1];
    stroke(g,x-8*s,y+7,x+11*s,y-8,s*6,5,a.end==null?clay:sea,foam);
  }
  g.restore();
}});
// 다섯 갈래 끝이 실제로 나타난 분신의 손목을 찾아간다.
M.solo.naruto={floor:1,delay:.03,span:.76,draw:function(g,p,t,v){
  var a=p.spool;if(!a||a.cut||a.end==null)return;
  for(var i=0;i<a.issued.length;i++){
    var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
    if(!r||r.a!==a)continue;
    var k=ramp((t-i*.035)/.82),q=sin(k*pi),x=w.x*16+8+w.u.face*3,y=w.y*16+3;
    var ang=Math.atan2(y-a.y,x-a.x),s=i%2?-1:1;
    place(g,x,y,ang,1);g.globalAlpha*=q;
    stroke(g,-29*(1-k),s*9*q,7,0,s*19*q,5,sea,foam);
    stroke(g,-20*(1-k),s*4*q,5,0,s*12*q,2,clay,flax);
    g.restore();
  }
}};
})(DS);
