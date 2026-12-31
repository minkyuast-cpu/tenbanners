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
// 책과 삼은 선이 많아 같은 그림을 다시 쓰고, 자라는 크기와 기울기만 바꾼다.
var print=P.stamps(true);
function leaf(g,x,y,r,z,bright){
  if(z<=0)return;
  place(g,x,y,r,z);
  print(g,bright?'spring':'leaf',-1,-7,19,12,veins,bright);
  g.restore();
}
function veins(g,bright){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(2,-8,16,-3);g.quadraticCurveTo(9,6,0,0);
  g.lineWidth=1.35;g.strokeStyle=ink;g.stroke();g.fillStyle=bright?green:jade;g.fill();
  poly(g,bright?lime:mint,[0,0,6,-3,15,-3,6,-1]);
}
function berry(g,x,y,k){
  oval(g,x,y,3.4*k,3.4*k,ink);oval(g,x,y,2.9*k,2.9*k,red);oval(g,x-.7*k,y-k,1*k,1*k,paper);
}
// 생약 그림. 책을 펼친 다음 뿌리, 잎, 빨간 열매가 차례로 종이 밖으로 나온다.
function root(g,fin){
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
}
// 종이 위의 먹선. 붉은 인장을 찍은 쪽에는 몸을 따라 혈 자리가 빛난다.
function script(g,x,y,n){
  g.fillStyle='#664a39';
  for(var j=0;j<n;j++){
    var h=3+(j%2)*2;
    g.fillRect(x+j*3,y,1.35,h);g.fillRect(x+j*3,y+h+1,1,6-j%3);
  }
}
function chart(g){
  g.strokeStyle='#704437';g.lineWidth=1.4;g.fillStyle='#efbd81';
  g.beginPath();g.moveTo(-3,-10);
  g.bezierCurveTo(-10,-21,10,-21,3,-10);
  g.lineTo(3,-9);g.quadraticCurveTo(12,-9,13,7);g.lineTo(10,7);g.lineTo(7,-1);
  g.quadraticCurveTo(6,2,7,13);g.lineTo(-7,13);g.quadraticCurveTo(-6,2,-7,-1);
  g.lineTo(-10,7);g.lineTo(-13,7);g.quadraticCurveTo(-12,-9,-3,-9);g.closePath();g.fill();g.stroke();
  g.fillStyle='#a43323';g.fillRect(-.7,-10,1.4,22);
  oval(g,0,-4,3.3,3.1,red);oval(g,0,3,4,2.3,jade);oval(g,0,9,2.5,1.9,gold);
}
function pins(g,lit){
  for(var i=0;i<3;i++){
    var x=(i-1)*10,y=i===1?-4:0,q=ramp(lit*2-i*.45);
    if(q<=0)continue;
    g.fillStyle=ink;g.fillRect(x-.6,y-13+q*4,1.2,9);
    g.fillStyle=tan;g.fillRect(x-1.3,y-16+q*4,2.6,4);
    B.spark(g,x,y,4*q,gold,.95);B.spark(g,x,y,2*q,paper,1);
  }
}
// 책 가운데는 깊고 어둡게, 바깥은 여러 겹의 종이 끝이 뜨게 그린다.
function spread(g,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,7,62,4,59,-48,0,-44]);
    poly(g,blue,[0,5,60,2,57,-46,0,-42]);
    poly(g,gold,[50,1,58,-6,58,1]);
    for(var j=0;j<2;j++){
      var x=57-j*2,y=1-j*4;
      g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(27,y-9,x,y-2);
      g.lineTo(x-2,-46);g.quadraticCurveTo(28,-52,0,-42);g.closePath();
      g.fillStyle=j?paper:tan;g.fill();
    }
    poly(g,'#f2db9e',[0,-3,0,-42,7,-44,3,-22,6,-5]);
    g.fillStyle='#ba783c';g.fillRect(49,-43,.8,34);
    if(!small){
      script(g,7,-39,2);script(g,7,-25,2);
      g.lineWidth=.65;g.strokeStyle=tan;
      g.beginPath();g.moveTo(6,-42);g.quadraticCurveTo(24,-49,49,-43);
      g.lineTo(49,-10);g.quadraticCurveTo(24,-14,6,-8);g.stroke();
    }
    g.fillStyle=red;g.fillRect(43,-17,4,6);
    g.restore();
  }
  poly(g,red,[-2,-3,2,-3,3,13,0,10,-2,14]);
  g.translate(30,-24);chart(g);
}
function book(g,open,flip,grow,t,lit,small){
  g.save();g.scale(.23+.77*open,1);
  print(g,small?'plain':'folio',-63,-53,126,68,spread,small);
  if(!small&&lit>0){place(g,30,-24,0,1);pins(g,lit);g.restore();}
  if(flip>0&&flip<1){
    var w=cos(pi*flip)*52,h=sin(pi*flip)*9;
    g.beginPath();g.moveTo(0,-3);g.quadraticCurveTo(w*.56+8,-11-h,w,-5-h);
    g.lineTo(w,-46-h);g.quadraticCurveTo(w*.56+8,-53-h,0,-42);g.closePath();
    g.fillStyle=flip<.5?'#ffdfa1':'#fff5c6';g.fill();
    g.lineWidth=1;g.strokeStyle=tan;g.stroke();
    if(!small){g.save();g.translate(w*.55,-42-h);g.scale(w/52,1);script(g,0,0,5);g.restore();}
  }
  // 삼은 납작한 약초 그림에서 자라나 책장을 넘길 때도 종이 위에 남는다.
  place(g,-30,-9,.08*sin(t*5),.5+.38*grow+.18*lit);
  print(g,lit>.2?'ripe':'sprout',-34,-45,68,52,root,lit>.2);g.restore();
  g.restore();
}
// 다섯 권이 한 묶음씩 책 좌우로 날아간다. 마지막 묶음이 책등에서 일어서면 스물다섯 권이 모인다.
function shelves(g,a,t,join,small,calm){
  for(var i=0;i<a.turns.length;i++){
    var u=t-(a.turns[i]-a.at),col=[-2,2,-1,1,0][i],side=col<0?-1:1;
    for(var j=0;j<5;j++){
      var q=calm?1:out((u-j*.034)*3.55),h=sin(pi*q);
      if(q<=0)continue;
      var x=(col*23+side*(col?24*(1-join):0))*q+side*14*h;
      var y=(-45+j*11+Math.abs(col)*2)*q-16*h-12*(1-q);
      place(g,x,y,side*(.65*h+.09*(1-join)),(.55+.45*q)*(1+.09*join));
      g.fillStyle=ink;g.fillRect(-11,-8,22,15);
      g.fillStyle=i===4?'#a72c35':j%2?'#156460':blue;g.fillRect(-10,-7,20,12);
      g.fillStyle=gold;g.fillRect(-8,-7,1,12);
      g.fillStyle='#151e424d';g.fillRect(-6,-1,10,6);
      g.fillStyle=tan;g.fillRect(-9,3,18,2);
      g.fillStyle=paper;g.fillRect(4,-6,4,9);g.fillRect(-9,3,18,1);
      if(!small){
        for(var k=0;k<3;k++)g.fillRect(-10,k*4-5,4,.8);
        g.fillStyle=tan;g.fillRect(5,-5,1,6);
      }
      g.restore();
    }
  }
}
function pages(g,d){
  for(var i=0;i<5;i++){
    var u=ramp((d-.12-i*.035)*2);
    if(u<=0)continue;
    for(var s=-1;s<=1;s+=2){
      place(g,s*((32+i*5)+(45+i*4)*u),-36+i*9-16*sin(pi*u),s*(u*3-i*.34),.5+.54*u);
      g.fillStyle=tan;g.fillRect(-7,-8,14,18);g.fillStyle=paper;g.fillRect(-6,-8,12,16);
      script(g,-4,-6,3);g.restore();
    }
  }
}
function library(g,a,v,t,d){
  var w=live(a,v,a.id);if(!w)return;
  var y=w.y*16+8,x=w.x*16+8,cam=v.cam||{},top=cam.y||0,left=cam.x||0;
  var width=v.W/v.k||176,small=spare(v),calm=v.calmN,big=a.big;
  // 도감의 짧은 화면에서는 책등과 그림의 높이만 줄여 위쪽 여백에 맞춘다.
  var z=min(a.below?1.13:1,width/176),sy=a.below?min(1.04,z):min(z,max(.44,(y-top-18)/56));
  var yy=a.below?y+28+52*sy:max(top+55*sy,y-19);
  g.translate(max(left+86*z,min(left+width-86*z,x)),yy);g.scale(z,sy);
  var q=calm?1:out(t*3),flip=calm?0:ramp(d*3.6),lit=a.fin?(calm?1:out(d*3)):0;
  var fold=a.fin&&!calm?ramp((d-.49)*2.7):0;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,3,81*s*q,-6,-18*s,6,jade,big?gold:mint);
    leaf(g,s*57*q,4,s===1?-.86:4.45,q*1.72,true);
    leaf(g,s*57*q,4,s===1?.17:3.45,q*1.54,false);
  }
  if(big)shelves(g,a,t,lit,small,calm);
  if(!big||lit<1){
    var size=big?.84-.24*(calm?1:ramp((t-.9)*1.6))-.6*lit:1;
    place(g,0,(size-1)*22,0,size);
    book(g,q*(1-fold),flip,calm?1:out((t-.11)*2.5),calm?0:t,big?0:lit,small);
    g.restore();
  }
  if(big&&a.fin&&!small)pages(g,d);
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
        g.fillStyle=paper;g.fillRect(s*9-.5,-23*h,1,12*h);
        oval(g,s*9,-23*h,1.5,1.5,gold);
      }
    }
    if(a.big&&ward)poly(g,gold,[-4,0,0,1,4,0,3,4,0,6,-3,4]);
    g.restore();
  }
}
function paint(k,L,draw){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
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
  draw:function(g,p,t,v){
    if(v.sim.result)return;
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
