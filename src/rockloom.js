// 뿌리째 들린 흙덩이를 던진다. 각성에서는 층층이 어긋난 절벽이 마지막 한 박자에 맞물린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#19172b',deep='#302840',rock='#584053',clay='#976656',lit='#cd9567';
var fir='#134f47',moss='#66ba57',lime='#cafa74',jade='#09bc85',mint='#54ffc2',white='#e3ffe1';
// 네 사람의 공격을 낮추고 각성 때 아군을 치료하는 두 기술. 같은 박자에 치료와 피해가 함께 온다.
M.readFlock=function(c,ev,i,weak){
  var a=c.motionState,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],guards:[],ids:ids};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='heal'&&h.v>0&&!w.u.veil)a.heals.push(h.id);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,ev,i,weak);
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+7;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.guards.push({id:h.id,x:x,y:y});
  }
  return b;
};
function read(c,ev,i){
  var a=c.loom,v=c.V,e=ev[i],b=M.readFlock(c,ev,i,cuff);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){
    if(b.guards.length&&e.t==='beat')c.sfx('qi');
    return;
  }
  if(e.last){
    var p=b.hits[0];
    c.boom('quakeHit').shake(a.big?.45:.32).stop(a.big?.09:.07);
    if(!v.calmN)c.flash(white,a.big?.09:.06).light((p.x-8)/16,(p.y-7)/16,46,mint,.7,.4);
  }else if(e.t==='beat')c.sfx('qi').shake(.12);
}
M.bindFlock=function(c,key,big,listen,air){
  var a=M.bindCast(c,key,listen,{big:big,span:c.e.dur,source:c.v,ids:[],
    plan:M.beatTimes(c.S),beats:[],heals:[]});
  c.who(false,function(x,y,i,u){a.ids.push(u.id);},4);
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx(key+'Ground',{a:a,dur:a.span+.85});c.fx(air,{a:a,dur:a.span+.82});
  }
  return a;
};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tatsumaki',big),{guest:'tatsumaki',own:1,tier:big?5:4,
    motion:big?'땅을 켜켜이 들어 두 절벽 맞물리기':'돌을 뿌리째 뽑아 비틀어 던지기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.38).castPose(mint).sfx('quakeHit');
      M.bindFlock(c,'loom',big,read,'loomAir');
    },cancel:M.cancelCast
  });
});
// 손목을 잡아채는 두 조각. 공격 때는 아래쪽이 뒤늦게 따라오고, 맞으면 서로 부딪친다.
function cuff(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(w.smudge,name,calm?'':pose),l=!calm&&w.lunge;
  var thrust=l?sin(pi*sat(l.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var walk=calm?0:step===1?1:step===2?-1:0;
  place(g,h.x+1,h.y+.3*walk,h.angle+.21*walk-.55*thrust,h.z);
  var tail=3+2*thrust-.85*hit;
  stroke(g,1,-2,-tail,tail+1,3,2.4,fir,mint);
  if(thrust>.1)stroke(g,1,0,-4-10*thrust,5+thrust,-4,3*thrust,jade,white);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(tail-1),s*(1.6-.5*hit),s*.3,1);
    poly(g,ink,[-3,-1,-1,-3,2,-2,3,1,1,3,-2,2]);
    poly(g,rock,[-2,-1,0,-2,2,-1,1,2,-1,1]);
    poly(g,a.big?lime:mint,[-2,-1,0,-2,2,-1,0,0,-2,1]);g.restore();
  }
  g.restore();
}
function sod(g,x,y,r,z,small,k){
  place(g,x,y,r,z);
  if(k===1){
    poly(g,mint,[-14,-3,-10,-8,1,-7,5,-9,14,-6,11,1,1,8,-8,6,-10,1]);
    poly(g,ink,[-13,-3,-9,-7,1,-6,6,-8,13,-5,10,0,1,7,-7,5,-10,0]);
    poly(g,rock,[-11,-3,-7,-5,10,-5,9,0,0,5,-6,4]);
    poly(g,lit,[-10,-4,-4,-3,-1,3,-5,2,-7,-1]);
    poly(g,deep,[2,-4,10,-5,7,1,0,5,4,-1,-2,0]);
    poly(g,moss,[-13,-3,-9,-7,1,-6,6,-8,13,-5,5,-5,1,-3,-7,-4]);
    poly(g,lime,[-10,-6,-8,-10,-8,-8,-5,-12,-6,-6,1,-6,-6,-5]);
    g.restore();return;
  }
  if(k===2)g.scale(-.76,1.12);
  poly(g,mint,[-12,-5,-8,-10,4,-10,12,-6,10,4,2,14,-5,10,-11,2]);
  poly(g,ink,[-11,-5,-7,-9,4,-9,11,-5,9,4,2,12,-4,9,-10,2]);
  poly(g,clay,[-9,-5,8,-6,8,2,2,10,-3,7,-9,1]);
  poly(g,rock,[-3,7,-6,1,-1,-4,8,-6,7,3,2,10]);
  poly(g,deep,[3,0,8,-5,7,3,2,10,4,2,0,4]);
  poly(g,lit,[-9,-5,-3,-3,-7,1,-4,6,-9,1]);
  poly(g,fir,[-10,-6,-6,-9,4,-8,10,-5,6,-1,-2,-3,-4,-1]);
  poly(g,moss,[-10,-6,-6,-9,5,-8,9,-6,5,-4,-3,-5,-7,-4]);
  if(!small){
    poly(g,lime,[-10,-6,-6,-9,0,-9,-2,-8,5,-7,-5,-7]);
    if(k!==2)poly(g,mint,[-8,3,-2,1,0,-1,0,1,4,0,-2,3,-1,7,-3,3]);
    stroke(g,-5,8,-9,15,3,1.4,rock,lit);
    stroke(g,4,9,2,18,2,1.5,rock,lit);
  }
  g.restore();
}
// 양쪽 절벽의 단층은 마지막에만 맞물리도록 깊이가 한 단씩 다르다.
function shelf(g,x,y,r,z,s,k,small){
  place(g,x,y,r,z);g.scale(s*(1+(k===1?-.11:k===2?.16:0)),1);
  poly(g,ink,[0,0,5,-15,23,-19,39,-14,45,-5,41,9,22,16,8,13,6,9]);
  poly(g,rock,[2,0,6,-14,23,-17,38,-13,43,-4,39,8,23,14,9,12]);
  poly(g,deep,[13,9,26,0,23,-9,42,-6,39,8,23,14,9,12]);
  poly(g,clay,[2,0,6,-14,23,-17,18,-9,21,-7,8,9]);
  poly(g,lit,[2,0,6,-14,12,-15,7,-8,12,-7,4,2]);
  poly(g,jade,[0,1,5,-15,8,-15,3,0,7,8,11,14]);
  poly(g,mint,[0,0,4,-13,6,-14,2,0,6,7]);
  if(!small){
    poly(g,ink,[12,4,24,-5,22,-8,26,-6,34,-10,26,-3]);
    poly(g,clay,[24,5,33,-2,40,-4,36,0,32,0,28,5]);
    poly(g,mint,[6,7,15,1,13,4,24,-2,12,7,12,5]);
    poly(g,lit,[10,-10,23,-16,17,-11]);
  }
  if(k===1){
    poly(g,ink,[4,-6,17,-4,24,-4,29,-6,43,-4,24,-1,19,-3,9,-2]);
    poly(g,lit,[12,-3,19,-1,35,-3,24,1]);
    poly(g,rock,[15,11,19,4,28,5,39,0,31,10]);
    poly(g,deep,[13,9,25,7,29,4,32,9,42,2,39,10,18,16]);
  }
  if(k===2){
    poly(g,clay,[12,6,20,0,31,2,38,-5,36,1,23,6]);
    poly(g,ink,[6,8,26,6,34,2,33,9,20,14]);
    poly(g,rock,[10,11,27,8,32,5,42,3,40,9,28,13,20,14]);
  }
  if(!k){
    poly(g,fir,[4,-14,12,-21,24,-19,35,-20,41,-11,27,-12,15,-8,11,-12]);
    poly(g,moss,[4,-14,12,-21,24,-19,35,-20,40,-14,30,-16,15,-13,12,-15]);
    poly(g,lime,[4,-14,12,-21,24,-19,15,-18,18,-17,10,-17]);
  }
  g.restore();
}
M.flockCenter=function(a,v,b){
  var ids=b?b.ids:a.ids,n=0,x=0,y=0;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    x+=w.x*16+8;y+=w.y*16+7;n++;
  }
  if(n){a.x=x/n;a.y=y/n;}
  return n;
};
X.kind('loomGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1],still=v.calmN,small=M.compact(v);
  if(a.cut||v.sim.result||!a.end&&!M.visibleCaster(v,a))return;
  if((!a.end||a.x==null)&&!M.flockCenter(a,v,b))return;
  if(a.end&&!b.hits.length&&!b.guards.length)return;
  var t=still?a.span*.86:v.gclk-a.at,d=a.end?still?.14:v.gclk-b.at:0;
  var q=out(t/.18),x=a.x,y=a.y;
  g.save();g.globalAlpha*=1-ramp((d-.16)/.55);
  oval(g,x,y+8,14+29*q,4+6*q,'rgba(14,26,35,.59)');
  for(var s=-1;s<=1;s+=2){
    place(g,x,y+6,0,q);g.scale(s,1);
    poly(g,ink,[0,3,19,-6,26,-4,47,-11,29,-1,32,2,13,2,7,10]);
    poly(g,mint,[2,3,19,-4,25,-3,46,-11,25,0,20,-2]);g.restore();
    if(!a.big)continue;
    for(var k=2;k>=0;k--){
      var up=out((t-.89-.21*(2-k))/.49),drop=ramp((d-.08-.05*k)/.55);
      if(!up)continue;
      var crush=a.end?1:ramp((t-a.span+.29-.03*k)/(.29-.03*k));
      var gap=(44+4*k)*(1-crush)+53*out((d-.06)/.45);
      shelf(g,x+s*(gap+1+(s>0?k:2-k)*2.2),y+32-(86-k*29)*up+61*drop,
        s*((1-up)*.46-.12*(k-1)+drop*.86),up*(1-.5*drop),s,k,small);
    }
  }
  if(a.big&&a.end&&b.hits.length){
    var h=1-ramp((d-.07)/.42);
    stroke(g,x,y+29,x,y-86,-6,19*h,jade,white);
    stroke(g,x,y+29,x,y-93,2,7*h,mint,white);
  }
  g.restore();
}});
// 빈 칸에는 충격을 남기지 않는다. 돌은 처음엔 넓고 느리게, 끝으로 갈수록 짧고 빨리 감긴다.
function whirl(g,v,a,b,t,small){
  var ids=b?b.ids:a.ids,n=ids.length;
  if(!n)return;
  var up=out(t/.24),q=sat(t/a.span),phase=t*(a.big?3.7:5.7)+q*q*1.86;
  var count=small?4:a.big?7:6;
  for(var i=0;i<count;i++){
    var w=v.vu[ids[i%n]];
    if(!w||w.gone||w.u.veil)continue;
    var angle=phase+2*pi*i/count,depth=sin(angle);
    var go=a.big?ramp((q-.49-i*.038)/.22):ramp((q-.49-i*.043)/.29);
    if(go>=1)continue;
    var r=(a.big?62:48)*(.7+.3*up);
    var x=a.x+r*cos(angle),y=a.y+7-(24+8*(i%3))*up+depth*18;
    var dx=w.x*16+8-x,dy=w.y*16+6-y;
    x+=dx*go;y+=dy*go;
    if(!small)stroke(g,x-(go?dx*.45:-sin(angle)*22),y-(go?dy*.45:cos(angle)*14),x,y,5,4,jade,mint);
    sod(g,x,y,.29*cos(2*angle)+(i%2?1:-1)*go*1.73,
      (.39+up*.44+depth*.17)*(1-go*.76)*(small?.75:1),small,i%3);
  }
  for(i=0;i<n;i++){
    w=v.vu[ids[i]];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    x=w.x*16+8;y=w.y*16+6;
    var spin=phase*2.6+i*pi*.42,k=sin(spin)*8;
    for(var s=-1;s<=1;s+=2){
      stroke(g,x-s*k,y+8,x+s*k,y-4,s*15,2.8,s<0?jade:mint,white);
      if(!small)stroke(g,x+s*k,y-4,x-s*k,y-17,-s*15,2.1,mint,white);
    }
  }
}
function impacts(g,v,a,b,d,small){
  var t=v.calmN?.24:sat(d/(a.end?.61:.15)),q=out(t),i,w,x,y;
  if(t>=1)return;
  g.save();g.globalAlpha*=1-ramp((t-.27)/.73);
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    x=h.x;y=h.y;
    place(g,x,y,(a.beats.length+i)%2?.46:-.46,a.end?1.45-.43*q:.83-.23*q);
    poly(g,jade,[-14,1,-3,-2,-1,-13,2,-3,11,0,3,2,0,10,-2,3]);
    poly(g,white,[-11,1,-2,-1,-1,-9,1,-2,8,0,2,1,0,8,-1,2]);
    g.restore();
    if(a.end&&!small)for(var j=0;j<3;j++){
      var r=2*pi*j/3+i*1.47,dx=cos(r)*27*q,dy=sin(r)*19*q-17*q+28*t*t;
      stroke(g,x+dx*.55,y+dy*.48,x+dx,y+dy,2,3*(1-t),jade,mint);
      sod(g,x+dx,y+dy,r+t*4,(.48-.18*t),true);
    }
  }
  for(i=0;i<b.guards.length;i++){
    h=b.guards[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    stroke(g,h.x-9,h.y+4,h.x+5,h.y-7,-12,4,'#438dd5',white);
  }
  g.restore();
}
X.kind('loomAir',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1],small=M.compact(v);
  if(a.cut||v.sim.result)return;
  if(!a.end&&M.visibleCaster(v,a)&&M.flockCenter(a,v,b))whirl(g,v,a,b,v.calmN?a.span*.4:v.gclk-a.at,small);
  if(b)impacts(g,v,a,b,v.gclk-b.at,small);
  if(!a.end||!a.heals.length)return;
  var t=v.calmN?.45:sat((v.gclk-b.at)/.78),z=1-ramp((t-.54)/.45);
  for(var j=0;j<a.heals.length;j++){
    var w=v.vu[a.heals[j]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+18-out(t)*5,0,z);
    for(var s=-1;s<=1;s+=2){
      var h=5+11*ramp(t*2.5);
      stroke(g,0,0,12*s,-h,11*s,5,jade,lime);
      stroke(g,8*s,-5,2*s,-h+3,-6*s,3,moss,white);
    }
    g.restore();
  }
}});
// 시전자 발치의 작은 흙덩이와, 맞은 땅에 남은 층리가 같은 방향으로 뒤집힌다.
M.solo.tatsumaki={floor:1,delay:.07,span:.8,
  scene:function(g,p){
    var a=p.loom,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.end||a.cut)return;
    var x=w.x*16+8,y=w.y*16+8;
    for(var i=0;i<3;i++){
      var r=i*2*pi/3-p.t*8,dx=cos(r)*12,dy=sin(r)*5-4*out(p.t/.16);
      sod(g,x+dx,y+dy,r*.6,.29,true,i);
    }
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||a.cut||!a.end||v.sim.result)return;
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var u=out(t),s=i%2?1:-1;
      place(g,h.x,h.y+5,0,1);g.scale(s,1);
      poly(g,ink,[-14,2,-5,-4,1,-3,12,-8,6,-2,18,-2,7,3,-4,3,-8,6]);
      stroke(g,-13,2,15,-4,0,3,jade,white);
      sod(g,7+13*u,3-20*sin(t*pi),5*u,.42*(1-.4*t),true);
      g.restore();
    }
  }
};
})(DS);
