// 곽재우. 한 번에 뽑는 환도와 세 방향에서 갈라져 나오는 비단. 남은 회피만큼 매듭을 단다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17172c',navy='#2d3863',wine='#730e30',red='#e71830',hot='#ff5e33';
var bronze='#9e441f',gold='#ffb62f',cream='#ffefac',white='#fffaf5',edge='#a3edff';
// 회피와 반격은 서로 다른 판정이다. 멀리서 날아온 공격은 피해도 되치지 않는다.
function read(c,evs,i){
  var a=c.tide,w=c.v,e;
  if(!a.fin||!w||!w.u._wDg||w.u.dead)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiMark'||e.id!==c.u.id||e.k!=='dodge'||e.ids.indexOf(c.u.id)<0)continue;
    var b=a.guard=w.u._wDg;
    // 회피는 12~14초 동안 유지되는 상태다. 베기 연출이 끝나도 그림 조각을 붙잡지 않는다.
    if(b.n>0&&b.t>c.V.sim.t)w.redTide={guard:b,left:b.n};
    break;
  }
}
D.redTide={
  start:function(c,big){
    var a=c.tide={big:big,id:c.u.id,x:c.ux,y:c.uy,face:c.u.face<0?-1:1,at:c.V.gclk,
      mark:c.V.gclk,n:0,fin:false,cancel:false,hits:[],guard:null};
    c.readBeat=read;
    c.dim(big?.41:.23).castPose(hot).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('gwakjaeu_silk',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.19});
  },
  slash:function(c,last){
    var a=c.tide;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y});
    },12);
    if(!a.hits.length)return;
    c.boom(a.big&&last?'yoruCut':a.n===2?'soroCut':'slash');
    if(last)c.shake(a.big?.22:.14).stop(a.big?.047:.028);
  },
  cancel:function(c){
    var a=c.tide;a.cancel=true;
    M.cancelPose(c,a);
  },
  dodge:function(v,evs,i){
    var e=evs[i],w=v.vu[e.id],p=w.redTide,b=p.guard;
    if(w.u._wDg!==b||b.t<=v.sim.t||w.u.dead||b.n>=p.left)return;
    var used=p.left-b.n,q=v.vu[e.by],h=evs[i+1];
    p.left=b.n;
    // 한꺼번에 여러 번 피했거나 일반 빗나감과 겹치면 어느 공격인지 단정하지 않는다.
    if(used!==1||!q||q.u.side===w.u.side||q.u.veil)return;
    for(var j=i+1;j<evs.length;j++)if(evs[j].t==='miss'&&evs[j].id===e.id)return;
    var back=b.ctr&&h&&h.t==='hit'&&h.by===e.id&&h.id===e.by&&h.v>0&&!h.series&&
      Math.abs(q.u.x-w.u.x)+Math.abs(q.u.y-w.u.y)<=2;
    p.turn={at:v.gclk,x:w.x,y:w.y,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16,back:!!back};
  }
};
function jewel(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-4,4,0,0,4,-4,0]);poly(g,gold,[0,-3.2,3.2,0,0,3.2,-3.2,0]);
  poly(g,white,[0,-3.1,0,2,-3.1,0]);poly(g,red,[0,-2,2,0,0,2,-2,0]);
  g.restore();
}
// 회피를 다 쓰면 마지막 되치기의 칼끝만 잠깐 남긴다. 새 회피가 걸리면 이전 표시는 즉시 거둔다.
D.redTide.active=function(v,w){
  var p=w.redTide,b=p.guard;
  if(w.gone||w.u.dead||w.u._wDg!==b||v.sim.t>=b.t)return false;
  return b.n>0||!!(p.turn&&!v.calmN&&v.gclk-p.turn.at<.31);
};
D.redTide.draw=function(g,v,w){
  if(w.u.veil||!v.onScreen(w.x,w.y))return;
  var p=w.redTide,b=p.guard,t=p.turn,d=t?v.gclk-t.at:1;
  g.save();
  try{
    for(var i=0;i<b.n;i++)jewel(g,w.x*16+8+(i-(b.n-1)/2)*4.5,w.y*16+14,.69);
    if(!t||d>=.31||v.calmN)return;
    var h=out(d/.31),r=Math.hypot(t.dx,t.dy);
    place(g,t.x*16+8,t.y*16+8,Math.atan2(t.dy,t.dx),1);
    g.globalAlpha*=1-h*h;
    stroke(g,-5,1,-3,10+12*h,-9,6,red,cream);
    if(t.back){
      stroke(g,0,2,r,1,8,5,wine,hot);
      stroke(g,r-5,9,r+6,-7,3,4,gold,white);
    }
    g.restore();
  }finally{g.restore();}
};
// 칼집과 환도는 같은 곡선을 따라 포개진다. 끝 쇠와 칼등이 서로 다른 빛을 받는다.
function saber(g,small){
  poly(g,ink,[-2,-3,31,-4,47,-10,43,-4,33,0,9,3,-2,3]);
  poly(g,edge,[-1,-2,31,-3,45,-8,41,-4,29,0,-1,2]);
  poly(g,white,[-1,0,31,-1,45,-8,41,-4,30,0,-1,2]);
  poly(g,navy,[0,-2,32,-3,39,-5,31,-2,0,-.6]);
  poly(g,ink,[-22,-3,-1,-3,-1,3,-22,3]);
  g.fillStyle=wine;g.fillRect(-20,-2,19,4);
  if(!small)for(var j=-16;j<=-5;j+=4)poly(g,gold,[j,-2,j+2,0,j,2,j-2,0]);
  oval(g,-20,0,2.1,3.2,gold);oval(g,-20,0,1.1,1.8,red);
  oval(g,0,0,3.3,8.6,ink);oval(g,0,0,2.2,7,gold);oval(g,0,0,1,4,cream);
}
function sheath(g){
  poly(g,ink,[-1,-5,34,-6,49,-10,48,-2,30,3,-1,5]);
  poly(g,wine,[1,-4,32,-5,48,-9,46,-3,28,1,1,4]);
  poly(g,red,[1,-4,32,-5,48,-9,43,-6,29,-3,1,-1]);
  poly(g,gold,[40,-7,49,-10,48,-2,42,-.4]);
  g.fillStyle=gold;g.fillRect(0,-5,4,10);
  jewel(g,12,-.6,1.1);
}
// 굽어 흐르는 비단을 여러 조각으로 이어 바깥 금실과 안감의 꺾임을 함께 그린다.
function silk(g,x,y,dx,dy,b,w,phase,small){
  var count=small?7:14,px=x,py=y,ax=x,ay=y,bx=x,by=y;
  for(var i=1;i<=count;i++){
    var q=i/count,z=sin(pi*q),wave=sin(q*8+phase);
    var u=x+dx*q+6*z*wave,r=y+dy*q+b*z+4*q*wave;
    var h=w*(.32+.77*z)*(.86+.14*wave),nx=u-(r-py)*.17,ny=r+h;
    var lx=u+(r-py)*.17,ly=r-h;
    poly(g,wine,[ax,ay,bx,by,nx,ny,lx,ly]);
    poly(g,red,[ax,ay,lx,ly,u,r+2,px,py+2]);
    poly(g,hot,[ax,ay,lx,ly,lx,ly+h*.3,ax,ay+h*.3]);
    if(!small)poly(g,gold,[bx,by,nx,ny,nx,ny-1.35,bx,by-1.35]);
    px=u;py=r;ax=lx;ay=ly;bx=nx;by=ny;
  }
  poly(g,red,[ax,ay,ax+dx*.18,ay+4,px,py,bx+dx*.11,by+6,bx,by]);
}
function badge(g,x,y,t,k,small){
  place(g,x,y,t*.18,k);
  if(!small){
    stroke(g,-2,0,-6+t*3,10,-1,5,wine,red);
    stroke(g,1,0,2+t*3,11,3,5,red,gold);
  }
  jewel(g,0,0,1.47);g.restore();
}
function basic(g,a,t,d,calm,small){
  var u=calm?.86:a.n?out(d/.27):0,fold=calm?0:ramp((d-.46)/.56);
  var open=(1-fold)*(.38+.62*u),x=7+29*open,y=23+3*u;
  var angle=-.12-.19*open,wind=calm?0:sin(t*9);
  // 거둘 때 칼끝을 칼집 입구에 먼저 맞춰 넣는다. 손잡이와 매듭만 마지막까지 남는다.
  var lock=ramp((fold-.08)/.46),reach=61*open;
  var grip=x-reach*(1-lock+lock*cos(angle)),gy=y-4*open*(1-lock)-reach*lock*sin(angle);
  var tilt=calm?-.6:angle-.74*(1-u)+.37*u*(1-lock);
  if(open>.06){
    silk(g,x,y,35*open,-26*open,-8*open,8*open,wind,small);
    silk(g,grip,gy,-37*open,-42*open,10*open,11*open,t*11,small);
  }
  place(g,grip,gy,tilt,.92-.17*lock);
  saber(g,small);g.restore();
  place(g,x,y,angle,.75);
  sheath(g);g.restore();
  if(a.n&&!calm&&a.hits.length&&d<.38){
    g.save();g.globalAlpha*=1-ramp(d/.38);
    stroke(g,-51,22,62,-20,43,18,red,gold);
    stroke(g,-45,25,59,-17,40,8,edge,white);
    g.restore();
  }
}
function split(g,a,t,d,calm,small){
  var n=a.n,fold=calm||!a.fin?0:ramp((d-.34)/.65),spread=calm?1:out(t/.21);
  var final=a.fin?(calm?1:out(d/.28)):0;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var i=s<0?1:2,cut=n===i,pass=n>=i;
    var u=calm?1:cut?out(d/.18):pass?1:0;
    var arm=(.56+.44*spread)*(1-.82*fold),wind=calm?0:sin(t*11+s);
    var x=(57-14*u+4*final)*arm,y=-11+25*arm+4*wind;
    silk(g,7,16,51*arm,(8-32*final)*arm,8+wind*2,10*arm,t*8+s,small);
    silk(g,4,22,59*arm,(-7-40*final)*arm,-12,9*arm,t*7-s,small);
    if(!small)stroke(g,0,21,75*arm,15-44*final,18,3,hot,cream);
    place(g,x,y,-1.36-.65*u+.43*final,.87*(1-fold));
    saber(g,small);g.restore();
    if(!calm&&a.hits.length&&cut){
      g.save();g.globalAlpha*=1-ramp(d/.205);
      stroke(g,56,32,-49,-18,13,19,wine,red);
      stroke(g,56,29,-49,-18,16,8,cream,white);
      g.restore();
    }
    g.restore();
  }
  if(n===2||a.fin){
    var show=calm?1:a.fin?(1-final):out(d/.15);
    if(show>0){
      place(g,0,-32-28*(1-show),pi*.5,.96*show);
      saber(g,small);g.restore();
    }
  }
  if(a.fin&&!calm&&d<.33&&a.hits.length){
    g.save();g.globalAlpha*=1-ramp(d/.33);
    for(s=-1;s<=1;s+=2){
      stroke(g,0,-49,s*59,25,-31*s,18,wine,red);
      stroke(g,1,-42,s*54,25,-28*s,6,cream,white);
    }
    g.restore();
  }
}
// 붉은 매듭은 회피가 남아 있는 동안만 보인다. 적이 떠난 자리에 한 번 더 베는 자국을 내지 않는다.
function seals(g,a,v,t,d,small,calm){
  var b=a.guard,w=v.vu[a.id];
  if(!b||!w||w.u._wDg!==b||b.t<=v.sim.t||!b.n)return;
  var open=calm?1:out(d/.24),fold=calm?0:ramp((d-.68)/.4);
  var h=(a.big?4:3),k=open*(1-fold);
  for(var j=0;j<b.n;j++){
    var x=(j-(h-1)*.5)*24*k,y=8+(20-3*Math.abs(j-(h-1)*.5))*k,wind=calm?0:sin(t*12+j);
    badge(g,x,y,wind,k,small);
  }
}
D.skfx.kind('gwakjaeu_silk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];
  if(a.cancel||!w||w.gone||w.u.veil)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.79)/.21);
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.face,1);
    if(a.big)split(g,a,t,d,calm,small);
    else basic(g,a,t,d,calm,small);
    seals(g,a,v,t,d,small,calm);
    g.restore();
    if(!a.n||d>.24)return;
    var q=calm?.55:out(d/.24),angle=a.big?(a.n===1?.69:a.n===2?-.69:1.52):-.44;
    g.globalAlpha*=1-q*q;
    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      place(g,h.x*16+8,h.y*16+9,angle*a.face,1);
      stroke(g,-11-q*6,0,11+q*6,0,1,6,red,cream);
      stroke(g,-10,-1,12,-1,1,2,edge,white);
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.gwakjaeu={floor:1,delay:.04,span:1.05,
  scene:function(g,p){
    if(p.landed)return;
    var held=p.aw?1-Math.abs(p.h*2-1):1-p.h;
    for(var s=-1;s<=1;s+=2){
      var x=p.x+s*55;
      stroke(g,x,p.y+23,x+s*8,p.y-10-22*held,-17*s,5,red,cream);
    }
  },
  // 펴졌던 옷자락의 금실을 양쪽에서 걷어 한 쌍의 고리로 묶는다.
  draw:function(g,p,t){
    var h=sin(pi*t),k=ramp((t-.54)/.46),loop=out(t/.69);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y+17,0,1);g.scale(s,1);
      var x=0,y=2,r=(1-k*.8),count=22;
      for(var j=1;j<=count;j++){
        var q=j/count,theta=pi*q*2*loop;
        var u=(29-29*cos(theta)+9*sin(theta))*r;
        var w=(3-23*sin(theta)-14*(1-cos(theta)))*r;
        stroke(g,x,y,u,w,0,6*h,bronze,red);
        stroke(g,x,y-1,u,w-1,0,2.2*h,gold,cream);
        if(j%4===0)jewel(g,u,w,h*.78);
        x=u;y=w;
      }
      stroke(g,0,0,45*(1-k),12,11,10*h,wine,hot);
      g.restore();
    }
    jewel(g,p.x,p.y+16,1.42*h);
  }
};
})(DS);
