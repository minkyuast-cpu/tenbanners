// 도깨비. 첫눈을 부르는 북과 세 번 펴는 부채. 회복과 함께 울리고, 빈 박자를 미리 그리지 않는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var stamp=P.stamps(true),rect=P.rect;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#142041',wood='#863732',red='#ec3948',gold='#ffc14d';
var cream='#fff3cb',teal='#086b79',ice='#73edff',blue='#2054c4',snow='#f6ffff';
D.skfx.sound('snowDrum',function(tone,noise){
  noise(.054,.17,660,1.2);tone(182,73,.22,'sine',.16);tone(90,51,.28,'sine',.12,.012);
},1.1);
D.clubFire={
  start:function(c,big){
    c.dim(.32).castPose(big?gold:ice);
    var a=M.bindCast(c,'clubFire',D.clubFire.read,{big:big,mark:c.V.gclk,n:0,fin:false,
      wait:c.S.beats[0],sim:c.V.sim,heals:[],shields:[]});
    c.fx('clubfire',{a:a,dur:a.wait+1.46});
  },
  tap:function(c,last){
    var a=c.clubFire;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'open':'snowDrum');
    if(last)c.boom('heal').light(c.ux,c.uy,32,a.big?gold:ice,.48,.35);
  },
  // 가득 찬 동료는 방패만 받는다. 새 방패로 바뀌거나 깨지면 옛 장식은 거둔다.
  read:function(c,events,i){
    var a=c.clubFire,ids=events[i].ids||[],e,w;
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      if(ids.indexOf(e.id)<0)continue;
      w=c.V.vu[e.id];
      if(!w||w.u.side!==c.u.side)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
      if(a.n===1&&M.wardEvent(c,w,events,i,ward))a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:M.cancelCast
};
// 남은 보호막에 맞춰 발등의 눈송이가 작아진다.
function ward(g,a,w,v){
  // 회복이 끊겨도 첫 박자에 받은 동료의 보호막은 남는다.
  if(v.sim.result||(!a.cut&&(!a.fin||v.gclk-a.mark<.85)))return;
  var k=w.vow.shd.p/w.vow.full;
  crystal(g,-5,0,0,.25+.32*k);
}
function crystal(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'snow',-10,-10,20,20,flake);g.restore();
}
function flake(g){
  for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,blue,[-1,0,-1.5,-3,-4,-6,-1,-5,0,-9,1,-5,4,-6,1.5,-3,1,0]);
    poly(g,ice,[-1,0,-1,-3,-3,-6,0,-4,3,-6,1,-3,1,0]);
    poly(g,snow,[-1,0,0,-8,1,0]);
  }
}
function flame(g,x,y,k,t,warm){
  place(g,x,y,sin(t)*.18,k);
  stamp(g,warm?'day':'night',-9,-17,18,24,fire,warm);
  g.restore();
}
function fire(g,warm){
  for(var i=0;i<3;i++){
    g.fillStyle=i===2?snow:i?warm?gold:ice:warm?red:blue;
    g.beginPath();g.moveTo(0,6);
    g.bezierCurveTo(-11,4,-6,-5,-6,-9);
    g.quadraticCurveTo(-2,-4,-2,-7);
    g.quadraticCurveTo(-3,-12,5,-16);
    g.bezierCurveTo(2,-8,13,-1,0,6);g.fill();
    g.translate(0,1.5);g.scale(.64,.67);
  }
}
// 북채는 손잡이 끝을 축으로 튀어 오른다. 다음 박자 직전까지만 되감는다.
function drum(g,a,t,d,still){
  var up=still?.65:out(d/.32)*(a.fin?1:1-.88*ramp((t/a.wait-.74)/.26));
  var hit=still?0:1-out(d/.26);
  stamp(g,'feet',-29,-28,34,32,feet);
  place(g,-13,-25,0,1+.09*hit);
  stamp(g,'skin',-27,-23,50,46,skin);
  crystal(g,0,0,up,.95+hit*.6);g.restore();
  place(g,29,-7,-1.13+.97*up,1);
  stamp(g,'stick',-12,-48,25,61,stick);
  g.restore();
}
function feet(g){
  for(var i=-1;i<=1;i+=2)stroke(g,-12,-23,-12+14*i,0,0,7,wood,gold);
}
function skin(g){
  oval(g,-4,0,22,22,ink);oval(g,-4,0,20.4,20.5,red);
  oval(g,0,0,21,21,ink);oval(g,0,0,19.5,19.5,gold);oval(g,0,0,17,17,cream);
  for(var i=0;i<16;i++)oval(g,18.2*cos(pi*i/8),18.2*sin(pi*i/8),.95,.95,wood);
  oval(g,0,0,13,13,blue);
  g.fillStyle=red;g.beginPath();g.arc(0,0,13,pi,2*pi);g.arc(6.5,0,6.5,0,pi,true);
  g.arc(-6.5,0,6.5,0,pi);g.fill();
}
function stick(g){
  poly(g,ink,[-3,3,-3,-18,-8,-23,-8,-42,0,-47,8,-42,8,-23,3,-18,3,3]);
  poly(g,wood,[-2,2,-2,-20,-6,-24,-6,-41,0,-45,6,-41,6,-24,2,-20,2,2]);
  for(var i=0;i<3;i++){
    var y=-24-8*i;
    poly(g,gold,[-7,y-2,7,y-2,7,y+1,-7,y+1]);
    poly(g,cream,[-11,y,0,y-3,11,y,0,y+2]);
  }
  stroke(g,0,0,7,11,-4,4,red,gold);
  oval(g,0,1,3.4,3.4,gold);oval(g,0,1,2,2,teal);
}
// 종이 한 폭을 접고 펴며 산과 물을 잇는다. 불은 회복 박자에 하나씩 붙는다.
function fold(g,i){
  var h=i?22:32,j=54-h;
  poly(g,ink,[0,0,-6,-54,6,-54]);
  poly(g,i?cream:snow,[-1.5,-15,-5.2,-51,5.2,-51,1.5,-15]);
  poly(g,red,[-5,-50,-5.3,-53,5.3,-53,5,-50]);
  poly(g,i?teal:blue,[-1.5,-15,-h*.1,-h,j*.1,-j,1.5,-15]);
  stroke(g,0,0,-2,-18,0,3,wood,gold);
  stroke(g,-1.7,-17,-5,-50,0,.95,wood,gold);
}
function fan(g,a,d,t,still,lite){
  var step=still?1:out(d/.29),q=a.fin?(still?1:ramp((d-.24)/.34)):0;
  var angle=.31+.35*(a.n-1+step),count=lite?8:14,i,b=angle/count;
  if(q<1){
    place(g,0,0,0,1-.63*q);
    g.globalAlpha*=1-q;
    for(i=0;i<count;i++){
      place(g,0,0,-angle+(2*i+1)*b,1);
      g.scale(10*sin(b),cos(b));stamp(g,'fold'+(i%2),-7,-55,14,56,fold,i%2);
      g.restore();
    }
    oval(g,0,-38,8,8,red);oval(g,0,-38,5,5,gold);
    for(i=-1;i<=1;i+=2){
      place(g,0,0,i*angle,1);
      stroke(g,0,3,0,-56,0,4,wood,gold);oval(g,0,-53,2,2,gold);
      g.restore();
    }
    oval(g,0,0,6,6,ink);oval(g,0,0,4.5,4.5,gold);oval(g,0,0,2.8,2.8,red);
    g.restore();
  }
  for(i=0;i<a.n;i++){
    var s=i===0?0:i===1?-1:1,z=s*angle*.73;
    flame(g,51*sin(z)*(1-q)+s*q*45,(-51*cos(z)-3)*(1-q)-(s?34:67)*q,
      (i+1===a.n?.65+.35*step:1)*(1-.31*q),t*6+i,i===2);
  }
}
// 마지막 북소리에 얼음칼이 솟는다. 눈은 북채가 다시 내려와도 같은 속도로 흩날린다.
function blade(g){
  poly(g,blue,[0,2,-12,-18,-9,-13,-14,-41,-7,-35,-6,-51,6,-51,7,-32,15,-42,10,-14,14,-19]);
  poly(g,ice,[0,0,-10,-22,-7,-18,-10,-37,0,-51,9,-33,7,-16,11,-22]);
  poly(g,ink,[0,1,-6,-12,-7,-49,-3,-50,-3,-68,3,-68,3,-50,7,-49,6,-12]);
  poly(g,snow,[0,-2,-4,-13,-5,-48,5,-48,4,-13]);
  poly(g,'#63a4ee',[0,-4,0,-47,5,-47,4,-13]);
  rect(g,-2,-67,4,17,wood);
  for(var i=0;i<4;i++)rect(g,-2,-66+4*i,4,1,red);
  poly(g,ink,[-18,-54,-7,-51,0,-54,7,-51,18,-54,13,-46,0,-44,-13,-46]);
  poly(g,gold,[-16,-52,-6,-49,0,-52,6,-49,16,-52,12,-47,0,-45,-12,-47]);
  oval(g,0,-67,4,4,gold);oval(g,0,-67,2.4,2.4,ice);
}
function winter(g,a,t,d,still,lite){
  var q=a.fin?(still?1:ramp((d-.08)/.31)):0;
  if(q<1){
    place(g,0,0,0,1.1-.63*q);g.globalAlpha*=1-q;
    drum(g,a,t,d,still);g.restore();
  }
  if(q){
    place(g,0,0,0,q);
    for(var s=-1;s<=1;s+=2){
      var wind=sin(t*7+s);
      stroke(g,2*s,0,s*(15+5*wind),-63,-19*s,14,blue,ice);
      stroke(g,s*5,-4,s*(24-3*wind),-38,-13*s,8,teal,snow);
      flame(g,s*(13+wind*3),-41,.96,t*6+s,false);
    }
    stamp(g,'blade',-20,-72,40,75,blade);
    crystal(g,0,-49,t*2,.84);g.restore();
  }
  for(var i=0;i<(lite?7:a.fin?20:10);i++){
    var u=(t*(.39+.045*(i%4))+i*.39)%1,x=(i%2?1:-1)*(22+i*17%65+9*sin(u*5+i));
    crystal(g,x,-75+u*93,i+u*3,(i<10?.68+(i%3?.12:.84)*q:(i%3?1.28:1.67)*q)*sin(pi*u));
  }
}
// 비단 부채가 내려가면 문 너머의 햇살과 메밀밭이 드러난다.
function valley(g){
  rect(g,-34,-66,68,67,ink);
  rect(g,-29,-62,58,62,'#7fc6ef');
  rect(g,-29,-46,58,46,'#ffdfac');
  oval(g,10,-44,10,10,cream);oval(g,10,-44,7,7,snow);
  poly(g,'#5273a4',[-29,-39,-17,-50,2,-33,18,-40,29,-36,29,-14,-29,-14]);
  poly(g,snow,[-27,-41,-17,-50,-4,-38,-17,-44,-20,-41,-19,-44]);
  poly(g,teal,[-29,-33,-6,-26,29,-36,29,0,-29,0]);
  poly(g,'#73bd78',[-29,-23,-5,-19,29,-26,29,0,-29,0]);
  g.fillStyle=snow;g.beginPath();g.moveTo(-6,-27);g.bezierCurveTo(16,-24,-12,-18,-18,0);
  g.lineTo(18,0);g.bezierCurveTo(-8,-16,22,-24,-6,-27);g.fill();
  for(var i=0;i<31;i++)oval(g,(i%2?1:-1)*(10+i*7%17),-23+i*9%17,1.5,1.2,i%4?snow:cream);
  for(i=-1;i<=1;i+=2){
    rect(g,32*i-2,-64,4,64,red);rect(g,32*i,-64,1,64,gold);
  }
  poly(g,ink,[-44,-74,-19,-69,19,-69,44,-74,35,-62,-35,-62]);
  poly(g,teal,[-40,-71,-14,-67,14,-67,40,-71,35,-65,-35,-65]);
  poly(g,cream,[-43,-74,0,-71,43,-74,33,-70,0,-68,-33,-70]);
  rect(g,-35,-64,70,1,gold);
}
function panel(g){
  rect(g,0,-62,29.5,62,wood);rect(g,1,-61,27,60,'#bb2936');
  for(var i=0;i<2;i++){
    var y=-58+32*i;
    rect(g,4,y,21,22,wood);rect(g,5,y+1,19,20,red);
    for(var j=0;j<3;j++)rect(g,9+5*j,y+1,1,20,wood);
  }
  oval(g,23,-31,4,4,ink);oval(g,23,-31,3,3,gold);oval(g,23,-31,1.7,1.7,wood);
}
function flowers(g){
  for(var i=-1;i<=1;i++){
    var x=i*4,y=-8-4*(1-i*i);
    stroke(g,0,1,x,y,2,1.6,teal,'#a7ed88');
    oval(g,x,y,3,3,'#efafa9');oval(g,x-1,y,2,2,snow);oval(g,x+1,y-2,2,2,snow);
  }
}
function gateway(g,d,still,lite,side){
  var up=still?1:ramp((d-.14)/.28),swing=still?1:ramp((d-.43)/.38);
  if(!up)return;
  place(g,0,0,0,1);g.scale(1,up);g.globalAlpha*=up;
  stamp(g,'gate',-45,-75,90,77,valley);
  for(var s=-1;s<=1;s+=2){
    // 문고리가 경첩 바깥까지 돌아가도록 문짝을 세운 뒤 반대쪽 면을 보인다.
    place(g,-29*s,0,0,1);
    g.transform(s*cos(swing*2.12),.18*sin(swing*2.12),0,1,0,0);
    stamp(g,'panel',-1,-63,32,64,panel);g.restore();
    for(var i=0;i<(lite?4:8);i++){
      var k=still?1:out((d-.64-i*.038)/.27);
      if(!k)continue;
      var r=i/(lite?3:7);
      place(g,s*(18+67*r+side*r*.6)-side*r,5-30*r*r,s*.14*sin(d*3+i),k*(1.22+.28*(i%2)));
      stamp(g,'flowers',-9,-18,18,20,flowers);g.restore();
    }
  }
  g.restore();
}
function seal(g,big){
  poly(g,ink,[-9,-4,0,-1,9,-4,7,1,0,5,-7,1]);
  poly(g,big?gold:ice,[-8,-3,0,0,8,-3,6,1,0,4,-6,1]);
}
function badges(g,v,a,d,from,x0,y0){
  var i,m,w;
  for(i=0;i<a.shields.length;i++){
    m=a.shields[i];w=v.vu[m.id];
    var r=w&&M.worn(v,w,'vow');if(!r||r.shd!==m.b)continue;
    place(g,w.x*16+8,w.y*16+15,0,.55+.45*m.b.p/r.full);
    stamp(g,a.big?'gold':'ice',-10,-5,20,11,seal,a.big);
    g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var k=v.calmN?1:out(d/.38),x=w.x*16+18,y=w.y*16+14-6*k;
    if(from&&i<4&&k<1){
      var sx=x0+(x>x0?26:-26),sy=y0-26;
      stroke(g,sx,sy,x,y,(x>x0?1:-1)*29,4*sin(pi*k),a.big?red:blue,a.big?gold:ice);
    }
    if(a.big)flame(g,x,y,.37+.08*a.n,v.calmN?0:d*5,a.fin);
    else crystal(g,x,y,k,.53+.15*a.n);
  }
}
D.skfx.kind('clubfire',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n||v.sim.result)return;
  var w=M.visibleCaster(v,a),still=v.calmN,lite=M.compactCast(v),d=v.gclk-a.mark,t=still?0:v.gclk-a.at;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-1.02)/.38);
    if(w){
      var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,room=v.H/v.k-top;
      // 긴 전장은 발아래, 낮은 도감은 체력 줄 위. 문지방과 처마가 한 화면에 들어오게 한다.
      var below=room>112||top<51,k=Math.max(.33,Math.min(1.26,(below?room-26:top-22)/78));
      var left=v.cam.x,right=left+v.W/v.k;
      // 도감 중앙 위에는 앞줄 적의 체력 막대가 있다. 칼끝과 문턱은 그 옆으로 빼 준다.
      var side=v.skillPreview&&!below?36:0;x+=side*k;
      if(x>=left&&x<=right)x=Math.max(left+55*k,Math.min(right-55*k,x));
      var base=y+(below?22+76*k:-22);
      place(g,x,base,0,k);
      if(a.big){
        if(a.fin)gateway(g,still?1:d,still,lite,side);
        fan(g,a,d,t,still,lite);
      }else winter(g,a,t,d,still,lite);
      g.restore();
    }
    badges(g,v,a,d,w&&!lite,x,base);
  }finally{g.restore();}
}});
// 불씨가 빠져나간 뒤에는 비단 두 자락이 풀려 양옆으로 흐른다.
M.solo.dokkaebi={floor:1,delay:.32,span:.79,
  scene:function(g,p){
    var a=p.clubFire;if(!a||a.cut||a.sim.result||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*6,p.y+6,p.x+s*19,p.y,p.pulse*12*s,2,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.clubFire;if(!a||a.cut||!a.fin||v.sim.result)return;
    for(var s=-1;s<=1;s+=2){
      var k=out(t),x=p.x+s*(12+36*k),y=p.y+5-12*sin(pi*t);
      stroke(g,p.x+s*6,p.y+6,x,y,18*s,5*sin(pi*t),s<0?teal:red,gold);
      crystal(g,x,y,t*4,.86*sin(pi*t));
    }
  }
};
})(DS);
