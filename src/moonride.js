// 달마루. 길잡이 등불이 반달을 깨우고, 말발굽이 물을 차는 순간마다 달이 찬다.
(function(D){
'use strict';
var R=D.moonride={},M=D.ultMotion,P=M.pen,B=D.stellar.brush,sat=B.sat;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var min=Math.min,max=Math.max,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#11214e',deep='#23458d',blue='#447ce7',ice='#83e5ff',white='#f4fcff',gold='#ffc454',cream='#fff7c6';
function small(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;}
function paint(k,L,fn){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v,x,y){
    if(p.a.cancel||!M.visibleCaster(v,p.a))return;
    g.save();
    try{g.translate(x,y);fn(g,p.a,v,f,p);}finally{g.restore();}
  }});
}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-.2*r,y-.23*r,x,y-r*1.58,x+.2*r,y-.23*r,x+r,y,x+.2*r,y+.23*r,x,y+1.58*r,x-.2*r,y+.23*r]);
}
function ripple(g,x,y,r,c){
  g.beginPath();g.ellipse(x,y,r,r*.32,0,0,pi*2);g.strokeStyle=c;g.lineWidth=.94;g.stroke();
}
function disk(g,r,phase,lite){
  if(!lite)B.glow(g,0,0,r*1.68,phase===1?gold:ice,.61);
  oval(g,0,0,r+1.15,r+1.15,ice);oval(g,0,0,r,r,ink);
  var w=(1-2*phase)*r;
  g.save();g.beginPath();g.arc(0,0,r,-pi/2,pi/2);
  g.ellipse(0,0,Math.abs(w),r,0,pi/2,-pi/2,w>=0);
  g.closePath();g.fillStyle=phase>.5?cream:white;g.fill();g.clip();
  if(!lite){
    oval(g,.63*r,-.37*r,.15*r,.15*r,'#eca86066');
    oval(g,.45*r,-.58*r,.07*r,.07*r,'#eca86066');
    oval(g,-.52*r,-.3*r,.17*r,.17*r,'#eca86066');
    stroke(g,-r,.26*r,r,.14*r,3,2,'#ffc4546e',white);
  }
  g.restore();
}
// 앞 무릎은 앞으로, 뒷발목은 뒤로 접는다. 발을 모았다가 땅을 차면 한 쌍씩 쭉 편다.
function legs(g,k,far){
  var c=far?'#73a5dc':white,l=far?deep:'#9fcdf9';
  for(var s=-1;s<=1;s+=2){
    var reach=sin(k+s*.8),lift=cos(k+s*.8),x=s*11,y=-12;
    var knee=x+s*(5+5*reach+2*lift),foot=x+s*(3+13*reach),h=lift*3;
    poly(g,ink,[x-4,y-3,knee-2,-6+h,foot-2,2+h,foot+3,2+h,knee+2,-6+h,x+4,y-3]);
    poly(g,c,[x-3,y-4,knee-1.36,-6+h,foot-1,1+h,foot+1,1+h,knee+1,-6+h,x+3,y-4]);
    poly(g,l,[foot-1.6,0+h,foot+1.3,0+h,foot+3,3+h,foot-2,3+h]);
    poly(g,ink,[foot-2,2+h,foot+3,2+h,foot+3,3.5+h,foot-2,3.5+h]);
  }
}
function lantern(g,x,y,r){
  place(g,x,y,0,r);
  oval(g,0,0,6,6,'#ffb53359');
  oval(g,0,0,3.5,4.5,'#ec803a');oval(g,0,-.5,2.4,3.5,cream);
  g.fillStyle=gold;g.fillRect(-2,-5,4,1.7);g.fillRect(-2,3.2,4,1.4);
  g.restore();
}
function rider(g,k,jump,thrust,lite){
  var wave=sin(k),bob=1.8*wave,sh='#b6daff';
  legs(g,k+1.62,true);
  stroke(g,-13,-17,-43,-11+5*wave,8,11,deep,ice);
  stroke(g,-13,-16,-41,-16+6*wave,6,6,blue,white);
  legs(g,k,false);
  place(g,0,bob*.35,-.12*jump,1);
  g.lineJoin='round';g.strokeStyle=ink;g.lineWidth=2;
  g.beginPath();g.moveTo(-15,-9);g.bezierCurveTo(-26,-24,-10,-23,4,-21);
  g.quadraticCurveTo(11,-21,16,-34);g.lineTo(18,-39);g.lineTo(21,-35);
  g.lineTo(25,-37);g.lineTo(24,-33);g.lineTo(34,-26);g.lineTo(32,-22);
  g.lineTo(23,-25);g.bezierCurveTo(17,-7,12,-4,3,-7);
  g.lineTo(-11,-8);g.closePath();g.stroke();g.fillStyle=white;g.fill();
  poly(g,sh,[-16,-11,-10,-15,9,-13,17,-17,23,-26,20,-17,13,-8,6,-7,-11,-9]);
  poly(g,deep,[18,-34,11,-32,2,-23,-4,-25,-10,-18,7,-19,15,-26]);
  stroke(g,18,-34,-10,-26,6,5,blue,ice);
  poly(g,ink,[30,-26,34,-26,32,-22,29,-23]);oval(g,24,-30,1.2,1,ink);
  stroke(g,21,-34,28,-24,-2,2.4,blue,ice);
  stroke(g,26,-25,11,-11,-2,2,deep,gold);
  poly(g,ink,[-14,-21,6,-21,3,-9,-7,-5,-14,-11]);
  poly(g,blue,[-13,-20,5,-20,2,-10,-7,-7,-13,-11]);
  stroke(g,-13,-11,2,-10,5,2.5,gold,cream);
  // 기수의 두 갈래 목도리와 이마의 반달, 손에 쥔 초승달 날.
  place(g,-3,-21,.14+.14*thrust-.19*jump,1);
  stroke(g,0,-14,-31,-11+6*wave,-10,7,blue,ice);
  stroke(g,0,-13,-39,-7+4*wave,9,4,deep,white);
  poly(g,ink,[-5,-14,4,-17,8,-12,2,-1,8,3,2,11,5,14,-3,13,-2,6,-6,0]);
  poly(g,blue,[-4,-14,4,-16,6,-11,1,-2,-5,-1]);
  poly(g,white,[-2,-15,3,-8,6,-15,3,-18]);
  stroke(g,-5,-1,3,-2,2,2.5,gold,cream);
  oval(g,2,-21,6.5,7.5,ink);oval(g,4,-20,4.1,5,'#ffc186');
  poly(g,deep,[-5,-23,-7,-27,4,-29,9,-23,4,-24,-1,-18]);
  poly(g,ink,[6,-21,8,-22,7,-19,6,-19]);
  stroke(g,-4,-23,9,-24,-1,2,blue,ice);
  stroke(g,0,-30,11,-31,11,4.5,gold,cream);
  var angle=-1.03+.64*thrust;
  stroke(g,4,-13,12,-11,2,5,deep,ice);
  place(g,11,-12,angle,1);
  poly(g,ink,[-23,-1.4,24,-1.4,24,1.4,-23,1.4]);
  g.fillStyle=ice;g.fillRect(-22,-1,46,.9);
  stroke(g,21,-10,21,10,-17,7,gold,cream);
  g.restore();
  if(!lite){
    var x=11+17*cos(angle),y=-12+17*sin(angle);
    stroke(g,x,y,x-5,y+7,1,1.5,gold,cream);
    lantern(g,x-5,y+10,.74);
  }
  g.restore();g.restore();
}
R.start=function(c,big){
  var origin=c.e.from||[c.ux,c.uy],tiles=c.tiles,last=tiles[tiles.length-1]||origin;
  var dx=last[0]-origin[0],dy=last[1]-origin[1];
  var beats=c.S.beats,end=beats[beats.length-1];
  var a=c.moon={id:c.u.id,x:origin[0],y:origin[1],dx:16*dx,dy:16*dy,sign:dx?Math.sign(dx):c.u.face<0?-1:1,
    at:c.V.gclk,mark:c.V.gclk,end:end,n:0,big:big,fin:false,cancel:false};
  c.dim(end+.24).castPose(ice).sfx('leap');
  a.cast=c.v&&c.v.cast;
  c.fx('moonRoad',{x:a.x,y:a.y,x1:last[0],y1:last[1],a:a,dur:end+.57});
  c.fx('moonRider',{x:a.x,y:a.y,x1:last[0],y1:last[1],a:a,dur:end+.47});
};
R.cancel=function(c){
  if(!c.moon)return;
  c.moon.cancel=true;M.cancelPose(c,c.moon);
};
R.step=function(c,last){
  var a=c.moon,hits=[];
  a.n++;a.fin=last;a.mark=c.V.gclk;
  c.hits(function(x,y,i,u){if(!u.veil)hits.push([(x-a.x)*16,(y-a.y)*16]);});
  if(hits.length)c.fx('moonEdge',{x:a.x,y:a.y,x1:a.x+hits[0][0]/16,y1:a.y+hits[0][1]/16,
    a:a,hits:hits,n:a.n,last:last,dur:last?.33:max(.145,c.V.gdt+.03)});
  if(!last){c.sfx(a.n%2?'step':'swoosh');return;}
  // 구출과 막힌 길은 여섯째 칸보다 앞에서 멈춘다. 공격한 칸과 말이 선 칸을 따로 읽는다.
  a.land=[(c.u.x-a.x)*16,(c.u.y-a.y)*16];
  c.boom(a.big?'slam':'slash').shake(a.big?.31:.18).stop(.05);
  if(a.big&&!c.calm&&!(c.V.fxK<1)){
    (c.V.scenes||[]).forEach(function(p){
      if(p.qid===c.qid&&p.caster===c.u.id&&p.sk===c.e.sk)p.moonEnd=[c.u.x*16+8,c.u.y*16+8];
    });
    c.fx('moonGuide',{x:a.x,y:a.y,x1:c.u.x,y1:c.u.y,a:a,qid:c.qid,dur:1.07});
  }
};
// 달은 출발점에 남긴다. 구출로 두 칸에서 멈춰도 뒷발로 물을 차고 뛰는 거리가 보인다.
function leap(a,v){
  var q=sat((v.gclk-a.at)/a.end),big=a.big,dt=v.gclk-a.mark;
  var pull=big?35:23,t=sat((q-(big?.52:.24))/(big?.48:.76)),land=a.fin?sat(dt/(big?.23:.17)):0;
  var air=big?.7*t+.3*land:.55*t+.45*land;
  var x=-a.sign*pull*(1-t)+a.dx*.13*t,y=a.dy*.13*t;
  if(a.land){x+=(a.land[0]-x)*land;y+=(a.land[1]-y)*land;}
  var h=4*air*(1-air);
  return {x:x,y:y,h:h,tilt:big?-.23*sin(pi*t)+.22*sin(pi*land):-.08*h,land:land};
}
paint('moonRoad',0,function(g,a,v,f){
  var lite=small(v),calm=v.calmN,q=calm?1:out((v.gclk-a.at)/a.end*1.7);
  g.globalAlpha*=P.fade(f,.08,.6);
  place(g,0,6,Math.atan2(a.dy,a.dx),1);
  var d=Math.hypot(a.dx,a.dy)*q;
  stroke(g,-7,0,d+8,0,0,15,'#1d478cbf','#4f98eab8');
  stroke(g,-8,1,d+7,1,1,6,'#2074bfaa',ice);
  stroke(g,-5,2,d+6,0,1,2.2,ice,a.big&&a.fin?gold:white);
  if(!lite)for(var i=-1;i<=1;i+=2){
    stroke(g,-5,i*3,d+5,i*4,i*11,1.5,blue,white);
    for(var j=0;j<5;j++){
      var x=d*((j+f)*.19),y=i*(6+sin(f*18+j*1.7)*2);
      star(g,x,y,1.2+j%2,cream);
    }
  }
  g.restore();
  var pos=leap(a,v),w=[pos.x,pos.y];
  var q1=sat((v.gclk-a.mark)*3.9);
  if(calm&&a.land)w=a.land;
  if(a.fin||!calm)ripple(g,w[0],w[1]+7,calm?13:5+16*q1,a.fin?gold:ice);
  if(!lite&&a.fin){
    // 첫발에서 마지막 발굽까지 실제 박자 수만큼 달이 비친다.
    stroke(g,0,16,a.dx,a.dy+16,0,3,deep,ice);
    for(i=1;i<=a.n;i++){
      var u=(i-.5)/a.n,b=sat(q1*1.65-u*.6);
      if(b<=0)continue;
      place(g,a.dx*u,a.dy*u+16,0,b);g.scale(-a.sign,1);
      disk(g,a.big?4+i*.45:6,a.big?i/5:.5,true);g.restore();
    }
  }
  if(!lite&&a.n){
    for(i=-1;i<=1;i+=2){
      var sx=w[0]+i*(8+10*q1),sy=w[1]+7-(i===1?12:8)*sin(pi*q1);
      stroke(g,w[0]+i*6,w[1]+7,sx,sy,5*i,3*(1-q1),ice,white);
      star(g,sx,sy,2*(1-q1),white);
    }
  }
});
paint('moonRider',1,function(g,a,v,f){
  var lite=small(v),calm=v.calmN,dt=v.gclk-a.mark,t=v.gclk-a.at;
  var pos=leap(a,v),w=v.vu[a.id],hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var h=calm?0:pos.h,phase=a.big?[.18,.28,.42,.60,.78,1][a.n]:.5;
  var z=lite?.69:a.big?.91:.83;
  var cam=v.cam||{},left=(cam.x||0)-a.x*16-8,top=(cam.y||0)-a.y*16-8;
  var width=v.W/v.k||176,height=v.H/v.k||124;
  var k=calm?0:t*(a.big?21:26),thrust=calm?.72:a.fin?1-pos.land*.3:.42+.31*sin(k)+.27*sat(1-dt*8);
  var r=(a.big?31:22)*(lite?.8:1),mx=max(left+r+2,min(left+width-r-2,-a.sign*(a.big?31:23)));
  var my=max(top+r+6,min(top+height-r-2,-39));
  g.globalAlpha*=P.fade(f,.09,.77);
  place(g,mx,my,0,1);g.scale(-a.sign,1);
  disk(g,r,phase,lite);
  if(!lite){
    star(g,-r,-r*.5,2.5+sin(k*.4),white);
    star(g,r*.84,-r*.72,3+sin(k*.5),cream);
  }
  g.restore();
  if(calm||a.fin&&(w.lunge||w.cast&&w.cast!==a.cast))return;
  // 높이가 좁은 도감에서는 창끝을 남겨 두고 발굽이 그리는 포물선만 낮춘다.
  var lift=a.big?31:12;
  z=min(z,max(.74,(-top-lift-7)/62));
  var x=pos.x-a.sign*hit*5,y=pos.y-2-min(lift,max(0,-top-7-62*z))*h;
  var cx=max(left+44*z,min(left+width-44*z,x)),cy=max(top+62*z+5,min(top+height-8,y));
  if(!lite){
    var dx=cx-mx,arc=min(a.big?31:12,max(0,dx*a.sign*.52)),mid=(my+r+cy)*.5-arc;
    g.save();g.globalAlpha*=min(1,1.2*h+.85*pos.land);
    g.beginPath();g.moveTo(mx,my+r);
    g.quadraticCurveTo(mx+.5*dx,mid,cx,cy);
    g.quadraticCurveTo(mx+.5*dx,mid+18,mx,my+r);
    g.fillStyle=a.big?cream:ice;g.strokeStyle=deep;g.lineWidth=2.6;g.stroke();g.fill();
    g.beginPath();g.moveTo(mx,my+r+3);g.quadraticCurveTo(mx+.5*dx,mid+24,cx,cy+3);
    g.lineWidth=1.4;g.strokeStyle=ice;g.stroke();g.restore();
  }
  place(g,cx,cy,0,z);g.scale(a.sign,1);g.rotate(pos.tilt-.14*hit);
  rider(g,k,h,thrust-.55*hit,lite);
  g.restore();
});
paint('moonEdge',1,function(g,a,v,f,p){
  var lite=small(v),u=v.calmN?.5:out(f*1.55),side=p.n%2?1:-1;
  g.globalAlpha*=1-ramp((f-.27)/.73);
  for(var i=0;i<p.hits.length;i++){
    var pt=p.hits[i],r=p.last?(a.big?18:15):8;
    place(g,pt[0],pt[1],Math.atan2(a.dy,a.dx)+side*.48,1);
    if(!lite)stroke(g,-r*.8,-r,r*.25,r,p.last?-16:-8,p.last?10:5,ink,blue);
    stroke(g,-r*.8,-r,r*.25,r,p.last?-16:-8,p.last?6:3,p.last?gold:ice,white);
    star(g,2,-r+2*r*u,p.last?4:2.6,p.last?cream:white);
    if(p.last&&!lite){
      stroke(g,1,0,6*u,-12*u,2,2.2*(1-f),gold,white);
      stroke(g,1,0,12*u,-5*u,-3,1.4*(1-f),ice,white);
    }
    g.restore();
  }
});
// 달빛을 돌려보낼 때도 실제로 고삐를 당긴 자리에서 출발한다.
var solo=M.solo.dalma,back=solo.draw;
solo.delay=.24;solo.span=.83;
solo.scene=function(g,p){
  var w=p.aw?8:6,x=p.x,y=p.y+6;
  for(var i=-1;i<=1;i+=2)stroke(g,x-i*w,y,x+i*w,y,i*4,1.7,blue,cream);
};
solo.draw=function(g,p,t){
  var end=p.moonEnd||[p.x,p.y];
  back(g,{from:p.from,tx:end[0],ty:end[1]},t);
};
// 자동 절약이 장면을 거둔 때에는 등불 하나만 돌아온다.
paint('moonGuide',1,function(g,a,v,f,p){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var t=sat((f*1.07-solo.delay)/solo.span),u=1-ramp(t);
  g.globalAlpha*=P.fade(t,.12,.8);
  lantern(g,a.land[0]*u,a.land[1]*u-9-sin(t*pi)*15,1.3);
});
})(DS);
