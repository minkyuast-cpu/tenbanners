// 고양이 그림자는 적들 사이로 뛰고, 본체가 사라지는 순간은 전투에서 넘어온 마지막 이동 한 번뿐이다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#130e29',fur='#291846',shade='#473879',spark='#fffbe5',violet='#9946f3',
    lilac='#dabaff',ice='#99fcff',gold='#ffca42',orange='#ed663e',red='#b62750',mint='#81ffca';
function read(c,ev,i){
  var v=c.V,a=c.paws,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[],n:a.taps.length},prev;
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='blink'&&e.last&&c.v){
        a.jump={x:c.v.x*16+8,y:c.v.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
      }
      // 체력이 가득 찼을 때는 회복 불씨를 보내지 않는다.
      if(a.big&&prev&&h.t==='heal'&&h.v>0&&!h.drain){
        if(!a.sips.length||b.at-a.sips[a.sips.length-1].at>=.13)
          a.sips.push({x:prev.x*16+8,y:prev.y*16+6,at:b.at});
        prev=null;
      }
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='shd'&&h.v>0&&!w.u.veil)prev=w;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&!w.u.veil){
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});prev=w;
    }
    if(e.last&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',print);a.marked.push(h.id);
    }
  }
  // 네 발을 한꺼번에 겹치지 않도록 큰 박자마다 한 번 뛰고, 사이 타격은 발끝에 모은다.
  if(!b.hits.length)return;
  if(e.i!==a.group){
    var q=b.hits[e.i%b.hits.length],p=a.trail[a.trail.length-1]||a;
    a.group=e.i;
    a.trail.push({at:b.at,x:q.x,y:q.y,ox:p.x,oy:p.y,s:q.x===p.x?a.s:q.x<p.x?-1:1});
    if(!c.calm&&c.v&&!e.last){
      var dx=q.x-c.v.x*16-8,dy=q.y-c.v.y*16-8,d=Math.hypot(dx,dy)||1;
      c.lunge(dx/d,dy/d);a.lunge=c.v.lunge;
    }
    if(!e.last)c.sfx('zap').shake(.12).light(q.x/16-.5,q.y/16-.375,30,violet,.7,.2);
  }
  if(!e.last)return;
  var z=b.hits[e.i%b.hits.length];
  c.boom('thunderBig').shake(a.big?.45:.3).stop(a.big?.09:.07).light(z.x/16-.5,z.y/16-.375,44,violet,.85,.5);
  if(!c.calm){
    c.flash(spark,a.big?.1:.07);
    if(a.big)c.wash(violet,.1,.65);
    if(a.jump)M.windup(c,'sink',.21,3);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yoruichi',big),{guest:'yoruichi',tier:big?5:4,own:1,
    motion:big?'천둥북을 울리고 번개 발자국 남기기':'고양이 그림자로 할퀴고 뛰어넘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.6:1.3).castPose(violet).sfx('zap');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'paws',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,
        taps:[],trail:[],sips:[],marked:[],span:c.e.dur,power:mark.p});
      M.windup(c,'sink',c.S.beats[0],big?4:3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('pawCloud',{a:a,dur:a.span+1.14});
      c.fx('pawStrike',{a:a,dur:a.span+1.06});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.lunge===c.paws.lunge)c.v.lunge=null;
    }
  });
});
function box(g,c,x,y,w,h){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);
}
// 네 발가락과 갈라진 발바닥. 갑옷에 찍힌 뒤엔 걸음과 반대로 흔들리고 내지를 때 발톱이 열린다.
function paw(g,c){
  box(g,ink,-4,-1,8,5);box(g,ink,-2,-3,4,4);
  box(g,c,-3,0,6,3);box(g,c,-1,-2,2,3);
  box(g,spark,-2,0,2,1);box(g,ink,-1,2,2,2);
  for(var i=0;i<4;i++){
    var x=i*3-6,y=i===1||i===2?-7:-5;
    box(g,ink,x,y,3,4);box(g,c,x,y+1,2,2);
  }
}
function print(g,a,w,v,front,name,pose,step){
  var still=v.calmN,f=still?0:step===1?1:step===2?-1:0;
  var k=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var press=still?0:1-ramp((v.gclk-a.end.at)/.37);
  place(g,-5+1.4*k-1.2*press,-4.5+.55*f-1.2*h,.16*f-.39*k,.52+.32*press+.1*h);
  if(k>.05)for(var i=-1;i<=1;i++)stroke(g,3*i,-6,3*i+5*k,-6-10*k,2,2.5,ink,a.big?gold:ice);
  paw(g,a.big?gold:ice);g.restore();
}
// 전기 꼬리의 팔꿈치와 발을 따로 접어 몸통이 먼저 착지하고 뒤축이 뒤따라온다.
function cat(g,z,big){
  var c=big?gold:ice,t=3*z,d=5*z;
  poly(g,lilac,[-8,-2,-18,-5,-14,-8,-29,-9-t,-18,-15-t,-11,-14-t,-20,-11-t,-8,-10,-12,-6,-7,-6]);
  poly(g,violet,[-8,-3,-16,-5,-12,-9,-25,-10-t,-16,-14-t,-21,-11-t,-10,-9,-13,-6]);
  poly(g,ink,[-8,-3,-15,-5,-11,-9,-22,-10-t,-11,-8,-13,-5]);
  poly(g,shade,[-6,-2,-5,3,-10-d,5,-6-d,7,0,5,0,0]);
  poly(g,shade,[3,-2,6,5,11+d,5,11+d,3,9+d,3,7,-3]);
  poly(g,lilac,[-13,-5,-10,-9,-7,-10,4,-10,10,-13,10,-3,7,-1,0,0,-5,-1,-12,2]);
  poly(g,fur,[-12,-5,-9,-8,-6,-9,6,-9,10,-12,10,-3,6,-1,0,-1,-6,-2,-12,1]);
  poly(g,shade,[-10,-7,-6,-9,6,-9,3,-7,-5,-7,-9,-5]);
  poly(g,ink,[-10,-6,-13,0,-10-d,4,-7-d,4,-7-d,2,-9-d,1,-6,-2,-4,-6]);
  poly(g,ink,[4,-6,3,-2,8+d,1,12+2*d,1,12+2*d,-2,8+d,-2,7,-7]);
  box(g,c,-10-d,3,4,1);box(g,c,12+2*d,-2,2,3);
  // 귀 끝과 볼의 짧은 번개는 달릴 때도 윤곽에 묻히지 않게 밝은 칸으로 남긴다.
  poly(g,lilac,[5,-8,5,-19,10,-15,13,-15,17,-19,17,-11,19,-9,16,-6,9,-5]);
  poly(g,ink,[6,-9,6,-17,10,-14,13,-14,16,-17,16,-11,18,-9,15,-7,9,-6]);
  box(g,violet,7,-15,1,3);box(g,c,12,-11,4,1);box(g,spark,13,-10,2,1);
  box(g,shade,6,-10,3,1);box(g,lilac,7,-9,2,1);box(g,c,17,-9,2,1);
  poly(g,c,[8,-6,6,-7,0,-5,4,-4,1,-1,7,-3,4,-4]);
}
// 전기 줄기의 꺾임마다 빛이 고인다. 시작과 끝은 항상 판정이 찍힌 칸에 묶는다.
function arc(g,x,y,tx,ty,turn,c){
  var d=Math.hypot(tx-x,ty-y);
  if(d<2)return;
  var h=Math.min(5,d*.13)*turn;
  place(g,x,y,Math.atan2(ty-y,tx-x),1);
  poly(g,violet,[0,-1,d*.39,h-2,d*.36,-h-2,d*.68,-1,d*.64,h-2,d,0,d*.57,h+1,d*.61,1,d*.43,2-h,d*.46,h+2,0,1]);
  poly(g,c,[0,0,d*.43,h,d*.4,-h-1,d*.65,0,d*.61,h-1,d,0,d*.6,h+1,d*.62,1,d*.42,1-h,d*.45,h+1]);
  g.restore();
}
function flash(g,x,y,c,s){
  place(g,x,y,0,s);
  poly(g,c,[-6,0,-1,-1,0,-8,1,-1,6,0,1,1,0,8,-1,1]);
  box(g,spark,-1,-1,2,2);g.restore();
}
// 북통의 붉은 옆면과 금빛 못. 한 북에서 네 타를 세어 여덟째 북까지 옮겨 간다.
function drum(g,on){
  var skin=on?gold:'#ffcb96';
  poly(g,ink,[-11,-4,-8,-8,-5,-10,5,-10,8,-8,11,-4,11,4,8,9,4,11,-4,11,-8,9,-11,4]);
  poly(g,red,[-10,-4,-7,-7,-4,-9,4,-9,7,-7,10,-4,10,4,7,8,4,10,-4,10,-7,8,-10,4]);
  poly(g,orange,[-10,-3,-7,-8,-4,-9,4,-9,7,-7,9,-4,5,-6,-5,-6]);
  box(g,gold,-4,-9,8,1);
  poly(g,ink,[-8,-3,-4,-7,4,-7,8,-3,8,3,4,7,-4,7,-8,3]);
  poly(g,skin,[-7,-3,-4,-6,4,-6,7,-3,7,3,4,6,-4,6,-7,3]);
  for(var i=-1;i<=1;i+=2){
    box(g,gold,i*7-1,5,2,2);box(g,spark,i*7-1,-6,2,2);
    box(g,gold,i*9-1,-1,2,2);
  }
  poly(g,on?red:ink,[0,-5,4,-5,0,-1,4,-1,-2,6,-1,1,-4,1]);
  if(on)box(g,spark,-4,-4,3,2);
}
function drums(g,a,t,age,small){
  var k=out((t+.04)/.18),fade=age<0?1:1-ramp((age-.09)/.34);
  if(!fade)return;
  var j=Math.min(7,Math.max(0,(a.taps.length-1)>>2)),last;
  g.save();g.globalAlpha*=fade;
  for(var i=0;i<8;i++){
    var theta=pi*i/7,x=a.x-Math.round(62*cos(theta)*k)*a.s,y=a.y-8-Math.round(43*sin(theta)*k);
    var on=i===j||age>=0;
    if(last)stroke(g,last.x+(x-last.x)*.26,last.y+(y-last.y)*.26,x,y,-3,4,violet,on?gold:lilac);
    last={x:x,y:y};
    if(on&&!small)arc(g,x,y,x+cos(theta)*a.s*-14,y-10*sin(theta),i%2?1:-1,spark);
    place(g,x,y,0,(on?1.09:.93)*k);
    drum(g,on);g.restore();
  }
}
function sprint(g,a,t,age,small){
  var n=a.trail.length,m=a.trail[n-1],b=a.big,c=b?gold:ice;
  var k=m?out((t+a.at-m.at)/(b?.14:.16)):0,hop=sin(pi*k),s=m?m.s:a.s;
  var x=m?m.ox+(m.x-m.ox)*k:a.x-a.s*(19-8*t);
  var y=m?m.oy+(m.y-m.oy)*k-16-hop*11:a.y-18+3*ramp(t/.15);
  var z=m?.44+.59*hop:.08,scale=small?1.12:b?1.48:1.37;
  if(age>=0){
    // 마지막 발자국에서 실제로 옮긴 곳으로 뛰어내린다. 빈칸이 없으면 제자리에서 사라진다.
    var p=a.jump,u=out(age/(b?.50:.40)),l=sin(pi*u);
    if(p){
      s=p.tx===x?s:p.tx<x?-1:1;
      x+=(p.tx-x)*u;y+=(p.ty-y)*u-l*22;
    }
    z=.69+l*.31;scale*=small?1.12:1.19+.48*l;
    g.globalAlpha*=1-ramp((age-.16)/(b?.37:.27));
  }
  // 쭉 뻗은 앞발이 칸을 넘지 않게 어깨를 살짝 뒤에 둔다.
  if(m)x-=s*scale*(9+z*4);
  place(g,Math.round(x),Math.round(y),0,scale);g.scale(s,1);cat(g,z,b);g.restore();
  if(!small&&m&&age<0)arc(g,x+11*s,y-3,m.x,m.y,n%2?1:-1,c);
}
X.kind('pawCloud',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),t=v.gclk-a.at,age=a.end?v.gclk-a.end.at:-1;
  if(age>.52)return;
  g.save();
  if(v.calmN){
    place(g,a.x-15*a.s,a.y-12,0,1);
    g.scale(a.s,1);cat(g,.42,a.big);g.restore();
    if(a.big){place(g,a.x,a.y-43,0,1);drum(g,true);g.restore();}
  }else{
    if(a.big)drums(g,a,t,age,small);
    var j=a.jump;
    if(j&&age<.5){
      g.save();g.globalAlpha*=1-ramp(age/.5);
      arc(g,j.x,j.y,j.tx,j.ty,a.s,a.big?gold:ice);
      for(var i=0;i<3;i++){
        var k=sat(age/.3-i*.19);
        place(g,j.x+(j.tx-j.x)*k,j.y+(j.ty-j.y)*k+3,Math.atan2(j.ty-j.y,j.tx-j.x)+pi/2,.68);
        paw(g,i===0?gold:lilac);g.restore();
      }
      g.restore();
    }
    for(var r=a.trail.length-1;r>=0;r--){
      var q=a.trail[r],d=v.gclk-q.at;if(d>.28)break;
      g.save();g.globalAlpha*=1-ramp(d/.28);
      arc(g,q.ox,q.oy+4,q.x,q.y+4,r%2?1:-1,lilac);g.restore();
    }
  }
  g.restore();
}});
// 한가운데는 가늘고 양끝은 뾰족한 세 갈래. 틈새로 적과 남은 체력이 보인다.
function rake(g,x,y,s,k,l,b){
  var c=b?gold:ice;
  place(g,x,y,0,1);g.scale(s,1);
  if(k>.08&&k<.61)arc(g,-.64*l,-.39*l,.71*l,.44*l,-1,b?gold:lilac);
  for(var i=-1;i<=1;i++){
    var r=l*(i?.76:1),u=i*l*.34;
    var top=-r+2*r*ramp((k-.36)/.64),bot=-r+2*r*out(k*3+.28);
    var w=(1-k)*l*.18+1;
    stroke(g,u+top*.48,top,u+bot*.48,bot,5,w+2,ink,violet);
    stroke(g,u+top*.48,top,u+bot*.48,bot,4,w,c,spark);
    if(k<.48)flash(g,u+bot*.48,bot,c,.59);
  }
  g.restore();
}
X.kind('pawStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.big,small=M.compactCast(v),n=a.taps.length,t=v.gclk-a.at;
  var age=a.end?v.gclk-a.end.at:-1,sign=a.s,c=b?gold:ice;
  g.save();
  if(!v.calmN&&age<.53){g.save();sprint(g,a,t,age,small);g.restore();}
  if(!n&&!v.calmN){
    var q=out((t+.02)/.16);
    for(var i=-1;i<=1;i+=2){
      stroke(g,a.x-8*sign,a.y+8,a.x+q*22*sign,a.y+12*i,13*i,6,violet,c);
      flash(g,a.x+q*22*sign,a.y+12*i,c,.8);
    }
  }
  if(!v.calmN&&!small)for(i=0;i<a.sips.length;i++){
    var sip=a.sips[i],u=sat((v.gclk-sip.at)/.29);
    if(u<1)flash(g,sip.x+(w.x*16+8-sip.x)*u,sip.y+(w.y*16+6-sip.y)*u-sin(pi*u)*19,mint,.8);
  }
  if(a.jump&&age<.53){
    var j=a.jump,k=v.calmN?0:out(age/.53);
    for(i=-1;i<=1;i+=2){
      var x=j.tx+i*(7+13*k),y=j.ty+7-13*k;
      if(!v.calmN)stroke(g,j.tx,j.ty+6,x,y,5*i,4*(1-k),violet,c);
      flash(g,x,y,c,.93*(1-k));
    }
  }
  var tap=a.taps[n-1];
  if(tap){
    var dt=v.gclk-tap.at,last=tap===a.end,progress=sat(dt/(last?.57:.155));
    if(progress<1)for(i=0;i<tap.hits.length;i++){
      var hit=tap.hits[i],main=i===(a.trail.length-1)%tap.hits.length;
      if(v.calmN){box(g,c,hit.x-3,hit.y-1,6,2);continue;}
      if(main&&last)rake(g,hit.x,hit.y,sign,progress,small?29:b?43:36,b);
      else{
        var side=(i+n)%2?1:-1,l=(main?16:10)*(1-progress);
        stroke(g,hit.x-l,hit.y-l*side,hit.x+l,hit.y+l*side,3,main?6:3,violet,c);
        if(main||!small)flash(g,hit.x+l,hit.y+l*side,c,(1-progress)*.66);
      }
    }
  }
  g.restore();
}});
// 각성 끝에 북이 울리며 둘씩 갈라진 불꽃이 아직 표식이 붙은 상대에게 가라앉는다.
M.solo.yoruichi={floor:0,delay:.055,span:.71,
  scene:function(g,p){
    var a=p.paws;if(!a||a.cut||a.end)return;
    var q=a.trail[a.trail.length-1],x=q?q.x:p.tx,y=q?q.y:p.ty;
    stroke(g,p.x,p.y+6,x,y+5,9,4,violet,a.big?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.paws;if(!a||!a.end||!a.marked.length||!M.visibleCaster(v,a))return;
    for(var i=0;i<8;i++){
      var w=v.vu[a.marked[i%a.marked.length]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var theta=pi*i/7,ox=a.x-62*cos(theta)*a.s,oy=a.y-8-43*sin(theta);
      var k=ramp(t*1.31-.07*(i%4)),x=ox+(w.x*16+8-ox)*k,y=oy+(w.y*16+12-oy)*k-14*sin(pi*k);
      if(k>=1)continue;
      stroke(g,x+(ox-x)*.36,y+(oy-y)*.36,x,y,3,5,violet,gold);
      flash(g,x,y,i%2?ice:gold,1.1-.53*k);
    }
  }
};
})(DS);
