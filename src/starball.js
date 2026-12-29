// 공 세 개를 번갈아 찬다. 각성하면 줄무늬 천막의 막을 걷고 마지막 공을 큰 별로 터뜨린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#221232',wine='#681336',berry='#b41044',red='#ff3454',pink='#ff9ab7',cream='#fff2da',
    plum='#582067',blue='#1964d0',sky='#45e1ff',ice='#c9fffb',gold='#ffcd26',orange='#ff7527',white='#fffef1';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.starball,v=c.V,e=ev[i];
  if(a.cut||a.end||e.qid!==c.qid||e.sk!==c.e.sk||e.id!==a.id)return;
  var b=M.readFall(c,ev,i,null,a.big&&band);
  // 여진은 시전자가 자리를 떠나도 처음 발을 디딘 칸에서 일어난다.
  if(!a.big){a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;}
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      if(h.t==='gauge'&&h.v>0&&h.by===a.id&&w.u.side===c.u.side)a.cheer.push(h.id);
      if(h.t==='knock'&&!h.pull&&e.ids.indexOf(h.id)>=0&&w.u.side!==c.u.side&&(h.x!==w.tx||h.y!==w.ty))
        a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
    M.wearLinked(c,a.slow,'snare',juggle);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('kick').sfx(a.big?'win':'buff');
    if(b.hits.length)c.shake(a.big?.45:.32).stop(a.big?.09:.07);
    if(v.calmN)return;
    c.light((a.x-8)/16,(a.y-8)/16,44,gold,.77,.38);
    if(!M.compactCast(v))c.flash(cream,a.big?.09:.06);
  }else if(e.t==='beat'){
    c.boom('kick');
    if(b.hits.length)c.shake(.18).stop(.03);
    if(!a.big)M.windup(c,'hop',.28,6);
  }else if(b.hits.length)c.sfx('swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ttochi',big),{guest:'ttochi',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'천막을 열고 공을 차서 큰 별 터뜨리기':'공 세 개를 번갈아 차서 날리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(big?gold:red).sfx('ready');
      var B=c.S.beats,a=M.bindCast(c,'starball',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        x:c.ux*16+8,y:c.uy*16+8,taps:[],slow:[],push:[],cheer:[],beats:B});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'hop',B[0],6);
      if(big)c.sfx('coinLand');
      if(!c.calm)c.fx('starball',{a:a,L:0,dur:c.e.dur+1.08});
      c.fx('starball',{a:a,dur:c.e.dur+.97});
    }
  });
});
function star(g,r,c,h){
  var pts=[0,-20,6,-7,20,-6,10,4,13,17,0,11,-13,17,-10,4,-20,-6,-6,-7];
  place(g,0,0,0,r/20);poly(g,ink,pts);g.scale(.9,.9);poly(g,c,pts);
  poly(g,h,[0,-17,5,-6,16,-5,8,3,10,14,0,9,-11,14,-8,3,-17,-5,-5,-6]);
  poly(g,white,[0,-11,3,-4,10,-3,5,2,6,8,0,5,-7,8,-5,2,-11,-3,-3,-4]);g.restore();
}
var stripe=[red,sky,gold],shade=[wine,blue,berry];
function ball(g,i,small){
  var c=stripe[i],h=shade[i];
  oval(g,0,0,16,16,ink);oval(g,0,0,14,14,h);oval(g,-1,-2,13,12,c);
  poly(g,cream,[-13,-6,-9,-11,9,-11,13,-6,9,-7,-9,-7]);
  poly(g,cream,[-13,6,-10,10,9,10,13,6,9,7,-10,7]);
  star(g,9,h,gold);if(!small)box(g,white,-10,-9,4,4);
}
// 줄무늬 지붕이 펴지면 매듭이 양끝으로 달리며 문을 연다. 교차하는 조명은 공을 따른다.
function tent(g,t,fade,small){
  place(g,0,3,0,1);g.scale(.65+.35*out(t/.24),.3+.7*out(t/.26));g.globalAlpha*=1-fade;
  var j,s,k=out((t-.12)/.45)*(1-fade);
  poly(g,ink,[-64,-36,0,-68,64,-36,64,2,-64,2]);
  box(g,plum,-60,-35,120,35);
  for(s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var x=6+37*k;
    poly(g,wine,[2,-36,62,-36,62,3,x-6,3,x,-10]);
    poly(g,red,[6,-36,60,-36,60,1,x-3,1,x+3,-10]);
    poly(g,cream,[20,-36,34,-36,x+10,-10,x+9,1,x+4,1,x+6,-10]);
    poly(g,berry,[42,-36,55,-36,53,-10,58,0,x+12,0,x+12,-10]);
    box(g,gold,x-3,-12,66-x,4);place(g,x,-10,0,1);star(g,8,orange,gold);g.restore();g.restore();
  }
  poly(g,ink,[-74,-31,-74,-35,-14,-66,14,-66,74,-35,74,-31]);
  for(j=0;j<9;j++){
    var u=j*16-72,v=j*3-13.5,c=j%2?cream:red;
    poly(g,c,[v,-64,v+3,-64,u+16,-34,u+16,-30,u+12,-27,u+4,-27,u,-30,u,-34]);
    box(g,j%2?pink:berry,u,-34,16,4);
    if(!small)box(g,(Math.floor(t*11)+j)%3?gold:white,u+6,-34,4,4);
  }
  place(g,0,-47,.2*sin(t*6),1);star(g,17,orange,gold);g.restore();
  if(!small)for(s=-1;s<=1;s+=2){
    var q=sin(t*5)*37*s;
    g.save();g.globalAlpha*=.22;poly(g,cream,[s*73,-45,q+30,21,q-30,21,s*65,-48]);g.restore();
    place(g,s*67,-42,.22*s,1);star(g,10,orange,gold);g.restore();
  }
  g.restore();
}
// 공을 따라 휘는 두 줄. 첫 타에 발이 나가고 다음 타에는 튕긴 공이 별을 뿌린다.
function kick(g,a,t,i,small){
  var edge=a.beats[i],last=i===a.beats.length-1,step=i?edge-a.beats[i-1]:edge;
  var q=(t-edge+step)/step,late=t-edge;
  if(q<0||late>(last?.46:.16))return;
  var thrust=out(q*1.8-.12),lift=ramp(q*1.6-.63),fade=ramp(late/(last?.44:.16));
  var side=last?1:[-1,1,-1][i],rot=last?-.09:[-.17,-.32,.47][i],c=last?2:i%3;
  var len=16+(last?45:33)*thrust;
  place(g,0,-5,0,1);g.scale(side,1);g.globalAlpha*=1-fade;
  g.rotate(rot+.58*(1-thrust)-.23*lift);
  if(!small){
    stroke(g,-4,17,len+9,-3,20,14,shade[c],stripe[c]);
    stroke(g,-2,13,len+14,-6,17,4,gold,white);
  }
  X.KINDS.tto_leg.draw(g,{len:len,bend:1-thrust});
  if(!last||!a.end){
    place(g,len+16+lift*(last?3:8),-28*(1-thrust)-6*lift+4,q*5,(last?1.17:1)*(.84+.16*thrust));
    ball(g,c,small);g.restore();
  }
  g.restore();
}
function track(g,a,t,d,small){
  var fade=a.end?ramp((d-.24)/.51):0;
  if(a.big)tent(g,t,fade,small);
  place(g,0,9,0,.35+.65*out(t/.18));g.globalAlpha*=1-fade;
  oval(g,0,0,58,25,ink);oval(g,0,-2,56,24,berry);oval(g,0,-4,55,23,gold);
  oval(g,0,-4,52,21,plum);oval(g,0,-3,47,18,wine);
  if(!small)for(var j=0;j<20;j++){
    var phase=j*pi/10+.3*t;
    box(g,j%2?cream:gold,51*cos(phase)-2,20*sin(phase)-5,4,3);
  }
  g.restore();
  // 다음에 찰 공들은 발끝까지 차례로 내려온다.
  for(var i=0;i<a.beats.length;i++){
    var wait=(a.beats[i-1]||0)-t;
    if(wait>0&&i<3){
      var side=i===1?1:a.big?-1:1,rot=.58+(i===1?-.32:a.big?.47:-.09),how=ramp(wait/.21);
      var tx=32*cos(rot)+24*sin(rot),ty=32*sin(rot)-24*cos(rot);
      var x=tx+(i===1?17:10)*how,y=ty-(i===1?19:37)*how-9*Math.abs(sin(wait*6));
      if(i===2)x-=how*32;
      place(g,side*x,y-5,wait*7,.84);
      ball(g,i,small);g.restore();
    }
    kick(g,a,t,i,small);
  }
}
// 마지막 별이 발끝에서 떨어질 때 조각들이 옆으로 터지며 바닥을 쓸어 간다.
function burst(g,a,d,small){
  var q=out(d/.36),fade=ramp((d-.32)/.55);if(fade>=1)return;
  place(g,0,0,0,1);g.globalAlpha*=1-fade;
  var r=50;
  if(!a.big){
    // 돌아온 두 공은 포물선을 그리며 갈라지고 마지막 공은 발등을 타고 위로 튄다.
    for(var i=0;i<3;i++){
      var x=22+(i===0?-91:i===1?-61:42)*q,y=-4+(i===1?-27:12)*q-13*sin(q*pi);
      stroke(g,17,4,x,y,29-i*24,14,shade[i],stripe[i]);
      place(g,x,y,i+q*8,1.19-.19*q);
      ball(g,i,small);g.restore();
    }
    if(!small)for(i=0;i<9;i++){
      var rot=pi*2*i/9;
      place(g,(31+48*q)*cos(rot),(11+28*q)*sin(rot),rot+q,1);
      poly(g,plum,[-9,1,-4,-4,5,-5,12,-2,6,3,0,4,-5,2]);
      poly(g,i%3?cream:pink,[-8,1,-3,-3,6,-4,10,-2,5,2,0,3,-3,1,4,-1]);
      g.restore();
    }
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    stroke(g,1,11,12+64*q,0,42,15,berry,red);
    stroke(g,2,8,18+60*q,-1,34,7,gold,white);
    if(!a.big){g.restore();continue;}
    var n=small?2:6;
    for(var i=0;i<n;i++){
      var k=i/(n-1),b=(k-.5)*2;
      place(g,21+q*(63-28*b*b),b*42*q-4,i+b*d*9,1);
      star(g,(i%2?9:14)*(1-.36*q),shade[i%3],stripe[i%3]);g.restore();
    }
    g.restore();
  }
  if(a.big){
    place(g,64-22*q,-17+9*q,.77*(1-q)-.24*fade,1);
    star(g,r*(.46+.6*q),berry,orange);star(g,r*(.36+.51*q),orange,gold);g.restore();
  }
  g.restore();
}
function hits(g,a,b,d,v){
  var k=1-ramp(d/(a.end?.22:.15));if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var c=(a.taps.length-1)%3;
    place(g,w.x*16+8,w.y*16+8,i+k*2,k);
    star(g,a.end?10:8,shade[c],stripe[c]);g.restore();
  }
}
X.kind('starball',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),b=a.taps[a.taps.length-1],d=b?v.gclk-b.at:0;
  if(p.L){
    if(still){
      if(a.end&&d>.25)return;
      place(g,a.x+a.s*26,a.y-8,0,.8);
      if(a.big)star(g,21,orange,gold);else ball(g,0,true);
      g.restore();
    }else if(b)hits(g,a,b,d,v);
    return;
  }
  if(still||a.end&&d>.95)return;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  track(g,a,v.gclk-a.at,d,small);
  if(a.end)burst(g,a,d,small);
  g.restore();
  if(!a.end||small)return;
  for(var i=0;i<a.push.length;i++){
    var h=a.push[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var q=out(d/.24),z=1-ramp((d-.23)/.55);
    if(z>0)stroke(g,h.x,h.y,h.x+q*h.dx,h.y+q*h.dy,6,7*z,red,gold);
  }
  // 게이지가 오른 아군에게만 작은 별이 솟는다.
  for(i=0;i<a.cheer.length;i++){
    w=v.vu[a.cheer[i]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var u=out(d/.89);if(u>=1)break;
    place(g,w.x*16+13,w.y*16+8-17*u,.3-u,1-u*u);star(g,8,blue,sky);g.restore();
  }
}});
M.solo.ttochi={floor:0,delay:.02,span:1.05,
  scene:function(g,p){
    var a=p.starball,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.u.veil||w.gone)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*52,a.y-26,a.x+s*26,a.y+20,27*s,6,berry,gold);
  },
  draw:function(g,p,t,v){
    var a=p.starball;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var q=sat((t-i%3*.04)/.88);if(q>=1)continue;
      var x=a.x+42*a.s,y=a.y-8;
      x+=(w.x*16+8-x)*q;y+=(w.y*16+14-y)*q-19*sin(q*pi);
      place(g,x,y,q*6,1-q*q);star(g,8,blue,ice);g.restore();
    }
  }
};
function motion(w,v,step){
  return {walk:v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    swing:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hurt:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function band(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),left=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.swing,-1-m.hurt,.21*m.walk-.3*m.hurt,.85+.15*left);
  stroke(g,-8,-m.walk,7,0,4,6,berry,pink);
  stroke(g,7,-m.walk,-7,0,-4,4,wine,red);
  place(g,-5-m.swing,0,-.3+m.walk,1);star(g,4,orange,gold);g.restore();g.restore();
}
// 각성 뒤에는 발밑에서 튀긴 공을 평타 방향으로 차낸다.
function juggle(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var m=motion(w,v,step),z=m.swing,k=0;
  if(z)k=Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1));
  place(g,1,-4-m.hurt,m.hurt*.48+k*z,1);
  if(z&&!M.compact(v))stroke(g,1,4,9+6*z,0,6,4*z,berry,gold);
  place(g,6+7*z+m.walk,1-4*m.walk-2*z,2*m.walk+4*z+m.hurt,.34+.09*z);
  ball(g,2,true);g.restore();g.restore();
}
})(DS);
