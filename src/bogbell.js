// 늪에서 뽑아 든 부들 두 자루. 각성하면 자루 끝에 양파가 자라 고함에 껍질이 날아간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#20152c',mud='#582834',clay='#ae5233',amber='#f8942d',gold='#ffda38',light='#fff680',
    moss='#124732',fern='#379335',leaf='#96e738',lime='#e6ff68',snow='#fffeed',
    wine='#761554',plum='#bf3081',rose='#ff67a3',pink='#ffbfea';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.bogbell,v=c.V,e=ev[i];
  if(a.cut||a.end||e.qid!==c.qid||e.sk!==c.e.sk||e.id!==a.id)return;
  var b=M.readFall(c,ev,i,null,a.big&&boot);
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  if(e.last){
    // 벽에 막힌 칸에는 끌려간 자국을 내지 않는다. 직전 발과 밀려날 발을 잇는다.
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];
      if(h.t!=='knock'||h.pull||e.ids.indexOf(h.id)<0||!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
      if(h.x!==w.tx||h.y!==w.ty)
        a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
    M.wearLinked(c,a.slow,'snare',grip);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('shout').sfx('fireRoar');
    if(b.hits.length)c.shake(a.big?.45:.32).stop(a.big?.09:.07);
    if(v.calmN)return;
    M.windup(c,'hop',.24,5);
    c.light(e.from[0],e.from[1],44,lime,.66,.45);
    if(!M.compactCast(v))c.flash(leaf,a.big?.09:.06);
  }else if(e.t==='beat'){
    c.boom('quakeHit');
    if(b.hits.length)c.shake(.19);
    M.windup(c,'hop',a.big?.41:.19,5);
  }else if(b.hits.length)c.sfx('water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shrek',big),{guest:'shrek',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'고함으로 양파 껍질을 날려 발목 감기':'부들로 늪을 두드려 진흙 파도 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.51).castPose(big?pink:leaf).sfx('water');
      var B=c.S.beats,a=M.bindCast(c,'bogbell',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        x:c.ux*16+8,y:c.uy*16+8,taps:[],slow:[],push:[],beats:B,hitType:c.u.dtype||'phys'});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      a.shadow={go:B[B.length-1],st:B.slice(0,-1),sz:big?.68:.66,dur:c.e.dur+.72};
      a.ridge={r:big?74:56,h:big?32:24,n:13,dur:big?1.04:.89};
      M.windup(c,'hop',B[0],5);
      if(!c.calm)c.fx('bogbell',{a:a,L:0,dur:c.e.dur+1.08});
      c.fx('bogbell',{a:a,dur:c.e.dur+.97});
    }
  });
});
// 부들 줄기의 잎과 마디. 각성 뒤에도 이 손잡이에 작은 양파가 남는다.
function stem(g,small){
  box(g,ink,-4,-30,8,39);box(g,moss,-2,-28,5,36);box(g,leaf,-2,-28,2,36);
  box(g,ink,-5,4,10,6);box(g,amber,-4,5,8,4);box(g,light,-3,5,5,2);
  poly(g,ink,[-2,-8,-10,-10,-13,-23,-7,-19,-4,-15,2,-14,8,-23,15,-26,11,-13,2,-7]);
  poly(g,fern,[-2,-10,-8,-12,-11,-20,-7,-17,-4,-13,2,-12,9,-22,13,-23,10,-15,2,-9]);
  poly(g,lime,[1,-10,10,-21,8,-15]);box(g,gold,-4,-9,9,3);
  if(!small)box(g,snow,-4,-9,3,2);
}
function reed(g,small){
  stem(g,small);
  box(g,ink,-2,-55,4,12);box(g,lime,-1,-54,2,7);
  poly(g,ink,[-5,-50,5,-50,5,-47,9,-47,9,-27,5,-27,5,-23,-5,-23,-5,-26,-9,-26,-9,-47,-5,-47]);
  box(g,mud,-7,-45,14,17);box(g,clay,-4,-48,9,23);
  box(g,amber,-6,-44,8,15);box(g,gold,-6,-43,4,12);box(g,light,-5,-42,2,5);
  if(!small)for(var i=0;i<4;i++)box(g,i%2?amber:mud,1+i%2*2,-43+i*4,2,2);
}
// 양쪽 껍질이 심에서 따로 들린다. 떨어진 껍질도 같은 결을 쓴다.
function peel(g,c,h){
  poly(g,ink,[0,-22,5,-15,14,-10,18,-4,18,6,14,12,8,16,-2,16,5,9,7,2,6,-7]);
  poly(g,c,[4,-15,13,-9,16,-4,16,6,12,12,7,14,2,14,7,9,9,2,8,-7]);
  poly(g,h,[5,-14,13,-8,15,-4,15,3,12,-5,7,-8]);
  box(g,h,11,6,3,3);
}
function onion(g,q,small){
  poly(g,ink,[-3,-11,-5,-19,-13,-29,-4,-27,-1,-23,3,-32,9,-34,5,-15,2,-10]);
  poly(g,leaf,[-1,-12,-4,-20,-9,-27,-5,-25,0,-20,4,-31,7,-32,3,-14]);
  poly(g,ink,[-2,-22,2,-22,6,-13,12,-7,13,5,9,13,4,17,-4,17,-10,13,-14,5,-12,-7,-6,-13]);
  poly(g,pink,[-1,-21,1,-21,5,-12,11,-7,12,4,8,12,3,15,-4,15,-9,11,-12,4,-11,-6,-5,-12]);
  poly(g,snow,[-1,-17,5,-6,5,6,2,14,-3,14,-6,5,-5,-7]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*4*q,2*q,.23*s*q,1);g.scale(s,1);
    peel(g,s<0?rose:plum,s<0?snow:pink);
    if(!small)poly(g,wine,[6,-10,11,-4,12,4,9,10,10,-2]);
    g.restore();
  }
  box(g,gold,-4,16,8,2);box(g,light,-1,18,3,2);
}
// 진흙 가장자리가 말려 올라가며 황토색 거품을 밖으로 던진다.
function crest(g,q,small){
  poly(g,ink,[-29,1,-20,-5,-16,-14,-13,-11,-4,-24,7,-27,14,-23,13,-16,7,-14,9,-9,18,-12,16,-4,24,0,9,5,-11,4]);
  poly(g,clay,[-25,1,-18,-4,-15,-11,-12,-8,-4,-22,7,-25,12,-22,11,-18,5,-16,8,-7,16,-10,14,-4,20,0,8,3,-10,2]);
  poly(g,amber,[-23,1,-13,-4,-5,-19,6,-23,10,-21,10,-18,4,-17,1,-13,5,-5,12,-6,9,-1]);
  poly(g,lime,[-18,0,-7,-13,-4,-20,6,-23,10,-21,4,-21,-2,-17,-5,-10]);
  if(!small){
    box(g,light,-1,-20,5,3);box(g,gold,10+7*q,-28-6*q,4,4);
    box(g,amber,-9,-25-4*q,3,3);box(g,leaf,16+8*q,-16,3,4);
  }
}
// 뒤집힌 잎은 밀려오는 파도에 한 번 들썩인 뒤 사라진다.
function lily(g,x,y,q,sign){
  place(g,x,y-4*q,sign*q*.38,.8+.19*q);g.scale(sign,1);
  poly(g,ink,[-14,0,-10,-5,6,-6,12,-4,14,0,7,5,-6,5,-6,3,-11,3]);
  poly(g,fern,[-12,0,-9,-4,5,-5,11,-3,12,0,6,3,-5,4,-2,0,-9,2]);
  poly(g,leaf,[-11,0,-7,-3,4,-4,8,-3,-3,-2]);
  poly(g,wine,[-6,-5,-2,-4,0,-10,3,-5,7,-6,3,1,-2,1]);
  poly(g,pink,[-5,-4,0,-2,0,-8,3,-3,6,-5,2,0,-1,0]);
  box(g,light,0,-3,3,2);g.restore();
}
function mire(g,a,t,d,n,small){
  var k=(a.big?1.19:1.08)*(.43+.57*out(t/.21)),away=a.end?ramp((d-.41)/.51):0,s;
  place(g,0,6,0,k);g.globalAlpha*=1-away;
  oval(g,0,0,43,20,ink);oval(g,0,0,42,18,mud);oval(g,0,0,37,16,clay);oval(g,0,0,35,15,moss);
  if(!small)for(var i=0;i<7;i++){
    var u=(t*1.65+i*.39)%1,x=cos(i*1.96+t*.7)*37,y=sin(i*1.96+t*.7)*16;
    var r=2+u*3;
    oval(g,x,y-u*6,r,r,fern);box(g,lime,x-2,y-u*6-2,2,2);
  }
  var f=a.end?.49:.26,q=out(d/f);
  if(!small)for(s=-1;s<=1;s+=2)lily(g,(23+q*6)*s,16+(a.end?8*q:0),sin(q*pi),s);
  if(n&&d<f*1.65)for(s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var height=1-ramp((d-f*.48)/f);
    var z=a.end?a.big?1.36:1.12:a.big?.82:s===(n===1?1:-1)?.88:.45;
    place(g,12+q*(a.end?42:27),8+10*q,.15*q,z);
    g.scale(1,height);crest(g,q,small);g.restore();g.restore();
  }
  g.restore();
}
// 두 자루가 번갈아 내려온 뒤 함께 솟는다. 끝이 닿을 때만 흙이 튄다.
function pair(g,a,t,d,small){
  var B=a.beats,fade=a.end?ramp(d/.4):0;if(fade>=1)return;
  for(var i=0;i<2;i++){
    var start=i?B[0]:0,q=ramp((t-start)/(B[i]-start)),lift=out((t-B[i])/.2);
    var angle=.44+1.29*q-1.11*lift-.67*fade;
    place(g,i?-5:5,-3,0,(.74+.31*out(t/.09))*(1-.38*fade));g.scale(i?-1:1,1);
    g.globalAlpha*=1-fade;
    if(!small&&q&&lift<1){
      stroke(g,10,-47,50,6,-31,11*(1-lift),fern,lime);
      stroke(g,11,-42,43,3,-23,5*(1-lift),gold,snow);
    }
    g.rotate(angle);reed(g,small);g.restore();
  }
}
// 세 차례 휘두를 때마다 양파가 벌어지고, 마지막 고함에 하얀 속이 터져 나온다.
function bloom(g,a,t,d,n,small){
  var lift=.55+.45*out(t/.32),pop=a.end?out(d/.55):0;
  if(pop===1)return;
  var j=n?sin(pi*sat(d/.226)):0,swing=0;
  for(var i=0;i<a.beats.length-1;i++){
    var time=t-a.beats[i];
    swing+=ramp(1+time/.21)*(1-ramp(time/.26));
  }
  var x=26+6*sin(t*5),y=9-4*j;
  place(g,x,y,.23+1.25*swing,lift);
  if(!small&&swing>.04){
    stroke(g,-33,-26,11,-48,-22,12*swing,plum,pink);
    stroke(g,-41,-14,12,-38,-24,6*swing,fern,lime);
  }
  g.globalAlpha*=1-pop;stem(g,small);
  place(g,0,-32,-.43*swing,1.07+.46*ramp(t/1.38)+.13*j+pop*.43);
  onion(g,.18+j*.68+swing*1.1+pop*4,small);g.restore();g.restore();
}
// 발목으로 날아가는 속껍질과 달리 맨 바깥 두 겹은 빈 곳에서도 터진다.
function split(g,d){
  for(var i=0;i<2;i++){
    var k=sat((d-i*.12)/.64);if(k<=0||k>=1)continue;
    var q=out(k);
    for(var s=-1;s<=1;s+=2){
      place(g,31+s*q*39-q*25,-25-14*sin(k*pi)+34*k*k,s*k*3.6,(1-.5*k)*(i?1.16:1.52));
      g.scale(s,1);g.globalAlpha*=1-k*k;
      peel(g,i?pink:plum,i?snow:rose);g.restore();
    }
  }
}
// 고함의 앞면은 톱니처럼 꺾인다. 두 번째 겹은 중간을 비워 적의 밀림을 보인다.
function roar(g,a,d,small){
  var fade=1-ramp((d-.3)/.49);if(fade<=0)return;
  for(var s=-1;s<=1;s+=2){
    place(g,0,-4,0,1);g.scale(s,1);g.globalAlpha*=fade;
    var q=out(d/.47),z=a.big?1.21:.96;
    place(g,6+34*q,0,0,z*(.57+.53*q));
    poly(g,ink,[-10,-40,10,-30,11,-21,22,-18,19,-11,29,-4,23,1,27,10,17,12,15,21,3,21,-6,30,-2,16,10,14,8,5,15,1,11,-8,13,-14,4,-16,4,-26]);
    poly(g,fern,[-7,-38,9,-29,10,-20,20,-17,17,-10,26,-4,21,1,25,9,16,11,14,19,2,20,-4,27,0,17,11,15,10,6,17,1,13,-8,15,-15,5,-17,5,-27]);
    poly(g,lime,[-6,-37,8,-29,9,-19,19,-17,16,-10,25,-4,20,1,24,8,15,10,13,18,2,19,-3,25,0,18,12,16,11,7,18,1,14,-8,16,-16,6,-18,6,-27]);
    poly(g,snow,[9,-19,19,-17,16,-10,25,-4,20,1,24,8,16,10,22,7,18,1,22,-4,15,-9,17,-16]);
    if(a.big){
      poly(g,wine,[-26,-26,-11,-18,-13,-12,-4,-7,-10,1,-6,8,-22,18,-15,5,-19,-3,-13,-8]);
      poly(g,rose,[-24,-24,-13,-17,-15,-12,-6,-7,-12,1,-8,7,-20,15,-13,5,-17,-3,-11,-8]);
      poly(g,snow,[-21,-21,-16,-16,-16,-12,-8,-7,-14,0,-15,-3,-10,-7,-14,-10]);
    }
    if(!small){
      stroke(g,-33,-15,6,-6,-11,7,fern,lime);
      stroke(g,-32,5,3,0,13,5,gold,light);
      box(g,snow,22,-22,4,4);
    }
    g.restore();g.restore();
  }
}
function impacts(g,a,b,d,v){
  var k=1-ramp(d/(a.end?.25:.15));if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+8,(i+a.taps.length)*2.43,k*(a.end?1.22:.83));
    poly(g,a.big?plum:clay,[0,-11,4,-3,9,0,3,4,0,10,-2,3,-10,0,-3,-3]);
    poly(g,a.big?pink:light,[-1,-8,2,-2,8,0,1,2,0,8,-2,2,-8,0,-2,-2]);
    box(g,snow,-2,-2,4,4);g.restore();
  }
}
X.kind('bogbell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var d=b?v.gclk-b.at:0,t=v.gclk-a.at;
  if(p.L){
    if(still){
      if(a.end&&d>.25)return;
      place(g,a.x+25*a.s,a.y,-.28*a.s,.65);
      if(a.big){stem(g,true);g.translate(0,-31);onion(g,0,true);}else reed(g,true);
      g.restore();
    }else if(b)impacts(g,a,b,d,v);
    return;
  }
  if(still||a.end&&d>.96)return;
  var sh=a.shadow;
  if(!small&&t<sh.dur){
    var top=a.y-v.cam.y,room=Math.max(0,top-72);
    g.save();X.KINDS.sh_ogre.draw(g,sh,t/sh.dur,time,v,a.x-(a.big?21*a.s:0),a.y-Math.min(15,room+5));g.restore();
  }
  place(g,a.x,a.y,0,1);g.scale(a.s,1);mire(g,a,t,d,n,small);g.restore();
  if(a.end&&!small&&d<a.ridge.dur){
    g.save();X.KINDS.sh_wave.draw(g,a.ridge,d/a.ridge.dur,time,v,a.x,a.y);g.restore();
  }
  if(a.end)for(var i=0;i<a.push.length;i++){
    var h=a.push[i],z=v.vu[h.id];if(!z||z.gone||z.u.veil)continue;
    var q=out(d/.23),fade=1-ramp((d-.32)/.59);
    stroke(g,h.x,h.y,h.x+q*h.dx,h.y+q*h.dy,4,10*fade,mud,a.big?pink:amber);
    stroke(g,h.x,h.y,h.x+q*h.dx,h.y+q*h.dy,-4,6*fade,fern,lime);
  }
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  if(a.big)bloom(g,a,t,d,n,small);else pair(g,a,t,d,small);
  if(a.end){
    if(a.big&&!small)split(g,d);
    roar(g,a,d,small);
  }
  g.restore();
}});
M.solo.shrek={floor:0,delay:.02,span:1.05,
  scene:function(g,p){
    var a=p.bogbell,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.u.veil||w.gone)return;
    var side=(a.taps.length%2?1:-1)*a.s;
    stroke(g,p.x+side*9,p.y,p.x+side*47,p.y-26,-24*side,9,a.big?plum:fern,a.big?pink:lime);
  },
  draw:function(g,p,t,v){
    var a=p.bogbell;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 양파가 터진 곳부터 적이 밀려간 곳까지 이어진다. 정화하면 날아가던 겹도 거둔다.
    for(var i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var q=sat((t-.04*(i%4))/.83),u=4*q*(1-q),s=i%2?1:-1;if(q===1)continue;
      var x=a.x+34*a.s,y=a.y-26;
      x+=(w.x*16+8-x)*q+u*s*30;y+=(w.y*16+14-y)*q-u*(8+i%3*6);
      place(g,x,y,q*5*s,(1-q)*(.62+.53*u));g.scale(s,1);peel(g,rose,pink);g.restore();
    }
  }
};
function motion(w,v,step){
  return {walk:v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    swing:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hurt:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function boot(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),left=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.swing,-1-m.hurt,.19*m.walk+.32*m.hurt,.8+.2*left);
  stroke(g,-7,-m.walk,7,1,4,6,wine,pink);
  stroke(g,7,-m.walk,-6,0,-3,4,rose,snow);
  place(g,-5,-m.walk,-.62-.51*m.swing+.3*m.walk,.21);peel(g,rose,pink);g.restore();g.restore();
}
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),m=motion(w,v,step),angle=.39+.22*m.walk-.6*m.hurt;
  if(m.swing)angle+=m.swing*(1.26+Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1)));
  place(g,h.x,h.y+.43*m.walk,h.angle+angle,h.z*(.26+.058*m.swing));
  if(m.swing&&!M.compact(v))stroke(g,-38,-8,5,-43,-31,14*m.swing,plum,pink);
  stem(g,true);g.translate(0,-30);onion(g,.58*m.swing,true);g.restore();
}
})(DS);
