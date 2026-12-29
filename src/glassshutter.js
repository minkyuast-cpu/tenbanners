// 네 등대는 겨눈 칸 위에서 유리 날개를 편다. 각성하면 뚜껑 속 작은 등대가 표식을 따라간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#101831',navy='#183868',blue='#2758b6',ocean='#248ecf',sky='#62d5fc',ice='#c3f5ff',white='#fffff5';
var violet='#573499',iris='#9972ec',lilac='#f0c9ff';
function beat(c,ev,i){
  var b=M.readVolley(c,ev,i,drag,lens),v=c.V,a=c.shutter;
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(a.end){
    c.boom('zap').sfx('star').shake(a.big?.36:.23).stop(a.big?.061:.035);
    if(!v.calmN)c.light(c.cx,c.cy,48,sky,.59,.33);
  }else c.sfx(b.main?'magic':'runeTick').shake(.09);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('khun',big),{own:1,tier:big?5:4,guest:'khun',
    motion:big?'등대 속 작은 등대를 꺼내 다섯 번 비추고 표식 달기':'등대의 유리 날개를 펴 두 번 비추고 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.49).castPose(sky).sfx('runeTick');
      var a=M.bindVolley(c,'shutter',big,beat);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      // 겨눈 순서와 별개로 왼쪽 표적부터 펼쳐 빛이 서로 겹치지 않게 한다.
      a.order=a.tiles.slice().sort(function(l,r){return l[0]-r[0]||l[1]-r[1];});
      // 넓은 들판에선 가장 위의 적과 그 체력줄보다 위에 띄운다.
      a.row=a.y-43;
      for(var i=0;i<a.tiles.length;i++)a.row=Math.min(a.row,a.tiles[i][1]*16-45);
      M.windup(c,'back',big?.25:.18,big?4:3);
      c.fx('glassShutter',{a:a,L:0,dur:c.e.dur+.79});
      c.fx('glassShutter',{a:a,dur:c.e.dur+.79});
    },cancel:M.cancelCast
  });
});
function core(g,big){
  poly(g,ink,[0,-7,6,-1,3,5,0,7,-3,5,-6,-1]);
  poly(g,big?iris:ocean,[0,-5,5,-1,0,6,-4,-1]);
  poly(g,big?lilac:ice,[0,-5,4,-1,0,3,-4,-1]);
  poly(g,white,[-1,-4,2,-1,0,2,-2,0]);
}
// 윗덮개는 위로, 두 옆 유리는 비스듬히 벌어진다. 옆면에 비치는 하늘빛과 바닥의 그림자를 나눴다.
function lamp(g,x,y,k,angle,open,fire,big,small){
  place(g,x,y,angle,k);
  var h=-6-open*(big?6:3),split=big?open:0;
  if(!small&&fire>.12)oval(g,0,1,12*fire,9*fire,sky);
  poly(g,ink,[-8,h,0,h-5,8,h,8,h+4,0,h+8,-8,h+4]);
  poly(g,blue,[-7,h,0,h+3,7,h,7,h+3,0,h+6,-7,h+3]);
  poly(g,sky,[-7,h,0,h-4,7,h,0,h+4]);
  poly(g,white,[-6,h,0,h-4,3,h-2,-3,h+1]);
  // 바깥 날개가 젖혀지는 틈으로 안쪽 상자가 아래로 빠져나온다.
  place(g,0,1+2*fire+6*split,.7*split,.87+.27*fire);
  if(split>.12){
    poly(g,ink,[-8,-7,6,-8,8,5,-6,8]);
    poly(g,violet,[-7,-6,5,-7,7,4,-5,7]);
    poly(g,lilac,[-7,-6,5,-7,3,-4,-6,-1]);
  }
  core(g,big);g.restore();
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(5*open,-5*split);g.rotate(-open*.33-.86*split);
    poly(g,ink,[-.5,-1,9,-6,9,5,0,10]);
    poly(g,s>0?navy:blue,[0,0,8,-4,8,4,0,8]);
    poly(g,s>0?blue:ocean,[1,0,7,-3,7,1,1,6]);
    poly(g,s>0?sky:ice,[1,0,7,-3,7,-1,1,2]);
    if(!small)poly(g,white,[2,0,4,-1,4,4,2,6]);
    g.restore();
  }
  g.restore();
}
function beam(g,x,y,h,q,big,last){
  var r=(last?7:4)*q;
  g.save();g.globalAlpha*=q;
  poly(g,big?iris:blue,[x-2,y,x+2,y,h.x+r,h.y+6,h.x-r,h.y+6]);
  poly(g,big?lilac:sky,[x-1,y,x+1,y,h.x+r*.66,h.y+6,h.x-r*.66,h.y+6]);
  stroke(g,x,y,h.x,h.y+6,0,3*q,white,white);g.restore();
}
function visible(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);
}
// 창문을 연 순간에만 강한 빛이 닿는다. 빈 칸, 막힌 칸에는 명중한 빛을 남기지 않는다.
X.kind('glassShutter',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.taps[a.taps.length-1],last=!!a.end,small=M.compactCast(v),still=v.calmN;
  if(last&&!b.hits.length&&!b.blocks.length&&!b.push.length&&!a.marks.length)return;
  var t=still?.36:v.gclk-a.at,age=still?.075:b?v.gclk-b.at:0;
  var fade=last?ramp((age-.19)/.56):0;
  if(fade>=1)return;
  var q=b?1-ramp(age/(last?.36:a.big?.12:.27)):0;
  var span=a.times[a.times.length-1],lift=ramp(t/(a.big?.36:.74));
  var open=last?1-ramp(age/.49):a.big?.14+.86*ramp((t-.28)/.34):.3+.7*lift;
  var width=v.W/v.k,left=v.cam.x,room=Math.min(29,(width-38)/a.tiles.length);
  var edge=(a.tiles.length-1)*room*.5+16;
  var cx=Math.max(left+edge,Math.min(left+width-edge,a.x+12*a.s));
  var y0=Math.max(v.cam.y+24,a.row),firstX,firstY,prevX,prevY,i,h;
  g.save();g.globalAlpha*=1-fade;
  for(var j=0;j<a.order.length;j++){
    var tile=a.order[j],index=a.tiles.indexOf(tile),d=j-(a.order.length-1)*.5;
    var bow=sin(pi*sat(t/span));
    var swing=still?0:bow*(j%2===0?1:-1);
    var x=cx+d*room*(.68+.32*lift)+a.s*(1-lift)*bow*11;
    var y=y0+Math.abs(d)*6+6*(1-lift)+4*q-4*open+7*fade+7*swing;
    var fire=0;
    if(b)for(i=0;i<b.hits.length;i++){
      h=b.hits[i];if(h.j!==index||!visible(v,h.id))continue;
      fire=q;
      if(!p.L&&q)beam(g,x,y+4,h,q,a.big,last);
    }
    if(p.L){
      lamp(g,x,y,(small?.66:.82)*(1+.18*fire+.14*lift-.37*fade),d*.17*(1-lift)+.31*swing+.15*a.s*fire,open,fire,a.big,small);
    }else if(!small){
      if(j){
        stroke(g,prevX,prevY,x,y,-4,2+q,blue,ice);
        if(last&&j===a.order.length-1&&j>1){
          stroke(g,firstX,firstY,x,y,24,4*q,sky,white);
          if(a.big){
            stroke(g,x,y,firstX,firstY,14,4*q,iris,lilac);
            stroke(g,prevX,prevY,firstX,firstY,-11,3*q,sky,white);
          }
        }
      }else{firstX=x;firstY=y;}
      prevX=x;prevY=y;
    }
  }
  if(b&&!p.L){
    for(i=0;i<b.blocks.length;i++){
      h=b.blocks[i];if(!visible(v,h.id))continue;
      stroke(g,h.x-12,h.y,h.x+12,h.y,-12,7*q,sky,white);
    }
    for(i=0;i<b.push.length;i++){
      h=b.push[i];if(!visible(v,h.id))continue;
      var slide=out(age/.22);
      stroke(g,h.x,h.y,h.x+h.dx*slide,h.y+h.dy*slide,-9,9*(1-fade),blue,ice);
    }
  }
  if(b&&p.L&&q)for(i=0;i<b.hits.length;i++){
    h=b.hits[i];if(!visible(v,h.id))continue;
    place(g,h.x,h.y+4,pi*(1-q)*.23,(last?1.12:.75)*q);
    if(last)poly(g,a.big?iris:ocean,[-8,-9,0,-4,8,-9,4,-1,9,8,1,4,-9,7,-4,0]);
    poly(g,a.big?lilac:sky,[-14,0,-3,-2,0,-13,3,-2,14,0,3,2,0,9,-3,2]);
    poly(g,white,[-11,0,-2,-1,0,-8,2,-1,11,0,2,1,0,6,-2,1]);g.restore();
  }
  g.restore();
}});
// 발에 남은 유리 조각은 걸을 때 뒤꿈치를 붙잡고, 공격할 때 땅에 긁힌다.
function drag(g,a,w,v,front,name,pose,step){
  var walk=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var jab=v.calmN||!w.lunge?0:sin(pi*w.lunge.t),hit=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  var left=sat(w.u.st.slow.t/.87);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+2*walk)-jab,1.3*walk*s-hit,.41*walk-.27*jab+.49*hit,.73*left);
    poly(g,ink,[2,1,-5,2,-9,-3,-1,-2,2,-4]);
    poly(g,sky,[1,0,-4,1,-7,-2,-1,-1,1,-3]);
    poly(g,white,[-5,-1,-1,-1,0,0]);g.restore();
  }
}
// 어깨에 박힌 속유리. 다음 공격을 받아낼 때 갈라진 두 면 사이로 흰빛이 샌다.
function lens(g,a,w,v,front,name,pose,step){
  var hit=v.calmN||!w.hit?0:sin(pi*w.hit.t),jab=v.calmN||!w.lunge?0:sin(pi*w.lunge.t);
  var walk=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  place(g,-5-jab,-5+walk-hit,.29*walk+.63*hit-.37*jab,(.73+.24*hit)*sat(w.u.st.mark.t/.74));
  core(g,true);
  if(hit)stroke(g,-10*hit,0,12*hit,0,0,5,iris,white);g.restore();
}
M.solo.khun={floor:1,delay:.08,span:.79,
  scene:function(g,p){
    var a=p.shutter,w=a&&a.source;if(!w||a.end||a.cut||w.u.dead||w.u.veil||w.gone)return;
    var q=sat(p.pulse);
    place(g,w.x*16+8-a.s*15,w.y*16+10,.18*a.s*q,1);g.scale(a.s,1);
    poly(g,ink,[-11,-5,3,-7,11,-4,9,5,-7,8,-12,5]);
    poly(g,blue,[-10,-4,3,-6,9,-4,7,4,-7,6,-11,4]);
    poly(g,sky,[-9,-3,4,-5,8,-4,-5,0]);
    poly(g,navy,[-8,-1,-2,1,8,-3,7,4,-6,6]);
    for(var i=0;i<3;i++){
      place(g,-5+4*i,-3-q*(4+i),0,.47);core(g,a.big);g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.shutter;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var q=ramp(t),k=sin(pi*t);
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a||!visible(v,h.id))continue;
      var s=w.u.face<0?-1:1,d=h.j-1.5,x=w.x*16+8-5*s+d*13*(1-q),y=w.y*16+6-37*(1-q)-9*k;
      stroke(g,x+d*5*k,y-20*k,x,y,0,4*k,iris,ice);
      place(g,x,y,pi*(1-q),.72+.39*k);core(g,true);g.restore();
    }
  }
};
})(DS);
