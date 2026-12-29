// 옐레나의 손목 쇠뇌. 한 발은 곧게, 두 발은 서로 다른 홈에서 나와 꽂힌 곳에서 방전한다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#101830',steel='#384966',rim='#8caac3',white='#f3ffff',
    blue='#2455c3',ice='#62e3ff',copper='#be5523',sun='#ffdb70';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.pin,e=ev[i],v=c.V,id=e.ids&&e.ids[0],z=v.vu[id];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id)return;
  var b={at:v.gclk,id:id,loss:0};
  a.taps.push(b);if(e.last)a.end=b;
  // 첫 타에 쓰러지면 두 번째 침은 추격한다. 마지막에 실제로 옮겨 선 경우에만 감긴 선을 풀어 준다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+13};
    if(!z||z.gone||h.id!==id||z.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&h.type===(c.u.dtype||'phys'))b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
    if(e.last&&h.t==='status'&&h.s==='slow'){
      var st=M.activeStatus(c,z,ev,i,0);
      if(st){M.clasp(c,z,'st','slow',snag);z.snare.full=st.t;}
    }
  }
  if(!z||z.gone||z.u.veil||!M.visibleCaster(v,a))return;
  if(!e.last&&z.u.dead){
    // 추격할 적이 바뀔 수 있어 여기서는 조준만 한다. 명중은 다음 박자의 사건에서 확인한다.
    var next=D.tempoNext(v.sim,{u:c.u,tgt:z.u,tempo:c.S.tempo},c.S);
    a.target=next&&next.id;
  }
  b.x=z.x*16+8;b.y=z.y*16+7;
  b.an=Math.atan2(b.y-a.y,b.x-a.x);
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  c.boom(e.last?'thunder':'zap').shake(e.last?(a.big?.36:.24):.14).stop(e.last?.05:.02);
  if(c.calm)return;
  c.light(z.x,z.y,36,ice,.7,.25);
  c.burst(z.x,z.y-.4,[ice,white,sun],M.compactCast(v)?3:6,{spd:70,up:30,life:.4});
  if(e.last&&a.big)c.wash(ink,.08,.4);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.6).castPose(ice).sfx('charge').light(c.ux,c.uy,22,ice,.4,c.S.beats[0]);
  var a=M.bindCast(c,'pin',read,{big:big,source:c.v,x:c.ux*16+8,y:c.uy*16+6,
    taps:[],target:M.castTarget(c),plan:c.S.beats});
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  M.windup(c,'back',a.plan[0],big?4:2);
  c.fx('wi_doom_yelena',{a:a,dur:c.e.dur+.82});
}
D.WI_DOOM_FX.kinds.yelena='wi_doom_yelena';
D.WI_VFX.doom_yelena={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yelena',big),{guest:'yelena',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'두 침을 엇쏘고 전깃줄 거두기':'손목에서 쏜 침으로 발목 묶기'});
});
// 끝이 눌리면 뒤의 깃이 접혀 양쪽 갈고리가 벌어진다.
function needle(g,hot,open){
  var c=hot?sun:ice;
  poly(g,ink,[-19,-3,-7,-3,3,0,-7,3,-19,3]);
  poly(g,rim,[-18,-2,-8,-2,2,0,-7,2,-18,2]);
  poly(g,white,[-15,-1,-8,-2,1,0,-15,0]);
  rect(g,ink,-17,-3,7,6);rect(g,c,-15,-2,3,4);
  for(var s=-1;s<=1;s+=2){
    place(g,-10,0,s*open*.91,1);g.scale(1,s);
    poly(g,ink,[0,0,-7,5,-13,5,-8,0]);
    poly(g,hot?copper:blue,[-1,0,-7,4,-11,4,-7,0]);
    poly(g,c,[-4,1,-8,4,-11,4,-7,1]);g.restore();
  }
}
// 바깥에서부터 미끄러져 들어온 활대가 손등의 두 홈을 번갈아 밀어낸다.
function latch(g,big,slot,pull){
  place(g,7-pull*1.5,0,0,.72);
  rect(g,ink,-7,-4,15,9);rect(g,steel,-6,-3,13,7);rect(g,rim,-6,-3,12,2);
  rect(g,ink,-4,-4,3,9);rect(g,slot?sun:ice,-3,-3,1.5,6);
  for(var s=-1;s<=1;s+=2){
    place(g,4,0,-s*(1-pull)*.5,1);g.scale(1,s);
    poly(g,ink,[-4,0,3,1,5,5,0,11,-3,11,0,5,-4,3]);
    poly(g,steel,[-3,1,2,1,4,5,-1,10,-2,10,1,5,-3,2]);
    poly(g,big&&s===1?sun:ice,[1,1,3,5,-2,10,1,5]);g.restore();
  }
  g.restore();
}
function fork(g,dx,dy,f,w,c){
  var len=Math.hypot(dx,dy);if(len<1||w<.1)return;
  place(g,0,0,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.43,-f);g.lineTo(len*.36,f*.46);
  g.lineTo(len*.69,-f*.56);g.lineTo(len,0);
  g.lineJoin='bevel';g.lineWidth=w;g.strokeStyle=c;g.stroke();
  g.lineWidth=w*.42;g.strokeStyle=white;g.stroke();g.restore();
}
// 0.07초짜리 첫 발도 맞은 박자에 이미 꽂혀 있어야 한다. 터진 갈래는 줄어들면서 두 전극으로 되감긴다.
function spark(g,a,b,t,small,still){
  if(b.x==null||(!b.hit&&!b.guard))return;
  var last=b===a.end,high=last&&a.big,q=still?0:sat(t/(last?.63:.22));
  if(q>=1||still&&t>.19)return;
  var r=high?55:last?35:21,angle=b.an+(a.big?(last?-.35:.35):0);
  place(g,b.x,b.y,angle,1);
  g.globalAlpha*=1-ramp((q-.57)/.43);
  if(!still&&b.hit){
    var reach=(.44+.56*out(q*3.9))*(1-.78*ramp((q-.42)/.58)),count=small?4:6;
    for(var j=0;j<count;j++){
      var s=j%2?-1:1,th=2*pi*j/count+.13+.45*sin(8*q+j);
      var len=reach*r*(.86+.14*cos(j*4+q*12));
      fork(g,len*cos(th),len*sin(th)*.81,len*.19*s,(high?4.3:3.2)*(1-q*.6),high&&j%3===0?copper:blue);
    }
    if(q<.35){
      var flash=1-q/.35;
      for(j=0;j<4;j++){
        place(g,0,0,j*pi*.5,flash);
        poly(g,white,[-3,4,0,-5,high?27:17,0]);g.restore();
      }
    }
  }
  var open=still?1:out(q*5),scale=(last?1:.75)*(1-ramp((q-.45)/.55)*.55);
  place(g,3,0,0,scale);needle(g,high,open);g.restore();
  if(high&&a.taps[0].id===b.id&&a.taps[0].hit){
    place(g,3,0,.7,scale);needle(g,false,open);g.restore();
  }
  g.restore();
}
X.kind('wi_doom_yelena',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1],t=v.gclk-(b?b.at:a.at);
  var z=a.end&&v.vu[b.id],j;
  for(j=0;j<n;j++){
    var hit=a.taps[j],victim=v.vu[hit.id];
    if(victim&&!victim.gone&&!victim.u.veil)spark(g,a,hit,v.gclk-hit.at,small,still);
  }
  if(a.end){
    if(still||t>.39||!z||z.gone||z.u.veil||b.x==null)return;
    var k=ramp(t/.39),rel=b.loss/(a.big?70:50);
    place(g,a.x,a.y,b.an,1);
    if(rel>0){
      var length=Math.hypot(b.x-a.x,b.y-a.y);
      stroke(g,length,0,k*length,0,9*(1-k),3*rel*(1-k),blue,ice);
    }
    if(!a.jump){g.globalAlpha*=1-ramp((t-.14)/.22);latch(g,a.big,n-1,1-k);}
    g.restore();return;
  }
  z=v.vu[a.target];if(!z||z.gone||z.u.veil||z.u.dead)return;
  var dx=z.x*16+8-a.x,dy=z.y*16+7-a.y,an=Math.atan2(dy,dx),d=Math.hypot(dx,dy);
  var elapsed=still?.18:sat(t/(a.plan[n]-(n?a.plan[n-1]:0)));
  var q=ramp((elapsed-(a.big?.3:.02))/(a.big?.7:.98)),bend=a.big?(n?12:-12):0;
  place(g,a.x,a.y,an,1);
  var x=12+(d-12)*q,y=sin(pi*q)*bend;
  if(!still&&q>0)stroke(g,8,0,x,y,bend*q,3.2,n?copper:blue,n?sun:ice);
  place(g,x,y,Math.atan2(pi*bend*cos(pi*q),Math.max(4,d))*q,.44+.52*q);
  needle(g,n,0);g.restore();
  latch(g,a.big,n,(1-q)*(.32+.68*out(elapsed/.34)));g.restore();
}});
// 남은 둔화는 발목의 짧은 침과, 각성 때 손목에 걸친 두 번째 침으로 읽는다.
function snag(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,walk=!calm&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var thrust=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var x=-3+walk*2,y=-2.4-Math.max(0,walk),left=sat(w.u.st.slow.t/w.snare.full);
  g.save();g.globalAlpha*=.66+.34*left;
  var pair=a.big&&a.taps[0].id===a.end.id;
  place(g,x,y,.73+walk*.38+.23*hit,.46);needle(g,a.big&&!pair,1);g.restore();
  var h=(pair||thrust)&&M.wrist(w.snare,name,calm?'':pose);
  if(pair){
    place(g,h.x+thrust,h.y-hit,h.angle+pi-.86-thrust*.47,.44*h.z);needle(g,true,1);g.restore();
  }
  place(g,x,y,0,1);
  fork(g,h?h.x+thrust-x:7-3*walk,h?h.y-hit-y:-walk*2,1.6+thrust+hit,1.55,blue);
  if(thrust&&!M.compact(v))fork(g,-5-6*thrust,2.3*thrust,1.7,1.9,blue);
  g.restore();g.restore();
}
M.solo.yelena={floor:0,delay:.04,span:.65,
  scene:function(g,p){
    var a=p.pin,w=a&&a.source;
    if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    place(g,p.x,p.y,p.a,1);
    var s=a.taps.length?1:-1;
    stroke(g,-10,s*14,7,0,s*10,3,steel,s===1?sun:ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pin;if(!a||!a.jump||!M.visibleCaster(v,a))return;
    var dx=a.jump.x-a.x,dy=a.jump.y-a.y-7;
    place(g,a.x,a.y+7,Math.atan2(dy,dx),1);
    var d=Math.hypot(dx,dy),u=out(t);
    for(var s=-1;s<=1;s+=2){
      stroke(g,d*u,0,d,0,s*24*(1-u),5*(1-u),blue,s<0?sun:ice);
      stroke(g,d,0,d+7+s*17*u,u*4,s*7,3*(1-t),steel,ice);
    }
    g.restore();
  }
};
})(DS);
