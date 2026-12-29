// 붉은 실은 두 손에서 번갈아 풀린다. 집중하는 동안 실에 묶여 떠오른 돌은 마지막 타격 뒤에 떨어진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#210e28',wine='#680933',garnet='#bf0643',ruby='#ff194d',rose='#ff708c',pearl='#ffd6c1',white='#fffeea';
var basalt='#41324c',shale='#725063',clay='#ab7776',lit='#e2b092',brass='#dc762e',gold='#ffdf6b';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function visible(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);}
function read(c,ev,i){
  var a=c.shale,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.end||a.cut||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],guards:[],skids:[],drain:[]};
  a.taps.push(b);if(e.last)a.end=b;
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+7;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0){
      M.claspLoss(c,w,ev,i,split);
      if(w.splinter&&w.splinter.a===a){
        w.splinter.full=w.u.buffs.def.t;
        a.cracks.push(h.id);
      }
    }
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+7;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.guards.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.skids.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain.push({id:h.id,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.guards.length&&e.t==='beat')c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'quakeHit':'curse').shake(a.big?.38:.22).stop(a.big?.07:.035);
    if(!v.calmN)c.light(e.from[0],e.from[1],44,ruby,.7,.29);
  }else if(e.t==='beat')c.sfx('dark');
}
D.rubyCast=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(rose).sfx('curse');
  var a=M.bindCast(c,'shale',read,{big:big,x:c.ux*16+8,y:c.uy*16+7,span:c.e.dur,
    sign:c.u.face<0?-1:1,plan:M.beatTimes(c.S),taps:[],cracks:[]});
  M.windup(c,'rise',c.S.beats[0],big?4:2);
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('rubyFault',{a:a,dur:a.span+.83});c.fx('rubyBind',{a:a,dur:a.span+.66});
  }
};
// 방어가 깎인 갑옷의 옆판. 걸을 때 흔들리다가 공격하면 앞으로 기울고 맞으면 붉은 틈이 벌어진다.
function split(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var f=v.calmN?1:out(w.u.buffs.def.t*3/w.splinter.full);
  place(g,-4+walk*.65+atk,-5-walk*.55+hit,.19*walk+.55*atk-.16*hit,.54+.32*f);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.54+1.8*hit),s*.5*walk,s*(.19+.42*hit),1);g.scale(s,1);
    poly(g,ink,[0,-5,5,-4,6,0,2,5,-1,7,1,1,-1,0]);
    poly(g,shale,[1,-4,4,-3,5,0,1,5,2,1,0,-1]);
    poly(g,a.big?gold:pearl,[0,-4,4,-3,4,-1,1,-2]);
    poly(g,ruby,[1,-3,3,1,1,5,2,1,0,0]);g.restore();
  }
  stroke(g,-5,2,5,-2,2,3,wine,rose);
  if(hit>.1)stroke(g,-3,-7,3,7,-3,3.5*hit,ruby,white);
  g.restore();
}
function shard(g,x,y,r,z,light){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-1,-2,-7,2,-7,6,-1,1,8,-2,5]);
  poly(g,garnet,[-4,-1,-1,-6,2,-6,5,-1,1,6,-1,4]);
  poly(g,ruby,[-4,-1,0,-6,1,6]);poly(g,rose,[0,-6,2,-5,4,-1,0,1]);
  poly(g,light?gold:pearl,[-4,-1,0,-6,-1,-1,0,2]);box(g,white,-2,-4,2,2);
  g.restore();
}
// 어두운 돌살과 밝은 윗면 사이에 돌결을 긋는다. 떠오른 높이가 클수록 아래 틈에서 빛이 샌다.
function slab(g,x,y,r,z,opened,small){
  place(g,x,y,r,z);
  var gap=4*opened;
  poly(g,ink,[-12,-1,-8,-8,3,-9,12,-4,10,4,5,10,-4,12,-10,6]);
  poly(g,basalt,[-10,-1,-7,-6,3,-8,10,-3,9,3,4,9,-3,10,-9,5]);
  poly(g,shale,[-10,-2,-3,1,1,3,-3,10,-9,5]);
  poly(g,clay,[-10,-1,-9,-4,5,-8,10,-4,4,1,-2,3]);
  poly(g,lit,[-10,-1,-8,-6,3,-8,8,-6,0,-6,-3,-3]);
  poly(g,ruby,[-9,1,-3,3,2,1,9,-2,7,1,-2,5,-8,3]);
  poly(g,pearl,[-5,3,0,2,7,0,-2,4]);
  if(!small){
    poly(g,ink,[-3,3,-1,0,2,-1,1,-4,6,-6,3,-4,4,-1,0,1]);
    poly(g,rose,[-1,0,3,-1,2,-3,4,-1,0,1]);
    box(g,clay,-8,4,3,2);
  }
  place(g,0,gap,0,1);
  poly(g,ink,[-7,7,-1,8,6,5,4,12,0,15,-6,12]);
  poly(g,basalt,[-6,8,-1,9,5,6,3,11,0,14,-5,11]);
  poly(g,opened>.5?rose:clay,[-6,8,-1,9,5,6,4,9,-1,11]);
  g.restore();g.restore();
}
// 들리는 돌마다 바로 아래에 패인 자리를 따로 남긴다. 실을 놓은 뒤에는 돌이 돌아오면서 틈이 닫힌다.
function uplift(g,a,t,d,small,still){
  var n=small?4:6,up=still?.78:out(t/1.12),fall=still?0:sat(d/.43);
  for(var i=0;i<n;i++){
    var r=2*pi*i/n+.38,dx=cos(r),dy=sin(r),x=a.x+dx*45,y=a.y+dy*34+10;
    var at=still?.67:ramp((t-i*.085)/1.13);
    var h=at*(1-fall*fall)*(26+8*(i%3)+3*sin(t*4+i));
    var z=(.57+(i%3)*.14)*(small?.85:1);
    place(g,x,y,0,z);g.scale(1,.43);
    poly(g,ink,[-14,-1,-9,-8,4,-9,15,-4,10,7,-3,10,-11,6]);
    poly(g,wine,[-12,0,-7,-7,4,-6,12,-3,8,5,-3,8,-10,4]);
    poly(g,ruby,[-11,0,-4,-4,10,-2,1,1,6,3,-6,4]);
    g.restore();
    if(!small&&h>3){
      stroke(g,x,y,x+dx*3,y-h,8*dx,4,wine,ruby);
      shard(g,x+dx*6,y-h*.51,r+t,.35,false);
    }
    var k=at*(1-fall);
    slab(g,x+sin(t*3+i)*k*4,y-h-3,(i%2?1:-1)*(up*.38+k*.92)*k,z,k,small);
  }
}
function pulse(a,v){
  var n=a.taps.length,t=v.gclk-a.at,b=n?a.plan[n-1]:0;
  if(v.calmN)return .35;
  return n===a.plan.length?1:1-ramp((t-b)/(a.plan[n]-b));
}
X.kind('rubyFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result||!a.end&&!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=still?.98:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var h=pulse(a,v),q=still?.6:out(t/.48),fade=1-ramp((d-.4)/.37);
  g.save();g.globalAlpha*=fade;
  var r=10+q*(a.big?23:13)+h*4;
  oval(g,a.x,a.y+9,r,r*.44,'rgba(39,4,33,.44)');
  for(var s=-1;s<=1;s+=2){
    stroke(g,a.x-r,a.y+9,a.x+r,a.y+9,s*r*.83,5,wine,ruby);
    stroke(g,a.x-r*.8,a.y+9,a.x+r*.8,a.y+9,s*r*.75,2,ruby,pearl);
  }
  if(a.big)uplift(g,a,t,d,small,still);
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],u=sat((v.gclk-b.at)/.56);if(u>=1)break;
    for(var j=0;j<b.skids.length;j++){
      var l=b.skids[j];if(!visible(v,l))continue;
      var z=still?1:out(u*3);
      stroke(g,l.x,l.y,l.x+l.dx*z,l.y+l.dy*z,0,6*(1-u),ink,rose);
    }
  }
  g.restore();
}});
// 1타마다 매듭의 위아래가 뒤집힌다. 손끝에서 나간 빛이 적의 허리를 한 바퀴 감고 풀린다.
function cinch(g,x,y,h,s,small){
  place(g,x,y+2,s*(.22-.36*h),1);
  var r=8+2*h;
  stroke(g,-r,-4,r+1,3,4*h,3.2,wine,ruby);
  stroke(g,-r,-4,r+1,3,4*h,1.4,rose,pearl);
  stroke(g,-r-2,4,r,-3,3,3,garnet,rose);
  if(!small)shard(g,r*.87,-2,s*.68,.44+h*.14,false);
  g.restore();
}
function release(g,a,v,b,u,small){
  for(var i=0;i<b.drain.length;i++){
    var h=b.drain[i],w=v.vu[h.id];if(!visible(v,h))continue;
    var y=w.y*16+5,x=w.x*16+8,r=7+12*out(u);
    stroke(g,x+5,y-5,x+7,y+r,-5,3,brass,gold);
    shard(g,x+7,y+r,.22,(.4+.3*h.n/30)*(1-.6*u),true);
  }
  if(!a.big||!b.hits.length)return;
  var z=out(u*2.6);
  for(i=0;i<(small?4:8);i++){
    var r0=2*pi*i/(small?4:8)+.31,dx=cos(r0),dy=sin(r0)*.76;
    var x0=a.x+dx*15*z,y0=a.y+dy*15*z,x1=a.x+dx*(19+37*z),y1=a.y+dy*(19+37*z);
    stroke(g,x0,y0,x1,y1,7,7*(1-u),garnet,rose);
    shard(g,x1,y1,r0+1.5+u,.87*(1-.63*u),false);
  }
}
X.kind('rubyBind',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length,b=a.taps[n-1];
  if(a.cut||v.sim.result||!a.end&&!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=still?.54:v.gclk-a.at,h=pulse(a,v);
  var side=n%2?-1:1,d=a.end?v.gclk-a.end.at:0,u=still?.36:sat(d/.57);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.4);
  if(a.end)release(g,a,v,b,u,small);
  if(b&&d<.31){
    for(var i=0;i<b.hits.length;i++){
      var e=b.hits[i];if(!visible(v,e))continue;
      var w=v.vu[e.id],x=w.x*16+8,y=w.y*16+8,s=e.x<a.x?-1:e.x>a.x?1:i%2?-1:1;
      var bend=side*(6+9*h)*s;
      if(!a.end&&(!small||i<4)){
        stroke(g,a.x+s*8,a.y-5,x,y,bend,4,wine,ruby);
        stroke(g,a.x+s*8,a.y-5,x,y,bend,1.7,rose,pearl);
      }
      cinch(g,x,y,h,side,small);
    }
    for(i=0;i<b.guards.length;i++){
      e=b.guards[i];if(!visible(v,e))continue;
      stroke(g,e.x-7,e.y+6,e.x+7,e.y-7,-9,5,basalt,white);
    }
  }
  for(s=-1;s<=1;s+=2){
    var lift=sin(8*t+s)*3,x0=a.x+s*(10+3*h),y0=a.y-4+lift;
    stroke(g,a.x+s*3,a.y+4,x0,y0,11*s,4,garnet,rose);
    var z=(a.big?1.02:.8)+.24*h;
    shard(g,x0,y0,s*(.36+lift*.19),z,a.big);
    if(!small)stroke(g,x0,y0,x0+s*(9+3*h),y0-8-lift,6*s,3,ruby,white);
  }
  g.restore();
}});
// 마지막 타격에 풀려난 돌조각은 두 번 구른다. 이어진 다른 싸움에는 그림을 남기지 않는다.
M.solo.wanda={floor:1,delay:.04,span:.84,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end)return;
    var t=p.t*a.sign;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+cos(t*6)*17*s,y=a.y-6+sin(t*6)*10*s;
      stroke(g,x,y,x-s*13,y-6,7*s,3,wine,ruby);
      shard(g,x,y,t,.39,false);
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||a.cut||!a.end||v.sim.result)return;
    var rise=Math.abs(sin(t*pi*2))*(1-t)*19;
    for(var i=0;i<6;i++){
      var r=i*pi/3+.38,x=a.x+cos(r)*(33+23*out(t)),y=a.y+sin(r)*30+13;
      slab(g,x,y-rise,r+4*t,.32*(1-.4*t),1-t,true);
    }
  }
};
})(DS);
