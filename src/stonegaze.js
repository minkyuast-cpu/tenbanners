// 한 번 뻗는 보석의 빛과 일곱 번 튕기는 활시위. 돌은 실제로 발이 묶였을 때만 솟는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var stamp=P.stamps(true),sin=Math.sin,pi=Math.PI;
var ink='#241334',ruby='#ab125a',rose='#ff327b',pink='#ff99c1',pearl='#fff7ed';
var brass='#a14b25',gold='#ffba46',sun='#fff7a2',slate='#474467',stone='#9d99bd',white='#e5edff';
function read(c,events,i){
  var a=c.gaze,shot=a.shots[a.shots.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      shot.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+7});
    if(a.end==null)continue;
    if(e.t==='wiHold'&&e.by===a.id&&w.u._wHoldT>c.V.sim.t){
      var j=i+1;
      while(j<events.length&&(events[j].t!=='wiHold'||events[j].id!==e.id))j++;
      if(j===events.length)a.held.push({id:e.id,end:w.u._wHoldT,lag:delay(a,w)});
    }
    if(e.t==='status'&&e.s==='mark'&&M.activeStatus(c,w,events,i,a.power)){
      M.clasp(c,w,'st','mark',seam);
      a.marks.push({id:e.id,lag:delay(a,w)});
    }
  }
  if(!shot.hits.length)return;
  if(a.end!=null)c.boom('freeze').shake(a.big?.21:.12).stop(a.big?.049:.032);
  else if(a.shots.length%3===1)c.sfx('arrow');
}
// 사건 순서는 거리순이 아니다. 가까운 발부터 굳되 실제 판정 순간에는 모두 발을 감싼다.
function delay(a,w){
  return .22*sat(Math.hypot(w.x*16+8-a.x,w.y*16+8-a.y)/a.len);
}
function shoot(c,last){
  var a=c.gaze,t=c.V.gclk;
  a.shots.push({at:t,hits:[]});
  if(last)a.end=t;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('medusa',big),{guest:'medusa',tier:big?5:4,own:1,
    motion:big?'금빛 화살 일곱 발로 묶기':'하트 보석으로 빛 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.05:.77).castPose(big?gold:pink).sfx('runeTick');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=last[0]-o[0],dy=last[1]-o[1];
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'gaze',read,{big:big,power:mark.p,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),wind:c.e.dur,shots:[],held:[],marks:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('gazeLight',{a:a,dur:a.wind+.68});
        c.fx('gazeStone',{a:a,dur:a.wind+1.24});
      }
    },
    pulse:function(c){shoot(c,false);},beat:function(c,i,last){shoot(c,last);},
    cancel:M.cancelCast
  });
});
// 보석은 어느 쪽을 겨눠도 똑바로 선다. 빛줄기만 쏘는 방향으로 돌린다.
function jewel(g,x,y,r,z){
  place(g,x,y,r,z);stamp(g,'gem',-15,-11,30,26,facet);g.restore();
}
function facet(g){
  poly(g,ink,[0,-6,5,-10,10,-9,14,-4,13,2,0,14,-13,2,-14,-4,-10,-9,-5,-10]);
  poly(g,ruby,[0,-4,6,-9,11,-7,13,0,0,12,-12,1,-12,-5,-7,-9]);
  poly(g,rose,[-12,0,-7,-8,0,-4,6,-8,12,0,0,7]);
  poly(g,pink,[-12,0,-11,-6,-7,-8,0,-4,-6,-4]);
  poly(g,pearl,[-10,-4,-7,-8,-3,-6,-7,-5,-10,0]);
  poly(g,pink,[0,12,5,0,12,0]);
  poly(g,pearl,[0,-4,6,-8,10,-6,5,-6]);
}
// 양쪽의 비늘이 엇갈리며 돌로 변하는 물결을 감싼다. 굽은 겉선과 직선인 명중 범위를 나눈다.
function coil(g,big){
  var dark=big?brass:ruby,light=big?gold:rose,rim=big?sun:pink;
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(9,-49,39,-36,61,-15);
  g.bezierCurveTo(81,3,89,6,100,0);g.bezierCurveTo(82,19,58,-5,42,-14);
  g.quadraticCurveTo(16,-32,0,0);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(2,-4);g.bezierCurveTo(12,-44,37,-36,60,-14);
  g.bezierCurveTo(79,3,89,6,98,2);g.bezierCurveTo(79,15,56,-9,41,-16);
  g.quadraticCurveTo(18,-32,2,-4);g.fillStyle=dark;g.fill();
  stroke(g,2,-4,61,-14,-42,6,light,pearl);
  stroke(g,46,-18,98,1,13,4,rim,pearl);
  for(var i=0;i<6;i++){
    var x=11+i*7.5;
    place(g,x,-27+.019*(x-28)*(x-28),Math.atan(.038*(x-28)),1);
    poly(g,light,[-4,0,0,-4,6,0,1,4]);poly(g,rim,[-3,0,0,-3,5,0]);
    g.restore();
  }
}
function wave(g,a,t,small){
  if(t<0||t>.58)return;
  var k=out(t/.31),shrink=1-ramp((t-.22)/.36),x=Math.min(10,a.len*.4);
  for(var s=-1;s<=1;s+=2){
    place(g,x,0,0,1);g.globalAlpha*=shrink;
    g.scale((a.len-x)/100,s*(a.big?1.12:.89)*(.46+.65*k)*(.35+.65*shrink));
    stamp(g,'coil'+a.big,-1,-38,102,50,coil,a.big);
    g.restore();
  }
  if(!small)for(var i=0;i<4;i++){
    var f=(t-i*.055)/.34;
    if(f<0||f>1)continue;
    jewel(g,x+(a.len-x)*out(f),0,-pi/2,.75*sin(pi*f));
  }
}
function beam(g,a,u,t,small){
  var d=out(t/.37),x=Math.min(a.len,16),w=1-ramp(t/.39);
  if(t>=0){
    stroke(g,x,0,a.len,0,0,12*w,ruby,pink);
    stroke(g,x,0,a.len,0,0,5*w,pink,pearl);
    for(var s=-1;s<=1;s+=2){
      stroke(g,x,s*3,a.len,0,s*(3+d*30),5*w,rose,pearl);
      if(!small)stroke(g,x,s*4,a.len,0,-s*(22-d*14),3*w,pink,pearl);
    }
    B.spark(g,a.len,0,9*w,pearl,1);
  }
  jewel(g,x-5*d,0,-a.angle,(.72+u*.93)*(1-.53*d));
}
function arm(g,small){
  poly(g,ink,[-3,0,5,0,4,12,-3,24,-4,29,0,35,-9,32,-11,26,-6,13]);
  poly(g,brass,[-2,0,4,0,3,12,-5,24,-5,30,-1,34,-8,31,-9,25,-4,14]);
  poly(g,gold,[0,0,4,0,3,12,-6,25,-9,25,-3,12]);
  poly(g,sun,[3,2,4,10,-6,25,1,10]);
  poly(g,rose,[-8,25,-1,28,-6,28,-2,33,-8,30]);
  if(!small)poly(g,pink,[-2,12,9,7,2,18,2,14,-6,22]);
}
function arrow(g){
  poly(g,ink,[0,0,-13,-6,-11,-2,-26,-2,-33,-5,-30,0,-33,5,-26,2,-11,2,-13,6]);
  poly(g,gold,[-1,0,-12,-5,-9,-1,-27,-1,-27,1,-9,1,-12,5]);
  poly(g,pearl,[-1,0,-11,-4,-9,-1,-26,0]);
  poly(g,rose,[-22,0,-31,-4,-29,0,-31,4]);
}
// 연타의 첫 화면에서도 끝 칸에 닿은 빛은 남긴다. 각 화살의 잔상은 시위에서 따로 출발한다.
function bow(g,a,t,v,small){
  var n=a.shots.length,age=n?v.gclk-a.shots[n-1].at:0;
  var recoil=v.calmN?0:n?1-out(age/.08):0;
  var x=Math.min(16,a.len),shut=ramp(t/.49),pull=15-9*recoil-9*shut;
  for(var s=-1;s<=1;s+=2){
    place(g,x-3*recoil,0,s*shut*.49,1.27-.7*shut);g.scale(1,s);
    stroke(g,-pull,0,-7,32,0,1.9,rose,pearl);
    stamp(g,'arm'+small,-12,-1,23,37,arm,small);
    g.restore();
  }
  jewel(g,x-3*recoil,0,-a.angle,.71);
  if(!n)return;
  for(var i=Math.max(0,n-(small?1:4));i<n;i++){
    var f=v.calmN?.52:sat((v.gclk-a.shots[i].at)/.23);
    if(f===1)continue;
    var z=out(f),y=(i%2?-1:1)*(i===6?0:7+5*(i%3))*Math.sin(f*Math.PI);
    var tail=Math.min(a.len,i===6?39:29),tip=tail+(a.len-tail)*z;
    place(g,tip,y,0,i===6?1.46:.96);
    g.globalAlpha*=1-ramp((f-.58)/.42);
    if(!small)stroke(g,-tip+x,-y,0,0,y,3,rose,pearl);
    stamp(g,'arrow',-34,-7,35,14,arrow);
    g.restore();
  }
}
X.kind('gazeLight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result||!a.len)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v);
  var d=v.calmN&&t>=0?.17:t,u=v.calmN?.8:sat((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y-2,a.angle,1);
  wave(g,a,d,small);
  g.globalAlpha*=1-ramp((t-.24)/.35);
  if(a.big)bow(g,a,d,v,small);else beam(g,a,u,d,small);
  g.restore();
  if(!a.shots.length||v.calmN)return;
  var b=a.shots[a.shots.length-1],fade=1-ramp((v.gclk-b.at)/.16);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    B.spark(g,h.x,h.y+(a.shots.length%2?3:-3),5*fade,a.big?sun:pearl,fade);
  }
}});
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
function marked(v,a,m){
  var w=target(v,m.id);
  return w&&w.seam&&w.seam.a===a&&M.worn(v,w,'seam')?w:null;
}
// 발을 받치는 기단에서 어깨까지 굳는다. 잘린 윗면의 각도를 바꿔가며 두 쪽으로 벌린다.
function marble(g,side){
  var lit=side<0,h=-31+(Math.abs(side)-2)*(lit?3:-1);
  poly(g,ink,[0,-31,4,h,6,h+4,5,-22,9,-20,9,-14,7,-6,9,-3,9,2,0,2]);
  poly(g,slate,[0,-30,4,h+1,5,h+4,4,-21,8,-19,6,-5,8,-3,8,1,0,1]);
  poly(g,lit?white:stone,[0,-30,4,h+1,5,h+4,4,-22,0,-21]);
  poly(g,lit?stone:slate,[0,-27,5,h+4,3,-23,0,-22]);
  poly(g,lit?stone:'#767294',[0,-22,8,-19,5,-13,6,-5,0,-4]);
  poly(g,lit?white:stone,[0,-21,4,-22,8,-19,5,-19,lit?3:5,-9,3,-18,0,-19]);
  poly(g,slate,[0,-10,3,-15,2,-12,5,-13,1,-9,2,-5]);
  poly(g,ink,[0,-4,6,-6,9,-3,9,2,0,2]);
  poly(g,lit?stone:slate,[0,-3,6,-5,8,-3,8,0,0,1]);
  poly(g,lit?white:stone,[0,-3,6,-5,8,-3,2,-2]);
}
function vein(g,big){
  poly(g,ink,[-1,0,-1,-7,-6,-13,0,-21,0,-27,3,-21,-1,-15,6,-19,4,-16,-2,-12,2,-7]);
  poly(g,big?gold:rose,[-1,0,0,-7,-5,-13,1,-21,0,-27,2,-21,-3,-13,1,-7]);
  poly(g,big?sun:pearl,[-1,0,0,-7,-4,-13,2,-21,-3,-13,5,-17,-2,-12,1,-7]);
}
function shard(g){
  poly(g,ink,[0,5,-4,1,-2,-5,3,-2,3,1]);
  poly(g,stone,[0,4,-3,1,-2,-4,2,-2,2,1]);
  poly(g,white,[0,3,-3,1,-2,-4,0,-2]);
}
function rise(t,big){
  return .16+(big?1.02:.81)*out(t/.15)*(1-ramp((t-.41)/.34));
}
X.kind('gazeStone',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null||v.sim.result)return;
  var t=v.gclk-a.end,small=M.compact(v),i,w,d;
  g.save();g.globalAlpha*=1-ramp((t-.87)/.31);
  for(i=0;i<a.held.length;i++){
    var h=a.held[i];w=target(v,h.id);
    if(!w||w.u._wHoldT!==h.end||h.end<=v.sim.t)continue;
    d=v.calmN?.56:t-h.lag;
    var split=v.calmN?0:sin(pi*ramp((d-.38)/.36));
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,s*split*3,0,s*split*.18,1);g.scale(s,rise(d,a.big));
      var side=s*(1+i%3);
      stamp(g,'marble'+side,-1,-35,11,38,marble,side);g.restore();
      if(small||d<.39||d>.85)continue;
      var k=(d-.39)/.46;
      place(g,s*(4+k*11),-16+22*k-16*sin(k*pi),k*s*4,(1-k)*.95);
      stamp(g,'chip',-5,-6,9,12,shard);g.restore();
    }
    g.restore();
  }
  for(i=0;i<a.marks.length;i++){
    var m=a.marks[i];w=marked(v,a,m);if(!w)continue;
    d=v.calmN?.56:t-m.lag;
    var z=rise(d,a.big)*(.12+.88*ramp((d-.18)/.19));
    place(g,w.x*16+8,w.y*16+15,0,1);
    g.scale(i%2?-1:1,z);stamp(g,'vein'+a.big,-7,-28,14,29,vein,a.big);
    if(!small)B.spark(g,-3,-13,6*sin(pi*sat((d-.18)/.35)),pearl,1);
    g.restore();
  }
  g.restore();
}});
// 돌이 걷힌 뒤에는 이 기술이 건 표식만 남고, 다시 맞으면 금이 벌어진다.
function seam(g,a,w,v){
  if(a.cut||v.sim.result||v.gclk-a.end<.91)return;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,4,0,.21,.32+.34*hit);
  stamp(g,'vein'+a.big,-7,-28,14,29,vein,a.big);
  jewel(g,-1,-6,0,.65);g.restore();
}
function clasp(g){
  poly(g,ink,[0,-2,9,-7,6,-2,7,6,-2,12,0,5]);
  poly(g,gold,[0,0,7,-5,4,-2,6,5,0,10,2,5]);
  poly(g,sun,[4,-2,6,5,0,10,4,5]);
}
// 마지막 화살을 맞고 표식이 남은 곳에만 양쪽에서 금테가 잠긴다.
M.solo.medusa={floor:0,delay:.08,span:.93,
  scene:function(g,p){
    var a=p.gaze;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)
      stroke(g,6,0,a.len,0,s*(9+7*(1-p.h)),2,a.big?brass:ruby,a.big?sun:pink);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.gaze;if(!a||a.cut||a.end==null||v.sim.result)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a,a.marks[i]);if(!w)continue;
      var k=out((t-a.marks[i].lag)*2.1),turn=ramp((t-.51)*2);
      place(g,w.x*16+8,w.y*16+14,turn*.68,.69);
      for(var s=-1;s<=1;s+=2){
        place(g,s*(1-k)*6,0,0,1);g.scale(s,1);
        stamp(g,'clasp',-3,-8,13,21,clasp);
        g.restore();
      }
      jewel(g,0,5,0,.32*k);
      g.restore();
    }
  }
};
})(DS);
