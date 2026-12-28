// 접힌 풀무를 눌러 꽃가루를 쏜다. 힘을 잃은 손목과 실제로 옮겨 간 자리를 따로 잇는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#200e32',wine='#600f58',red='#db2555',coral='#ff6949',pink='#ff9fb0',violet='#9439d3',
    lilac='#e299ff',copper='#a84a35',gold='#ffc246',cream='#fff5af',white='#ffffe5',
    pine='#11312c',leaf='#138574',lime='#a9ed36',mint='#eaff83';
// 마지막 일격으로 쓰러지는 중이라도 명중한 꽃잎은 보인다. 살아 있는 손목에만 줄기를 건다.
function visible(w,a){return w&&!w.gone&&!w.u.veil&&(!w.u.dead||a.end&&a.end.hit===w.u.id);}
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.bellows,b={at:v.gclk,last:e.last},ids=e.ids||[];
  a.taps.push(b);if(ids.length)a.target=ids[0];
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id){
      var from=v.vu[a.id];
      if(from)a.jump={x:from.x*16+8,y:from.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
    }
    if(h.id!==a.target||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0)b.hit=h.id;
    if(!e.last||w.u.dead)continue;
    if(h.t==='gauge'&&h.v<0&&(h.by===a.id||!c.ally&&h.by==null))a.drain=-h.v;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&M.lastBuff(ev,i)){
      var buff=w.u.buffs.atk;
      if(buff&&buff.t>0&&buff.p===h.p){
        M.clasp(c,w,'buffs','atk',cuff);a.weak=h.id;
      }
    }
  }
  if(!b.hit)return;
  if(!b.last)c.sfx('hf_pop').shake(.1);
  else c.boom('poison').shake(a.big?.33:.2).stop(a.big?.066:.04);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('joker',big),{guest:'joker',tier:big?5:4,own:1,
    motion:big?'두 번 쏘고 겹꽃을 터뜨려 손목 감기':'꽃가루를 쏘고 꽃잎 사이로 자리 옮기기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.26).castPose(big?lilac:coral).sfx('magic');
      var a=M.bindCast(c,'bellows',read,{big:big,times:M.beatTimes(c.S),target:M.castTarget(c),
        taps:[],owner:c.u,drain:0,side:c.u.face<0?-1:1});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('bellowSeed',{a:a,dur:c.e.dur+1.13});
      c.fx('bellowBloom',{a:a,dur:c.e.dur+1.04});
    },cancel:M.cancelCast
  });
});
// 꽃잎마다 끝이 갈라져 있다. 중심의 금속 고리와 바깥의 말린 끝을 겹쳐 놓는다.
function petal(g,big,fine){
  poly(g,ink,[0,2,-5,-3,-7,-10,-5,-16,-1,-18,1,-15,4,-17,7,-14,6,-7,3,-2]);
  poly(g,wine,[0,0,-4,-4,-6,-10,-4,-15,-1,-16,1,-13,4,-15,6,-13,5,-8,2,-3]);
  poly(g,big?violet:red,[-1,-2,-5,-9,-4,-14,-1,-16,1,-12,4,-14,5,-12,3,-7]);
  poly(g,big?lilac:coral,[-1,-3,-4,-9,-4,-14,-1,-16,1,-12,4,-14,3,-11,-1,-8]);
  if(fine){
    poly(g,big?white:pink,[-4,-11,-4,-14,-1,-16,1,-12,-2,-13]);
    poly(g,gold,[-1,-4,-3,-8,0,-6,3,-9,1,-4]);
  }
}
function bud(g,turn,k,big,small){
  var n=small?5:7;
  for(var i=0;i<n;i++){
    place(g,0,0,turn+i*2*pi/n,1);
    g.scale(.6+.38*k,.5+.57*k);petal(g,big,!small);g.restore();
  }
  if(big&&!small){
    for(i=0;i<7;i++){
      place(g,0,0,.37-turn+i*2*pi/7,.44+.26*k);petal(g,false,false);g.restore();
    }
  }
  oval(g,0,0,6,6.5,ink);oval(g,0,0,5,5,gold);
  oval(g,1,0,3.8,4,ink);oval(g,2,-.3,2.4,2.8,k>.5?mint:leaf);
  g.fillStyle=white;g.fillRect(-4,-3,2,2);
}
// 세 겹 가죽풀무가 움츠러드는 만큼 공기가 꽃술로 밀려간다.
function pump(g,q,big,small){
  g.save();g.translate(-3,0);g.scale(1-.53*q,1+.23*q);
  poly(g,ink,[-28,-5,-23,-8,-17,-6,-13,-9,-8,-6,-3,-8,3,-4,3,4,-3,8,-8,6,-13,9,-17,6,-23,8,-28,5]);
  for(var i=0;i<3;i++){
    var x=-23+7*i;
    poly(g,wine,[x-3,-5,x,-7,x+4,-4,x+4,4,x,7,x-3,5]);
    poly(g,big?violet:red,[x-3,-5,x,-7,x+1,6,x-2,5]);
    if(!small)poly(g,big?lilac:coral,[x-3,-5,x,-7,x,-3,x-2,2]);
  }
  g.fillStyle=ink;g.fillRect(-31,-7,5,14);
  g.fillStyle=gold;g.fillRect(-30,-6,3,12);
  g.fillStyle=cream;g.fillRect(-30,-6,3,4);g.restore();
  poly(g,ink,[-12,-9,-8,-12,-3,-8,-3,8,-8,12,-12,9]);
  poly(g,copper,[-11,-8,-8,-10,-6,-8,-6,8,-8,10,-11,8]);
  poly(g,gold,[-11,-8,-8,-10,-8,9,-11,8]);g.fillStyle=cream;g.fillRect(-11,-7,4,5);
}
// 가스는 부챗살 끝에서 말린다. 적이 움직여도 그 순간의 꽃술과 맞은 자리를 다시 잰다.
function puff(g,len,q,s,large,small){
  var d=len*q,k=large?1.4:1;
  if(d<=1)return;
  var bend=s*Math.min(13,len*.27);
  stroke(g,0,0,d,0,bend,12*k,pine,leaf);
  stroke(g,0,0,d,0,bend,8*k,lime,white);
  if(!small){
    stroke(g,0,0,d,0,-bend,4*k,leaf,mint);
    for(var i=0;i<4;i++){
      var t=(i+.45)/4,x=t*d,y=2*t*(1-t)*bend,r=(i%2?3:1.7)*k;
      oval(g,x,y,r,r,leaf);oval(g,x,y-.5,r*.77,r*.71,mint);
    }
  }
}
function burst(g,x,y,d,big,small){
  var n=small?3:big?7:5;
  var t=sat(d/(big?.78:.53)),u=out(t),r=(big?30:22)*u;
  if(t>=1)return;
  place(g,x,y,0,1);g.globalAlpha*=1-ramp((t-.56)/.44);
  for(var i=0;i<n;i++){
    var a=i*2*pi/n+.21,dx=r*cos(a),dy=r*.66*sin(a)-15*sin(pi*t)+t*12;
    if(!small&&t<.54)stroke(g,0,0,dx,dy,i%2?-8:8,7*(1-t),leaf,mint);
    place(g,dx,dy,a+4*t,(.51+.05*(i%3))*(1-.36*t));
    petal(g,big&&i%2===0,false);g.restore();
  }
  g.restore();
}
// 순간 이동 직전의 사출구는 그 자리에 남겨 둔다. 꽃이 새 자리까지 줄을 끌고 가지 않는다.
X.kind('bellowBloom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];if(!w||!visible(z,a))return;
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(d>=.9||still&&a.end)return;
  var i=a.taps.length,b=a.taps[i-1],age=b?v.gclk-b.at:0;
  var prev=i?a.times[i-1]:0,beat=a.end?1:sat((t-prev)/(a.times[i]-prev));
  var last=i>=a.times.length-1,press=still?.4:Math.max(b?1-ramp(age/(b.last?.27:.13)):0,ramp((beat-.55)/.45)*(a.end?0:1));
  var x=a.jump?a.jump.x:w.x*16+8,y=a.jump?a.jump.y:w.y*16+8;
  var tx=z.x*16+8,ty=z.y*16+7,side=tx===x?a.side:tx<x?-1:1;
  var u=x+side*(8+8*press),h=y-20-(still?0:a.big&&last?11*sin(pi*beat):0);
  var len=Math.hypot(tx-u,ty-h),angle=Math.atan2(ty-h,tx-u);
  var fade=ramp((d-.13)/.36),size=(small?.65:a.big&&last?1:.8);
  if(fade<1){
    place(g,u,h,angle,1);g.globalAlpha*=1-fade;
    if(!still){
      var jet=b&&age<(b.last?.31:.12)?1:ramp((beat-.5)/.5);
      puff(g,len,jet*(1-ramp((d-.12)/.19)),i%2?1:-1,a.big&&last,small);
    }
    g.scale(size*(1-.44*fade),size*(1-.44*fade));
    pump(g,press,a.big,small);bud(g,still?0:t*1.8+press*.42,press,a.big,small);g.restore();
  }
  if(still||!b||!b.hit)return;
  if(b.last)burst(g,tx,ty,d,a.big,small);
  var k=1-ramp(age/(b.last?.23:.13));
  if(k<=0)return;
  place(g,tx,ty,angle+(i%2?.61:-.61),k*(b.last?1:.62));
  poly(g,pine,[-11,-12,0,-6,6,-18,7,-5,17,-7,11,0,17,7,6,4,6,13,-1,5,-11,9,-5,0]);
  poly(g,lime,[-6,-8,1,-4,5,-13,6,-3,14,-6,9,0,13,5,3,2,5,10,0,3,-7,6,-3,0]);
  poly(g,white,[-4,-4,2,-2,4,-8,4,-1,11,-4,5,1,7,4,1,1,-5,4,-1,0]);
  g.restore();
}});
// 꽃잎이 남는 곳은 옮겨 간 두 칸뿐이다. 게이지를 실제로 잃은 만큼만 푸른 조각이 튄다.
X.kind('bellowSeed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];if(!w||!visible(z,a)||v.calmN)return;
  var b=a.taps[a.taps.length-1];if(!b)return;
  var d=v.gclk-b.at,small=M.compact(v),x=z.x*16+8,y=z.y*16+13;
  if(d>=1.05)return;
  if(a.jump&&d<.68){
    var j=a.jump,q=out(d/.47),k=1-ramp((d-.26)/.42);
    for(var s=-1;s<=1;s+=2){
      var xx=j.x+(j.tx-j.x)*q,yy=j.y+(j.ty-j.y)*q+6;
      if(!small)stroke(g,j.x,j.y+6,xx,yy,s*11,k*3.2,wine,lilac);
      place(g,xx+6*s,yy,s*q*3,k*.65);petal(g,a.big,false);g.restore();
    }
  }
  if(b.hit){
    place(g,x,y,0,1);g.globalAlpha*=1-ramp(d/(b.last?1.05:.22));g.scale(1,.58);
    var n=small?4:a.big&&b.last?10:6;
    var r=(b.last?(a.big?24:18):14)*out((d+.04)/.22);
    for(var i=0;i<n;i++){
      place(g,0,0,i*2*pi/n+.24+d,1);
      g.scale(r/21,r/14);
      poly(g,pine,[-1,0,-6,-8,-3,-15,1,-18,5,-8]);
      poly(g,leaf,[0,0,-4,-8,1,-16,3,-8]);
      if(!small)poly(g,mint,[-1,-3,-2,-8,1,-15,0,-8]);
      g.restore();
    }
    g.restore();
  }
  if(a.drain&&d<.63){
    q=d/.63;
    for(i=0;i<Math.min(4,Math.ceil(a.drain/10));i++){
      var dx=(i%2?1:-1)*(i<2?35:24)*q;
      place(g,x+dx,y-4*q*(1-q)*(i<2?21:35),q*(i%2?4:-4),1-q*q);
      poly(g,ink,[-4,-6,4,-5,4,4,-3,6]);
      poly(g,'#48e1ed',[-3,-5,3,-4,3,3,-2,5]);g.fillStyle=white;g.fillRect(-2,-4,3,2);
      g.restore();
    }
  }
}});
// 걸음을 따라 줄기가 휘고 꽃봉오리가 흔들린다. 약해진 적이 내지르면 손목을 타고 감긴다.
function cuff(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,sw=l?sin(pi*sat(l.t)):0;
  var angle=h.angle+.39*walk-.69*hit;
  if(sw){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=sw*Math.atan2(sin(turn),cos(turn));
  }
  place(g,h.x,h.y,angle,h.z);
  var x=4.5+sw*5,y=-1.7+walk*1.8-hit*2;
  stroke(g,-5,1,x,y,6,5,pine,lime);
  stroke(g,-5,-1,x,y,-4-7*sw,4,leaf,mint);
  if(sw&&!M.compact(v))stroke(g,-2,0,x+6,-4,-8*sw,4*sw,ink,lilac);
  place(g,x,y,-.5+.72*walk+sw,.38+.13*sw);
  bud(g,0,.39+.61*sw,a.big,true);g.restore();g.restore();
}
M.solo.joker={floor:0,delay:.18,span:.68,
  scene:function(g,p){
    var a=p.bellows;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-9*s,p.y+5,p.x+9*s,p.y+5,-7*s,6,leaf,mint);
  },
  draw:function(g,p,t,v){
    var a=p.bellows,z=a&&v.vu[a.weak],r=z&&M.worn(v,z,'smudge');
    if(!r||r.a!==a||v.calmN||!M.visibleCaster(v,a))return;
    var q=ramp(t),x=z.x*16+8,y=z.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var u=x+s*31*(1-q),h=y+8-26*sin(pi*q);
      stroke(g,x,y+3,u,h,-s*24,7*sin(pi*q),pine,lime);
      place(g,u,h,s*(2*q-1),.71-.38*q);petal(g,true,!M.compact(v));g.restore();
    }
  }
};
})(DS);
