// 손오공. 구름을 감는 여의봉과 분신의 발밑으로 날아가는 털 한 올.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#351932',wine='#8c192e',red='#f63823',coral='#ff9470',gold='#ffc33f',brass='#b8631e';
var sky='#237995',mist='#76e2ea',cream='#ffed9e',white='#ffffe6';
D.cloudStaff={
  start:function(c,big){
    c.readBeat=D.cloudStaff.read;
    var t=c.V.gclk,s=c.S,a=c.cloudStaff={big:big,id:c.u.id,face:c.u.face<0?-1:1,
      n:0,count:s.tempo.count,mark:t,at:t,fin:false,cancel:false,hits:[],clones:[]};
    // 기본기는 한 타 사이가 길다. 다음 판정 직전까지 봉만 돌리고 불꽃은 판정 때에 찍는다.
    if(!big){
      a.gaps=[];
      for(var i=0,at=0;i<a.count;i++){
        var end=D.ultPart({tempo:s.tempo,bi:0,sub:i,at:s.beats}).at;
        a.gaps.push(end-at);at=end;
      }
    }
    c.dim(big?.52:.3).castPose(gold).sfx('swoosh');
    a.cast=c.v&&c.v.cast;
    // 한 프레임에 여러 타가 들어와도 그림 조각은 한 벌만 쓴다.
    c.fx('cloudstaff',{x:c.ux,y:c.uy,a:a,dur:s.beats[0]+1.06});
  },
  hit:function(c,last){
    var a=c.cloudStaff;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.hits.push(u.id);});
    if(!a.hits.length)return;
    if(last){
      c.boom('quakeHit').shake(a.big?.28:.16).stop(.05);
      if(!c.calm)c.light(c.ux,c.uy,33,gold,.48,.22);
    }else if((a.n-1)%(a.big?24:4)===0)c.boom('whirl');
  },
  // 앞서 불러 둔 분신이나 빈칸을 못 찾은 분신에는 구름을 붙이지 않는다.
  read:function(c,events,i){
    if(!events[i].last)return;
    var a=c.cloudStaff,e,u;
    while(++i<events.length){
      e=events[i];
      if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat')break;
      if(e.t!=='spawn')continue;
      u=c.V.sim.byId[e.id];
      if(u&&u.owner===a.id&&u.type==='m_sword')a.clones.push(e.id);
    }
    if(a.clones.length)c.sfx('star');
  },
  cancel:function(c){
    var a=c.cloudStaff;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===a.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function curl(g,x,y,r,c,b){
  g.beginPath();g.arc(x,y,r,.45,pi*2+.22);
  g.quadraticCurveTo(x+r*.32,y+r*.9,x-.16*r,y);
  g.strokeStyle=c;g.lineWidth=b;g.stroke();
}
// 구름 꼬리와 나선 무늬. 봉 끝에 걸릴 때는 가늘게, 발끝에 닿을 때는 납작하게 편다.
function cloud(g,x,y,r,k,big){
  place(g,x,y,r,k);
  var shade=big?sky:brass,light=big?mist:cream;
  g.beginPath();g.moveTo(-21,2);g.quadraticCurveTo(-8,2,-9,-2);
  g.bezierCurveTo(-8,-5,-6,-4,-5,-4);g.bezierCurveTo(-4,-11,6,-10,6,-3);
  g.bezierCurveTo(13,-5,13,5,6,5);g.lineTo(-5,5);g.quadraticCurveTo(-16,5,-21,2);
  g.fillStyle=light;g.fill();g.lineWidth=1.4;g.strokeStyle=shade;g.stroke();
  oval(g,0,-2,5,5,white);oval(g,6,0,4,2,white);oval(g,-6,0,3.3,2.3,white);
  curl(g,.4,-2,3.25,shade,1.1);g.restore();
}
// 붉은 몸통, 양끝의 금테와 흔들리는 술. 봉이 길어져도 양끝의 크기는 그대로다.
function staff(g,len,small,big){
  rect(g,-len,-2.9,len*2,5.8,ink);
  rect(g,-len,-2,len*2,4,wine);rect(g,-len,-2,len*2,2.8,red);
  rect(g,-len,-1.9,len*2,1,coral);
  for(var i=0;i<2;i++){
    g.scale(-1,1);
    var x=len-8;
    if(i&&!small){
      stroke(g,x,0,x-11,-11,7,4,wine,red);
      stroke(g,x,0,x-4,-14,6,2.5,red,gold);
    }
    rect(g,x,-4,9,8,ink);rect(g,x+1,-3.1,7,6.2,brass);
    rect(g,x+1,-3.1,7,4.4,gold);rect(g,x+1,-2.6,7,1.3,white);
    rect(g,x-2.4,-2.8,1.3,5.6,gold);
    if(!small)poly(g,big?sky:wine,[x+2,0,x+4.5,-2.4,x+7,0,x+4.5,2.4]);
  }
}
function trail(g,r,arc,w,col){
  g.beginPath();g.arc(0,0,r,-arc,0);
  g.lineWidth=w;g.strokeStyle=col;g.stroke();
}
// 여덟 타는 갈수록 빨라지고 각성 때는 스물네 타마다 여의봉이 하나 더 갈라진다.
function sweep(g,a,t,d,small,calm){
  var big=a.big,close=a.fin?ramp(d/.26):0,f=a.n/a.count;
  if(close>=1)return;
  if(!big&&!a.fin)f+=Math.min(1,d/a.gaps[a.n])/a.count;
  var theta=calm?.26:-.64+tau*f*(big?3:1)+close*.52;
  var k=calm?1:out(t/(big?.13:.18));
  var reach=big?(calm?51:46+10*f):46;
  var r=reach*(.54+.46*k)*(calm?1:1-.52*close),n=big?Math.min(3,1+Math.floor(a.n/24)):1;
  g.save();g.scale(a.face,.72);g.globalAlpha*=1-close;
  for(var j=0;j<n;j++){
    var h=theta+j*tau/3;
    place(g,0,0,h,1);
    if(a.n){
      var arc=big?1.52:2.16;
      trail(g,r,arc,big?6:8,big?sky:wine);
      trail(g,r-1,arc*.9,4,big?mist:gold);
      trail(g,r-2,arc*.73,1.7,white);
      if(!small){
        trail(g,r+6,arc*.57,1.2,cream);
        cloud(g,r*cos(-arc),r*sin(-arc),pi/2-arc,big?.73:.86,big);
      }
    }
    var start=big?11: -16;
    place(g,(r+start)/2,0,0,1);
    g.scale(1,1.31);staff(g,(r-start)/2,small,big);
    g.restore();g.restore();
  }
  g.restore();
}
function sparks(g,v,a,x,y,d,calm){
  var fade=1-ramp(d/.18);
  if(!fade)return;
  for(var i=0;i<a.hits.length;i++){
    var w=v.vu[a.hits[i]];
    if(!w||w.gone||w.u.veil)continue;
    var dx=w.x*16+8-x,dy=w.y*16+8-y;
    place(g,dx,dy+5,calm?0:Math.atan2(dy,dx),calm?.6:a.fin?1.34:.86);
    g.globalAlpha*=fade;
    poly(g,red,[-6,2,0,-2,4,-7,3,-2,11,0,4,1,7,6,0,2]);
    poly(g,white,[-3,0,1,-1,3,-4,2,-1,8,0,2,1,4,4,1,1]);
    g.restore();
  }
}
function divide(g,v,a,x,y,d,calm){
  for(var i=0;i<a.clones.length;i++){
    var w=v.vu[a.clones[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var dx=w.x*16+8-x,dy=w.y*16+15-y;
    var h=calm?1:out(d/.34),s=dx<0?-1:1;
    g.save();g.globalAlpha*=1-ramp((d-.4)/.42);
    if(h<1)stroke(g,0,0,dx*h,dy*h-15*sin(pi*h),-12,3,gold,white);
    g.translate(dx,dy+1);g.scale(s,.8);
    cloud(g,0,0,0,calm?.88:.42+.61*h,a.big);g.restore();
  }
}
D.skfx.kind('cloudstaff',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a,w=v.vu[a.id];if(a.cancel||!w||w.gone)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  x=w.x*16+8;y=w.y*16+8;
  g.save();
  try{
    g.translate(x,y);
    sweep(g,a,t,d,small,calm);
    if(a.n)sparks(g,v,a,x,y,d,calm);
    if(a.fin&&d<.82)divide(g,v,a,x,y,d,calm);
  }finally{g.restore();}
}});
M.solo.sunwukong={floor:1,delay:.09,span:.94,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x+6*s,p.y+7,p.x+29*s,p.y+12+sin(p.h*pi)*7,6,3,brass,cream);
  },
  // 구름이 둘로 말려 머리띠의 양쪽 소용돌이가 된다. 금테는 타격 없이 걷힌다.
  draw:function(g,p,t){
    var u=out(t/.55),fold=ramp((t-.56)/.44);
    place(g,p.x,p.y+29+7*sin(t*pi),0,1-fold*.77);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var x=10+26*(1-u),y=-6*u;
      stroke(g,x,y,53-8*u,-9,19,7,brass,gold);
      stroke(g,x,y-1,53-8*u,-10,19,2,cream,white);
      curl(g,x,y,8,ink,6);curl(g,x,y,8,gold,4);
      curl(g,x,y-.7,8,white,1.1);
      cloud(g,44+11*u,-10*u,0,1-.58*u,true);g.restore();
    }
    poly(g,red,[0,-6,5,1,0,8,-5,1]);poly(g,cream,[0,-4,2,1,0,4,-2,1]);g.restore();
  }
};
})(DS);
