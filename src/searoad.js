// 청해진. 순풍을 타고 나란히 가는 여섯 척과 세 항구에서 양쪽으로 갈라지는 배들.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var sin=Math.sin,night='#12234a',sea='#125c97',jade='#09bdb2',foam='#b9fff1',ivory='#fff6ce',gold='#ffca48',red='#e83928';
var spark=D.stellar.brush.spark,stamp=P.stamps(true);
// 칸에 있던 사람 전부가 가호를 받지는 않는다. 더 센 가호에 막혔거나 같은 순간에 교체된 경우를 뺀다.
function read(c,events,i){
  var a=c.voyage,key=a.ward?'shd':'quick';
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t!=='buff'||e.s!==key||!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.u.side!==c.u.side)continue;
    if(a.ward?M.wardEvent(c,w,events,i,keel):M.bestow(c,events,i,key,wind))a.ports.push(e.id);
  }
}
// 큰 배가 떠난 뒤 남은 보호막만큼 뱃전이 짧아지고, 실제로 공격할 때만 뒤로 물살이 뻗는다.
function keel(g,a,w,v){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.62))return;
  var half=2+6*w.vow.shd.p/w.vow.full;
  stroke(g,-half,-2,half,-2,5,3,sea,foam);
}
function wind(g,a,w,v,front,spn,pose){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.62))return;
  var n=!v.calmN&&(pose==='atk'||w.lunge&&w.lunge.t<.7)?13:8;
  stroke(g,-2,-1,-n,-5,-4,2.6,red,ivory);
  stroke(g,-3,0,-n+1,-2,-2,1.6,jade,gold);
}
D.searoad={
  start:function(c,big){
    var v=c.V,b=c.S.beats[0];
    if(!c.calm)c.windup=c.v&&c.v.skp;
    var a=M.bindCast(c,'voyage',read,{big:big,wait:b,dir:c.u.face<0?-1:1,fin:false,cancel:false,ports:[]});
    // 짧은 도감은 부대 위아래에 바다를 나눈다. 긴 전장은 기술 이름을 피해 먼 수평선까지 띄운다.
    var h=v.H/v.k||122,w=v.W/v.k||176,k=a.k=Math.min(1.28,w/176,h/120);
    var x=c.ux*16+8,y=c.uy*16+8,l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
    a.x=Math.max(l+86*k,Math.min(l+w-86*k,x));
    a.y=Math.max(top+60*k,Math.min(top+h-60*k,y));
    a.depth=Math.min(27,Math.max(0,(a.y-top)/k-60));
    a.long=(top+h-a.y)/k>97;
    c.fx('searoad',{x:c.ux,y:c.uy,dur:b+(big?1.76:1.47),a:a});
  },
  arrive:function(c,last){
    var a=c.voyage;
    a.ward=a.big!==last;a.fin=last;a.mark=c.V.gclk;a.ports.length=0;
  },
  cancel:function(c){
    c.voyage.cancel=true;M.cancelCast(c);
  }
};
// 돛대와 대나무 살은 한 번만 그려 두고 돛을 펴는 높이와 깃발 끝의 바람은 배마다 달리한다.
function sails(g,big){
  for(var i=0;i<(big?3:2);i++){
    place(g,i===2?-14:i===1?10:big?-2:-5,0,0,i===2?.54:i===1?.71:1);
    poly(g,night,[-8,-21,5,-19,8,-15,10,-8,9,-3,-10,-1,-6,-8,-6,-15]);
    poly(g,big?red:ivory,[-6.5,-19.5,4,-18,7,-14,9,-7,8,-4,-8,-2.5,-5,-8,-5,-15]);
    poly(g,big?'#ff8e32':'#6fc8cc',[-6.5,-19.5,-2,-18,-1,-13,-1,-4,-8,-2.5,-5,-8,-5,-15]);
    for(var j=0;j<3;j++)stroke(g,-6,-16+j*4,6+j,-15+j*4,1.3,1.35,big?'#9c2426':sea,big?gold:night);
    g.restore();
  }
}
function hull(g){
  // 선미 누각과 현등이 기울 때도 돛대와 선체는 같은 각도로 흔들린다.
  poly(g,night,[-19,-5,-19,-11,-12,-11,-12,-2]);
  g.fillStyle=gold;g.fillRect(-18,-9,2,3);g.fillRect(-15,-9,2,3);
  poly(g,sea,[-22,-12,-16,-13,-9,-11,-12,-9,-19,-10]);
  stroke(g,-22,-12,-9,-11,2,1.4,gold,ivory);
  poly(g,night,[-23,-8,-11,-3,10,-3,24,-9,15,6,-14,6]);
  poly(g,'#a53c27',[-19,-5,-9,-1,10,-1,21,-6,14,4,-13,4]);
  stroke(g,-23,-8,24,-9,13,3,gold,ivory);
  for(var j=-12;j<14;j+=6)oval(g,j,2,1,1,gold);
  stroke(g,10,-17,22,-7,1,1.3,night,gold);
  // 배 옆으로 밀려난 물이 두 번 말리고 선미 뒤에서 잘게 부서진다.
  g.fillStyle=sea;g.beginPath();g.moveTo(-40,8);
  g.quadraticCurveTo(-34,10,-28,4);g.quadraticCurveTo(-26,7,-17,3);
  g.bezierCurveTo(-7,7,15,6,22,-2);g.quadraticCurveTo(18,9,6,9);
  g.quadraticCurveTo(-1,10,-8,8);g.quadraticCurveTo(-18,12,-25,8);
  g.quadraticCurveTo(-32,12,-40,8);g.fill();
  stroke(g,2,7,25,-5,6,4,jade,ivory);
  stroke(g,-26,4,-5,6,5,3,jade,foam);
  stroke(g,-39,8,-25,4,3,2.5,jade,foam);
}
function wake(g){stroke(g,0,0,-12,1,3,3,jade,ivory);}
function ship(g,x,y,k,t,full,big){
  var r=sin(t*11),m=big?-2:-5;
  place(g,x,y+r*k,.054*r,k);
  g.fillStyle=night;g.fillRect(m-1,-25,2,23);g.fillRect(9,-17,1.4,15);
  if(big)g.fillRect(-15,-13,1.4,11);
  poly(g,big?gold:red,[m,-25,m-7,-24,m-16,-26+r*3,m-12,-22+r*2,m-17,-20+r*3,m,-22]);
  g.save();g.scale(1,full);
  stamp(g,big?'three':'two',-21,-22,40,23,sails,big);
  g.restore();stamp(g,'keel',-41,-18,68,30,hull);
  // 포말이 뱃머리에서 솟아 뒤로 흘러간다. 배가 지나간 빈 바다에 선을 남기지 않는다.
  for(var i=0;i<(k>1?4:2);i++){
    var f=t*1.6+i*.25;f-=Math.floor(f);
    var b=sin(f*Math.PI),z=23-69*f,h=7-10*(1-out(f*4))+1.5*sin(f*18);
    if(b>.007){
      place(g,z,h,0,b);stamp(g,'wake',-13,-4,14,9,wake);g.restore();
    }
  }
  g.restore();
}
function port(g,lit){
  poly(g,night,[-14,0,-7,-4,-4,-4,-3,-11,3,-11,5,-3,12,0]);
  poly(g,red,[-3,-5,-3,-10,3,-10,3,-5]);
  poly(g,night,[-9,-13,-5,-12,0,-16,5,-12,9,-13,5,-9,-5,-9]);
  stroke(g,-9,-13,9,-13,6,1.8,red,gold);
  oval(g,0,-8,2,2,lit?ivory:gold);
  if(lit)spark(g,0,-8,5,gold,.95);
  stroke(g,-16,0,15,0,2,4,jade,ivory);
  stroke(g,-6,4,8,4,1,2,sea,gold);
}
// 장면의 앞줄일수록 크게, 빠르게 지나간다. 첫 순풍에 돛을 세우고 보호막이 생길 때 먼 배가 따라붙는다.
function convoy(g,a,t,d,turn,calm){
  var u=calm?1:ramp(t/a.wait),q=calm?.5:d/1.32,far=a.long?38:-40-a.depth,near=a.long?82:51;
  var tail=1-u,i;
  place(g,64,near+2,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
  for(i=0;i<3;i++)
    ship(g,-31-i*42+q*145-tail*18,far-2+i%2*2,.56,turn+i,.24+u*.76,false);
  for(i=0;i<2;i++)
    ship(g,-37-i*76+q*193-tail*19,far+(a.long?19:16),.79,turn-i-.2,.26+u*.74,false);
  ship(g,-76+q*191-tail*12,near,a.long?1.34:1.07,turn,.19+u*.81,false);
}
// 세 포구에서 빛이 켜진 뒤 가운데 배는 해를 지나가고 나머지 배는 양쪽 포구로 갈라진다.
function harbor(g,a,t,d,turn,calm,small){
  var u=calm?1:ramp(t/a.wait),run=calm?.55:ramp(d/1.53),north=a.long?78:-25-a.depth,south=a.long?35:49;
  var sy=north-4-10*u;
  oval(g,0,sy,19,19,gold);oval(g,0,sy,16,16,'#ff632f');
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    stroke(g,0,a.long?-42:north+4,63,-7,-11,6,sea,jade);
    stroke(g,0,south,63,-7,29,9,sea,foam);
    stroke(g,0,south,63,-7,29,2,gold,ivory);
    place(g,63,-7,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
    for(var j=0;j<(small?2:3);j++){
      var q=calm?.91-j*.33:Math.max(0,.38*u+.92*d-j*.30);
      if(q<=0||q>1.32)continue;
      var x=65*sin(q*1.56),y=south-3-(south-3)*q*q;
      g.save();g.globalAlpha*=ramp(q/.18)*(1-ramp((q-.9)/.36));
      ship(g,x,y,.61-.1*q,turn+j*.6,.25+.75*u,true);
      g.restore();
    }
    g.restore();
  }
  place(g,0,south,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
  ship(g,-43+12*u+run*84,north,1.23,turn,.19+.81*u,true);
}
function crest(g,ward){
  if(ward){
    poly(g,night,[-11,-5,0,-2,11,-5,8,1,0,5,-8,1]);
    poly(g,jade,[-10,-4,0,-1,10,-4,7,0,0,4,-7,0]);
    poly(g,ivory,[-9,-4,0,-2,9,-4,0,0]);
    poly(g,gold,[0,-3,2,0,0,3,-2,0]);
  }else{
    for(var i=-1;i<=1;i+=2){
      stroke(g,0,3,i*13,-5,6*i,4,jade,ivory);
      stroke(g,0,5,i*10,0,3*i,2.5,red,gold);
    }
  }
}
// 받은 사람마다 같은 가호를 다시 그리지 않고 바람이 퍼지는 폭만 늘린다.
function signal(g,x,y,d,ward,calm){
  var f=calm?1:out(d/.22);
  place(g,x,y,0,.8+.2*f);
  if(!ward)g.scale(.76+.24*f,1);
  stamp(g,ward?'shield':'wind',-16,-9,32,18,crest,ward);
  g.restore();
}
D.skfx.kind('searoad',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var calm=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,run=a.fin?d:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((run-(a.big?1.14:.94))/.48);
    g.save();g.translate(a.x,a.y);g.scale(a.dir*a.k,a.k);
    (a.big?harbor:convoy)(g,a,t,run,calm?0:t,calm,M.compactCast(v));
    g.restore();
    if(a.fin)g.globalAlpha*=1-ramp((d-.32)/.32);
    for(var i=0;i<a.ports.length;i++){
      var w=v.vu[a.ports[i]],r=w&&M.worn(v,w,a.ward?'vow':'pace');
      if(r&&r.a===a)signal(g,w.x*16+8,w.y*16+15,d,a.ward,calm);
    }
  }finally{g.restore();}
}});
// 물결 끝이 양쪽으로 갈라지고, 물보라만 더 멀리 날아간다.
M.solo.jangbogo={floor:1,delay:.02,span:1.1,
  scene:function(g,p){
    if(p.landed)return;
    var k=out(p.t/p.stop);
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x+i*33,p.y+4,p.x+i*(23-17*k),p.y+9,-9*i,3,jade,ivory);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var k=out(t),rise=sin(Math.PI*t),s,j;
    if(p.voyage){
      var a=p.voyage;
      g.translate(a.x,a.y);g.scale(a.k,a.k);g.translate(-p.x,-p.y);
    }
    for(s=-1;s<=1;s+=2){
      place(g,p.x+s*(29+43*k),p.y+20,0,.32+rise*.57);g.scale(s,1);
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
