// 함께 가는 길. 칼등을 구르던 금반지가 떨어지면 새로 딛는 돌마다 등불이 켜진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#110f28',slate='#333557',steel='#69859a',mist='#b4e1ef',blue='#175dce',ice='#51e6ff',snow='#edffff',
    gold='#ffbf25',sun='#fff59b',flame='#ff6418',brass='#923b0c',purple='#cc79ff';
function read(c,ev,i){
  var e=ev[i],a=c.road,v=c.V;
  // 몸이 밀렸다면 처음 서 있던 곳 대신 칼을 휘두른 칸에서 출발한다.
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+7;}
  a.end=v.gclk;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='spawn')M.issueSword(c,h,pack);
    if(h.t==='blink'&&h.id===a.id&&!h.burrow)a.to={x:h.x*16+8,y:h.y*16+7};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||h.by!==a.id||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type===(c.u.dtype||'phys')&&h.v>0&&(!h.series||h.series===c.qid))
      a.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='gauge'&&h.v<0)a.paid.push({id:h.id,x:w.x*16+8,y:w.y*16+7,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(a.hits.length){
    c.boom('dark').shake(.2).stop(a.big?.075:.045);
    if(!v.calmN)a.hits.forEach(function(h){c.burst((h.x-8)/16,(h.y-12)/16,[ice,gold],3,{spd:40,up:20,life:.5,size:2});});
  }
  if(c.on&&!v.calmN)c.at(1.05,function(){
    if(!M.visibleCaster(v,a)||v.calmN||!v.onScreen((a.x-8)/16,(a.y-7)/16))return;
    c.boom('quakeHit').sfx('star').shake(a.big?.34:.26).flash(gold,.18).light((a.x-8)/16,(a.y-7)/16,48,gold,.8,.5);
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('frodo',big),{tier:big?5:4,guest:'frodo',own:1,
    motion:big?'금반지를 내려 벗들의 등불 켜기':'푸른 칼로 돌길 열기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(gold).dim(.9).sfx('dark');M.windup(c,'sink',.3,2);
      var at=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'road',read,{big:big,source:c.v,x:at[0]*16+8,y:at[1]*16+7,s:c.u.face<0?-1:1,
        wait:c.e.dur,hits:[],paid:[],issued:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('lampBridge',{a:a,dur:c.e.dur+1.83});
      c.fx('wi_scr_frodo',{a:a,dur:c.e.dur+1.83});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,r){
  poly(g,snow,[x-r,y,x-r*.22,y-r*.22,x,y-r*1.4,x+r*.22,y-r*.22,x+r,y,x+r*.22,y+r*.22,x,y+r*1.4,x-r*.22,y+r*.22]);
}
function lamp(g,x,y,r,k,lit){
  place(g,x,y,r,k);
  oval(g,0,-9,3.4,4,ink);oval(g,0,-9,2,2.5,gold);
  poly(g,ink,[-8,-5,0,-10,8,-5,6,6,3,9,-3,9,-6,6]);
  poly(g,brass,[-6,-4,0,-8,6,-4,4,6,0,8,-4,6]);
  poly(g,gold,[-6,-4,0,-8,5,-5,-2,-5]);
  poly(g,lit?flame:blue,[-5,-3,5,-3,4,5,-4,5]);
  poly(g,lit?sun:ice,[-4,-3,3,-3,2,4,-3,4]);
  poly(g,snow,[0,-3,2,1,0,4,-2,2]);
  poly(g,ink,[-6,4,6,4,5,6,-5,6]);g.restore();
}
// 방울 달린 등짐. 걸으면 뒤로 흔들리고, 맞으면 손잡이가 들리면서 칼등으로 가린다.
function pack(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,hit=!still&&pose==='hit',walk=!still&&step?(step===1?1:-1):0;
  var t=l?sat(l.t):0,k=sin(pi*t);
  if(!front){
    stroke(g,-1,-5,-7,-9-3*k,4,3,ink,gold);
    var ready=a.big;
    if(ready&&!M.compact(v)&&v.gclk-a.end<1.15){
      for(var i=0;i<a.issued.length;i++)if(a.issued[i].id===w.u.id)ready=v.gclk-a.end>.8+i*.114;
    }
    lamp(g,-7-1.3*k,-6+walk*.9-3*k-(hit?3:0),hit?.82:walk*.27+.45*k,.48,ready);
    return;
  }
  var hand=M.wrist(a,name,still?'':pose),r=hit?-1.75:-.86+.22*walk;
  if(l){
    var aim=Math.atan2(l.dy,Math.abs(l.dx));
    r+=ramp(t*4)*(aim-.76-r+1.49*ramp((t-.2)*2))*(1-ramp((t-.72)/.28));
  }
  place(g,hand.x+1.6*k-(hit?1:0),hand.y+walk*.6,r,a.big?.4:.35);
  if(l&&!M.compact(v))stroke(g,5,-26,32,0,-17,10*k,blue,ice);
  blade(g,a.big,true);g.restore();
}
function blade(g,b,small){
  poly(g,ink,[-12,-3,2,-3,9,-6,25,-6,39,-2,28,4,12,6,1,3,-12,3]);
  poly(g,blue,[0,-2,10,-5,25,-5,37,-2,27,3,11,5,0,2]);
  poly(g,ice,[1,0,24,0,37,-2,27,3,11,5,0,2]);
  poly(g,snow,[1,-1,10,-5,25,-5,37,-2,23,-3]);
  poly(g,snow,[4,3,19,2,37,-2,25,3,12,5]);
  if(!small){
    poly(g,ink,[6,0,12,-3,27,-2,13,2]);poly(g,b?gold:ice,[9,0,13,-2,24,-2,13,1]);
  }
  poly(g,brass,[-11,-2,1,-2,1,2,-11,2]);poly(g,sun,[-10,-2,1,-2,1,-1,-10,0]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-3,0,-2,7,7,12,6,7,3,4,4,0]);
    poly(g,gold,[-2,0,0,6,6,10,2,4,3,0]);
    poly(g,sun,[0,0,0,5,6,10,2,4]);g.restore();
  }
  oval(g,0,0,3.6,3.6,ink);oval(g,0,0,2.5,2.5,b?flame:blue);oval(g,-.5,-.5,1.3,1.3,snow);
}
// 돌의 높이는 보폭마다 다르다. 돌길의 끝은 순간 이동에 성공한 칸에 고정한다.
function bridge(g,a,d,small){
  var dx=a.to.x-a.x,dy=a.to.y-a.y,len=Math.hypot(dx,dy),n=Math.min(12,Math.ceil(len/7));
  if(!n)return;
  var angle=Math.atan2(dy,dx),width=len/n;
  place(g,a.x,a.y+6,angle,1);
  for(var i=0;i<n;i++){
    var u=(i+.5)/n,k=out((d-.42*u)*5),lift=1-k,y=sin(pi*u)*a.s*len*.14;
    if(!k)continue;
    place(g,width*(i+.5),y+lift*12,(-.52*lift+.12*cos(u*pi))*a.s,k);
    g.scale(width/8,1);
    poly(g,ink,[-4,-8,4,-8,4,8,2,10,-4,9]);
    poly(g,slate,[-3.5,-7,3,-7,3,7,1,9,-3.5,8]);
    poly(g,steel,[-3,-7,3,-7,3,6,-3,7]);
    poly(g,mist,[-3,-7,3,-7,3,-5,-2,-5,-3,6]);
    poly(g,d>.86+u*.36?gold:ice,[-2,-4,2,0,-2,4,0,0]);
    if(!small)for(var s=-1;s<=1;s+=2)oval(g,0,s*6,2,1.1,gold);
    g.restore();
  }
  g.restore();
}
function hoop(g,x,y,r,ry,w,c,start,end){
  g.beginPath();g.ellipse(x,y,r,ry,0,start||0,end||pi*2);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
X.kind('lampBridge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),d=a.end==null?-1:v.gclk-a.end;
  if(v.calmN||d>1.76)return;
  g.save();g.globalAlpha*=1-ramp((d-1.37)/.39);
  g.save();g.globalAlpha*=(a.big?.45:.32)*out((v.gclk-a.at)/.24);
  g.fillStyle='#201933';g.fillRect(v.cam.x,v.cam.y,v.W/v.k,v.H/v.k);g.restore();
  if(a.to&&d>0)bridge(g,a,d,small);
  // 잿빛 안개는 몸 뒤로 보낸다. 반지가 닿을 때만 세 겹의 물결이 퍼진다.
  if(!small)for(var i=0;i<7;i++){
    var r=i*2.4+(v.gclk-a.at)*.47;
    g.save();g.globalAlpha*=.42*(1-ramp(d-0.1));
    oval(g,a.x+cos(r)*(46+i*3),a.y+sin(r)*31-6,11,7,ink);g.restore();
  }
  for(var j=0;j<(small?1:3);j++){
    var t=(d-1.05-.085*j)/.54;if(t<=0||t>=1)continue;
    var R=(a.big?31:24)+t*111;
    g.save();g.globalAlpha*=1-t;
    hoop(g,a.x,a.y+4,R,R*.4,8-5*t,brass);
    hoop(g,a.x,a.y+4,R,R*.4,5-3*t,gold);
    hoop(g,a.x,a.y+3,R,R*.4,1.3,sun);g.restore();
  }
  if(d>=.78&&d<1.6)band(g,a,d,small);
  g.restore();
}});
// 앞쪽 호와 뒤쪽 호 사이에 칼을 끼운 뒤 들어 올려 한 바퀴 굴린다.
function band(g,a,d,small){
  var big=a.big,t=d<0?0:sat(d/1.05),roll=t*5.8,fall=ramp((t-.38)/.62);
  var r=(big?31:24)+sin(pi*t)*4,h=r*(.23+.26*Math.abs(cos(roll))-.13*fall);
  var x=a.x+a.s*13*sin(pi*t*2),y=a.y-36+40*fall;
  var wind=d<0?1-ramp(1+d/a.wait):0;
  place(g,x,y,a.s*(wind*.19+sin(roll)*.21*(1-fall)),1-.3*wind);
  g.globalAlpha*=1-ramp((d-1.13)/.47);
  g.save();g.globalAlpha*=.23;hoop(g,0,0,r,h,20,flame);g.restore();
  hoop(g,0,0,r,h,10,ink);hoop(g,0,0,r,h,8,brass);
  hoop(g,0,-.9,r,h,6,gold);hoop(g,0,-2.6,r,h,1.6,sun);
  hoop(g,0,.8,r-2,h,1.6,flame,.22,pi-.22);
  if(d<.7){
    var swipe=out((d+.07)/.43),raise=ramp((d-.21)/.48);
    place(g,-a.s*(r-4)*(1-swipe*2),h+18-raise*14,0,1-raise*.42);g.scale(a.s,1);
    g.rotate(-1.89+1.74*swipe-1.19*raise-wind*.67);
    g.globalAlpha*=1-ramp((d-.48)/.22);
    if(d>=0)stroke(g,2,-37,37,0,-20,11*(1-raise),blue,ice);
    blade(g,big,small);g.restore();
  }
  hoop(g,0,0,r,h,9,brass,.05,pi-.05);hoop(g,0,-1,r,h,6,gold,.04,pi-.04);
  hoop(g,0,-2.4,r,h,1.7,sun,.12,pi-.12);
  for(var i=0;i<(small?1:3);i++){
    var b=roll+i*2*pi/3;
    star(g,r*cos(b),h*sin(b)-1,i===0?5:3);
    g.fillStyle=snow;g.fillRect(r*cos(b)-1,h*sin(b)-2,2,2);
  }
  g.restore();
}
X.kind('wi_scr_frodo',{L:1,draw:function(g,p,f,time,v,x,y){
  // 전투 없이 그림 조각만 보는 경우에도 같은 칼과 반지를 쓴다.
  if(!p.a)return band(g,{x:x,y:y,big:p.up,s:p.dx<0?-1:1},p.still?.28:f,p.lean);
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=v.calmN?-a.wait*.43:a.end==null?Math.min(-.001,v.gclk-a.at-a.wait):v.gclk-a.end;
  if(d>=1.6)return;
  var small=M.compactCast(v);
  if(d<.78)band(g,a,d,small);
  if(d<0||d>.62)return;
  var i,h,w,k=1-sat(d/.32);
  if(k>0)for(i=0;i<a.hits.length;i++){
    h=a.hits[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    stroke(g,h.x-17*a.s,h.y+10,h.x+17*a.s,h.y-10,9,8*k,blue,ice);
    star(g,h.x,h.y,6*k);
  }
  // 실제 줄어든 게이지만 칼끝에서 떨어진 보라색 추로 보인다.
  for(i=0;i<a.paid.length;i++){
    h=a.paid[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var m=out(d/.62),n=Math.min(3,Math.ceil(h.n/10));
    for(var j=0;j<n;j++){
      place(g,h.x+(j-1)*6*m,h.y-5+26*m-11*sin(d*9+j*.3),d*6+j,1-ramp((d-.25)/.37));
      poly(g,ink,[0,-6,4,1,3,4,-3,4,-4,1]);poly(g,purple,[0,-4,3,1,2,3,-2,3,-3,1]);g.restore();
    }
  }
}});
// 각성은 소환에 성공한 수만큼 불씨가 차례로 갈라져 각자의 등짐으로 옮겨 붙는다.
M.solo.frodo={floor:0,delay:.04,span:1.14,
  scene:function(g,p){
    var a=p.road,w=a&&a.source;
    if(!w||a.cut||w.gone||w.u.dead||w.u.veil||a.end!=null)return;
    var r=18+12*ramp(p.h);
    hoop(g,a.x,a.y+6,r,r*.36,4,ink);hoop(g,a.x,a.y+6,r,r*.36,2,gold);
  },
  draw:function(g,p,t,v){
    var a=p.road;if(!a||a.end==null||!M.visibleCaster(v,a))return;
    for(var j=0;j<a.issued.length;j++){
      var w=v.vu[a.issued[j].id],gear=w&&M.worn(v,w);if(!gear||gear.a!==a)continue;
      var k=sat((t-j*.1)/.73),f=ramp(k),lift=sin(pi*k),s=j%2?1:-1;
      if(!lift||k===1)continue;
      var x0=a.x+s*26,y0=a.y-34,x1=w.x*16+8-(w.u.face<0?-7:7),y1=w.y*16+8;
      var x=x0+(x1-x0)*f+s*(25+j*6)*lift,y=y0+(y1-y0)*f+9*lift;
      stroke(g,x0,y0,x,y,-s*19,4*lift,flame,sun);
      lamp(g,x,y,s*.58*lift,.52+.54*lift,true);
      star(g,x+s*5*lift,y-8,4*lift);
    }
  }
};
})(DS);
