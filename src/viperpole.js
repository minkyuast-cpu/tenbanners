// 창대로 똬리를 풀면 창끝에서 독사가 튀어나온다. 발목을 감은 꼬리와 갑옷에 꽂힌 이는 따로 풀린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin;
var ink='#16112a',deep='#113348',pine='#07624c',jade='#10be68',lime='#9aff36',mint='#d2ff85',
    plum='#651235',ruby='#c21936',red='#ff3743',pink='#ffa286',umber='#873921',gold='#ffac25',
    sand='#fff37d',ivory='#ffffe6',steel='#51799a',sky='#9fefff';
function read(c,events,i){
  var e=events[i],a=c.viper,v=c.V,ids=e.ids||[],tap={at:v.gclk,hits:[]};
  a.taps.push(tap);if(e.last)a.end=tap;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    // 피해가 방패에 막혀도 상태는 따로 살핀다. 같은 묶음 안에서 교체된 독은 남기지 않는다.
    if(e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',coil);w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
    }
    if(e.last&&h.t==='buff'&&h.s==='def'&&!w.u.dead){
      M.claspLoss(c,w,events,i,fang);
      if(w.splinter&&w.splinter.a===a){w.splinter.full=w.u.buffs.def.t;a.cracks.push(h.id);}
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))
      tap.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    if(a.slow.length||a.cracks.length)c.sfx('poison');
    if(!tap.hits.length)return;
    c.boom('slash').stop(a.big?.071:.046).shake(a.big?.33:.22);
    if(!c.calm)c.lunge(a.dx,a.dy);
  }else if(tap.hits.length&&(!a.big||a.taps.length%4===1)){
    c.sfx('slash').shake(.07);
    M.windup(c,'back',.12,2.5);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('oberyn',big),{guest:'oberyn',tier:big?5:4,own:1,
    motion:big?'창을 휘둘러 두 독사의 이빨 꽂기':'창을 돌려 독사 꼬리로 발목 감기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(lime).sfx('whirl');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1],n=Math.hypot(dx,dy);
      dx=n?dx/n:c.dx;dy=n?dy/n:c.dy;
      var a=M.bindCast(c,'viper',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+7,
        dx:dx,dy:dy,angle:Math.atan2(dy,dx),len:n*16,s:dx<0?-1:1,
        times:M.beatTimes(c.S),span:c.e.dur,taps:[],push:[],slow:[],cracks:[]});
      M.windup(c,'spin',big?.13:a.times[0],3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('viperWind',{a:a,dur:a.span+1.37});
      c.fx('viperBite',{a:a,dur:a.span+.91});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 남은 시간만큼 조이는 꼬리. 걸을 때 앞발을 따라 끌리고, 휘두를 때 뒤로 잡아당긴다.
function coil(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.slow.t/w.snare.full),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var l=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,walk*.8-l,-1.7-.24*walk,.14*walk-.28*l,.88);
  var x=7+2*l+2*(1-f);
  poly(g,ink,[-x,-4,-x+4,-2,4,-1,x,-4,x,0,5,2,-4,2,-x,0]);
  poly(g,jade,[-x+1,-2,-3,-1,4,0,x-1,-2,4,1,-4,1]);
  box(g,lime,-4,-1,3,1);box(g,mint,1,0,3,1);
  place(g,-x+2,-1,.45*f-.55*l,.6+.4*f);
  poly(g,ink,[2,0,-2,1,-5,-3,-5,-6,-3,-3,0,-4,3,-3]);
  poly(g,lime,[1,0,-2,0,-4,-4,-3,-2,1,-3]);g.restore();g.restore();
}
// 떨어진 방어는 금이 간 금속판에 꽂힌 이로 그린다.
function fang(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.buffs.def.t/w.splinter.full),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var walk=v.calmN?0:step===1?1:step===2?-1:0,l=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,3+.51*walk+l,-6.2+.35*walk+.45*hit,-.47+.35*hit-.48*l,.66+.22*f);
  for(var j=-1;j<=1;j+=2){
    place(g,j*(1.2+hit),0,j*.31,1);g.scale(j,1);
    poly(g,ink,[-1,-3,3,-4,4,1,1,4,-1,1,1,0]);
    poly(g,a.big?red:gold,[0,-2,2,-3,3,1,1,3,2,0]);g.restore();
  }
  poly(g,ink,[-1,2,-1,-4,5,-7,5,-3]);
  poly(g,ivory,[0,1,0,-4,4,-6,3,-3]);box(g,lime,0,0,1.4,1.4);g.restore();
}
// 창끝 양옆의 두 갈고리, 철심, 노끈과 손목 뒤의 무게추를 한 축으로 돌린다.
function staff(g,len,k,small){
  var start=-22,end=len-16,span=end-start;
  box(g,ink,start,-2.2,span,4.4);box(g,umber,start,-1.1,span,2.2);box(g,gold,start,-1.1,span,1);
  for(var j=0;j<4;j++){
    var xx=start+3+j*5;
    box(g,ink,xx,-2.5,3,5);box(g,j%2?sand:gold,xx+1,-1.7,1.4,3.4);
  }
  poly(g,ink,[-32,0,-23,-4,-17,0,-23,4]);poly(g,steel,[-30,0,-23,-3,-20,0,-23,2]);
  poly(g,ivory,[-30,0,-23,-3,-20,0]);
  place(g,end,0,0,1);
  if(!small){
    stroke(g,0,1,-29,7+9*k,15*k,6,ruby,red);
    stroke(g,1,-1,-24,1+7*k,10*k,4,red,pink);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,-1,0,0,1);g.scale(1,s);
    poly(g,ink,[-7,0,-4,-5,0,-7,8,-8,4,-5,2,-1]);
    poly(g,gold,[-5,-1,-4,-4,0,-6,5,-7,2,-5,1,-2]);g.restore();
  }
  poly(g,ink,[-3,0,4,-5,9,-4,21,0,9,4,4,5]);
  poly(g,steel,[0,0,5,-4,18,0,5,3]);
  poly(g,sky,[0,0,5,-4,18,0,5,1]);poly(g,ivory,[2,-1,5,-4,18,0,6,-1]);
  poly(g,ink,[-3,0,4,-2,12,0,4,2]);poly(g,lime,[-1,0,4,-1,9,0,4,1]);
  g.restore();
}
// 턱을 귀밑 경첩에서 따로 돌려 물 때 이빨이 포개지고, 물러날 때 혀만 한 번 더 나온다.
function jaws(g,jaw,fire,small,t){
  var dark=fire?plum:deep,skin=fire?ruby:pine,lit=fire?red:jade,edge=fire?gold:lime;
  poly(g,ink,[-12,-4,-9,-9,-4,-8,4,-5,7,1,0,8,-7,10,-12,6]);
  poly(g,skin,[-11,-3,-8,-7,2,-4,4,2,-6,8,-10,5]);
  poly(g,plum,[0,0,16,-3-jaw*9,11,0,16,3+jaw*8]);
  if(jaw>.25&&!small){
    var r=21+sin(t*31)*4;
    poly(g,red,[3,0,15,-1,r,-4,r-2,-1,r+1,2,16,1,4,1]);
  }
  place(g,0,0,.55*jaw,1);
  poly(g,ink,[-5,-1,18,-1,17,3,12,6,2,7,-5,4]);
  poly(g,gold,[-4,1,16,0,14,3,4,6,-2,4]);poly(g,sand,[-3,1,15,1,11,3,3,4]);
  poly(g,ivory,[8,1,10,-3,10,1]);g.restore();
  place(g,0,0,-.54*jaw,1);
  poly(g,ink,[-10,-4,-8,-9,0,-12,7,-10,8,-7,16,-6,20,-2,18,2,-1,2,-7,5]);
  poly(g,dark,[-9,-4,-7,-8,0,-10,6,-9,8,-6,16,-5,18,-1,17,1,0,0,-5,3]);
  poly(g,lit,[-8,-4,-6,-8,0,-10,6,-9,7,-6,15,-5,17,-2,5,-3,0,-1,-5,0]);
  poly(g,edge,[-8,-4,-6,-8,0,-10,6,-9,7,-6,2,-7,-2,-6]);
  poly(g,sand,[-3,1,9,-1,18,-1,17,1,1,1,-4,3]);
  poly(g,ink,[0,-7,8,-6,6,-3,3,-3]);box(g,gold,3,-6,3,2);box(g,ink,4,-6,1,2);
  box(g,ivory,2,-7,2,1);box(g,ink,14,-4,2,1);
  for(var i=0;i<2;i++){
    place(g,14-i*5,0,0,1-i*.23);
    poly(g,ink,[-3,0,2,0,1,5,-2,9,-1,4]);
    poly(g,ivory,[-2,0,1,0,0,5,-1,7]);g.restore();
  }
  if(!small)poly(g,ivory,[-5,-8,0,-10,5,-9,0,-8]);
  g.restore();
}
// 꼬리에서 목으로 갈수록 두꺼워지는 한 줄. 배와 등의 경계가 굽는 자리마다 비늘도 같이 돈다.
function serpent(g,a,t,d,fire,small,still){
  var big=a.big,sign=fire?-1:1,beat=a.taps.length;
  var phase=still?0:t/a.span,open=still?1:out(phase*1.24),release=still?0:ramp((d-.72)/.59);
  if(release===1)return;
  var load=still?0:sin(pi*sat((phase-.43)*1.75)),rise=still?0:sin(pi*sat(d/1.28));
  var reach=a.len,run=(.21+.79*open)*(1-release);
  var x=(reach-8)*run-(fire?11:0)+load*5;
  var y=-17-6*open-8*rise+4*load-(fire?3:0);
  var mouth=still?.46:d>0?.16+.8*rise:.12+.85*ramp((phase-.26)/.73);
  var z=(big?1.34:1.19)*(small?.75:1)*(1-.71*release)*(fire?.81:1)*(.66+.34*open);
  var n=small?10:19,curve=[],i;
  var dark=fire?plum:deep,mid=fire?ruby:pine,top=fire?red:jade,light=fire?gold:lime;
  g.save();g.scale(1,sign);g.globalAlpha*=1-release;
  var wiggle=still?0:3.4*phase+5*d+(fire?pi:0);
  for(i=0;i<=n;i++){
    var f=i/n,bend=sin(pi*f),cx=-12+(x+12)*f-12*sin(f*2*pi)*(1-run);
    var cy=y*ramp(f)+sin(f*3*pi-wiggle)*bend*(9+7*(1-run))+9*bend*(1-run);
    curve.push({x:cx,y:cy,r:(1+6.6*f)*z});
  }
  // 세로로 세운 창도 같은 축에서 좌우로 감긴다.
  function band(c,u,l){
    var k,q;
    g.beginPath();
    for(k=0;k<=n;k++){q=curve[k];g.lineTo(q.x,q.y+u*q.r);}
    for(k=n;k>=0;k--){q=curve[k];g.lineTo(q.x,q.y+l*q.r);}
    g.closePath();g.fillStyle=c;g.fill();
  }
  band(ink,-1.22,1.22);band(dark,-1,1);band(mid,-.96,.7);
  band(top,-.91,.33);band(light,-.85,-.59);band(sand,.45,.61);
  if(!small)for(i=4;i<n-1;i+=2){
    var q=curve[i],q0=curve[i-1],q1=curve[i+1];
    place(g,q.x,q.y,Math.atan2(q1.y-q0.y,q1.x-q0.x),q.r*.14);
    poly(g,dark,[-5,-4,0,-2,4,-5,2,0,0,2,-2,0]);box(g,light,-1,-2,2,2);g.restore();
  }
  var tip=still?0:d>0?.39-.76*rise:.18+.28*load;
  if(fire)tip-=.13;
  if(!still&&!a.end)tip+=.055*(beat%2?1:-1);
  place(g,x,y,tip,z);g.scale(1,sign);jaws(g,mouth,fire,small,t);g.restore();g.restore();
}
// 칸 끝이 막힌 판에서는 창과 뱀이 함께 짧아진다. 찌를 때도 뒤에 달린 추는 손목을 지나치지 않는다.
function spin(g,a,t,d,small,still){
  if(d>.53)return;
  var T=a.times,idx=Math.min(a.taps.length,T.length-1),start=T[idx-1]||0;
  var u=sat((t-start)/(T[idx]-start)),side=idx%2?1:-1;
  var prep=still?1:out(t/(a.big?.096:T[0])),pull=still?0:ramp((d-.08)/.45);
  var kick=still||a.end?0:sin(pi*u);
  var reach=Math.max(23,Math.min(47,a.len*.64)),len=reach-8*kick;
  var turn=(1-prep)*(a.big?-1.34:-4.63)+(a.big?.26:-.19)*side*kick+pull*2.4;
  if(still){turn=-.45;len=reach;}
  var x=6+(prep-pull)*4+(a.end?3:0);
  place(g,x,-4,turn,(1-.52*pull)*(small?.86:1));g.globalAlpha*=1-pull;
  if(!small&&!still){
    stroke(g,len+3,-2,len-26,-side*(13+17*kick),24*side,9,gold,ivory);
    stroke(g,len-4,1,len-29,side*(10+9*kick),-9*side,6,jade,mint);
  }
  staff(g,len,still?0:sin(t*22),small);g.restore();
}
X.kind('viperWind',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,d=a.end?v.gclk-a.end.at:0;
  if(d>=1.31||still&&a.end)return;
  var t=v.gclk-a.at,small=M.compactCast(v);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  serpent(g,a,t,d,false,small,still);
  if(a.big)serpent(g,a,t,d,true,small,still);
  g.restore();
  if(!a.end||!a.push.length||d>.38)return;
  for(var i=0;i<a.push.length;i++){
    var z=a.push[i],k=1-ramp(d/.38);
    for(var s=-1;s<=1;s+=2)
      stroke(g,z.x+3*a.dy*s,z.y-3*a.dx*s,z.x+z.dx,z.y+z.dy,4*s,5*k,plum,gold);
  }
}});
// 배속에서 여러 타가 한 장에 모이면 마지막 순간에 닿은 곳의 두 갈래 창끝만 남긴다.
X.kind('viperBite',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1],w=M.visibleCaster(v,a);
  if(!w||v.calmN&&a.end)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  spin(g,a,v.gclk-a.at,d,small,v.calmN);g.restore();
  if(!b||v.calmN)return;
  var age=v.gclk-b.at,last=!!a.end,frac=sat(age/(last?.32:.13)),s=a.taps.length%2?1:-1;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],victim=v.vu[h.id];if(!victim||victim.gone||victim.u.veil)continue;
    if(frac<1){
      place(g,victim.x*16+8,victim.y*16+7,a.angle+(last?0:s*.39),(last?.82:.62)*(1-frac*frac));
      g.scale(1,s);
      poly(g,ink,[-15,-7,0,-4,8,-10,5,-3,14,-1,4,2,7,8,-1,3,-11,5,-4,0]);
      poly(g,a.big?gold:lime,[-13,-6,1,-3,6,-7,3,-2,12,-1,2,1,5,6,-1,2,-9,4,-2,0]);
      poly(g,ivory,[-11,-5,0,-2,8,-1,0,0,-7,3,-1,0]);g.restore();
    }
    if(!last||small||age>.51)continue;
    for(var j=-1;j<=1;j+=2){
      var r=age/.51,dx=j*(6+13*r),dy=-4*r*(1-r)*(14+6*((i+j+1)%3));
      place(g,h.x+dx,h.y+dy,j*r*5,1-r*r);
      poly(g,ink,[0,-5,3,0,2,3,-2,3,-3,0]);poly(g,lime,[0,-3,2,0,1,2,-2,1]);
      box(g,ivory,-1,0,1,1);g.restore();
    }
  }
}});
M.solo.oberyn={floor:0,delay:.12,span:.68,
  scene:function(g,p){
    var a=p.viper;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var r=out(p.t/a.span);
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-13,-6*s,a.len*r,0,21*s,5,deep,s<0?lime:gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.viper;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    // 송곳니가 빠질 때 깨진 판은 어깨에서 떨어지고 금은 방어가 회복될 때까지 남는다.
    for(var i=0;i<a.cracks.length;i++){
      var w=v.vu[a.cracks[i]],r=w&&M.worn(v,w,'splinter');if(!r||r.a!==a)continue;
      var q=ramp(t),s=i%2?-1:1;
      place(g,w.x*16+8+s*(4+13*q),w.y*16+6-64*q*(1-q)+10*q,s*5*q,1-q*.65);
      poly(g,ink,[-5,-4,3,-5,5,0,0,6,-4,2,-1,1]);
      poly(g,steel,[-3,-3,2,-4,4,0,0,4,-2,2,1,1]);
      poly(g,sky,[-3,-3,2,-4,3,-1,0,-2]);box(g,ivory,-1,-3,2,1);
      g.restore();
    }
  }
};
})(DS);
