// 한 번 뻗는 보석의 빛과 일곱 번 튕기는 활시위. 돌은 실제로 발이 묶였을 때만 솟는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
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
    if(e.t==='wiHold'&&e.by===a.id)a.held.push({id:e.id,end:w.u._wHoldT});
    if(e.t==='status'&&e.s==='mark')a.marks.push({id:e.id,sign:w.u.st.mark});
  }
  if(!shot.hits.length)return;
  if(a.end!=null)c.boom('freeze').shake(a.big?.21:.12).stop(a.big?.049:.032);
  else if(a.shots.length%3===1)c.sfx('arrow');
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
      c.dim(big?.65:.4).castPose(big?gold:pink).sfx('runeTick');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=last[0]-o[0],dy=last[1]-o[1];
      var a=M.bindCast(c,'gaze',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,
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
  place(g,x,y,r,z);
  poly(g,ink,[0,-6,5,-10,10,-9,14,-4,13,2,0,14,-13,2,-14,-4,-10,-9,-5,-10]);
  poly(g,ruby,[0,-4,6,-9,11,-7,13,0,0,12,-12,1,-12,-5,-7,-9]);
  poly(g,rose,[-12,0,-7,-8,0,-4,6,-8,12,0,0,7]);
  poly(g,pink,[-12,0,-11,-6,-7,-8,0,-4,-6,-4]);
  poly(g,pearl,[-10,-4,-7,-8,-3,-6,-7,-5,-10,0]);
  poly(g,pink,[0,12,5,0,12,0]);
  poly(g,pearl,[0,-4,6,-8,10,-6,5,-6]);
  g.restore();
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
  jewel(g,x-5*d,0,-a.angle,(.54+u*.58)*(1-.47*d));
}
// 연타의 첫 화면에서도 끝 칸에 닿은 빛은 남긴다. 각 화살의 잔상은 시위에서 따로 출발한다.
function bow(g,a,t,v,small){
  var n=a.shots.length,age=n?v.gclk-a.shots[n-1].at:0;
  var recoil=v.calmN?0:n?1-out(age/.08):0;
  var x=Math.min(16,a.len),shut=ramp(t/.49),pull=15-9*recoil-9*shut;
  for(var s=-1;s<=1;s+=2){
    place(g,x-3*recoil,0,s*shut*.49,1-.54*shut);g.scale(1,s);
    stroke(g,-pull,0,-7,32,0,1.9,rose,pearl);
    poly(g,ink,[-3,0,5,0,4,12,-3,24,-4,29,0,35,-9,32,-11,26,-6,13]);
    poly(g,brass,[-2,0,4,0,3,12,-5,24,-5,30,-1,34,-8,31,-9,25,-4,14]);
    poly(g,gold,[0,0,4,0,3,12,-6,25,-9,25,-3,12]);
    poly(g,sun,[3,2,4,10,-6,25,1,10]);
    poly(g,rose,[-8,25,-1,28,-6,28,-2,33,-8,30]);
    if(!small)poly(g,pink,[-2,12,9,7,2,18,2,14,-6,22]);
    g.restore();
  }
  jewel(g,x-3*recoil,0,-a.angle,.51);
  if(!n)return;
  for(var i=Math.max(0,n-(small?1:4));i<n;i++){
    var f=v.calmN?.52:sat((v.gclk-a.shots[i].at)/.23);
    if(f===1)continue;
    var z=out(f),y=(i%2?-1:1)*(i===6?0:4+2*(i%3))*Math.sin(f*Math.PI);
    var tail=Math.min(a.len,i===6?39:29),tip=tail+(a.len-tail)*z;
    place(g,tip,y,0,i===6?1.2:.87);
    g.globalAlpha*=1-ramp((f-.58)/.42);
    if(!small)stroke(g,-tip+x,-y,0,0,y,3,rose,pearl);
    poly(g,ink,[0,0,-13,-6,-11,-2,-26,-2,-33,-5,-30,0,-33,5,-26,2,-11,2,-13,6]);
    poly(g,gold,[-1,0,-12,-5,-9,-1,-27,-1,-27,1,-9,1,-12,5]);
    poly(g,pearl,[-1,0,-11,-4,-9,-1,-26,0]);
    poly(g,rose,[-22,0,-31,-4,-29,0,-31,4]);
    g.restore();
  }
}
X.kind('gazeLight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v);
  var d=v.calmN&&t>=0?.17:t,u=v.calmN?.8:sat((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y-2,a.angle,1);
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
function marked(v,m){
  var w=target(v,m.id);return w&&m.sign&&m.sign.t>0&&w.u.st.mark===m.sign?w:null;
}
// 발치의 대리석과 그 위의 금은 따로 읽는다. 표식에 면역인 적도 발은 묶인다.
X.kind('gazeStone',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null)return;
  var t=v.gclk-a.end,d=v.calmN?.32:t,rise=out(d/.27),small=M.compact(v),i,w;
  g.save();g.globalAlpha*=1-ramp((t-.71)/.47);
  for(i=0;i<a.held.length;i++){
    var h=a.held[i];w=target(v,h.id);
    if(!w||w.u._wHoldT!==h.end||h.end<=v.sim.t)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);g.scale(1,.17+.83*rise-.34*ramp((d-.22)/.3));
    poly(g,ink,[-8,1,-8,-10,-5,-15,-1,-11,3,-12,7,-17,8,-5,7,1,0,3]);
    poly(g,slate,[-7,0,-7,-9,-5,-13,-2,-10,3,-11,6,-15,7,-5,6,0,0,2]);
    poly(g,stone,[-7,-9,-5,-13,-2,-10,4,-11,3,-4,-1,1,-6,-2]);
    poly(g,white,[-7,-9,-5,-13,-2,-10,-4,-10,-6,-2]);
    poly(g,white,[3,-11,6,-15,5,-8,3,-5]);
    if(!small)poly(g,ink,[-7,-5,-2,-3,2,-7,0,-3,-3,-2]);
    g.restore();
  }
  for(i=0;i<a.marks.length;i++){
    w=marked(v,a.marks[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+14,0,.4+.6*rise-.27*ramp((d-.22)/.3));
    g.scale(i%2?-1:1,1);
    poly(g,ink,[-2,1,0,-4,-4,-8,4,-13,-1,-8,3,-5]);
    poly(g,a.big?sun:pink,[-2,1,1,-4,-3,-8,4,-13,-2,-8,2,-5]);
    if(!small)B.spark(g,-2,-8,3,a.big?gold:pearl,1);
    g.restore();
  }
  g.restore();
}});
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
    var a=p.gaze;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a.marks[i]);if(!w)continue;
      var k=out((t-i*.048)*2.1),turn=ramp((t-.51)*2);
      place(g,w.x*16+8,w.y*16+14,turn*.68,1);
      for(var s=-1;s<=1;s+=2){
        place(g,s*(1-k)*8,0,0,1);g.scale(s,1);
        poly(g,ink,[0,-2,9,-7,6,-2,7,6,-2,12,0,5]);
        poly(g,gold,[0,0,7,-5,4,-2,6,5,0,10,2,5]);
        poly(g,sun,[4,-2,6,5,0,10,4,5]);
        g.restore();
      }
      jewel(g,0,5,0,.32*k);
      g.restore();
    }
  }
};
})(DS);
