// 양만춘. 안시성의 각궁은 짧게 당기고, 각성하면 봉화를 따라 금속 날개가 한 겹씩 펼쳐진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,rect=P.rect,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#1c172d',night='#213151',stone='#51698b',sky='#93b9cd',jade='#1d887c',mint='#8dfbd8';
var wood='#85362e',wine='#811b38',red='#ed3034',flame='#ff7731',gold='#ffbf37',sun='#ffed9e',white='#f9ffff';
var stamp=P.stamps(true);
// 표식과 약화, 성가퀴의 주인을 별도로 기억한다. 더 센 가호로 바뀌면 전에 받은 그림도 걷는다.
function plate(g,a,w,v,front,spn,pose){
  if(v.gclk-a.mark<.63)return;
  var u=!v.calmN&&pose==='hit'?1.35:1;
  place(g,0,-1,0,.72*u);
  stamp(g,'plate',-9,-5,18,11,crest);g.restore();
}
function read(c,evs,i){
  var a=c.fort,e,w;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    w=c.V.vu[e.id];
    if(e.id===a.tid){
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&(!e.series||e.series===c.qid))a.struck=true;
      if(e.t==='status'&&e.s==='mark'&&w&&M.activeStatus(c,w,evs,i,a.power)){
        a.marked=true;a.tag=w.u.st.mark;
      }
      if(e.t==='buff'&&e.s==='atk'&&e.p<0&&w&&M.lastBuff(evs,i)){
        a.weaken=-e.p;a.weak=w.u.buffs.atk;
      }
      if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss=-e.v;
    }
    if(a.big&&e.t==='buff'&&e.s==='def'&&M.bestow(c,evs,i,'def',plate))
      a.flags.push({id:e.id,b:w.u.buffs.def});
  }
  if(a.struck&&!c.V.sim.result)c.boom('arrow').stop(a.big?.08:.055).shake(a.big?.34:.23);
}
D.fortressBow={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],v=c.V,stop=c.S.beats[0];
    c.dim(stop*.84).castPose(big?gold:mint).sfx('charge');
    M.windup(c,'back',stop,2);
    var a=M.bindCast(c,'fort',read,{tid:M.castTarget(c),sim:v.sim,x:z[0],y:z[1],tx:c.cx,ty:c.cy,big:big,
      mark:v.gclk,stop:stop,n:0,fin:false,cancel:false,power:c.S.eff.find(function(e){return e.s==='mark';}).p,
      struck:false,marked:false,weaken:0,loss:0,flags:[]});
    c.fx('ansi_bow',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.08});
    c.fx('ansi_sign',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.89});
  },
  hit:function(c,last){
    var a=c.fort;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.tid=c.ids&&c.ids[0];
    if(c.v){a.x=c.v.x;a.y=c.v.y;}
    var w=c.V.vu[a.tid];
    if(w){a.tx=w.x;a.ty=w.y;}
  },
  cancel:function(c){c.fort.cancel=true;M.cancelCast(c);}
};
function cap(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'cap',-4,-4,8,8,jewel);g.restore();
}
function jewel(g){
  oval(g,0,0,4,4,ink);oval(g,0,0,3.2,3.2,gold);oval(g,0,0,2.3,2.3,red);
  oval(g,-.7,-.8,1.1,.9,sun);
}
function tower(g,x,y,k,big){
  place(g,x,y,0,k);stamp(g,big?'lit':'blue',-19,-24,38,25,roof,big);g.restore();
}
function roof(g,big){
  rect(g,-10,-16,20,16,ink);rect(g,-9,-15,18,14,wood);
  for(var j=-6;j<=6;j+=6){
    rect(g,j-1.8,-13,3.6,10,night);rect(g,j-1,-11,2,7,sun);
  }
  rect(g,-11,-4,22,3,big?gold:sky);
  poly(g,ink,[-18,-16,-10,-18,-5,-23,4,-23,10,-18,18,-16,13,-12,-13,-12]);
  poly(g,big?jade:stone,[-16,-16,-8,-17,-4,-21,4,-21,8,-17,16,-16,11,-14,-11,-14]);
  for(j=-4;j<=4;j+=2)stroke(g,j,-21,j*2,-14,0,1.5,night,sky);
  stroke(g,-18,-16,18,-16,5,3,big?gold:sky,sun);
  rect(g,-7,-23,14,2,big?gold:ink);
}
function beacon(g,x,y,t,k,small){
  place(g,x,y,0,k);
  g.scale(1,1+.1*sin(18*t));
  stamp(g,small?'fire':'flame',-13,-22,26,27,fire,small);g.restore();
}
function fire(g,small){
  if(!small){
    g.save();g.globalAlpha*=.2;oval(g,0,-7,12,14,flame);g.restore();
  }
  poly(g,red,[-4,0,-7,-10,-3,-7,-2,-19,2,-9,6,-12,4,0]);
  poly(g,gold,[-3,0,-3,-7,-1,-5,1,-13,4,-3,2,0]);
  poly(g,white,[-2,0,0,-7,2,-1]);
  poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);rect(g,-6,-1,12,1.5,gold);
}
function ramparts(g,big,t,open,small,calm){
  place(g,0,(big?39:32)+6*(1-open),0,1);g.globalAlpha*=open;
  var n=big?6:4;
  for(var j=-n;j<=n;j++){
    var x=j*7.5,b=-.2*j*j;
    rect(g,x-4,b-8,8.5,11,ink);rect(g,x-3.5,b-7,7,5,stone);
    rect(g,x-3.5,b-7,7,1.6,sky);rect(g,x-3.5,b-1,7,3,night);
    if(!(j%2)){
      rect(g,x-3,b-12,6,6,ink);rect(g,x-2,b-11,4,4,sky);
    }
  }
  if(big){
    for(var s=-1;s<=1;s+=2){
      tower(g,s*37,-9,1,true);
      beacon(g,s*37,-33,calm?0:t+s,calm?1:out((t-(s>0?.31:.1))/.24),small);
    }
  }else tower(g,-21,-8,.86,false);
  g.restore();
}
// 활을 쥔 손은 남고 시위를 잡은 손만 놓는 순간 뒤로 튄다.
function glove(g){
  poly(g,ink,[-12,-4,-6,-5,-3,-7,3,-6,5,-3,4,5,0,7,-6,6,-12,5]);
  rect(g,-11,-3,6,7,wine);rect(g,-9,-4,2,9,gold);
  poly(g,wood,[-6,-3,-3,-6,3,-5,4,-2,3,5,0,6,-5,5]);
  for(var j=-3;j<5;j+=2.4){
    rect(g,-3,j,6,1.9,'#ffbb7e');rect(g,-1,j,3,.8,sun);
  }
  poly(g,ink,[-5,-4,1,-5,3,-2,-4,1]);
  poly(g,'#ffc37e',[-5,-4,1,-4,2,-2,-4,0]);
}
function vane(g,len){
  poly(g,ink,[-1,-4,len+2,-7,len-2,-1,7,5,-3,4]);
  poly(g,gold,[0,-3,len,-6,len-3,-1,6,4,-2,3]);
  poly(g,sun,[0,-3,len,-6,6,1]);
  poly(g,red,[2,2,len-6,-1,6,4]);
}
// 활의 두 팔은 당길 때 폭을 좁히고 놓을 때 같은 방향으로 짧게 떤다.
function horn(g,big,pull,open,small,q){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var x=5-19*pull,y=32-4*pull;
    if(big&&q<1){
      for(var j=small?1:2;j>=0;j--){
        var h=ramp((open-j*.16)/.66);
        place(g,9-j*5,8+j*7,.6-j*.12-.67*h,h*(1-q));
        stamp(g,'v'+j,-4,-8,32,14,vane,25-3*j);g.restore();
      }
    }
    var tx=x+7,ty=y+4;
    g.lineCap='round';
    function bend(w,c){
      g.beginPath();g.moveTo(15,0);
      g.bezierCurveTo(17,15,5,19,x,23);
      g.quadraticCurveTo(x-6,y+1,tx,ty);
      g.lineWidth=w;g.strokeStyle=c;g.stroke();
    }
    bend(7,ink);bend(5,big?red:wood);bend(2,big?gold:mint);
    if(!small)cap(g,x,23,.82);
    stroke(g,tx,ty,3-31*pull,0,0,1.8,white,sun);
    poly(g,gold,[tx-3,ty-2,tx+6,ty+2,tx-4,ty+2]);
    g.restore();
  }
  rect(g,11,-7,8,14,ink);rect(g,12,-6,6,12,big?red:jade);cap(g,15,0,1.15);
}
function arrow(g,big){
  g.scale(1.48,big?1.16:.94);
  rect(g,-37,-1.6,33,3.2,ink);rect(g,-37,-.65,33,1.3,big?gold:sun);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,big?red:jade,[-38,0,-41,5,-31,5,-24,0]);
    poly(g,big?gold:mint,[-41,5,-34,2,-27,2,-31,5]);
    g.restore();
  }
  poly(g,ink,[0,0,-14,-6,-11,0,-14,6]);
  poly(g,big?gold:sky,[-1,0,-12,-4,-10,0,-12,4]);
  poly(g,white,[-1,0,-12,-4,-10,0]);
}
// 활은 어깨 위로 들고 시위에 걸린 꼬리부터 촉까지 같은 거리로 당긴다.
// 가까운 적에게는 화살이 발사 전에 닿지 않도록 활과 화살을 함께 줄인다.
function shot(g,a,v,t,d,small,calm){
  var w=v.vu[a.tid],caster=M.visibleCaster(v,a);
  if(!a.fin&&(!caster||w&&(w.gone||w.u.dead||w.u.veil)))return;
  var x=(a.fin?a.x:caster.x)*16+8,y=(a.fin?a.y:caster.y)*16+8;
  var tx=(w&&!a.fin?w.x:a.tx)*16+8,ty=(w&&!a.fin?w.y:a.ty)*16+5;
  var side=tx<x?-1:1,big=a.big,open=calm?1:out(t/(big?.23:.12));
  var fold=calm||!a.fin?0:ramp((d-.08)/.38);
  place(g,x,y,0,1);g.scale(side,1);
  ramparts(g,big,t,open*(1-(big?.31:.73)*fold),small,calm);
  g.restore();
  if(fold===1||!caster)return;
  var dx=tx-x+side*6,dy=ty-y+13,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
  var fire=a.stop-(big?.21:.129),load=calm?1:ramp(t/(fire*.83));
  var q=calm?0:a.fin?1:ramp((t-fire)/(a.stop-fire));
  var pull=calm?1:a.fin?.16*sin(45*d)*(1-ramp(d/.17)):load*(1-out(q*3));
  var k=Math.min(big?1.22:1.1,len/54)*open,head=(58-31*load)*k;
  var tip=Math.min(len*.995,head+(len-head)*q);
  place(g,x-side*6,y-13,ang,1);
  if(!a.fin)stroke(g,tip,0,len,0,0,big?2:1.3,big?red:sky,sun);
  place(g,0,0,0,k*(1-fold));g.globalAlpha*=1-fold;
  horn(g,big,pull,load,small,q);
  g.restore();
  if(!a.fin&&open>.16){
    if(q>0)stroke(g,-24,0,tip,0,0,big?12:7,big?flame:jade,white);
    place(g,tip,0,0,k);
    if(big&&q>0)fins(g,0,q/k);
    stamp(g,big?'gold':'steel',-62,-8,63,16,arrow,big);
    if(!calm&&load>.91&&q<.26){
      var glint=out((load-.91)/.09)*(1-q/.26);
      stroke(g,-1,-9,-1,9,0,3*glint,sun,white);
      stroke(g,-7,0,5,0,0,2*glint,sun,white);
    }
    g.restore();
  }
  place(g,0,0,0,k*(1-fold));g.globalAlpha*=1-fold;
  if(side<0)g.scale(1,-1);
  place(g,13,5,0,.94);g.scale(-1,1);stamp(g,'glove',-13,-8,19,16,glove);g.restore();
  if(q<.7){
    place(g,3-31*load-10*out(q*2),5+6*q,.22*q,1.13);
    g.globalAlpha*=1-ramp(q/.7);stamp(g,'glove',-13,-8,19,16,glove);g.restore();
  }
  g.restore();
  g.restore();
}
// 맞은 자리에서 여덟 갈래로 갈라진 빛. 깃의 뿌리는 곧 비워 적과 표식이 보이게 한다.
function rays(g,big){
  for(var i=0;i<8;i++){
    g.rotate(pi/4);
    var r=i%2?25:44;
    poly(g,big?gold:mint,[1,0,11,-3,r,0,11,3]);
    poly(g,white,[1,0,11,-2,r,0,11,1]);
  }
}
// 양쪽 봉화가 모인 한 발은 금속 깃 세 쌍을 활에서 떼어 맞은 곳 양옆으로 편다.
function fins(g,z,k){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var j=0;j<3;j++){
      var q=out((z-j*.042)*2.4);
      place(g,-3-3*j-6*q,4+12*q-j*1.7,pi-.14-q*(1.27-.47*j),k*(.47+.82*q)*(1-.11*j));
      stamp(g,'v'+j,-4,-8,32,14,vane,25-3*j);g.restore();
    }
    g.restore();
  }
}
function impact(g,a,d,calm){
  var tx=a.tx*16+8,ty=a.ty*16+5,dx=(a.tx-a.x)*16,dy=(a.ty-a.y)*16;
  var side=dx<0?-1:1,len=Math.hypot(dx+side*6,dy+10),big=a.big;
  var z=calm?.48:d/(big?.66:.53),u=out(z*2.6),bright=big?gold:mint;
  if(z>=1)return;
  place(g,tx,ty,Math.atan2(dy+10,dx+side*6),1);
  g.globalAlpha*=1-ramp((z-.34)/.66);
  var alpha=g.globalAlpha;
  g.globalAlpha*=.32;
  oval(g,0,0,11+26*u,11+26*u,bright);
  stroke(g,-len,0,0,0,0,big?21:15,bright,white);
  g.globalAlpha=alpha;
  stroke(g,-len,0,0,0,0,big?9:6,big?flame:jade,white);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-len,1,0,1,11+16*u,3,bright,white);
    g.restore();
  }
  if(big)fins(g,z,1);
  place(g,0,0,.18,(big?1.19:1)*(.52+.59*u));
  g.globalAlpha*=1-ramp((z-.14)/.55);
  stamp(g,big?'sun':'star',-45,-45,90,90,rays,big);
  oval(g,0,0,11-8*u,11-8*u,white);
  g.restore();g.restore();
}
function crest(g){
  for(var j=-1;j<=1;j+=2){
    rect(g,j*6-2,-3,4,6,night);rect(g,j*6-1.5,-3,3,2,gold);rect(g,j*6-1.5,1,3,1.5,sky);
  }
  poly(g,ink,[-6,-3,0,-1,6,-3,5,2,0,5,-5,2]);
  poly(g,mint,[-5,-2,0,0,5,-2,3,2,0,4,-3,2]);
  poly(g,gold,[-2,1,0,-3,2,1,0,3]);
}
D.skfx.kind('ansi_bow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    shot(g,a,v,v.calmN?0:v.gclk-a.at,v.gclk-a.mark,M.compactCast(v),v.calmN);
  }finally{g.restore();}
}});
D.skfx.kind('ansi_sign',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.fin||v.sim.result)return;
  var w=v.vu[a.tid],d=v.gclk-a.mark,u=v.calmN?1:out(d/.26);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    if(a.struck&&d<.66&&(!w||!w.u.veil))impact(g,a,d,v.calmN);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      if(a.marked&&w.u.st.mark===a.tag&&a.tag.t>0){
        for(var s=-1;s<=1;s+=2){
          g.save();g.scale(s,1);g.translate(5*(1-u),0);
          poly(g,wine,[6,-6,13,0,6,6,9,0]);
          poly(g,gold,[7,-4,12,0,7,4,10,0]);g.restore();
        }
      }
      if(a.weak&&a.weak.t>0&&w.u.buffs.atk===a.weak&&a.weak.p===-a.weaken){
        poly(g,red,[-6,5,0,7,6,5,0,11]);poly(g,white,[-4,5,0,6,4,5,0,8]);
      }
      if(a.loss){
        var width=a.loss*.21;
        rect(g,-width/2,10+u*2,width,2.3,wine);rect(g,-width/2,10+u*2,width,1,gold);
      }
      g.restore();
    }
    if(d<.63)for(var i=0;i<a.flags.length;i++){
      w=v.vu[a.flags[i].id];
      var r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      place(g,w.x*16+8,w.y*16+17-3*u,0,.72+.33*sin(pi*u));
      stamp(g,'plate',-9,-5,18,11,crest);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.yangmanchun={floor:1,delay:.08,span:.99,
  scene:function(g,p){
    if(p.landed||p.fort&&(p.fort.cancel||p.fort.sim.result))return;
    place(g,p.tx,p.ty,0,1);
    for(var i=0;i<4;i++){
      g.rotate(pi*.5);
      var q=22-9*p.h;
      stroke(g,q,3,q-3,9,-2,3,p.aw?gold:mint,white);
    }
    g.restore();
  },
  // 불길이 양쪽 성가퀴를 따라 번지고, 닫히는 성문에 금빛 빗장이 걸린다.
  draw:function(g,p,t,v){
    if(v.sim.result||p.fort&&p.fort.cancel)return;
    var h=sin(pi*t),lock=out(t/.68);
    place(g,p.x,p.y+42,0,1.11);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var x=16-15*lock;
      rect(g,x,-14,12,15,ink);rect(g,x+1,-13,10,13,wood);
      for(var j=0;j<3;j++)rect(g,x+1+4*j,-12,2,11,red);
      stroke(g,x+1,-7,x+12,-7,0,3,wood,gold);
      stroke(g,8,0,55,-23,15,8*h,jade,mint);
      for(j=1;j<=5;j++){
        var q=out((t-j*.087)/.32),u=12+j*8;
        place(g,u,-.74*j*j,0,q);
        rect(g,-4,-3,9,6,night);rect(g,-3,-6,6,6,stone);
        rect(g,-3,-6,6,2,gold);
        if(j===5)beacon(g,0,-7,t,.89*h,false);
        g.restore();
      }
      g.restore();
    }
    rect(g,-13*lock,-8,26*lock,3,gold);cap(g,0,-6,lock);g.restore();
  }
};
})(DS);
