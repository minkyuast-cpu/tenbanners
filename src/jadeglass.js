// 초록 섬광과 일곱 조각. 검은 장막이 열릴 때 꺼낸 유리는 적에게 닿은 순서대로 해골 장식에 끼운다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,round=Math.round;
var ink='#07111c',night='#101d26',fold='#173a39',jade='#087454',green='#11c66c',lime='#52ff83',
    ice='#bcffcd',bone='#f4fff5',ruby='#ff3653',gold='#ffcc70',bronze='#956044';
function visible(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
}
function read(c,events,i){
  var a=c.jadeglass,v=c.V,e=events[i];
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid||!e.ids||!e.ids.length)return;
  a.target=e.ids[0];
  var w=v.vu[a.target],b={at:v.gclk,hit:0,heal:0,block:0,loss:0};
  a.taps.push(b);if(e.last)a.end=b;
  if(!w||w.gone||w.u.side===c.u.side)return;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    // 체력이 가득 차면 회복이 없다. 방패가 타격을 막아도 실제로 찬 만큼만 거둔다.
    if(h.id===a.id&&a.big&&h.t==='heal'&&h.v>0&&!h.drain&&(b.hit||b.block)){
      b.heal+=h.v;a.heal+=h.v;
    }
    if(h.id!==a.target)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.block=h.v;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
    if(a.big&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,brace);
    if(!a.big&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',heel);w.snare.full=w.u.st.slow.t;
    }
  }
  if(!M.visibleCaster(v,a)||w.u.veil)return;
  if(!b.hit){if(e.last&&b.block)c.sfx('guard');return;}
  if(e.last){
    c.boom('zap').shake(a.big?.46:.34).stop(a.big?.09:.07);
    if(!v.calmN){
      c.light(w.x,w.y,48,lime,.85,.45).flash(lime,a.big?.08:.06);
      c.burst(w.x,w.y-.3,[lime,bone,green],a.big?12:8,{spd:78,up:40,life:.46,size:3});
    }
    c.at(.15,function(){if(M.visibleCaster(v,a)&&visible(v,a))c.sfx('curse');});
  }else if(b.at-a.sound>.17){c.sfx('zap');a.sound=b.at;}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('beida',big),{guest:'beida',tier:big?5:4,own:1,
    motion:big?'일곱 조각을 쏘고 초록빛 거두기':'지팡이로 세 번 쏴 발목 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+1).castPose(lime).sfx('dark');
      var a=M.bindCast(c,'jadeglass',read,{big:big,s:c.dx<-.01?-1:c.dx>.01?1:c.u.face<0?-1:1,
        target:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],heal:0,sound:c.V.gclk,source:c.v});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'rise',c.e.dur,3);
      if(!c.calm)c.light(c.ux,c.uy-.6,26,lime,.5,.3);
      c.fx('jadeglass',{a:a,L:0,dur:c.e.dur+.83});
      c.fx('jadeglass',{a:a,L:1,dur:c.e.dur+1.42});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
// 검은 유리의 한쪽 모서리만 금빛이다. 부서져도 어느 쪽이 날인지 읽힌다.
function chip(g,x,y,r,z,up){
  place(g,x,y,r,z);
  poly(g,ink,[0,-11,5,0,2,6,-1,9,-6,0]);
  poly(g,up?gold:green,[0,-9,4,0,1,5,-1,7,-5,0]);
  poly(g,jade,[0,-8,3,0,-1,7,-4,0]);
  poly(g,lime,[0,-8,3,0,-4,0]);
  poly(g,bone,[0,-8,-1,0,-4,0]);g.restore();
}
function react(w,still,pose){
  if(still)return 0;
  return w?sin(pi*sat(w.t)):pose?1:0;
}
// 느려진 뒤꿈치에서 유리 이빨이 끌린다. 뒷발을 떼거나 내지를 때는 그만큼 더 벌어진다.
function heel(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var hit=react(w.hit,still,pose==='hit'),push=react(w.lunge,still,pose==='atk');
  var left=still?1:sat(w.u.st.slow.t/w.snare.full);
  var x=-7-1.6*walk-3*push,y=-5+walk-hit*2;
  stroke(g,x,y,4+walk,-2-walk,3-4*push,3.5,ink,lime);
  place(g,x,y,.3*walk-.62*push+.47*hit,.77+.23*left);
  box(g,ink,-4,-3,8,6);box(g,green,-3,-2,6,4);box(g,ice,-3,0,5,1);
  for(var j=-1;j<=1;j++)chip(g,j*3,-2-2*hit,j*(.28+push*.45),.31+.14*left,false);
  g.restore();
}
// 공격이 낮아진 손에 끼운 두 조각은 주먹을 내밀면 서로 어긋난다.
function brace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=react(w.hit,still,pose==='hit'),push=react(w.lunge,still,pose==='atk');
  var left=still?1:ramp(w.u.buffs.atk.t/.54),gap=1.7+push*1.8+hit*.84;
  place(g,h.x+2,h.y-1+walk*.7,h.angle+.21*walk-.72*push+.54*hit,h.z*(.75+.25*left));
  box(g,ink,-4,-2,8,5);box(g,bronze,-3,-1,6,3);box(g,gold,-3,-1,6,1);
  chip(g,-gap,1,.56+push,.55,true);chip(g,gap,-hit,-.47-push,.6,true);
  box(g,ink,-2,-1,4,4);box(g,ruby,-1,0,2,2);box(g,bone,-1,0,1,1);
  g.restore();
}
// 모서리에 구리 고리가 달린 장막. 뒤에서 양쪽을 따로 걷어 시전자와 앞줄 동료를 가리지 않는다.
function curtain(g,x,y,open,t,kick,big,small){
  place(g,x,y,0,big?.97:.86);g.scale(.4+.6*open,.52+.48*open);
  g.globalAlpha*=.95*open;
  for(var s=-1;s<=1;s+=2){
    var hem=40+sin(t*7+s)*4+kick*4,d=11+open*6+2*sin(t*6-s);
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,green,[0,-89,17,-81,23,-63,26,-40,hem-5,-16,hem,1,hem-9,-4,hem-15,1,d,-7,0,-45]);
    poly(g,ink,[0,-87,15,-79,21,-62,24,-40,hem-7,-16,hem-3,-2,hem-9,-6,hem-15,-1,d+1,-8,0,-44]);
    poly(g,fold,[0,-85,15,-78,21,-58,11,-69,2,-68,0,-55]);
    poly(g,night,[0,-77,9,-73,15,-62,9,-43,0,-35]);
    poly(g,fold,[16,-65,23,-40,hem-7,-14,hem-16,-4,22,-32,18,-39]);
    poly(g,jade,[21,-58,25,-39,hem-9,-19,25,-35]);
    poly(g,green,[8,-50,d+1,-8,hem-14,-1,d-1,-7]);
    if(big){
      poly(g,bronze,[20,-64,23,-44,hem-4,-9,24,-41]);
      poly(g,gold,[12,-79,19,-61,22,-43,21,-61]);
      poly(g,green,[12,-68,17,-61,15,-51,13,-58]);
    }
    poly(g,lime,[0,-89,17,-81,21,-68,15,-79,0,-87]);
    if(!small){
      poly(g,bronze,[11,-46,15,-53,17,-48,14,-40]);
      poly(g,gold,[11,-46,15,-53,14,-44]);
      stroke(g,0,-39,14,-47,10,1.8,bronze,gold);
      stroke(g,0,-36,14,-47,14,1.8,bronze,gold);
      stroke(g,hem-8,-8,34,-54,-14,3+kick,jade,green);
    }
    // 두 갈래로 갈라진 붉은 유리 잠금쇠
    poly(g,ink,[0,-74,9,-68,9,-59,0,-54]);
    poly(g,jade,[0,-74,9,-68,8,-62,7,-67]);
    poly(g,ruby,[1,-64,8,-67,6,-62,2,-62]);
    poly(g,big?gold:lime,[1,-66,10,-70,7,-68]);
    box(g,bone,5,-65,1,1);
    g.restore();
  }
  chip(g,0,-39,0,.72,true);g.restore();
}
// 초록 광선을 쏠 때마다 뾰족한 두 끝이 벌어지고 가운데 심의 빛이 줄어든다.
function wand(g,x,y,s,tilt,kick,big){
  place(g,x,y,0,1);g.scale(s,1);g.rotate(tilt);
  box(g,ink,-6,-2,22,5);box(g,bronze,-5,-1,21,3);box(g,gold,-4,-1,20,1);
  box(g,ink,4,-3,5,7);box(g,gold,5,-2,3,5);box(g,bone,5,-2,1,3);
  for(var i=-1;i<=1;i+=2){
    var h=i*(5+4*kick);
    poly(g,ink,[9,0,16,h,23,h,16,i*2,14,0]);
    poly(g,big?gold:ice,[10,0,16,h,22,h,16,h-i*2]);
  }
  chip(g,20,0,pi/2,.66-.21*kick,big);
  g.restore();
}
// 한 줄기의 꺾임은 같은 타격 동안 그대로 둔다. 겉빛이 먼저 가늘어지고 흰 심은 끝에 남는다.
function bolt(g,x,y,tx,ty,n,z,small){
  var dx=tx-x,dy=ty-y,l=Math.max(1,Math.hypot(dx,dy)),r=Math.min(7,l*.21);
  place(g,x,y,Math.atan2(dy,dx),1);g.lineJoin='bevel';g.lineCap='square';
  g.beginPath();g.moveTo(0,0);
  for(var j=1;j<7;j++)g.lineTo(round(l*j/7),round((j%2?1:-1)*r*(.65+.33*cos(n*5+j))));
  g.lineTo(l,0);
  function beam(w,c){g.lineWidth=w*z;g.strokeStyle=c;g.stroke();}
  if(!small)beam(2.15,'rgba(59,255,131,.28)');
  beam(1.15,jade);beam(.88,lime);beam(.38,bone);
  g.restore();
}
// 유리 해골은 좌우 한 쌍의 세공과 경첩으로 내리는 턱으로 나눈다. 위부터 한 줄씩 안개로 흩어진다.
var palette=[ink,jade,green,lime,ice,bone];
var mask=[
  '......00000',
  '....0012233',
  '..001234455',
  '.0123445554',
  '.1234555444',
  '02344544433',
  '02444443333',
  '02330000333',
  '02300000032',
  '01200000021',
  '01200000020',
  '.0120000230',
  '.0122333343',
  '..001344444',
  '....0230340',
  '....0120230'
];
// 가면 한쪽의 고정 무늬를 한 번만 새긴다. 턱과 눈, 흩어지는 조각은 매 박자 따로 움직인다.
var faces=[];
function face(crest){
  var key=crest?1:0;
  if(faces[key])return faces[key];
  var cv=document.createElement('canvas');
  cv.width=11;cv.height=mask.length;
  var g=cv.getContext('2d');
  for(var j=0;j<mask.length;j++){
    var row=mask[j];
    for(var k=0;k<row.length;k++)if(row[k]!=='.')box(g,palette[row[k]],k,j,1,1);
  }
  if(crest){
    box(g,jade,5,3,3,1);box(g,gold,6,3,3,1);
    box(g,bronze,8,4,3,2);box(g,gold,9,3,2,4);box(g,ruby,10,4,1,2);
  }
  faces[key]=cv;return cv;
}
function skull(g,x,y,big,t,small,fit){
  var rise=out(t/.36),fade=ramp((t-.82)/.52),z=(big?2.74:2.27)*(.52+.48*rise);
  var gap=round(2*sin(pi*ramp((t-.19)/.45)));
  place(g,x,y,0,z*fit);g.globalAlpha*=rise*(1-fade);
  if(!small){
    g.save();g.globalAlpha*=.29;
    for(var i=0;i<7;i++){
      var angle=i*2*pi/7+t*.7;
      oval(g,cos(angle)*8,sin(angle)*6-1,6,6,i%2?lime:green);
    }
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    if(!small){
      var d=sin(t*9+s);
      stroke(g,8,4,13+d,-9,7,3,green,ice);
      stroke(g,9,1,14-d,-5,8,1.5,jade,lime);
    }
    box(g,ink,-6,4,6,4+gap);box(g,ink,-5,7+gap,5,2);box(g,ink,-3,9+gap,3,1);
    box(g,jade,-5,6+gap,5,2);box(g,green,-3,8+gap,3,1);
    box(g,ice,-4,6+gap,1,1);box(g,ice,-2,6+gap,1,1);
    box(g,big?gold:bone,-5,4,1,3);
    var first=Math.max(0,Math.min(mask.length,Math.ceil(fade*20-1))),h=mask.length-first;
    if(h){
      g.imageSmoothingEnabled=false;
      g.drawImage(face(big&&fade<.12),0,first,11,h,-11,first-10,11,h);
    }
    for(var j=Math.max(0,first-4);j<first;j++){
      var breaks=fade*20-j-1;
      if(breaks<=3)box(g,j%2?ice:lime,-7-sin(j)*6+breaks,j-10-breaks*3,2,1);
    }
    if(fade<.42){
      box(g,jade,-7,-2,4,1);box(g,green,-6,-1,1,2);
      box(g,big?gold:lime,-6,-1,2,1);box(g,bone,-5,-1,1,1);
    }
    g.restore();
  }
  g.restore();
}
// 맞기 전에는 장막에서 지팡이 끝을 지나 적을 향한다. 맞은 조각만 들어 올려 해골 둘레에 꽂는다.
function seven(g,a,x,y,sx,sy,tx,ty,t,d,small,fit,drift){
  var s=a.s,n=a.taps.length,open=out(t/.16),lift=out(d/.41);
  for(var i=0;i<7;i++){
    var j=i%2?3-(i+1)/2:3+i/2,b=a.taps[i];
    var turn=(j-3)*.47,spin=turn+.33*sin(t*5);
    var xx=x+s*40*sin(spin)*open,yy=y-22-(40*cos(spin)+4)*open,r=s*spin,z=.91;
    if(b){
      if(!b.hit)continue;
      var spring=out((t+a.at-b.at)/.28);
      turn=(j-3)*.61;
      xx=tx+drift*lift+sin(turn)*spring*(16+(34*fit-16)*lift);
      yy=ty-(18+cos(turn)*14)*spring-lift*(22+16*cos(turn))*fit+(1-fit)*10*lift;
      r=turn;z=(.54+.26*lift)*fit*(1-ramp((d-.67)/.33));
    }else if(i===n){
      var q=ramp(1-(a.plan[i]-t)/(i?.095:.14)),h=ramp(q*2),u=ramp(q*2-1);
      xx+=(sx-xx)*h+(tx-sx)*u*.91;yy+=(sy-yy)*h+(ty-sy)*u*.91;
      r+=s*q*1.95;
    }
    if(z<.01)continue;
    if(!small&&b)stroke(g,tx,ty-34*lift,xx,yy,5*sin(turn),2*open,jade,lime);
    chip(g,xx,yy,r,z,true);
  }
}
// 실제로 깎인 기운만큼 땅의 금빛 못이 밖으로 뽑혀 나간다.
function shock(g,x,y,t,b,big,small){
  var q=out(t/.51),radius=(big?41:32)*q;
  place(g,x,y,0,1);g.globalAlpha*=1-ramp(t/.72);
  if(b.hit){
    g.save();g.scale(1,.59);
    D.stellar.brush.ring(g,0,0,radius+3,4,green,1);
    D.stellar.brush.ring(g,0,0,radius+1,2,ice,1);
    g.restore();
  }
  for(var i=0;i<10&&!small;i++){
    var a=i*pi/5,r=radius+2,j=i*10<b.loss?13*q:0;
    if(j)chip(g,cos(a)*(r+j),sin(a)*(r+j)*.62-9*sin(t*pi),a+pi/2,.58,true);
    if(b.hit)stroke(g,0,0,r*cos(a),r*sin(a)*.62,-5,4,jade,lime);
  }
  g.restore();
}
X.kind('jadeglass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var still=v.calmN,small=M.compactCast(v),big=a.big,s=a.s,n=a.taps.length,b=a.taps[n-1];
  var t=still?.25:v.gclk-a.at,age=b?v.gclk-b.at:1,d=a.end?age:0;
  var kick=still?0:1-ramp(age/(a.end?.32:.14)),open=still?1:out(t/.22)*(1-ramp((d-.1)/.66));
  var w=visible(v,a),x=u.x*16+8,y=u.y*16+8,tx=w&&w.x*16+8,ty=w&&w.y*16+6;
  if(!p.L){
    if(open>.01&&(!still||!a.end)){
      place(g,x-s*8,y+10,0,1);
      g.scale(1,Math.max(.65,Math.min(1,(y+8-v.cam.y)/(big?87:77))));
      curtain(g,0,0,open,t,kick,big,small);g.restore();
    }
    if(!still&&w&&a.end&&d<.72)shock(g,tx,ty+7,d,b,big,small);
    return;
  }
  var high=still?1:out(t/.15),tilt=-1.66+.78*high+.34*kick-.48*ramp(d/.37);
  var hx=x+s*5,hy=y-4-high*6,sx=hx+s*20*cos(tilt),sy=hy+20*sin(tilt);
  if(d<.44&&(!still||!a.end)){
    g.save();g.globalAlpha*=1-ramp((d-.11)/.33);
    wand(g,hx,hy,s,tilt,kick,big);
    D.stellar.brush.spark(g,sx,sy,6+3*high-4*kick,ice,1);g.restore();
  }
  if(!w)return;
  // 좁은 구경 창에서 유리 끝이 잘리거나 아래턱이 체력 줄을 가리지 않게 한다.
  var fit=Math.max(.72,Math.min(1,(ty-v.cam.y-14)/(big?66:56)));
  var edge=(big?44:38)*fit,drift=Math.max(-9,Math.min(9,
    Math.max(v.cam.x+edge,Math.min(v.cam.x+v.W/v.k-edge,tx))-tx));
  if(still){
    if(a.end&&b.hit&&d<1.2)skull(g,tx+drift,ty-15-28*fit,big,.42,true,fit);
    return;
  }
  if(b&&b.hit&&age<(a.end?.4:.16)){
    var power=1-ramp(age/(a.end?.4:.16));
    bolt(g,sx,sy,tx,ty,n,(a.end?big?10:8:4.6)*power,small);
    D.stellar.brush.spark(g,tx,ty,(a.end?16:8)*power,bone,1);
  }
  if(big&&d<1)seven(g,a,x,y,sx,sy,tx,ty,t,d,small,fit,drift);
  if(a.end&&b.hit&&d>.07&&d<1.42){
    var h=out((d-.07)/.35);
    skull(g,tx+h*drift,ty-16-h*(big?29:24)*fit-1.5*sin(d*6),big,d-.07,small,fit);
  }
}});
M.solo.beida={floor:0,delay:.04,span:1.01,
  scene:function(g,p){
    var a=p.jadeglass,u=a&&a.source;
    if(!u||u.gone||u.u.dead||u.u.veil||a.cut||a.end)return;
    // 장막 밖에 남은 빛줄기를 지팡이로 끌어온다.
    for(var j=0;j<3;j++){
      var t=(p.h+j/3)%1,d=(1-t)*38;
      stroke(g,p.x-a.s*(20+d),p.y-14-23*t,p.x+a.s*10,p.y-23,21*a.s,3*sin(pi*t),green,ice);
    }
  },
  draw:function(g,p,t,v){
    var a=p.jadeglass,u=a&&M.visibleCaster(v,a),w=u&&visible(v,a);
    if(!w||!a.end||v.calmN)return;
    // 체력이 차지 않았을 때는 유리를 적에게서만 거두고 빛은 시전자에게 돌려보내지 않는다.
    var x=w.x*16+8,y=w.y*16+7,tx=u.x*16+8,ty=u.y*16+4;
    var r=M.worn(v,w,'smudge');
    if(r&&r.a===a){
      for(var s=-1;s<=1;s+=2){
        var k=sin(pi*t),l=18*k;
        stroke(g,x+s*5,y+6,x+s*(9+l),y-12*k,s*18,4*k,jade,lime);
        chip(g,x+s*(9+l),y-12*k,s*2.3*t,.75*k,true);
      }
    }
    for(var i=0;i<a.taps.length;i++){
      if(!a.taps[i].heal)continue;
      var h=sat(1.72*t-.12*i),q=ramp(h),z=sin(pi*h);
      if(!h||h>=1)continue;
      var mx=x+(tx-x)*q,my=y+(ty-y)*q+z*(21+i%3*6);
      stroke(g,mx+(x-tx)*.23,my+z*7,mx,my,a.s*7,5*z,green,bone);
      chip(g,mx,my,-a.s*(.5+2*h),.57*z,true);
    }
  }
};
})(DS);
