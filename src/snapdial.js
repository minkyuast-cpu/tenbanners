// 시계 덮개가 열리면 바늘을 쏜다. 신발의 태엽은 뒤로 당겼다가 차는 순간 풀린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100f23',navy='#222448',slate='#3a4572',blue='#1861b6',aqua='#48e4ff',ice='#b8faff',
    wine='#732243',red='#e62f42',fire='#ff7944',gold='#ffcf48',white='#fffde9',
    pine='#0a5360',jade='#13bd98',mint='#84ffbd';
function read(c,ev,i){
  var e=ev[i],a=c.snapdial,v=c.V,id=e.ids&&e.ids[0],w=v.vu[id];
  if(!e.last||a.cut||a.end||e.qid!==c.qid||e.sk!==c.e.sk||e.id!==a.id)return;
  var b=a.end={at:v.gclk,id:id,loss:0,dx:0,dy:0};
  a.target=id;
  if(!w||w.gone||w.u.side===c.u.side)return;
  b.x=w.x*16+8;b.y=w.y*16+4;
  // 방패가 피해만 막아도 게이지, 둔화와 밀림은 따로 남을 수 있다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
    if(h.t==='knock'&&!h.pull){b.dx=16*(h.x-w.tx);b.dy=16*(h.y-w.ty);}
    if(h.t==='status'&&h.s==='slow'){
      var st=M.activeStatus(c,w,ev,i,0);
      if(st){M.clasp(c,w,'st','slow',brake);w.snare.full=st.t;M.wearLinked(c,[id],'snare',kit);}
    }
  }
  if(!M.visibleCaster(v,a)||w.u.veil)return;
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  c.boom(a.big?'boom':'arrow').shake(a.big?.45:.22).stop(a.big?.09:.07);
  if(v.calmN)return;
  c.light(w.x,w.y,a.big?48:32,a.big?mint:ice,.8,.4);
  if(!M.compactCast(v))c.flash(a.big?gold:white,a.big?.1:.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gonan',big),{guest:'gonan',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'태엽을 감아 차고 돌아온 공 받기':'시계 뚜껑을 열어 바늘 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.63).castPose(big?mint:aqua).sfx(big?'charge':'tellTick');
      var id=M.castTarget(c),a=M.bindCast(c,'snapdial',read,{big:big,source:c.v,target:id,mark:c.V.vu[id],
        x:c.ux*16+8,y:c.uy*16+6,s:c.cx===c.ux?c.u.face||1:c.cx<c.ux?-1:1,span:M.beatTimes(c.S)[0]});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',a.span*(big?.64:.74),big?6:3);
      if(!c.calm)c.fx('snapdial',{a:a,L:0,dur:a.span+.82});
      c.fx('snapdial',{a:a,dur:a.span+.84});
      c.at(a.span*(big?.59:.57),function(){
        var z=c.V.vu[a.target];
        if(!a.end&&z&&!z.gone&&!z.u.veil&&M.visibleCaster(c.V,a))c.sfx(big?'kick':'ready');
      });
    }});
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.2,-.16,0,-1.4,.19,-.16,1,0,.19,.16,0,1.4,-.2,.16]);
  oval(g,0,0,.24,.24,white);g.restore();
}
// 태엽의 톱니와 눈금이 반대로 돈다. 작은 장비에서는 굵은 바늘 하나만 남긴다.
function dial(g,x,y,r,q,hot,tiny){
  place(g,x,y,0,r/16);
  var rim=hot?mint:aqua;
  for(var i=0;i<(tiny?6:12);i++){
    place(g,0,0,i*pi/(tiny?3:6)-q*.5,1);
    rect(g,ink,-3,-18,6,6);rect(g,i%2?gold:white,-2,-17,4,4);g.restore();
  }
  oval(g,0,0,16,16,ink);oval(g,0,0,14,14,gold);oval(g,0,0,12,12,navy);
  if(!tiny){
    for(i=0;i<12;i++){
      place(g,0,0,i*pi/6,1);rect(g,i%3?rim:white,-1,-11,2,i%3?2:4);g.restore();
    }
    poly(g,white,[-1,-1,6,-5,2,2]);
  }
  place(g,0,0,q,1);poly(g,rim,[-2,6,-2,-5,0,-12,2,-5,2,6]);g.restore();
  oval(g,0,0,3,3,red);oval(g,-.4,-.5,1.6,1.6,white);g.restore();
}
function dart(g,x,y,d,r){
  place(g,x,y,d,r);
  poly(g,ink,[2,0,-11,-3,-24,-3,-31,-7,-29,0,-31,7,-24,3,-11,3]);
  poly(g,red,[-13,0,-29,-5,-26,0,-29,5]);
  poly(g,aqua,[0,0,-12,-2,-25,-1,-25,1,-12,2]);
  poly(g,white,[0,0,-12,-2,-24,0]);rect(g,gold,-21,-3,3,6);
  g.restore();
}
// 뒤축의 용두를 당기면 밑창이 벌어진다. 발끝을 세울 때 두 판이 다시 맞닿는다.
function cleat(g,x,y,q,r,load,tiny){
  place(g,x,y,q,r);
  poly(g,ink,[-22,-28,-1,-28,4,-16,12,-9,25,-7,30,-2,30,6,18,10,-23,10]);
  poly(g,wine,[-20,-25,-3,-26,2,-14,11,-7,24,-5,28,-1,28,5,16,7,-21,7]);
  poly(g,red,[-19,-23,-4,-24,1,-13,11,-7,24,-5,28,0,9,2,-2,-5,-19,-7]);
  poly(g,fire,[-18,-23,-4,-24,-1,-19,-11,-20]);
  poly(g,white,[-20,-3,-3,-6,7,-2,20,-3,27,-1,27,2,9,5,-4,0,-20,3]);
  if(!tiny)for(var i=0;i<3;i++){
    place(g,-2+i*4,-18+i*4,-.65,1);
    rect(g,ink,-6,-1,12,4);rect(g,white,-5,-1,10,2);g.restore();
  }
  rect(g,mint,-21,6,40,5+load*6);
  place(g,0,load*6,0,1);
  poly(g,ink,[-24,6,17,6,30,2,29,9,20,12,19,16,13,16,12,13,-11,13,-12,16,-20,16,-21,13,-24,13]);
  poly(g,jade,[-22,8,17,8,28,5,26,8,17,11,-22,11]);g.restore();
  dial(g,-15,-9,8,load*6,true,tiny);g.restore();
}
// 한 장만 구워 회전시킨다. 오각형 가장자리에서 다섯 솔기가 갈라져 공 뒤로 넘어간다.
var skin;
function ball(g,x,y,r,q,d,squash){
  if(!skin){
    skin=document.createElement('canvas');skin.width=skin.height=56;
    var h=skin.getContext('2d');
    for(var j=0;j<56;j++)for(var i=0;i<56;i++){
      var u=i-27.5,v=j-27.5,rho=Math.hypot(u,v);if(rho>28)continue;
      var a=Math.atan2(v,u)+pi,k=a-pi*.4*Math.floor(a/(pi*.4)),p=Math.abs(k-pi*.2);
      var m=rho*cos(p),n=rho*sin(p),seam=rho*sin(pi*.2-p);
      var dark=m<7.8||m>17+n*.48&&n<8-(m-17)*.3;
      var col=rho>26.4?ink:rho>25?mint:dark?m+n>23?slate:ink:
        seam<1&&rho<18||Math.abs(m-17+n*.62)<1?slate:rho>23?jade:rho>20?mint:rho>15?ice:white;
      rect(h,col,i,j,1,1);
    }
  }
  place(g,x,y,d,r/28);g.scale(1-squash,1+squash*.61);
  g.save();g.rotate(q);g.imageSmoothingEnabled=false;g.drawImage(skin,-28,-28);g.restore();
  poly(g,'#408ccb51',[-23,10,-7,17,9,14,19,5,25,-2,24,8,18,17,8,24,-3,26,-14,21]);
  rect(g,white,-16,-17,7,4);rect(g,white,-18,-14,4,4);g.restore();
}
// 손목과 신발은 실제로 느려진 적이 있을 동안만 보인다.
function kit(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,s=still?0:step===1?1:step===2?-1:0,h=M.wrist(a,name,still?'':pose);
  var f=!still&&w.lunge?sat(w.lunge.t):0,k=sin(pi*f),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(a.big){
    if(k&&!M.compact(v))stroke(g,-7,-1,12,-6,10,4*k,jade,white);
    cleat(g,2+s*2+k*4-hit,1-s*.57-3*k-hit,.18*s-k+.55*hit,.21*h.z,k,true);
  }else{
    place(g,h.x+k*2-hit,h.y+s-hit,h.angle+.21*s-.6*hit,1);
    rect(g,ink,-3,-2,8,5);rect(g,blue,-2,-1,6,3);
    dial(g,3,-1,4.4*h.z,still?0:v.gclk*2+f*6,false,true);
    if(k>.06)dart(g,6+8*k,-1,0,.28*k);g.restore();
  }
}
function brake(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=still?0:step===1?1:step===2?-1:0;
  var k=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  g.globalAlpha*=ramp(w.u.st.slow.t/w.snare.full*4);
  place(g,-2+s*1.4-3*k,1-s*.7-2*h,.18*s+.61*k-.64*h,1);
  rect(g,ink,-5,-2,10,4);rect(g,a.big?jade:blue,-4,-1,8,2);
  dial(g,-4,0,3.5,still?0:-w.u.st.slow.t*.9,a.big,true);g.restore();
}
// 손목 위 가늠쇠가 솟으면 손끝과 바늘이 같은 곳을 향한다.
function wrist(g,a,x,y,u,age,small){
  var k=out(u*2),fireAt=ramp((u-.47)/.16),kick=fireAt*(1-ramp(age/.18));
  var cx=a.x-a.s*(16-9*k+6*kick),cy=a.y-19-9*k,ang=Math.atan2(y-cy,Math.abs(x-cx));
  var d=a.s>0?ang:pi-ang,px=cx+cos(d)*11,py=cy+sin(d)*11-6;
  g.save();g.globalAlpha*=1-ramp((age-.04)/.31);
  g.translate(cx,cy);g.scale(a.s,1);g.rotate(ang-.43*(1-k));
  poly(g,ink,[-46,-17,-2,-14,3,-9,33,-9,37,-6,36,-3,24,-2,22,7,16,10,-5,10,-46,16]);
  poly(g,blue,[-44,-15,-7,-12,-7,9,-44,13]);
  poly(g,slate,[-44,6,-10,4,-10,10,-44,13]);
  poly(g,aqua,[-44,-15,-7,-12,-7,-9,-44,-11]);
  poly(g,gold,[2,-7,33,-7,35,-5,22,-4,20,5,13,8,3,7]);
  poly(g,white,[6,-7,33,-7,35,-5,18,-5,12,3,5,3]);
  rect(g,wine,14,-.5,8,1.5);rect(g,wine,12,3,8,1.5);
  if(!small){
    rect(g,ink,-35,-8,18,6);rect(g,slate,-34,-7,16,4);
    for(var j=0;j<3;j++)rect(g,u*7>j?ice:blue,-33+5*j,-7,3,4);
    poly(g,navy,[-44,2,-14,0,-44,7]);
  }
  rect(g,wine,-7,-14,14,27);rect(g,red,-5,-14,10,26);
  place(g,-9,-6,-1.39*k,1);
  poly(g,ink,[0,-3,6,-6,17,-6,23,-3,23,3,15,4,0,3]);
  poly(g,gold,[1,-1,6,-4,17,-4,21,-2,21,1,15,2,1,1]);
  rect(g,aqua,7,-3,9,3);rect(g,white,7,-3,6,1);g.restore();
  dial(g,0,0,13,u*6.28,false,small);g.restore();
  if(u<.57||age>.3)return;
  var t=sat((u-.57)/.43),tx=px+(x-px)*t,ty=py+(y-py)*t;
  g.save();g.globalAlpha*=1-ramp(age/.29);
  stroke(g,px,py,tx,ty,0,10,blue,aqua);stroke(g,px,py,tx,ty,0,4,ice,white);
  dart(g,tx,ty,Math.atan2(y-py,x-px),.72+.44*t);g.restore();
}
function kick(g,a,x,y,u,age,small){
  var load=ramp(u/.43),swing=ramp((u-.42)/.18),f=sat((u-.6)/.4),s=a.s;
  var reach=Math.min(24,Math.abs(x-a.x)*.5);
  var sx=a.x+s*(1-22*load+24*swing-(24-reach)),sy=a.y-12-12*load+13*swing;
  var bx=a.x+s*reach,by=a.y-12,tx=bx+(x-bx)*f,ty=by+(y-by)*f-15*sin(pi*f);
  var d=Math.atan2(y-by,x-bx);
  if(!small&&u>.21&&f<.71){
    var spin=sin(pi*sat((u-.21)/.67));
    place(g,sx,sy,u*4,spin);g.scale(s,1);
    for(var n=0;n<3;n++){
      g.rotate(pi*2/3);
      stroke(g,-35,-6,15,-31,-26,7,pine,mint);
      stroke(g,-26,-15,16,-30,-20,3,jade,white);
      star(g,15,-31,4,n===1?gold:mint);
    }
    g.restore();
  }
  if(f<.8){
    g.save();g.globalAlpha*=1-ramp(f/.8);g.translate(sx,sy);g.scale(s,1);
    g.rotate(.09+load*.91-swing*1.68);
    rect(g,ink,-23,-48,22,33);rect(g,slate,-21,-46,18,30);
    rect(g,ice,-11,-46,8,30);rect(g,mint,-22,-33,20,4);
    if(!small)for(var j=0;j<3;j++){
      var t=(u*3+j/3)%1;
      stroke(g,-39,-12-32*t,12,-13-32*t,18,4*(1-t),jade,mint);
    }
    cleat(g,0,0,0,1.12,load-swing,small);g.restore();
  }
  if(age>.285)return;
  // 맞을 때 잠깐 눌린 공이 앞으로 튀며 원을 되찾은 뒤 되돌아간다.
  var z=ramp((age-.11)/.175),r=11+19*f+5*out(age/.09)-18*z;
  var sx1=tx-10*a.s*z,sy1=ty-22*z;
  g.save();g.globalAlpha*=1-ramp((age-.21)/.075);
  if(f>0&&age<.19){
    stroke(g,bx-18*s,by+7,tx,ty,-27*s,39*f,pine,jade);
    stroke(g,bx-28*s,by+9,tx,ty,-23*s,22*f,gold,white);
    if(!small)for(var i=-1;i<=1;i+=2)stroke(g,bx-17*s,by+i*10,tx,ty,(-20+i*32)*s,6,mint,white);
  }
  ball(g,sx1,sy1,r,u*5+f*7+age*14,d,.13*(1-ramp(age/.064))*f*f*f);
  if(!small)star(g,sx1-.53*r,sy1-.64*r,3+f*4,mint);
  g.restore();
}
// 흩어질 눈금의 수는 실제로 잃은 게이지에서, 바닥의 두 줄은 실제 밀려난 거리에서 읽는다.
function strike(g,a,b,t,small){
  var k=out(t/.24),fade=1-ramp((t-.15)/.54),x=b.x,y=b.y;
  if(!fade)return;
  g.save();g.globalAlpha*=fade;
  if(b.guard)for(var j=-1;j<=1;j+=2)stroke(g,x-9,y-19,x-9,y+19,j*19,4,blue,ice);
  for(var i=0;i<Math.ceil(b.loss/10);i++){
    var q=pi*(1.12+.82*i/8),r=18+k*(14+i%3*8);
    place(g,x+cos(q)*r,y+sin(q)*r+44*t*t,q+t*6,1);
    rect(g,ink,-3,-5,6,10);rect(g,gold,-2,-4,4,8);rect(g,white,-1,-4,3,4);g.restore();
  }
  if(b.hit&&!a.big){
    var split=out(t/.39),size=21+13*split;
    for(i=0;i<4;i++){
      place(g,x,y,i*pi/2+split*.4,1);
      g.translate(split*8,0);
      poly(g,ink,[size-8,-14,size-4,-14,size+3,-5,size+3,5,size-4,14,size-8,14,size-2,5,size-2,-5]);
      poly(g,aqua,[size-7,-13,size-4,-12,size+2,-4,size+2,4,size-4,12,size-7,13,size-1,4,size-1,-4]);
      rect(g,white,size-5,-1,9,2);g.restore();
    }
    if(!small)star(g,x,y,21*(1-ramp(t/.23)),aqua);
  }
  if(b.hit&&a.big)for(i=0;i<(small?6:12);i++){
    q=i*pi/6*(small?2:1);r=14+k*(12+i%4*6);
    place(g,x+cos(q)*r,y+sin(q)*r,q,1-ramp(t/.58));
    poly(g,jade,[-11,0,3,-5,14,0,3,5]);
    poly(g,mint,[-7,0,3,-4,20,0,3,2]);
    poly(g,white,[-6,0,2,-2,14,0]);g.restore();
  }
  g.restore();
}
function shadow(g,a,x,y,u,age,small){
  var t=out(u*2.8),v=out(age/.22);
  if(age>.36)return;
  place(g,x,y+9,0,.61+.39*t);g.globalAlpha*=.91*(1-ramp(age/.36));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(v*13,2*v);g.rotate(s*.03+.23*v);
    poly(g,ink,[-1,0,26,3,22,-20,13,-29,17,-46,9,-60,-1,-62]);
    poly(g,navy,[0,-62,10,-61,19,-44,14,-32,15,-45,8,-58]);
    poly(g,slate,[6,-28,27,-34,19,-18,25,-8,14,-15,18,-26]);
    poly(g,white,[2,-40,13,-46,11,-39,4,-37]);rect(g,red,6,-41,3,3);
    if(!small){
      poly(g,a.big?mint:aqua,[0,-62,11,-61,19,-44,9,-58]);
      poly(g,slate,[2,-54,11,-50,9,-56]);
      poly(g,navy,[0,-32,10,-35,4,-28,3,-26]);
      poly(g,gold,[9,-17,13,-16,10,-12,7,-14]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('snapdial',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end,w=v.vu[a.target];
  if(p.t>=p.dur||!M.visibleCaster(v,a)||!w||w.gone||w.u.veil)return;
  var age=b?v.gclk-b.at:0,u=b?1:sat((v.gclk-a.at)/a.span),small=M.compactCast(v);
  var x=b?b.x:w.x*16+8,y=b?b.y:w.y*16+4;
  if(v.calmN){
    if(p.L&&age<.34){
      if(a.big)ball(g,a.x+12*a.s,a.y-20,16,.4,0,0);
      else dial(g,a.x,a.y-21,14,1,false,true);
    }
    return;
  }
  if(!p.L){
    shadow(g,a,x,y,u,age,small);
    if(b&&(b.dx||b.dy)&&age<.74){
      var k=out(age/.22),z=1-ramp((age-.21)/.53);
      for(var s=-1;s<=1;s+=2){
        var xx=x+Math.sign(b.dy)*5*s,yy=y+9+Math.sign(b.dx)*5*s;
        stroke(g,xx,yy,xx+b.dx*k,yy+b.dy*k,s*3,z*7,ink,mint);
      }
    }
    return;
  }
  if(b)strike(g,a,b,age,small);
  else if(!a.big&&!small){
    var r=35-15*ramp(u/.73);
    for(var j=0;j<12;j++){
      place(g,x,y,j*pi/6+1.57*(1-out(u*1.6)),1);
      rect(g,ink,r-2,-1.5,6,3);
      rect(g,j%3?ice:gold,r-1,-1,4,2);g.restore();
    }
  }
  if(a.big)kick(g,a,x,y,u,age,small);else wrist(g,a,x,y,u,age,small);
}});
// 맞은 뒤 한 번 높이 튀고 발등에서 낮게 튀어 내린다. 새 타격이나 밀림은 없다.
M.solo.gonan={floor:0,delay:.205,span:.77,
  scene:function(g,p){
    var a=p.snapdial,z=a&&a.source;
    if(!z||a.end||a.cut||z.gone||z.u.dead||z.u.veil||!a.mark||a.mark.gone||a.mark.u.veil||!p.targets.length)return;
    var t=p.h,r=(a.big?34:41)-17*out(t*1.6);
    for(var j=0;j<4;j++){
      place(g,p.tx,p.ty-4,pi*.5*j+1.57*(1-out(t*1.6)),1);
      poly(g,ink,[r-5,0,r+3,-5,r+3,5]);
      poly(g,a.big?mint:red,[r-4,0,r+2,-3,r+2,3]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.snapdial,b=a&&a.end;
    if(!b||!b.hit||M.compactCast(v))return;
    var w=M.visibleCaster(v,a),z=v.vu[b.id];if(!w||!z||z.gone||z.u.veil)return;
    var f=out(t/.81),h=t<.7?sin(t*pi/.7)*31:sin((t-.7)*pi/.3)*9;
    var x=b.x-10*a.s+(w.x*16+8+16*a.s-b.x+10*a.s)*f,y=b.y-21+(w.y*16+25-b.y)*f-h;
    stroke(g,x+17*a.s,y-8,x,y,3,4,pine,mint);
    ball(g,x,y,17-10*f,-t*12*a.s,0,0);
    if(t>.6)star(g,x,y+8,7*sin((t-.6)*pi/.4),gold);
  }
};
})(DS);
