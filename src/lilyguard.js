// 칼끝이 맺은 고리 세 개. 각성 때는 한 호흡에 세 번씩 베면서 여섯 잎을 연다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#251935',iron='#413973',blue='#546fc9',sky='#a2d7ff',plum='#942b56',
    blush='#ff9ab1',white='#fffde6',amber='#c4672b',gold='#ffcb57',lemon='#ffef91';
function read(c,ev,i){
  var v=c.V,a=c.lily,e=ev[i],b={at:v.gclk,hits:[],n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  if(e.t==='beat')a.notes.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id&&h.t==='leap'&&h.dash)a.land={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(!e.last)continue;
    if(h.t==='buff'&&h.s==='def')M.claspLoss(c,w,ev,i,split);
    // 막힌 칸에서도 밀기 사건은 생긴다. 실제로 자리가 바뀐 경우만 꽃받침이 따라간다.
    if(h.t==='knock'&&(h.x!==w.x||h.y!==w.y)&&!w.u.veil)
      a.push.push({id:h.id,x:w.x*16+8,y:w.y*16+9,tx:h.x*16+8,ty:h.y*16+9});
  }
  if(!M.visibleCaster(v,a)||e.t!=='beat')return;
  if(!e.last){
    c.sfx(e.i%2?'soroCut':'slash');
    if(!v.calmN&&b.hits.length)c.shake(.1);
    if(e.i===c.S.beats.length-2){
      var d=a.span-c.S.beats[e.i];
      M.windup(c,a.big?'hop':'back',d,a.big?12:5);
      if(a.big)c.sfx('leap');
    }
    return;
  }
  if(!b.hits.length){c.sfx('swoosh');return;}
  c.boom(a.big?'yoruCut':'soroCut');
  if(v.calmN)return;
  var x=a.tip[0],y=a.tip[1];
  c.shake(a.big?.45:.28).stop(a.big?.09:.06).light(x,y,44,white,.75,.3);
  c.lunge(a.dx,a.dy).ghost(a.dx,a.dy,gold,.4,.5);
  if(!a.big){
    c.fx('uf_scar',{x:a.x/16-.5+a.dx*.55,y:a.y/16-.14+a.dy*.55,a:a.angle,
      len:Math.hypot(a.tx-a.x,a.ty-a.y),w:1.8,c:gold,c2:white,grow:.12,dur:2});
  }else{
    c.flash(white,.075).wash(blue,.08,.8);
    c.fx('shock',{x:x,y:y+.2,r0:5,r:40,w:4,c:gold,dust:sky,dur:.45});
    c.fx('crack',{x:x,y:y+.3,r:28,n:8,c:gold,dur:1.8});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chahaein',big),{tier:big?5:4,guest:'chahaein',own:1,
    motion:big?'백합 여섯 잎을 벌리며 솟아 칼을 내리꽂기':'세 고리를 차례로 베고 허리 높이로 가르기',
    cast:function(c){
      var t=c.S.beats,span=t[t.length-1],n=c.tiles.length,x=c.ux*16+8,y=c.uy*16+8;
      D.WI_FXH.con(c);c.dim(span+.45).castPose(gold).sfx('swoosh');
      var tip=n?c.tiles[n-1]:[c.ux,c.uy],tx=tip[0]*16+8,ty=tip[1]*16+8;
      var a=M.bindCast(c,'lily',read,{big:big,x:x,y:y,dx:c.dx,dy:c.dy,s:c.dx<-.01?-1:1,
        angle:c.ang,tip:tip,tx:tx,ty:ty,mx:x+.62*(tx-x),my:y+.62*(ty-y),
        span:span,beats:t,taps:[],notes:[],push:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.light(c.ux,c.uy,34,gold,.5,t[0]);M.windup(c,'spin',t[0],3);
      c.fx('lilyGuard',{a:a,L:0,dur:span+.83});
      c.fx('lilyGuard',{a:a,L:1,dur:span+.84});
    },cancel:M.cancelCast
  });
});
// 방어가 낮아진 상대의 옆구리. 꿰맨 갑옷 두 장이 걸음에 흔들리고 맞으면 안감이 보인다.
function split(g,a,w,v,front,name,pose,step){
  var stride=v.calmN?0:step===1?1:step===2?-1:0;
  var push=v.calmN?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-push,-3+stride,.27-.35*stride+.34*push,1);
  g.globalAlpha*=ramp(w.u.buffs.def.t*3);
  for(var j=-1;j<=1;j+=2){
    place(g,j*(1+hit),0,j*(.34+.85*hit),1);
    poly(g,ink,[0,-1,-2,-3,-2,-7,1,-8,2,-4,1,0]);
    poly(g,a.big?blush:sky,[0,0,-1,-4,0,-7,1,-5]);
    g.restore();
  }
  stroke(g,0,0,-6-3*push,1+2*stride,-5,3,plum,hit?white:gold);g.restore();
}
// 잎의 뒤집힌 가장자리와 칼날의 내리깎은 면에만 빛을 넣는다.
function lily(g,side,k,small){
  g.scale(1,k*1.14);
  poly(g,side?blue:amber,[0,0,12,-9,27,-13,43,-9,50,-12,44,-3,31,4,15,5]);
  poly(g,side?sky:lemon,[1,0,14,-8,28,-11,41,-8,47,-10,39,-2,26,3,14,3]);
  poly(g,white,[1,0,14,-7,27,-9,41,-8,26,-5,18,-2]);
  poly(g,side?blue:amber,[3,0,17,-4,36,-7,15,0]);
  if(!small){
    poly(g,white,[9,0,27,-4,43,-7,34,-2,22,2]);
    stroke(g,0,0,21,5,1,1.7,amber,lemon);
    poly(g,plum,[19,5,24,3,25,5,21,7]);
  }
}
function blade(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-11,-1,1,-2,22,-2,30,0,24,2,0,2,-11,1]);
  poly(g,sky,[2,-1.5,24,-1,30,0,2,1]);
  poly(g,white,[2,-1,17,-1.5,29,0,6,0]);
  poly(g,iron,[3,0,26,0,7,1.5]);
  poly(g,amber,[-5,-6,1,-3,5,0,1,3,-5,6,-1,1,-1,-1]);
  poly(g,gold,[-4,-5,3,0,-4,4,1,0]);
  poly(g,plum,[-1,-2,1,0,-1,2,-3,0]);poly(g,blush,[-1,-1,0,0,-1,1,-2,0]);poly(g,gold,[-12,0,-9,-2,-8,1,-10,2]);g.restore();
}
// 매듭의 안쪽은 손잡이 쪽으로 말리고 칼날 쪽의 얇은 띠는 다음 매듭으로 넘어간다.
function loops(g,a,t,fall,still){
  var cut=still?0:ramp((fall-.13)/.37);
  place(g,a.x,a.y-4,a.angle,1);
  var d=Math.hypot(a.tx-a.x,a.ty-a.y);
  for(var i=0;i<3;i++){
    var q=still?.94:sat((t-a.beats[i]+.23)/.28);
    if(!q)continue;
    var s=i%2?-1:1,k=out(q),r=19+2*i;
    place(g,d*(.27+.245*i+cut*.18),s*(.5+2*k),-.62*s*(1-cut),1);
    g.scale(1,(1-cut)*(.76+.23*k)+.04);
    if(s<0)g.scale(1,-1);
    g.globalAlpha*=1-cut;
    var end=q*5.42+.05;
    g.rotate(pi*.72+q*.7);
    g.lineCap='round';
    g.beginPath();g.arc(0,0,r*k,0,end);
    g.lineWidth=5.2;g.strokeStyle=i%2?blue:sky;g.stroke();
    g.lineWidth=3.4;g.strokeStyle=i%2?sky:gold;g.stroke();
    g.lineWidth=2.2;g.strokeStyle=white;g.stroke();
    g.rotate(end);
    stroke(g,r*k-4,-12*k,r*k-1,8*k,5,3.8,amber,white);g.restore();
  }
  g.restore();
}
function flower(g,a,t,fall,still,small){
  place(g,a.mx,a.my-5,0,1);
  g.scale(a.s,.83);
  var release=still?0:out(fall/.56);
  for(var i=0;i<6;i++){
    // 다섯 박으로 잎을 놓고 솟아오르는 동안 마지막 한 잎을 펴 칼이 내려올 자리를 연다.
    var j=Math.min(i,4),b=a.notes[j],time=b?t-(b.at-a.at):t-a.beats[j];
    var f=still?1:out((time+(i===5?-.12:.092))/.22);
    if(!f)continue;
    var z=(2*i%6+(i>2?1:0))*pi/3-pi/2-.22*(1-f)+release*.85;
    var k=still?1:.93+.07*sin(9*t+i*2);
    place(g,0,0,z,f*(1-.34*release));
    g.translate(46*release,0);
    g.globalAlpha*=1-ramp((fall-.19)/.38);
    lily(g,i%2,k*(1-.71*release),small);
    g.restore();
  }
  g.restore();
}
function thrust(g,a,t,fall,still){
  var ang=a.angle,tx=a.tx,ty=a.ty,r=still?0:out(fall/.21);
  if(a.big){
    // 세로로 그은 길에서도 칼은 위에서 내려온다.
    var set=still?1:ramp((t-a.beats[4])/(a.span-a.beats[4]));
    if(!set)return;
    var x=a.x+(tx-a.x)*set,y=a.y+(ty-a.y)*set-23*sin(pi*set);
    ang=(a.s<0?pi-.46:.46)+a.s*(1-set)*1.18;
    var size=.54+set*2.22;
    place(g,x,y,ang,1);g.globalAlpha*=set*(1-ramp((fall-.27)/.41));
    stroke(g,-116*set,-1,8,0,-1,9+6*r,amber,gold);
    blade(g,-30*size+3*r,0,0,size);
    stroke(g,-80*set,0,10,0,0,5*(1-r),gold,white);
    g.restore();
  }else if(a.end){
    place(g,a.mx,a.my-2,ang,1);
    g.globalAlpha*=1-ramp((fall-.17)/.32);
    stroke(g,-57,0,59,0,-3,10,amber,gold);stroke(g,-54,-1,62,0,-3,6,sky,white);
    g.restore();
  }
}
X.kind('lilyGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),fall=a.end?v.gclk-a.end.at:0;
  if(fall>.78)return;
  var t=still?a.span:v.gclk-a.at,n=a.taps.length,b=a.taps[n-1];
  var i,x,y,h,s;
  if(!p.L){
    if(a.land&&!still&&fall<.61){
      var k=1-ramp((fall-.21)/.4);
      stroke(g,a.x,a.y+4,a.land.x,a.land.y+4,2,4*k,amber,lemon);
      if(!small)stroke(g,a.x,a.y+6,a.land.x,a.land.y+6,-9,2*k,blue,white);
    }
    return;
  }
  if(a.big)flower(g,a,t,fall,still,small);
  else loops(g,a,t,fall,still);
  var hold=!a.end&&(!a.big||t<a.beats[4]+.08);
  if(hold){
    var lift=still?0:(w.skp?w.skp.oy:0),turn=still?-.64:sin(t*15)*1.2-.78;
    blade(g,w.x*16+8+5*a.s,w.y*16+5+lift,a.angle+a.s*turn,.77);
  }
  thrust(g,a,t,fall,still);
  if(!b)return;
  var age=v.gclk-b.at,kick=still?.65:1-ramp(age/(a.end?.25:.09));
  for(i=0;i<b.hits.length&&kick>0;i++){
    h=v.vu[b.hits[i]];
    if(!h||h.gone||h.u.veil||!v.onScreen(h.x,h.y))continue;
    x=h.x*16+8;y=h.y*16+7;s=still?1:(b.n+i)%2?1:-1;
    stroke(g,x-5,y+5*s,x+6,y-6*s,3*s,2.6*kick,sky,white);
    if(!small&&a.end)stroke(g,x-5,y-3*s,x+7,y+5*s,-4*s,2.2*kick,gold,lemon);
  }
  if(!a.end||still||fall>.48)return;
  for(i=0;i<a.push.length;i++){
    h=a.push[i];
    var j=out(fall/.3),z=1-ramp(fall/.48);
    x=h.x+(h.tx-h.x)*j;y=h.y+(h.ty-h.y)*j;
    stroke(g,h.x,h.y,x,y,-9,4*z,plum,blush);
    place(g,x,y,fall*8,.17*z);lily(g,1,1,true);g.restore();
  }
}});
M.solo.chahaein={floor:1,delay:.04,span:.78,
  scene:function(g,p){
    var a=p.lily;if(!a||a.cut||a.end)return;
    var dial=p.h*pi*2,cut=sin(pi*p.h);
    stroke(g,p.x-12*a.s,p.y+4,p.x+19*a.s,p.y-6,18*sin(dial),5*cut,blue,white);
    stroke(g,p.x-10*a.s,p.y+3,p.x+23*a.s,p.y-9,18*sin(dial-.7),3*cut,amber,gold);
  },
  draw:function(g,p,t,v){
    var a=p.lily;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var k=out(t),q=sin(pi*t);
    for(var i=0;i<6;i++){
      var s=i%2?-1:1,dx=s*(14+7*(i%3)),dy=14+10*(i%3);
      var x=a.tx+k*dx,y=a.ty+(3+i)*k-q*dy;
      place(g,x,y,s*k*(4+i),.28*q);
      lily(g,i%2,.72,true);g.restore();
    }
  }
};
})(DS);
