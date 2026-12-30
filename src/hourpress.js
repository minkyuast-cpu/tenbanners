// 초침을 뽑아 던지고, 각성하면 빠진 눈금으로 시계탑의 쇠 굴대를 감아 올린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos;
var ink='#171126',iron='#332e4a',slate='#545571',steel='#9faecb',ice='#e2faff',white='#fffde5';
var rust='#6b3118',copper='#ce5722',gold='#ffae25',sun='#ffe86c',mint='#68ffe6',green='#14958b';
function read(c,ev,i){
  var a=c.hourpress,v=c.V,e=ev[i],b=M.readDrain(c,ev,i,collar,watch);
  if(!b)return;
  // 두 기술 모두 움직일 때마다 범위를 다시 잰다. 갈라진 박자도 새 중심에서 튕긴다.
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.tick=a.taps.length;
  if(!b.main||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=(a.y-6)/16;
  if(!a.end){
    c.sfx(a.big?'punch':'slash');
    if(a.big&&b.group===2)c.boom('quakeHit').shake(.28).stop(.04);
    return;
  }
  c.boom(a.big?'meteorHit':'thunderBig').shake(a.big?.49:.33).stop(a.big?.092:.062);
  if(v.calmN)return;
  c.light(x,y,a.big?79:62,sun,.8,.46);
  if(!M.compactCast(v))c.flash(white,a.big?.09:.062).wash(gold,.09,.61);
}
D.hourPress=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(sun).sfx('freeze');
  var a=M.bindVolley(c,'hourpress',big,read),v=c.V;
  a.loss=[];a.s=c.u.face<0?-1:1;a.count=a.times.length-(big?1:0);
  a.side=v.skillPreview?0:a.x-v.cam.x>v.W/v.k*.5?-1:1;
  if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,'rise',c.S.beats[0],big?6:4);
  for(var i=0;i<2;i++)c.fx('hourpress',{L:i,a:a,dur:c.e.dur+1.08});
};
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function ray(g,x,y,z,r,c){
  place(g,x,y,r,z);
  poly(g,c,[-3,-2,-1,-15,2,-2,8,0,1,2,0,15,-2,2,-8,0]);
  poly(g,white,[-2,0,0,-7,2,0,0,7]);g.restore();
}
function hand(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,ink,[-12,-2,-7,-4,-5,-2,1,-2,5,-4,19,0,5,4,1,2,-5,2,-7,4,-12,2]);
  poly(g,c,[-10,-1,-7,-2,-5,-1,2,-1,5,-3,16,0,5,2,1,1,-6,1,-8,2,-10,1]);
  poly(g,white,[1,0,5,-3,16,0]);
  box(g,-7,-1,2,2,rust);g.restore();
}
function cog(g,x,y,angle,size,n,c){
  place(g,x,y,angle,size);
  for(var j=0;j<2;j++){
    var w=19/n-.49*j,r=11-1.1*j;
    g.beginPath();
    for(var i=0;i<n;i++){
      var a=i*tau/n,s=sin(a),k=cos(a);
      g.lineTo(k*7.5+w*s,s*7.5-w*k);g.lineTo(k*r+w*s,s*r-w*k);
      g.lineTo(k*r-w*s,s*r+w*k);g.lineTo(k*7.5-w*s,s*7.5+w*k);
    }
    g.closePath();g.fillStyle=j?c:ink;g.fill();
  }
  oval(g,0,0,6.9,6.9,ink);oval(g,0,0,5.3,5.3,iron);g.restore();
}
// 표식이 남은 동안에만 발아래 톱니가 돈다. 남은 시간이 짧아지면 태엽도 풀린다.
function collar(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),t=v.calmN?0:1-sat(w.u.st.mark.t/w.seam.full);
  var k=m.hit,j=m.jab;
  place(g,-5-m.walk+3*j,.2-.82*k,.19*m.walk,.68+.08*k);
  g.scale(1,.52);
  cog(g,0,0,t*tau+.46*m.walk+j-.81*k,1,7,k>.2?sun:gold);
  hand(g,0,0,t*tau-.51*j,.59,mint);
  if(k>.08)ray(g,4,-6,k,-.2,mint);
  g.restore();
}
function watch(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),m=M.firingPose(w,v,pose,step);
  var k=m.jab,t=v.calmN?0:v.gclk-a.end.at;
  place(g,h.x,h.y,h.angle+.17*m.walk-.58*k,h.z*.75);
  box(g,-4,-6,7,12,ink);box(g,-2,-5,3,10,green);
  cog(g,0,0,t+k*pi,.79,8,gold);
  if(k)stroke(g,0,0,17*k,-7,10*k,5*k,green,mint);
  hand(g,0,0,-1.1+.16*sin(4*t)+1.1*k,.38+.64*k,sun);
  oval(g,0,0,1.9,1.9,mint);
  g.restore();
}
function arc(g,r,c,w){
  g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
// 바닥 시계의 눈금은 한 타에 하나씩 빠진다. 중간 타격이 한 화면에 몰려도 실제 개수만 비운다.
function dial(g,a,n,q,d,small,still){
  var big=a.big,r=big?85:72,p=n/a.count,h=out(q*3.6),away=a.end?ramp(d/.59):0;
  if(away>=1)return;
  place(g,a.x,a.y+2,0,(.54+.46*h)*(1+.21*away));
  g.scale(a.s,a.side?.72:.54);g.globalAlpha*=1-away;
  oval(g,0,0,r,r,'rgba(25,22,50,.42)');
  arc(g,r,ink,4.6);arc(g,r,big?gold:sun,2.6);
  if(!small)arc(g,r-8,big?rust:green,1.6);
  for(var i=0;i<a.count;i++){
    var angle=i*tau/a.count-pi/2;
    place(g,0,0,angle,1);
    if(i<n)box(g,r-5,-1,4,2,steel);
    else if(!big)hand(g,r-4,0,pi,.87,i%3?ice:sun);
    else if(i%6===0||!small){
      poly(g,ink,[r+5,-4,r-5,-4,r-16,0,r-5,4,r+5,4]);
      poly(g,i%6?gold:mint,[r+4,-2,r-4,-2,r-13,0,r-4,2,r+4,2]);
    }
    g.restore();
  }
  place(g,0,0,p*tau-pi/2+away*pi,1);
  poly(g,ink,[-17,-3,-10,-6,2,-3,r-19,-3,r-10,0,r-19,3,2,3,-10,6,-17,3]);
  poly(g,mint,[-15,-2,-9,-4,2,-1,r-19,-2,r-12,0,r-18,2,2,1,-10,4,-15,2]);
  g.restore();
  cog(g,0,0,-p*3,1.23,8,gold);
  if(a.end&&!still){
    var radius=9+out(d/.49)*(r+10);
    arc(g,radius,ink,7);arc(g,radius,gold,5);arc(g,radius,white,2);
  }
  g.restore();
}
// 회전체 옆면의 철판은 위아래로 돌아가고, 앞의 톱니와 시계 바늘은 반대로 돈다.
function arcAtHub(g){
  g.beginPath();g.arc(23,0,15.4,pi,1.64*pi);
  g.lineWidth=2.7;g.strokeStyle=sun;g.stroke();
}
function drum(g,x,y,angle,z,small,lean){
  place(g,x,y,lean,z);
  cog(g,-24,0,angle,1.95,12,steel);
  box(g,-24,-19,49,38,ink);
  box(g,-24,-17,49,34,iron);
  for(var i=0;i<8;i++){
    var a=angle+tau*i/8,c=cos(a);if(c<=0)continue;
    var h=5.6*c,b=sin(a)*15;
    poly(g,c>.63?gold:copper,[-23,b-h,24,b-h,24,b+h,-23,b+h]);
    box(g,-22,b-h,44,c*2.3,c>.63?sun:gold);
    if(!small)for(var j=-18;j<=6;j+=8){
      poly(g,rust,[j,b-h,j+3,b-h,j+7,b+h,j+4,b+h]);
    }
  }
  for(i=-17;i<=8;i+=25){
    box(g,i-1,-19,6,38,ink);box(g,i,-18,4,36,slate);
    box(g,i,-13,4,9,steel);box(g,i,-11,4,3,ice);
  }
  cog(g,23,0,angle,2.32,12,gold);
  arcAtHub(g);
  oval(g,23,0,13,13,copper);oval(g,23,0,11,11,ink);
  if(!small)for(i=0;i<4;i++){
    place(g,23,0,i*pi/2,1);box(g,7,-1,3,2,sun);g.restore();
  }
  hand(g,23,0,-angle*1.5,.89,mint);
  oval(g,23,0,3,3,ink);oval(g,23,0,2,2,white);
  g.restore();
}
function press(g,a,n,t,d,k,v,small){
  var ready=a.times[a.count-1],fall=ramp((t-ready)/(a.times[a.count]-ready)),done=!!a.end&&!v.calmN;
  var u=n/a.count,drop=done?1:fall*fall,go=done?out((d-.09)/.64):0;
  var side=a.side||a.s,left=a.x-v.cam.x,right=v.W/v.k-left;
  var offset=a.side?side*(72-20*drop):side*40*drop;
  var x=a.x+Math.max(48-left,Math.min(right-48,offset))+side*69*go;
  var y=Math.max(v.cam.y+26,a.y-37-9*u)+drop*(a.side?36:27)-23*go-10*sin(pi*go);
  var size=(.29+.7*out(t/.41))*(1-ramp((d-.28)/.53));
  if(size<=0)return;
  if(!done&&!small&&a.side){
    for(var i=-1;i<=1;i+=2){
      var ax=x+i*21*size;
      oval(g,ax,y-39,4.8,4.8,ink);oval(g,ax,y-39,3,3,gold);
      box(g,ax-2,y-39,4,34,ink);
      for(var j=0;j<5;j++)box(g,ax-1,y-39+6*j+(n%3)*2,2,4,steel);
    }
  }
  g.save();g.translate(x,y);g.scale(side,1-.18*k);
  drum(g,0,0,u*5.7+drop*.84+go*3.4,size,small,-.21*(1-u)+.09*sin(2*pi*u)+.11*go);
  if(k)ray(g,6,14,k*1.91,.18,sun);
  g.restore();
}
// 칼날은 부딪힌 자리에서 돌아나간다. 이미 지나간 박자는 짧은 빛만 남긴다.
function cuts(g,a,v,small){
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],last=b===a.end,d=v.gclk-b.at,limit=last?.33:.115;
    if(d>=limit)break;
    var k=1-ramp(d/limit),top=i===a.taps.length-1;
    if(!top&&(small||i<a.taps.length-4))break;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],r=(b.tick+j*4)*tau/a.count-pi/2;
      var x=h.x,y=h.y,s=a.s*cos(r),z=sin(r);
      if(!top){
        stroke(g,x-s*14*k,y-z*14*k,x+s*11,y+z*11,k*5,1.9*k,green,ice);
        continue;
      }
      if(last){
        stroke(g,x-7*k,y-39*k,x+3*k,y+13*k,3*k,9*k,ink,gold);
        if(!small)stroke(g,x-19*k,y+11*k,x+18*k,y-6*k,4*k,5*k,copper,sun);
        ray(g,x,y,k*1.2,-.22,white);
      }else if(a.big){
        var u=(b.tick%2?1:-1)*a.s;
        stroke(g,x-u*8,y-19*k,x+u*6,y+7*k,-2*k,6*k,iron,mint);
        ray(g,x,y,.59*k,-u*.57,sun);
      }else{
        var l=13*(1-k)-4;
        hand(g,x+l*s,y+l*z,Math.atan2(z,s),.96*k,b.main?sun:ice);
        ray(g,x,y,k*.51,r,mint);
      }
    }
  }
}
// 게이지에서 빠진 만큼만 태엽이 풀린다. 약화가 없을 때도 남는 장식은 없다.
function unwind(g,a,d,small){
  if(d>.66)return;
  var u=out(d/.66),k=1-ramp(d/.66);
  for(var i=0;i<a.loss.length;i++){
    var h=a.loss[i],r=a.s*(u*.079*h.n+i*pi/3);
    place(g,h.x,h.y-15*u,r,k);
    if(!small)stroke(g,0,-7,0,10,19*u,3,green,mint);
    hand(g,13*u,0,pi/2,.55,sun);g.restore();
  }
}
X.kind('hourpress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!v.onScreen(a.x/16-.5,(a.y-6)/16))return;
  var still=v.calmN,small=M.compactCast(v),n=still?0:Math.min(a.taps.length,a.count);
  var t=still?.43:v.gclk-a.at,q=sat(t/a.times[a.count-1]);
  var d=!a.end||still?0:v.gclk-a.end.at,k=!a.end||still?0:1-ramp(d/.24);
  if(!p.L){dial(g,a,n,q,d,small,still);return;}
  if(a.big)press(g,a,n,t,d,k,v,small);
  if(still)return;
  cuts(g,a,v,small);
  if(a.end)unwind(g,a,d,small);
}});
// 눈금이 모두 비면 태엽이 튕겨 나와 땅에 한 번 더 구른다.
M.solo.dio={floor:1,delay:.055,span:.88,
  scene:function(g,p){
    var a=p.hourpress;if(!a||!a.source||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var n=a.taps.length,h=n/a.count*tau;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*12*cos(h),y=a.y+s*8*sin(h)+2;
      hand(g,x,y,h+(s<0?pi:0),.66+.21*p.pulse,s<0?mint:sun);
    }
  },
  draw:function(g,p,t,v){
    var a=p.hourpress;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var k=1-ramp(t),u=out(t);
    for(var i=-2;i<=2;i++){
      var x=a.x+i*(9+25*u)+12*t*a.s,y=a.y+15+8*cos(i)-Math.abs(sin(2*pi*t))*(17+i*3)*k;
      cog(g,x,y,t*9+i,k*(.72+.15*cos(i)),7,i%2?steel:gold);
    }
  }
};
})(DS);
