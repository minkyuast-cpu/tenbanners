// 청해진. 흰 돛은 순풍 뒤에 잔물결을 닫고, 붉은 돛은 세 항구를 감싼 뒤에 출항한다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var sin=Math.sin,night='#12234a',sea='#125c97',jade='#09bdb2',foam='#b9fff1',ivory='#fff6ce',gold='#ffca48',red='#e83928';
var spark=D.stellar.brush.spark;
D.searoad={
  start:function(c,big){
    var v=c.V,b=c.S.beats[0];
    var a=c.voyage={big:big,at:v.gclk,wait:b,x:c.ux,y:c.uy,dir:c.u.face<0?-1:1,
      pose:c.v&&c.v.skp,fin:false,cancel:false,ports:[]};
    // 긴 전장에서는 기술 이름 아래의 빈 바다로 출항한다. 화면이 따라와도 수평선은 고정한다.
    var top=a.y*16+8-(v.cam?v.cam.y:0);
    a.high=top<48;a.deep=v.H/v.k-top>105;
    c.fx('searoad',{x:a.x,y:a.y,dur:b+1.12,a:a});
  },
  arrive:function(c,last){
    var a=c.voyage;
    // 강화와 보호막 사이에 사라진 동료에게는 두 번째 신호를 보내지 않는다.
    a.ward=a.big!==last;a.fin=last;a.mark=c.V.gclk;a.ports=[];
    c.hits(function(x,y,i,u){
      if(!u.dead&&!u.veil&&u.side===c.u.side)a.ports.push(u.id);
    },12);
  },
  cancel:function(c){
    c.voyage.cancel=true;
    if(c.v&&c.v.skp===c.voyage.pose)c.v.skp=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function sail(g,x,y,k,full,big){
  place(g,x,y,0,k);
  g.fillStyle=night;g.fillRect(-1,-22,1.8,23);
  poly(g,big?gold:red,[0,-22,-12,-20,-8,-19,-10,-17,0,-19]);
  g.scale(1,full);
  poly(g,night,[-6,-19,5,-16,10,-4,-8,-1,-5,-7]);
  poly(g,big?red:ivory,[-5,-18,4,-15,9,-5,-7,-2,-4,-7]);
  poly(g,big?'#ff8230':'#72d4cc',[-5,-18,-2,-17,1,-4,-7,-2,-4,-7]);
  for(var i=0;i<3;i++)stroke(g,-5,-14+4*i,6+i,-13+3*i,1,1.1,big?'#8b2228':sea,big?gold:night);
  g.restore();
}
function ship(g,x,y,k,t,full,big,small){
  place(g,x,y,.065*sin(t*11),k);
  stroke(g,-43,5,25,3,-2,8,sea,foam);
  stroke(g,-31,10,19,7,-3,4,jade,ivory);
  sail(g,-5,0,1,full,big);
  sail(g,9,0,.69,full,big);
  poly(g,night,[-21,-5,-9,-2,11,-2,23,-7,14,6,-13,6]);
  poly(g,'#aa4330',[-18,-3,-9,0,10,0,20,-4,13,4,-13,4]);
  stroke(g,-21,-5,23,-7,9,2.8,gold,ivory);
  if(!small)for(var j=-12;j<14;j+=6)oval(g,j,2,1,1,gold);
  stroke(g,-27,7,25,0,6,4,jade,foam);
  stroke(g,11,6,24,-3,6,3,foam,ivory);
  g.restore();
}
//  등불 아래 반사된 빛은 바다에 닿는 쪽으로 길어진다.
function port(g,x,y,lit,t){
  place(g,x,y,0,1);
  poly(g,night,[-14,0,-7,-4,-4,-4,-3,-11,3,-11,5,-3,12,0]);
  poly(g,red,[-3,-5,-3,-10,3,-10,3,-5]);
  poly(g,night,[-9,-13,-5,-12,0,-16,5,-12,9,-13,5,-9,-5,-9]);
  stroke(g,-9,-13,9,-13,6,1.8,red,gold);
  oval(g,0,-8,2,2,lit?ivory:gold);
  if(lit)spark(g,0,-8,5+sin(t*14),gold,.95);
  stroke(g,-16,0,15,0,2,4,jade,ivory);
  stroke(g,-6,4,8,4,1,2,sea,gold);
  g.restore();
}
function signal(g,x,y,d,ward,calm){
  var f=calm?1:out(d/.22);
  place(g,x,y,0,.8+.2*f);
  if(ward){
    poly(g,night,[-11,-5,0,-2,11,-5,8,1,0,5,-8,1]);
    poly(g,jade,[-10,-4,0,-1,10,-4,7,0,0,4,-7,0]);
    poly(g,ivory,[-9,-4,0,-2,9,-4,0,0]);
    poly(g,gold,[0,-3,2,0,0,3,-2,0]);
  }else{
    for(var i=-1;i<=1;i+=2){
      stroke(g,0,3,i*(10+3*f),-5,6*i,4,jade,ivory);
      stroke(g,0,5,i*(7+3*f),0,3*i,2.5,red,gold);
    }
  }
  g.restore();
}
D.skfx.kind('searoad',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1,big=a.big;
  var t=v.gclk-a.at,d=a.ports.length?v.gclk-a.mark:0;
  var wind=calm?1:out(t/a.wait),run=a.fin?(calm?.36:ramp(d/.96)):0;
  var turn=calm?0:t,z=calm?0:sin(t*11),i,w;
  var high=a.high&&!a.deep,baseline=a.deep?(big?78:61):high?41:-27;
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((a.fin?v.gclk-a.mark-.58:t-a.wait-.58)/.49);
    g.save();g.scale(a.dir,1);
    if(big){
      var sun=baseline-5-6*wind;
      oval(g,0,sun,15,15,gold);oval(g,0,sun,13,13,'#ff632f');
      for(i=-1;i<=1;i+=2){
        stroke(g,0,baseline+2,56*i,5,22*i,8,sea,jade);
        stroke(g,0,baseline+2,56*i,5,22*i,2,gold,ivory);
        stroke(g,0,high?-36:38,56*i,5,-13*i,7,sea,foam);
        port(g,56*i,5,a.fin,turn);
        if(!small)ship(g,i*(37-29*run),high?-23:29,.53,turn+i,wind,true,true);
      }
      port(g,0,high?-33:41,a.fin,turn);
    }else{
      stroke(g,-63,baseline+1,62,baseline+5,13,7,sea,jade);
      stroke(g,-63,baseline+1,62,baseline+5,13,2,gold,foam);
      port(g,49,baseline+6,a.fin,turn);
    }
    var mx=(big?-30:-42)*(1-wind*.63)+(big?62:54)*run;
    ship(g,mx,baseline+z,big?1.08:.91,turn,.15+.85*wind,big,small);
    g.restore();
    for(i=0;i<a.ports.length;i++){
      w=v.vu[a.ports[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      signal(g,(w.x-a.x)*16,(w.y-a.y)*16+7,d,a.ward,calm);
    }
  }finally{g.restore();}
}});
// 물결 끝이 양쪽으로 갈라지고, 물보라만 더 멀리 날아간다.
M.solo.jangbogo={floor:0,delay:.02,span:1.1,
  scene:function(g,p){
    if(p.landed)return;
    var k=out(p.t/p.stop);
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x+i*33,p.y+4,p.x+i*(23-17*k),p.y+9,-9*i,3,jade,ivory);
  },
  draw:function(g,p,t){
    var k=out(t),rise=sin(Math.PI*t),s,j;
    for(s=-1;s<=1;s+=2){
      place(g,p.x+s*(26+41*k),p.y+21,0,.35+rise*.78);g.scale(s,1);
      g.fillStyle=sea;g.beginPath();g.moveTo(-42,9);
      g.bezierCurveTo(-6,8,-21,-30,8,-27);
      g.quadraticCurveTo(-2,-20,1,-8);g.lineTo(13,4);g.fill();
      stroke(g,-41,9,7,-27,-24,9,jade,foam);
      stroke(g,-26,9,6,-26,-16,4,sea,ivory);
      stroke(g,7,-27,15,-15,-9,5,foam,ivory);
      for(j=0;j<6;j++){
        var x=8+j*2,y=-26+28*t*t-(9+j%3*7)*rise;
        oval(g,x,y,1,1.8,foam);
      }
      g.restore();
    }
  }
};
})(DS);
