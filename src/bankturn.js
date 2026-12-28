// 고갯길에서 미끄러지는 썰매. 전법으로 꺾은 길을 따라 홈을 내고, 둔화가 걸린 발에만 제동쇠를 채운다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#101932',steel='#304467',edge='#9abdd3',white='#f7ffff',sea='#0960a1',blue='#0bb9eb',
    foam='#88ffff',rust='#903221',hot='#ff601d',amber='#ffba25',ivory='#fff2ae';
// 실제 칸의 중심을 잇되 모퉁이에서만 앞뒤 반 칸을 둥글게 깎는다.
// 바깥쪽으로 먼저 쏠린 뒤 안쪽을 파고든다. 끝 칸과 도착한 칸이 다를 수 있다.
function track(a,tiles){
  var path=[[a.x,a.y]],i,u,h,k,b;
  for(i=0;i<tiles.length;i++){
    u=tiles[i];path.push([u[0]*16+8,u[1]*16+8]);
  }
  if(path.length===1)path.push(path[0]);
  var n=path.length-1,N=n*6,pts=[],sign=0;
  for(i=1;i<n;i++){
    var p=path[i-1],q=path[i],r=path[i+1];
    var cross=(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]);
    if(cross){sign=cross<0?-1:1;break;}
  }
  a.corner=sign;
  for(i=0;i<=N;i++){
    k=Math.round(i/6);u=path[k];p=path[Math.max(0,k-1)];r=path[Math.min(n,k+1)];
    h=i/6-k;
    var left=k?.5*(.5-h)*(.5-h):0,right=k<n?.5*(.5+h)*(.5+h):0;
    if(k===0)right=h;if(k===n)left=-h;
    pts.push({x:u[0]+left*(p[0]-u[0])+right*(r[0]-u[0]),
      y:u[1]+left*(p[1]-u[1])+right*(r[1]-u[1])});
  }
  for(i=0;i<=N;i++){
    p=pts[Math.max(0,i-1)];r=pts[Math.min(N,i+1)];
    pts[i].ang=Math.atan2(r.y-p.y,r.x-p.x);
  }
  for(i=0;i<=N;i++){
    b=pts[i];h=i/N;
    var s=sign||a.face,wave=a.big?-sin(pi*h)*4:sin(2*pi*h)*Math.min(13,2*n);
    b.x-=s*wave*sin(b.ang);b.y+=s*wave*cos(b.ang);
  }
  for(i=0;i<=N;i++){
    p=pts[Math.max(0,i-2)];r=pts[Math.min(N,i+2)];b=pts[i];
    b.ang=Math.atan2(r.y-p.y,r.x-p.x);b.nx=-sin(b.ang);b.ny=cos(b.ang);
  }
  return pts;
}
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.bank,b={at:v.gclk,hits:[],push:[]},ids=e.ids||[];
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id&&e.last){
      if(h.t==='leap'&&h.dash)a.land=[h.x,h.y];
      if(h.t==='ride'&&h.kind==='turn')a.turn=h.to;
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+8,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(e.last&&h.t==='status'&&h.s==='slow'&&!w.u.dead){
      var st=w.u.st.slow;
      if(st&&st.p===0&&st.t>0&&(!c.ally||st.by===a.id)){
        M.clasp(c,w,'st','slow',brake);a.brakes.push(h.id);
      }
    }
  }
  if(!b.hits.length)return;
  if(!e.last){if(a.taps.length%2)c.sfx('swoosh');return;}
  c.boom('cav_gallop').sfx(a.big?'water':'whirl').stop(a.big?.052:.033).shake(a.big?.27:.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('taku',big),{guest:'taku',tier:big?5:4,own:1,
    motion:big?'물길에 썰매 날을 걸고 네 번 치기':'썰매로 미끄러져 발목에 쇠 채우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.64).castPose(foam).sfx('charge');
      var o=c.e.from||[c.ux,c.uy];
      if(!c.calm)c.pose('back',c.e.dur,big?5:2);
      var a=M.bindCast(c,'bank',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,face:c.u.face<0?-1:1,
        taps:[],brakes:[],span:c.e.dur,pose:c.v&&c.v.skp});
      a.path=track(a,c.tiles);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('bankRut',{a:a,dur:a.span+1.33});
      c.fx('bankSled',{a:a,dur:a.span+1.01});
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.bank.pose)c.v.skp=null;
    }
  });
});
// 판정을 늦추지 않고 남은 관성만 길게 뺀다. 마지막 타를 받기 전에는 끝까지 닿지 않는다.
function travel(a,v){
  if(v.calmN)return .42;
  var at=a.big?.51:.14;
  if(!a.end)return at*sat((v.gclk-a.at)/a.span);
  var t=sat((v.gclk-a.end.at)/(a.big?.4:.52));
  return at+(1-at)*t*(1.48-.48*t);
}
function groove(g,path,n,s){
  g.beginPath();
  for(var j=0;j<=n;j++){
    var b=path[j],x=b.x+b.nx*s,y=b.y+5+b.ny*s;
    if(!j)g.moveTo(x,y);else g.lineTo(x,y);
  }
}
function trace(g,w,c){
  g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
X.kind('bankRut',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compact(v),fade=1-ramp((d-.59)/.63);
  if(!fade)return;
  var path=a.path,N=path.length-1,i,h,q=travel(a,v),n=Math.ceil(q*N);
  g.save();g.globalAlpha*=fade;g.lineJoin='round';
  if(a.big){
    // 안쪽 날이 닿는 홈은 돌로 받치고, 물은 날 바로 뒤에서 갈라진다.
    var side=a.corner||a.face,k=side*8;
    groove(g,path,n,k);trace(g,12,ink);trace(g,9,edge);trace(g,6,sea);trace(g,2,blue);
    if(!small)for(i=2;i<n;i+=4){
      h=path[i];place(g,h.x+h.nx*k,h.y+5+h.ny*k,h.ang,1);
      g.scale(1,side);
      poly(g,ink,[-2,3,2,3,2,8,-2,8]);
      poly(g,edge,[-1,3,1,3,1,7,-1,6]);
      poly(g,white,[-1,3,1,3,1,5,-1,5]);
      g.restore();
    }
  }
  for(var s=-1;s<=1;s+=2){
    groove(g,path,n,s*(a.big?8:5));
    if(!a.big||s!==side){trace(g,5,ink);trace(g,2.7,sea);}
    trace(g,1.3,foam);
    if(!small){
      // 마디마다 홈 한쪽에만 빛이 걸린다.
      for(i=2;i<n;i+=5){
        h=path[i];var rim=s*(a.big?9:6);
        place(g,h.x+h.nx*rim,h.y+5+h.ny*rim,h.ang,1);
        poly(g,white,[-3,0,3,-s,4,0,-2,s]);
        g.restore();
      }
    }
  }
  if(!small)for(i=0;i<n;i+=3){
    h=path[i];var t=(n-i)/N+d*.56;if(t>.72)continue;
    var jump=sin(t*pi/.72),dir=i%2?1:-1,offset=dir*((a.big?9:6)+t*15);
    place(g,h.x+h.nx*offset,h.y+h.ny*offset+5-jump*9,h.ang-t*dir,1-t);
    poly(g,a.big?foam:edge,[-6,0,0,-2,2,0,0,1]);g.restore();
  }
  if(a.end&&d<.38)for(i=0;i<a.end.push.length;i++){
    h=a.end.push[i];var k0=out(d/.17);
    stroke(g,h.x,h.y+6,h.x+h.dx*k0,h.y+6+h.dy*k0,-5,9*(1-d/.38),blue,white);
  }
  g.restore();
}});
// 강철 날을 붙잡은 노란 완충기와 흰색 앞코. 안쪽 날은 홈을 깊이 물고 바깥 날은 역으로 꺾인다.
function runner(g,big,small){
  poly(g,ink,[-23,-3,-17,-6,14,-6,24,-1,20,3,11,6,-19,5,-17,2]);
  poly(g,steel,[-20,-3,-16,-4,14,-4,21,-1,18,2,10,4,-16,3,-14,1]);
  poly(g,edge,[-20,-3,-15,-4,14,-4,20,-1,11,0,-13,-2]);
  poly(g,white,[-14,-4,14,-4,19,-2,10,-2]);
  poly(g,big?blue:amber,[-10,1,17,0,11,3,-13,3]);
  poly(g,ink,[-18,-2,-9,-2,-6,1,-17,2]);
  poly(g,hot,[-16,-1,-10,-1,-9,1,-16,1]);
  if(!small){
    poly(g,ivory,[-16,-1,-13,-1,-13,1,-16,1]);
    poly(g,white,[12,-1,20,-1,18,1,12,2]);
  }
}
function chassis(g,ang,roll,open,big,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-12,2,-4,1,6,2,14,8,12,12,3,9,-9,14,-14,13]);
    poly(g,rust,[-10,4,3,3,12,8,11,10,2,7,-10,12]);
    poly(g,amber,[-9,4,2,4,9,8,2,6,-10,10]);
    g.translate(-4*s*roll,8+(big?4:2)*open);g.rotate(-.25*roll*s);
    runner(g,big,small);
    if(big){
      // 날 밖으로 갈고리가 내려와 배수로에 닿는다.
      g.translate(1,3);g.rotate(.18*open);
      poly(g,ink,[-10,-2,-6,6,5,8,16,0,6,1,3,-2]);
      poly(g,amber,[-7,0,-5,5,4,6,11,2,3,3,2,0]);
      poly(g,ivory,[-7,0,1,0,0,2,-6,2]);
      poly(g,white,[4,5,11,2,6,5,3,6]);
    }
    g.restore();
  }
  poly(g,ink,[-15,-6,-7,-10,5,-10,17,-4,20,0,17,4,5,10,-7,10,-15,6]);
  poly(g,sea,[-13,-5,-6,-8,4,-8,16,-3,18,0,16,3,4,8,-6,8,-13,5]);
  poly(g,white,[-6,-8,4,-8,16,-3,18,0,9,-1,-11,-3]);
  poly(g,edge,[6,1,18,0,16,3,4,8,-9,6]);
  poly(g,ink,[7,-6,16,0,7,6,10,0]);poly(g,amber,[9,-4,14,0,9,4,11,0]);
  // 가운데 수평계는 썰매와 함께 기울지 않는다. 급히 방향을 바꿀 때만 물이 한쪽으로 쏠린다.
  place(g,-3,0,-ang+.28*roll,1);
  P.oval(g,0,0,10,10,ink);P.oval(g,0,0,8.6,8.6,big?foam:amber);
  P.oval(g,0,0,7.2,7.2,ink);P.oval(g,0,0,6,6,steel);
  poly(g,blue,[-6,-1,6,-1,5,3,2,6,-2,6,-5,3]);
  poly(g,foam,[-6,-1,6,-1,4,1,0,0,-4,2]);
  poly(g,white,[-5,-2,-3,-5,2,-5,-2,-4]);
  if(!small)P.oval(g,3,2,1.2,1.2,white);
  g.restore();
}
function slide(g,a,v,w){
  var still=v.calmN,small=M.compact(v),path=a.path,N=path.length-1;
  var d=a.end?v.gclk-a.end.at:0;
  if(d>=.96||still&&a.end)return;
  var q=travel(a,v),j=Math.min(N-1,Math.floor(q*N)),m=q*N-j,z=path[j],b=path[j+1];
  var x=z.x+m*(b.x-z.x),y=z.y+m*(b.y-z.y);
  var s=a.corner||a.face,slip=still?0:s*sin(q*pi)*(a.big?.82:1.03)*cos(q*pi*1.45);
  var skid=still?0:ramp((d-(a.big?.28:.4))/.27),fold=ramp((d-.61)/.33);
  var roll=slip+s*skid*(1-fold),turn=b.ang-z.ang,ang=z.ang+m*Math.atan2(sin(turn),cos(turn))+roll;
  var heel=sin(skid*pi),open=(.6+.4*sin(q*pi)+.32*heel)*(1-fold);
  // 끝이 막혔으면 실제로 멈춘 칸에 맞춰 제동한다. 다음 걸음은 날을 접는 마지막 순간에만 따른다.
  var land=a.turn||a.land,tx=land?land[0]*16+8:a.x,ty=land?land[1]*16+8:a.y;
  x+=b.nx*heel*s*8+(tx-x)*skid;y+=b.ny*heel*s*8+(ty-y)*skid;
  x+=(w.x*16+8-x)*fold;y+=(w.y*16+8-y)*fold;
  // 중심보다 앞코가 먼저 끝 칸에 닿는다. 짧은 시연 창에서도 들린 바깥 날까지 보인다.
  var nose=(a.big?11:8)*ramp((q-.56)/.44)*(1-fold);
  x-=b.ny*nose;y+=b.nx*nose-2;
  var size=(small?.69:a.big?1.04:.94)*(.85+.15*sin(pi*q)+.19*heel)*(1-.63*fold);
  if(v.skillPreview){
    var cx=x-v.cam.x,cy=y-v.cam.y,room=Math.min(cx,cy,v.W/v.k-cx,v.H/v.k-cy);
    size=Math.min(size,Math.max(.58,room/31));
  }
  place(g,x,y,ang,size);g.globalAlpha*=1-fold;
  if(!small&&!still)for(var r=-1;r<=1;r+=2){
    stroke(g,-40,10*r+13*roll,-13,10*r,7*roll,6,a.big?sea:rust,a.big?foam:ivory);
    if(heel)stroke(g,-3,11*r,13,28*r,8*r,10*heel,blue,white);
  }
  chassis(g,ang,roll,open,a.big,small);g.restore();
}
X.kind('bankSled',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  slide(g,a,v,w);if(v.calmN)return;
  var b=a.taps[a.taps.length-1];if(!b)return;
  var end=b===a.end,age=(v.gclk-b.at)/(end?.29:.11);
  if(age>=1)return;
  var side=a.taps.length%2?1:-1,small=M.compact(v);
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],t=v.vu[z.id];if(!t||t.gone||t.u.veil)continue;
    var x=t.x*16+8,y=t.y*16+8;
    place(g,x,y,side*.42,(1-age)*(end?1.1:.78)*(small?.81:1));
    poly(g,side>0?blue:hot,[-13,1,-2,-2,1,-11,3,-3,12,-7,5,0,9,6,0,3,-5,9,-4,3]);
    poly(g,white,[-10,1,0,-1,1,-7,2,-2,8,-5,3,0,6,4,0,1,-4,6,-2,2]);
    g.restore();
    if(end&&!small)stroke(g,z.x-10,z.y+7,x+9,y-4,-15*side,6*(1-age),sea,foam);
  }
}});
// 한 걸음마다 양쪽 제동쇠가 번갈아 끌리며, 평타를 내밀면 두 발 사이의 쇠줄이 팽팽해진다.
function brake(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,strike=l?sin(pi*sat(l.t)):0;
  var land=still?0:1-out((v.gclk-a.end.at)/.32),gap=3.8+strike*2.5+land*3-.9*hit;
  place(g,0,-1.1-5*land+.39*walk,.19*walk-.36*hit+.25*strike,1+.37*land);
  stroke(g,-gap,-1,gap,-1,4-4*strike,2.1,ink,edge);
  if(!M.compact(v)&&walk)stroke(g,-gap-6,1,-gap,-1,-walk*3,3*Math.abs(walk),sea,foam);
  if(a.big){
    poly(g,ink,[-3,0,0,-3,3,0,0,3]);
    poly(g,foam,[-2,0,0,-2,2,0,0,2]);
  }
  for(var s=-1;s<=1;s+=2){
    var lift=Math.max(0,s*walk);
    g.save();g.scale(s,1);g.translate(gap+.8*lift,-lift);
    poly(g,ink,[-2,-2,2,-2,4,1,3,2,-3,2]);
    poly(g,a.big?blue:amber,[-1,-1,1,-1,3,1,-2,1]);
    poly(g,white,[-1,-1,1,-1,2,0,-1,0]);
    if(a.big)poly(g,foam,[1,-1,3,-4,3,0]);
    g.restore();
  }
  g.restore();
}
M.solo.taku={floor:0,delay:.29,span:.82,
  scene:function(g,p){
    var a=p.bank;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var first=a.path[1];
    place(g,a.x,a.y,first.ang,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-24,10*s,5,6*s,4*s,5*sin(pi*p.h),sea,foam);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.bank,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    // 제동 때 튄 물이 안쪽 홈을 거슬러 돌아간다.
    var path=a.path,N=path.length-1,side=a.corner||a.face,n=M.compact(v)?4:9;
    for(var i=0;i<n;i++){
      var u=(t-i*.036)*1.37;if(u<=0||u>=1)continue;
      var h=path[Math.round(N*(1-u))],k=side*(8+sin(pi*u)*(i%3)*4);
      var x=h.x+h.nx*k,y=h.y+5+h.ny*k;
      place(g,x,y,h.ang,1.4*sin(pi*u));
      poly(g,blue,[-6,0,4,-3,2,0,8,1,-1,3]);poly(g,white,[-6,0,4,-3,0,0,5,1]);
      g.restore();
    }
  }
};
})(DS);
