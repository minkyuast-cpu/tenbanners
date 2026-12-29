// 소나기 구름과 태풍의 눈. 번개가 다른 적에게 옮겨 가는 길은 마지막 타격에서만 알 수 있다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#18133c',deep='#302874',amethyst='#744edc',lilac='#cea6ff',sky='#378aec';
var cyan='#58f3ff',white='#f5ffff',gold='#ffb12e',cream='#fff79f',coral='#ff4f75';
function pos(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil)return {id:id,x:w.x*16+8,y:w.y*16+8};
}
M.addChain=function(c,h,links){
  var v=c.V;
  // 젖은 적에서 아군에게 새는 갈래도 있다. 직전 도착점과 잇지 않고 두 끝을 함께 기억한다.
  var from=pos(v,h.a),to=pos(v,h.b);
  if(from&&to)links.push({from:from,to:to,wet:v.vu[h.b].u.side===c.u.side});
};
function read(c,ev,i){
  var a=c.cell,v=c.V,e=ev[i],b={at:v.gclk,links:[]},ids=e.ids||[];
  a.beats.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0&&ids.indexOf(h.id)>=0)b.hit=pos(v,h.id);
    if(h.t!=='chain'||h.id!==a.id)continue;
    M.addChain(c,h,b.links);
  }
  if(!b.hit&&!b.links.length)return;
  if(e.last)c.boom('thunderBig').shake(a.big?.26:.18).stop(.045);
  else c.sfx(a.big&&a.beats.length%2?'runeTick':'zap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('storm',big),{guest:'storm',tier:big?5:4,own:1,
    motion:big?'태풍의 눈에서 번개 여덟 번 내리기':'먹구름을 세 번 울려 번개 잇기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.51:.35).castPose(big?cyan:cream).sfx('wind');
      var v=c.V,s=c.dx<0?-1:1,x=c.cx*16+8,y=c.cy*16+8;
      // 피해 숫자가 뜨는 자리를 비운다. 위쪽에 여백이 없으면 구름을 옆으로 옮긴다.
      var z=M.compact(v)?.71:1,top=y-v.cam.y,width=v.W/v.k;
      var gap=top<53*z?58:42;
      if((s>0?x-v.cam.x:v.cam.x+width-x)<(gap+38)*z)s=-s;
      var a=M.bindCast(c,'cell',read,{big:big,beats:[],z:z,s:s,
        x:Math.max(v.cam.x+38*z,Math.min(x-s*gap*z,v.cam.x+width-38*z)),
        y:Math.max(v.cam.y+22*z,Math.min(y-46*z,v.cam.y+v.H/v.k-22*z))});
      if(c.on||c.vis(c.cx,c.cy))c.fx('rainCell',{a:a,dur:c.e.dur+.91});
    },
    // read에서 실제 연쇄를 한 번만 그린다.
    chain:function(){},cancel:M.cancelCast
  });
});
// 구름 위쪽은 하늘빛을 받고 밑은 번개가 칠 때만 밝아진다.
function cloud(g,t,k,small){
  var swell=sin(t*4)*1.4;
  oval(g,0,3,30,10,ink);
  for(var i=-2;i<=2;i++){
    var x=i*12,y=i*i*2.7-7+(i%2?swell:-swell),r=13-1.45*i*i;
    oval(g,x,y,r+1,r+1,ink);oval(g,x,y,r,r,sky);
    oval(g,x,y+2,r,r-1,deep);
    if(!small)stroke(g,x-r*.7,y-r*.53,x+r*.56,y-r*.62,-r*.58,2.3,cyan,white);
  }
  oval(g,1,5,26,7,deep);
  for(i=-1;i<=1;i++){
    x=i*14;y=5+(i%2?swell:0);
    oval(g,x,y,10,7,amethyst);oval(g,x,y+2,10,6,ink);
  }
  poly(g,k>.5?cream:gold,[-25,7,-9,6,-11,9,4,5,2,9,25,6,0,12,0,9,-15,12,-13,9]);
  if(!small)for(i=0;i<9;i++){
    var u=(t*1.83+i*.37)%1;
    x=i*6-26+u*6;y=13+u*17;
    stroke(g,x,y,x+2,y+5,0,1.4*(1-u),sky,cyan);
  }
}
// 밑에서 위로 겹쳐지는 구름띠. 가운데 구멍은 여덟 칸을 차례로 밝히며 좁아진다.
function cyclone(g,t,n,k,small){
  g.save();g.scale(1,.52);
  oval(g,0,2,30,29,ink);
  place(g,0,0,t*2.6,1);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    g.beginPath();g.moveTo(-14,7);
    g.bezierCurveTo(-30,0,-35,-28,-10,-37);
    g.bezierCurveTo(-21,-28,-13,-17,-2,-18);
    g.bezierCurveTo(13,-19,15,-13,19,-7);
    g.bezierCurveTo(6,-12,-11,-7,-14,7);
    g.fillStyle=deep;g.fill();g.lineWidth=1.8;g.strokeStyle=ink;g.stroke();
    stroke(g,-17,3,-10,-36,-23,12,amethyst,lilac);
    stroke(g,-23,-26,18,-9,10,8,sky,cyan);
    if(!small){
      var bulge=sin(t*4+i*2);
      oval(g,-23,-17,6+bulge,8,lilac);oval(g,-21,-15,7,8,amethyst);
      oval(g,-27,-9,5,6+bulge,lilac);oval(g,-25,-7,5,6+bulge,amethyst);
      stroke(g,-16,-19,14,-13,-8,4,cyan,white);
      stroke(g,-28,-5,-22,-33,-12,2,lilac,white);
    }
  }
  g.restore();
  var r=14-3*k;
  oval(g,0,0,r+3,r+3,ink);oval(g,0,0,r,r,cyan);
  oval(g,0,0,r-2,r-2,ink);
  for(i=0;i<8;i++){
    var angle=i*pi/4-pi/2;
    oval(g,cos(angle)*19,sin(angle)*19,2.5,3.4,ink);
    oval(g,cos(angle)*19,sin(angle)*19,1.85,2.6,i<n?cream:amethyst);
  }
  g.restore();
  B.spark(g,0,1,4+6*k,white,.95);
}
// 두 끝은 놓아 두고 가운데 마디만 흔들어, 표적과 맞닿은 곳이 튀지 않게 한다.
function bolt(g,x,y,q,hue,bright,main,w,phase,small){
  var dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy);if(d<1)return;
  var bend=Math.min(d*.16,main?7:3)*phase;
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(.38*d,bend);
  g.lineTo(.34*d,-.33*bend);g.lineTo(.72*d,-.69*bend);
  g.lineTo(.64*d,.34*bend);g.lineTo(d,0);
  g.lineJoin='bevel';
  if(!small){
    g.save();g.globalAlpha*=.35;g.lineWidth=2.1*w;g.strokeStyle=hue;g.stroke();g.restore();
  }
  g.strokeStyle=hue;g.lineWidth=w;g.stroke();
  g.strokeStyle=bright;g.lineWidth=.45*w;g.stroke();
  if(main&&!small){
    poly(g,hue,[.38*d,bend,.24*d,2*bend,.31*d,1.94*bend,.27*d,3*bend,.37*d,1.68*bend,.3*d,1.7*bend,.4*d,bend]);
    poly(g,bright,[.38*d,bend,.27*d,1.91*bend,.33*d,1.75*bend]);
    poly(g,bright,[.7*d,-.6*bend,.62*d,-2*bend,.81*d,-2.53*bend,.66*d,-1.88*bend]);
  }
  g.restore();
}
function discharge(g,a,b,age,k,z,small,still){
  var big=a.big,hue=big?sky:gold,core=big?white:cream,last=a.end!=null;
  var n=a.beats.length,phase=still?1:(n%2?1:-1)*(1+.27*sin(33*age));
  if(b.hit&&k>0){
    var at=big?0:(n-2)*13*z;
    g.save();g.globalAlpha*=1-(1-k)*(1-k);
    bolt(g,a.x+at*a.s,a.y+(big?0:9*z),b.hit,hue,white,true,(last?7:5)*(.37+.63*k),phase,small);
    B.spark(g,b.hit.x,b.hit.y,3+7*k,core,1);
    g.restore();
  }
  // 연쇄는 같은 프레임에 전부 맞는다. 얇은 줄기를 먼저 놓고 빛만 순서대로 지나간다.
  for(var i=0;i<b.links.length;i++){
    var l=b.links[i],f=still?.5:ramp((age-i*.055)/.17);
    var power=1-Math.abs(2*f-1);
    g.save();g.globalAlpha*=1-ramp((age-.32)/.34);
    bolt(g,l.from.x,l.from.y,l.to,l.wet?coral:hue,white,false,2.5+power*1.7,i%2?-1:1,small);
    B.spark(g,l.to.x,l.to.y,2+5*power,l.wet?coral:core,1);
    g.restore();
  }
}
X.kind('rainCell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,clock=v.gclk-a.at;
  var n=a.beats.length,b=a.beats[n-1],age=b?v.gclk-b.at:0,last=a.end!=null;
  var k=b?(still?.5:1-ramp(age/(last?.39:a.big?.23:.32))):0;
  var t=still?0:clock,z=small?Math.min(a.z,.71):a.z;
  var shrink=last&&!still?ramp((age-.15)/.52):0;
  g.save();
  if(last)g.globalAlpha*=1-ramp((age-.47)/.38);
  z*=(still?1:.66+.34*out(clock/.2))*(1-.74*shrink);
  place(g,a.x,a.y,0,z);
  g.scale(a.s,1);
  if(!small)B.glow(g,0,0,39,a.big?amethyst:sky,.48);
  if(a.big)cyclone(g,t,n,k,small);
  else cloud(g,t,k,small);
  g.restore();
  if(b)discharge(g,a,b,age,k,z,small,still);
  g.restore();
}});
function wind(g,q,r,k,col){
  for(var s=-1;s<=1;s+=2){
    place(g,q.x,q.y+6,0,1);g.scale(s,.45*s);
    stroke(g,-r,0,r,1,2*r,4*k,amethyst,col);
    g.restore();
  }
}
// 마지막에 전기가 지난 자리의 빗물만 퍼진다.
M.solo.storm={floor:1,delay:.16,span:.68,
  scene:function(g,p){
    var a=p.cell;if(!a||a.cut||p.landed)return;
    var b=a.beats[a.beats.length-1];
    if(b&&b.hit)wind(g,b.hit,11,.67,a.big?cyan:cream);
  },
  draw:function(g,p,t){
    var a=p.cell;if(!a||a.cut||a.end==null)return;
    var b=a.beats[a.beats.length-1],k=out(t);
    if(b.hit)wind(g,b.hit,9+11*k,1-t,cyan);
    for(var i=0;i<b.links.length;i++){
      var h=b.links[i];
      wind(g,h.to,4+6*k,1-t,h.wet?coral:cyan);
    }
  }
};
})(DS);
