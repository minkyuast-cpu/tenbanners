// 양만춘. 안시성의 각궁은 짧게 당기고, 각성하면 봉화를 따라 금속 날개가 한 겹씩 펼쳐진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1c172d',night='#213151',stone='#51698b',sky='#93b9cd',jade='#1d887c',mint='#8dfbd8';
var wood='#85362e',wine='#811b38',red='#ed3034',flame='#ff7731',gold='#ffbf37',sun='#ffed9e',white='#f9ffff';
// 옆 칸으로 걸어도 시위가 처음 겨눈 적을 따라간다. 한 프레임에 이미 끝난 공격은 명중 사건에서 찾는다.
function aim(c){
  var q=c.V.sim.sq||[];
  for(var i=0;i<q.length;i++)if(q[i].id===c.qid&&q[i].tgt)return q[i].tgt.id;
  return null;
}
function read(c,evs,i){
  var a=c.fort,e,w;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.id===a.tid){
      if(e.t==='hit'&&e.by===a.id&&e.v>0)a.struck=true;
      if(e.t==='status'&&e.s==='mark')a.marked=true;
      if(e.t==='buff'&&e.s==='atk'&&e.p<0)a.weaken=-e.p;
      if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss=-e.v;
    }
    if(!a.big||e.t!=='buff'||e.s!=='def'||!(e.p>0))continue;
    w=c.V.vu[e.id];
    if(w&&w.u.side===c.u.side&&!w.u.veil&&!w.u.dead)a.flags.push({id:e.id,b:w.u.buffs.def});
  }
  if(a.struck)c.boom('arrow').stop(a.big?.045:.03).shake(a.big?.24:.14);
}
D.fortressBow={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],v=c.V;
    var a=c.fort={id:c.u.id,tid:aim(c),x:z[0],y:z[1],tx:c.cx,ty:c.cy,big:big,
      at:v.gclk,mark:v.gclk,stop:c.S.beats[0],n:0,fin:false,cancel:false,
      struck:false,marked:false,weaken:0,loss:0,flags:[]};
    c.readBeat=read;
    c.dim(a.stop*.83).castPose(big?gold:mint).sfx('charge');a.cast=c.v&&c.v.cast;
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
  cancel:function(c){c.fort.cancel=true;M.cancelPose(c,c.fort);}
};
function rect(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h);}
function cap(g,x,y,k){
  place(g,x,y,0,k);
  oval(g,0,0,4,4,ink);oval(g,0,0,3.2,3.2,gold);oval(g,0,0,2.3,2.3,red);
  oval(g,-.7,-.8,1.1,.9,sun);g.restore();
}
function tower(g,x,y,k,big,small){
  place(g,x,y,0,k);
  rect(g,-10,-16,20,16,ink);rect(g,-9,-15,18,14,wood);
  for(var j=-6;j<=6;j+=6){
    rect(g,j-1.8,-13,3.6,10,night);rect(g,j-1,-11,2,7,sun);
  }
  rect(g,-11,-4,22,3,big?gold:sky);
  poly(g,ink,[-18,-16,-10,-18,-5,-23,4,-23,10,-18,18,-16,13,-12,-13,-12]);
  poly(g,big?jade:stone,[-16,-16,-8,-17,-4,-21,4,-21,8,-17,16,-16,11,-14,-11,-14]);
  if(!small)for(j=-4;j<=4;j+=2)stroke(g,j,-21,j*2,-14,0,1.5,night,sky);
  stroke(g,-18,-16,18,-16,5,3,big?gold:sky,sun);
  rect(g,-7,-23,14,2,big?gold:ink);
  g.restore();
}
function beacon(g,x,y,t,k,small){
  place(g,x,y,0,k);
  var flick=sin(18*t);
  if(!small){
    g.save();g.globalAlpha*=.2;oval(g,0,-7,12,14,flame);g.restore();
  }
  poly(g,red,[-4,0,-7,-10,-3,-7,-2+flick,-19,2,-9,6,-12,4,0]);
  poly(g,gold,[-3,0,-3,-7,-1,-5,1+flick,-13,4,-3,2,0]);
  poly(g,white,[-2,0,0,-7,2,-1]);
  poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);rect(g,-6,-1,12,1.5,gold);
  g.restore();
}
function ramparts(g,big,t,open,small,calm){
  place(g,0,31+6*(1-open),0,1);g.globalAlpha*=open;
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
      tower(g,s*37,-9,.89,true,small);
      beacon(g,s*37,-31,t+s,calm?1:out((t-(s>0?.31:.1))/.24),small);
    }
  }else tower(g,-21,-8,.86,false,small);
  g.restore();
}
// 활의 두 팔은 당길 때 폭을 좁히고 놓을 때 같은 방향으로 짧게 떤다.
function horn(g,big,pull,open,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var x=5-19*pull,y=32-4*pull;
    if(big){
      for(var j=small?1:2;j>=0;j--){
        var h=ramp((open-j*.16)/.66);
        place(g,9-j*5,8+j*7,.6-j*.12-.67*h,h);
        var len=25-3*j;
        poly(g,ink,[-1,-4,len+2,-7,len-2,-1,7,5,-3,4]);
        poly(g,gold,[0,-3,len,-6,len-3,-1,6,4,-2,3]);
        poly(g,sun,[0,-3,len,-6,6,1]);
        poly(g,red,[2,2,len-6,-1,6,4]);g.restore();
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
    stroke(g,tx,ty,5-28*pull,0,0,1.8,white,sun);
    poly(g,gold,[tx-3,ty-2,tx+6,ty+2,tx-4,ty+2]);
    g.restore();
  }
  rect(g,11,-7,8,14,ink);rect(g,12,-6,6,12,big?red:jade);cap(g,15,0,1.15);
}
function arrow(g,x,k,big){
  place(g,x,0,0,k);
  rect(g,-37,-1.6,33,3.2,ink);rect(g,-37,-.65,33,1.3,big?gold:sun);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,big?red:jade,[-38,0,-41,5,-31,5,-24,0]);
    poly(g,big?gold:mint,[-41,5,-34,2,-27,2,-31,5]);
    g.restore();
  }
  poly(g,ink,[0,0,-14,-6,-11,0,-14,6]);
  poly(g,big?gold:sky,[-1,0,-12,-4,-10,0,-12,4]);
  poly(g,white,[-1,0,-12,-4,-10,0]);g.restore();
}
// 시위를 떠나는 시각만 앞당긴다. 타격이 일어나기 전에는 관통 자국이나 표식을 그리지 않는다.
function shot(g,a,v,t,d,small,calm){
  var w=v.vu[a.tid],caster=v.vu[a.id];
  if(!a.fin&&w&&(w.u.dead||w.u.veil))return;
  var x=(caster&&!a.fin?caster.x:a.x)*16+8,y=(caster&&!a.fin?caster.y:a.y)*16+8;
  var tx=(w&&!a.fin?w.x:a.tx)*16+8,ty=(w&&!a.fin?w.y:a.ty)*16+8;
  var dx=tx-x,dy=ty-y,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),big=a.big;
  var fire=a.stop-(big?.2:.116),load=calm?1:ramp(t/fire);
  var q=calm?0:a.fin?1:ramp((t-fire)/(a.stop-fire)),fold=calm||!a.fin?0:ramp((d-.14)/.49);
  var pull=calm?.86:a.fin?.15*sin(45*d)*(1-ramp(d/.17)):load*(1-out(q*4));
  var open=calm?1:out(t/(big?.23:.12));
  var k=Math.min(1,len/44),head=(5-28*load+37)*k;
  var tip=head+(len-head)*q;
  place(g,x,y,0,1);
  g.save();g.scale(dx<0?-1:1,1);
  ramparts(g,big,t,open*(1-.63*fold),small,calm);
  g.restore();
  g.rotate(ang);
  if(!a.fin){
    stroke(g,12,0,len,0,0,big?2.2:1.4,big?red:sky,sun);
  }
  if(fold<1){
    place(g,0,0,0,k*open*(1-fold));
    horn(g,big,pull,load,small);g.restore();
  }
  if(!a.fin&&open>.22){
    if(q>0){
      stroke(g,tip-54,0,tip,0,0,big?8:4,big?red:jade,white);
      if(big)for(var s=-1;s<=1;s+=2)
        stroke(g,tip-46,14*s,tip,0,s*4,6,flame,sun);
    }
    arrow(g,tip,k,big);
  }else if(a.struck&&d<.39&&!calm){
    g.save();g.globalAlpha*=1-ramp(d/.39);
    stroke(g,12,0,len,0,0,big?9:6,big?flame:jade,white);
    for(var j=0;j<(small?4:8);j++){
      var b=pi*j/4+ang,r=5+out(d/.23)*(12+4*(j%2));
      stroke(g,len+5*cos(b),5*sin(b),len+r*cos(b),r*sin(b),0,5,big?gold:mint,white);
    }
    g.restore();
  }
  g.restore();
}
D.skfx.kind('ansi_bow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    shot(g,a,v,v.calmN?0:v.gclk-a.at,v.gclk-a.mark,M.compact(v),v.calmN);
  }finally{g.restore();}
}});
D.skfx.kind('ansi_sign',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.fin)return;
  var w=v.vu[a.tid],d=v.gclk-a.mark,u=v.calmN?1:out(d/.26);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    if(w&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      if(a.marked&&w.u.st.mark){
        for(var s=-1;s<=1;s+=2){
          g.save();g.scale(s,1);g.translate(5*(1-u),0);
          poly(g,wine,[6,-6,13,0,6,6,9,0]);
          poly(g,gold,[7,-4,12,0,7,4,10,0]);g.restore();
        }
      }
      if(a.weaken&&w.u.buffs.atk&&w.u.buffs.atk.p<0){
        poly(g,red,[-6,5,0,7,6,5,0,11]);poly(g,white,[-4,5,0,6,4,5,0,8]);
      }
      if(a.loss){
        var width=a.loss*.21;
        rect(g,-width/2,10+u*2,width,2.3,wine);rect(g,-width/2,10+u*2,width,1,gold);
      }
      g.restore();
    }
    for(var i=0;i<a.flags.length;i++){
      var b=a.flags[i];w=v.vu[b.id];
      if(!w||w.u.veil||w.u.dead||w.u.buffs.def!==b.b)continue;
      place(g,w.x*16+8,w.y*16+14,0,.93);
      // 성가퀴는 방어가 실제로 오른 동안에만 동료 발밑에서 솟는다.
      for(var j=-1;j<=1;j+=2){
        rect(g,j*6-2,-2*u,4,3+2*u,night);
        rect(g,j*6-1.5,-2*u,3,1.5,gold);
        rect(g,j*6-1.5,1,3,1.5,sky);
      }
      poly(g,ink,[-6,-3,0,-1,6,-3,5,2,0,5,-5,2]);
      poly(g,mint,[-5,-2,0,0,5,-2,3,2,0,4,-3,2]);
      poly(g,gold,[-2,1,0,-3,2,1,0,3]);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.yangmanchun={floor:1,delay:.08,span:.99,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.tx,p.ty,0,1);
    for(var i=0;i<4;i++){
      g.rotate(pi*.5);
      var q=22-9*p.h;
      stroke(g,q,3,q-3,9,-2,3,p.aw?gold:mint,white);
    }
    g.restore();
  },
  // 불길이 양쪽 성가퀴를 따라 번지고, 닫히는 성문에 금빛 빗장이 걸린다.
  draw:function(g,p,t){
    var h=sin(pi*t),lock=out(t/.68);
    place(g,p.x,p.y+29,0,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var x=14-13*lock;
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
