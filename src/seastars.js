// 해솔과 별하. 물살의 방향과 별자리의 점은 실제로 들어온 타격 신호로만 바꾼다.
(function(D){
'use strict';
var T=D.seaStars={},M=D.ultMotion,P=M.pen,B=D.stellar.brush,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,sat=B.sat,ramp=P.ramp;
var ink='#101c3f',gold='#ffca60',ice='#f0fffa',sky='#72eeed',blue='#2372b2';
function spare(v){return v.lite||v.lowFx||v.calmN||v.fxK<1;}
function ring(g,x,y,w,h,c,weight){
  g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.strokeStyle=c;g.lineWidth=weight;g.stroke();
}
T.start=function(c,big,sea){
  var v=c.V,beats=c.S.beats,end=beats[beats.length-1];
  var a=c.voyage={big:big,sea:sea,sign:c.s,n:0,fin:false,cancel:false,at:v.gclk,mark:v.gclk,
    first:beats[0],end:end,x:sea?c.ux:c.cx,y:sea?c.uy:c.cy};
  var cam=v.cam||{},x=a.x*16+8-(cam.x||0),y=a.y*16+8-(cam.y||0);
  // 등대는 사람 옆에 세운다. 위쪽 여백이 적을 때는 등대와 고래가 화면 안에서 출발한다.
  if(sea){
    var width=v.W/v.k||176;
    a.side=x<66?1:x>width-66?-1:-a.sign;
    a.offset=Math.min(57,(a.side<0?x:width-x)-(big?32:22));
    a.base=Math.max(-7,62-y);
  }else a.height=Math.max(10,Math.min(34,y-19));
  c.dim(.44).castPose(sea?sky:gold).pose('rise',Math.min(.34,end*.33),3).sfx(sea?'water':'starFall');
  c.fx('seaStars',{L:sea?0:1,x:a.x,y:a.y,dur:end+.55,a:a});
};
T.tap=function(c,last){
  var a=c.voyage;
  a.n++;a.mark=c.V.gclk;a.fin=last;
  if(last){
    c.boom(a.sea?'quakeHit':'meteorHit').shake(a.big?.29:.16).stop(.05);
    c.light(a.x,a.y,36,a.sea?sky:gold,.56,.25);
  }else if(!a.big||a.n%3===0)c.sfx(a.sea?'water':'starFall');
};
T.cancel=function(c){
  if(c.voyage)c.voyage.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
// 암초와 전망대. 불빛이 멀리 뻗었다 돌아오는 방향으로 물마루가 인다.
function beacon(g,t,flip,hit){
  var x=flip*(30+56*cos(t)),y=17*sin(t)-20;
  poly(g,'#ffe07059',[0,-30,x,y-8,x,y+8,0,-28]);
  stroke(g,0,-29,x,y,0,1.6,gold,ice);
  var red='#d34043',shade='#37658b';
  poly(g,ink,[-15,2,-7,-5,7,-4,15,2,8,5,-13,4]);
  poly(g,shade,[-12,1,-6,-5,6,-3,2,1]);
  poly(g,ice,[-7,0,-4,-24,4,-24,7,0]);
  poly(g,red,[-6.4,-5,-5.8,-10,5.8,-10,6.4,-5]);
  poly(g,red,[-5,-15,-4.5,-20,4.5,-20,5,-15]);
  poly(g,'#16254180',[2,0,1,-24,4,-24,7,0]);
  g.fillStyle=ink;g.fillRect(-1.5,-5,3,5);g.fillRect(-1,-19,2,3);
  poly(g,ink,[-8,-26,8,-26,5,-22,-5,-22]);
  g.fillStyle=gold;g.fillRect(-8,-26,16,1);
  g.fillStyle='#ffe389';g.fillRect(-4,-32,8,6);
  for(var i=-1;i<=1;i++){g.fillStyle=ink;g.fillRect(i*4-.5,-32,1,6);}
  poly(g,red,[-7,-32,0,-39,7,-32]);poly(g,'#832645',[0,-39,7,-32,2,-32]);
  oval(g,0,-29,10,10,'#ffce4538');
  B.spark(g,0,-29,5+hit*4,ice,1);
}
// 열두 손잡이와 놋쇠 테. 실제 타격 수만큼만 불을 켠다.
function wheel(g,a,turn){
  place(g,0,0,turn,1);
  oval(g,0,0,16,16,'#102548de');
  for(var j=0;j<2;j++){
    g.beginPath();
    for(var i=0;i<12;i++){
      if((i<a.n)===!!j){
        g.moveTo(-1.3,-4);g.lineTo(-.7,-16);g.lineTo(-2,-19);
        g.lineTo(0,-22);g.lineTo(2,-19);g.lineTo(.7,-16);g.lineTo(1.3,-4);
      }
      g.rotate(pi/6);
    }
    g.fillStyle=j?gold:'#b86e3f';g.fill();g.strokeStyle=ink;g.lineWidth=.55;g.stroke();
  }
  ring(g,0,0,14,14,ink,4.5);ring(g,0,0,14,14,'#975036',3);
  ring(g,0,0,15.6,15.6,gold,.85);
  for(i=0;i<12;i++){
    g.fillStyle=i<a.n?ice:ink;g.fillRect(-1,-15,2,2);
    if(i===a.n-1)B.spark(g,0,-19,4,ice,1);
    g.rotate(pi/6);
  }
  oval(g,0,0,5,5,'#713833');ring(g,0,0,4.5,4.5,gold,1.2);
  B.spark(g,0,0,a.fin?6:3.6,ice,1);g.restore();
}
// 물을 말아 올린 세 갈래가 키를 따라 한꺼번에 방향을 튼다.
function vortex(g,w,turn,mini){
  place(g,0,4,0,w/70);g.scale(1,.63);g.rotate(turn);
  for(var i=0;i<3;i++){
    g.beginPath();g.moveTo(72,-18);
    g.bezierCurveTo(70,74,-65,72,-33,-7);
    g.quadraticCurveTo(-31,26,7,22);
    g.bezierCurveTo(42,20,59,-3,53,-40);
    g.quadraticCurveTo(68,-32,63,-9);g.closePath();
    g.fillStyle='#0a427b';g.fill();g.strokeStyle=sky;g.lineWidth=2;g.stroke();
    g.beginPath();g.moveTo(72,-18);
    g.bezierCurveTo(70,74,-65,72,-33,-7);
    g.bezierCurveTo(-34,50,46,35,57,2);
    g.quadraticCurveTo(56,9,51,16);g.quadraticCurveTo(65,7,72,-18);
    g.fillStyle='#14a3b1';g.fill();
    g.strokeStyle=ice;g.lineWidth=2.4;g.stroke();
    if(!mini){
      stroke(g,48,-12,-23,28,-39,4,blue,sky);
      g.beginPath();
      for(var j=0;j<6;j++)g.rect(67-j*j*.66,9+4*j,1.6,2);
      g.fillStyle=ice;g.fill();
    }
    g.rotate(2*pi/3);
  }
  g.restore();
}
// 밀물은 암초를 감싸며 안으로 모이고 끝 박자에 흰 포말이 멀리 터진다.
function surf(g,w,t,hit,mini){
  g.beginPath();
  var x=0,y=0;
  for(var i=0;i<=49;i++){
    var k=pi*i/24,r=w+2*sin(9*k+t*5)+1.5*cos(6*k-t*7);
    var u=r*cos(k),v=4+.56*r*sin(k);
    if(i===1)g.moveTo((u+x)/2,(v+y)/2);
    else if(i)g.quadraticCurveTo(x,y,(u+x)/2,(v+y)/2);
    x=u;y=v;
  }
  g.closePath();g.fillStyle='#10488072';g.fill();
  g.lineWidth=12+4*hit;g.strokeStyle=ink;g.stroke();
  g.lineWidth-=2;g.strokeStyle='#13a4b8';g.stroke();
  g.lineWidth=2+2*hit;g.strokeStyle=ice;g.stroke();
  if(!mini)ring(g,0,4,w-7,w*.54-3,sky,1);
}
// 물마루가 붙을 때는 안으로, 마지막 썰물에는 두 갈래로 바깥을 향해 부서진다.
function curl(g,w,away,h){
  for(var s=-1;s<=1;s+=2){
    place(g,s*(w-4),9,0,1);
    g.scale(away?s:-s,h);
    g.beginPath();g.moveTo(-21,4);g.bezierCurveTo(-10,-3,-15,-24,2,-24);
    g.quadraticCurveTo(14,-24,13,-13);g.bezierCurveTo(6,-20,-1,-8,14,1);
    g.quadraticCurveTo(1,13,-21,4);
    g.fillStyle=blue;g.fill();g.lineWidth=1.2;g.strokeStyle=sky;g.stroke();
    stroke(g,-16,4,2,-21,-13,6,sky,ice);
    g.beginPath();g.moveTo(-10,-13);
    g.bezierCurveTo(-8,-29,16,-29,13,-12);
    g.quadraticCurveTo(10,-17,8,-11);g.quadraticCurveTo(4,-22,1,-14);
    g.quadraticCurveTo(0,-22,-10,-13);g.fillStyle=ice;g.fill();
    g.restore();
  }
}
function water(g,a,v,t,d){
  var mini=spare(v),still=v.calmN,hit=a.n&&!still?1-sat(d*5):0;
  var u=still?0:sat(t/a.end),back=a.fin&&!still?out(d*3.6):0;
  var turn=4.6*u*u-3.3*back,z=(mini?1.1:1.38)*(still?1:out(t*7))*(1-.17*back);
  if(!still)g.globalAlpha*=ramp(t*8);
  if(a.big){
    var r=still?61:22+43*out(t*4)+17*back+3*hit;
    oval(g,0,4,r,r*.6,'#143c73a3');
    vortex(g,r,turn,mini);
    if(a.fin&&!still)surf(g,26+50*back,t,hit,mini);
  }else{
    var w=still?54:68-27*ramp(2*u)+9*ramp(4*u-3)+26*back;
    surf(g,w,still?0:t,hit,mini);
    curl(g,w,a.fin&&!still,(mini?.53:.72)+.29*hit+.34*back);
  }
  place(g,a.side*a.offset,a.base-(a.big?24:0),0,z);
  if(a.big)wheel(g,a,turn);else beacon(g,still?0:2*pi*u,-a.side,hit);
  g.restore();
}
// 다섯 꼭짓점은 보석처럼 깎고 가운데엔 두 얼굴을 남긴다. 작은 별은 같은 윤곽만 쓴다.
function jewel(g,x,y,r,angle,warm,press,small){
  place(g,x,y,angle,r);
  g.scale(1+press*.25,1-press*.31);
  var col=warm?'#ffdc55':'#99e5ff',edge=warm?'#e97a24':'#4268db';
  g.lineJoin='round';
  poly(g,small===2?'transparent':col,[0,-1,.3,-.4,.98,-.29,.48,.19,.61,.84,0,.54,-.61,.84,-.48,.19,-.98,-.29,-.3,-.4]);
  g.lineWidth=.24;g.strokeStyle=ink;g.stroke();
  g.lineWidth=.1;g.strokeStyle=small?ice:edge;g.stroke();
  if(!small){
    g.beginPath();
    for(var i=0;i<5;i++){
      g.moveTo(0,-.9);g.lineTo(.28,-.37);g.lineTo(0,-.46);g.rotate(pi*.4);
    }
    g.fillStyle=edge;g.fill();
    for(i=-1;i<=1;i+=2){
      oval(g,i*.2,-.035,.075,.13-.1*press,ink);
      oval(g,i*.34,.15,.089,.055,'#ff8296');
    }
    g.beginPath();g.moveTo(-.14,.12);g.quadraticCurveTo(0,warm?.48:.29,.14,.12);g.fillStyle=ink;g.fill();
    B.spark(g,-.16,-.52,.15,ice,1);
  }
  g.restore();
}
// 실제로 별이 닿아야 바깥으로 튄다. 각성에서는 등에 있던 별 여섯이 양옆으로 흩어진다.
function burst(g,a,v,d){
  if(!a.n||d>.39)return;
  var fin=a.fin,h=v.calmN?.8:out(d*4),w=(a.big?55:fin?48:36)*h+6;
  g.save();g.globalAlpha*=1-ramp((d-.14)*4);
  ring(g,0,3,w,w*.4,fin?gold:sky,2.4-h);
  if(!spare(v)&&h>0){
    jewel(g,0,0,w*.65,0,fin,1,2);
    for(var j=0;j<(fin?6:4);j++){
      var k=j%2?1:-1,b=j>>1;
      jewel(g,k*w*(1-.18*b),4+(15-21*b)*h,7-h,k*h,b===1,0,true);
    }
  }
  g.restore();
}
function comet(g,x,y,r,angle,alpha){
  if(alpha<=0)return;
  place(g,x,y,angle,r);
  g.globalAlpha*=alpha;
  poly(g,'#719cffbc',[-1,0,1,0,0,-4]);
  poly(g,'#ff9abc',[-.72,0,.72,0,0,-4]);
  poly(g,'#fff4a9',[-.36,0,.36,0,0,-4]);
  g.restore();
}
function twins(g,a,v,t,d){
  var still=v.calmN;
  burst(g,a,v,d);
  for(var i=0;i<2;i++){
    var k=i?1:-1,q=sat(i?(t-a.first)/(a.end-a.first):t/a.first),hit=a.n>i;
    if(hit&&a.n!==i+1)continue;
    var r=(i?15+7*q:17)*(still?.8:1),h=hit?out(d*4):0;
    var left=a.x*16+8-((v.cam&&v.cam.x)||0),room=k*a.sign<0?left:v.W/v.k-left;
    var span=Math.max(18,Math.min(i?49:79,room-17));
    var x=k*(still?Math.min(32,span):hit?Math.min(span,40)*h:span*(1-q*q));
    var y=still?-a.height:hit?-3-23*sin(pi*sat(d*2.4)):-3-(a.height-3)*(1-q*q);
    g.save();
    if(hit)g.globalAlpha*=1-ramp((d-.19)*4);
    if(!spare(v))comet(g,hit?0:x,hit?-3:y,r,k*.93,sat(q*2)*(1-h));
    jewel(g,x,y,r*(1-h*.36),still?0:k*(hit?.42*h:.46*(1-q)),i,hit&&!still?1-sat(d*10):0);
    g.restore();
  }
}
function skywhale(g,a,v,t,d){
  var q=sat((t-a.first)/(a.end-a.first)),still=v.calmN,stars=M.whaleStars;
  var dive=a.fin?out(d*4):0,arc=sin(pi*q),s=spare(v)?.72:.94;
  var dir=still?0:-.38+.99*q*q,x=still?-27:-36+14*q,y=still?-a.height:-15-(a.height-15)*arc-6*q;
  // 여섯 점이 다 찍힌 뒤에만 고래가 나타난다. 코끝에서 솟은 금빛 별을 따라 내리꽂는다.
  if(dive<1){
    place(g,x,y+(still?0:23*dive),dir,s);
    g.globalAlpha*=1-dive;
    if(a.n>=6)M.whale(g,still?.16:q);
    else for(var i=0;i<a.n;i++){
      var n=i*2;
      if(n)B.line(g,stars[n-2],stars[n-1],stars[n],stars[n+1],1.4,sky,1);
      B.spark(g,stars[n],stars[n+1],i===a.n-1?7:4,gold,1);
    }
    g.restore();
  }
  if(a.fin)burst(g,a,v,d);
  var u=still?0:sat((q-.55)/.45),rise=still?0:sin(pi*sat(d*2.5));
  if(a.n<6)jewel(g,0,still?-24:-a.height*(1-sat(t/a.first)),13,0,false,0);
  else{
    var sx=still?12:36*(1-u*u)+44*dive,sy=still?-23:-3-(a.height-3)*(1-u*u)-22*rise;
    var r=14+16*u*u;
    if(!spare(v))comet(g,a.fin?0:sx,a.fin?-3:sy,r,.63,u*(1-dive));
    jewel(g,sx,sy,r*(1-.62*dive),still?0:.34*(1-u),true,a.fin&&!still?1-sat(d*10):0);
  }
}
D.skfx.kind('seaStars',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  var t=Math.max(0,v.gclk-a.at),d=Math.max(0,v.gclk-a.mark);
  g.save();
  try{
    g.translate(x,y);g.scale(a.sea?1:a.sign,1);
    g.globalAlpha*=a.fin?1-ramp(d*2.1):1;
    if(a.sea)water(g,a,v,t,d);
    else if(a.big)skywhale(g,a,v,t,d);
    else twins(g,a,v,t,d);
  }finally{g.restore();}
}});
// 큰 그림이 겹치지 않게 시전자 쪽에는 손에서 흐르는 물과 별빛만 남긴다.
M.solo.haesol.scene=function(g,p){
  for(var i=-1;i<=1;i+=2)stroke(g,p.x,p.y+4,p.x+22*i,p.y+6,-10*i,2*(1-p.tail),blue,sky);
};
M.solo.byeol.scene=function(g,p){B.spark(g,p.x,p.y-10,5,gold,1-p.tail);};
})(DS);
