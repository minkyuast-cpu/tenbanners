// 두 줄로 뻗는 용수철 끝에 쇠주먹이 달렸다. 다섯째 묶음에서는 두 쇠주먹이 맞물려 함께 튀어 나간다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1c1029',steel='#374367',blue='#448db5',sky='#8be3fa',white='#fffdeb',
    wine='#87193e',red='#e72134',pink='#ff7561',rust='#ab3718',fire='#ff6a1a',gold='#ffbb22',hot='#fff378';
function read(c,events,i){
  var a=c.rush,v=c.V,e=events[i],b=M.readVolley(c,events,i);
  if(!b)return;
  var id=e.ids&&e.ids[0],w=v.vu[id];
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=id;
  if(e.last&&a.big){
    // 밀림이 막혀도 화상은 걸릴 수 있다. 기존 화상이 더 세거나 바로 정화된 때에는 새 불씨를 놓지 않는다.
    while(++i<events.length){
      var h=events[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='status'||h.s!=='burn'||h.id!==id)continue;
      var st=M.activeStatus(c,w,events,i,a.heat);if(!st)continue;
      M.clasp(c,w,'st','burn',coals);w.cinder.full=st.t;
    }
  }
  if(w.u.veil)return;
  b.x=w.x*16+8;b.y=w.y*16+6;
  if(b.hits.length)a.lit[b.group]=true;
  // 백 타가 한꺼번에 들어와도 소리와 멈춤은 큰 박자에서만 낸다.
  if(!b.main||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    c.sfx(e.i%2?'hf_rubber':'punch').shake(.12);
    if(!v.calmN)c.light(w.x,w.y,20,a.big?gold:sky,.45,.1);
    return;
  }
  c.boom(a.big?'fireRoar':'punch').shake(a.big?.45:.3).stop(a.big?.09:.065);
  if(v.calmN)return;
  c.light(w.x,w.y,a.big?44:36,a.big?gold:white,.78,.39);
  if(M.compactCast(v))return;
  c.flash(a.big?hot:white,a.big?.09:.056);
  c.spray(w.x,w.y-.25,a.big?[red,gold,hot]:[sky,white,gold],a.big?16:9,
    Math.atan2(b.y-a.y,b.x-a.x),.85,{spd:112,up:31,grav:136,life:.51,size:2});
}
function cast(c){
  D.WI_FXH.con(c);
  var big=!!c.S.wa;
  c.dim(c.e.dur+.54).castPose(big?gold:red).sfx('hf_rubber');
  var a=M.bindVolley(c,'rush',big,read);
  a.target=M.castTarget(c);a.tx=c.cx*16+8;a.ty=c.cy*16+6;a.lit=[];
  a.heat=big&&c.S.eff.find(function(e){return e.s==='burn';}).p;
  a.wet=c.u._wiS===c.e.sk&&c.u._wiK<1;
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!c.calm)c.fx('kilnRush',{a:a,L:0,dur:c.e.dur+.98});
  c.fx('kilnRush',{a:a,L:1,dur:c.e.dur+.83});
}
D.WI_VFX.luffy={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('luffy',big),{guest:'luffy',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'풀무로 달군 쇠주먹 백 번 튕기기':'용수철 두 줄로 스무 번 치기'});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 불씨가 튄 숯 조각. 남은 화상에 맞춰 가장자리부터 식고 두 발을 번갈아 따라간다.
function coal(g,k){
  poly(g,ink,[-6,0,-3,-5,3,-4,6,1,3,4,-4,4]);
  poly(g,wine,[-4,0,-2,-4,3,-3,5,1,1,3,-4,2]);
  poly(g,k>.3?fire:red,[-4,0,-2,-4,3,-3,1,0,2,2,-2,1]);
  poly(g,k>.6?hot:gold,[-3,-1,-2,-4,3,-3,0,-2,1,1]);
}
function coals(g,a,w,v,front,name,pose,step){
  var f=M.firingPose(w,v,pose,step),st=w.u.st.burn;
  var k=v.calmN?1:sat(st.t/w.cinder.full),heat=v.calmN?0:out((st.acc-1.55)/.45);
  for(var s=-1;s<=1;s+=2){
    var x=s*(6.5+1.7*f.walk)+2*f.jab,y=-2-1.3*f.hit-Math.max(0,s*f.walk);
    var h=2+k*4+heat*2+sin(f.t*19+s);
    if(s<0){
      place(g,x,y,-.19+.24*f.walk-.36*f.jab+.33*f.hit,1);
      poly(g,wine,[-2,0,-4,-h*.81,-2,-h*.52,0,-h-3,3,-h*.53,2,0]);
      poly(g,fire,[-2,0,-3,-h*.59,-1,-h*.39,0,-h-2,2,-h*.48,1,0]);
      poly(g,hot,[-1,0,0,-h,1,-h*.42,1,0]);g.restore();
    }
    place(g,x,y,.38*s-.42*f.walk+.3*f.jab,(.33+.29*k+.16*heat)*(s===1?1:.81));
    coal(g,k);g.restore();
    if(!M.compactCast(v)){
      var q=(f.t*2+1+s*.25)%1;
      box(g,hot,x+3*q*s,y-3-8*q,1.6*(1-q),2*(1-q));
    }
  }
}
// 두 널판이 한 축에서 벌어지며 가죽 주름을 당긴다. 명중한 묶음의 못에만 불이 들어온다.
function pump(g,a,open,small){
  var h=6+10*open;
  poly(g,ink,[-31,-h,-8,-3,-8,3,-31,h]);
  for(var i=0;i<4;i++){
    var y=h*(i-2)/2,j=(i-2)*1.4;
    poly(g,i%2?wine:red,[-29,y,-9,j,-9,j+1.6,-29,y+h/2]);
    poly(g,i%2?red:pink,[-29,y,-10,j,-29,y+h*.12]);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,-8,s*2,-Math.atan2(s*(h-2),22),1);
    poly(g,ink,[-32,-2,-24,-2,-23,-4,1,-4,5,0,1,4,-23,4,-24,2,-32,2]);
    box(g,rust,-23,-3,25,6);box(g,gold,-22,-2,23,3);box(g,white,-20,-2,8,1);
    if(!small)box(g,fire,-31,-1,9,2);
    g.restore();
  }
  box(g,ink,-13,-8,9,16);box(g,steel,-12,-7,7,14);
  box(g,blue,-12,-7,3,13);box(g,sky,-12,-7,2,8);
  for(i=0;i<5;i++)box(g,a.lit[i]?a.big?hot:white:ink,-10,-6+i*2.6,4,1.8);
}
// 한 줄에 용수철의 뒷면과 앞면을 차례로 감는다. 당겨지는 길이에 따라 감긴 간격이 달라진다.
function coil(g,x,y,u,v,bend,r,big,small){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy);if(d<2)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  var n=small?3:5,step=d/n;
  stroke(g,-3,0,d+3,0,bend*2,r*2.5,wine,big?fire:red);
  for(var i=0;i<n;i++){
    var k=(i+.5)/n,h=4*k*(1-k)*bend;
    place(g,k*d,h,Math.atan2(4*(1-2*k)*bend,d),1);
    poly(g,ink,[-step*.7,-r,-step*.35,-r-1,step*.59,r,step*.12,r+1]);
    poly(g,big?gold:sky,[-step*.5,-r,-step*.3,-r,step*.43,r,step*.18,r]);
    if(!small)box(g,white,-step*.39,-r,2,2);
    g.restore();
  }
  g.restore();
}
// 달군 쇠틀 뒤의 불꽃은 닫히는 순간 두 갈래로 퍼진다.
function jet(g,t,k){
  var x=-35-19*k,h=1+4*sin(t*37);
  poly(g,wine,[0,-6,x+4,-13,x+8,-5,x-8,h,x+6,2,x-2,11,-3,5]);
  poly(g,fire,[0,-5,x+8,-10,x+11,-4,x-4,h-1,x+9,0,x+2,8,0,3]);
  poly(g,gold,[0,-5,x+14,-6,x+17,-4,x+2,h-2,x+13,0,x+7,4,0,3]);
  poly(g,white,[0,-3,x+10,h-3,0,2]);
}
// 튕긴 판은 차례대로 제 홈에 박힌다. 끝에서 위아래 두 쌍이 같은 쇠틀에 잠긴다.
function ram(g,a,z,bounce,lock,t,small){
  var big=a.big,side=big?rust:steel,edge=big?gold:sky,light=big?hot:white;
  g.scale(z*(1-.24*bounce),z*(1+.16*bounce));
  if(big){
    for(var s=-1;s<=1;s+=2){
      place(g,-17,9*s,-.19*s*lock,1);g.scale(1,s);
      poly(g,ink,[5,0,-3,6,-16,9,-13,3,-19,1,-4,-6]);
      poly(g,rust,[4,-1,-4,5,-14,7,-10,3,-16,1,-3,-5]);
      poly(g,fire,[2,0,-4,4,-12,6,-8,2,-13,1,-4,-4]);
      poly(g,hot,[2,0,-4,3,-9,4,-6,1,-10,1,-3,-2]);
      g.restore();
    }
  }
  poly(g,ink,[-31,-9,-22,-9,-19,-14,-5,-14,-2,-11,-2,11,-7,14,-19,14,-22,9,-31,9]);
  poly(g,wine,[-29,-7,-21,-7,-18,-12,-5,-12,-5,11,-18,12,-21,7,-29,7]);
  poly(g,red,[-29,-7,-21,-7,-18,-12,-6,-12,-9,6,-20,5,-29,2]);
  poly(g,pink,[-23,-7,-17,-12,-7,-12,-13,-8]);
  box(g,ink,-28,-11,7,22);box(g,rust,-27,-10,5,20);box(g,gold,-27,-10,4,15);box(g,white,-27,-9,4,3);
  if(!small){
    box(g,ink,-20,-5,7,10);
    for(var j=0;j<3;j++)box(g,edge,-19,-4+3*j,5,2);
  }
  for(var i=0;i<4;i++){
    var r=i-1.5,dx=Math.abs(r)*1.6+3*(1-lock)*sin(t*38+i*2);
    place(g,-dx,-11.25+i*7.5+r*(1-lock)*1.8,.12*r*(1-lock),1);
    poly(g,ink,[-13,-4,-1,-4,1,-2,1,2,-2,4,-13,4,-15,1]);
    poly(g,side,[-12,-3,-2,-3,0,-1,-1,3,-12,3,-14,1]);
    box(g,edge,-12,-3,10,4);box(g,light,-11,-3,8,1.6);
    if(big)box(g,white,-5,-2,3,2);
    g.restore();
  }
}
// 작은 박자가 화면 한 장에 몰려도 맞은 불꽃과 방패가 튕긴 자국은 그 자리에서만 솟는다.
function taps(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=Math.max(0,n-(small?2:a.big?7:4));i--){
    var b=a.taps[i],u=sat((v.gclk-b.at)/.135),s=i%2?-1:1;
    if(u>=1||b.x==null)continue;
    if(b.blocks.length){
      if(i===n-1)stroke(g,b.x-5*a.s,b.y-12,b.x-5*a.s,b.y+12,10*a.s,7*(1-u),blue,white);
    }
    if(!b.hits.length)continue;
    var r=Math.atan2(b.y-a.y,b.x-a.x)+s*(.25+.25*(i%5));
    var d=5+u*19,w=b.main?6:3,l=d+(b.main?26:14)*(1-u);
    place(g,b.x,b.y,r,1);g.globalAlpha*=1-u;
    poly(g,a.big?fire:red,[d-4,0,d+4,-w,l,0,d+3,w]);
    poly(g,a.big?hot:sky,[d-3,0,d+5,1-w,l,0,d+1,w*.5]);
    poly(g,white,[d,0,d+5,-1,l-2,0]);g.restore();
  }
}
// 방패나 벽 때문에 멈추면 바닥의 금과 쇠주먹도 거기에서 멈춘다.
function sled(g,hit,x,y,age,big){
  var dx=x-hit.x,dy=y-hit.y,r=Math.hypot(dx,dy);
  if(r&&age<.78){
    place(g,hit.x,hit.y+8,Math.atan2(dy,dx),1);g.globalAlpha*=1-ramp((age-.19)/.59);
    stroke(g,0,0,r,0,1,11,ink,big?rust:steel);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,s,r,s*3,s,5,big?fire:blue,big?hot:sky);
      for(var i=4;i<r;i+=7)poly(g,big?gold:white,[i-4,s*2,i,s*3,i-4,s*(6+sin(i)*2)]);
    }
    g.restore();
  }
}
// 처음 부딪힌 곳에서 길이가 다른 쇳조각이 날아간다. 달궈진 틀에서는 불길이 뒤집히며 갈라진다.
var flame=[-.37,.17,-1.47,1.16,-.89,1.72,.56,-2.04,2.12,-1.15],
    chip=[.06,-1.41,.96,.42,-.49,-.88,1.54,-1.86,2.03];
function blast(g,a,age,small){
  var shape=a.big?flame:chip,n=small?5:shape.length;
  var fade=1-ramp((age-.065)/(a.big?.36:.44));if(!fade)return;
  g.save();g.scale(1,.85);g.globalAlpha*=fade;
  for(var i=0;i<n;i++){
    var u=out(age/(.4+.056*(i%4))),j=(i*7)%5;
    var x=7+u*(16+3.5*j),h=(a.big?27:20)+j*4;
    var l=h*fade+4,w=(a.big?9:5)*(.6+.15*j)*fade;
    place(g,0,0,shape[i]+(i%2?1:-1)*.08*u,1);
    g.translate(x,0);
    if(a.big){
      var k=sin(i*13+age*26)*w*.52;
      poly(g,wine,[-5,-2,9,-w,l*.63,k-w*.71,l*.46,k-1,l,k,l*.8,k+w*.49,9,w,-3,3]);
      poly(g,fire,[-4,-2,8,-w*.86,l*.55,k-w*.61,l*.38,k-1,l+3,k,l*.7,k+w*.4,9,w*.81,-3,2]);
      poly(g,gold,[-3,-1,9,-w*.69,l*.42,k-w*.51,l*.29,k,l*.91,k,l*.62,k+w*.22,7,w*.55,-2,2]);
      poly(g,white,[-3,-1,11,-w*.44,l*.35,0,l*.74,k,l*.41,2,7,w*.4]);
    }else{
      poly(g,ink,[-5,0,5,-w,l,0,6,w]);
      poly(g,j?sky:gold,[-3,0,6,1-w,l-1,0,6,w-1]);
      poly(g,white,[-3,0,7,-w*.59,l-2,0,6,w*.26]);
    }
    if(!small)box(g,j?white:hot,l+3+10*u,j*2-3,3,2);
    g.restore();
  }
  g.restore();
}
// 위와 아래가 한 묶음 동안 한 번씩 번갈아 나간다. 마지막에는 두 줄을 가운데로 모아 한꺼번에 놓는다.
function drive(g,a,t,d,age,small,floor){
  var end=a.end,p=t/a.times[a.pieces-1],fold=ramp((p-3.98)/.62),fireAt=ramp((p-4.6)/.4);
  var back=end?ramp((age-.16)/.29):0,stay=end?1-ramp((age-.21)/.29):1;
  if(!stay)return;
  var open=(1-cos(p*pi*2))*.5,hit=end?sin(pi*sat(age/.23)):0;
  var z=a.big?1.36:1.05,load=out(p*a.pieces);
  var head=(d*(.71+.29*fireAt)+3)*(1-back)+6*back;
  if(floor){
    place(g,-3-3*back,0,0,stay*(.65+.35*load)*(a.big?1.04:.83));
    pump(g,a,(open*(1-fold)+fold*(1-fireAt))*(a.wet?.54:1),small);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var stretch=s*sin(p*pi*2),reach=load*(1-.49*ramp(.8*stretch+.13));
    var u=(d*reach+1)*(1-fold)+head*fold,v=s*(5+12*(1-reach))*(1-fold)-7*back;
    var size=(a.big?.5:.41)*(1+.22*reach)*(1-fold);
    var tilt=-s*(.28+.29*reach),bounce=.29*(1+stretch);
    if(floor){
      coil(g,-9,s*7,u-23*size-24*z*fold*stay,v+s*(size*13+6*fold),s*(10+5*open)*(1-.62*fold),
        (3+1.7*fold)*stay,a.big,small);
      if(!small)stroke(g,-2,s*(11+3*open),u,v,s*(21+4*open),3.6*stay,a.big?fire:blue,a.big?gold:white);
      if(a.big&&size>.05){
        place(g,u,v,tilt,size*(1-.24*bounce));
        jet(g,t,.46+.28*reach+.2*sin(t*35));g.restore();
      }
    }else if(size>.05){
      place(g,u,v,tilt,1);
      ram(g,a,size,bounce,0,t,small);g.restore();
    }
  }
  if(!fold)return;
  place(g,head,-7*back,-.2*back,z*fold*stay);
  if(floor){
    if(a.big)jet(g,t+age,.77+.15*sin((t+age)*29));
  }else ram(g,a,1,hit,fold,t+age,small);
  g.restore();
}
X.kind('kilnRush',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,end=a.end,w=v.vu[a.target],source=M.visibleCaster(v,a);
  if(!source||!w&&a.target||w&&(w.u.veil||!end&&(w.gone||w.u.dead)))return;
  var n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0;
  if(end&&(age>=.79||end.x==null))return;
  var x=end?end.x:w?w.x*16+8:a.tx,y=end?end.y:w?w.y*16+6:a.ty;
  if(v.calmN){
    if(!p.L||end&&age>.32)return;
    if(end&&!end.hits.length){
      if(end.blocks.length)stroke(g,x-4*a.s,y-10,x-4*a.s,y+10,6*a.s,5,blue,white);
      return;
    }
    place(g,end?x:a.x+a.s*16,end?y:a.y-15,0,1);g.scale(a.s,1);
    ram(g,a,end?.8:.6,0,1,-1,true);g.restore();return;
  }
  var small=M.compactCast(v),floor=!p.L;
  if(end&&end.push.length){
    var tip=M.pushPoint(w,end.push[0],end);
    x=tip.x;y=tip.y;
    if(floor)sled(g,end,x,y,age,a.big);
  }
  var from=n?a.times[n-1]:0,t=end?from:from+Math.min(b?age:v.gclk-a.at,a.times[n]-from);
  var dx=(x-a.x)*a.s,dy=y-a.y,angle=Math.atan2(dy,dx);
  if(!end||end.hits.length||end.blocks.length&&age<.15){
    place(g,a.x,a.y,0,1);g.scale(a.s,1);g.rotate(angle);
    drive(g,a,t,Math.hypot(dx,dy),age,small,floor);g.restore();
  }
  if(floor||!b)return;
  if(end&&end.hits.length){
    place(g,end.x,end.y,0,1);g.scale(a.s,1);g.rotate(angle);
    blast(g,a,age,small);g.restore();
  }else taps(g,a,v,small);
}});
// 풀무가 내뿜은 불씨가 닿은 곳에서 갈라져 튀고, 땅에 떨어지며 식는다.
M.solo.luffy={floor:1,delay:.087,span:.79,
  scene:function(g,p){
    var a=p.rush,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.gone||w.u.veil)return;
    place(g,a.x,a.y,p.a,1);
    for(var s=-1;s<=1;s+=2){
      var h=s*(13+5*p.h);
      stroke(g,-47,h,-22,s*6,h*.73,
        2+3*p.pulse,a.wet?blue:a.big?red:steel,a.wet?sky:a.big?gold:white);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rush,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var w=v.vu[a.target];if(!w||w.u.veil)return;
    for(var i=0;i<5;i++){
      if(!a.lit[i])continue;
      var q=sat((t-i*.035)/.86);if(!q||q===1)continue;
      var p0=b.push[0],dx=(p0?p0.x+p0.dx-b.x:0)+a.s*(i-2)*22,dy=(p0?p0.y+p0.dy-8-b.y:0)+9+6*(i%2);
      var fly=q<.73,r=fly?q/.73:(q-.73)/.27,h=(26+6*(i*3%5))*(fly?1:.135);
      var x=b.x+dx*(fly?r*.87:.87+r*.13),y=b.y+dy*(fly?r:1)-4*h*r*(1-r);
      var z=1-ramp((q-.72)/.28);
      if(fly)stroke(g,x-dx*.15,y+h*.41*(1-2*r),x,y,3,8*z,red,gold);
      place(g,x,y,q*(i%2?-6:6),z*(i%2?.84:1.14));
      coal(g,1-q);g.restore();
    }
  }
};
})(DS);
