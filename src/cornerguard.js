// 존 워커. 앞판으로 밀고 양쪽 쇳조각을 돌려 잠근다. 돌아갈 곳은 구출이나 돌파 뒤 실제로 선 자리.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#111639',iron='#35406a',blue='#1556aa',ice='#a4f7ff',white='#fffdf2';
var edge='#b7d0e7',red='#ee3d32',rust='#8e1833',gold='#ffba58';
function read(c,ev,i){
  var v=c.V,a=c.corner,e=ev[i],b={at:v.gclk,hits:[],push:[],taunt:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.id===a.id&&e.last){
      if(h.t==='buff'&&h.s==='shd'&&h.p>0&&M.lastBuff(ev,i)&&M.ward(c,w,h,carry))b.ward=true;
      if(h.t==='leap'&&h.dash)b.land=[h.x*16+8,h.y*16+8];
      if(h.t==='ride'&&h.kind==='save')b.saved=h.aid;
      if(h.t==='taunt')b.taunt=h.ids;
    }
    if(w.u.side===c.u.side||w.u.veil||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='knock'&&!h.pull&&(w.x!==h.x||w.y!==h.y))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+8,dx:16*(h.x-w.x),dy:16*(h.y-w.y)});
  }
  if(!e.last){
    if(b.hits.length)c.sfx('guard').shake(.10);
    if(!c.calm&&a.beats.length===3){c.pose('back',.48,6);a.pose=c.v.skp;c.sfx('whirl');}
    return;
  }
  if(b.ward)c.sfx('shieldUp');
  if(!b.hits.length)return;
  c.boom('shieldSlam').shake(a.big?.38:.26).stop(a.big?.05:.03);
  if(c.calm)return;
  c.lunge().light(c.cx,c.cy,40,ice,.6,.25);
  for(i=0;i<Math.min(8,b.hits.length);i++){
    var z=b.hits[i];c.burst(z.x/16-.5,z.y/16-.8,[ice,red,white],c.lite?3:5,{spd:70,up:30,life:.4});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('walker',big),{guest:'walker',own:1,tier:big?5:4,
    motion:big?'방패 양쪽 날로 세 번 치고 한데 잠가 밀기':'모서리로 치고 돌아온 방패를 팔에 끼기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.70).castPose(edge).sfx('whirl');
      if(!c.calm)c.pose('back',.20,4).light(c.ux,c.uy,22,edge,.5,c.e.dur);
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o,dx=z[0]-o[0],dy=z[1]-o[1];
      var a=M.bindCast(c,'corner',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,angle:Math.atan2(dy,dx),
        len:16*Math.hypot(dx,dy),beats:[],times:M.beatTimes(c.S),pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('cornerDrive',{a:a,dur:c.e.dur+.88});
      c.fx('cornerDent',{a:a,dur:c.e.dur+.56});
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.corner.pose)c.v.skp=null;
    }
  });
});
// 짧은 축으로 돌려 세우는 양날. 쐐기 쪽은 두껍고 끝은 은빛이다.
function jaw(g,small){
  poly(g,ink,[-17,0,-14,-7,4,-12,18,-3,8,5,-7,4]);
  poly(g,edge,[-15,-1,-13,-6,4,-10,16,-3,5,2,-6,3]);
  poly(g,iron,[-12,0,-10,-5,5,-8,12,-3,4,1]);
  poly(g,red,[-13,-1,-8,-6,4,-8,9,-5,3,-2]);
  poly(g,white,[-13,-6,4,-10,16,-3,4,-7]);
  if(!small)poly(g,gold,[-7,-2,-5,-6,4,-8,1,-6]);
}
function shield(g,big,k,open,small){
  if(big)for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);place(g,-4-open*9,-11-open*5,.12+.55*open,.97);
    jaw(g,small);g.restore();g.restore();
  }
  poly(g,ink,[-16,-10,-9,-19,8,-16,17,-5,15,10,1,21,-13,13]);
  poly(g,edge,[-14,-9,-8,-17,7,-14,15,-4,13,9,1,19,-11,12]);
  poly(g,white,[-14,-9,-8,-17,7,-14,13,-6,6,-10,-8,-12]);
  poly(g,ink,[-11,-9,-7,-14,6,-12,13,-4,10,8,1,16,-9,10]);
  poly(g,rust,[-10,-8,-6,-13,6,-11,12,-4,9,8,1,15,-8,9]);
  poly(g,red,[-10,-8,-6,-13,6,-11,12,-4,5,3,-10,0]);
  poly(g,ink,[-11,-4,1,-11,11,-4,8,8,1,13,-7,7]);
  poly(g,blue,[-9,-3,1,-9,9,-3,7,7,1,11,-6,6]);
  poly(g,k>.33?white:iron,[-8,-1,-5,-5,1,0,6,-6,9,-2,1,7]);
  poly(g,k>.66?ice:ink,[-6,-3,1,4,7,-4,1,7]);
  poly(g,k>0?gold:iron,[-3,-6,1,-10,5,-6,1,-2]);
  if(k<.95)poly(g,ink,[13,-6,6,-3,8,2,3,5,6,1,4,-4]);
  if(k<.5)poly(g,ink,[-11,10,-3,3,-4,7,4,6,-6,10]);
  if(!small)for(s=-1;s<=1;s+=2)P.oval(g,10*s,s*9,1.5,1.5,white);
}
// 세 번 짧게 나갔다 되감고 마지막에는 양쪽 날이 맞물린 채 땅을 긁는다.
function rush(g,a,t,d,lean){
  var b=a.beats,n=b.length,big=a.big,T=a.times,last=T[T.length-1];
  var fly=0,turn=0,open=0,h=0,brace=0;
  if(d>=0){
    var q=ramp(d/.44),end=a.end.land||[a.x,a.y];
    var lane=(end[0]-a.x)*cos(a.angle)+(end[1]-a.y)*sin(a.angle);
    fly=a.len+(lane+6-a.len)*q;turn=q*pi*2;open=.52*sin(q*pi);h=sin(pi*q)*16;
    stroke(g,0,5,lane,5,6,8*(1-q),blue,ice);
  }else if(big&&n<3){
    var start=n?T[n-1]:0,z=ramp((t-start)/(T[n]-start));
    fly=n?1-.47*sin(z*pi):out(z);
    fly=6+fly*(a.len-6);turn=(n+z)*pi*2/3;
    open=.75-.33*sin(pi*z);h=12+sin(pi*z)*9;
  }else{
    var load=big?ramp((t-T[2])/(last-T[2])):ramp(t/last);
    var drive=big?ramp((load-.65)/.35):ramp((load-.22)/.78);
    brace=big?sin(pi*load):0;open=big?(.75+.25*brace)*(1-drive):0;
    fly=(big?(a.len-5)*(1-out(load*1.9)):0)+5+drive*(a.len-5)-brace*11;
    turn=big?-.47*brace:-pi*2*(1-drive);h=big?12*(1-load):16*sin(pi*drive);
  }
  var home=d<0?0:ramp(d/.44),size=(big?1.02:.92)*(1-home*.59)*(1+.24*brace);
  g.save();g.globalAlpha*=1-ramp((d-.31)/.13);
  for(var s=-1;s<=1;s+=2){
    stroke(g,1,s*6,fly,s*11-h,-s*(h+3),4,blue,ice);
    if(!lean)stroke(g,fly-33,s*18-h,fly,s*9-h,-s*9,6,red,white);
  }
  place(g,fly,-h,turn,size);
  g.scale(.79+.21*cos(turn),1);shield(g,big,1,open,lean);g.restore();g.restore();
}
X.kind('cornerDrive',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,t=v.gclk-a.at,d=b?v.gclk-b.at:-1,lean=M.compact(v);
  if(d>.83)return;
  place(g,a.x,a.y,a.angle,1);
  if(v.calmN){
    stroke(g,1,5,a.len,5,0,4,blue,ice);
    if(!b){place(g,9,0,0,.73);shield(g,a.big,1,0,true);g.restore();}
  }else if(d<.44)rush(g,a,t,d,lean);
  g.restore();
  if(!b)return;
  var w=v.vu[a.id],r=M.worn(v,w,'vow');
  if(!r||r.a!==a||v.calmN)return;
  var q=out(d/.43);
  place(g,w.x*16+8,w.y*16+3,0,.7+.3*q);
  g.globalAlpha*=.68*(1-ramp((d-.48)/.32));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);poly(g,ice,[0,-17,15,-10,16,6,0,17,13,5,13,-9]);
    poly(g,blue,[0,-17,13,-9,13,5,0,17,11,5,11,-8]);g.restore();
  }
  g.restore();
}});
X.kind('cornerDent',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.beats[a.beats.length-1];if(!b)return;
  var d=v.gclk-b.at;if(d>.44)return;
  var q=v.calmN?.35:out(d/.44);
  g.save();g.globalAlpha*=1-q;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];place(g,h.x,h.y+2,a.angle,.62+q*.4);
    poly(g,red,[-9,-8,6,0,-9,8,-4,0]);poly(g,white,[-8,-7,7,0,-8,7,1,0]);g.restore();
  }
  for(i=0;i<b.push.length;i++){
    h=b.push[i];stroke(g,h.x,h.y+6,h.x+h.dx*q,h.y+6+h.dy*q,4,6,blue,ice);
  }
  g.restore();
}});
// 보호막의 남은 양이 도장과 금 간 자리를 바꾼다. 막는 순간에는 팔꿈치부터 안쪽으로 받친다.
function carry(g,a,w,v,front,name,pose,step){
  var hand=M.wrist(a,name,pose),r=w.vow,k=r.shd.p/r.full,still=v.calmN;
  var d=v.gclk-a.end.at,held=still?1:ramp((d-.27)/.16);
  var block=r.block==null?0:1-ramp((v.gclk-r.block)/.29);
  var hit=still?0:block,l=!still&&w.lunge,bash=l?sin(pi*l.t):0;
  var walk=!still&&w.t<1?sin(pi*w.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  if(!held&&!block)return;
  var x=hand.x+2.2+3*bash+1.5*hit,y=hand.y-2-walk+hit;
  var angle=(step===2?-.28:.17)*walk+turn*bash+.15*hit;
  place(g,x,y,angle,hand.z*(a.big?.43:.38)*(1+.32*bash+.27*hit));
  g.globalAlpha*=Math.max(held,block);
  if(bash)stroke(g,-32,9,20,0,10,15,blue,ice);
  g.scale(.72+.28*(bash+hit),1);
  shield(g,a.big,k,bash+.52*hit,true);
  if(block){
    g.globalAlpha*=still?1:block;
    poly(g,white,[3,-19,19,-9,23,4,2,18,14,3,15,-7]);
    if(!M.compact(v))stroke(g,14,0,36,-17,-4,8,ice,white);
  }
  g.restore();
}
M.solo.walker={floor:1,delay:.11,span:.83,
  scene:function(g,p){
    var a=p.corner;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,4,6*s,a.len+6,6*s,s*4,2,blue,ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.corner;if(!a||!M.visibleCaster(v,a)||!a.end||v.calmN)return;
    var b=a.end,w=v.vu[a.id],x=w.x*16+8,y=w.y*16+11;
    if(b.saved){
      var saved=v.vu[b.saved];
      if(saved&&!saved.gone&&!saved.u.dead&&!saved.u.veil)
        stroke(g,saved.x*16+8,saved.y*16+13,x,y,9,7*sin(t*pi),blue,ice);
    }
    for(var i=0;i<b.taunt.length;i++){
      var u=v.vu[b.taunt[i]];
      if(!u||u.gone||u.u.dead||u.u.veil||u.u.hate!==a.id||u.u.hateT<=v.sim.t)continue;
      var q=ramp(t),px=u.x*16+8,py=u.y*16+12;
      place(g,px+q*(x-px),py+q*(y-py)+sin(q*pi)*10,a.angle+pi,.52*sin(q*pi));
      poly(g,rust,[-8,-6,7,0,-8,6,-5,0]);poly(g,gold,[-5,-5,8,0,-5,5,1,0]);g.restore();
    }
  }
};
})(DS);
