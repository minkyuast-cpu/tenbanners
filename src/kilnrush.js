// 번갈아 휘감기는 고무 팔과, 맞는 자리에서 납작해졌다 튀어 돌아오는 마지막 한 방.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1c1029',rim='#542117',skin='#f6bd92',cream='#ffe7cb',shade='#d37a50',blue='#448db5',white='#fffdeb',
    wine='#87193e',red='#e72134',fire='#ff6a1a',gold='#ffbb22',hot='#fff378';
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
    if(!v.calmN)c.light(w.x,w.y,20,a.big?gold:cream,.34,.1);
    return;
  }
  c.boom(a.big?'fireRoar':'punch').shake(a.big?.45:.3).stop(a.big?.09:.065);
  if(v.calmN)return;
  c.light(w.x,w.y,a.big?44:36,a.big?gold:white,.5,.27);
  if(M.compactCast(v))return;
  c.flash(a.big?hot:white,a.big?.09:.056);
  c.spray(w.x,w.y-.25,a.big?[red,gold,hot]:[skin,white,cream],a.big?16:9,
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
    motion:big?'팔을 휘감아 큰 불주먹 날리기':'고무 팔을 길게 늘려 번갈아 치기'});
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
// 주먹의 앞을 원점으로 둔다. 맞아서 납작해져도 손마디가 상대의 몸에서 떨어지지 않는다.
function fist(g,big,small){
  g.beginPath();g.moveTo(-14,-3);
  g.quadraticCurveTo(-12,-6,-7,-6.5);g.quadraticCurveTo(-1,-8,0,-4);
  g.quadraticCurveTo(.6,-3,-.5,-1.6);g.quadraticCurveTo(.7,0,-.6,1.5);
  g.quadraticCurveTo(.4,3,-1.3,4.6);g.quadraticCurveTo(-2,6.6,-6,6);
  g.lineTo(-10,5.6);g.quadraticCurveTo(-14,5,-14,2);g.closePath();
  g.fillStyle=big?'#ffad69':skin;g.fill();g.lineJoin='round';g.lineWidth=1.4;g.strokeStyle=rim;g.stroke();
  g.beginPath();g.moveTo(-13,0);g.quadraticCurveTo(-11,4,-1.5,4);
  g.quadraticCurveTo(-3,6,-10,5);g.quadraticCurveTo(-13.6,5,-13,0);g.fillStyle=big?fire:shade;g.fill();
  g.beginPath();g.moveTo(-.4,-1.6);g.lineTo(-4,-1);g.moveTo(-.5,1.5);g.lineTo(-4,1.7);
  g.moveTo(-1.4,4);g.lineTo(-4,4);g.lineWidth=.9;g.stroke();
  if(small)return;
  g.beginPath();g.moveTo(-12,3);g.quadraticCurveTo(-7,0,-5,1.4);
  g.quadraticCurveTo(-3,3.9,-9,5);g.fillStyle=big?'#ffbd74':skin;g.fill();g.lineWidth=.75;g.stroke();
  stroke(g,-13,-2,-1,-4,-4,2.5,big?hot:cream,white);
}
// 거두는 팔에만 굽이가 크게 남는다. 끝의 주먹이 먼저 방향을 바꾸고 팔꿈치가 뒤따른다.
function arm(g,x,y,bend,loop,r,small){
  g.lineCap='round';
  function curve(dy){
    g.beginPath();g.moveTo(3,dy);
    g.bezierCurveTo(x*.35+loop,bend+dy,x*.65-loop,bend+y*.78+dy,x,y+dy);
  }
  curve(0);
  g.strokeStyle=rim;g.lineWidth=r+2.5;g.stroke();
  g.lineWidth=r;g.strokeStyle=skin;g.stroke();
  if(!small){
    curve(-r*.23);g.lineWidth=r*.27;g.strokeStyle=cream;g.stroke();
  }
}
// 손등과 손바닥에서 불이 서로 엇갈려 흐른다. 같은 색은 한 번만 칠한다.
function flame(g,t,wake){
  for(var i=0;i<3;i++){
    g.beginPath();
    for(var s=-1;s<=1;s+=2){
      var k=sin(t*38+s),x=-17-wake*5+k*2+i*2,y=s*(6-i*.85),h=s*(1+k*1.4);
      g.moveTo(-1,2*s);
      g.quadraticCurveTo(-5,y+5*s,-11,y+s);
      g.quadraticCurveTo(-14,y,-15,y+2*s+h);
      g.quadraticCurveTo(-16,y+s,-14,y-s);
      g.quadraticCurveTo(-18,y+2*s,x,y+s+h);
      g.quadraticCurveTo(x+4,2*s,-11,s);
      g.closePath();
    }
    g.fillStyle=i===0?red:i===1?fire:hot;g.fill();
  }
}
// 스무 타든 백 타든 이미 맞은 자리에서만 짧은 선이 튄다.
function taps(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=Math.max(0,n-(small?2:a.big?4:3));i--){
    var b=a.taps[i],u=sat((v.gclk-b.at)/.115),s=i%2?-1:1;
    if(u>=1||b.x==null)continue;
    if(b.blocks.length&&i===n-1)stroke(g,b.x-5*a.s,b.y-12,b.x-5*a.s,b.y+12,10*a.s,7*(1-u),blue,white);
    if(!b.hits.length)continue;
    var r=Math.atan2(b.y-a.y,b.x-a.x)+s*(.15+.27*(i%6));
    var d=4+u*13,w=b.main?6:3,l=d+(b.main?22:13)*(1-u);
    place(g,b.x,b.y,r,1);g.globalAlpha*=1-u;
    poly(g,a.big?hot:white,[d-2,0,d+4,-w,l,0,d+3,w*.7]);
    g.lineJoin='round';g.lineWidth=1.4;g.strokeStyle=a.big?fire:rim;g.stroke();g.restore();
  }
}
// 눌린 자리 양쪽으로 바람이 초승달처럼 휜다. 잔바람은 주먹이 돌아간 뒤에도 앞으로 날아간다.
function gust(g,age,big,small){
  var q=sat(age/(big?.54:.43)),z=out(q);
  if(q>=1)return;
  g.globalAlpha*=1-q*q;
  for(var s=-1;s<=1;s+=2){
    place(g,2+z*14,0,0,1);g.scale(1,s);
    var h=(big?18:12)+z*23,w=6*(1-q),l=16+(s>0?16:25)*z;
    // 밀리는 쪽으로 벌어지는 공기층. 주먹이 가장 납작할 때 불길이 바깥으로 꺾인다.
    if(!small&&age<.29){
      var open=out(age/.19);g.save();g.globalAlpha*=1-ramp((age-.1)/.19);
      var lip=(big?19:13)+(s>0?8:14)*open;
      poly(g,big?fire:cream,[-3,0,12,7,lip,4+open*18,lip*.39,9+open*8,
        lip*.63,h*1.14,6,h*.57,-11,h*.91,-4,9]);g.restore();
    }
    stroke(g,-1,1,-l,h,-17,w,big?gold:cream,white);
    if(!small){
      stroke(g,3,6,8-l,h+5,-20,w*.46,big?fire:cream,white);
      stroke(g,5,8,l+1,h*.6,3,w*.71,big?hot:rim,white);
    }
    g.restore();
  }
}
// 뻗은 손이 닿으면 다른 쪽은 팔꿈치부터 뒤로 감는다. 각성은 두 배 빠르게 엇갈리며 잔상이 한 번 더 지난다.
function flurry(g,a,t,d,p,small,floor){
  var quick=a.big?2:1,count=small?2:a.big?4:3,load=out(t/a.times[0]);
  var fade=1-ramp((p-4.34)/.52),span=Math.min(1,d/42);
  for(var i=count-1;i>=0;i--){
    var s=i%2?1:-1,echo=i>1;
    var phase=(p*quick+i*.5+(echo?.28:0))%1;
    var reach=load*(1-ramp((phase-.24)/.32)+ramp((phase-.56)/.31));
    var wave=sin((p+i*.7)*pi),lift=(a.big?9:6)+wave*4;
    var y=s*(2+lift*(1-reach)),bend=s*(3+lift+9*(1-reach))*(.6+.4*span)+(a.wet?5:0);
    // 잔상은 한 번 쭉 뻗은 자리에만 둔다. 팔을 접는 순간까지 겹치면 어깨에 덩어리가 남는다.
    if(echo){
      if(reach<.21)continue;
      bend*=.38;y*=.58;
    }
    var x=(d+2)*reach+(15+3*wave)*(1-reach),z=(.66+.31*reach)*(echo?.81:1);
    var angle=-s*(.4+.18*wave)*reach;
    place(g,0,0,0,1);g.globalAlpha*=fade*(echo?.56*ramp((reach-.21)/.45):1);
    if(floor){
      arm(g,x-9*z*cos(angle),y-9*z*sin(angle),bend,(echo?0:21)*(1-reach)*span,4.2+1.6*(1-reach),small||echo);
      if(!small&&!echo)stroke(g,7,s*5,x,y,bend*1.85,1.6,a.big?gold:cream,white);
    }else{
      place(g,x,y,angle,z);
      if(a.big&&!echo)flame(g,t,reach*.6);
      fist(g,a.big,small||echo);g.restore();
    }
    g.restore();
  }
}
// 마지막 한 방은 뒤로 당겼다가 한 번에 쭉 편다. 밀리는 적의 가슴에 붙어 눌리고, 돌아올 때 팔에 물결이 남는다.
function drive(g,a,t,d,age,small,floor){
  var big=a.big,end=a.end,p=t/a.times[a.pieces-1];
  if(p<4.86)flurry(g,a,t,d,p,small||p>4.12,floor);
  if(p<=4.12)return;
  var draw=ramp((p-4.12)/.5),launch=ramp((p-4.62)/.38);
  var back=end?ramp((age-(big?.29:.23))/.21):0;
  var stay=end?1-ramp((age-(big?.38:.31))/.2):1;
  if(!stay)return;
  var squash=end?sin(pi*sat(age/.17)):0,whip=sin(pi*back);
  var size=(big?2.94:2.34)*(.51+.49*launch)*draw*stay*(.61+.39*sat(d/41));
  var sx=size*(1-.26*squash+.15*whip),sy=size*(1+.24*squash-.23*whip);
  var x=((d+5)*launch+(15-19*draw)*(1-launch))*(1-back)+12*back;
  var y=-15*draw*(1-launch)-6*whip,angle=-.26*(1-launch)-.22*whip;
  var bend=(big?-1:1)*(20*(1-launch)+5*squash+22*whip);
  g.globalAlpha*=draw*stay;
  if(floor){
    arm(g,x-9*sx*cos(angle),y-9*sx*sin(angle),bend,26*(1-launch)+15*whip,(big?10:8)*stay,small);
    if(!small&&!back)for(var s=-1;s<=1;s+=2)
      stroke(g,4,s*6,x-6*sx,y+s*4*sy,bend+4*s,2.8,big?gold:cream,white);
  }else{
    place(g,x,y,angle,1);g.scale(sx,sy);
    if(big&&back<.8)flame(g,t+age,launch*(1-back));
    fist(g,big,small);g.restore();
  }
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
    place(g,end?x+4*a.s:a.x+a.s*20,end?y:a.y-12,0,end?1.45:1);g.scale(a.s,1);
    if(a.big)flame(g,0,0);
    fist(g,a.big,true);g.restore();return;
  }
  var small=M.compactCast(v),floor=!p.L;
  if(end&&end.push.length){
    var tip=M.pushPoint(w,end.push[0],end);
    x=tip.x;y=tip.y;
  }
  var from=n?a.times[n-1]:0,t=end?from:from+Math.min(b?age:v.gclk-a.at,a.times[n]-from);
  var dx=(x-a.x)*a.s,dy=y-a.y,angle=Math.atan2(dy,dx);
  if(floor&&end&&end.hits.length){
    place(g,x,y,0,1);g.scale(a.s,1);g.rotate(angle);
    gust(g,age,a.big,small);g.restore();
  }
  if(!end||end.hits.length||end.blocks.length&&age<.15){
    place(g,a.x,a.y,0,1);g.scale(a.s,1);g.rotate(angle);
    drive(g,a,t,Math.hypot(dx,dy),age,small,floor);g.restore();
  }
  if(!floor&&b&&!(end&&end.hits.length))taps(g,a,v,small);
}});
// 뒤로 감긴 바람. 각성은 마지막에 맞은 묶음만큼 불씨가 튀고, 땅에 떨어지며 식는다.
M.solo.luffy={floor:1,delay:.087,span:.79,
  scene:function(g,p){
    var a=p.rush,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.gone||w.u.veil)return;
    place(g,a.x,a.y,p.a,1);
    for(var s=-1;s<=1;s+=2){
      var h=s*(13+5*p.h);
      stroke(g,-15,h,5,s*8,h*.59,
        1.4+p.pulse,a.wet?blue:a.big?red:cream,a.big?gold:white);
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
