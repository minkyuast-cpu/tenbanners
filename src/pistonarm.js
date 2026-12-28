// 탄산 압력으로 날아가는 쇠장갑. 한 병은 바로 쏘고, 세 병은 양옆 분사구까지 열어 쏜다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#140f28',navy='#22355c',iron='#48608b',steel='#9ac4e7',ice='#96ffff',white='#fffce5';
var gold='#ffbf38',sun='#fff599',brass='#ab531a',red='#ec3728',wine='#8e1733',blue='#087ddd',aqua='#00d6ff';
function read(c,events,i){
  var a=c.piston,e=events[i],v=c.V,w=v.vu[e.ids[0]];
  if(!e.last){a.load=v.gclk;a.tid=e.ids[0];}
  else a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(!e.last){
      if(h.id!==a.id)continue;
      if(h.t==='heal'&&h.v>0)a.healed=h.v;
      M.wearEvent(c,events,i,'atk',rig);
      continue;
    }
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||h.id!==w.u.id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.heavy&&h.v>0)
      a.hit={id:h.id,x:w.x*16+8,y:w.y*16+6};
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.slide={id:h.id,x:w.x*16+8,y:w.y*16+6,tx:h.x*16+8,ty:h.y*16+6};
  }
  if(!e.last){
    if(a.healed)c.sfx('heal');
    if(!c.calm)c.light(c.ux,c.uy,27,ice,.55,.22);
  }else if(a.hit){
    c.boom('punch').sfx(a.big?'slam':'crit').shake(a.big?.41:.27).stop(a.big?.084:.055);
    if(!c.calm)c.lunge(c.dx,c.dy).light(w.x,w.y,a.big?47:32,gold,.68,.27);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('popeye',big),{guest:'popeye',own:1,tier:big?5:4,
    motion:big?'콜라 세 병으로 불을 뿜고 쇠장갑 날리기':'콜라 한 병으로 쇠장갑 날리기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?red:aqua).dim(c.e.dur+.22).sfx('press');
      var a=M.bindCast(c,'piston',read,{big:big,s:c.u.face<0?-1:1,tid:M.castTarget(c),span:c.e.dur,
        x:c.ux*16+8,y:c.uy*16+6,tx:c.cx*16+8,ty:c.cy*16+6});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pistonTrack',{a:a,dur:a.span+.96});
        c.fx('pistonArm',{a:a,dur:a.span+.72});
      }
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 손등 압력계와 네 마디, 엄지 걸쇠. 몸에 남는 장갑은 눈금 대신 유리 색으로 읽는다.
function fist(g,big,k,small){
  var shell=big?red:blue,rim=big?gold:ice;
  poly(g,ink,[-22,-9,-12,-10,-9,-14,5,-14,12,-9,13,9,7,14,-8,14,-12,10,-22,9]);
  poly(g,big?wine:navy,[-20,-7,-10,-8,-7,-12,5,-12,9,-8,9,8,4,12,-7,12,-12,8,-20,7]);
  poly(g,shell,[-20,-7,-10,-8,-7,-12,5,-12,7,6,-9,5,-20,3]);
  poly(g,rim,[-20,-7,-10,-8,-7,-12,4,-12,-3,-10,-7,-6,-20,-4]);
  box(g,-18,-9,4,18,ink);box(g,-17,-8,2,16,steel);box(g,-17,-7,2,5,white);
  if(big)for(var s=-1;s<=1;s+=2){
    place(g,-11,s*6,s*k*.26,1);g.scale(1,s);
    poly(g,ink,[-15,1,-1,0,4,5,0,9,-12,9,-15,6]);
    poly(g,brass,[-13,2,-2,2,1,5,-3,7,-13,7]);
    poly(g,gold,[-13,2,-2,2,1,5,-12,4]);
    box(g,-12,2,2,5,sun);box(g,-8,3,5,2,red);g.restore();
  }
  for(var j=0;j<4;j++){
    place(g,5+(j===3?-2:j===0?-1:0),j*7-10.5,0,1);
    poly(g,ink,[-2,-4,7,-4,11,-1,10,4,-1,4,-3,1]);
    poly(g,iron,[-1,-3,6,-3,9,-1,8,3,0,3,-1,1]);
    poly(g,big?gold:steel,[-1,-3,6,-3,9,-1,7,1,0,1]);
    box(g,3,-2,3,2,white);g.restore();
  }
  poly(g,ink,[-9,6,5,4,10,9,6,14,-6,14,-11,11]);
  poly(g,iron,[-8,7,4,6,8,9,5,12,-5,12,-9,10]);
  poly(g,steel,[-8,7,4,6,7,9,-4,10]);
  oval(g,-6,-1,8.5,8.5,ink);oval(g,-6,-1,7,7,big?gold:steel);
  oval(g,-6,-1,5.6,5.6,navy);oval(g,-6,-1,4.4,4.4,aqua);
  if(!small){
    for(j=0;j<3;j++){
      place(g,-6,-1,(j-1)*1.05,1);box(g,-.5,-5,1,2,j===2?red:white);g.restore();
    }
    place(g,-6,-1,2.5*k-1.3,1);poly(g,ink,[-1,2,0,-5,1,2]);g.restore();
  }
  oval(g,-6,-1,1.5,1.5,white);
}
// 곧은 분사구에서 하나 또는 세 갈래의 불길이 뒤로 빠진다.
function exhaust(g,big,q){
  if(q<=0)return;
  for(var i=big?-1:0;i<=(big?1:0);i++){
    place(g,i?-22:-18,i*12,-.23*i,q*(i?.74:1));
    poly(g,wine,[0,-7,-33,-3,-25,0,-48,1,-17,7,-20,4,0,8]);
    poly(g,red,[0,-6,-26,-3,-18,-1,-43,1,-13,5,-16,2,0,7]);
    poly(g,gold,[0,-4,-21,-2,-15,0,-34,1,-8,4,0,5]);
    poly(g,white,[0,-2,-25,1,0,3]);g.restore();
  }
}
// 앞팔과 등에 단 압력통은 같은 가호로 묶는다. 표적만 쓰러져 시전이 끝나도 이미 받은 힘은 남는다.
function rig(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),stride=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0,open=still?1:out((v.gclk-a.load+.02)/.16);
  if(!front){
    place(g,-5.8-1.2*p,-7.5+.65*stride,.16*stride-.15,open);
    for(var j=0;j<(a.big?2:1);j++){
      place(g,-j*3,2*j,-.26*j,1);
      poly(g,ink,[-2,-6,1,-6,3,-3,3,5,-2,6,-3,3,-3,-3]);
      box(g,-2,-4,4,8,a.big?red:blue);box(g,-2,-4,4,1,gold);
      box(g,-1,-3,1,5,ice);box(g,-2,2,4,1,steel);
      if(p&&!small)poly(g,sun,[-2,-4,-1,-5-p*6,1,-4]);g.restore();
    }
    g.restore();return;
  }
  var aim=l?Math.atan2(l.dy,Math.abs(l.dx)):0;
  place(g,3.6+stride*.63,-5.4+.37*stride,(.23+.18*stride)*(1-p)+aim*p,open);
  var extend=p*(a.big?6.8:5);
  box(g,-1,-1.7,extend+4,3.4,ink);box(g,0,-1,extend+3,1.4,steel);
  place(g,4+extend,0,0,(a.big?.34:.28)+.06*p);
  if(p>.12&&!small)exhaust(g,false,p*.48);
  fist(g,a.big,p,true);g.restore();g.restore();
}
// 병 안의 액체가 줄면서 거품이 빠져나간다. 체력이 찬 경우에만 초록빛 거품을 섞는다.
function fuel(g,a,t,still,small){
  if(t>.48)return;
  var n=a.big?3:1;
  for(var i=0;i<n;i++){
    var s=i-(n-1)/2,u=still?.28:sat((t-i*.039)/.33),q=still?1:out((t+.036-i*.028)/.11);
    if(q<=0)continue;
    place(g,a.x-a.s*10+14*s,a.y-28-9*q+6*Math.abs(s),a.s*(.14+2.84*ramp(u))+.22*s,q*(small?.69:.88));
    g.globalAlpha*=1-ramp((t-.3)/.18);
    poly(g,ink,[-3,-15,3,-15,3,-7,7,-2,6,6,7,12,5,15,-5,15,-7,12,-6,6,-7,-2,-3,-7]);
    poly(g,ice,[-2,-13,2,-13,2,-6,5,-1,4,6,5,13,-5,13,-4,6,-5,-1,-2,-6]);
    var level=-5+16*u;
    box(g,-3.5,level,7,12-level,'#59191b');box(g,-3.5,level,7,1.6,sun);
    box(g,-5,1,10,6,red);box(g,-5,4,10,1,white);
    box(g,-4,-15,8,3,red);box(g,-4,-15,8,1,gold);box(g,-3,-3,1,6,white);
    if(!small)for(var j=0;j<5;j++){
      var z=(u+j/5)%1;
      oval(g,8+3*cos(4*z+j),8-23*z,1.8-z,1.8-z,j%2?white:a.healed?'#90ff8a':ice);
    }
    g.restore();
  }
}
// 고리는 옆면과 앞면을 번갈아 이어 붙인다. 돌아올 때는 줄이 아래로 처진다.
function chain(g,d,bend,small){
  if(d<2)return;
  var n=Math.min(25,Math.ceil(d/(small?9:7))),r=d/n*.64;
  for(var j=0;j<n;j++){
    var u=(j+.5)/n,h=j%2?1.7:3.3;
    place(g,d*u,bend*sin(pi*u),Math.atan2(pi*bend*cos(pi*u),d),1);
    oval(g,0,0,r+1,h+1,ink);oval(g,0,0,r,h,j%2?steel:gold);
    if(j%2===0)oval(g,0,0,r*.72,h*.48,navy);
    box(g,-r*.6,-h,r,1,white);g.restore();
  }
}
function launch(g,a,v,t,d,still,small){
  var w=v.vu[a.tid],o=v.vu[a.id],land=a.end!=null;
  var x=o?o.x*16+8:a.x,y=o?o.y*16+6:a.y;
  var h=a.hit||a.slide;
  if(land&&!h)return;
  var tx=h?h.x:a.tx,ty=h?h.y:a.ty;
  if(w&&!w.gone&&!w.u.veil&&(!land||a.slide)){
    // 밀림 구간만 따라가고, 이어진 평타나 다음 걸음이 회수할 사슬을 잡아끌지 않게 한다.
    var mix=land?ramp((d-.12)/.12):0;
    tx=(w.x*16+8)*(1-mix)+(mix?a.slide.tx*mix:0);
    ty=(w.y*16+6)*(1-mix)+(mix?a.slide.ty*mix:0);
  }
  var pressure=still?.8:ramp(t/a.span);
  var shoot=land?1:still?0:ramp(1+(t-a.span)/(a.big?.18:.115));
  var back=still?0:ramp((d-(a.big?.24:.16))/.32);
  var z=(small?.73:1)*(a.big?1.05:.83),reach=Math.hypot(tx-x,ty-y);
  var size=z*(.39+.96*shoot)*(1-back*.72);
  var angle=Math.atan2(ty-y,tx-x),head=19+shoot*(reach-19+4)-12*size;
  place(g,x,y,angle,1);
  g.globalAlpha*=1-ramp((d-.38)/.22);
  var pos=head*(1-back)+8*back;
  chain(g,pos-16*size,still?0:sin(pi*back)*9,small);
  place(g,pos,0,0,size);
  if(!still&&shoot>0)exhaust(g,a.big,.8*shoot*(1-ramp((d-.085)/.13)));
  fist(g,a.big,pressure,small);g.restore();g.restore();
}
// 명중한 칸에만 충격파와 금을 남긴다. 방패가 전부 막아도 실제 밀림은 별도로 읽는다.
function burst(g,a,d,still,small){
  if(!a.hit||d>.49)return;
  var u=still?.68:out((d+.02)/.26),n=small?7:11;
  place(g,a.hit.x,a.hit.y,0,(a.big?1.23:.92)*(small?.68:1));
  g.globalAlpha*=1-ramp((d-.08)/.41);
  for(var i=0;i<n;i++){
    var r=(i%2?28:36)*u,k=still?.4:ramp(d/.33);
    place(g,0,0,i*2*pi/n,1);
    poly(g,blue,[r*.25,-3,r*.55,-6,r,.7,r*.48,4]);
    poly(g,gold,[r*.16,-.7,r*.55,-4,r-1,.7,r*.43,2]);
    poly(g,white,[r*.16,0,r*.48,-2,r*.82,0,r*.44,1]);
    if(!small)box(g,r+6*k,-4,4,2,i%2?steel:gold);
    g.restore();
  }
  g.restore();
}
X.kind('pistonArm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.end==null?0:v.gclk-a.end;
  if(d>.62)return;
  fuel(g,a,t,still,small);
  burst(g,a,d,still,small);
  if(a.load!=null)launch(g,a,v,t,d,still,small);
}});
X.kind('pistonTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end,still=v.calmN,small=M.compact(v);
  if(d>.9)return;
  g.save();g.globalAlpha*=1-ramp((d-.41)/.49);
  var k=still?1:out((t+.03)/a.span);
  if(d<.32)for(var s=-1;s<=1;s+=2){
    place(g,a.x,a.y+7,0,1);g.scale(s,1);
    stroke(g,-2,0,-2,-2,24*k,4,blue,ice);
    poly(g,gold,[9,0,17+8*k,-2,14+5*k,1,18+8*k,3]);g.restore();
  }
  if(a.hit){
    var q=still?.8:out((d+.02)/.19);
    place(g,a.hit.x,a.hit.y+7,0,q*(a.big?1.28:.91));g.scale(1,.47);
    for(var j=0;j<(small?4:7);j++){
      place(g,0,0,j*2.69,1);
      poly(g,ink,[2,-2,13,-3,11,0,24,3,7,1,10,-1,2,3]);
      poly(g,gold,[2,-1,11,-2,9,0,17,2,7,0]);g.restore();
    }
    g.restore();
  }
  var b=a.slide;
  if(b){
    var dx=b.tx-b.x,dy=b.ty-b.y,r=Math.hypot(dx,dy);
    place(g,b.x,b.y+7,Math.atan2(dy,dx),1);
    for(var j=1;j<=Math.round(r/16);j++){
      var u=still?1:out((d+.025)/.16*r/16-j+1);
      if(!u)continue;
      place(g,16*j,0,0,u);
      poly(g,brass,[-8,0,-5,-6,3,-8,-3,-3,0,0,-2,4,3,8,-6,6]);
      poly(g,sun,[-6,0,-4,-5,3,-8,-3,-4,-2,0,-3,4,3,8,-5,5]);g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 각성의 뒷동작은 압력통에서 빠져나온 증기 세 줄. 새 타격으로 보이지 않게 팔 뒤에서 흩어진다.
M.solo.popeye={floor:0,delay:.19,span:.69,
  scene:function(g,p){
    var a=p.piston;if(!a||a.cut||a.end!=null)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,p.a,1);
      stroke(g,4,11*s,29,8*s,s*11,3,a.big?red:blue,sun);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.piston;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id];if(!w||w.gone||w.u.dead||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+6,0,1);g.scale(a.s,1);
    for(var j=-1;j<=1;j++){
      var x=-13-out(t)*(20+j*9),y=-24*t+j*9;
      stroke(g,-6,1,x,y,10*j,5*(1-t),steel,ice);
      oval(g,x,y,2+t,1+t,white);
    }
    g.restore();
  }
};
})(DS);
