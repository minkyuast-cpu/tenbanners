// 네 묶음의 발차기와 지팡이 한 번. 남은 회피만큼 복숭아 꽃잎이 발밑에 맺힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#211427',bark='#572035',wood='#ac552a',sun='#ffb539',gold='#ffea96',white='#fffef0',
    pine='#084450',leaf='#009376',jade='#43f2a5',mist='#c4fff1',rose='#ce2157',pink='#ff859a',blush='#ffcfce';
function keep(a,w,v){
  var b=a.guard;
  return b===w.u._wDg&&b.t>v.sim.t&&(b.n>0||!!(a.turn&&!v.calmN&&v.gclk-a.turn.at<.31));
}
// 빗나간 공격을 모두 되치지는 않는다. 남은 횟수가 줄고, 실제로 그 공격자가 맞은 경우만 지팡이를 뻗는다.
function onMiss(v,ev,i){
  var e=ev[i],w=v.vu[e.id],a=w.attire.a,b=a.guard;
  if(w.u._wDg!==b||w.u.dead||b.t<=v.sim.t||a.left<=b.n)return;
  var used=a.left-b.n,miss=1;
  for(var j=i+1;j<ev.length;j++)if(ev[j].t==='miss'&&ev[j].id===e.id)miss++;
  // 장비의 회피와 섞여 어느 적의 공격을 피했는지 모르면 꽃잎의 수만 맞춘다.
  if(used!==miss){a.left=b.n;return;}
  a.left--;
  var q=v.vu[e.by],h=ev[i+1];
  if(!q||q.gone||q.u.veil||w.u.veil||q.u.side===w.u.side)return;
  var back=h&&h.t==='hit'&&h.by===a.id&&h.id===e.by&&h.v>0&&!h.series&&
    D.fpDist(w.u,q.u)<=2;
  a.turn={at:v.gclk,id:e.by,back:!!back,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16};
}
function equip(c,ev,i){
  var w=c.v,b=c.u._wDg,a=c.reed;
  if(!w||w.gone||w.u.dead||!b||b.t<=c.V.sim.t)return;
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(h.t==='wiMark'&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)return;
  }
  var grant=c.S.eff.find(function(e){return e.t==='wDodge';});
  if(!grant||b.ctr!==grant.ctr)return;
  a.guard=b;a.left=grant.n;
  M.wearWhile(c,keep,stance);w.attire.onMiss=onMiss;
}
function read(c,events,i){
  var a=c.reed,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var b={at:v.gclk,id:id,group:e.i,hit:false};
  a.taps.push(b);a.tid=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.id===a.id&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)equip(c,events,i);
    if(h.id!==id||!w||w.gone||w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&h.series===c.qid)b.hit=true;
    if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))a.push={x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16};
  }
  if(e.last)a.end=b;
  if(!b.hit)return;
  if(e.last){
    c.boom('mon_judge').shake(a.big?.44:.34).stop(a.big?.09:.07);
    if(!c.calm)c.light(w.x,w.y,45,jade,.69,.35);
  }else if(e.t==='beat'){
    c.sfx('kick').shake(.16).stop(.02);
    if(!c.calm)c.pose('hop',.12,3);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shifu',big),{guest:'shifu',tier:big?5:4,own:1,
    motion:big?'꽃잎 셋을 두르고 지팡이로 되치기':'발차기 뒤 지팡이로 밀고 비키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.4:.32).castPose(jade).sfx('leap');
      if(!c.calm)c.pose('hop',.16,4);
      var a=M.bindCast(c,'reed',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],
        x:c.cx*16+8,y:c.cy*16+6,s:c.dx<0?-1:1,span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('reedPond',{a:a,dur:a.span+1.25});
        c.fx('reedStrike',{a:a,dur:a.span+.92});
      }
    },cancel:M.cancelCast
  });
});
function petal(g,x,y,r,z,pale){
  place(g,x,y,r,z);
  poly(g,rose,[-6,0,-1,-4,4,-4,6,-2,4,0,6,2,3,4,-2,3]);
  poly(g,pale?blush:pink,[-5,0,-1,-3,4,-3,3,0,5,2,3,3,-1,2]);
  poly(g,white,[-4,0,0,-2,3,-2,1,-1]);g.restore();
}
function star(g,x,y,r){
  place(g,x,y,.16,r);
  poly(g,white,[0,-1,.2,-.16,1,0,.18,.2,0,1,-.23,.18,-1,0,-.16,-.2]);g.restore();
}
// 단단한 나뭇결이 굽은 지팡이. 손잡이 쪽은 가죽끈, 치는 쪽은 옥을 물린 금테다.
function staff(g,big,small){
  poly(g,ink,[-19,-3,-12,-4,17,-3,29,-4,49,-3,55,-5,61,-2,62,2,56,5,50,3,23,2,-18,4]);
  poly(g,wood,[-18,-2,15,-2,30,-3,55,-2,54,2,27,1,-18,3]);
  poly(g,sun,[-13,-2,16,-2,30,-3,52,-2,31,-1,14,-1,-12,1]);
  poly(g,bark,[-10,-3,10,-3,9,3,-12,3]);
  if(!small)for(var i=-10;i<9;i+=4)poly(g,wood,[i,-3,i+3,-3,i+1,3,i-2,3]);
  for(var j=0;j<3;j++){
    var x=j===0?-17:j===1?10:48;
    poly(g,ink,[x,-4,x+5,-4,x+5,3,x,4]);
    poly(g,big?gold:sun,[x+1,-3,x+4,-3,x+4,2,x+1,3]);
  }
  oval(g,57,0,6.4,5.9,pine);oval(g,57,0,5.2,4.6,big?gold:jade);
  oval(g,57,0,3.8,3.6,leaf);oval(g,56,-1,2.1,2,white);
  if(!small)star(g,56,-2,6);
}
// 신 밑창의 엇갈린 짚과 발등의 천을 구분한다. 바깥에서 안으로 차는 네 방향이 서로 다르다.
function shoe(g,big){
  poly(g,ink,[-12,-7,0,-7,9,-4,13,2,11,6,-6,6,-11,3]);
  poly(g,big?pine:bark,[-10,-6,-1,-5,8,-3,11,1,8,3,-9,2]);
  poly(g,big?jade:pink,[-10,-6,-1,-5,7,-3,3,-2,-10,-3]);
  poly(g,gold,[-10,2,6,2,11,0,10,4,-6,5]);
  poly(g,white,[-6,-5,-2,-5,2,1,-1,1]);
  poly(g,white,[-5,1,1,-4,4,-3,-1,1]);
  poly(g,wood,[1,3,3,3,2,5,0,5]);
}
function target(a,v){
  var w=v.vu[a.tid];
  if(!M.visibleCaster(v,a)||w&&(w.gone||w.u.veil))return;
  return w?{x:w.x*16+8,y:w.y*16+6}:{x:a.x,y:a.y};
}
function ring(g,x,y,r,c,w){
  g.strokeStyle=c;g.lineWidth=w;
  g.beginPath();g.ellipse(x,y,r,r*.39,0,0,2*pi);g.stroke();
}
X.kind('reedPond',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,q=target(a,v);if(!q)return;
  var small=M.compact(v),still=v.calmN,d=a.end?v.gclk-a.end.at:0,t=still?.32:v.gclk-a.at;
  if(d>=1.12)return;
  var rise=still?.8:out(t*4),open=still?.44:out(d/.59),b=a.push;
  g.save();g.globalAlpha*=1-ramp((d-.56)/.54);
  if(b){
    place(g,b.x,b.y,Math.atan2(b.dy,b.dx),1);
    var dx=Math.hypot(b.dx,b.dy)*(still?1:out(d/.23));
    stroke(g,0,0,dx,0,3,5,pine,jade);
    for(var j=0;j<dx-5;j+=16)stroke(g,j,0,j+12,-6,1,3,ink,gold);
    g.restore();
  }
  if(a.end&&a.end.hit){
    var z=(small?.65:a.big?1.08:.86),r=8+open*46*z;
    ring(g,q.x,q.y+7,r,pine,4.5-2*open);ring(g,q.x,q.y+7,r,jade,2.5-open);
    if(!small)ring(g,q.x,q.y+7,r*.72,gold,1.5);
  }
  var n=small?6:a.big?18:12;
  for(var i=0;i<n;i++){
    var angle=i*2*pi/n+t*(i%2?4:-4),rad=13+rise*(6+i%3*6)+24*open;
    petal(g,q.x+cos(angle)*rad,q.y+sin(angle)*rad*.58-6*rise+13*open,angle+pi*.5,(small?.48:.81)*(1-.46*open),i%3);
  }
  g.restore();
}});
// 뒤꿈치를 한 번 들고 발끝으로 이어 찬다. 한 차례 안에 들어가는 빠른 타격에는 짧은 흰 금이 맺힌다.
function kick(g,q,a,v,n,small){
  var still=v.calmN,t=v.gclk-a.at,group=n?a.taps[n-1].group:0;
  if(group>=4)return;
  var b=n&&a.taps[n-1],u=still?.7:sat((t-(n?a.plan[n-1]:0))/(a.plan[n]-(n?a.plan[n-1]:0)));
  var angle=[-.57,.63,.07,-.85][group],power=still?.66:n?.93-.23*sin(pi*u):out(t/a.plan[0]);
  place(g,q.x,q.y,0,small?.65:a.big?1.14:1);
  g.scale(a.s,1);g.rotate(angle);
  var x=-28+20*power,side=group%2?1:-1;
  stroke(g,-48,-18*side,x+6,0,21*side,11,a.big?leaf:rose,a.big?mist:blush);
  if(!small){
    stroke(g,-42,-24*side,x,2*side,20*side,5,a.big?gold:pink,white);
    if(a.big)stroke(g,-37,9*side,x+7,-3,-8*side,6,pine,jade);
  }
  place(g,x,-3+power*2,.67*side*(1-power),.63+.26*power);
  shoe(g,a.big);g.restore();
  if(b&&b.hit){
    var h=still?.5:out((v.gclk-b.at)/.13);
    stroke(g,-1,-3,7+14*h,-9,4,5*(1-h),rose,white);
    stroke(g,1,2,9+6*h,7,-4,3*(1-h),gold,white);
    star(g,1,0,7*(1-h));
  }
  g.restore();
}
X.kind('reedStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,q=target(a,v);if(!q)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,n=a.taps.length,d=a.end?v.gclk-a.end.at:0;
  if(d>.82)return;
  kick(g,q,a,v,n,small);
  // 마지막 발이 떨어지면 지팡이를 등 뒤에서 넘긴다. 밀리는 적의 속도와 같은 속도로 끝이 움직인다.
  var start=a.plan[a.plan.length-(a.big?8:4)];
  if(!a.end&&t<start)return;
  var swing=still?1:a.end?1:ramp((t-start)/(a.span-start)),up=still?0:ramp((d-.11)/.5);
  var s=a.s,e=a.end&&a.end.hit,ang=.51+(1-swing)*1.15+.45*up;
  place(g,q.x,q.y+4-(1-swing)*24-8*up,0,(small?.58:a.big?1.1:.93)*(.56+.44*swing));
  g.scale(s,1);g.globalAlpha*=1-ramp((d-.31)/.46);
  if(e&&!small){
    var spread=out(d/.39);
    for(var j=-1;j<=1;j+=2){
      stroke(g,-17,j*4,17+26*spread,j*(5+17*spread),-j*13,8*(1-spread),j===1?rose:leaf,white);
      if(a.big)stroke(g,-12,j*3,7+15*spread,j*(12+22*spread),j*7,6*(1-spread),gold,mist);
    }
  }
  g.rotate(ang);
  if(a.big&&!small){
    stroke(g,-67,-12,4,-2,-6,8,pine,jade);
    stroke(g,-50,11,5,1,4,5,rose,gold);
  }
  g.translate(-57,0);staff(g,a.big,small);
  if(e)star(g,57,0,(a.big?16:11)*(still?.47:1-ramp(d/.34)));
  g.restore();
}});
// 한쪽 발을 옮기면 옷자락이 따라오고, 손에 쥔 지팡이는 찌를 때와 되칠 때 방향이 다르다.
function stance(g,a,w,v,front,name,pose){
  var still=v.calmN,small=M.compact(v),n=a.guard.n,walk=!still&&w.t<1?sin(pi*w.t):0;
  var l=!still&&w.lunge,h=l?sin(l.t*pi):0,face=w.u.face<0?-1:1,turn=!still&&a.turn;
  var dt=turn?v.gclk-turn.at:1,slip=dt<.31?sin(pi*dt/.31):0,reach=turn&&turn.back?slip:0;
  var k=a.big?jade:blush;
  if(!front){
    if(n){
      place(g,-2,-6,walk*.46-h*.35,1);
      stroke(g,1,0,-13-6*walk-8*h,4,-6,6,a.big?pine:rose,k);
      if(a.big)stroke(g,1,2,-10-6*walk-9*h,8,2,5,rose,gold);g.restore();
    }
    if(slip){
      stroke(g,-10,-9,9,1,15,8*slip,pine,mist);
      if(!small)petal(g,-7-14*slip,-6-8*slip,slip*3,.65,true);
    }
    return;
  }
  for(var i=0;i<n;i++)petal(g,(i-(n-1)/2)*5,1.2+walk,.7*(i-(n-1)/2)-.81,.49,true);
  if(!n&&!reach)return;
  var hand=M.wrist(a,name,pose),x=hand.x,y=hand.y;
  var aim=turn&&reach?Math.atan2(turn.dy,turn.dx*face):l?Math.atan2(l.dy,l.dx*face):0;
  var angle=(-1.09+.52*walk-.51*slip)*(1-h)+aim*h;
  if(reach){
    angle=aim;
    if(!n)g.globalAlpha*=slip;
    stroke(g,x,y,x+turn.dx*face*reach,y+turn.dy*reach,6,6,pine,white);
    star(g,x+turn.dx*face*reach,y+turn.dy*reach,6*slip);
  }
  var len=reach?Math.max(11,Math.hypot(turn.dx,turn.dy)-2)*reach:13+11*h;
  place(g,x,y,angle,hand.z);g.scale(len/57,.36+.09*h+.05*reach);staff(g,a.big,true);g.restore();
  if(!small&&h)stroke(g,x,0,x+cos(aim)*18,y+sin(aim)*18,-11,4*h,leaf,mist);
}
M.solo.shifu={floor:0,delay:.22,span:1.07,
  scene:function(g,p){
    var a=p.reed;if(!a||a.cut||a.end)return;
    var q=sin(pi*p.h);
    place(g,p.x,p.y+5,0,1);g.scale(a.s,1);
    stroke(g,-17,-5,26,-5,17,5,leaf,mist);
    petal(g,-8-9*q,-3-15*q,q*3,.85,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.reed;if(!a||a.cut||!a.end)return;
    var w=v.vu[a.id],r=w&&M.worn(v,w),foe=v.vu[a.tid];if(!r||r.a!==a||!foe||foe.u.veil||foe.gone)return;
    var x=w.x*16+8,y=w.y*16+7,dx=foe.x*16+8-x,dy=foe.y*16+7-y;
    var small=M.compact(v),n=a.guard.n;
    for(var i=0;i<n;i++){
      var s=i-1,u=ramp((t-i*.08)/.72),rise=sin(pi*u),ang=2*pi*i/3-1.1;
      var px=x+dx*(1-u)+cos(ang)*17*u,py=y+dy*(1-u)+sin(ang)*13*u+rise*(s*26-8);
      var bend=(s||-.4)*12;
      if(!small)stroke(g,px,py,px+dx*.35*rise,py+dy*.35*rise+bend*rise,-bend*rise,6*rise,pine,mist);
      place(g,px,py,ang+2.7*rise,small?.64:1);
      for(var j=0;j<5;j++){
        g.rotate(2*pi/5);petal(g,5,0,.08,.81,j%2);
      }
      oval(g,0,0,3.5,3.5,bark);oval(g,0,0,2.6,2.6,gold);star(g,0,0,4);g.restore();
    }
  }
};
})(DS);
