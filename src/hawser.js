// 감긴 작살줄은 미늘이 걸린 자리까지 풀린다. 끌어온 다음에는 같은 틀의 두 날이 벌어져 빛을 쏜다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var ink='#11172f',iron='#365377',ice='#77edfb',snow='#ffffe6',teal='#008aab';
var brass='#ac5325',gold='#ffbc46',wine='#870f44',red='#fb1646',peach='#ff9c68';
function target(v,a){
  var w=v.vu[a.tid];
  return w&&!w.gone&&!w.u.veil&&!w.u.dead?w:null;
}
function read(c,events,i){
  var a=c.hawser,e=events[i],b={id:(e.ids||[])[0],at:c.V.gclk,beam:e.i===1,hit:false};
  a.taps.push(b);a.tid=b.id;
  if(e.last)a.end=b.at;
  var w=c.V.vu[b.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)b.hit=true;
    // 막힌 길에서도 knock은 온다. 걷던 적이면 그 걸음이 끝날 칸과 견준다.
    if(e.t==='knock'&&e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.pull={x:w.tx,y:w.ty,tx:e.x,ty:e.y,at:b.at};
    if(e.t==='status'&&e.s==='mark'&&a.end!=null)a.sign=w.u.st.mark;
  }
  if(!b.hit)return;
  if(a.end!=null)c.boom('zap').shake(a.big?.23:.14).stop(a.big?.05:.03);
  else if(a.pull&&a.pull.at===b.at&&!b.beam)c.sfx('hook');
  else if(a.taps.length===1)c.sfx('arrow');
  else if(b.beam&&a.taps.length===a.teeth+1)c.sfx('zap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('blackmanta',big),{guest:'blackmanta',tier:big?5:4,own:1,
    motion:big?'작살로 끌어와 붉은 빛으로 다섯 번 베기':'작살줄을 감고 두 줄기 빛 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.5:.34).castPose(ice).sfx('charge');
      var v=c.V,from=c.e.from||[c.ux,c.uy],teeth=c.S.tempo.pieces[0];
      var a=M.bindCast(c,'hawser',read,{big:big,tid:M.castTarget(c),teeth:teeth,taps:[],wind:c.S.beats[0]/teeth,
        x:from[0]*16+8,y:from[1]*16+7,tx:c.cx*16+8,ty:c.cy*16+7});
      // 가까이 끌어온 뒤에도 줄이 보이게 어깨 너머로 띄운다. 화면 위쪽에서는 아래로 돌린다.
      var s=c.dx<0?-1:1,h=c.dy<-.35?1:-1;
      var left=a.x-(v.cam?v.cam.x:0),top=a.y-(v.cam?v.cam.y:0);
      if(top<60)h=1;
      if(v.H/v.k-top<60)h=-1;
      a.cx=a.x+(left<32?13:v.W/v.k-left<32?-13:-13*s);
      a.cy=a.y+36*h;
      c.fx('hawser',{x:from[0],y:from[1],x1:c.cx,y1:c.cy,a:a,dur:c.e.dur+.76});
    },cancel:M.cancelCast
  });
});
// 황동 톱니는 줄이 풀린 길이만큼 돌고, 한 타마다 옆의 빗장이 한 칸씩 달아오른다.
function spool(g,a,turn,gap,hot,small){
  var edge=hot?red:teal,light=hot?peach:ice;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[-14,6,-18,13,-6,12,7,6,11,0,-4,0]);
    poly(g,iron,[-12,6,-16,11,-6,10,5,6]);
    if(gap>9){
      poly(g,ink,[-7,6,1,gap+4,9,gap,-1,5]);
      poly(g,iron,[-5,7,2,gap+3,7,gap,-1,6]);
      B.line(g,-3,8,3,gap,1.4,gold,1);
    }
    place(g,3,gap,0,1);
    poly(g,ink,[-5,-1,0,6,10,6,19,1,12,-3,5,-3]);
    poly(g,edge,[-2,-1,1,5,9,5,17,1,12,-2,5,-2]);
    poly(g,light,[2,4,9,4,17,1,7,2]);
    poly(g,snow,[11,0,17,1,12,2,8,1]);
    if(a.big)poly(g,gold,[-2,0,2,5,10,8,1,8,-5,1]);
    g.restore();g.restore();
  }
  oval(g,0,0,12,12,ink);oval(g,0,0,10.4,10.4,iron);
  place(g,0,0,turn,1);
  for(var j=0;j<6;j++){
    g.rotate(Math.PI/3);
    poly(g,brass,[2,-2,10,-3,11,1,2,3]);
    poly(g,gold,[4,-2,10,-3,10,0,4,1]);
    if(!small)poly(g,snow,[8,-2,10,-3,10,-1,8,0]);
  }
  g.restore();
  oval(g,0,0,6,6,ink);oval(g,0,0,4.4,4.4,edge);
  for(var k=0;k<a.teeth;k++){
    var y=(k-(a.teeth-1)/2)*4;
    B.line(g,-15,y,-11,y,2.6,ink,1);
    B.line(g,-15,y,-12,y,1.5,k<a.taps.length-(hot?a.teeth:0)?light:iron,1);
  }
  poly(g,snow,[-3,0,1,-3,3,0,1,3]);
}
function hook(g,latch,big){
  poly(g,ink,[-24,-3,-8,-3,6,0,-8,3,-24,3]);
  poly(g,gold,[-23,-1.6,-6,-1.6,0,0,-6,1.6,-23,1.6]);
  for(var s=-1;s<=1;s+=2){
    place(g,-3,0,0,1);g.scale(1,s);g.rotate(-.39*latch);
    poly(g,ink,[8,0,-13,9,-10,3,-17,2,-18,0]);
    poly(g,teal,[6,0,-11,7,-8,2,-15,1,-15,0]);
    poly(g,s===1?ice:snow,[6,0,-11,7,-6,2]);
    if(big)poly(g,ice,[-9,1,-18,6,-16,2]);
    g.restore();
  }
  oval(g,-19,0,3.8,3.8,ink);oval(g,-19,0,2.2,2.2,gold);
}
function tether(g,d,sag,small){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.5,sag,d,0);
  g.strokeStyle=ink;g.lineWidth=4;g.stroke();
  g.strokeStyle=gold;g.lineWidth=2.1;g.stroke();
  if(!small){
    g.setLineDash([2,3]);g.lineDashOffset=-d;g.strokeStyle=snow;g.stroke();g.setLineDash([]);
  }
}
function cut(g,d,big,k,spread,small,scale){
  for(var s=-1;s<=1;s+=2){
    var x=18*scale,y=spread*s*scale;
    if(!small)B.line(g,x,y,d,0,8+k*3,red,.24);
    B.line(g,x,y,d,0,(big?5:3)+2*k,red,1);
    B.line(g,x,y,d,0,1.3+k,snow,1);
    if(big&&!small)stroke(g,x,y,d,0,s*(6+k*10),1.5+k,red,peach);
  }
}
function spark(g,d,big,beam,k,n){
  place(g,d,0,(n%2?1:-1)*.46,1);
  var len=(big?25:17)*k,col=beam?red:teal,tip=beam?gold:ice;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,0,0,s*len,s*3,7*k,col,snow);
    stroke(g,1,0,11*k,s*len*.63,s,3*k,tip,snow);
  }
  B.spark(g,0,0,9*k,snow,1);g.restore();
}
function marked(a,w){
  return w&&a.sign&&a.sign.t>0&&w.u.st.mark===a.sign;
}
function lock(g,w,r,big){
  place(g,w.x*16+8,w.y*16+7,0,1);
  for(var j=0;j<4;j++){
    g.rotate(Math.PI/2);
    poly(g,ink,[r,0,r+5,-6,r+4,0,r+5,6]);
    poly(g,big?gold:red,[r+1,0,r+4,-4,r+3,0,r+4,4]);
  }
  g.restore();
}
X.kind('hawser',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=target(v,a),n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compact(v);
  if(!w&&a.tid!=null)return;
  var tx=w?w.x*16+8:a.tx,ty=w?w.y*16+7:a.ty,dx=tx-a.cx,dy=ty-a.cy;
  var d=Math.hypot(dx,dy),scale=small?.72:a.big?1:.88,beam=b&&b.beam;
  var dt=b?v.gclk-b.at:0,k=b&&b.hit&&!still?1-ramp(dt/.18):0;
  var t=a.end==null?-1:v.gclk-a.end,fade=1-ramp((t-.14)/.24);
  var fly=b?1:still?.35:ramp((v.gclk-a.at)/a.wind)*.96;
  // 고리가 열리면서 양쪽 날이 갈라진다. 각성 때는 박자에 맞춰 팔을 더 뻗는다.
  var open=beam?1:a.pull?(still?1:ramp((v.gclk-a.pull.at)/.17)):0;
  var gap=6+open*(a.big?9+(beam&&!small?4*k:0):4);
  var tip=21*scale+(d-21*scale)*fly;
  place(g,a.cx,a.cy,Math.atan2(dy,dx),1);
  g.globalAlpha*=fade;
  if(beam){
    if(b.hit)cut(g,d,a.big,k,gap,small,scale);
  }else{
    // 끌려가는 도중에는 팽팽하고 그 전후에는 천천히 늘어진다.
    var tight=a.pull&&w&&(w.x!==a.pull.tx||w.y!==a.pull.ty);
    var sag=tight||still?0:Math.min(18,tip*.32)*(1-k);
    tether(g,tip-19*scale,dx<0?-sag:sag,small);
    place(g,tip,0,0,scale);
    hook(g,b?1-.31*k:0,a.big);g.restore();
  }
  place(g,0,0,0,scale);
  spool(g,a,still?0:tip/10-.51*(n-k),gap,beam,small);g.restore();
  if(k&&!small)spark(g,d,a.big,beam,k,n);
  g.restore();
  if(t>=0&&marked(a,w)){
    g.save();g.globalAlpha*=1-ramp((t-.37)/.25);
    lock(g,w,still?9:9+8*(1-out(t/.32)),a.big);g.restore();
  }
}});
M.solo.blackmanta={floor:0,delay:.07,span:.56,
  scene:function(g,p){
    var a=p.hawser;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.cx,a.cy,a.x,a.y,s*11,3,iron,ice);
  },
  draw:function(g,p,t,v){
    var a=p.hawser;if(!a||a.cut||a.end==null)return;
    var w=target(v,a);if(!marked(a,w))return;
    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var s=-1;s<=1;s+=2){
      var x=s*(13+21*(1-out(t*2)));
      stroke(g,x,-2,0,5,s*4,5,wine,peach);
      stroke(g,0,-5,x,-2,s*4,3,red,gold);
    }
    g.restore();
  }
};
})(DS);
