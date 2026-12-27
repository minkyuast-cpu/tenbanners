// 유비. 세 잔이 맞닿으면 꽃이 지고 세 번째 문을 두드리면 봄바람이 분다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,ink='#361930',wood='#8f3d37',rose='#dc365d',pink='#ff91a4',ivory='#fff9db';
var jade='#08776a',mint='#83ffbd',gold='#ffc34b',blue='#284364',snow='#c0f1ff';
D.oathGarden={
  start:function(c,big){
    var v=c.V,at=v.gclk,wait=c.S.beats[0];
    var a=c.oathGarden={big:big,x:c.ux,y:c.uy,wait:wait,at:at,mark:at,n:0,fin:false,cancel:false,heals:[],guards:[]};
    // 긴 전장에서는 말풍선 아래로, 도감에서는 체력 줄 위로 올린다.
    var top=a.y*16+8-(v.cam?v.cam.y:0),room=v.H/v.k-top;
    a.below=room>104||top<51;
    a.scale=Math.max(.38,Math.min(1,(a.below?room-4:top-6)/74));
    a.base=a.below?Math.min(room-6,82): -29*a.scale;
    c.dim(.28).castPose(pink).sfx('chant');
    a.cast=c.v&&c.v.cast;
    c.fx('oathgarden',{a:a,dur:wait+1.05});
  },
  tap:function(c,last){
    var a=c.oathGarden;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'liubeiKnock':'guard');
    if(last)c.boom('heal').light(c.ux,c.uy,37,gold,.57,.38);
  },
  // 첫 박자는 같은 사람이 두 번 회복할 수 있다. 방어만 받은 사람에게는 꽃을 달지 않는다.
  read:function(c,evs,i){
    var a=c.oathGarden,ids=evs[i].ids||[],e,w,list;
    while(++i<evs.length){
      e=evs[i];
      if(e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='seqEnd'||e.t==='atk')break;
      if(e.t==='heal'&&e.v>0&&!e.drain)list=a.heals;
      else if(e.t==='buff'&&e.s==='def'&&e.p>0)list=a.guards;
      else continue;
      w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&ids.indexOf(e.id)>=0&&list.indexOf(e.id)<0)list.push(e.id);
    }
  },
  cancel:function(c){
    var a=c.oathGarden;a.cancel=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function flower(g,x,y,t,k){
  place(g,x,y,t,k);
  for(var i=0;i<5;i++){
    g.rotate(pi*.4);
    oval(g,0,-3,2.6,3.3,rose);
    oval(g,0,-3.8,2.1,2.4,pink);
    oval(g,-.7,-5,.9,1,ivory);
  }
  oval(g,0,0,1.9,1.9,gold);g.restore();
}
function twig(g,s,k,small){
  place(g,0,0,0,1);g.scale(s,1);
  stroke(g,21,1,48,-31,-18,6,ink,wood);
  stroke(g,32,-13,54,-16,5,3,wood,gold);
  stroke(g,33,-14,32,-29,-4,5,jade,mint);
  flower(g,46,-29,k,1.07*k);
  flower(g,52,-15,k+s,.77*k);
  if(!small)flower(g,36,-22,s,.61*k);
  g.restore();
}
//  세 갈래 깃발은 잔을 들어 올리면 펼쳐진다.
function banner(g,x,y,r,k,col,q){
  place(g,x,y,r,k);
  stroke(g,0,1,0,-36,0,2.7,wood,gold);
  poly(g,gold,[0,-38,2,-34,0,-32,-2,-34]);
  g.scale(q,1);
  poly(g,gold,[0,-33,13,-32,23,-35,18,-26,24,-20,12,-17,0,-19]);
  poly(g,col,[1,-32,13,-31,21,-33,16,-26,21,-21,12,-18,1,-20]);
  poly(g,ivory,[6,-26,10,-30,14,-26,10,-21]);
  oval(g,10,-26,1.8,1.8,gold);
  g.restore();
}
function cups(g,k,join,t,small){
  var i;
  stroke(g,-43,-2,43,-2,8,6,wood,gold);
  for(i=-1;i<=1;i++){
    var col=i<0?jade:i?rose:blue;
    place(g,i*(28-15*join),-3-join*(i?6:13)-3*sin(join*pi),-i*join*.43,.82+.18*k);
    poly(g,ink,[-9,-9,9,-9,6,-3,2,-1,5,1,-5,1,-2,-1,-6,-3]);
    poly(g,col,[-8,-8,8,-8,4,-3,-4,-3]);
    oval(g,0,-9,9,2.6,gold);oval(g,0,-9,7.5,1.5,wood);
    oval(g,-1,-9,5,1,ivory);oval(g,0,-.5,5,1.3,gold);
    g.restore();
  }
  banner(g,-8,-6,.02,.8,jade,.09+.91*k);
  for(i=-1;i<=1;i+=2)twig(g,i,.53+.47*k,small);
  if(join>.35)flower(g,0,-24,t,1.31*out((join-.35)/.65));
}
//  세 등불을 차례로 밝힌다. 문짝은 양옆 기둥에 경첩이 달려 있다.
function cottage(g,n,door,step,small){
  var s,i;
  poly(g,ink,[-29,-25,29,-25,29,1,-29,1]);
  poly(g,wood,[-26,-23,26,-23,26,0,-26,0]);
  poly(g,gold,[-10,-22,10,-22,10,0,-10,0]);
  poly(g,ivory,[-7,-18,7,-18,9,0,-9,0]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    place(g,10,0,0,1);g.scale(1-.94*door,1);
    poly(g,ink,[-10,-22,0,-22,0,0,-10,0]);
    for(i=0;i<3;i++){
      g.fillStyle=n>=2?gold:snow;
      g.fillRect(-8.8,-19+5*i,7.4,4);
    }
    g.restore();
    poly(g,gold,[13,-21,25,-21,25,-6,13,-6]);
    poly(g,blue,[14,-20,24,-20,24,-7,14,-7]);
    if(!small)for(i=0;i<3;i++){
      g.fillStyle=ivory;g.fillRect(15+i*3,-19,1,11);
    }
    banner(g,27,0,.35,.93,jade,.22+.78*step);
    if(door)twig(g,1,door,small);
    g.restore();
  }
  poly(g,ink,[-38,-18,-19,-37,19,-37,38,-18]);
  poly(g,'#d77932',[-35,-20,-19,-36,19,-36,35,-20]);
  if(!small)for(i=-5;i<=5;i++)stroke(g,i*3,-35,i*6,-20,1,2,wood,gold);
  g.save();g.globalAlpha*=1-door;
  poly(g,snow,[-30,-24,-18,-38,18,-38,30,-24,18,-28,2,-23,-14,-27]);
  stroke(g,-27,-26,23,-32,-12,7,snow,ivory);
  g.restore();
  for(i=0;i<3;i++){
    var lit=i<n,x=(i-1)*23,y=-22+(n===i+1?step*2:0);
    oval(g,x,y,5.9,7,ink);oval(g,x,y,5,5.9,lit?rose:blue);
    oval(g,x,y,2.7,5.4,lit?gold:snow);
    if(lit)oval(g,x,y,1.4,3.6,ivory);
    stroke(g,x,y+5,x,y+11,0,2.9,rose,gold);
  }
  stroke(g,-34,0,34,0,1,4,wood,gold);
}
function gifts(g,v,a,d,small){
  var w,i,s,k=v.calmN?1:out(d/.24);
  for(i=0;i<a.guards.length;i++){
    w=v.vu[a.guards[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!w.u.buffs.def)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    poly(g,ink,[-8,-3,0,-1,8,-3,6,1,0,4,-6,1]);
    poly(g,gold,[-7,-2,0,0,7,-2,0,3]);g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    for(s=-1;s<=1;s+=2)stroke(g,0,2,s*(6+4*k),-6*k,s*4,4,jade,mint);
    if(small)oval(g,0,1,2,2,ivory);
    else flower(g,0,1,k,.48+.24*sin(pi*k));
    g.restore();
  }
}
D.skfx.kind('oathgarden',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var t=v.gclk-a.at,d=v.gclk-a.mark,k=calm?1:out(t/.34),step=calm?1:out(d/.21);
  var open=a.fin?(calm?1:out(d/.36)):0;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.52)/.49);
    place(g,a.x*16+8,a.y*16+8+a.base,0,a.scale*(.78+.22*k));
    if(a.big)cottage(g,a.n,open,step,small);
    else cups(g,k,open,calm?0:t,small);
    if(a.fin&&!small)for(var i=0;i<14;i++){
      var q=ramp((d-i*.012)/.85),s=i%2?1:-1;
      place(g,s*(6+i*2+21*q+6*sin(q*7+i)),-11-(21+i%5*5)*sin(q*pi)+21*q,i+6*q,1);
      oval(g,0,0,1.6,3,i%3?pink:ivory);g.restore();
    }
    g.restore();
    gifts(g,v,a,d,small);
  }finally{g.restore();}
}});
//  문을 활짝 연 뒤에는 두 자락이 서로 바깥으로 펄럭인다.
M.solo.liubei={floor:1,delay:.06,span:1,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+27*s,p.y+2,p.x+6*s,p.y+7,s*8,3,jade,mint);
  },
  draw:function(g,p,t){
    var k=out(t*3),w=sin(t*pi);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*(14+20*k),p.y+12+4*w,0,1);g.scale(s,1);
      banner(g,0,0,.24+.28*w,.6+.26*w,rose,k);
      stroke(g,-26,0,26,-6,13,4,jade,gold);
      flower(g,11,-1,t*4,.92);g.restore();
    }
  }
};
})(DS);
