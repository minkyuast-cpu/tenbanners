// 물살에 실린 돌주먹. 주먹을 거둔 뒤의 물은 적에게 남고, 그 안에서 실제로 터지는 사건을 기다린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0e1127',stone='#373b56',slate='#687596',chalk='#b9d2e1',foam='#f3ffff',
    sea='#1746b4',surf='#169bfa',aqua='#56fff3',abyss='#34166c',iris='#813aff',
    orchid='#ce8cff',pink='#ff6fb8';
// 지연 피해가 있는 두 기술은 마지막 박자에서 같은 전투 예약을 추적한다.
M.readDelayed=function(c,events,i,kind,burst){
  var v=c.V,a=c.motionState,e=events[i],id=e.ids&&e.ids[0],b={i:e.i,at:v.gclk,id:id};
  a.taps.push(b);a.target=id;
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id||h.by!==a.id)continue;
    if(h.t==='hit'&&h.series===c.qid&&h.v>0)b.hit=h.v;
    if(e.last&&h.t==='wiDoom'){
      a.seed=h;
      // 같은 상대에게 거듭 들어가도 다른 시전의 물살을 빼앗지 않는다.
      var list=v.sim._wDmL||[],mark;
      for(var j=list.length-1;j>=0;j--){
        var m=list[j];
        if(m.v.id===id&&m.by.id===a.id){mark=m;break;}
      }
      a.mark=mark;
      c.fx(kind,{a:a,ctx:c,mark:mark,burst:burst,dur:h.dur+1.36});
    }
  }
  return b;
};
function read(c,events,i){
  var v=c.V,a=c.rift,e=events[i],b=M.readDelayed(c,events,i,'riftLock',breakRock),w=v.vu[b.id];
  if(e.t!=='beat'||!w||w.gone||w.u.veil)return;
  if(b.hit)c.sfx('punch').shake(e.last?(a.big?.37:.26):.12);
  if(!e.last)return;
  if(!v.calmN){
    c.lunge(c.dx,c.dy).light(w.x,w.y,a.big?41:33,a.big?orchid:aqua,.62,.34);
    if(b.hit)c.stop(a.big?.076:.052);
  }
  c.boom(a.big?'quakeHit':'water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('garou',big),{guest:'garou',tier:big?5:4,own:1,
    motion:big?'두 주먹으로 물살을 가두고 안에서 터뜨리기':'돌주먹에 실은 물살로 바위 쪼개기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(big?orchid:aqua).sfx('wind');
      M.windup(c,big?'back':'sink',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'rift',read,{owner:c.u,big:big,target:M.castTarget(c),taps:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('riftWake',{a:a,dur:c.e.dur+.95});c.fx('riftFist',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});
// 늦게 오는 신호에는 시전 번호가 없다. 그때의 적과 시전자가 같은 조각 중에서
// 아직 남은 힘을 건너뛴다. 원래 심었던 이가 쓰러져도 적 안의 힘은 사라지지 않는다.
D.riftFlow=function(v,e){
  var list=v.skfx||[];
  for(var i=0;i<list.length;i++){
    var p=list[i];if(!p.burst||!p.mark)continue;
    var a=p.a,h=a.seed;
    if(e===h)return true;
    if(e.t!=='wiDoomEnd'||h.by!==e.by||h.id!==e.id||a.breakAt!=null)continue;
    if(v.sim._wDmL&&v.sim._wDmL.indexOf(p.mark)>=0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||v.sim.result||a.cut){p.dur=p.t;return true;}
    a.breakAt=v.gclk;a.x=w.x*16+8;a.y=w.y*16+8;p.dur=p.t+1.06;
    if(!v.onScreen(w.x,w.y))return true;
    p.burst(p.ctx,w,a);
    return true;
  }
  return false;
};
function breakRock(c,w,a){
  c.boom('quakeHit');
  if(!c.V.calmN){
    c.shake(a.big?.42:.28).light(w.x,w.y,a.big?42:33,a.big?pink:aqua,.7,.43);
    if(a.big)c.flash(orchid,.066);
  }
}
// 주먹은 돌판 네 장을 겹치고 엄지를 비스듬히 접는다. 물이 차면 틈마다 빛이 새어 나온다.
function fist(g,b,load,small){
  var low=b?abyss:sea,mid=b?iris:surf,light=b?orchid:aqua;
  poly(g,ink,[-21,-11,-7,-14,4,-17,13,-15,18,-6,17,10,11,15,-1,15,-10,10,-21,10,-24,-2]);
  poly(g,low,[-20,-9,-6,-12,3,-15,13,-13,16,-6,15,9,10,13,-2,13,-12,8,-20,8,-22,-2]);
  poly(g,mid,[-20,-8,-4,-12,12,-13,14,8,6,11,-5,8,-13,5,-19,6]);
  poly(g,light,[-20,-8,3,-13,-3,-8,-15,-5,-12,-1,-18,4]);
  poly(g,ink,[-22,-12,-13,-12,-11,-4,-13,10,-22,12,-26,1]);
  poly(g,stone,[-21,-10,-15,-11,-13,-4,-15,8,-21,10,-24,1]);
  poly(g,b?iris:slate,[-21,-10,-15,-11,-13,-5,-20,-3,-23,1]);
  poly(g,b?pink:chalk,[-21,-10,-15,-11,-14,-8,-22,-7]);
  poly(g,light,[-22,6,-20,0,-16,-3,-18,3]);
  for(var i=3;i>=0;i--){
    var x=(i===0?1:i===1?3:i===2?2:-1)+load*2,y=-11+i*7;
    place(g,x,y,0,1);
    poly(g,ink,[-6,-3,6,-5,13,-5,17,-2,17,3,12,5,0,4,-7,2]);
    poly(g,b?stone:slate,[-5,-2,6,-4,12,-4,15,-1,15,2,11,3,0,3,-5,1]);
    poly(g,b?iris:chalk,[-4,-2,6,-4,12,-4,14,-1,6,0,2,-1]);
    poly(g,b?orchid:foam,[5,-3,12,-4,14,-2,8,-2]);
    poly(g,b?pink:aqua,[11,3,14,-1,15,1,14,3]);
    if(!small)poly(g,ink,[2,-3,6,-4,5,-1,3,0]);
    g.restore();
  }
  place(g,-8,2,.14-.21*load,1);
  poly(g,ink,[-3,-3,2,-8,8,-8,17,-3,16,3,12,6,3,6,-2,4]);
  poly(g,stone,[-1,-3,3,-6,8,-6,15,-2,14,2,11,4,4,4,-1,2]);
  poly(g,b?iris:slate,[-1,-2,3,-6,8,-6,14,-2,10,0,5,-2,2,1]);
  poly(g,b?orchid:chalk,[2,-4,4,-6,8,-6,13,-3,7,-4,4,-2]);g.restore();
  if(load>.1){
    poly(g,light,[-17,5,-12,1,-9,3,-2,8,9,8,-2,10,-10,5]);
    if(!small)stroke(g,-22,-13,16,-14,-5,5*load,mid,foam);
  }
}
// 물처럼 굽는 손목 뒤에서 거품이 겹치며 꼬리가 떨어져 나간다.
function torrent(g,b,t,z,small){
  var lo=b?abyss:sea,mid=b?iris:surf,hi=b?orchid:aqua;
  g.save();g.scale(z,1);
  var wave=sin(t*15)*4;
  poly(g,ink,[1,-11,-18,-15,-27,-11,-44,-14+wave,-38,-7,-56,1,-44,2,-45,9+wave,-16,13,1,8]);
  poly(g,lo,[1,-9,-17,-13,-26,-9,-41,-12+wave,-33,-7,-51,0,-40,0,-42,8+wave,-12,11,1,8]);
  poly(g,mid,[-2,-8,-17,-12,-23,-7,-40,-11+wave,-29,-5,-46,-1,-29,2,-37,5+wave,-18,9,-1,6]);
  poly(g,hi,[-4,-7,-16,-11,-24,-6,-40,-11+wave,-28,-4,-14,-7,-3,-2]);
  stroke(g,-43,6+wave,-1,3,-6,6,hi,foam);
  if(!small){
    stroke(g,-58,-8+wave,-13,-12,7,4,mid,hi);
    stroke(g,-46,10+wave,-8,7,9,3,hi,foam);
  }
  g.restore();
}
function debris(g,b,z){
  place(g,0,0,0,z);
  poly(g,ink,[-8,-2,-4,-7,3,-8,9,-3,5,6,-1,8,-8,4]);
  poly(g,stone,[-6,-2,-3,-5,3,-6,7,-2,4,5,-1,6,-6,3]);
  poly(g,b?iris:slate,[-6,-2,-3,-5,3,-6,7,-2,1,1,-3,0,-5,3]);
  poly(g,b?orchid:chalk,[-6,-2,-3,-5,3,-6,6,-3,1,-4]);g.restore();
}
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil)return w;
}
// 옆으로 휘는 두 물길과 아래서 솟는 돌주먹은 적의 위치를 매번 새로 읽는다.
function rush(g,a,t,len,power,small,still){
  var i=0,b=a.big;
  while(i<a.beats.length-1&&t>a.beats[i])i++;
  var prev=i?a.beats[i-1]:0,k=still?.76:sat((t-prev)/(a.beats[i]-prev));
  var pull=1-ramp(k*1.2),side=i%2?-1:1;
  var reach=len-11+4*power,x=reach-(len+11)*pull,y=side*(5+23*pull);
  if(b){
    for(var j=-1;j<=1;j+=2){
      var r=side===j?1:.72,spread=13+pull*10;
      place(g,len-12-(len*.7+7)*pull,j*spread,-j*(.55+.29*pull),r*(.66+.19*power));
      if(j>0)g.scale(1,-1);
      if(!still)torrent(g,true,t,.57+.41*(1-pull),small);
      fist(g,true,power,small);g.restore();
    }
  }else{
    place(g,x,y,-side*(.39+.32*pull),.79+.17*power);
    if(!still)torrent(g,false,t,.46+.65*(1-pull),small);
    fist(g,false,power,small);g.restore();
  }
}
function focus(g,b,power,small){
  for(var i=0;i<(small?4:8);i++){
    g.rotate(small?pi/2:pi/4);
    var r=(i%2?16:26)*power;
    poly(g,b?pink:surf,[1,-5,r,0,5,3,-1,2]);poly(g,foam,[1,-2,r*.83,0,2,2]);
  }
}
X.kind('riftFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);
  if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.63)return;
  var x=w.x*16+8,y=w.y*16+6,dx=m.x*16+8-x,dy=m.y*16+6-y;
  var len=Math.hypot(dx,dy),j=a.taps.length-1,tap=a.taps[j];
  var power=!still&&tap&&tap.hit?1-sat((v.gclk-tap.at)/.15):0;
  place(g,x,y,Math.atan2(dy,dx),1);
  if(d<.27){
    g.save();g.globalAlpha*=1-ramp((d-.074)/.196);
    rush(g,a,still?0:t,len,power,small,still);g.restore();
  }
  if(power){
    place(g,len,0,j*1.38,d<0?.37:.91);focus(g,a.big,power,small);g.restore();
  }
  if(!still&&d>=0){
    var q=sat(d/.63),u=out(q),h=4*q*(1-q);
    for(var i=0;i<(small?5:9);i++){
      var r=i%2?1:-1;
      place(g,len+cos(4.59*i)*39*u,r*(9+27*sin(i*2.8)*h),i+u*4,.64*(1-q*q));
      debris(g,a.big,1);g.restore();
    }
  }
  g.restore();
}});
// 물길 안쪽은 비워 둔다. 등 뒤의 파도와 앞에서 말리는 흰 끝을 한 덩어리로 그린다.
function crest(g,b){
  poly(g,ink,[-33,15,-16,9,-6,-1,0,-13,10,-20,20,-18,26,-10,26,-3,20,-7,17,-2,13,-6,8,-3,8,6,-2,15,-17,18]);
  poly(g,b?abyss:sea,[-29,15,-14,10,-5,0,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,6,-4,6,5,-3,14,-19,17]);
  poly(g,b?iris:surf,[-24,15,-11,9,-3,-1,3,-12,10,-17,17,-16,23,-11,17,-7,13,-9,6,-5,2,6,-5,13]);
  poly(g,b?orchid:aqua,[-15,11,-5,1,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,5,-6,0,1]);
  poly(g,foam,[-6,2,3,-13,10,-18,19,-16,24,-10,18,-12,17,-8,11,-13,9,-10,6,-12,4,-7,2,-7]);
  stroke(g,-23,15,6,-3,8,3,b?pink:aqua,foam);
}
X.kind('riftWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,still=v.calmN;
  if(d>=.86)return;
  var x=w.x*16+8,y=w.y*16+11,dx=m.x*16+8-x,dy=m.y*16+11-y;
  var q=still?1:out((t+.06)/.45),u=still?0:ramp(d/.75),r=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((d-.24)/.62);
  for(var i=-1;i<=1;i+=2){
    stroke(g,-9,0,r+14,0,i*q*(23+16*u),8*q,a.big?abyss:sea,a.big?orchid:aqua);
    place(g,r*.78,i*(18+8*u),i*(.22+u),q*(a.big?1.02:.78));g.scale(1,-i);
    crest(g,a.big);g.restore();
  }
  g.restore();
}});
// 갈라진 바위의 틈에 물이 찬다. 압력이 커질수록 둘레의 돌이 안쪽으로 모인다.
function fault(g,b,k,still){
  var mid=b?iris:surf,light=b?pink:aqua;
  for(var i=-1;i<=1;i+=2){
    place(g,i*(1.3+1.5*k),0,.24*i*(1-k),1);g.scale(i,1);
    poly(g,ink,[-2,-14,6,-11,13,-5,14,4,9,11,-1,15,2,4,-3,0,2,-5]);
    poly(g,stone,[0,-12,6,-9,11,-4,12,3,8,9,1,12,4,4,-1,0,4,-5]);
    poly(g,b?abyss:slate,[0,-12,6,-9,11,-4,12,3,7,0,7,5,1,12,4,4,-1,0,4,-5]);
    poly(g,b?orchid:chalk,[0,-12,6,-9,11,-4,6,-5,4,-2]);
    poly(g,mid,[3,-6,8,-4,6,1,4,-1]);
    poly(g,light,[0,-11,4,-5,0,0,4,4,1,12,1,4,-2,0,2,-5]);g.restore();
  }
  if(!still){
    poly(g,light,[0,-15,1,-5,-1,-1,2,4,0,13,-1,5,-3,0,0,-6]);
    poly(g,foam,[0,-11,1,-4,-1,0,1,5,0,10,0,5,-2,0,0,-4]);
  }
}
function lock(g,b,t,small,still){
  var k=still?.55:ramp(t),h=still?0:sin(t*32)*k;
  var r=18-6*k;
  for(var i=0;i<4;i++){
    var angle=i*pi/2+(still?.71:pi*2*(t+k));
    place(g,cos(angle)*r,sin(angle)*r*.77,angle,.4);
    if(!still)stroke(g,-8,-18,0,0,-9,6,b?iris:sea,b?orchid:aqua);
    debris(g,b,small?.74:1);g.restore();
  }
  place(g,0,-18-h*.8,.09*h,.53+.14*k+.07*h);
  fault(g,b,k,still);g.restore();
}
// 물기둥이 두 쪽의 바위를 갈라 물방울을 쏘아 올린다.
function spout(g,t,small){
  var q=out(t/.23),close=ramp((t-.25)/.55);
  if(close>=1)return;
  place(g,0,6,0,q);g.scale(1-close*.7,1-close);
  poly(g,ink,[-12,4,-22,-9,-12,-6,-13,-24,-6,-20,-9,-44,-2,-38,2,-60,8,-39,7,-28,15,-36,11,-14,22,-20,15,-1,5,8]);
  poly(g,sea,[-10,3,-20,-8,-10,-4,-12,-22,-5,-17,-7,-41,-1,-34,2,-57,6,-39,6,-25,14,-33,9,-10,19,-17,13,-2,6,6]);
  poly(g,surf,[-8,2,-15,-5,-8,-3,-10,-17,-4,-15,-6,-38,0,-31,2,-51,4,-38,4,-22,12,-29,7,-8,17,-15,11,-3,6,4]);
  poly(g,aqua,[-6,2,-8,-13,-4,-9,-5,-33,0,-24,2,-45,4,-15,9,-22,5,-4,12,-8,6,3]);
  poly(g,foam,[-4,1,-5,-11,-1,-6,-2,-24,1,-17,2,-34,4,-10,3,-6,7,-9,4,2]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*19,0,i*.19,.87);g.scale(i,1);crest(g,false);g.restore();
    if(!small)stroke(g,i*8,-3,i*30,-42,i*21,6,aqua,foam);
  }
  g.restore();
}
// 각성은 반대로 파도를 안으로 꺾는다. 어두운 중심이 꺼진 뒤에 바깥 물줄기가 갈라진다.
function collapse(g,t,small){
  var size=out((t+.04)/.19)*(1-ramp((t-.36)/.53));if(size<=0)return;
  var q=ramp((t-.14)/.48),r=32*(1-q),k=1-ramp((t-.21)/.47);
  place(g,0,0,-.27,size);
  oval(g,0,0,35*k,33*k,ink);oval(g,0,0,27*k,24*k,abyss);
  for(var i=0;i<6;i++){
    place(g,0,0,pi*i/3+q,1);
    var len=25+q*(i%2?21:40);
    poly(g,abyss,[0,-8,17,-16,len,-13,26,-8,21,1,12,-2,3,8]);
    poly(g,iris,[0,-6,18,-14,len,-13,24,-9,19,-3,12,-5,4,5]);
    poly(g,i%2?pink:orchid,[4,-6,19,-12,len,-13,22,-10,18,-6,12,-8]);
    poly(g,foam,[2,-2,15,-6,22,-4,17,-2,13,-4]);
    g.restore();
  }
  for(i=-1;i<=1;i+=2){
    place(g,i*(15+21*k-8*q),0,.14,.87*(1-q));
    g.scale(-i,1);fist(g,true,k,small);g.restore();
  }
  oval(g,0,0,r*.44,r*.44,ink);
  place(g,0,0,q*3,.53+q);focus(g,true,.45+.5*q,small);g.restore();g.restore();
}
X.kind('riftLock',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],small=M.compactCast(v),still=v.calmN;
  if(a.cut||v.sim.result)return;
  if(a.breakAt==null){
    if(!w||w.gone||w.u.dead||w.u.veil||!p.mark||!v.sim._wDmL||v.sim._wDmL.indexOf(p.mark)<0)return;
    var k=sat(1-(p.mark.t-v.gclk)/a.seed.dur);
    place(g,w.x*16+8,w.y*16+7,0,1);
    lock(g,a.big,k,small,still);g.restore();return;
  }
  var t=v.gclk-a.breakAt;if(t>=1.04)return;
  place(g,a.x,a.y,0,1);
  if(still){
    g.globalAlpha*=1-ramp((t-.19)/.32);
    place(g,0,-13,0,.78);fault(g,a.big,1,true);g.restore();
  }else{
    if(a.big)collapse(g,t,small);else spout(g,t,small);
    var n=small?6:a.big?14:10;
    for(var i=0;i<n;i++){
      var u=sat(t/(.72+.07*(i%5))),h=4*u*(1-u),q=out(u);
      var angle=i*pi*2/n,r=(a.big?58:46)+12*sin(i*8.4);
      var x=r*q*cos(angle),y=6+28*sin(angle)*q-(16+12*cos(i*4))*h;
      place(g,x,y,i+5.6*u,(.41+.18*cos(4*i))*(1-u*u));
      if(i%3)debris(g,a.big,1);
      else stroke(g,0,0,1,-27,8,9,a.big?orchid:aqua,foam);
      g.restore();
    }
  }
  g.restore();
}});
M.solo.garou={floor:0,delay:.13,span:.73,
  scene:function(g,p){
    var a=p.rift;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x,p.y,p.tx,p.ty,i*(35+8*p.h),3.4,a.big?iris:sea,a.big?pink:aqua);
  },
  draw:function(g,p,t,v){
    var a=p.rift,w=a&&target(v,a);if(!w||!a.mark||a.breakAt!=null||w.u.dead||v.calmN)return;
    if(v.sim.result||!v.sim._wDmL||v.sim._wDmL.indexOf(a.mark)<0)return;
    // 물살이 적에게 실제로 남았을 때만 돌조각을 다시 끌어모은다.
    var q=ramp(t),h=sin(pi*q);
    place(g,w.x*16+8,w.y*16+8,0,1);
    for(var i=-1;i<=1;i+=2){
      place(g,i*(49-43*q),-19*q+8*h,i*(2+q),.82-.5*q);
      stroke(g,-24,0,0,0,12,8*h,iris,pink);
      debris(g,true,1);g.restore();
    }
    g.restore();
  }
};
})(DS);
