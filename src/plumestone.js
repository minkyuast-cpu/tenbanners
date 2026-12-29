// 손에서 풀린 깃털은 돌을 가볍게 한다. 돌책의 잠금쇠는 실제로 표식이 걸린 손목에만 채운다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,stroke=P.stroke,poly=P.poly,ramp=P.ramp,out=P.out,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#201434',dark='#39315e',stone='#675e8a',grey='#a2a6c7',silver='#dfe9ff',
    sky='#76e6ff',blue='#4062ce',lilac='#baa7ff',ivory='#fff5cb',white='#ffffff',
    brass='#a85b30',gold='#ffbd42',wine='#841e4d',red='#ee4351',pink='#ff9384';
function land(c,ev,i){
  var a=c.plume,v=c.V,e=ev[i];
  if(a.end||a.cut||!e.last||e.id!==a.id||e.sk!==c.e.sk)return;
  var b=M.readFall(c,ev,i,a.big&&clasp,weights);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){c.sfx('runeTick');return;}
  c.boom(a.big?'iceBreak':'slam').shake(a.big?.33:.22).stop(.05);
  if(v.calmN)return;
  c.light((a.x-8)/16,(a.y-8)/16,52,a.big?sky:gold,.74,.4);
  if(a.big)c.flash(silver,.055);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hermione',big),{guest:'hermione',tier:big?5:4,own:1,
    motion:big?'돌책을 펼쳐 손목에 잠금쇠 채우기':'깃털로 떠올린 돌을 발목에 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.46).castPose(big?silver:gold).sfx('magic');
      var q=M.diamondCenter(c,c.tiles),mark=c.S.eff.find(function(e){return e.s==='mark';});
      var a=M.bindCast(c,'plume',land,{big:big,source:c.v,span:c.e.dur,x:q.x,y:q.y,tiles:c.tiles,
        s:q.x===c.ux*16+8?(c.u.face<0?-1:1):q.x<c.ux*16+8?-1:1,
        taps:[],mark:[],slow:[],power:mark&&mark.p});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'back':'rise',a.span,big?4:3);
      c.fx('plumeFloor',{a:a,dur:a.span+(big?1.31:.86)});
      c.fx('plumeFlight',{a:a,dur:a.span+(big?.89:.76)});
    },cancel:M.cancelCast
  });
});
// 깃대를 비스듬히 쪼갠 끝과 한쪽만 갈라지는 깃판. 발목에서는 깃대가 돌에 꽂힌다.
function feather(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[-1,3,-2,-4,-7,-9,-9,-17,-7,-24,-2,-31,7,-37,9,-23,6,-15,2,-10,2,-5,0,3]);
  poly(g,small?silver:lilac,[-1,-5,-6,-10,-8,-17,-6,-24,-1,-30,6,-35,7,-22,5,-17,2,-13]);
  poly(g,white,[-2,-7,-5,-10,-7,-15,-3,-13,-7,-19,-5,-24,0,-30,6,-35,0,-19]);
  poly(g,ivory,[0,-9,2,-20,6,-35,7,-26,4,-21,7,-22,5,-17]);
  poly(g,brass,[-1,3,-2,-14,0,-21,4,-30,1,-18,0,-4]);
  poly(g,gold,[0,1,-1,-14,2,-24,0,-12,1,-3]);
  if(!small){
    poly(g,stone,[1,-13,5,-19,2,-14]);
    poly(g,white,[-6,-10,-2,-9,-1,-5]);
    B.spark(g,5,-34,4,ivory,.95);
  }
  g.restore();
}
// 돌 윗면에 금실이나 은실을 한 줄 감아 들릴 때부터 내려앉은 뒤까지 같은 돌로 보이게 한다.
function weight(g,big){
  poly(g,ink,[-9,1,-6,-6,1,-8,8,-4,9,3,3,7,-5,6]);
  poly(g,dark,[-8,1,-5,-5,1,-7,7,-3,7,3,2,6,-4,5]);
  poly(g,stone,[-8,0,-3,-2,2,1,0,5,-4,5]);
  poly(g,grey,[-7,-2,-5,-5,1,-7,7,-3,2,1,-3,0]);
  poly(g,silver,[-6,-3,-4,-5,1,-7,3,-5,-2,-3]);
  poly(g,big?blue:brass,[-8,0,-2,2,7,-2,7,1,-2,5,-8,2]);
  poly(g,big?sky:gold,[-8,-1,-2,2,7,-2,7,0,-2,4,-8,1]);
  poly(g,white,[-7,-1,-2,2,1,1,-2,3]);
}
function weights(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var pull=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var left=still?1:ramp(w.u.st.slow.t*4/w.snare.full);
  var trailing=-5.2-pull*2.2+walk,up=Math.max(0,-walk)*2;
  g.globalAlpha*=.58+.42*left;
  stroke(g,trailing,-1-up,3+pull,-2-Math.max(0,walk),3-.9*pull,2.25,ink,a.big?sky:gold);
  place(g,trailing,-1.5-up-hit,.3*walk-.68*pull+.52*hit,.37+.11*left);
  feather(g,0,-3,-.87+.31*walk-.29*pull,.52,true);weight(g,a.big);g.restore();
  place(g,3+pull,-1-Math.max(0,walk)*2,.31*walk+.54*pull-.32*hit,.29+.07*left);
  weight(g,a.big);g.restore();
}
function seal(g,open){
  var tooth=1.4*open;
  poly(g,ink,[-5,-3,-1,-6,5,-4,6,2,2,6,-4,5,-6,0]);
  poly(g,red,[-4,-3,-1,-5,4,-3,5,2,1,5,-4,4,-5,0]);
  poly(g,wine,[-4,2,-1,1,4,-2,4,2,1,4,-3,3]);
  poly(g,pink,[-4,1,-4,-2,-1,-5,2,-4,-1,-3]);
  poly(g,gold,[-3,-2,0,-4-tooth,3,-2,1,0,2,3,-2,3,-1,0]);
  poly(g,ivory,[-2,-2,0,-3-tooth,2,-2,0,0]);
}
function clasp(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose);
  var walk=still?0:step===1?1:step===2?-1:0;
  var pull=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var left=still?1:ramp(w.u.st.mark.t*4/w.seam.full);
  place(g,h.x+1.6+pull,h.y-1+walk*.55,h.angle+.22*walk+.76*pull-.67*hit,h.z*(.41+.23*left));
  var tail=6+6*pull-1.8*walk;
  poly(g,ink,[0,0,-4,tail+2,-1,tail,3,tail+2,4,1]);
  poly(g,red,[0,0,-3,tail,-1,tail-2,2,tail,3,1]);
  seal(g,hit+pull);
  if(hit&&!M.compact(v))B.spark(g,3,-3,8*hit,ivory,hit);
  g.restore();
}
// 양쪽 표지는 등에서 벌어지고 그 사이의 속장만 반대편으로 넘어간다.
function book(g,y,turn,spread,flip,z,small){
  place(g,0,y,turn,z);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,-s*.72*(1-spread),1);g.scale(s*(.22+.78*spread),1);
    poly(g,ink,[0,-9,8,-14,23,-15,30,-12,29,9,18,8,4,14,-2,13]);
    poly(g,wine,[0,-8,10,-13,22,-14,29,-11,28,7,17,6,4,12,0,12]);
    poly(g,gold,[18,5,28,1,28,8,20,7,13,9]);
    poly(g,dark,[0,-10,8,-15,19,-17,27,-14,26,5,15,5,3,10,0,9]);
    poly(g,grey,[0,-9,9,-14,18,-16,26,-13,25,4,14,4,2,9,0,8]);
    poly(g,silver,[0,-9,9,-14,18,-16,25,-14,24,1,15,2,2,6]);
    poly(g,white,[1,-10,10,-14,16,-15,23,-13,22,0,13,0,2,5]);
    poly(g,lilac,[0,-8,8,-14,4,-8,3,4,0,8]);
    poly(g,blue,[7,-9,14,-12,20,-11,14,-10,7,-7]);
    if(!small){
      poly(g,grey,[7,-5,13,-8,20,-7,13,-6,7,-3]);
      poly(g,grey,[7,-1,13,-4,17,-3,12,-2,7,1]);
      poly(g,ivory,[25,3,25,-12,26,-11,26,1]);
    }
    g.restore();
  }
  var phase=flip*pi,x=cos(phase)*22*spread,h=sin(phase)*14;
  poly(g,lilac,[0,-9,x*.42,-13-h,x,-12-h,x,1-h,0,6]);
  poly(g,ivory,[0,-9,x*.42,-14-h,x,-12-h,x,-1-h,0,5]);
  if(!small&&Math.abs(x)>4){
    stroke(g,x*.2,-7-h*.2,x*.86,-10-h*.86,x>0?-3:3,1.65,brass,gold);
    stroke(g,x*.23,-3-h*.23,x*.67,-6-h*.67,x>0?-2:2,1.43,brass,gold);
  }
  poly(g,gold,[0,0,3,5,6,16,2,14,0,18,-2,7]);
  place(g,0,8,0,1.12);seal(g,0);g.restore();
  g.restore();
}
// 돌판의 이음매는 실제 예고 칸의 경계에서 끊는다. 흰 금이 번진 다음 두꺼운 단면이 솟는다.
function pavement(g,a,t,d,small){
  var end=a.end,growth=out((t+.02)/a.span),burst=end?out(d/.48):0;
  var decay=end?ramp((d-.68)/.52):0;
  if(decay>=1)return;
  g.globalAlpha*=1-decay;
  for(var i=0;i<a.tiles.length;i++){
    var tile=a.tiles[i],dx=tile[0]*16+8-a.x,dy=tile[1]*16+8-a.y;
    var dist=(Math.abs(dx)+Math.abs(dy))/32,f=out(growth*1.38-dist*.42);
    if(!f)continue;
    var crack=end?out((d-dist*.11)/.27):0;
    var x=dx*(1+.19*crack),y=dy*(1+.14*crack)+3;
    place(g,x,y-crack*dist*4,(i%3-1)*crack*.24,f);
    g.globalAlpha*=end?.9:.52;
    poly(g,ink,[-8,-6,7,-7,9,4,6,9,-7,8]);
    poly(g,blue,[-7,-4,7,-6,8,4,5,8,-6,7]);
    poly(g,grey,[-8,-7,3,-8,8,-5,7,5,-3,6,-8,3]);
    poly(g,silver,[-7,-7,3,-8,7,-5,3,-3,-7,-1]);
    poly(g,stone,[-7,-1,3,-3,7,0,7,5,-4,6,-7,3]);
    if(crack>0){
      poly(g,sky,[-7,-6,0,-3,-1,1,7,2,1,3,-2,6,-2,1,-4,-2]);
      if(!small)poly(g,white,[-5,-4,-1,-3,-2,0,6,2,-3,1,-3,-2]);
    }
    g.restore();
  }
  if(!end)return;
  var fall=ramp((d-.39)/.68),n=small?5:8;
  for(i=0;i<n;i++){
    var b=(i+.4)*tau/n,height=burst*(17+(i*11)%22)-fall*fall*42;
    var radius=24+burst*17+fall*13;
    place(g,cos(b)*radius,sin(b)*radius*.64-height,cos(b)*(.5*burst+fall),burst*(1-.66*fall));
    poly(g,ink,[-11,-4,0,-8,12,-2,11,5,2,9,-9,5]);
    poly(g,stone,[-10,-3,0,-7,11,-2,10,4,2,8,-8,4]);
    poly(g,grey,[2,-1,11,-2,10,4,2,8]);
    poly(g,silver,[-10,-4,0,-7,11,-2,2,3,-8,0]);
    poly(g,white,[-10,-4,0,-7,6,-4,-2,-5,-6,-2]);
    poly(g,sky,[0,-6,-3,-2,1,0,0,7,-2,1,-5,-1]);
    g.restore();
  }
}
X.kind('plumeFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,t=still?.38:v.gclk-a.at,d=a.end?still?.26:v.gclk-a.end.at:0;
  place(g,a.x,a.y,0,1);
  if(a.big)pavement(g,a,t,d,small);
  else{
    var q=out((t+.03)/.26),shut=a.end?ramp(d/.75):0;
    g.globalAlpha*=1-shut;
    for(var i=0;i<6;i++){
      var b=i*tau/6+.26,x=30*cos(b),y=21*sin(b)+3;
      P.oval(g,x,y,7*q,3*q,dark);
      if(a.end){
        stroke(g,x,y,1.46*x,1.52*y,2,3,ink,brass);
        stroke(g,x,y,.86*x-8,.72*y,-3,2.7,dark,gold);
      }
    }
  }
  g.restore();
}});
// 무거운 돌은 깃대를 따라 들렸다가 먼저 떨어진다. 남은 깃털만 한 번 더 뒤집힌다.
function lift(g,a,t,d,small){
  var q=sat(t/a.span),down=ramp((q-.69)/.31),fall=a.end?sat(d/.48):0;
  for(var i=0;i<6;i++){
    var b=i*tau/6+.26,x=30*cos(b),y=21*sin(b)+3;
    var h=(24+10*(i%3))*out(q*2.4)*(1-down);
    var turn=sin(b+q*4)*.45;
    if(!a.end){
      var dx=x+7*turn,dy=y-h;
      stroke(g,x,y,dx,dy,3,2,gold,ivory);
      if(!small)B.spark(g,dx-5,dy+12,4,ivory,.84);
      place(g,dx,dy,turn,.83);weight(g,false);g.restore();
    }else if(fall<1){
      var radius=fall*14;
      place(g,x+cos(b)*radius,y+sin(b)*radius-48*fall*(1-fall),turn+b*fall,.78*(1-fall));
      weight(g,false);g.restore();
    }
  }
  var slip=a.end?ramp(d/.71):0;
  if(slip>=1)return;
  var lean=.45*sin(t*10)+1.64*slip,fx=9*sin(t*8)+29*slip,fy=-10-17*out(q*2.4)+13*slip;
  g.globalAlpha*=1-slip;
  feather(g,fx,fy,lean,.98-.27*slip,small);
  if(!small)for(i=0;i<5;i++){
    var th=t*6+i*tau/5;
    B.spark(g,fx+cos(th)*20,fy-12+sin(th)*15,2+i%3,gold,.94);
  }
}
function openBook(g,a,t,d,small){
  var q=sat(t/a.span),rise=out((t+.015)/.36),down=a.end?ramp((d-.24)/.56):0;
  var y=-9-31*rise-9*down,spread=out((q-.1)*1.56)*(1-down);
  if(down>=1)return;
  var turn=.12*sin(t*10)*(1-q)-down*.23;
  g.globalAlpha*=1-down;
  if(!small){
    B.glow(g,0,y,33,blue,.5);
    for(var i=-2;i<=2;i++){
      var x=i*13,h=(31+7*(i%2))*rise;
      stroke(g,x*.35,y,x*1.36,y+h+14,4*i,4.8,blue,silver);
      B.spark(g,x*1.36,y+h+14,4.7,white,.83);
    }
  }
  book(g,y,turn,spread,ramp((t-.1)/.44),rise*(1.12-.43*down),small);
}
X.kind('plumeFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,t=still?.61*a.span:v.gclk-a.at,d=a.end?still?.18:v.gclk-a.end.at:0;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  if(a.big)openBook(g,a,t,d,small);else lift(g,a,t,d,small);
  g.restore();
  // 맞은 곳에서만 짧게 솟는다. 예고 뒤 달아난 적에게는 부스러기도 붙지 않는다.
  if(!a.end||d>=.25)return;
  var z=1-ramp(d/.25);
  for(var i=0;i<a.end.hits.length;i++){
    var w=v.vu[a.end.hits[i]];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+13,0,z);
    poly(g,a.big?sky:gold,[-10,-6,-2,-2,0,-6,3,-1,9,-7,6,2,-6,2]);
    poly(g,white,[-6,-3,0,0,8,-5,4,1,-5,1]);
    g.restore();
  }
}});
// 지팡이 끝을 축으로 은빛 선이 감기고 끝에서 뻗어 나간 한 줄이 책등을 연다.
function wand(g,p){
  var a=p.plume,w=a&&a.source;
  if(!w||a.end||a.cut||w.gone||w.u.veil||w.u.dead)return;
  var q=sat(p.t/a.span),dx=(a.x-p.x)*a.s-4,dy=a.y-p.y-26;
  place(g,p.x+4*a.s,p.y-1,0,1);g.scale(a.s,1);
  var turn=Math.atan2(dy,dx)-1.03*(1-ramp(q*1.8)),x=17*cos(turn),y=17*sin(turn);
  place(g,0,0,turn,1);
  poly(g,ink,[-4,-2,2,-2,18,-1,17,1,-3,2]);
  poly(g,brass,[-3,-1,17,-.8,17,.6,-2,1]);
  poly(g,gold,[1,-1,16,-1,9,0,1,1]);g.restore();
  if(a.big){
    g.beginPath();
    for(var j=0;j<49;j++){
      var f=j/48,b=4*pi*f+9*p.t,r=2+23*f*out(q*2.1);
      g.lineTo(x+cos(b)*r,y+sin(b)*r*.72);
    }
    g.strokeStyle=blue;g.lineWidth=3.2;g.stroke();
    g.strokeStyle=silver;g.lineWidth=1.7;g.stroke();
  }
  var beam=ramp((q-.29)/.44);
  stroke(g,x,y,x+(dx-x)*beam,y+(dy-y)*beam,-13*beam,a.big?4:2.5,a.big?sky:gold,white);
  B.spark(g,x,y,5+4*sin(pi*q),ivory,1);
  g.restore();
}
M.solo.hermione={floor:0,delay:.04,span:1.14,scene:wand,
  draw:function(g,p,t,v){
    var a=p.plume;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 책갈피가 책등에서 뽑혀 나와 흩어진다. 받는 병사가 걸어가면 아직 닿지 않은 끝도 따라간다.
    var n=a.mark.length;
    for(var i=0;i<n;i++){
      var w=v.vu[a.mark[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      var q=sat((t-i*.21/n)/.78);
      if(!q||q>=1)continue;
      var k=ramp(q),s=(i%2?-1:1)*a.s,h=sin(pi*q);
      var x=a.x+(w.x*16+8+(w.u.face<0?-5:5)-a.x)*k+s*(23+6*(i%3))*h;
      var y=a.y-32+(w.y*16+41-a.y)*k+10*sin(q*tau);
      stroke(g,x,y,x+s*20*h,y-15*h,8*h,5*h,wine,red);
      place(g,x,y,s*(1.23*h+.18),.52+.56*h);seal(g,h);g.restore();
    }
  }
};
})(DS);
