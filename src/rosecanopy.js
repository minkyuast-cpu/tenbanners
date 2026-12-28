// 바퀴살과 우산살. 피해가 난 곳, 밀려간 길, 힘을 받은 손은 서로 다를 수 있어 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1d142f',metal='#43547c',chrome='#b6daff',sea='#025272',blue='#009ab5',mint='#5ffff1',
    wine='#75153e',berry='#cf155b',pink='#fa3984',rose='#ff81ae',pearl='#ffcfde',
    bronze='#a9491c',gold='#ffb323',sun='#ffe978',white='#fffee8';
function read(c,ev,i){
  var a=c.canopy,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  for(i++;i<ev.length;i++){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(e.last&&h.t==='wiGold'&&h.id===a.id&&h.v>0)a.coins=h.n;
    if(e.last&&h.t==='buff'&&h.s==='atk'&&M.bestow(c,ev,i,'atk',carry))a.gifts.push(h.id);
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(!M.visibleCaster(v,a))return;
  if(!e.last){c.sfx('swoosh').shake(.13);return;}
  c.boom('quakeHit').shake(a.big?.4:.29);
  if(b.hits.length)c.stop(a.big?.075:.055);
  if(a.coins)c.sfx('coinTick');
  if(!v.calmN)c.light((a.x+.5*a.dx)/16-.5,(a.y+.5*a.dy)/16-.5,46,a.big?rose:mint,.69,.38);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hagrid',big),{guest:'hagrid',own:1,tier:big?5:4,
    motion:big?'분홍 우산을 세 번 휘둘러 활짝 펴기':'날개 달린 오토바이로 길을 뚫기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(big?rose:mint).sfx('charge');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var a=M.bindCast(c,'canopy',read,{source:c.v,big:big,s:to[0]===f[0]?(c.u.face<0?-1:1):to[0]<f[0]?-1:1,
        x:f[0]*16+8,y:f[1]*16+8,dx:(to[0]-f[0])*16,dy:(to[1]-f[1])*16,
        plan:M.beatTimes(c.S),coins:0,gifts:[],taps:[],push:[]});
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.fx('canopyFlight',{a:a,dur:c.e.dur+1.36});
      c.fx('canopyStrike',{a:a,dur:c.e.dur+.95});
    },cancel:M.cancelCast
  });
});
function rod(g,x,y,u,v,w,col){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=col;g.stroke();
}
function shine(g,x,y,k,col){
  place(g,x,y,.22,k);
  poly(g,col,[-10,0,-2,-2,0,-14,2,-2,10,0,2,2,0,14,-2,2]);
  poly(g,white,[-7,0,-1,-1,0,-10,1,-1,7,0,1,1,0,10,-1,1]);g.restore();
}
// 바퀴는 차체와 따로 돈다. 뒷바퀴에서 뻗은 날개를 작게 접으면 손의 날이 된다.
function wheel(g,x,y,r,t,small){
  place(g,x,y,t,r/10);
  oval(g,0,0,10,10,ink);oval(g,0,0,8,8,chrome);oval(g,0,0,7,7,sea);
  if(!small)for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,gold,[-1,0,2,-7,3,-6,1,0]);
    poly(g,metal,[-1,-9,4,-9,4,-8.5,-1,-8.4]);
  }
  oval(g,0,0,3.8,3.8,ink);oval(g,0,0,2.6,2.6,gold);oval(g,0,0,1.5,1.5,white);g.restore();
}
function wing(g){
  poly(g,ink,[0,0,-6,-12,-29,-16,-21,-8,-25,-8,-15,0,-18,1,-6,4]);
  poly(g,sea,[-2,0,-7,-11,-26,-14,-17,-7,-22,-7,-11,0,-14,1,-6,2]);
  poly(g,mint,[-3,-1,-8,-10,-26,-14,-19,-9,-11,-7,-18,-7,-13,-3]);
  poly(g,white,[-6,-6,-9,-10,-25,-14,-18,-11]);
  poly(g,gold,[-3,0,-12,-6,-18,-5,-9,0]);
}
function bike(g,t,k,small){
  var fork=3*k;
  if(!small){
    for(var j=-1;j<=1;j++)stroke(g,-22,-1+j*3,-52-9*sin(t*19+j),-2+j*6,-j*5,6-j,blue,white);
  }
  wheel(g,-16,6,10,11*t,small);wheel(g,17+fork,6,9.5,t*12,small);
  poly(g,ink,[-27,1,-23,-7,-11,-7,-8,-3,5,-8,13,-8,11,4,5,11,-9,11,-12,2,-17,-3]);
  poly(g,blue,[-26,0,-22,-6,-12,-6,-8,-2,-10,3,-16,-4]);
  poly(g,mint,[-25,-2,-22,-6,-13,-6,-10,-3,-20,-4]);
  rod(g,17+fork,6,8,-15,4,ink);rod(g,17+fork,6,8,-15,2,chrome);
  rod(g,7,-15,2,-15,3,ink);rod(g,7,-15,2,-15,1,gold);
  poly(g,ink,[-18,-10,-10,-8,-4,-8,0,-12,9,-12,12,-6,6,-2,-11,-2,-17,-5]);
  poly(g,bronze,[-16,-8,-10,-7,-3,-7,-4,-5,-12,-5]);
  poly(g,blue,[-6,-4,1,-11,8,-11,10,-7,5,-3]);
  poly(g,mint,[-3,-7,1,-11,8,-11,6,-9]);
  poly(g,gold,[-2,-6,7,-8,3,-5]);
  oval(g,14,-9,5.1,5.4,ink);oval(g,14,-9,4,4.3,gold);oval(g,15,-9,3.1,3.7,white);
  rod(g,-19,4,1,7,5,ink);rod(g,-19,4,1,7,3,chrome);rod(g,-18,4,0,6.7,1,white);
  place(g,-3,2,.22-.38*k,.88);wing(g);g.restore();
  oval(g,0,3,6,6,ink);oval(g,0,3,4.6,4.6,gold);oval(g,0,3,3.1,3.1,sea);
  if(!small)shine(g,0,3,.41,mint);
}
// 우산대가 펴지면 중심의 고리가 올라간다. 접힐 때도 천의 여섯 쪽과 술은 각 살의 끝을 따라간다.
function umbrella(g,k,t,small){
  var r=6+35*k,h=37-17*k,ring=31-15*k;
  g.lineCap='round';
  rod(g,0,-6,0,46,4.8,ink);rod(g,0,-6,0,46,2.7,gold);rod(g,-.6,0,-.6,44,.9,white);
  for(var j=0;j<2;j++){
    g.beginPath();g.moveTo(0,44);g.bezierCurveTo(0,54,-11,54,-10,45);
    g.strokeStyle=j?gold:ink;g.lineWidth=j?3:5.7;g.stroke();
  }
  oval(g,0,ring+9,3.2,2.5,ink);oval(g,0,ring+9,2.1,1.6,gold);
  for(var s=-1;s<=1;s+=2){
    rod(g,0,ring+9,s*.72*r,h-4,2.7,ink);rod(g,0,ring+9,s*.72*r,h-4,1.3,gold);
  }
  var col=[berry,pink,rose,pink,berry,wine];
  function rib(x,y,rev){
    if(rev)g.quadraticCurveTo(1.03*x,1.5,0,0);
    else g.quadraticCurveTo(1.03*x,1.5,x,y);
  }
  function edge(x,y,u,v){
    g.quadraticCurveTo((u+x)*.5,(y+v)*.5-7*k,u,v);
  }
  for(var i=0;i<6;i++){
    var x=r*(i-3)/3,u=r*(i-2)/3,y=h+(3-Math.abs(i-3))*1.2*k,v=h+(3-Math.abs(i-2))*1.2*k;
    g.beginPath();g.moveTo(0,0);rib(x,y,false);edge(x,y,u,v);rib(u,v,true);
    g.lineWidth=2.4;g.strokeStyle=ink;g.stroke();g.fillStyle=col[i];g.fill();
    g.beginPath();g.moveTo(x,y);edge(x,y,u,v);g.strokeStyle=gold;g.lineWidth=1.55;g.stroke();
    if(!small){
      g.beginPath();g.moveTo(0,0);rib(x,y,false);g.lineWidth=.73;g.strokeStyle=pearl;g.stroke();
      if(k>.26){
        var m=(x+u)*.42,n=h*.55;
        poly(g,i<4?pearl:rose,[m-1.8*k,n,m*.81,n-4,m+1.8*k,n,m*1.08,n+3]);
      }
    }
  }
  if(!small)for(i=-3;i<=3;i++){
    x=r*i/3;y=h+(3-Math.abs(i))*1.2*k;
    var dx=1.7*sin(t*9+i*.47);
    rod(g,x,y,x+dx,y+4,1,bronze);
    poly(g,gold,[x+dx-1.6,y+4,x+dx,y+2,x+dx+1.6,y+4,x+dx,y+8]);
  }
  oval(g,0,0,4,2.5,ink);oval(g,0,-1,3,2,gold);
  poly(g,gold,[-1.8,-2,0,-9,1.8,-2]);
  if(!small)shine(g,-8*k,5,.62+.19*sin(9*t),pearl);
}
// 머리 위가 좁아도 우산 꼭지나 바퀴가 화면 밖에서만 돌지 않게 한다.
function seat(v,a,f,height,width){
  var z=Math.min(1,v.W/v.k/(2*width+4)),r=z*width,rail=a.y+a.dy*f;
  return {k:z,x:Math.max(v.cam.x+r,Math.min(v.cam.x+v.W/v.k-r,a.x+a.dx*f)),
    y:Math.max(v.cam.y+13,Math.min(v.cam.y+v.H/v.k-22,rail-height*z))};
}
function hinge(a,v){
  var t=v.gclk-a.at,n=a.taps.length,last=a.taps[n-1],age=last?v.gclk-last.at:0;
  var q=n<3?ramp((last?age:t)/(a.plan[n]-(a.plan[n-1]||0))):0;
  var d=!v.calmN&&a.end?age:0,fold=ramp((d-.44)/.39),hit=!v.calmN&&last?1-ramp(age/.19):0;
  var f=v.calmN?3:n+q,angle=v.calmN?0:(-.52*cos(pi*f)+.11*ramp(f-2)-.77*out(d/.32)+.18*fold);
  var r=seat(v,a,.09+.13*f,48+7*sin(pi*f)-3*hit-15*fold,42);
  r.angle=angle*a.s;
  r.open=v.calmN?1:(.12+.24*f+.16*hit+.16*ramp(d/.21))*(1-.93*fold);
  r.fade=v.calmN?1:1-ramp((d-.61)/.32);
  return r;
}
function drive(g,a,v,t,d,small){
  var f=v.calmN?.55:d<0?0:.77*out(d/.82)+.13*ramp((d-.55)/.67);
  var jump=v.calmN?.5:sin(pi*sat((d+.05)/1.34));
  var r=seat(v,a,f,22+18*jump,32),drop=v.calmN?0:ramp((d-.91)/.41);
  var dive=v.calmN?0:.19*sin((d-.4)*6)-.22*drop;
  g.save();g.globalAlpha*=1-drop;
  if(!small){
    g.save();g.globalAlpha*=.29;
    oval(g,r.x,a.y+a.dy*f+5,19-6*jump,3,ink);g.restore();
    if(d<.4){
      g.save();g.globalAlpha*=.6*(1-ramp(d/.4));
      var x=r.x+14*a.s,y=r.y-8,tx=a.x+a.dx,ty=a.y+a.dy;
      var k=Math.atan2(ty-y,tx-x),lx=13*sin(k),ly=13*cos(k);
      poly(g,sun,[x,y,tx+lx,ty-ly,tx-lx,ty+ly]);g.restore();
    }
  }
  place(g,r.x,r.y,dive*a.s,r.k*(1.13+.17*jump));g.scale(a.s,1);
  bike(g,t,jump,small);
  if(!small)shine(g,15,-9,.65+.45*cos(t*11),gold);
  g.restore();g.restore();
}
// 스친 길과 실제로 밀린 자리를 갈라 그린다. 막힌 칸 뒤로 발자국을 더 긋지 않는다.
function track(g,a,d){
  var h=1-ramp((d-.26)/.63),k=out((d+.015)/.16);
  place(g,a.x,a.y+4,Math.atan2(a.dy,a.dx),1);g.globalAlpha*=h;
  var x=k*Math.sqrt(a.dx*a.dx+a.dy*a.dy);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,a.big?wine:sea,[0,2,15,1,x,1,x,6,x*.8,5,8,5]);
    stroke(g,0,3,x,4,3,5,a.big?pink:blue,a.big?pearl:mint);
    for(var j=0;j<3;j++){
      var p=x*(.2+.23*j+.18*sat(d/.68));
      poly(g,sun,[p,1,p+6,1,p,7,p-3,7]);
    }
    g.restore();
  }
  g.restore();
  for(var i=0;i<a.push.length;i++){
    var z=a.push[i];
    stroke(g,z.x,z.y,z.x+k*z.dx,z.y+k*z.dy,2,6*h,ink,gold);
  }
}
X.kind('canopyFlight',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),t=v.calmN?.32:v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  if(a.end&&d<.89&&!v.calmN)track(g,a,d);
  if(!a.big){drive(g,a,v,t,d,small);return;}
  var r=hinge(a,v);if(!r.fade)return;
  place(g,r.x,r.y,r.angle,r.k);g.globalAlpha*=r.fade;
  umbrella(g,r.open,t,small);g.restore();
}});
// 금화는 실제로 길에 선 동료가 있을 때만 떨어진다.
function coins(g,a,d){
  for(var i=0;i<a.coins;i++){
    var t=sat((d-i*.07)/.72),h=sin(pi*t),k=(1+i)/(1+a.coins);
    if(!h)continue;
    place(g,a.x+a.dx*k,a.y+a.dy*k-h*(22+i*5),.22*sin(7*t),1-ramp((t-.8)/.2));
    g.scale(.23+.77*Math.abs(cos(10*t)),1);
    oval(g,0,0,5,6,ink);oval(g,0,0,4,5,gold);oval(g,0,0,2.6,3.8,bronze);
    poly(g,sun,[0,-3,-2,0,0,3,2,0]);shine(g,-2,-3,.37,white);g.restore();
  }
}
function petal(g,x,y,angle,h){
  place(g,x,y,angle,h);
  poly(g,berry,[0,0,-4,-5,-3,-9,0,-7,3,-9,4,-6]);
  poly(g,rose,[0,0,-3,-5,-3,-9,0,-7,3,-9,2,-6]);
  poly(g,pearl,[0,0,-3,-6,-2,-8]);g.restore();
}
X.kind('canopyStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];
  if(!b||!M.visibleCaster(v,a))return;
  var d=v.gclk-b.at,small=M.compact(v),still=v.calmN,big=a.big;
  if(a.coins&&a.end&&d<.9)coins(g,a,still?.29:d);
  if(still||d>(a.end?.63:.24))return;
  var u=sat(d/(a.end?.58:.23)),w=1-ramp((u-.12)/.71),j=out(u),s=a.taps.length%2?-1:1;
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],o=v.vu[z.id];
    if(!o||o.gone||o.u.veil||!v.onScreen(o.x,o.y))continue;
    place(g,z.x,z.y,Math.atan2(a.dy,a.dx),1);g.scale(1,s);
    if(w){
      stroke(g,-13,-7,10,4,4,7*w,big?berry:blue,big?pearl:mint);
      shine(g,6*j,3,w*(a.end?.9:.67),big?rose:sun);
    }
    if(!small){
      for(var m=-1;m<=1;m+=2){
        var x=3+j*(10+8*cos(i*4+m)),y=m*j*(14+7*cos(i*2+m));
        if(big)petal(g,x,y,i+m*u*5,.85*sin(pi*u));
        else stroke(g,4*j,y*.38,x*1.5,y,3*m,3*(1-u),gold,white);
      }
    }
    g.restore();
  }
}});
// 평소에는 살을 모으고 공격할 때만 평타의 방향으로 편다. 피격 때는 손잡이를 뒤로 젖힌다.
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=M.wrist(w.rally,name,still?'':pose);
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0,k=l?sin(pi*sat(l.t)):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,angle=-.98+.48*h.angle+.19*walk-.57*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+k-hit,h.y+.65*walk,angle,h.z*(.38+.06*k-.04*hit));
  if(k&&!M.compact(v))stroke(g,4,-9*k,40,0,-4,9*k,a.big?pink:blue,white);
  rod(g,-6,0,28,0,5,ink);rod(g,-5,0,27,0,2.5,gold);
  var tip=25+4*k;
  for(var s=-1;s<=1;s+=2){
    place(g,tip,0,0,1);g.scale(1,s);g.rotate(-.16-.42*k+.13*hit);
    poly(g,ink,[-21,1,-20,5,-14,4,-9,6,0,1,2,-1]);
    poly(g,a.big?pink:blue,[-20,1,-19,3.5,-14,3,-9,4.5,0,0]);
    poly(g,a.big?pearl:mint,[-14,3,-9,4.5,0,0]);
    rod(g,-19,0,0,0,1.6,gold);
    if(!a.big)poly(g,mint,[-14,3,-19,9,-9,5]);
    g.restore();
  }
  if(!a.big)wheel(g,5,0,5,0,true);
  else{
    oval(g,5,0,4,4,ink);oval(g,5,0,2.6,2.6,gold);oval(g,5,0,1.7,1.7,pink);
  }
  poly(g,ink,[tip-2,0,tip,-3.4,tip+9,0,tip,3.4]);
  poly(g,sun,[tip-1,0,tip,-2,tip+7,0,tip,2]);g.restore();
}
M.solo.hagrid={floor:1,delay:.12,span:.94,
  scene:function(g,p){
    var a=p.canopy;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var t=sat(p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,a.x-6*a.s,a.y+3,a.x+a.dx*t,a.y+a.dy*t+s*7,s*8,4,a.big?pink:blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.canopy;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compact(v)&&!D.direction.finishPreview(v))return;
    var r=hinge(a,v);
    for(var i=0;i<a.gifts.length;i++){
      var w=v.vu[a.gifts[i]],item=w&&M.worn(v,w,'rally');
      if(!item||item.a!==a||!v.onScreen(w.x,w.y))continue;
      var u=sat(1.33*t-i*.04),q=ramp(u/.77),h=4*q*(1-q);
      var tx=w.x*16+8+(w.u.face<0?-8:8),ty=w.y*16+2;
      for(var s=-1;s<=1;s+=2){
        var rx=s*(6+32*r.open)*r.k,ry=(37-17*r.open)*r.k;
        var x=r.x+rx*cos(r.angle)-ry*sin(r.angle),y=r.y+rx*sin(r.angle)+ry*cos(r.angle);
        var px=x+(tx-x)*q+s*25*h,py=y+(ty-y)*q-21*h;
        if(q<1){
          stroke(g,x,y,px,py,-s*31,6*h,berry,pearl);
          place(g,px,py,s*3*q-.78,h);
          poly(g,gold,[-2,-13,2,-8,1,10,-2,10]);poly(g,white,[-2,-13,0,-8,0,6]);g.restore();
        }else if(s===1&&u<1)shine(g,tx,ty,sin(pi*(u-.77)/.23),rose);
      }
    }
  }
};
})(DS);
