// 안경을 올리면 빛이 유리 너머로 곧게 뻗는다. 벗은 안경은 위아래 두 거울로 펼쳐졌다가 손에 접힌다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#190f29',navy='#212257',steel='#606297',ice='#95edff',copper='#983025',brass='#ed8424',
    gold='#ffca29',sun='#fff29e',white='#fffef9',wine='#760939',ruby='#dd002d',red='#ff2337',pink='#ff93a1';
function read(c,ev,i){
  var v=c.V,a=c.garnet,b=M.readBreach(c,ev,i,split,grip);
  if(!b)return;
  // 한 줄을 두 차례, 각성은 세 차례 쏜다. 같은 차례의 사이 타격은 이미 뻗은 빛을 따라간다.
  var open=!a.shots[b.group];
  if(open)a.shots[b.group]=b;
  if(!M.visibleCaster(v,a))return;
  if(v.skLast[a.id]===c&&(open||b.main)){
    M.windup(c,a.end||open?'back':'sink',a.end?.36:.19,a.end?5:open?2.6:3.5);
    a.pose=c.windup;
  }
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  var h=b.hits[b.hits.length-1],x=h.x/16-.5,y=h.y/16-.375;
  if(!a.end){
    if(open)c.sfx('hf_laser');
    if(b.main)c.sfx('zap').shake(.17);
    if(!v.calmN&&(open||b.main))c.light(x,y,40,red,.7,.25);
    return;
  }
  c.boom('thunder').shake(a.big?.46:.31).stop(a.big?.084:.056);
  if(v.calmN)return;
  c.light(x,y,a.big?57:45,red,.84,.45);
  if(M.compactCast(v))return;
  c.flash(sun,a.big?.091:.055);
  if(a.big){
    c.wash(ruby,.08,.56);
    c.fx('crack',{x:x,y:y+.3,r:33,n:8,c:wine,dur:1.65});
  }
}
function cast(c){
  D.WI_FXH.con(c);c.dim(c.e.dur+.61).castPose(red).sfx('charge');
  var a=M.bindBreach(c,'garnet',!!c.S.wa,read);
  a.shots=[];a.cracked=c.u._wiS===c.e.sk&&c.u._wiK<1;
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,'back',a.times[0]*1.44,3.4);a.pose=c.windup;
  if(!c.calm)c.fx('wi_doom_cyclops',{a:a,L:0,dur:c.e.dur+1.56});
  c.fx('wi_doom_cyclops',{a:a,L:1,dur:c.e.dur+1.04});
}
D.WI_DOOM_FX.kinds.cyclops='wi_doom_cyclops';
D.WI_VFX.doom_cyclops={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('cyclops',big),{guest:'cyclops',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'안경을 벗어 빛을 모으고 한 줄로 갑옷 가르기':'안경을 올려 두 차례 붉은 눈빛 쏘기'});
});
function star(g,x,y,angle,r,c){
  place(g,x,y,angle,r);
  poly(g,c,[-1,0,-.21,-.16,0,-1.35,.21,-.16,1,0,.21,.16,0,1.35,-.21,.16]);
  poly(g,white,[-.67,0,-.09,-.09,0,-.92,.09,-.09,.67,0,.09,.09,0,.92,-.09,.09]);g.restore();
}
// 거울은 붉은 유리 두 층이다. 금이 간 유리에는 빛이 닿을 때도 검은 틈을 남긴다.
function lens(g,cracked,hot,small){
  poly(g,ink,[-21,-3,-14,-7,12,-7,20,-4,18,4,12,7,-13,7,-20,4]);
  poly(g,copper,[-19,-3,-14,-6,12,-6,19,-3,17,3,12,6,-13,6,-19,3]);
  poly(g,gold,[-19,-3,-14,-6,12,-6,19,-3,16,2,11,5,-12,5,-18,2]);
  poly(g,sun,[-19,-3,-14,-6,12,-6,16,-4,-13,-4,-17,0]);
  poly(g,ink,[-14,-3,13,-4,16,-2,13,3,-12,4,-15,1]);
  poly(g,wine,[-13,-2,13,-3,15,-1,12,2,-12,3]);
  poly(g,hot?red:ruby,[-12,-2,13,-3,11,1,-11,2]);
  poly(g,hot?white:pink,[-12,-2,12,-3,9,-1,-10,0]);
  if(!small){
    poly(g,white,[-9,-3,-5,-3,-9,2,-12,2]);
    for(var s=-1;s<=1;s+=2)oval(g,s*17,-1,1,1,navy);
  }
  if(cracked)poly(g,ink,[1,-6,0,-1,3,0,-1,5,1,1,-3,0]);
}
// 안경테를 들어 올리는 축이 벌어진다. 마지막 박자에는 날개를 닫아 가운데 한 줄에 빛을 모은다.
function mirror(g,open,rush,small,cracked){
  place(g,-6,-7,.77*(1-open)-.32*rush,1);
  poly(g,ink,[-12,1,-19,-8,-18,-24,-12,-18,-8,-36,1,-27,5,-17,9,-14,6,2]);
  poly(g,navy,[-10,0,-17,-9,-17,-20,-12,-14,-7,-32,0,-26,3,-15,7,-13,4,0]);
  poly(g,steel,[-14,-10,-7,-32,0,-26,3,-15,-3,-21,-7,-24]);
  poly(g,brass,[-11,-7,-8,-24,1,-17,3,-12,-3,-15,-2,-6]);
  poly(g,gold,[-11,-7,-8,-24,1,-17,-7,-20]);
  poly(g,wine,[-6,-8,-6,-17,12,-12,20,-5,6,0]);
  poly(g,red,[-4,-9,-5,-16,11,-11,17,-6]);
  poly(g,pink,[-4,-10,-5,-16,9,-12]);
  oval(g,-8,-3,5,5,ink);oval(g,-8,-3,3.5,3.5,brass);oval(g,-8,-3,2,2,sun);
  place(g,6+6*open-5*rush,-3,.29*(1-open)+.14,.86);
  lens(g,cracked,rush>.5,small);g.restore();
  if(!small)star(g,-7,-27,-.16,4+3*rush,gold);
  g.restore();
}
function motion(w,v,step){
  return {step:v.calmN?0:step===1?1:step===2?-1:0,hit:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),
    jab:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t))};
}
function grip(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),m=motion(w,v,step),light=m.jab;
  if(!front){
    place(g,-3,-6+.6*m.step,-.36+.22*m.step+.54*light-.49*m.hit,.31*h.z);
    mirror(g,1,light,true,a.cracked);g.restore();return;
  }
  var angle=w.lunge?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+.4+.6*light-m.hit,h.y+.65*m.step+.8*m.hit,
    (h.angle-.57+.19*m.step)*(1-light)+angle*light-.76*m.hit,.31*h.z);
  lens(g,a.cracked,light>.1,true);
  if(light)stroke(g,8,0,18+32*light,0,0,6*light,red,white);
  star(g,11,-1,0,5+4*light,sun);g.restore();
}
// 방어가 낮아진 어깨에만 불에 갈라진 두 겹 갑옷이 걸린다.
function split(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),gap=.68+1.16*m.hit+.32*m.jab;
  place(g,3.4+.5*m.step+1.4*m.jab-m.hit,-5.7-.46*m.step+.7*m.hit,.26+.15*m.step+.34*m.jab-.45*m.hit,.71);
  g.globalAlpha*=ramp(w.u.buffs.def.t*2);
  for(var s=-1;s<=1;s+=2){
    place(g,0,s*gap,0,1);g.scale(s,s);
    poly(g,ink,[-6,0,-6,-4,-2,-6,6,-4,7,1,2,0,0,2,-2,0]);
    poly(g,navy,[-5,-1,-5,-3,-2,-5,5,-3,6,0,2,-1,0,1,-2,-1]);
    poly(g,ice,[-5,-3,-2,-5,5,-3,-1,-3]);
    poly(g,red,[-5,-2,-2,-2,0,0,2,-1,6,0,2,0,0,2,-2,0,-5,0]);g.restore();
  }
  star(g,0,0,.41,2.62+3*m.hit,sun);g.restore();
}
// 금이 먼저 녹고 바깥 흙이 나중에 벌어진다. 실제로 밀린 거리만큼 발뒤꿈치 자국을 늘인다.
function floor(g,a,t,age,small){
  var q=out((t+.025)/a.times[0]),last=a.end,d=last?age:0;
  var cool=1-ramp((d-.27)/1.17),k=last?out(d/.28):0;
  if(!cool)return;
  place(g,a.x,a.y+7,a.angle,1);g.globalAlpha*=cool;
  var reach=q*(a.len+6),hot=a.taps.length/a.times.length;
  stroke(g,0,0,reach,0,0,7+8*hot,ink,wine);
  stroke(g,0,0,reach,0,0,2+7*hot,ruby,last?gold:pink);
  for(var j=0;j<a.tiles.length;j++){
    var x=(j+1)*16;if(x>reach)break;
    var s=j%2?-1:1,y=4+hot*4;
    place(g,x,0,0,1);g.scale(1,s);
    poly(g,ink,[-6,0,-3,-y,4,-y-2,2,-y-6,8,-y-9,4,-y-6,6,-y,0,-y+2,1,0]);
    poly(g,brass,[-4,0,-2,-y+1,5,-y-1,-1,-y+2,-1,0]);
    if(!small){
      place(g,-1,-y-k*(a.big?11:5),-.26-.81*k,1);
      poly(g,ink,[-6,-1,-3,-5,6,-3,4,2,-2,4]);
      poly(g,steel,[-5,-1,-3,-4,5,-3,1,0]);
      poly(g,hot?red:navy,[-4,0,2,1,4,-1,3,2,-2,3]);
      if(hot>.5)poly(g,gold,[-2,2,3,1,1,2]);g.restore();
    }
    g.restore();
  }
  g.restore();
  if(last)for(j=0;j<last.push.length;j++){
    var z=last.push[j],u=out(d/.24);
    stroke(g,z.x,z.y,z.x+u*z.dx,z.y+u*z.dy,-2,7*cool,wine,sun);
  }
}
// 한 발의 중심은 굵어져도 심지는 하얗게 남는다. 뒤쪽 고리는 광선 뒤로, 앞쪽 고리는 밝은 심지를 가로지른다.
function wave(g,x,r,w,front){
  place(g,x,0,0,r);g.scale(front?1:-1,1);
  g.beginPath();g.moveTo(0,-1);g.bezierCurveTo(.72,-1,.72,1,0,1);
  g.bezierCurveTo(.39,.81,.39,-.81,0,-1);g.closePath();g.fillStyle=front?red:wine;g.fill();
  g.beginPath();g.moveTo(0,-1);g.bezierCurveTo(.72,-1,.72,1,0,1);
  g.bezierCurveTo(.58,.87,.58,-.87,0,-1);g.closePath();g.fillStyle=front?w:pink;g.fill();
  g.restore();
}
function beam(g,a,t,age,b,d,rush,small){
  var q=t-(a.shots[b.group].at-a.at),last=a.end;
  var fade=last?1-ramp((age-.19)/.48):b.main?1-ramp((age-.04)/.16):1;
  if(!fade)return;
  var k=last?1:out((q+.048)/.11),l=d*k;
  var w=last?(a.big?18:12):(a.big?5.6+b.group*1.66:5.4+b.group)+(b.main?1.6:0);
  // 다음 타격 전에 심지만 남겨 줄에 선 적과 밀리는 모습을 드러낸다.
  if(!last)w*=.37+.57*rush;
  w*=fade*(.85+.32*rush)*(a.cracked?.84:1);
  function rings(front){
    for(var i=0,n=small?2:4;i<n;i++){
      var f=((q*1.36+i/n)%1+1)%1;
      wave(g,l*(.1+.84*f),w*(1.19+f*.67),a.big?sun:pink,front);
    }
  }
  g.save();g.globalAlpha*=fade*(last?1:.63+.31*rush);
  if(!small)rings(false);
  place(g,0,0,0,1);g.scale(1,w);
  poly(g,'#fd0c384a',[0,-.65,l,-1.61,l+17,0,l,1.61,0,.65]);
  poly(g,wine,[0,-.42,l,-1.1,l+13,0,l,1.1,0,.42]);
  poly(g,red,[0,-.37,l,-1,l+11,0,l,1,0,.37]);
  poly(g,pink,[0,-.21,l,-.69,l+8,0,l,.69,0,.21]);
  poly(g,white,[0,-.13,l,-.42,l+7,0,l,.42,0,.13]);g.restore();
  if(a.big&&!small){
    for(var s=-1;s<=1;s+=2){
      var bend=s*(3+7*rush+5*sin(15*t));
      stroke(g,0,0,l,s*1.25*w,bend,w*.36,red,gold);
      stroke(g,l*.16,s*w,l*.95,s*1.23*w,bend*.38,2.4,sun,white);
    }
  }
  rings(true);
  star(g,l,0,.13,w*1.49,gold);
  g.restore();
}
// 맞은 자리마다 빛이 튄다. 보호막에 막힌 타격은 푸른 곡면에만 닿는다.
function impact(g,a,b,k,small){
  var i,z;
  for(i=0;i<b.blocks.length;i++){
    z=b.blocks[i];place(g,z.x,z.y,a.angle,k);
    stroke(g,-4,-9,-4,9,10,7,navy,ice);g.restore();
  }
  for(i=0;i<b.hits.length;i++){
    z=b.hits[i];var s=(i+b.n)%2?1:-1;
    place(g,z.x,z.y,a.angle,k*(a.end?.82:b.main?.71:.54));g.scale(1,s);
    poly(g,ruby,[0,-4,6,-12,5,-5,14,-8,9,0,16,5,3,3,1,13,-4,4,-11,5,-4,0,-6,-8]);
    poly(g,gold,[0,-2,5,-9,4,-4,11,-6,6,0,12,4,1,1,0,9,-3,1,-8,3,-2,0,-4,-5]);
    star(g,0,0,.37,8,white);
    if(!small)stroke(g,2,-5,12+15*(1-k),-12-14*(1-k),4,4,red,sun);
    g.restore();
  }
}
// 마지막 빛이 닿은 자리에서 유리 끝이 먼저 날아가고 작은 조각이 천천히 떨어진다.
function shatter(g,a,b,d,small){
  var f=sat(d/(a.big?.89:.67)),h=b.hits[b.hits.length-1];
  if(!h||f===1)return;
  var count=small?8:a.big?20:14;
  place(g,h.x,h.y,a.angle,1);g.globalAlpha*=1-ramp((f-.38)/.62);
  for(var i=0;i<count;i++){
    var r=i*2*pi/count+.43,q=out(f*2.5);
    var l=(i%3?1:.69)*(a.big?38:26)*q;
    place(g,l*cos(r),l*sin(r),r+f*(i%2?1:-1),(.76+.17*(i%4))*(1-.79*f));
    poly(g,wine,[-14,0,2,-6,11,-4,9,-2,28,0,5,6]);
    poly(g,i%2?red:gold,[-12,0,2,-5,10,-4,7,-2,26,0,5,5]);
    poly(g,i%2?pink:sun,[-9,0,1,-3,21,0,6,2]);
    if(!small)poly(g,white,[2,-2,21,0,8,0]);g.restore();
  }
  var k=1-ramp(f*1.67);
  star(g,0,0,.37,k*(a.big?38:28),sun);g.restore();
}
function optics(g,a,t,b,d,age,k,small,still){
  var last=a.end,open=still?1:out(t/a.times[0]),close=last?1-ramp((age-.11)/.47):1;
  if(!close)return;
  var s;
  if(a.big){
    var spread=still?.6:ramp((t-.19)/.44),fold=still?0:last?.83:ramp((t-a.times[7])/.65);
    var reach=(6+10*spread+3*k)*(1-.47*fold);
    for(s=-1;s<=1;s+=2){
      var y=s*(open*reach+3),x=8-9*spread+s*4*sin(t*6);
      place(g,x,y,-s*(.24*spread-.35*fold),(.36+.47*open)*close);g.scale(1,-s);
      mirror(g,spread,k,small,a.cracked);g.restore();
      if(b||still)stroke(g,x+11,y+5*s,Math.min(d,48),0,-s*(8-8*fold),(4+7*k)*close,red,sun);
    }
  }else{
    // 안경테를 위로 밀어 올린다. 첫 세 타 뒤 한 번 내렸다가 다시 받친다.
    var lift=open*(1-.39*(b&&b.main&&!last?k:0));
    var y0=-(3+13*lift)*a.s;
    place(g,0,y0,.19*a.s*(1-k),(.37+.52*lift)*close);
    lens(g,a.cracked,b&&b.main,small);g.restore();
    if(!small)for(s=-1;s<=1;s+=2){
      stroke(g,-14+s*3,y0,2,0,-s*6,3*close,wine,red);
      star(g,12*s,y0,.11,close*(4+4*k),gold);
    }
  }
  stroke(g,-6,0,14,0,0,2.6*close,red,white);
  star(g,2,0,0,(2.9+open*1.74+3.8*k)*close,red);
}
X.kind('wi_doom_cyclops',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||p.t>=p.dur)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.45:v.gclk-a.at;
  var b=still?null:a.taps[a.taps.length-1],age=b?v.gclk-b.at:0;
  if(!p.L){if(!still)floor(g,a,t,age,small);return;}
  var pose=!still&&w.skp===a.pose&&a.pose,k=b?1-ramp(age/(a.end?.34:a.big?.17:.21)):0;
  // 약화 뒤 걸어 나가더라도 지나간 빛줄기의 끝을 끌고 가지 않는다.
  var x=(a.end?a.x:w.x*16+8)+(pose?pose.ox:0)+4*a.dx;
  var y=(a.end?a.y:w.y*16+6)-2+(pose?pose.oy:0)+4*a.dy;
  var dx=a.x+a.len*a.dx-x,dy=a.y-2+a.len*a.dy-y,d=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  if(b)beam(g,a,t,age,b,d,k,small);
  else stroke(g,0,0,d,0,0,still?4:1+3*out(t/a.times[0]),ruby,pink);
  optics(g,a,t,b,d,age,k,small,still);g.restore();
  if(a.end&&!still)shatter(g,a,a.end,age,small);
  if(k)impact(g,a,b,k,small);
}});
M.solo.cyclops={floor:0,delay:.09,span:.95,
  scene:function(g,p){
    var a=p.garnet,w=a&&a.source;
    if(!w||w.u.dead||w.gone||w.u.veil||a.end||a.cut)return;
    // 발목이 버티는 쪽으로 두 줄의 흙먼지가 밀려난다.
    var k=sin(pi*sat(p.pulse)),x=p.x,y=p.y+5;
    for(var s=-1;s<=1;s+=2)stroke(g,x,y,x-20*a.dx-s*a.dy*9,y-20*a.dy+s*a.dx*9,s*7,2+5*k,wine,gold);
  },
  draw:function(g,p,t,v){
    var a=p.garnet,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||M.compactCast(v))return;
    var r=M.worn(v,w);
    if(!r||r.a!==a)return;
    var k=ramp((t-.13)/.81),x=a.x+6*a.dx,y=a.y-3;
    var dx=w.x*16+8+4*w.u.face-x,dy=w.y*16+8-y;
    for(var s=-1;s<=1;s+=2){
      var lift=s*(1-k)*16;
      place(g,x+dx*k-a.dy*lift,y+dy*k+a.dx*lift-12*sin(pi*k),s*(1-k)*pi-.55,.61-.32*k);
      lens(g,a.cracked,k<.65,false);g.restore();
    }
  }
};
})(DS);
