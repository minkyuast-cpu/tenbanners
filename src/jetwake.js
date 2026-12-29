// 낮게 세 번 꺾는 점사와 역추진으로 떠서 쏘는 마지막 한 발. 남겨 둔 핀은 각성의 실제 표식에만 걸린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,cos=Math.cos,sin=Math.sin,pi=Math.PI;
var ink='#191927',iron='#414751',tin='#96a396',silver='#d4dfc5',rust='#a52d26',
    fire='#ff6228',sun='#ffb03a',hot='#fff0b0',white='#fffbe0',smoke='#6a665e';
function read(c,ev,i){
  var a=c.jet,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[],n:a.taps.length};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&!w.u.veil)
      b.hits.push({x:w.x*16+8,y:w.y*16+6});
    if(a.big&&e.last&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',pin);a.marked.push(h.id);
    }
  }
  if(!b.hits.length)return;
  // 끝 칸이 비어도 실제로 맞은 가장 먼 적에게서만 탄두가 터진다.
  var q=b.hits[0],k;
  for(k=1;k<b.hits.length;k++){
    var r=b.hits[k];
    if((r.x-q.x)*a.dx+(r.y-q.y)*a.dy>0)q=r;
  }
  if(!e.last){
    if(!a.aim)a.turn=Math.min(102,Math.max(72,(q.x-a.x)*a.s+52));
    a.aim=q;
    if(a.group!==e.i){a.group=e.i;c.sfx('hf_laser').shake(.16).stop(.02);}
    return;
  }
  a.blast=q;
  var x=q.x/16-.5,y=q.y/16-.375;
  if(a.big){
    c.boom('boom').shake(.46).stop(.09).light(x,y,56,sun,.85,.45);
    if(!c.calm){
      c.fx('shock',{x:x,y:y,r0:6,r:58,w:5,c:sun,dust:smoke,dur:.5});
      c.burst(x,y-.5,[sun,hot,rust,smoke],18,{spd:90,up:70,grav:140,life:.7,size:3});
    }
  }else c.sfx('hf_laser').shake(.3).stop(.05);
  c.fx('crack',{x:x,y:y+.2,r:a.big?36:26,n:a.big?8:7,c:a.big?sun:fire,dur:a.big?2:1.6});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('boba',big),{guest:'boba',tier:big?5:4,own:1,
    motion:big?'역추진으로 솟아올라 곡사로 추적 핀 박기':'낮게 선회하며 두 발씩 세 번 점사하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+1).castPose(sun).sfx('hf_fire');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'jet',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,dx:c.dx,dy:c.dy,
        s:c.dx<0||!c.dx&&c.u.face<0?-1:1,taps:[],marked:[],times:M.beatTimes(c.S),power:mark&&mark.p});
      M.windup(c,'rise',c.S.beats[0],big?5:3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('jetSweep',{a:a,dur:c.e.dur+1});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 갑옷에 박힌 얇은 금속 핀. 걸음과 공격에 뒤로 젖혀지고 맞을 때 두 날개가 접힌다.
function pin(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,thrust=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var d=4-3*hit,press=v.calmN?0:1-ramp((v.gclk-a.end.at)/.33);
  place(g,-4-1.5*thrust,-4+walk*.8-hit,.2+walk*.18+.45*thrust,.78+.33*press);
  poly(g,ink,[2,1,-2,2,-7,d+1,-6,0,-8,-d-2,-1,-2]);
  poly(g,fire,[1,0,-6,d,-4,0,-6,-d-1]);
  box(g,-6,-1,8,2,ink);box(g,-5,-1,5,1,hot);box(g,-2,-1,2,2,sun);
  if(hit>.05)stroke(g,-1,0,-7-hit*5,-3*hit,2,3*hit,fire,white);
  g.restore();
}
// 제동 때 아래로 벌어지는 두 번째 노즐. 짧은 불심과 길게 흘러가는 불꽃을 나눠 찍는다.
function nozzle(g,k,fl,wide){
  place(g,-17,-7,.95*(1-k),1);
  var t=15+fl*18;
  poly(g,rust,[-4,6,-5,11,-3,14,-1,t+4,2,t*.73,4,10,3,6]);
  poly(g,sun,[-3,7,-3,12,-1,12,-1,t,2,t*.58,3,8]);
  poly(g,white,[-2,7,-1,t*.59,2,7]);
  poly(g,ink,[-4,-7,2,-7,4,-4,3,2,5,6,5,8,-5,8,-5,6,-3,2]);
  box(g,-3,-6,5,8,iron);box(g,-3,-6,2,8,tin);box(g,-3,-3,6,2,rust);
  box(g,-4,5,8,2,sun);box(g,-3,5,3,1,hot);
  if(wide){
    poly(g,ink,[-3,-4,-10-6*k,-11,-11-6*k,-6,-5,1,-2,1]);
    poly(g,tin,[-4,-3,-9-6*k,-9,-10-6*k,-6,-5,-1]);
    box(g,-3,-3,3,3,silver);
  }
  g.restore();
}
// 화면의 큰 그림은 원래 옆모습을 그대로 사용한다. 몸이 기울 때 총구의 끝도 같은 축으로 옮긴다.
function pilot(g,a,t,end,last,small,still){
  var big=a.big,times=a.times,brake=big?ramp((t-times[times.length-2])/.19):0;
  var leave=end<0?0:ramp(end/(big?.54:.61)),kick=last?1-ramp((t+a.at-last.at)/.09):0;
  // 첫 점사 뒤 목표를 가로질러 반대쪽에서 몸을 돌린다. 저공 선회와 수직 제동의 높이를 달리한다.
  var lift=out(t/times[0]),pass=ramp((t-times[0])/(big?.34:.39)),bank=ramp((pass-.39)/.45);
  if(still){kick=leave=0;lift=pass=bank=1;brake=big?1:0;}
  var z=small?.75:big?1.24:1.12,s=a.s*(bank<.5?1:-1),swing=1-.46*sin(bank*pi);
  var x=a.x+a.s*((still?84:a.turn||90)*pass-17+lift*10+12*brake-leave*41)-s*kick*3;
  var y=a.y+8-11*lift-13*brake-20*leave+(still?0:3*sin(18*t)-2*kick-13*sin(pi*pass));
  var angle=.06+.21*lift+.21*brake-.39*leave-.12*kick-.49*sin(pi*pass);
  var fl=still?.53:.4+.26*lift+.24*brake+.12*sin(46*t)+.12*kick;
  g.save();g.globalAlpha*=sat(.35+t*8)*(1-leave);
  if(!small){g.save();g.globalAlpha*=.32;P.oval(g,x,a.y+8,15*z,4,ink);g.restore();}
  place(g,x,y,angle*s,z);g.scale(s*swing,1);
  D.WI_FXH.flightBody(g,still?0:sin(t*17)*3,fl);
  nozzle(g,brake,fl,big);
  box(g,23,-16,6,1,tin);box(g,29,-16,2,3,kick>.5?hot:fire);
  if(!small&&kick>.1)poly(g,sun,[31,-14,35,-16,38+8*kick,-14,35,-13]);
  g.restore();g.restore();
  return {x:x+s*z*(32*swing*cos(angle)+14*sin(angle)),y:y+z*(32*swing*sin(angle)-14*cos(angle))};
}
// 여덟 번째 불꽃이 꺼진 뒤 포물선을 그린다. 끝점이 아닌 명중 사건이 폭발을 연다.
function rocket(g,from,to,q,small,s){
  var dx=to.x-from.x,dy=to.y-from.y,lift=small?10:20;
  var bend=s*(small?11:21);
  var x=from.x+dx*q-bend*sin(pi*q),y=from.y+dy*q-lift*sin(pi*q);
  for(var i=0;i<(small?4:10);i++){
    var p=q-i*.075;if(p<0)break;
    var ox=from.x+dx*p-bend*sin(pi*p),oy=from.y+dy*p-lift*sin(pi*p)-i*.7,r=2+i*.43;
    g.save();g.globalAlpha*=.88-i*.08;
    P.oval(g,ox,oy,r+1,r,smoke);P.oval(g,ox+1,oy-1,r,r*.75,silver);
    g.restore();
  }
  place(g,x,y,Math.atan2(dy-lift*pi*cos(pi*q),dx-bend*pi*cos(pi*q)),small?.76:1);
  poly(g,ink,[-8,-5,-3,-3,5,-3,10,0,5,3,-3,3,-8,5]);
  poly(g,rust,[-7,-4,-3,-2,5,-2,9,0,5,2,-3,2,-7,4]);
  poly(g,sun,[-7,-2,-18,0,-7,2]);box(g,-10,-1,4,2,hot);
  box(g,-4,-2,8,1,silver);box(g,1,-2,2,4,fire);g.restore();
}
// 옆으로 벌어진 연기 사이로 아홉 갈래 섬광이 터지고 가장자리부터 잦아든다.
function burst(g,q,t,small,still){
  if(t<0||t>=.98)return;
  var k=still?.58:out((t+.04)/.47),radius=(small?36:58)*k;
  place(g,q.x,q.y-7,0,1);g.globalAlpha*=1-ramp((t-.35)/.63);
  for(var i=0;i<(small?4:8);i++){
    var angle=i*(small?.5:.25)*pi,x=cos(angle)*radius*.71,y=sin(angle)*radius*.43-12*k;
    var r=radius*(i%2?.28:.39);
    g.save();g.globalAlpha*=.68;
    P.oval(g,x,y,r,r*.92,smoke);P.oval(g,x,y-5,r*.86,r*.81,tin);g.restore();
  }
  g.save();g.globalAlpha*=1-ramp((t-.25)/.47);
  for(var j=0;j<2;j++){
    var R=radius*(j?.76:.98);g.fillStyle=j?sun:fire;g.beginPath();g.moveTo(R,0);
    for(i=1;i<18;i++){
      var d=i%2?R*.32:R;
      g.lineTo(cos(i*pi/9)*d,sin(i*pi/9)*d);
    }
    g.closePath();g.fill();
  }
  P.oval(g,0,0,radius*.44,radius*.39,hot);
  P.oval(g,0,-1,radius*.27,radius*.23,white);g.restore();
  // 중심이 꺼질 때 먼저 튀어 오른 쇳조각들이 지면의 균열 둘레로 떨어진다.
  if(!small)for(i=0;i<9;i++){
    var a=i*2*pi/9,h=sat((t-.09-i*.008)/(.62+.08*(i%3)));
    if(h<=0||h>=1)continue;
    var reach=21+37*out(h),height=(20+i%3*11)*sin(h*pi);
    x=cos(a)*reach;y=sin(a)*reach*.41+12*h-height;
    stroke(g,x-8*cos(a)*(1-h),y-21*h+9,x,y,1,3.5,fire,hot);
    place(g,x,y,a+4*h,.88+h*.3);
    box(g,-2,-3,4,6,rust);box(g,-2,-3,3,4,sun);box(g,-2,-3,2,3,white);
    g.restore();
  }
  g.restore();
}
X.kind('jetSweep',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,last=a.taps[a.taps.length-1],end=a.end?v.gclk-a.end.at:-1;
  var small=M.compactCast(v),still=v.calmN,big=a.big;
  if(end>.98)return;
  var muzzle=end<.61?pilot(g,a,t,end,last,small,still):null;
  if(big&&!a.end&&a.aim&&a.taps.length===a.times.length-1){
    var start=a.times[a.times.length-2],q=sat((t-start)/(a.times[a.times.length-1]-start));
    rocket(g,muzzle,a.aim,still?.56:q*q,small,a.s);
  }
  // 점사 간격이 짧아져도 총구와 맞은 곳은 실제로 받은 박자만 따라간다.
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],age=v.gclk-b.at;
    if(age>.145)break;
    if(!b.hits.length)continue;
    var n=b.n%b.hits.length,bright=1-ramp(age/.145);
    g.save();g.globalAlpha*=bright;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],u=h.x,y=h.y;
      if(j===n&&(!big||b!==a.end)){
        stroke(g,muzzle.x,muzzle.y,u,y,0,3.4,fire,sun);
        stroke(g,muzzle.x,muzzle.y,u,y,0,1.4,white,hot);
      }
      var k=(b===a.end?15:8)*(still?1:.75+.4*bright),dy=((i+j)%2?1:-1)*k;
      if(j!==n){
        var reach=k*(.48+.13*((j+i)%3));
        stroke(g,u-a.s*2,y+2,u+a.s*reach,y-dy*.73,j%2?1:-1,3,fire,hot);
        if(!small)box(g,u-1,y-1,2,2,white);
      }else{
        stroke(g,u-a.s*k,y+dy*.66,u+a.s*k,y-dy*.66,0,4,fire,hot);
        stroke(g,u-k*.26,y-dy,u+k*.26,y+dy,0,3,sun,white);
      }
    }
    g.restore();
  }
  if(big&&a.blast)burst(g,a.blast,end,small,still);
}});
M.solo.boba={floor:0,delay:.09,span:.7,
  scene:function(g,p){
    var a=p.jet;if(!a||a.cut||a.end)return;
    // 지면에 비친 역추진 불빛이 옆으로 갈라진다.
    var d=out(p.t/.28)*18;
    for(var i=-1;i<=1;i+=2)stroke(g,p.x,p.y+6,p.x+i*d,p.y+7,-2*i,3,fire,hot);
  },
  draw:function(g,p,t,v){
    var a=p.jet;
    if(!a||!a.end||!a.blast||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marked.length;i++){
      var w=v.vu[a.marked[i]],r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var side=i%2?1:-1,k=ramp((t-.06*(i%3))/.85),x=w.x*16+8-(w.u.face<0?-4:4),y=w.y*16+4;
      var ox=a.blast.x+side*21,oy=a.blast.y-14;
      var px=ox+(x-ox)*k,py=oy+(y-oy)*k-22*sin(pi*k);
      stroke(g,px+(ox-px)*.38,py-10*k,px,py,3*side,4*(1-k),fire,hot);
      place(g,px,py,side*pi*k,1-k*.66);box(g,-2,-4,4,7,ink);box(g,-1,-3,2,5,sun);box(g,-1,-3,2,2,white);g.restore();
    }
  }
};
})(DS);
