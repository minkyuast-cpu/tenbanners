// 피의 밤과 영원한 밤. 달은 사람 뒤에 두고 이빨과 되돌아오는 보석만 앞으로 꺼낸다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=2*pi,ramp=P.ramp,out=P.out;
var ink='#140d29',wine='#640d38',red='#ed1646',rose='#ff7591',ivory='#fff8df',gold='#ffbd5e';
function ruby(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ivory,[0,-7,5,-1,0,7,-5,-1]);
  poly(g,red,[0,-6,4,-1,0,6,-4,-1]);
  poly(g,wine,[4,-1,0,6,-3,-1,0,1]);
  poly(g,rose,[0,-5,0,-1,-3,-1]);
  g.restore();
}
// 날개뼈를 들어 올리면 끝이 뒤따라 접힌다. 큰 날개는 달을 끌어안는 마지막 동작에도 쓴다.
function wings(g,fl,simple){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var h=-6-9*fl,b=-3-6*fl;
    g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(8,b-6,22,h);
    g.quadraticCurveTo(18,b,21,b+5);g.quadraticCurveTo(15,b+3,14,b+9);
    g.quadraticCurveTo(9,b+6,8,8);g.quadraticCurveTo(4,5,0,7);
    g.closePath();g.fillStyle=ink;g.fill();
    g.lineWidth=1;g.strokeStyle=rose;g.stroke();
    poly(g,wine,[2,1,10,b-1,19,h+1,14,b+2,13,b+6,8,3,7,6]);
    if(!simple){
      stroke(g,0,2,22,h,-4,2,red,gold);
      poly(g,red,[3,1,10,b,8,4,8,b+3]);
      poly(g,rose,[10,b,18,b+3,11,b+2]);
    }
    g.restore();
  }
}
function bat(g,x,y,r,k,fl){
  place(g,x,y,r,k);wings(g,fl,true);
  poly(g,ink,[-4,-6,-1,-3,1,-3,4,-6,3,4,0,9,-3,4]);
  oval(g,0,1,2,1,ivory);g.restore();
}
function simple(v){return v.calmN||v.lowFx||v.lite||v.fxK<1;}
X.kind('batwing',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var big=a.big,t=v.gclk-a.at,d=v.gclk-a.mark,small=simple(v),calm=v.calmN;
  var rise=calm?1:out(t/.29),fold=a.fin?ramp((d-.13)/.37):0;
  if(fold>=1)return;
  var pulse=calm||!a.waves.length?0:1-ramp(d/.18);
  var r=(big?17:12)+pulse*1.4,light=a.lit/a.total,i,h;
  place(g,x,y-(big?31:27)*rise,0,(.22+.78*rise)*(calm?1:1-fold));
  g.globalAlpha*=1-fold;
  if(big){
    place(g,0,0,0,1.3+.9*rise);
    wings(g,calm?.3:.33+.56*sin(t*10)-pulse*.55,small);g.restore();
  }
  oval(g,0,0,r+2,r+2,ink);oval(g,0,0,r+1,r+1,big?gold:rose);
  oval(g,0,0,r,r,wine);oval(g,0,0,r-2,r-2,red);
  // 타격마다 한 칸씩 달이 가려진다. 빈 칸을 친 박자는 보석을 밝히지 않는다.
  g.save();g.clip();
  oval(g,(1-light)*r*1.86,0,r-3,r-3,ink);
  if(!small){
    poly(g,ink,[-15,13,-9,1,-6,6,-5,-2,-3,2,0,-11,3,2,5,-2,6,6,9,1,15,13]);
    for(i=-1;i<=1;i++)oval(g,i*5,4*Math.abs(i),.7,1.7,gold);
  }
  g.restore();
  for(i=0;i<a.total;i++){
    h=-pi/2+i*tau/a.total;
    ruby(g,cos(h)*(r+2),sin(h)*(r+2),i<a.lit?.51:.23);
  }
  if(!calm){
    var n=small?2:big?5:4;
    for(i=0;i<n;i++){
      h=i*tau/n+t*4.5;
      var orbit=(big?36:29)+15*(1-rise)-pulse*9;
      bat(g,cos(h)*orbit,14+sin(h)*orbit*.73,.46*cos(h),.33+.11*sin(h),sin(23*t+i));
    }
  }
  g.restore();
}});
function feed(g,a,v,w,i,t,x,y){
  var small=simple(v),calm=v.calmN,last=a.fin&&i===a.waves.length-1;
  var life=last?.47:a.big?.23:.28,q=ramp(t/life),side=i%2?1:-1;
  if(q>=1)return;
  for(var j=0;j<w.hits.length;j++){
    var h=w.hits[j],pos=D.ultfx.follow(v,h),dx=pos[0]-x,dy=pos[1]-y;
    if(v.vu[h.tid]&&v.vu[h.tid].u.veil)continue;
    if(q<.63){
      place(g,dx,dy,calm?0:side*.25,last?1:.76);
      g.globalAlpha*=1-ramp(q/.63);
      var b=calm?0:out(q/.24)*3;
      for(var s=-1;s<=1;s+=2){
        g.save();g.scale(s,1);
        poly(g,red,[.7,-9+b,7,-10+b,4,6+b]);
        poly(g,ivory,[2,-8+b,6,-9+b,4,4+b]);
        g.restore();
      }
      g.restore();
    }
    if(calm)continue;
    var ex=0,ey=last?-6:a.big?-31:-27,bend=(dx>0?1:-1)*(8+4*side);
    var arc=4*q*(1-q),bx=dx*(1-q)+arc*bend,by=dy*(1-q)+ey*q-arc*12;
    if(!small){
      var z=Math.max(0,q-.45),u=4*z*(1-z);
      stroke(g,dx*(1-z)+u*bend,dy*(1-z)+ey*z-u*12,bx,by,-3*side,last?4:2.5,red,rose);
    }
    if(!small&&(last||j===i%w.hits.length))bat(g,bx,by-3,side*.23,.39,sin(25*t));
    ruby(g,bx,by,(last?.74:.51)*(1-.5*q));
  }
}
X.kind('batbite',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  g.save();g.translate(x,y);
  // 배속 때문에 여러 타가 함께 넘어와도 그때 맞은 적마다 따로 돌아온다.
  for(var i=a.waves.length-1;i>=0;i--){
    var w=a.waves[i],t=v.gclk-w.at;
    if(t>.47)break;
    feed(g,a,v,w,i,t,x,y);
  }
  if(a.fin&&a.lit){
    var q=ramp((v.gclk-a.mark-.22)/.41);
    if(q>0&&q<1){
      g.globalAlpha*=sin(q*pi);
      ruby(g,0,v.calmN?-14:-23+19*q,a.big?1.36:1);
    }
  }
  g.restore();
}});
M.solo.dracula={delay:.39,span:.69,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-s*21,p.y+6,p.x+s*21,p.y+6,s*15,2+2*p.pulse,wine,rose);
  },
  draw:function(g,p,t){
    var k=out(t/.43),close=ramp((t-.43)/.52);
    place(g,p.x,p.y-8-18*k+17*close,0,.46+.54*k);
    g.save();g.scale(1.74*(1-.94*close),1.45);
    wings(g,1-1.2*k+1.4*close,false);g.restore();
    poly(g,gold,[-12,-9,-5,-5,0,-14,5,-5,12,-9,8,3,0,10,-8,3]);
    poly(g,ink,[-9,-5,-4,-2,0,-10,4,-2,9,-5,7,2,0,8,-7,2]);
    ruby(g,0,0,1.22);
    g.restore();
  }
};
})(DS);
