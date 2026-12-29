// 첫 발로 분홍 불씨를 띄우고 다음 발로 꽃받침을 걷어찬다. 밀려난 자리와 아군의 게이지는 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#240f2a',plum='#501745',wine='#9e154d',red='#e52259',rose='#ff458d',peach='#ff9aba',ice='#ffdeed',
    white='#fffef0',sun='#ff982b',gold='#ffdc4b',lemon='#fff7b8',pine='#125256',mint='#75ffd2';
function read(c,events,i){
  var v=c.V,a=c.roseheel,e=events[i],b=M.readVolley(c,events,i,a.big&&anklet,null,'magic');
  if(!b)return;
  // 기본의 여진은 떠난 자리에서 터진다. 각성은 매 타격 때의 위치가 중심이다.
  if(a.big){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.x=a.x;b.y=a.y;
  if(e.last){
    // 가득 차서 오르지 않은 사람에게는 불씨가 가지 않는다.
    while(++i<events.length){
      var h=events[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];
      if(h.t==='gauge'&&h.v>0&&h.by===a.id&&w&&w.u.side===c.u.side)
        a.gifts.push({id:h.id,n:h.v});
    }
    a.slow=Object.keys(a.tags);
    a.slow.forEach(function(id){var w=v.vu[id];w.snare.full=w.u.st.slow.t;});
    M.wearLinked(c,a.slow,'snare',ribbon);
  }
  if(!M.visibleCaster(v,a))return;
  if(b.main&&v.skLast[a.id]===c&&(a.big||a.x===e.from[0]*16+8&&a.y===e.from[1]*16+6))M.windup(c,'hop',e.last?.26:.23,e.last?6:4);
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){c.sfx(b.main?'kick':'fire');if(b.main)c.shake(.16);return;}
  c.boom('fireRoar').sfx('kick').shake(a.big?.38:.26).stop(a.big?.07:.05);
  if(v.calmN)return;
  c.light((a.x-8)/16,(a.y-6)/16,a.big?54:41,a.big?gold:rose,.79,.42);
  if(!M.compactCast(v))c.flash(a.big?lemon:ice,a.big?.087:.056);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nezuko',big),{guest:'nezuko',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'여섯 번 꽃불을 터뜨려 발목 감기':'분홍 불씨를 띄워 꽃으로 차 올리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.67).castPose(rose).sfx('fire');
      var a=M.bindVolley(c,'roseheel',big,read);
      a.s=c.u.face<0?-1:1;a.slow=[];a.gifts=[];a.mid=c.S.beats[0];a.span=c.S.beats[1];
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'sink',a.mid,4);
      if(!c.calm)c.fx('roseheel',{L:0,a:a,dur:a.span+1.07});
      c.fx('roseheel',{a:a,dur:a.span+1.04});
    }});
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,c){
  place(g,x,y,0,r);poly(g,c,[-1,0,-.18,-.17,0,-1.3,.18,-.17,1,0,.18,.17,0,1.3,-.18,.17]);
  rect(g,white,-.15,-.15,.3,.3);g.restore();
}
// 꽃잎 끝이 갈라지고 안에 불길이 한 겹 더 보인다. 작은 장식에서도 분홍 가장자리가 남게 한다.
function petal(g,x,y,q,z,hot,tiny){
  place(g,x,y,q,z);
  poly(g,ink,[0,2,-6,-4,-10,-15,-8,-23,-5,-20,-4,-30,4,-39,3,-28,8,-32,11,-19,8,-8]);
  poly(g,wine,[0,1,-5,-5,-9,-15,-8,-21,-4,-16,-3,-29,3,-36,2,-25,7,-29,10,-19,7,-9]);
  poly(g,rose,[0,0,-6,-9,-8,-18,-4,-14,-2,-28,2,-34,1,-21,7,-26,8,-17,6,-9]);
  poly(g,hot?sun:peach,[0,0,-4,-7,-3,-16,-1,-14,3,-25,2,-14,7,-20,4,-7]);
  if(!tiny){
    poly(g,hot?gold:ice,[-1,-1,-3,-8,0,-11,3,-20,2,-9,5,-13,2,-4]);
    poly(g,white,[0,1,-1,-7,2,-13,1,-6,3,-9]);
    poly(g,peach,[-7,-11,-8,-18,-5,-14,-4,-6]);
  }
  g.restore();
}
// 금실로 동여맨 정강이와 나막신. 발 앞쪽이 들리면서 뒤꿈치의 꽃잎이 따로 벌어진다.
function heel(g,hot,k,tiny){
  if(!tiny){
    poly(g,ink,[-14,1,-16,-26,-21,-34,4,-37,2,-24,6,-6]);
    poly(g,plum,[-12,0,-14,-26,-18,-33,2,-35,0,-23,4,-5]);
    for(var i=0;i<3;i++){
      place(g,-6,-26+i*7,i===1?-.21:.23,1);
      rect(g,ink,-10,-3,21,7);rect(g,i===1?red:rose,-9,-2,19,5);rect(g,ice,-8,-2,16,1);g.restore();
    }
    poly(g,gold,[-18,-33,3,-36,2,-32,-17,-29]);
    petal(g,-12,-3,-.48-.67*k,.59,hot,false);
    petal(g,-12,0,-1.04-.7*k,.53,hot,false);
  }
  poly(g,ink,[-15,-8,1,-11,9,-5,20,-6,24,-1,21,6,5,9,-15,9]);
  poly(g,peach,[-13,-7,0,-9,9,-3,19,-5,22,-1,20,3,4,6,-13,6]);
  poly(g,white,[-13,-7,-1,-9,10,-2,19,-5,22,-1,11,1,0,-4,-10,2]);
  poly(g,red,[-10,5,-4,-9,0,-9,11,3,6,4,-2,-4,-5,6]);
  poly(g,ink,[-17,4,8,3,23,-1,23,6,15,8,15,12,9,13,8,9,-5,10,-5,13,-13,13,-13,10,-17,10]);
  poly(g,hot?sun:wine,[-15,6,7,5,21,1,21,4,6,8,-15,8]);
  poly(g,gold,[-15,6,7,5,21,1,20,3,6,6,-15,7]);
  oval(g,-11,-5,5,5,ink);oval(g,-11,-5,4,4,hot?gold:rose);glint(g,-11,-5,3,white);
}
function step(w,v,s){
  return {foot:v.calmN?0:s===1?1:s===2?-1:0,k:!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,
    h:!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0};
}
// 실제로 둔화한 적의 발목에만 꽃매듭을 맨다. 마지막 매듭이 풀릴 때 함께 거둔다.
function anklet(g,a,w,v,front,name,pose,s){
  var b=step(w,v,s),d=b.foot;
  g.globalAlpha*=ramp(5*w.u.st.slow.t/w.snare.full);
  place(g,-1+.6*d-1.3*b.k,1-.5*d-b.h,.13*d+.4*b.k-.53*b.h,1);
  rect(g,ink,-5,-2,10,4);rect(g,red,-4,-1,8,2);
  petal(g,-4,0,-1.25-.36*b.k,.2,true,true);
  petal(g,-4,0,-.5+.25*d,.17,true,true);
  glint(g,-4,0,2.2,gold);g.restore();
}
function ribbon(g,a,w,v,front,name,pose,s){
  var b=step(w,v,s),d=b.foot,k=b.k,h=b.h;
  if(!front){
    petal(g,-3,-1,-1.1+d*.22+k*.44,.28+.08*k,false,true);return;
  }
  place(g,1+1.5*d+5*k-h,-.5-.71*d-3*k-h,.19*d-1.08*k+.5*h,.26);
  if(k&&!M.compact(v))stroke(g,-28,-6,23,0,28,18*k,red,gold);
  heel(g,true,k,true);g.restore();
}
// 꽃봉오리 속에서 솟아나 양쪽으로 차는 발. 타격 사이에만 준비 동작을 앞당긴다.
function sweep(g,a,x,y,t,small){
  var second=a.taps.some(function(h){return h.main;}),b=a.end;
  var u=second?sat((t-a.mid)/(a.span-a.mid)):sat(t/a.mid),s=second?a.s:-a.s;
  var load=ramp(u/.51),k=b?1:ramp((u-.45)/.55),age=b?t+a.at-b.at:0;
  var z=1-ramp(age/.23);
  if(!z)return;
  place(g,x,y,0,1);g.scale(s,1);g.globalAlpha*=z;
  var lift=sin(pi*k),px=-7-12*load+40*k,py=-9-4*load-15*lift-10*k;
  if(k>.04){
    stroke(g,-35,-16,px+18,py-4,37*k,24,red,rose);
    stroke(g,-32,-15,px+18,py-6,29*k,11,a.big?gold:peach,white);
    if(!small)stroke(g,-33,-14,px,py-7,47*k,4,rose,ice);
  }
  place(g,px,py,.24+.66*load-k*1.72,(second?1:.82)*(.71+.29*load));
  heel(g,a.big,k,false);g.restore();g.restore();
}
function seed(g,x,y,z,q,c){
  place(g,x,y,q,z);
  poly(g,ink,[-4,0,0,-10,4,0,3,4,0,5,-3,4]);
  poly(g,c,[-3,0,0,-8,3,0,2,3,-2,3]);rect(g,white,-2,0,2,2);g.restore();
}
// 다섯 방울이 바닥에 닿는 순서대로 꽃받침이 벌어진다. 각성의 여섯 불길은 매 타격에 하나씩 채운다.
function garden(g,a,x,y,t,age,small){
  var b=a.end,n=a.big?6:5,o=out(t/.44),rise=b?out(age/.21):0,k=b?1-ramp((age-.36)/.6):1;
  if(!k)return;
  place(g,x,y+7,0,1);
  g.globalAlpha*=k;
  oval(g,0,0,17+19*o,6+11*o,'#36102c9e');
  for(var i=0;i<n;i++){
    var f=sat((t-.039*i)/.31),q=i*2*pi/n+t*.88*a.s,r=14+19*out(f)+rise*9;
    var px=r*cos(q),py=r*.55*sin(q),hot=a.big&&i<a.taps.length;
    stroke(g,0,0,px,py,7,6,wine,hot?gold:rose);
    if(f<1)seed(g,px,py-3-23*(1-f)-11*sin(pi*f),.79+.18*f,sin(t*9+i)*.4,rose);
    else{
      petal(g,px,py,sin(q+t*5)*.49,.46+.17*sin(t*7+i)+.26*rise,hot,small);
      if(!small)oval(g,px,py,2,1.3,hot?gold:white);
    }
  }
  g.restore();
}
function flower(g,a,x,y,t,small,still){
  var f=still?1:out(t/.26),z=still?1:1-ramp((t-.22)/.47);
  if(!z)return;
  var r=still?.51:(a.big?1.31:1.07)*(.32+.68*f);
  place(g,x,y-9,still?0:a.s*(.86*f+t*.72),r);
  g.globalAlpha*=z;
  var n=a.big?9:7;
  for(var i=0;i<n;i++){
    var q=i*pi*2/n;
    petal(g,0,0,q,1-.16*(i%2),a.big,small);
  }
  if(!small)for(i=0;i<5;i++)petal(g,0,0,i*2*pi/5-t*4,.55,!a.big,true);
  oval(g,0,0,9,9,wine);oval(g,0,0,7,7,a.big?gold:rose);
  glint(g,0,0,13,white);g.restore();
}
function seen(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil?w:null;}
// 타격에 닿은 자리와 방패에 막힌 자리를 다르게 그린다. 겹친 박자에서는 가장 최근 두 번만 그린다.
function impacts(g,a,v,small){
  for(var i=a.taps.length-1;i>=Math.max(0,a.taps.length-(small?1:2));i--){
    var b=a.taps[i],last=b===a.end,t=(v.gclk-b.at)/(last?.49:.22),k=1-ramp(t);
    if(!k)continue;
    var j,h;
    for(j=0;j<b.hits.length;j++){
      h=b.hits[j];if(!seen(v,h.id))continue;
      var q=Math.atan2(h.y-b.y,h.x-b.x);
      place(g,h.x,h.y,q+(i%2?-.43:.43),k);
      poly(g,ink,[-14,1,-4,-3,-2,-9,3,-3,18,0,5,3,0,9,-4,2]);
      poly(g,a.big?gold:rose,[-12,0,-3,-2,-2,-7,2,-2,15,0,4,2,0,7,-3,1]);
      poly(g,white,[-12,0,-2,-1,12,0,1,1]);g.restore();
    }
    for(j=0;j<b.blocks.length;j++){
      h=b.blocks[j];if(seen(v,h.id))glint(g,h.x,h.y-4,k*5,mint);
    }
  }
}
function skid(g,a,v,t){
  var k=out(t/.25),z=1-ramp((t-.35)/.6);
  if(!z)return;
  for(var i=0;i<a.end.push.length;i++){
    var h=a.end.push[i];if(!seen(v,h.id))continue;
    var x=h.x+h.dx*k,y=h.y+h.dy*k;
    stroke(g,h.x,h.y,x,y,0,z*8,wine,rose);stroke(g,h.x,h.y,x,y,0,z*4,sun,white);
    seed(g,x,y,z*.59,t*6,rose);
  }
}
// 게이지가 차오른 동료에게만 초록 불씨 한 방울이 날아간다.
function aid(g,a,v,t){
  var k=out(t/.54),z=1-ramp((t-.44)/.37);if(!z)return;
  for(var i=0;i<a.gifts.length;i++){
    var h=a.gifts[i],w=seen(v,h.id);if(!w||w.u.dead)continue;
    var x=a.x+(w.x*16+8-a.x)*k,y=a.y+(w.y*16-1-a.y)*k-22*sin(k*pi);
    stroke(g,a.x,a.y,x,y,-12,5*z,pine,mint);
    seed(g,x,y,z*(.56+h.n*.013),0,mint);
  }
}
X.kind('roseheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);
  if(!w||p.t>=p.dur)return;
  var t=v.gclk-a.at,b=a.end,age=b?v.gclk-b.at:0,small=M.compactCast(v);
  var x=a.x,y=a.y;
  if(v.calmN){
    if(p.L&&age<.32)flower(g,a,x,y,0,true,true);
    return;
  }
  if(!p.L){
    garden(g,a,x,y,t,age,small);
    if(b)skid(g,a,v,age);
    return;
  }
  sweep(g,a,x,y,t,small);
  if(b){flower(g,a,x,y,age,small,false);aid(g,a,v,age);}
  impacts(g,a,v,small);
}});
// 마지막 꽃에서 떨어진 꽃잎이 둔화가 남은 적의 발목으로 감겨 들어간다.
M.solo.nezuko={floor:0,delay:.26,span:.82,
  scene:function(g,p){
    var a=p.roseheel,w=a&&a.source;
    if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var r=14+18*p.h,n=a.big?6:5;
    for(var j=0;j<n;j++){
      var q=j*pi*2/n+a.s*p.h*3;
      glint(g,a.x+r*cos(q),a.y-3+r*.62*sin(q),2.5+j%2,a.big?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    var a=p.roseheel;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var j=0;j<a.slow.length;j++){
      var w=seen(v,a.slow[j]),r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var f=sat((t-j*.024)/.76);if(!f||f===1)continue;
      var u=sin(f*pi),q=Math.atan2(w.y*16+14-a.y,w.x*16+8-a.x),d=(j%2?-1:1)*u*14;
      var x=a.x+(w.x*16+8-a.x)*f-d*sin(q),y=a.y+(w.y*16+14-a.y)*f+d*cos(q)-14*u;
      petal(g,x,y,q+pi*.5+f*3,.21+.34*u,true,true);
    }
  }
};
})(DS);
