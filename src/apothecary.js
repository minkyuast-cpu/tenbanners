// 허준. 동의보감의 약초 그림이 자라고, 각성하면 한 번 회복할 때마다 다섯 권씩 펼쳐진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI,min=Math.min,max=Math.max;
var ink='#15243c',blue='#2957a5',paper='#fff9d7',tan='#d49848',gold='#ffce4f',red='#e63938';
var jade='#00694d',mint='#96ffc1',green='#26bd78',lime='#e8ff80';
function spare(v){return v.calmN||v.lowFx||v.lite||v.fxK<1;}
function live(a,v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===a.side&&v.onScreen(w.x,w.y)?w:null;
}
D.apothecary={
  start:function(c,big){
    var v=c.V,b=c.S.beats,a=c.herbs={big:big,id:c.u.id,side:c.u.side,pose:c.v&&c.v.skp,
      at:v.gclk,mark:v.gclk,turns:[],ids:[],heals:[],wards:[],fin:false,cancel:false};
    // 이름과 회복량은 머리 위로 오른다. 긴 전장에서는 책을 발아래 빈 곳으로 내린다.
    var y=c.uy*16+8-(v.cam?v.cam.y:0);
    a.below=v.H/v.k-y>103;
    c.fx('herbalBook',{a:a,dur:b[b.length-1]+.94});
    c.fx('herbalDew',{a:a,dur:b[b.length-1]+.94});
  },
  turn:function(c,last){
    var a=c.herbs;
    a.ids=c.ids||[];a.heals=[];a.fin=last;a.mark=c.V.gclk;a.turns.push(a.mark);
    if(a.turns.length===1&&a.big)c.sfx('shield');
    c.sfx(a.big||a.turns.length===1?'flip':'runeTick');
    if(last)c.boom('heal').light(c.ux,c.uy,34,gold,.56,.4);
  },
  gifts:function(c,events,i){
    var a=c.herbs;
    // 같은 화면에 두 번의 회복이 겹쳐도 다음 박자와 섞지 않는다.
    while(++i<events.length){
      var e=events[i];
      if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
      if(a.ids.indexOf(e.id)<0)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain)a.heals.push(e.id);
      if(e.t==='buff'&&e.s===(a.big?'shd':'def'))a.wards.push(e.id);
    }
  },
  cancel:function(c){
    c.herbs.cancel=true;
    if(c.v&&c.v.skp===c.herbs.pose)c.v.skp=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function leaf(g,x,y,r,z,bright){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(2,-8,16,-3);g.quadraticCurveTo(9,6,0,0);
  g.lineWidth=1.35;g.strokeStyle=ink;g.stroke();g.fillStyle=bright?green:jade;g.fill();
  poly(g,bright?lime:mint,[0,0,6,-3,15,-3,6,-1]);g.restore();
}
function berry(g,x,y,k){
  oval(g,x,y,3.4*k,3.4*k,ink);oval(g,x,y,2.9*k,2.9*k,red);oval(g,x-.7*k,y-k,1*k,1*k,paper);
}
// 생약 그림. 책을 펼친 다음 뿌리, 잎, 빨간 열매가 차례로 종이 밖으로 나온다.
function root(g,q,t,fin){
  place(g,0,1,.08*sin(t*5),q);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,-10,10*s,4,-6*s,4,tan,paper);
    stroke(g,s*3,-16,13*s,-11,4*s,2,tan,gold);
    stroke(g,0,-20,16*s,-36,5*s,3,jade,lime);
    leaf(g,12*s,-30,s===1?.19:3.32,1.17,false);
    leaf(g,15*s,-34,s===1?-.57:3.99,.86,true);
  }
  stroke(g,0,-11,0,-39,3,3,jade,lime);
  stroke(g,-1,-22,1,-4,3,10,tan,paper);
  stroke(g,-2,-20,0,-6,0,3,gold,paper);
  for(var j=-1;j<=1;j++)berry(g,j*4,-39+3*Math.abs(j),fin?1.2:.82);
  g.restore();
}
function book(g,q,flip,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s*(.2+.8*q),1);
    poly(g,ink,[0,9,35,6,31,-17,0,-12]);
    poly(g,blue,[0,7,33,4,30,-15,0,-10]);
    poly(g,tan,[0,5,31,2,28,-16,0,-11]);
    poly(g,paper,[0,2,13,-2,30,-1,27,-18,14,-18,0,-14]);
    if(!small)for(var j=0;j<4;j++){
      stroke(g,13+j*3,-14,14+j*3,-6+(j%2)*2,0,1.1,jade,ink);
    }
    g.restore();
  }
  poly(g,red,[-2,3,2,3,3,13,0,11,-2,14]);
  if(flip>0&&flip<1){
    var x=28*cos(pi*flip),y=sin(pi*flip)*14;
    poly(g,'#ffe19c',[0,2,x,-1-y,x,-18-y,0,-14]);
    stroke(g,0,1,x,-2-y,-2,2,paper,gold);
  }
}
// 묶음마다 책등 다섯 개를 계단처럼 포갠다. 다 펴고 나면 다시 한 곳으로 모인다.
function bundle(g,x,y,k,z,done,small){
  place(g,x,y,k,z);
  for(var i=0;i<5;i++){
    var h=i*3-6;
    g.fillStyle=ink;g.fillRect(-10,h-2,20,4);
    g.fillStyle=i===4?red:i%2?jade:blue;g.fillRect(-9,h-1.5,18,2.5);
    g.fillStyle=paper;g.fillRect(-4,h-1,12,1.6);
    if(!small){g.fillStyle=gold;g.fillRect(-7,h-1,1.2,1.6);}
  }
  poly(g,ink,[-10,-7,-5,-16,12,-16,10,-7]);
  poly(g,done?red:blue,[-8,-8,-4,-15,11,-15,9,-8]);
  poly(g,paper,[2,-10,4,-14,9,-14,7,-10]);g.restore();
}
function shelves(g,a,t,fold,small,calm){
  for(var i=0;i<a.turns.length;i++){
    var u=t-(a.turns[i]-a.at),k=calm?1:out(u*2.95);
    var col=[-2,2,-1,1,0][i],x=col*27,y=-38+Math.abs(col)*14;
    var h=(.13+.87*k)*(1-fold);
    if(!small&&u<.35)stroke(g,0,0,x*h,y*h,-col*6,5*(1-k),green,gold);
    bundle(g,x*h,y*h-7*sin(pi*k),col*.16*h,.58+.42*h,a.fin,small);
  }
}
function library(g,a,v,t,d){
  var w=live(a,v,a.id);if(!w)return;
  var y=w.y*16+8,x=w.x*16+8,cam=v.cam||{},top=cam.y||0,left=cam.x||0;
  var width=v.W/v.k||176,small=spare(v),calm=v.calmN,big=a.big;
  var z=min(1,width/143,a.below?1:max(.44,(y-top-14)/76));
  var yy=a.below?y+78:max(top+59*z,y-15-15*z);
  g.translate(max(left+70*z,min(left+width-70*z,x)),yy);g.scale(z,z);
  var q=calm?1:out(t*3.5),flip=calm?0:ramp(d*3),fold=a.fin&&!calm?ramp((d-.38)*2.2):0;
  if(!small)B.glow(g,0,-15,54,big?'#654193':jade,.79);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,3,59*s*q,-6,-18*s,6,jade,big?gold:mint);
    if(!big){
      leaf(g,s*36*q,4,s===1?-.74:4.33,q*1.45,true);
      leaf(g,s*36*q,4,s===1?.13:3.49,q*1.25,false);
    }
  }
  if(big)shelves(g,a,t,fold,small,calm);
  book(g,q*(1-fold),flip,small);
  if(!big)root(g,(calm?1:out((t-.11)*2.5))*(1-fold),calm?0:t,a.fin);
  else {
    var size=calm?1:.73+.37*sin(pi*flip);
    for(s=-1;s<=1;s+=2)leaf(g,0,-3,s===1?-.28:3.84,size,true);
    berry(g,0,-10,size);
  }
}
function dew(g,a,v,t,d){
  if(!a.turns.length)return;
  var small=spare(v),u=v.calmN?1:out(d*3.2),s;
  for(var i=0;i<a.ids.length;i++){
    var w=live(a,v,a.ids[i]);if(!w)continue;
    var healed=a.heals.indexOf(w.u.id)>=0,ward=a.wards.indexOf(w.u.id)>=0;
    if(!healed&&!ward)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(s=-1;s<=1;s+=2){
      if(ward)stroke(g,0,3,s*(8+4*(healed?u:0)),-4,-5*s,3,jade,a.big?gold:mint);
      if(!healed)continue;
      leaf(g,0,3,s===1?-.1-u*.21:3.58+u*.21,.48+.14*u,true);
      if(!small&&d<.36){
        var h=1-ramp(d/.36);
        stroke(g,s*9,-23*h,s*11,-3-8*h,0,1.8,green,paper);
        oval(g,s*9,-23*h,1.5,1.5,gold);
      }
    }
    if(a.big&&ward)poly(g,gold,[-4,0,0,1,4,0,3,4,0,6,-3,4]);
    g.restore();
  }
}
function paint(k,L,draw){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel)return;
    var d=v.gclk-a.mark;
    g.save();
    try{
      if(a.fin)g.globalAlpha*=1-ramp((d-.48)/.41);
      draw(g,a,v,v.gclk-a.at,d);
    }finally{g.restore();}
  }});
}
paint('herbalBook',0,library);
paint('herbalDew',1,dew);
M.solo.heojun={
  floor:0,delay:.03,span:1.03,
  scene:function(g,p){
    if(p.landed)return;
    var q=out(p.t*4);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(33-23*q),p.y+9,p.x,p.y+7,-8*s,4,jade,p.aw?gold:mint);
  },
  draw:function(g,p,t){
    // 마지막 회복 뒤에는 책 사이의 약초가 바깥으로 흩어진다.
    for(var s=-1;s<=1;s+=2){
      for(var i=0;i<4;i++){
        var q=ramp((t-.06*i)*1.3),x=p.x+s*(16+q*(37+5*i)),y=p.y+7-42*sin(pi*q)+i*6;
        leaf(g,x,y,s*5*q+i,.45+.42*sin(pi*q),i%2);
        if(!i)B.spark(g,x,y,4,gold,.86);
      }
    }
  }
};
})(DS);
