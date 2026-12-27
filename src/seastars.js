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
  var width=v.W/v.k||176;
  a.side=x<66?1:x>width-66?-1:-a.sign;
  a.offset=Math.max(21,Math.min(45,(a.side<0?x:width-x)-23));
  a.base=Math.max(-5,Math.min(36,46-y));
  a.height=Math.max(10,Math.min(34,y-19));
  c.dim(.44).castPose(sea?sky:gold).pose('rise',Math.min(.34,end*.33),3).sfx(sea?'water':'starFall');
  c.fx('seaStars',{x:a.x,y:a.y,dur:end+.55,a:a});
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
function beacon(g,t,flip,short){
  var red='#d34043',shade='#37658b';
  poly(g,ink,[-15,2,-7,-5,7,-4,15,2,8,5,-13,4]);
  poly(g,shade,[-12,1,-6,-5,6,-3,2,1]);
  poly(g,ice,[-7,0,-4,-24,4,-24,7,0]);
  poly(g,red,[-6,-7,-5,-14,5,-14,6,-7]);
  poly(g,'#16254180',[2,0,1,-24,4,-24,7,0]);
  g.fillStyle=ink;g.fillRect(-1.5,-5,3,5);g.fillRect(-1,-19,2,3);
  poly(g,ink,[-8,-26,8,-26,5,-22,-5,-22]);
  g.fillStyle=gold;g.fillRect(-8,-26,16,1);
  g.fillStyle='#ffe389';g.fillRect(-4,-32,8,6);
  for(var i=-1;i<=1;i++){g.fillStyle=ink;g.fillRect(i*4-.5,-32,1,6);}
  poly(g,red,[-7,-32,0,-39,7,-32]);poly(g,'#832645',[0,-39,7,-32,2,-32]);
  if(!short){
    var z=flip*52*cos(t*2*pi);
    poly(g,'#ffe08441',[0,-30,z,-36,z,-24,0,-28]);
    stroke(g,0,-29,z,-30,0,1.4,gold,ice);
    B.glow(g,0,-29,13,'#ffad32',.85);
  }
  B.spark(g,0,-29,4,ice,1);
}
// 열두 개의 손잡이와 놋쇠 테. 먼저 돌던 키가 마지막 타격에서 반대로 잠긴다.
function wheel(g,a,t,d,still){
  var turn=still?0:(a.fin?pi-out(d*3)*2.3:Math.min(1,t/a.end)*pi);
  place(g,0,0,turn,.91);
  oval(g,0,0,16,16,'#102548b8');ring(g,0,0,14,14,ink,5);
  ring(g,0,0,14,14,'#965036',3);ring(g,0,0,15.6,15.6,gold,.85);
  for(var i=0;i<12;i++){
    var c=i<a.n?gold:'#795643';
    poly(g,c,[-1.4,-4,-.6,-14,.6,-14,1.4,-4]);
    poly(g,c,[-1,-15,-2,-19,0,-22,2,-19,1,-15]);
    oval(g,0,-14,1.15,1.15,i<a.n?ice:'#241c2a');
    if(i===a.n-1)B.spark(g,0,-19,4,ice,1);
    g.rotate(pi/6);
  }
  oval(g,0,0,5,5,'#713833');ring(g,0,0,4.5,4.5,gold,1.2);
  B.spark(g,0,0,a.fin?6:3.6,ice,1);g.restore();
}
function water(g,a,v,t,d){
  var mini=spare(v),still=v.calmN,hit=a.n?1-sat(d*5):0,back=a.fin?out(d*2.8):0;
  var angle=still?0:a.big?2*pi*sat(t/a.end)-back*pi*1.52:0;
  var w=still?28:18+17*out(t*3)+8*back;
  oval(g,0,4,w,w*.55,'#144e83a3');
  ring(g,0,4,w,w*.55,sky,.85);
  for(var i=0;i<(a.big?3:2);i++){
    var k=angle+2*pi*i/(a.big?3:2);
    place(g,0,4,0,1);g.scale(1,.62);g.rotate(k);
    if(a.big){
      // 파도 안쪽의 흰 거품까지 함께 꺾어 물살의 반전을 보여 준다.
      g.scale(1,a.fin?-1:1);
      stroke(g,-w*.87,-w*.42,w,2,-w*1.32,10,blue,sky);
      stroke(g,-w*.75,-w*.42,w-4,-7,-w*1.22,4,sky,ice);
      if(!mini)for(var j=0;j<6;j++)oval(g,w-j*.45,-j*3+hit*4,1,1+j*.17,ice);
    }else{
      var r=still?w:w-(1-back)*20*(1-cos(t*2*pi/a.first))*.5;
      stroke(g,-r,6,-3,-r+11,-r,10,blue,sky);
      stroke(g,-r-1,5,-6,-r+8,-r,4,sky,ice);
      stroke(g,-14,-r+4,-8,-r+14,-10,3,ice,sky);
    }
    g.restore();
  }
  if(hit)ring(g,0,3,w+5*(1-hit),w*.57,ice,hit*2);
  var z=(still?.7:mini?.73:1)*(still?1:out(t*9))*(1-.31*back);
  place(g,a.side*a.offset,a.base-(a.big?17:0),0,z);
  if(a.big)wheel(g,a,t,d,still);else beacon(g,still?0:t/a.first,-a.side,mini);
  g.restore();
}
// 별의 다섯 모서리마다 빛을 받는 면과 그늘을 따로 그린다.
function jewel(g,x,y,r,angle,col,light){
  place(g,x,y,angle,r);
  for(var i=0;i<5;i++){
    poly(g,light,[0,0,-.28,-.37,0,-1]);poly(g,col,[0,0,0,-1,.28,-.37]);g.rotate(pi*.4);
  }
  oval(g,0,0,.16,.16,ice);g.restore();
}
function twins(g,a,v,t,d){
  for(var i=0;i<2;i++){
    var k=i?1:-1,q=sat(i?(t-a.first)/(a.end-a.first):t/a.first),arrival=a.n>i;
    if(i&&a.n<1||arrival&&a.n!==i+1)continue;
    var x=k*(v.calmN?0:32*(1-q*q)),y=v.calmN?-10:-a.height*(1-q*q*q);
    var col=i?'#ec7728':'#5182ff',light=i?gold:sky;
    if(arrival){
      var h=out(d*2.6);
      if(h>=1)continue;
      g.save();g.globalAlpha*=1-h;
      ring(g,0,4,10+22*h,4+10*h,light,2);
      if(!spare(v))for(var j=0;j<5;j++){
        var b=j*pi/5;
        jewel(g,cos(b)*h*26,-sin(b)*h*21,3.4,d*6,col,light);
      }
      g.restore();continue;
    }
    if(!spare(v)){
      stroke(g,40*k,-a.height-4,x,y,-k*12,8,col,light);
      stroke(g,32*k,-a.height-7,x,y,-k*9,3,light,ice);
      B.glow(g,x,y,16,col,.68);
    }
    jewel(g,x,y,i?12:9,v.calmN?0:k*q*3,col,light);
  }
}
function skywhale(g,a,v,t,d){
  var q=sat((t-a.first)/(a.end-a.first)),mini=spare(v);
  var arc=sin(pi*q),appear=ramp(q*4),plunge=a.fin?out(d*4):0;
  var s=mini?.53:.78,dir=v.calmN?0:-.6*cos(q*pi)+.25*q;
  // 튀어 오를 때까지 이은 선은 등에 그대로 남고, 코끝이 마지막 별을 찍으면 수면 밑으로 사라진다.
  var x=v.calmN?0:-19-13*arc+6*plunge,y=v.calmN?-14:-12-(a.height-12)*arc-6*q+16*plunge;
  if(plunge<1){
    place(g,x,y,dir,s*(1-plunge));
    var stars=M.whaleStars;
    if(appear&&a.n>=6){
      g.save();g.globalAlpha*=appear;M.whale(g,q);g.restore();
    }
    if(appear<1||a.n<6)for(var i=0;i<Math.min(6,a.n);i++){
      var n=i*2;
      if(n)B.line(g,stars[n-2],stars[n-1],stars[n],stars[n+1],1.4,sky,1);
      B.spark(g,stars[n],stars[n+1],i===a.n-1?7:4,gold,1);
    }
    g.restore();
  }
  if(!a.fin)jewel(g,0,2,4+q*3,v.calmN?0:t,gold,ice);
  else ring(g,0,2,10+plunge*24,4+plunge*9,sky,1.6);
}
D.skfx.kind('seaStars',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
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
