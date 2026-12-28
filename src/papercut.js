// 총에서 튀어나오는 네 무늬의 카드. 달빛을 받으면 카드의 모서리가 날개로 접힌다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#151331',night='#252759',blue='#2244ac',sky='#458fff',ice='#7aeeff',shade='#a0bcf9';
var paper='#f4f7ff',white='#fffef1',milk='#fff6c9',plum='#971747',red='#fc3056',rose='#ff93ad';
var brass='#b76128',gold='#ffb538',sun='#ffef87';
function read(c,ev,i){
  var v=c.V,a=c.papercut,e=ev[i],b={at:v.gclk,ids:e.ids||[],hits:[],blocks:[]};
  a.beats.push(b);if(e.last)a.end=b;
  var seen=Object.create(null);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    // 이동할 곳을 찾지 못하면 다른 칸에 연기를 만들지 않는다.
    if(e.last&&h.t==='blink'&&!h.burrow&&h.id===a.id)
      a.blink={x:h.x*16+8,y:h.y*16+8,ox:e.from[0]*16+8,oy:e.from[1]*16+8};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||b.ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='atk'&&!seen[h.id]&&!w.u.dead){
      seen[h.id]=true;
      M.claspLoss(c,w,ev,i,cuff);
      if(w.smudge&&w.smudge.a===a)a.caught.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain.push({id:h.id,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.blink)c.sfx('wind');
  if(!b.hits.length){if(b.blocks.length&&e.t==='beat')c.sfx('guard');return;}
  if(!e.last){
    if(e.t==='beat')c.sfx('arrow').shake(a.big?.14:.09);
    else if(a.big)c.sfx('flip');
    return;
  }
  c.boom('slash').stop(a.big?.08:.06).shake(a.big?.4:.26);
  if(v.calmN)return;
  var target=v.vu[b.hits[0]];
  c.light(target.x,target.y,a.big?46:35,milk,.7,.4).flash(white,a.big?.09:.06);
  if(a.big)c.wash(blue,.1,.71);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kaitokid',big),{guest:'kaitokid',tier:big?5:4,own:1,
    motion:big?'달빛 아래 카드를 종이비둘기로 접기':'카드를 연달아 쏘고 연기 속으로 사라지기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(ice).sfx(big?'wind':'swoosh');
      M.windup(c,big?'rise':'back',big?.38:.19,4);
      var o=c.e.from||[c.ux,c.uy],s=c.cx===o[0]?(c.u.face<0?-1:1):c.cx<o[0]?-1:1;
      var a=M.bindCast(c,'papercut',read,{big:big,s:s,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,
        cx:c.cx*16+8,cy:c.cy*16+8,span:c.e.dur,times:M.beatTimes(c.S),beats:[],caught:[],drain:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('paperSky',{a:a,dur:a.span+1.31});
        c.fx('paperFlight',{a:a,dur:a.span+1.46});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[0,-10,1.9,-2,8,0,1.9,2,0,10,-1.9,2,-8,0,-1.9,-2]);
  poly(g,white,[0,-6,1,-1,5,0,1,1,0,6,-1,1,-5,0,-1,-1]);g.restore();
}
function suit(g,i){
  if(i===0){
    poly(g,ink,[0,-7,5,-2,6,1,5,3,2,4,1,2,1,4,3,6,-3,6,-1,4,-1,2,-2,4,-5,3,-6,1,-5,-2]);
    poly(g,blue,[0,-6,-1,-2,-5,1,-4,-2]);
  }else if(i===1){
    poly(g,red,[0,-8,6,0,0,8,-6,0]);poly(g,plum,[0,8,0,1,6,0]);
    poly(g,rose,[0,-6,0,-1,-4,0]);
  }else if(i===2){
    oval(g,0,-3,3.6,3.6,ink);oval(g,-3.7,1,3.1,3.1,ink);oval(g,3.7,1,3.1,3.1,ink);
    poly(g,ink,[-2,0,2,0,1,4,3,6,-3,6,-1,4]);
    oval(g,-1,-4,1.3,1.4,blue);
  }else{
    poly(g,red,[0,-3,2,-6,5,-6,7,-3,6,1,0,7,-6,1,-7,-3,-5,-6,-2,-6]);
    poly(g,plum,[0,7,4,0,7,-3,6,1]);oval(g,-4,-3,1.4,1.1,rose);
  }
}
// 원근에 따라 폭만 달라지는 카드의 앞면 넷과 뒷면 하나를 한 번씩 그려 둔다.
var prints=[];
function face(g,i){
  var c=i%2?red:ink;
  poly(g,ink,[-8,-15,8,-15,11,-12,11,12,8,15,-8,15,-11,12,-11,-12]);
  poly(g,i===4?gold:shade,[-8,-13,8,-13,9,-12,9,12,8,13,-8,13,-9,12,-9,-12]);
  box(g,i===4?night:white,-8,-12,16,23);
  if(i===4){
    poly(g,blue,[0,-11,8,0,0,11,-8,0]);
    poly(g,ice,[0,-9,6,0,0,9,-6,0]);
    poly(g,blue,[0,-6,4,0,0,6,-4,0]);
    star(g,0,0,.51,sun);
    for(var j=-1;j<=1;j+=2){
      box(g,gold,-7,j*9-1,2,2);box(g,gold,5,j*9-1,2,2);
    }
  }else{
    box(g,c,-7,-11,3,3);box(g,c,4,7,3,3);
    box(g,gold,-2,-10,8,1);box(g,gold,-6,8,8,1);
    suit(g,i);
  }
}
function card(g,x,y,angle,z,i,flip){
  var id=flip<0?4:i%4;
  place(g,x,y,angle,z);g.scale(Math.max(.08,Math.abs(flip)),1);
  if(g.drawImage&&typeof document!=='undefined'){
    var tile=prints[id];
    if(!tile){
      tile=prints[id]=document.createElement('canvas');tile.width=66;tile.height=90;
      var ctx=tile.getContext('2d');ctx.translate(33,45);ctx.scale(3,3);face(ctx,id);
    }
    g.imageSmoothingEnabled=true;g.drawImage(tile,-11,-15,22,30);
  }else face(g,id);
  g.restore();
}
// 접힌 한 모서리가 손목을 물고, 남은 종이는 무기를 뻗을 때 뒤쪽으로 눕는다.
function cuff(g,a,w,v,front,name,pose,step){
  var h=M.wrist(w.smudge,name,v.calmN?'':pose),l=!v.calmN&&w.lunge;
  var k=l?sin(pi*sat(l.t)):0,walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,q=h.angle+.29*walk-.53*hit-.22;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-q;
    q+=k*Math.atan2(sin(turn),cos(turn));
  }
  place(g,h.x+1.3*k,h.y+.68*walk,q,h.z*(a.big?.41:.36));
  var pull=9*k;
  poly(g,ink,[-6,4,-11-pull,-2,-10-pull,-12,3,-10,10,3,7,8]);
  poly(g,shade,[-4,3,-9-pull,-3,-8-pull,-10,2,-8,7,3]);
  poly(g,blue,[-5,1,-8-pull,-8,3,-7,4,0]);
  poly(g,ink,[-7,3,1,-12,15,-8,9,11,-6,7]);
  poly(g,white,[-5,3,2,-10,13,-7,8,9,-5,6]);
  poly(g,shade,[-5,3,2,-10,1,2]);
  poly(g,a.big?red:blue,[3,-1,7,-6,10,0,6,6]);
  poly(g,ink,[-6,2,1,2,7,11,-10,7]);
  poly(g,a.big?gold:ice,[-6,3,0,3,4,9,-8,6]);
  if(k>.1)star(g,11,-6,k,a.big?sun:ice);
  g.restore();
}
// 날개 뿌리를 축으로 종이를 접는다. 앞쪽과 먼 쪽의 접힌 면이 번갈아 빛을 받는다.
function wing(g,beat,far,small){
  g.save();g.scale(far?.81:1,1);
  var y=-5-beat*18,x=-4+beat*4;
  poly(g,ink,[6,1,-5,5,-17+x,y*.59,-23+x,y+2,-10+x,y+2,-4+x,y-2,2+x,y+4]);
  poly(g,far?shade:paper,[4,1,-5,3,-15+x,y*.56,-21+x,y+3,-10+x,y+3,-4+x,y,1+x,y+4]);
  poly(g,far?sky:shade,[3,1,-6,2,-17+x,y+5,-9+x,y+4]);
  poly(g,white,[3,1,-4+x,y,-8+x,y+3]);
  if(!small)poly(g,blue,[-6,2,-16+x,y*.61,-11+x,y*.62]);
  g.restore();
}
function bird(g,beat,small){
  g.save();g.translate(-1,-4);wing(g,.66*beat+.36,true,small);g.restore();
  poly(g,ink,[-26,-2,-18,-3,-10,-1,1,-4,8,-10,15,-9,17,-5,22,-3,14,-1,10,3,4,7,-5,6,-12,4,-26,9,-21,3]);
  poly(g,paper,[-23,-1,-17,-2,-7,1,1,-2,9,-8,14,-8,15,-3,9,2,4,5,-8,3,-21,7,-18,3]);
  poly(g,shade,[-23,-1,-16,-1,-7,1,11,-2,5,4,-12,3,-21,7,-16,2]);
  poly(g,white,[-15,2,11,-2,8,1,-8,3]);
  poly(g,blue,[-11,2,1,2,7,4,4,6,-4,5]);
  poly(g,red,[1,-2,7,-7,5,0]);
  poly(g,gold,[15,-5,21,-3,15,-2]);box(g,ink,11,-7,2.5,2.5);
  wing(g,beat,false,small);
}
// 방아쇠를 당길 때마다 금빛 톱니가 한 칸 돌아가며 다음 카드를 밀어 넣는다.
function shooter(g,n,k,small){
  poly(g,ink,[-31,-14,-20,-9,-6,-10,2,-9,5,-12,29,-12,35,-9,35,6,26,10,10,9,5,15,-5,16,-11,26,-25,24,-19,6,-28,2]);
  poly(g,blue,[-24,-5,-12,-6,-4,3,-12,24,-22,22,-16,3]);
  poly(g,shade,[-21,21,-16,4,-7,4,-13,9,-16,21]);
  poly(g,brass,[-31,-14,-16,-8,2,-6,4,0,-10,6,-26,1]);
  poly(g,gold,[-29,-11,-16,-6,-7,-5,-8,3,-25,-1]);
  poly(g,sun,[-24,-6,-12,-3,-18,-1]);
  poly(g,paper,[-13,-7,5,-8,6,-10,28,-10,33,-8,33,5,23,8,0,6]);
  poly(g,shade,[-3,-1,32,-7,32,4,25,7,0,6]);
  poly(g,blue,[-4,4,17,2,25,-5,32,-4,32,5,22,5]);
  box(g,ink,26,-11,5,18);box(g,gold,27,-10,3,15);box(g,sun,27,-9,3,5);
  poly(g,ink,[0,-3,7,-7,23,-7,21,-2,14,2,0,2]);
  poly(g,ice,[4,-3,9,-5,20,-5,18,-3,12,0,4,0]);
  box(g,ink,32,-6,4,10);box(g,ice,33,-4,2,6);
  oval(g,-6,1,13,13,ink);oval(g,-6,1,11,11,brass);oval(g,-6,0,10,10,gold);
  place(g,-6,0,(n-k)*pi/4,1);
  if(!small)for(var i=0;i<8;i++){box(g,sun,-2,-11,4,5);g.rotate(pi/4);}
  oval(g,0,0,8,8,night);poly(g,red,[0,-7,6,0,0,7,-6,0]);
  poly(g,rose,[0,-6,0,0,-5,0]);poly(g,white,[0,-6,-2,-1,-4,0]);g.restore();
  if(k>.04)star(g,37,-1,1.18*k,sun);
}
function cloud(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,blue,[-28,3,-10,-2,-7,-5,-3,-5,0,-9,8,-8,11,-4,15,-3,19,0,33,1,12,5,-16,5]);
  poly(g,sky,[-23,3,-10,-1,-6,-4,-1,-4,1,-8,7,-7,11,-2,16,-1,19,1,29,1,12,3]);
  poly(g,ice,[-13,1,-5,-3,-2,-2,1,-7,7,-7,12,-1,5,-4,1,-4,1,0,-5,-1]);
  box(g,shade,-17,5,20,1);box(g,white,6,3,12,1);g.restore();
}
function moon(g,t,k,small,still){
  var rise=still?1:out((t+.08)/.55),phase=still?0:sin(3*t);
  place(g,0,8-12*rise,0,.64+.36*rise);
  g.save();g.globalAlpha*=.72;
  oval(g,0,0,58,58,night);oval(g,0,0,52,52,blue);
  if(!small){
    for(var i=0;i<17;i++){
      var theta=i*2.399+t*.14,dist=44+i%6*2;
      star(g,cos(theta)*dist,sin(theta)*dist,.27+.16*cos(i*4+t*7),i%3?ice:sun);
    }
  }
  g.restore();
  oval(g,0,0,42+k,42+k,ice);oval(g,0,0,40,40,blue);
  oval(g,0,0,38,38,gold);oval(g,0,-2,37,36,milk);oval(g,-4,-4,33,32,white);
  if(!small){
    oval(g,-21,3,9,7,milk);oval(g,-10,9,3,3,milk);
    oval(g,12,-22,6,6,milk);oval(g,22,-14,3,3,milk);oval(g,9,23,10,5,milk);
    cloud(g,-41+phase*5,-14,.87);cloud(g,47-phase*7,10,1.17);
  }
  cloud(g,-30+phase*10,22,1.16);
  g.restore();
}
// 연기가 퍼져도 가운데는 비워 둬서 떠난 자리와 새로 선 자리를 모두 볼 수 있다.
function smoke(g,x,y,t,k,small){
  if(t<0||t>=.78)return;
  var p=out((t+.014)/.49),n=small?6:10;
  place(g,x,y,0,k);g.globalAlpha*=.9*(1-ramp((t-.1)/.68));
  for(var i=0;i<n;i++){
    var angle=2*pi*i/n+t*.7,r=(9+3*cos(i*2.9))*(1-.56*t);
    var xx=cos(angle)*(9+18*p),yy=sin(angle)*(5+12*p)-15*t;
    oval(g,xx,yy,r+2,r*.88+1.6,i%2?rose:shade);
    oval(g,xx+.4,yy-1,r,r*.88,paper);
    oval(g,xx-2,yy-4,r*.65,r*.48,white);
  }
  g.restore();
}
X.kind('paperSky',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  var last=a.beats[a.beats.length-1],k=still||!last?0:1-sat((v.gclk-last.at)/.19);
  if(d>=1.24)return;
  if(a.big){
    place(g,a.x+13*a.s,a.y-11,0,1);g.globalAlpha*=1-ramp((d-.17)/1.02);
    moon(g,still?0:t,k,small,still);g.restore();
  }else if(!a.end){
    place(g,a.x,a.y+6,0,1);
    for(var j=-1;j<=1;j+=2)stroke(g,-26,0,26,0,j*(15+4*k),4,blue,ice);
    g.restore();
  }
  if(still||!a.blink||d<0)return;
  var b=a.blink;
  smoke(g,b.ox,b.oy,d,a.big?1.35:1.08,small);
  smoke(g,b.x,b.y,d-.04,.64,small);
  if(d<.53){
    var u=out(d/.4),h=sin(pi*u),x=b.ox+(b.x-b.ox)*u,y=b.oy+(b.y-b.oy)*u;
    stroke(g,b.ox,b.oy,x,y,-20*h,5*(1-ramp(d/.53)),blue,ice);
    star(g,x,y,1.38*(1-ramp(d/.53)),sun);
  }
}});
// 카드를 한 타에 한 장씩 양끝부터 꺼낸다. 남은 장수로 몇 번 더 쏘는지 알 수 있다.
function fan(g,a,t,still){
  var b=a.big,n=a.times.length,u=still?1:out((t+.025)/(b?.47:.16));
  var flip=still?0:ramp((t-.08)/.35);
  var roll=still?0:(b?.18:.28)*sin(t*(b?6:11));
  for(var i=0;i<n;i++){
    var j=i-(n-1)/2,beat=a.beats[2*Math.min(i,n-i-1)+(j*a.s>0?0:1)];
    var peel=still||!beat?0:ramp((t+a.at-beat.at)/(b?.21:.15));
    if(peel>=1)continue;
    var q=j*(b?.26:.28)*u+roll,radius=(b?52:40)*(1-peel);
    var x=sin(q)*radius+a.s*17*peel,y=-cos(q)*radius*.56;
    var angle=q+a.s*peel*(i%2?1.3:-1.3);
    var tilt=b?cos(pi*(1-flip)+.53*sin(4*t+i*.6)):1;
    var z=(b?.86:.78)*(.63+.37*u)*(1-.69*peel);
    card(g,x,y,angle,z,i,still?1:tilt);
  }
}
// 다음 공격 사이에만 카드를 날린다. 맞은 순간은 시간 추정 대신 전투에서 받은 사건을 따른다.
function volley(g,a,v,x,y,small){
  var n=a.beats.length,b=a.beats[n-1];if(!b)return;
  var dt=v.gclk-b.at,f=a.end?1:sat(dt/(a.times[n]-a.times[n-1]));
  var drive=a.end?1:ramp(f),hit=1-ramp(dt/(a.end?.29:a.big?.16:.089));
  var z=a.big?.6:.53;
  for(var i=0;i<b.ids.length;i++){
    var id=b.ids[i],w=v.vu[id];if(!w||w.gone||w.u.veil)continue;
    var tx=w.x*16+8,ty=w.y*16+6,j=i%2?1:-1,aim=Math.atan2(ty-y,tx-x);
    if(!a.end&&!w.u.dead){
      var arc=j*(12+6*(i%3)),s=sin(pi*drive);
      var xx=x+(tx-x)*drive-s*arc*sin(aim),yy=y+(ty-y)*drive+s*arc*cos(aim);
      if(!a.big||f>.02){
        g.save();g.globalAlpha*=a.big?.85:.65;
        stroke(g,x,y,a.big?xx:tx,a.big?yy:ty,a.big?arc*s:arc,small?2.3:3.8,i%2?red:sky,white);g.restore();
      }
      if(a.big&&drive>.01)card(g,xx,yy,aim+f*4.9,z*(1+.43*s),n+i,cos(f*pi*2));
      else if(!a.big&&i===n%b.ids.length){
        var u=.32+.54*f;
        card(g,x+(tx-x)*u,y+(ty-y)*u-arc*.42,aim+.45+2*f,.54,n+i,cos(pi*f));
      }
    }
    if(hit>.01&&b.hits.indexOf(id)>=0){
      var dx=(1-hit)*9;
      card(g,tx+j*dx,ty-5*hit,aim+j*.47+.45*hit,z*(.65+.55*hit),n+i-1,hit);
      if(!small)star(g,tx+5*j,ty+3,.77*hit,sun);
    }else if(hit>.01&&b.blocks.indexOf(id)>=0)
      stroke(g,tx-9,ty,tx+9,ty,-15,3*hit,blue,ice);
  }
}
// 한 장은 떨어지며 접히고 다음 한 장은 솟으며 접힌다. 멀어질수록 얇고 작게 보인다.
function flock(g,a,d,small){
  var n=small?5:11;
  for(var i=0;i<n;i++){
    var k=sat((d-.036*(i%4))/(.94+.09*(i%3)));if(!k||k===1)continue;
    var side=i%2?-1:1,r=out(k),fold=ramp((k-.02)/.23);
    var x=a.cx+side*(20+(i%6)*16)*r,y=a.cy-(19+(i*23%56))*r-19*k+sin(6*k+i)*8;
    var z=(.57+.085*(i%4))*(1-k*k);
    place(g,x,y,side*(.26*sin(k*7+i)-.26),z);g.scale(side,1);
    if(fold<1)card(g,0,0,k*4,.84,i,1-fold);
    if(fold>.04){
      g.scale(fold,fold);
      bird(g,sin(k*17+i*2.71),true);
    }
    g.restore();
  }
}
function confetti(g,a,d,small){
  for(var i=0;i<(small?5:12);i++){
    var k=sat(d/(.46+.13*(i%4))),r=out(k);
    if(!k||k===1)continue;
    var x=a.cx+cos(2.4*i)*46*r,y=a.cy+sin(2.4*i)*29*r+18*k*k;
    card(g,x,y,6*k+i,.52*(1-k*k),i,cos(i+9*k));
  }
}
X.kind('paperFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,still=v.calmN,small=M.compactCast(v);
  if(d>=1.35)return;
  var b=a.big,n=a.beats.length,last=a.beats[n-1],k=!last||still?0:1-sat((v.gclk-last.at)/.1);
  var slide=still?0:ramp(t/a.span),s=a.s;
  var x=b?a.x-s*30+(a.cx-a.x)*.47*slide:a.x-s*(26+5*k),y=a.y-(b?22:29);
  if(b&&!still)y-=3*sin(3*t);
  if(still||d<.38){
    place(g,x,y,0,1);g.globalAlpha*=1-ramp((d-.13)/.26);
    fan(g,a,t,still);
    g.scale(s,1);
    if(b){
      g.rotate(still?0:.14*sin(6*t)-.18*k);
      g.scale(1.31,1.31);bird(g,still?.66:sin(10*t),small);
    }else{
      g.rotate(.37-.21*k);g.scale(.87,.87);shooter(g,still?0:n,k,small);
    }
    g.restore();
  }
  if(still)return;
  volley(g,a,v,x+s*(b?26:30),y+(b?-3:10-6*k),small);
  if(d<0)return;
  if(b)flock(g,a,d,small);else confetti(g,a,d,small);
}});
M.solo.kaitokid={floor:0,delay:.14,span:1.04,
  scene:function(g,p){
    var a=p.papercut;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var z=(a.big?46:30)+4*p.pulse;
    for(var j=-1;j<=1;j+=2)
      stroke(g,a.x-22,p.y+4,a.x+22,p.y+4,j*z,3,blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.papercut;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    // 게이지를 실제로 잃은 적만 손에서 금박을 떨어뜨린다. 깎인 양이 적으면 조각 수도 적다.
    for(var i=0;i<a.drain.length;i++){
      var h=a.drain[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      for(var j=0;j<Math.ceil(h.n/10);j++){
        var k=sat((t-j*.094)*1.25);if(!k||k===1)continue;
        var dx=sin(4*i+5*j)*22,dy=-18-13*j;
        var x=w.x*16+8+dx*out(k),y=w.y*16+6+k*(dy+15*k);
        place(g,x,y,5*k+i+j,.72*sin(pi*k));
        poly(g,brass,[-6,0,0,-9,6,0,0,9]);poly(g,sun,[-5,0,0,-8,5,0,0,7]);
        poly(g,gold,[0,-7,4,0,0,6]);g.restore();
      }
    }
  }
};
})(DS);
