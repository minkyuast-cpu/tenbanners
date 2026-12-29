// 마디를 포개 넣은 쇠봉. 첫 찌르기 뒤에는 걸쇠를 한 칸씩 넘겨 짧게 당겼다 다시 뻗는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,round=Math.round,sat=D.stellar.brush.sat;
var ink='#171528',slate='#43405a',steel='#98a3c0',ice='#d1ebfe',white='#fffce3',
    wine='#7f1235',red='#ef2c32',coral='#ff9260',rust='#ad4b20',gold='#ffb51c',sun='#fff768',
    forest='#004641',mint='#06d499',lemon='#c0ff79';
function bar(g,c,x,y,w,h){
  g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h));
}
function aim(a,e){
  var t=e.tiles&&e.tiles[e.tiles.length-1],o=e.from||a.origin;if(!t)return;
  var x=t[0]-o[0],y=t[1]-o[1];
  a.x=o[0]*16+8;a.y=o[1]*16+6;
  a.angle=Math.atan2(y,x);a.len=16*Math.hypot(x,y);
}
function read(c,ev,i){
  var a=c.rod,e=ev[i],v=c.V;
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid)return;
  aim(a,e);
  var b={at:v.gclk,hits:[],guard:[]};
  a.taps.push(b);if(e.last)a.end=b;
  // 피해가 없더라도 방어 약화는 따로 걸릴 수 있다. 게이지도 실제로 채운 만큼만 보낸다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.v>0&&h.by===a.id&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    if(h.t==='shd'&&h.v>0)b.guard.push(h.id);
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0&&a.loose.indexOf(h.id)<0){
      a.loose.push(h.id);M.claspLoss(c,w,ev,i,strap);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    if(a.gifts.length)c.sfx('charge');
    if(!b.hits.length){if(b.guard.length)c.sfx('guard');return;}
    c.boom('pike_thrust');
    if(v.calmN)return;
    c.shake(a.big?.41:.32).stop(a.big?.075:.052).light(c.cx,c.cy,41,sun,.66,.32);
    if(!M.compactCast(v))c.flash(white,.063).streak(a.big?10:6,a.angle,gold,.28,.22);
  }else if(b.hits.length&&(!a.sound||v.gclk-a.sound>.118)){
    a.sound=v.gclk;c.sfx('swoosh');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('robin',big),{guest:'robin',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'톱니를 돌려 찌르기':'쇠봉으로 고리 풀기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(sun).sfx('whirl');
      var a=M.bindCast(c,'rod',read,{big:big,source:c.v,origin:c.e.from||[c.ux,c.uy],
        taps:[],gifts:[],loose:[],plan:M.beatTimes(c.S)});
      aim(a,c.e);
      if(!a.len||!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('ratchetRod',{a:a,dur:c.e.dur+.87});
    }
  });
});
// 걸쇠가 빠져 끈 하나에 매달린 팔 보호대. 휘두르면 펴지고 얻어맞으면 뚜껑이 들린다.
function strap(g,a,w,v,front,name,pose,step){
  var still=v.calmN,r=w.splinter,h=M.wrist(r,name,still?'':pose);
  var push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var walk=!still&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var fall=still?0:1-out((v.gclk-a.end.at)/.35);
  place(g,h.x+.6+2*push+walk*.8,h.y+.7-hit,h.angle+.17+.38*walk-.58*push,.83*h.z);
  bar(g,ink,-5,-2,10,5);bar(g,wine,-4,-1,8,3);bar(g,red,-4,-1,8,1);
  bar(g,gold,-4,-1,2,3);
  place(g,2,0,.14+.65*push+.27*walk-.34*hit,1);
  bar(g,ink,-1,0,2,6);bar(g,rust,0,0,1,5);bar(g,ink,-2,3,4,4);bar(g,gold,-1,4,2,2);
  g.restore();
  place(g,-4,-1,-.28-.72*hit-.55*fall,1);
  poly(g,ink,[-1,-3,6,-3,9,-1,8,2,2,1,-1,2]);
  poly(g,steel,[0,-2,6,-2,8,-1,7,1,2,0,0,1]);
  bar(g,a.big?sun:ice,0,-2,6,1.7);bar(g,ink,4,-1,1,2);g.restore();
  if(push&&!M.compact(v))stroke(g,2,1,11*push+3,4,4,3,red,sun);
  g.restore();
}
// 다섯 마디가 안쪽부터 포개진다. 돌아가는 톱니는 누른 동안에만 봉 끝으로 힘을 보낸다.
function shaft(g,len,n,load,big,small){
  var span=(len-7)/5,base=big?forest:wine,body=big?mint:red,shine=big?lemon:coral;
  for(var i=0;i<5;i++){
    var x=7+span*i,w=i<2?4:3;
    bar(g,ink,x,-w,span+2,w*2);
    bar(g,i%2?base:slate,x,-w+1,span+2,2*w-2);
    bar(g,i%2?body:steel,x,-w+1,span+2,2);
    if(!small)bar(g,i%2?shine:ice,x,-w+1,span+1,1);
    if(i&&span>=5){
      bar(g,ink,x-2,-w-1,5,2*w+2);bar(g,rust,x-1,-w,3,2*w);
      bar(g,gold,x-1,-w,3,w+1);bar(g,white,x-1,-w,3,1);
      if((i+n)%4===0)bar(g,sun,x,-w-1,1,2*w+2);
    }
  }
  place(g,len,0,0,big?1.13:1);
  poly(g,ink,[-8,-5,-1,-5,3,-3,3,3,-1,5,-8,5]);
  bar(g,base,-7,-4,6,8);bar(g,body,-7,-3,7,5);bar(g,shine,-7,-3,7,1);
  bar(g,gold,-3,-4,2,8);bar(g,load>.65?white:steel,0,-3,2,6);
  g.restore();
}
function ratchet(g,angle,big,small){
  place(g,8,0,angle,big?1.16:.88);
  for(var i=0;i<(small?4:8);i++){
    g.rotate(small?pi/2:pi/4);
    bar(g,ink,-2,-9,5,6);bar(g,gold,-1,-8,3,4);bar(g,sun,-1,-8,3,1);
  }
  bar(g,ink,-5,-5,11,11);bar(g,big?forest:wine,-4,-4,9,9);bar(g,big?mint:red,-4,-4,8,5);
  bar(g,ink,-3,-2,7,5);bar(g,steel,-2,-1,5,3);bar(g,white,-2,-1,5,1);g.restore();
}
// 각성 때 위아래에 붙은 쇠깃이 엇갈려 벌어졌다가 끝의 망치에 포개진다.
function fins(g,len,turn,q,small){
  for(var s=-1;s<=1;s+=2){
    var lift=q*(.55+.45*s*sin(turn)),d=6+lift*7;
    g.save();g.scale(1,s);
    if(!small)stroke(g,4,2,len,4,d*1.8,3,forest,mint);
    place(g,len-3,3,-.05-.31*lift,Math.min(1,(len-4)/30));
    poly(g,ink,[1,-2,-6,6,-18,9,-32,5,-24,3,-30,1,-12,1,-7,-2]);
    poly(g,rust,[0,-1,-7,5,-18,8,-28,5,-20,3,-26,2,-12,2,-6,-1]);
    poly(g,gold,[0,-1,-7,5,-18,8,-28,5,-14,5,-6,-1]);
    poly(g,sun,[0,-1,-7,5,-18,8,-12,5,-6,-1]);
    poly(g,forest,[-7,1,-16,6,-25,5,-18,4,-25,2,-12,2]);g.restore();
    if(!small)stroke(g,11,4,len*.64,d,s*1.1,2,steel,white);
    g.restore();
  }
}
// 명중한 칸에서만 금속 가루가 튄다. 뒤에 움직이는 적을 따라가지 않는다.
function chips(g,a,b,v,age,small){
  var k=1-ramp(age/(a.end?.35:.09));
  if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var side=(a.taps.length+i)%2?1:-1,r=a.end?(a.big?23:17):a.big?12:10;
    place(g,h.x,h.y,a.angle+.18*side,1);
    var z=r*(1+.14*sin(5*i))*(1-.48*(1-k));
    for(var s=-1;s<=1;s+=2){
      if(!a.end&&s!==side)continue;
      g.save();g.scale(1,s);g.globalAlpha*=k;
      var len=s===side?z:z*.64,up=3+(1-k)*r*.57;
      g.translate(1,up);
      poly(g,red,[-6,0,0,len+3,2,0]);poly(g,sun,[-5,0,0,len+2,1,0]);
      poly(g,white,[-3,0,0,len-1,1,0]);
      if(!small)bar(g,sun,5,len*.8,2,3);
      g.restore();
    }
    if(a.end)stroke(g,-9,0,13,0,1,k*3,gold,white);
    g.restore();
  }
}
// 푼 고리를 아군에게 되돌려 보낸다. 가득 차기 직전의 작은 회복도 크기로 구별한다.
function pass(g,a,v,t,small){
  var q=ramp(t/.48),back=1-ramp((t-.5)/.27);if(!back)return;
  for(var i=0;i<a.gifts.length;i++){
    var b=a.gifts[i],w=v.vu[b.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var x=a.x+(w.x*16+8-a.x)*q,y=a.y+(w.y*16+1-a.y)*q;
    var s=w.y<a.origin[1]?-1:1;y+=s*10*sin(pi*q);
    if(!small&&q<1)stroke(g,a.x,a.y,x,y,s*6,5,mint,lemon);
    place(g,x,y,(1-q)*2*pi,(.54+b.n*.023)*back);
    bar(g,ink,-5,-4,10,8);bar(g,forest,-4,-3,8,6);bar(g,mint,-4,-3,8,2);
    poly(g,lemon,[-4,2,-1,-3,3,-3,0,0,3,0,-2,4,-1,1]);bar(g,white,-1,-2,3,1);g.restore();
  }
}
X.kind('ratchetRod',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compactCast(v);
  var age=v.gclk-(b?b.at:a.at),end=!!a.end;
  if(end&&age>(still?.18:.79))return;
  var phase=still?.35:sat(age/(end?.24:n?a.plan[n]-a.plan[n-1]:a.plan[0]));
  var go=still||b?1:ramp(phase),kick=b&&!still?1-ramp(phase):0,turn=still?0:(n+phase)*pi*.44;
  var ret=end&&!still?ramp((age-.18)/.4):0;
  var dist=Math.min(a.len,15+(a.len-15)*go);
  if(b&&!end&&!still)dist-=Math.min(dist*.2,13)*sin(pi*phase);
  if(ret<1){
    place(g,a.x,a.y,a.angle-(1-go)*1.18+ret*.73,1);
    g.globalAlpha*=1-ret;
    var len=14+(dist-14)*(1-ret);
    if(!small&&kick)for(var s=-1;s<=1;s+=2)
      stroke(g,4,s*4,len+6,s*3,s*(end?27:13),kick*(end?8:3),a.big?mint:red,a.big?white:sun);
    if(a.big)fins(g,len,turn,go*(1-ret),small);
    shaft(g,len,still?0:n,kick,a.big,small);
    bar(g,ink,-4+4*kick,-3,13,6);bar(g,red,-3+4*kick,-2,10,4);bar(g,coral,-3+4*kick,-2,10,1);
    bar(g,gold,-2+4*kick,-2,2,4);
    ratchet(g,turn,a.big,small);g.restore();
  }
  if(!still&&b)chips(g,a,b,v,age,small);
  if(!still&&end)pass(g,a,v,age,small);
}});
// 망치에서 빠진 쇠깃은 마지막 틈을 축으로 돌다가 둘로 떨어져 나온다.
M.solo.robin={floor:0,delay:.04,span:.81,
  scene:function(g,p){
    var a=p.rod,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)
      stroke(g,-13,s*3,a.len*(.3+.7*p.h),s*4,s*(12+p.pulse*9),3,a.big?forest:wine,a.big?lemon:gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rod;if(!a||!a.end||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var q=out(t*2.6),d=(s<0?27:20)*q;
      place(g,a.len-4-36*t,s*d+24*t*t,s*t*7,1-.6*t);
      g.scale(1,s);
      poly(g,ink,[3,0,-4,-5,-18,-5,-11,-1,-23,2,-9,6,-3,4]);
      poly(g,gold,[1,0,-5,-4,-14,-4,-8,0,-19,2,-9,5,-3,3]);
      poly(g,forest,[-2,0,-6,-3,-11,-3,-5,0,-15,2,-9,4]);
      bar(g,white,-4,-1,3,2);g.restore();
    }
    g.restore();
  }
};
})(DS);
