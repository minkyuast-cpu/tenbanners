// 고갯길에서 차 뒤를 바깥으로 미끄러뜨린다. 전법으로 꺾은 길을 따라 홈을 내고, 둔화가 걸린 발에만 제동쇠를 채운다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var stamp=P.stamps(true),box=P.rect;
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
  a.corner=sign;a.bend=i/n;
  a.heading=Math.atan2(path[1][1]-a.y,path[1][0]-a.x);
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
      if(M.activeStatus(c,w,ev,i,0)){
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
    motion:big?'안쪽 바퀴로 물길을 타며 네 번 치기':'차를 옆으로 미끄러뜨려 발목에 쇠 채우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.64).castPose(foam).sfx('charge');
      var o=c.e.from||[c.ux,c.uy];
      if(!c.calm)c.pose('back',c.e.dur,big?5:2);
      var a=M.bindCast(c,'bank',read,{big:big,view:c.V,x:o[0]*16+8,y:o[1]*16+8,face:c.u.face<0?-1:1,
        taps:[],brakes:[],span:c.e.dur,pose:c.v&&c.v.skp});
      a.path=track(a,c.tiles);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('bankRut',{a:a,dur:a.span+1.33});
      c.fx('bankCar',{a:a,dur:a.span+1.01});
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
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v),fade=1-ramp((d-.59)/.63);
  if(!fade)return;
  var path=a.path,N=path.length-1,i,h,q=travel(a,v),n=Math.ceil(q*N);
  g.save();g.globalAlpha*=fade;g.lineJoin='round';
  if(a.big){
    // 안쪽 바퀴가 닿은 자리에서 물길이 갈라진다.
    var side=a.corner||a.face,k=side*8;
    groove(g,path,n,k);trace(g,12,ink);trace(g,9,edge);trace(g,6,sea);trace(g,2,blue);
    if(!small)for(i=2;i<n;i+=4){
      h=path[i];place(g,h.x+h.nx*k,h.y+5+h.ny*k,h.ang,1);
      g.scale(1,side);
      box(g,-2,3,4,5,ink);box(g,-1,3,2,4,edge);box(g,-1,3,2,2,white);
      g.restore();
    }
  }
  for(var s=-1;s<=1;s+=2){
    groove(g,path,n,s*8);
    if(!a.big||s!==side){trace(g,5,ink);trace(g,2.7,steel);}
    trace(g,1,a.big?foam:edge);
    if(!small)for(i=2;i<n;i+=4){
      h=path[i];place(g,h.x+h.nx*s*8,h.y+5+h.ny*s*8,h.ang+.37*s,1);
      box(g,-1,-1.6,2,3.2,ink);box(g,0,-1.2,1,2.4,a.big?white:edge);
      g.restore();
    }
  }
  if(!small)for(i=0;i<n;i+=3){
    h=path[i];var t=(n-i)/N+d*.56;if(t>.72)continue;
    var jump=sin(t*pi/.72),dir=i%2?1:-1,offset=dir*(9+t*21);
    place(g,h.x+h.nx*offset,h.y+h.ny*offset+5-jump*9,h.ang-t*dir,1.4-t);
    g.globalAlpha*=jump;stamp(g,a.big?'drop':'smoke',-8,-6,16,12,cloud,a.big);g.restore();
  }
  if(a.end&&d<.38)for(i=0;i<a.end.push.length;i++){
    h=a.end.push[i];var k0=out(d/.17);
    stroke(g,h.x,h.y+6,h.x+h.dx*k0,h.y+6+h.dy*k0,-5,9*(1-d/.38),blue,white);
  }
  g.restore();
}});
function cloud(g,big){
  if(big){
    poly(g,blue,[-7,1,5,-5,2,-1,7,0,0,3]);
    poly(g,white,[-7,1,4,-4,0,0,6,0]);
  }else{
    P.oval(g,0,0,7,4,'#c4d7ee91');P.oval(g,2,-2,4,3,'#f7ffffae');
  }
}
// 두 불빛이 코너를 먼저 훑고, 뒷바퀴가 따라붙을 때 제자리로 돌아온다.
function lamp(g,big){
  var tint=big?'#9bffff':'#ffe174';
  poly(g,tint+'40',[0,-2,70,-4,68,25,0,2]);
  poly(g,tint+'6e',[0,-2,54,-2,52,16,0,2]);
  poly(g,'#fffbeac0',[0,-1,42,1,0,2]);
  poly(g,white,[0,-2,23,1,0,2]);
  P.oval(g,0,0,6,6,tint+'62');
  P.oval(g,0,0,3,3,white);
}
function coupe(g,big){
  var color=big?blue:hot;
  poly(g,ink,[-22,-9,-16,-11,14,-11,21,-9,23,-5,23,5,21,9,14,11,-16,11,-22,9]);
  poly(g,white,[-20,-8,-14,-9,14,-9,20,-7,21,0,20,7,14,9,-14,9,-20,8]);
  box(g,-21,-7,2,14,steel);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,color,[-20,6,1,6,20,8,15,10,-17,10]);
    poly(g,ink,[-18,6,-9,7,-3,10,6,10,8,12,9,8,16,6,7,6,0,8,-11,5]);
    box(g,-22,4,3,5,'#ff3040');box(g,-22,5,1.5,3,ivory);
    poly(g,ink,[16,8,19,2,22,2,22,7]);
    box(g,19,3,2,4,ivory);
    poly(g,steel,[11,3,16,4,12,5]);
    g.restore();
  }
  poly(g,ink,[-16,-6,-8,-8,9,-8,11,0,9,8,-8,8,-16,6]);
  poly(g,sea,[-14,-5,7,-7,9,0,7,7,-14,5]);
  poly(g,blue,[-13,-5,7,-6,8,-3,-5,-1,-14,0]);
  poly(g,foam,[3,-6,7,-6,0,4,-4,4]);
  poly(g,ink,[-10,-8,2,-8,4,0,2,8,-10,8]);
  box(g,-9,-6,10,12,white);box(g,-9,3,10,2,edge);
  box(g,-7,-6,2,12,color);
  box(g,-5,-6,.8,12,ink);
}
function spray(g){
  poly(g,sea,[0,0,-23,-2,-39,12,-25,9,-37,20,-15,11,-23,24,-4,11]);
  poly(g,blue,[0,1,-22,0,-33,9,-20,6,-30,16,-11,8,-18,19,-5,10]);
  poly(g,white,[0,1,-24,-1,-30,4,-22,1,-8,5,-16,15,-4,7]);
  poly(g,foam,[-23,14,-37,24,-28,14]);
}
function slide(g,a,v,w){
  var still=v.calmN,small=M.compactCast(v),path=a.path,N=path.length-1;
  var d=a.end?v.gclk-a.end.at:0;
  if(d>=.96||still&&a.end)return;
  var q=travel(a,v),j=Math.min(N-1,Math.floor(q*N)),m=q*N-j,z=path[j],b=path[j+1];
  var x=z.x+m*(b.x-z.x),y=z.y+m*(b.y-z.y);
  var s=a.corner||a.face,skid=still?0:ramp((d-(a.big?.28:.4))/.27),fold=ramp((d-.61)/.33);
  var heel=sin(skid*pi),corner=ramp((q-a.bend+.28)/.48);
  // 직각으로 꺾이는 칸의 접선을 그대로 따라가면 한 프레임 만에 차가 뒤집힌다.
  var slip=a.corner?-.35+1.36*ramp((q-.14)/.55)-.82*skid:.51-1.55*ramp((q-.13)/.52)+1.84*skid;
  var roll=still?0:s*slip*(1-fold),ang=a.heading+pi*.5*a.corner*corner+roll;
  // 막힌 길에서는 실제로 도착한 칸에 맞춰 제동한다.
  var land=a.turn||a.land,tx=land?land[0]*16+8:a.x,ty=land?land[1]*16+8:a.y;
  x+=b.nx*heel*s*8+(tx-x)*skid;y+=b.ny*heel*s*8+(ty-y)*skid;
  x+=(w.x*16+8-x)*fold;y+=(w.y*16+8-y)*fold;
  var nose=(a.big?11:8)*ramp((q-.56)/.44)*(1-fold);
  x-=b.ny*nose;y+=b.nx*nose-2;
  var size=(small?.76:a.big?1.11:1)*(.84+.16*sin(pi*q)+.23*heel)*(1-.63*fold);
  if(v.skillPreview){
    var cx=x-v.cam.x,cy=y-v.cam.y,room=Math.min(cx,cy,v.W/v.k-cx,v.H/v.k-cy);
    size=Math.min(size,Math.max(.58,room/26));
  }
  place(g,x,y,ang,size);g.globalAlpha*=1-fold;
  var lift=still?0:a.big?ramp((q-.27)/.27):0;
  if(!small&&lift){
    g.save();g.scale(1,s*lift*(1+.5*heel));g.translate(-10,8);
    stamp(g,'wave',-40,-3,42,28,spray);g.restore();
  }
  if(!small)for(var r=-1;r<=1;r+=2){
    stroke(g,-49,r*11+25*roll,-19,7*r,-15*roll,5,'#ef203dbd',ivory);
  }
  // 바퀴는 차체보다 아래에 두고 앞바퀴를 미끄러지는 반대쪽으로 틀어 준다.
  var h=4*cos(ang),l=4*sin(ang);
  place(g,l,h,0,1);
  P.oval(g,0,2,25,12,'#0a112b80');box(g,-21,-9,43,18,ink);
  box(g,-20,-7,41,14,a.big?sea:rust);
  for(var i=-1;i<=1;i+=2)for(var k=-1;k<=1;k+=2){
    place(g,13*i,9*k,i>0?-.42*roll:0,1);
    box(g,-5,-3,10,6,ink);box(g,-3,-2,6,4,edge);box(g,-2,-1,4,2,steel);g.restore();
  }
  g.restore();
  stamp(g,a.big?'wet':'dry',-23,-13,47,26,coupe,a.big);
  if(lift){
    var span=9+7*lift;
    box(g,-19,-span,4,2*span,ink);box(g,-18,-span+1,1.6,2*span-2,foam);
    box(g,-20,-span,6,2,blue);box(g,-20,span-2,6,2,blue);
  }
  for(i=-1;i<=1;i+=2){
    g.save();g.translate(21,i*5.5);g.scale(small?.47:1,i*(small?.64:1));
    stamp(g,a.big?'ice':'beam',-7,-7,79,33,lamp,a.big);g.restore();
  }
  g.restore();
}
function spark(g,side){
  poly(g,side>0?blue:hot,[-13,1,-2,-2,1,-11,3,-3,12,-7,5,0,9,6,0,3,-5,9,-4,3]);
  poly(g,white,[-10,1,0,-1,1,-7,2,-2,8,-5,3,0,6,4,0,1,-4,6,-2,2]);
}
X.kind('bankCar',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  slide(g,a,v,w);if(v.calmN)return;
  var b=a.taps[a.taps.length-1];if(!b)return;
  var end=b===a.end,age=(v.gclk-b.at)/(end?.29:.11);
  if(age>=1)return;
  var side=a.taps.length%2?1:-1,small=M.compactCast(v);
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],t=v.vu[z.id];if(!t||t.gone||t.u.veil)continue;
    var x=t.x*16+8,y=t.y*16+8;
    place(g,x,y,side*.42,(1-age)*(end?1.1:.78)*(small?.81:1));
    stamp(g,'spark'+side,-14,-12,28,22,spark,side);
    g.restore();
    if(end&&!small)stroke(g,z.x-10,z.y+7,x+9,y-4,-15*side,6*(1-age),sea,foam);
  }
}});
// 한 걸음마다 양쪽 제동쇠가 번갈아 끌리며, 평타를 내밀면 두 발 사이의 쇠줄이 팽팽해진다.
function shoe(g,big){
  poly(g,ink,[-2,-2,2,-2,4,1,3,2,-3,2]);
  poly(g,big?blue:amber,[-1,-1,1,-1,3,1,-2,1]);
  poly(g,white,[-1,-1,1,-1,2,0,-1,0]);
  if(big)poly(g,foam,[1,-1,3,-4,3,0]);
}
function chain(g,big){
  stroke(g,-5,0,5,0,4,2.1,ink,edge);
  if(big){
    poly(g,ink,[-3,1,0,-2,3,1,0,4]);
    poly(g,foam,[-2,1,0,-1,2,1,0,3]);
  }
}
function brake(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,strike=l?sin(pi*sat(l.t)):0;
  var land=still?0:1-out((v.gclk-a.end.at)/.32),gap=3.8+strike*2.5+land*3-.9*hit;
  place(g,0,-1.1-5*land+.39*walk,.19*walk-.36*hit+.25*strike,1+.37*land);
  g.save();g.translate(0,-1);g.scale(gap/5,1-strike*.83);
  stamp(g,a.big?'lock':'link',-6,-3,12,8,chain,a.big);g.restore();
  if(!M.compactCast(v)&&walk)stroke(g,-gap-6,1,-gap,-1,-walk*3,3*Math.abs(walk),sea,foam);
  for(var s=-1;s<=1;s+=2){
    var lift=Math.max(0,s*walk);
    g.save();g.scale(s,1);g.translate(gap+.8*lift,-lift);
    stamp(g,a.big?'grip':'brake',-4,-5,9,8,shoe,a.big);
    g.restore();
  }
  g.restore();
}
M.solo.taku={floor:0,delay:.29,span:.82,
  scene:function(g,p){
    var a=p.bank;if(!a||a.end||!M.visibleCaster(a.view,a))return;
    var first=a.path[1];
    place(g,a.x,a.y,first.ang,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-24,10*s,5,6*s,4*s,5*sin(pi*p.h),sea,foam);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.bank,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    // 제동 때 튄 물이 안쪽 홈을 거슬러 돌아간다.
    var path=a.path,N=path.length-1,side=a.corner||a.face,n=M.compactCast(v)?4:9;
    for(var i=0;i<n;i++){
      var u=(t-i*.036)*1.37;if(u<=0||u>=1)continue;
      var h=path[Math.round(N*(1-u))],k=side*(8+sin(pi*u)*(i%3)*4);
      var x=h.x+h.nx*k,y=h.y+5+h.ny*k;
      place(g,x,y,h.ang,1.4*sin(pi*u));
      stamp(g,'drop',-8,-6,16,12,cloud,true);
      g.restore();
    }
  }
};
})(DS);
