// 어깨에서 팔꿈치, 손목 순으로 철판을 끼운다. 둘레에 솟는 돌은 실제로 맞은 발밑에만 남긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#191e2b',cold='#374054',steel='#566b82',blue='#839eb3',rim='#c1d5d8',lit='#f1f1e0';
var strap='#7a4437',rust='#ba644a',clay='#8c7468',dust='#d1b391',rock='#514846';
// 예비 동작은 다음 타격 한 번까지만 계산한다. 중간에 걸어도 여진은 처음 밟은 땅에 남는다.
function read(c,list,i){
  var a=c.rivet,e=list[i],ids=e.ids||[],w,b={at:c.V.gclk,last:!!e.last,marks:[]};
  a.beats.push(b);
  if(b.last)a.end=b.at;
  while(++i<list.length){
    e=list[i];if(M.beatBoundary(e.t))break;
    if(e.id===a.id&&e.t==='buff'&&e.s==='def'&&e.p>0&&c.u.buffs.def){
      a.armor=c.u.buffs.def;M.wear(c,'def',dress);
    }
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0){
      var x=w.x*16+8,y=w.y*16+14;
      b.marks.push({id:e.id,x:x,y:y,r:Math.atan2(y-a.y,x-a.x)});
    }
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.moved.push({id:e.id,x:w.tx,y:w.ty,tx:e.x,ty:e.y});
  }
  if(!b.marks.length)return;
  if(b.last)c.boom('quakeHit').shake(a.big?.32:.2).stop(a.big?.05:.033);
  else c.sfx('slam').shake(a.big?.09:.12);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('alphonse',big),{guest:'alphonse',tier:big?5:4,own:1,
    motion:big?'여섯 번 두드리고 어깨와 팔에 철판 잠그기':'첫 충격을 남겨 땅에서 한 번 더 올려치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.46:.31).castPose(rim).sfx('guard');
      var plan=M.beatTimes(c.S),o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'rivet',read,{big:big,x:o[0]*16+8,y:o[1]*16+14,plan:plan,beats:[],moved:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('rivetGround',{a:a,dur:c.e.dur+.73});
        c.fx('rivetGuard',{a:a,dur:c.e.dur+.61});
      }
    },cancel:M.cancelCast
  });
});
// 어깨 위 판이 아래 두 장을 덮는다. 피격 때 판이 모이고 모서리 아래 가죽이 가려진다.
function cap(g,big,small,lock){
  var gap=1-lock;
  if(big){
    place(g,.7+gap*.65,.8+gap*.7,0,1);
    poly(g,ink,[-2,-1,2,-2,4,0,4,3,0,4,-2,2]);
    poly(g,steel,[-1,0,2,-1,3.3,0,3.2,2.3,0,3.4,-1,2]);
    B.line(g,.2,2.7,3,1.9,.7,rim,1);g.restore();
  }
  poly(g,ink,[-2,-2,1,-3,4,-1,4,2,0,3.2,-2,2]);
  poly(g,blue,[-1,-2,1,-2.3,3,-1,3,1.4,0,2.3,-1,2]);
  poly(g,ink,[-3,-.5,-2.4,-3.5,0,-4.4,2.7,-3.7,4.7,-1,3.7,.8,-.8,1.8]);
  poly(g,steel,[-2,-.8,-2,-3,.3,-3.5,2,-3,3.8,-1,3,.2,-.6,1]);
  poly(g,rim,[-2,-.8,-2,-3,0,-3.6,2.3,-3,3.4,-1.5,1,-2,-1,-1]);
  poly(g,blue,[.4,-2,2,-2,3.7,-1,-1,.3]);
  if(!small){
    B.line(g,-2,-2.7,0,-3.5,.7,lit,1);
    oval(g,1.9,-.3,.73,.72,cold);oval(g,1.8,-.5,.4,.4,lit);
  }
}
// 팔꿈치 축을 중심으로 접는 팔뚝. 손목의 가죽띠 앞에서 관절 세 마디가 같이 미끄러진다.
function arm(g,big,small,lock,push,angle){
  var elbow=2+push-.6*lock,drop=2.5-push*1.4-.8*lock;
  B.line(g,0,0,elbow,drop,4.4,ink,1);B.line(g,0,0,elbow,drop,2.8,strap,1);
  place(g,0,-.35*lock,-.27*lock-.24*push,1);
  cap(g,big,small,lock);g.restore();
  place(g,elbow,drop,.96+(angle-.96)*push-2.17*lock,1);
  poly(g,ink,[-2,-1,0,-2.6,4,-2.7,5,-1,4,2.4,0,2.7,-2,1]);
  poly(g,steel,[-1,-.6,0,-2,4,-2,3,1,-1,2]);
  poly(g,rim,[0,-2,3,-2,3,-1,-1,0]);
  if(!small){oval(g,0,0,1.25,1.25,cold);oval(g,0,-.3,.7,.7,blue);}
  B.line(g,3,-2,3,2,1,big?rust:strap,1);
  place(g,3.5+(big?1.5:1)*push,0,-.09,1);
  poly(g,ink,[-1,-2,1,-2.6,3,-2,3.5,1,2,2.3,-.5,2]);
  poly(g,steel,[0,-1.7,1,-2,2,-1.5,2.6,1,0,1.5]);
  if(small)B.line(g,.5,-1.3,2,-1,.86,rim,1);
  else for(var i=-1;i<2;i++)B.line(g,.5,i,2,i-.2,.72,i<1?rim:blue,1);
  g.restore();g.restore();
}
function dress(g,a,w,v,front){
  var j=!v.calmN&&w.lunge,h=!v.calmN&&w.hit,t=v.gclk-a.end;
  var join=v.calmN?0:1-ramp(t/.31),push=j?Math.sin(Math.PI*sat(j.t)):0;
  var stop=h?Math.sin(Math.PI*sat(h.t)):0,lock=Math.max(stop,join);
  var s=front?1:-1;
  place(g,s*(4.5-.8*lock)+push,-8-.54*lock,0,front?.9:.83);
  g.scale(s,1);
  arm(g,true,M.compact(v),lock,front?push*(1-lock):0,j?Math.atan2(j.dy,Math.abs(j.dx)):0);
  g.restore();
}
// 한 타마다 바닥의 돌 한쪽만 일어선다. 마지막에 양옆 돌이 들리고 부스러기가 먼저 떨어진다.
function slab(g,lift,small){
  place(g,0,0,0,1);g.scale(1,lift);
  poly(g,ink,[-6,0,-6,-5,-1,-10,5,-8,7,-2,4,0]);
  poly(g,rock,[-5,-1,-5,-5,0,-9,5,-7,6,-3,4,-1]);
  poly(g,clay,[-5,-5,-1,-9,4,-7,1,-4,-4,-2]);
  poly(g,dust,[-5,-5,-1,-9,4,-7,-1,-7]);
  if(!small)poly(g,rim,[-4,-5,0,-8,3,-7,-1,-5]);
  g.restore();
}
X.kind('rivetGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v),n=a.beats.length,b=a.beats[n-1];
  var t=b?v.gclk-b.at:0;
  if(t>.66)return;
  if(a.end==null){
    // 두 장의 받침쇠는 걸음을 떼도 원래 자리에 남아 다음 여진의 위치를 알린다.
    var q=still?.6:ramp((v.gclk-a.at-(n?a.plan[n-1]:0))/(a.plan[n]-(n?a.plan[n-1]:0)));
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(14-7*q),a.y,0,1);g.scale(s,1);
      poly(g,cold,[-4,-2,4,-3,6,1,3,4,-3,3]);
      poly(g,blue,[-4,-2,4,-3,4,0,-3,2]);
      poly(g,rim,[-4,-2,3,-3,-2,0]);g.restore();
    }
  }
  if(!b)return;
  var u=still?.35:sat(t/(b.last?.48:.26));
  var lift=(b.last?(a.big?1.5:1.17):.77)*(.5+.5*out(u*6))*(1-ramp((u-.34)/.66));
  g.save();g.globalAlpha*=1-ramp((t-.29)/.32);
  for(var i=0;i<b.marks.length;i++){
    var z=b.marks[i];
    place(g,z.x,z.y,0,1);
    poly(g,rock,[-10,0,-4,-2,0,-1,4,-2,10,0,6,2,-3,3,-7,1]);
    var side=(i+n)%2?1:-1;
    if(lift>.03){
      place(g,side*(4+5*u),0,-side*.42,1);slab(g,lift,small);g.restore();
      if(b.last&&!small){
        place(g,-side*(5+5*u),0,side*.55,.73);slab(g,lift,true);g.restore();
      }
    }
    g.restore();
  }
  g.restore();
}});
// 왼팔을 감은 채 오른팔을 내밀고 다음 박자에서 교대한다. 막타에는 양쪽 쇠팔이 같이 잠긴다.
X.kind('rivetGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,w=v.vu[a.id],n=a.beats.length,b=a.beats[n-1];
  var t=b?v.gclk-b.at:0;
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&(!b||!b.last||(!a.armor&&t<.32))){
    var prev=n?a.plan[n-1]:0,last=b&&b.last;
    var span=last?.32:a.plan[n]-prev;
    var q=still?.53:sat((v.gclk-a.at-prev)/span),wind=ramp((q-.54)*2.18);
    var lock=still?.28:last?1-ramp(q):0;
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    if(last)g.globalAlpha*=1-ramp(t/.32);
    for(var s=-1;s<=1;s+=2){
      var next=(n%2?-1:1)===s;
      var thrust=still?.23:last?0:next?wind:!n?0:1-ramp(q*2.35);
      var rise=still?0:Math.sin(q*Math.PI)*(!last&&next?1:0);
      place(g,s*(5.4+thrust*1.8),-9-rise*2.5,.25*s*rise,a.big?1.14:1);
      g.scale(s,1);arm(g,a.big,small,lock,thrust,.29);g.restore();
    }
    g.restore();
  }
  if(!b||t>(b.last?.44:.245))return;
  // 흙 조각은 맞은 쪽으로 날아갔다가 제 무게로 떨어진다.
  var k=still?.38:sat(t/(b.last?.44:.245));
  for(var i=0;i<b.marks.length;i++){
    var z=b.marks[i],dx=Math.cos(z.r),dy=Math.sin(z.r);
    place(g,z.x,z.y,0,b.last?1.1:.85);g.globalAlpha*=1-ramp((k-.54)/.46);
    for(var j=0;j<(small?1:b.last?4:2);j++){
      var h=9+(3*i+7*j)%10,side=(j%2?1:-1)*(1+Math.floor(j/2));
      var x=side*(3+4*k)+dx*(3+6*k),y=dy*(2+6*k)-h*k*(1-k)*4;
      place(g,x,y,k*side*1.8,j>1?.63:.9);
      poly(g,rock,[-2,0,-1,-2,2,-1,1,2,-1,2]);poly(g,dust,[-2,0,-1,-2,2,-1,0,.4]);
      g.restore();
    }
    g.restore();
  }
}});
M.solo.alphonse={floor:1,delay:.01,span:.59,
  scene:function(g,p){
    var a=p.rivet;if(!a||a.cut||a.beats.length)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(19-11*p.h),a.y+1,0,.8);
      g.scale(s,1);slab(g,.55*(1-p.h),true);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.rivet;if(!a||a.cut)return;
    // 마지막 주먹이 닿은 곳의 돌은 밀리지 않아도 두 조각으로 벌어져 가라앉는다.
    var b=a.beats[a.beats.length-1];if(!b||!b.last)return;
    for(var j=0;j<b.marks.length;j++){
      var z=b.marks[j],unit=v.vu[z.id];if(!unit||unit.u.veil)continue;
      place(g,z.x,z.y,z.r,1);
      var l=out(t)*8,h=3*(1-t);
      poly(g,rock,[-2,0,2,-h,l+2,-h*.4,l+4,0,3,h*.7]);
      poly(g,dust,[0,0,2,-h,l+2,-h*.4,3,-h*.3]);
      poly(g,clay,[3,h,5,h*.5,3+l,h*.7,2+l,2*h]);g.restore();
    }
    // 실제 밀린 길에서만 끌린 흙이 드러난다.
    for(var i=0;i<a.moved.length;i++){
      var m=a.moved[i],w=v.vu[m.id];
      if(!w||w.gone||w.u.veil)continue;
      var dx=m.tx-m.x,dy=m.ty-m.y;
      var d=Math.min(Math.hypot(dx,dy),Math.hypot(w.x-m.x,w.y-m.y))*16;
      if(d<1)continue;
      place(g,m.x*16+8,m.y*16+14,Math.atan2(dy,dx),1);
      poly(g,rock,[0,-2,d*.6,-3,d,-1,d,2,d*.5,1,2,3]);
      poly(g,clay,[1,0,d*.75,-2,d,0,d*.34,1]);
      poly(g,dust,[3,2,d*.72,.7,d,1]);g.restore();
    }
  }
};
})(DS);
