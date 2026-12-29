// 손으로 여우를 부르면 놋쇠 덫이 벌어지고, 앞일을 읽는 눈을 뜨면 시곗바늘을 뽑아 벤다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#211325',ice='#79f2ff',blue='#2070ca',white='#fffce3',
    rust='#88311d',red='#e7491d',amber='#ff9428',gold='#ffda5d',black='#140d22';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.brass,e=ev[i],v=c.V,id=e.ids&&e.ids[0],z=v.vu[id];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,id:id,loss:0,n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+6};
    if(!z||z.gone||h.id!==id||z.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
    if(e.last&&h.t==='status'&&h.s==='slow'){
      var st=M.activeStatus(c,z,ev,i,0);
      if(st){M.clasp(c,z,'st','slow',weight);z.snare.full=st.t;M.wearLinked(c,[id],'snare',winder);}
    }
  }
  if(!z||z.gone||z.u.veil||!M.visibleCaster(v,a))return;
  b.x=z.x*16+8;b.y=z.y*16+4;
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  if(!e.last){
    if(e.t==='beat')c.sfx(b.n===6?'fallWhistle':'slash').shake(.13);
    return;
  }
  c.boom('slam').sfx('kick').shake(a.big?.45:.32).stop(a.big?.09:.08);
  if(c.calm||M.compactCast(v))return;
  c.flash(gold,a.big?.08:.06).light(z.x,z.y,44,amber,.75,.5);
  if(a.big)c.wash(blue,.08,.61);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aki',big),{guest:'aki',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'눈에서 시곗바늘을 뽑아 베고 여우 부르기':'손을 접어 여우를 부르고 덫 닫기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.49).castPose(big?ice:amber).sfx(big?'ready':'runeTick');
      M.windup(c,'back',c.e.dur,big?5:3);
      var a=M.bindCast(c,'brass',read,{big:big,source:c.v,pose:c.windup,x:c.ux*16+8,y:c.uy*16+6,
        taps:[],target:M.castTarget(c),plan:M.beatTimes(c.S),span:c.e.dur,s:c.cx<c.ux?-1:1});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('brassHour',{a:a,L:0,dur:a.span+.82});
      c.fx('brassHour',{a:a,L:1,dur:a.span+.82});
    }});
});
function gem(g,x,y,r,c){
  poly(g,ink,[x-r-1,y,x,y-r-1,x+r+1,y,x,y+r+1]);
  poly(g,c,[x-r,y,x,y-r,x+r,y,x,y+r]);poly(g,white,[x-r,y,x,y-r,x,y]);
}
// 끝이 긴 시곗바늘. 반대편에 시계를 감는 고리와 작은 추가 달렸다.
function needle(g,x,y,d,z,big){
  place(g,x,y,d,z);
  poly(g,ink,[-16,-2,-4,-3,21,-3,36,0,22,4,-16,2]);
  poly(g,big?blue:rust,[0,-1,21,-2,32,0,21,3,0,1]);
  poly(g,big?ice:gold,[0,-1,21,-2,32,0,21,1,0,1]);
  poly(g,white,[8,-1,21,-2,32,0]);
  rect(g,ink,-3,-7,6,14);rect(g,amber,-2,-6,4,12);
  gem(g,0,0,4,gold);gem(g,-14,0,3,big?ice:red);g.restore();
}
function glass(g,x,y,d,z,big){
  place(g,x,y,d,z);
  poly(g,black,[-7,-9,7,-9,5,-3,2,0,6,5,7,9,-7,9,-6,5,-2,0,-5,-3]);
  poly(g,white,[-5,-7,5,-7,2,-2,1,0,5,6,-5,6,-1,0,-2,-2]);
  poly(g,big?blue:red,[-4,-5,4,-5,0,0,4,6,-4,6,0,0]);
  rect(g,gold,-6,-9,12,2);rect(g,amber,-6,7,12,2);g.restore();
}
// 걸을 때 추는 뒤따르고, 공격할 때는 틀째 돌아간다. 상대가 느린 동안에만 양쪽에 보인다.
function weight(g,a,w,v,front,name,pose,step){
  var s=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  g.globalAlpha*=ramp(w.u.st.slow.t/w.snare.full*5);
  var x=-5+s*1.6-2*push,y=1+hit-s*.5;
  stroke(g,-3,-5,x,y,-2+hit*3,2,ink,gold);
  glass(g,x,y,.28*s-.68*push+.8*hit,.52,a.big);
}
function winder(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),s=v.calmN?0:step===1?1:step===2?-1:0;
  var t=!v.calmN&&w.lunge?sat(w.lunge.t):0,push=sin(t*pi),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    stroke(g,-1,-8,-10-push*2,-1+s*2,3*hit-3,4,ink,a.big?blue:red);
    glass(g,-7,-5+s,.24*s+.7*push,.41,a.big);return;
  }
  var d=h.angle-1+.19*s+push*(.26+1.9*t)-.72*hit;
  place(g,h.x+push*2,h.y-hit+push,h.angle,h.z);
  if(push)stroke(g,5,-9,10,4,7,push*5,a.big?blue:red,white);
  needle(g,0,0,d,.33,a.big);g.restore();
}
// 덫의 두 쪽이 바닥에서 맞물린다. 깨져 나온 눈금은 실제 깎인 양만큼만 그린다.
function jaw(g,a,x,y,t,b,age,small,still){
  var u=b?1:0,r=still?0:ramp(t/a.span),q=out(age/.23),big=a.big;
  var span=b?14+10*q:16+r*22;
  for(var s=-1;s<=1;s+=2){
    place(g,x+s*span,y+8,0,1);g.scale(s,1);
    poly(g,black,[-4,-18,7,-11,12,2,6,16,-10,23,-16,20,-3,11,1,1]);
    poly(g,big?blue:rust,[-2,-14,6,-10,9,2,5,14,-10,21,-2,11,3,1]);
    poly(g,amber,[6,2,9,2,5,14,-7,19,3,11]);
    for(var j=0;j<3;j++){
      place(g,1-j*j,2+j*6,-j*.4-u*.28,1);
      poly(g,ink,[3,-5,-11,-5,0,4]);
      poly(g,big?ice:gold,[2,-4,-8,-4,0,2]);g.restore();
    }
    gem(g,6,-4,3,big?ice:gold);g.restore();
  }
  if(!b||!b.hit)return;
  for(var i=0;i<(small?4:9);i++){
    var d=pi*i/8;
    stroke(g,x,y+10,x+cos(d)*q*55,y+10+sin(d)*q*24,(i%2?6:-6),6,ink,big?ice:red);
  }
}
function sand(g,b,t,small){
  var n=Math.ceil(b.loss/10),u=sat(t/.67);
  if(!n||u===1)return;
  for(var i=0;i<n;i++){
    var k=(i-(n-1)/2)*14,dx=k*u,dy=(16+i%3*5)*u-(38+i%3*16)*sin(pi*u);
    if(!small)stroke(g,b.x+dx*.6,b.y+4+dy*.72,b.x+dx,b.y+dy,k*.15,4,red,gold);
    gem(g,b.x+dx,b.y+dy,4-u*2,gold);
  }
}
// 기존 그림의 낙하를 마지막 판정에 맞춘다. 다문 뒤에도 입을 잠시 남겨 덫과 함께 보이게 한다.
function summon(g,v,a,x,y,hx,hy,t,b,age,small,still){
  var big=a.big,k=sat(t/a.span),f=b?.51+.49*sat(age/.47):.5*ramp((k-(big?.69:.26))/(big?.31:.74));
  var fields={lx:(x-8)/16,ly:(y-4)/16,s:a.s,dur:1,go:.51,sz:(big?.94:.84)*(small?.87:1)};
  if(!b){
    var op=big?ramp((k-.51)/.21):ramp(k/.25);
    if(big&&k<.8){
      var ex=hx+a.s*4,ey=hy-44;
      if(!small)for(var j=0;j<12;j++){
        var d=pi*j/6+(still?0:k*2.3);
        place(g,ex+cos(d)*36,ey+sin(d)*21,d,1);
        rect(g,ink,-3,-3,10,6);rect(g,gold,-2,-2,8,4);g.restore();
      }
      fields.r=17;g.save();X.KINDS.ak_eye.draw(g,fields,.12+.88*k/.8,v.time,v,ex,ey);g.restore();
      var n=a.taps.length,at=a.plan[n]||a.span,prev=a.plan[n-1]||0;
      if(n<7){
        var u=still?.3:ramp((t-prev)/(at-prev)),dir=n%2?-1:1;
        needle(g,ex+(x-ex)*u,ey+(y-ey)*u-12*sin(u*pi),a.s<0?pi-dir*(u*1.8-.88):dir*(u*1.8-.88),1.32,true);
      }
    }
    if(op){
      var hand={dur:1,go:.72,s:a.s,sz:big?.63:.73};
      g.save();X.KINDS.ak_hand.draw(g,hand,.15+op*.33+.44*ramp((k-.48)/.52),v.time,v,hx-a.s*9,hy+5);g.restore();
      if(!small)glass(g,hx-a.s*15,hy+3,.17-.49*op,.79,big);
    }
  }
  if(f>0&&f<1&&(!b||b.hit||b.guard)){
    g.save();X.KINDS.ak_fox.draw(g,fields,f,v.time,v,x,y);g.restore();
  }
}
X.kind('brassHour',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.end,r=a.taps[a.taps.length-1],z=v.vu[r?r.id:a.target];
  if(!w||!z||z.gone||z.u.veil)return;
  var small=M.compactCast(v),still=v.calmN,t=still?a.span*.47:v.gclk-a.at,age=r?still?.08:Math.max(0,v.gclk-r.at):0;
  var x=b?b.x:z.x*16+8,y=b?b.y:z.y*16+4;if(x==null)return;
  var h=!still&&a.pose&&w.skp===a.pose&&a.pose,hx=a.x+(h?h.ox:0),hy=a.y+(h?h.oy:0);
  g.save();
  if(b)g.globalAlpha*=1-ramp((age-.33)/.39);
  if(!p.L){
    jaw(g,a,x,y,t,b,age,small,still);
    if(b&&a.jump&&!still)stroke(g,hx,hy,a.jump.x,a.jump.y,-21,13*(1-sat(age/.39)),blue,ice);
  }else{
    summon(g,v,a,x,y,hx,hy,t,b,age,small,still);
    if(r&&r.hit&&age<(b?.28:.11)){
      var u=1-sat(age/(b?.28:.11));
      for(var s=-1;s<=1;s+=2){
        var dir=still?1:r.n%2?1:-1;
        stroke(g,x-s*35,y+(b?12:dir*s*26),x+s*35,y-(b?2:dir*s*26),s*12,10*u,a.big?blue:red,white);
      }
    }
    if(r&&r.guard&&age<.14)gem(g,x,y,6,ice);
    if(b&&!still)sand(g,b,age,small);
  }
  g.restore();
}});
M.solo.aki={floor:0,delay:.18,span:.72,
  scene:function(g,p){
    var a=p.brass,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    if(a.taps.length>0)glass(g,a.x-a.s*16,a.y-7,p.t*6,.75,true);
  },
  draw:function(g,p,t,v){
    var a=p.brass,w=a&&M.visibleCaster(v,a),b=a&&a.end,z=b&&v.vu[b.id];
    if(!w||!b||!b.hit||!z||z.gone||z.u.veil)return;
    // 바늘을 한 바퀴 돌려 거두는 동안 모래시계도 뒤집힌다.
    var k=ramp(t),u=sin(pi*k),tx=w.x*16+8,ty=w.y*16+6;
    // 위쪽 가장자리로 옮겨 섰을 때는 머리 위를 벗어나지 않게 옆으로 돌려 받는다.
    var lift=Math.min(b.y,ty)-v.cam.y<38?-9:26;
    var x=b.x+(tx-b.x)*k+u*33*a.s,y=b.y+(ty-b.y)*k-lift*u;
    stroke(g,tx,ty,x,y,26*a.s,11*u,blue,ice);
    needle(g,x,y,2*pi*k-.72,.44+.81*u,true);
    glass(g,x,y,k*pi,.61+.85*u,true);
  }
};
})(DS);
