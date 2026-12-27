// 안용복. 흰 돛은 세 번 노 저어 그물을 걷고 붉은 돛은 두 바위섬 앞 큰 너울을 탄다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#172039',deep='#083365',sea='#086dab',teal='#0cafbc',ice='#87f6fc',snow='#f1ffff';
var wood='#9b4728',wine='#731e36',red='#e83526',gold='#ffbd32',sun='#ffeb97',cream='#fff7d3';
// 노를 젓는 시간은 연속 타격의 두 조각 사이에서 구한다. 파열과 밀림은 실제 사건에만 붙인다.
function schedule(s){
  var times=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,bi:i,sub:j,at:s.beats});
    times.push(part?part.at:s.beats[i]);
  }
  return times;
}
function read(c,evs,i){
  var a=c.wake,e,w,h;
  if(!a.fin)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='knock'&&e.t!=='status'&&e.t!=='gauge')continue;
    for(var j=0;j<a.hits.length;j++){
      h=a.hits[j];
      if(h.id!==e.id)continue;
      if(e.t==='status'&&e.s==='wet')h.wet=true;
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)h.loss=-e.v;
      if(e.t==='knock'&&!e.pull){
        // 갈 수 없는 칸과 큰 적은 물살이 밀고 나가지 않는다. 이동 중이면 앞서 정한 도착 칸부터 센다.
        w=c.V.vu[h.id];h.dx=e.x-w.tx;h.dy=e.y-w.ty;
      }
    }
  }
}
D.islandWake={
  start:function(c,big){
    var start=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||start,x=end[0]-start[0],y=end[1]-start[1];
    var len=Math.hypot(x,y),v=c.V;
    var a=c.wake={big:big,x:start[0],y:start[1],dx:len?x/len:c.dx,dy:len?y/len:c.dy,
      len:len*16,plan:schedule(c.S),at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,hits:[]};
    c.readBeat=read;
    c.dim(big?.45:.32).castPose(big?gold:ice).sfx('water');
    a.cast=c.v&&c.v.cast;
    c.fx('anyongbok_wake',{x:a.x,y:a.y,x1:end[0],y1:end[1],dur:a.plan[a.plan.length-1]+1.09,a:a});
  },
  hit:function(c,last){
    var a=c.wake;a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16,dx:0,dy:0,wet:false,loss:0});
    },12);
    if(!a.hits.length)return;
    if(a.n%2)c.sfx('water');
    if(last)c.boom('quakeHit').shake(a.big?.23:.15).stop(a.big?.05:.03);
  },
  cancel:function(c){
    var a=c.wake;a.cancel=true;
    M.cancelPose(c,a);
  }
};
// 돛대 곁의 활대는 돛폭이 펴질 때 같은 간격으로 벌어진다.
function sail(g,x,y,k,big,wind,open,small){
  place(g,x,y,0,k);
  g.fillStyle=ink;g.fillRect(-1,-34,2.3,34);
  g.fillStyle=gold;g.fillRect(-.6,-33,.7,32);
  poly(g,red,[0,-33,-14,-34+wind,-10,-31+wind,-15,-29+wind,0,-29]);
  poly(g,gold,[0,-33,-14,-34+wind,-5,-32,0,-32]);
  var h=6+17*open;
  g.translate(0,-5-h);
  for(var i=0;i<4;i++){
    var u=h*i/4,v=h*(i+1)/4,l=11+sin(pi*i/4)*5,r=11+sin(pi*(i+1)/4)*5;
    poly(g,ink,[-5,u,l+1,u,r+1,v+1,-5,v+2]);
    poly(g,big?red:cream,[-4,u+1,l,u+1,r,v,-4,v+1]);
    poly(g,big?wine:gold,[l-3,u+1,l,u+1,r,v,r-3,v]);
    if(!small)poly(g,big?gold:wood,[-5,u,l+2,u,l+2,u+.9,-5,u+.9]);
  }
  g.restore();
}
function skiff(g,big,t,oar,open,small){
  var wind=2*sin(t*13);
  if(big)sail(g,-13,-2,.68,true,-wind,open,small);
  sail(g,big?0:-4,-2,1,big,wind,open,small);
  stroke(g,-3,-28,-18,-4,1,1.5,wood,sun);
  stroke(g,big?1:-3,-28,21,-5,-1,1.4,wood,cream);
  poly(g,ink,[-24,-8,-15,-5,14,-6,26,-13,24,-3,16,6,-16,6,-23,-1]);
  poly(g,wood,[-22,-6,-15,-4,15,-5,24,-10,21,-2,16,4,-15,4]);
  poly(g,big?red:teal,[-21,-5,15,-5,24,-10,21,-5,15,-2,-18,-2]);
  poly(g,sun,[-23,-7,15,-6,25,-12,24,-10,15,-4,-22,-5]);
  poly(g,gold,[-17,0,18,-1,16,1,-15,2]);
  oval(g,19,-5,1.9,1.8,cream);oval(g,19,-5,.88,.83,ink);
  if(!small)for(var j=-13;j<=9;j+=5)oval(g,j,-3,1,1,ink);
  place(g,-11,-4,oar,1);
  g.fillStyle=ink;g.fillRect(-1,-8,2,21);
  g.fillStyle=gold;g.fillRect(-1,-8,1.2,21);
  poly(g,wood,[-1,9,2,9,3,17,-3,17]);
  poly(g,sun,[-1,9,0,9,-1,16,-2,16]);
  g.restore();
  stroke(g,-30,5,23,2,4,5,teal,snow);
}
// 두 섬은 서로 다른 절리와 턱을 갖는다. 수면에 닿는 면은 파란 반사광으로 깎는다.
function cliff(g,x,y,k,side,small){
  place(g,x,y,0,k);g.scale(side,1);
  poly(g,ink,[-22,1,-19,-9,-14,-15,-12,-13,-8,-24,-3,-31,2,-29,8,-17,14,-15,19,-7,22,1]);
  poly(g,'#335077',[-20,0,-14,-13,-9,-9,-6,-24,-3,-29,0,-26,5,-7,11,-13,19,-1]);
  poly(g,'#759899',[-6,-24,-2,-30,2,-27,6,-16,11,-14,18,-3,9,-8,5,-4,0,-17,-2,-9]);
  poly(g,'#87b752',[-18,-9,-14,-15,-11,-14,-8,-23,-3,-31,2,-29,7,-19,3,-20,1,-24,-3,-20,-7,-14,-12,-11]);
  poly(g,sun,[-6,-25,-3,-31,2,-29,5,-22,1,-27,-3,-26]);
  if(!small){
    poly(g,ice,[8,-15,12,-14,18,-4,12,-10,10,-10]);
    for(var i=0;i<4;i++)stroke(g,-13+i*6,-2,-12+i*5,-9-6*sin(i),2,2,ink,teal);
  }
  stroke(g,-27,0,26,0,3,6,sea,ice);
  stroke(g,-22,4,15,3,1,2.5,ice,snow);
  g.restore();
}
function islands(g,a,t,d,small,calm){
  var rise=calm?1:out(t/.35),drift=calm?0:sin(t*3),k=a.fin&&!calm?1-ramp((d-.6)/.47):1;
  var x=a.dx*a.len*.59,y=a.dy*a.len*.59-12,sky=y-15-rise*10;
  place(g,x,y,0,k);
  oval(g,0,sky-y,16,16,gold);oval(g,0,sky-y+1,15,15,'#fc6a2e');
  for(var j=0;j<4;j++)stroke(g,-22+j*3,sky-y+j*3,21-j*2,sky-y+j*3,0,1.5+j*.5,gold,cream);
  stroke(g,-49,0,50,0,-5,12,deep,sea);
  stroke(g,-44,3,45,2,3,4,teal,ice);
  cliff(g,-19,0,.76*rise,-1,small);
  cliff(g,18,1,.97*rise,1,small);
  for(j=0;j<3;j++)stroke(g,-8+j,-4+4*j,6+drift*3,-4+4*j,2,3,gold,sun);
  g.restore();
}
// 파도 한 겹을 안으로 말아 넣고, 짧은 흰 포말은 봉우리에서만 떼어 낸다.
function breaker(g,x,y,k,wind,small){
  place(g,x,y,0,k);
  g.beginPath();g.moveTo(-32,3);
  g.bezierCurveTo(-10,1,-9,-21,5,-21);
  g.bezierCurveTo(19,-23,24,-12,17,-8);
  g.bezierCurveTo(17,-17,5,-17,8,-8);
  g.quadraticCurveTo(10,0,23,2);
  g.quadraticCurveTo(0,10,-32,3);
  g.fillStyle=deep;g.fill();
  stroke(g,-32,3,11,-18,-9,13,sea,teal);
  stroke(g,-22,5,4,-15,-2,5,teal,ice);
  stroke(g,-17,5,3,-11,2,2,ice,snow);
  g.beginPath();g.moveTo(-21,-2);
  g.bezierCurveTo(-9,-9,-8,-24,7,-24);
  g.quadraticCurveTo(21,-24,21,-11);
  g.lineTo(16,-15);g.lineTo(17,-10);
  g.quadraticCurveTo(13,-17,6,-14);g.lineTo(8,-18);
  g.quadraticCurveTo(1,-17,-7,-9);g.lineTo(-6,-13);
  g.closePath();g.fillStyle=ice;g.fill();
  stroke(g,-12,-12,21,-14,-19,6,snow,snow);
  if(!small)for(var j=0;j<8;j++){
    var r=.68+j*.29;
    oval(g,6-15*cos(r),-11-(13+wind*sin(j*4))*sin(r),2.6-j*.13,1.95,snow);
    oval(g,9-18*cos(r),-11-(17+wind*cos(j))*sin(r),1.2,1.1,ice);
  }
  g.restore();
}
// 그물의 양쪽 줄은 한 끝을 고깃배에 매고 끝의 뜸을 당길수록 그물코가 접힌다.
function net(g,x,y,k,small){
  place(g,x,y,0,k);
  stroke(g,0,0,-44,5,9,2,wood,sun);
  stroke(g,0,0,-44,-10,-4,2,wood,sun);
  for(var i=0;i<5;i++){
    var u=i/5,v=u+.2;
    if(!small){
      stroke(g,-45*u,9*u,-45*v,-10*v,1,1.1,cream,sun);
      stroke(g,-45*u,-10*u,-45*v,9*v,-1,1.1,cream,sun);
    }
    oval(g,-44*v,-10*v,1.9,1.9,red);oval(g,-44*v,-10*v-.6,1.6,.9,cream);
  }
  g.restore();
}
function crossing(g,a,t,d,small,calm){
  var big=a.big,n=a.n,plan=a.plan,last=plan.length-1,stop=plan[last];
  var next=n>last?stop:plan[n],start=n?plan[n-1]:0;
  var h=calm?.6:a.fin?1:ramp((t-start)/(next-start));
  var oar=calm?0:sin(pi*(n+h)),close=a.fin&&!calm?ramp((d-.18)/.64):0;
  var swell=calm?0:a.fin?1-ramp(d/.52):sin(pi*h);
  var run=calm?.54:big?ramp((t-plan[last-2])/(stop-plan[last-2])):out(t/stop);
  var length=a.len,bow=big?length*(.21+.57*run):length*(.05+.75*run),s;
  var surge=big?(n<last-1?.54:1):.73;
  var dir=a.dx<0?-1:1;
  // 전진하는 줄은 조준한 칸에 고정한다. 여진 중 배 주인이 걸어가도 물결은 꺾이지 않는다.
  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  g.globalAlpha*=1-close*.83;
  stroke(g,-6,0,length+6,0,2,28,deep,sea);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var lift=big?28+11*swell:22+8*swell;
    stroke(g,-11,1,length+7,4,lift,15,sea,teal);
    stroke(g,-1,6,length+9,4,lift,5,teal,ice);
    stroke(g,-1,1,length,1,lift*.62,2,ice,snow);
    var crest=calm?.7:((n%2)+h)*.5;
    if(big)crest=calm?.64:h;
    var front=length*(.12+.83*crest),height=9+4*swell;
    if(big||s<0){
      var wave=big&&n>=last-1?1.06:big?.68:.58;
      breaker(g,front,height*.7,wave*(1-.8*close),oar*2,small);
    }
    if(!small){
      for(var j=0;j<7;j++){
        var m=(j/7+.2*t)%1,dx=m*length,dy=12+7*sin(pi*m)+2*sin(m*19+t*8);
        stroke(g,dx-8,dy-2,dx+5,dy,2,2,ice,snow);
      }
    }
    g.restore();
  }
  g.restore();
  if(close>=1)return;
  var u=big?out((t-plan[last-2]+.18)/.33):out(t/.19);
  if(calm)u=1;
  if(u<=0)return;
  var py=27-4*swell+2*oar;
  var boatX=bow*a.dx-a.dy*py,boatY=bow*a.dy+a.dx*dir*py;
  place(g,boatX,boatY,0,1);
  g.globalAlpha*=u*(1-close);
  g.scale(dir,1);
  if(!big)net(g,-14,1,(.34+.58*run)*(1-close),small);
  breaker(g,9,5,surge*(.82+.18*swell),oar*2,small);
  place(g,0,-1-surge*4,-.16*swell+.09*oar,big?.88:.76);
  skiff(g,big,t,-.45+oar*.68,(.28+.72*u)*(1-close),small);
  g.restore();
  stroke(g,-26,3,24,4,6,5,teal,snow);
  g.restore();
}
function touches(g,a,d,v,calm,small){
  var q=calm?.3:out(d/(a.fin?.36:.18)),s=a.n%2?1:-1;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],w=v.vu[h.id];
    if(!w||w.u.veil)continue;
    var x=h.x,y=h.y+6;
    if(a.fin&&(h.dx||h.dy)){
      var dx=(w.x-a.x)*16-x,dy=(w.y-a.y)*16+6-y;
      if(!calm&&d<.43){
        stroke(g,x,y,x+dx,y+dy,2,8,sea,teal);
        stroke(g,x,y+2,x+dx,y+dy,3,3,ice,snow);
      }
      x+=dx;y+=dy;
    }
    if(q<1){
      place(g,x,y,0,1);g.scale(s,1);
      g.globalAlpha*=1-q*q;
      stroke(g,-6,2,8,-6-9*q,-6,7,ice,snow);
      stroke(g,-3,3,10,-2-6*q,3,5,teal,ice);
      if(!small)oval(g,6+4*q,-8-14*q,1.6,2.1,snow);
      g.restore();
    }
    if(h.wet){
      stroke(g,x-8,y,x+9,y,6,4,teal,snow);
      poly(g,ice,[x,y+1,x+2.7,y+5,x,y+8,x-2.7,y+5]);
    }
    if(h.loss){
      var drop=calm?2:out(d/.47)*8;
      for(var j=0;j<Math.ceil(h.loss/20);j++){
        var b=y+drop+3*j;
        poly(g,gold,[x+2,b,x+6,b+1,x+10,b,x+6,b+4]);
      }
    }
  }
}
D.skfx.kind('anyongbok_wake',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.len)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((f-.82)/.18);
    if(a.big)islands(g,a,t,d,small,calm);
    crossing(g,a,t,d,small,calm);
    touches(g,a,d,v,calm,small);
  }finally{g.restore();}
}});
M.solo.anyongbok={floor:1,delay:.05,span:1.03,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,z=Math.hypot(dx,dy);
    if(!z)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    var skim=(p.h*p.count)%1;
    for(var i=-1;i<=1;i+=2){
      var b=15+3*sin(pi*skim);
      stroke(g,z*skim-9,b*i,z*skim+6,i*(b-1),3*i,2.6,p.aw?gold:ice,snow);
    }
    g.restore();
  },
  // 마지막 밀침 뒤에 갈매기 셋이 바위섬 사이에서 벌어져 석양을 돌아 나간다.
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y;
    var r=sin(pi*t),side=dx<0?-1:1;
    place(g,x+.59*dx,y+.59*dy-15,0,1);g.scale(side,1);
    for(var i=0;i<3;i++){
      var u=ramp((t-i*.075)/.83),h=sin(u*pi),b=5*sin(7*pi*u+i);
      place(g,(i-1)*(8+22*h)-52*u,-(23+7*i)*h+4*i,-.23*cos(pi*u),(.75+.2*i)*(.5+.57*r));
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,1,11*s,b,s*(-7+b*.44),4,deep,ink);
        stroke(g,0,0,11*s,b-1,s*(-7+b*.44),3,cream,snow);
      }
      poly(g,snow,[-4,0,0,-2,4,2,0,1]);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
