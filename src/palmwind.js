// 연꽃과 바람길. 전투 시계와 실제 명중 지점만 읽고, 피해와 밀침은 원래 기술에 맡긴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,B=D.stellar.brush,P=M.pen,pi=Math.PI,turn=pi*2;
var sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,sat=B.sat,out=P.out,ease=P.ramp;
var cream='#fff9db',gold='#ffca54',rose='#fa6278',aqua='#80edff',navy='#121535';
var atlas='fx-palmwind';
function fade(f,a,b){return sat(f/a)*sat((1-f)/(1-b));}
function move(g,x,y,a){g.save();g.translate(x,y);if(a)g.rotate(a);}
function halo(g,x,y,r,c,a){
  if(a<=0||r<=0)return;
  var d=g.createRadialGradient(x,y,0,x,y,r);
  d.addColorStop(0,c);d.addColorStop(1,c+'00');
  g.save();g.globalAlpha*=a;g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
}
function star(g,x,y,r,c){
  if(r<.1)return;
  P.poly(g,c,[x-r*1.5,y,x-r*.16,y-r*.15,x,y-r,x+r*.16,y-r*.15,x+r*1.5,y,x+r*.16,y+r*.15,x,y+r,x-r*.16,y+r*.15]);
}
function arc(g,x,y,w,h,c,l,a,b){
  g.beginPath();g.ellipse(x,y,w,h,0,a==null?0:a,b==null?turn:b);
  g.strokeStyle=c;g.lineWidth=l;g.stroke();
}
// 320각 그림의 왼쪽 위부터 연꽃, 금빛 손바닥, 붉은 주먹, 금빛 주먹.
// 손목은 폭보다 짧고, 펼친 손은 높이에 맞춘다. 아직 안 읽힌 첫 순간에는 빛만.
var boxes=[[0,0,160,158],[186,0,93,159],[1,182,157,117],[161,182,157,117]];
function stamp(g,k,x,y,size,a,mirror){
  var im=D.blImg(atlas),b=boxes[k],z=size/max(b[2],b[3]);
  if(!im){star(g,x,y,size*.27,cream);return;}
  move(g,x,y,a);if(mirror)g.scale(-1,1);
  g.imageSmoothingEnabled=true;
  g.drawImage(im,b[0],b[1],b[2],b[3],-b[2]*z/2,-b[3]*z/2,b[2]*z,b[3]*z);
  g.restore();
}
function petal(g,x,y,a,s){
  move(g,x,y,a);g.scale(s,s);
  P.poly(g,'#d55359',[-3,0,-1,-2,1,-2,3,-1,3,1,1,2,-1,1]);
  P.poly(g,'#ffb499',[-3,0,0,-2,3,-1,1,1]);
  g.fillStyle=cream;g.fillRect(0,-1.8,1.6,.9);g.restore();
}
// 연꽃 둘레의 손이 안쪽부터 차례로 올라와 손바닥의 보석을 밝힌다.
function shrine(g,p){
  var t=p.t,big=p.aw,h=p.h,open=out(t/.38),fall=ease(p.tail);
  var x=p.x-5*cos(p.a),y=p.y-9-10*open+5*fall,n=big?5:2,r=big?42:30;
  move(g,x,y);g.globalAlpha*=1-fall;
  halo(g,0,0,r*1.75,'#240d34',.97);
  halo(g,0,0,r*1.25,'#733348',.6);
  var j,a,z,u,v,d,side,phi;
  for(j=0;j<24;j++){
    a=j*turn/24+.26*t;d=r*(1.1+.16*(j%3))*open;
    move(g,0,0,a);g.globalAlpha*=.27;
    P.poly(g,gold,[0,-4,-1,0,0,-d,1,0]);g.restore();
  }
  for(side=-1;side<=1;side+=2)for(j=n-1;j>=0;j--){
    z=out((t-.045*j)/.26);if(!z)continue;
    phi=side*(big?.17+j*.398:.47+j*.86)*z;
    d=(r+1+sin(8*t+j)*1.4)*z*(1-.18*fall);
    move(g,0,4,phi);
    P.stroke(g,0,1,0,-d,side*3,4,'#b96029',gold);
    stamp(g,1,0,-d,big?18:15,0,side===-1);
    u=sat(1-Math.abs((h*1.3-j/n)-.16)*7);
    if(u){halo(g,0,-d,9,cream,u);star(g,0,-d,5*u,cream);}
    g.restore();
  }
  var s=(big?51:35)*open*(1+.05*p.pulse);
  halo(g,0,0,s*.78,'#ee9c37',.78);
  stamp(g,0,0,0,s,t*.3);
  arc(g,0,0,s*.51,s*.51,gold,.45);
  for(j=0;j<16;j++){
    a=j*turn/16-t*.8;u=cos(a)*s*.53;v=sin(a)*s*.53;
    star(g,u,v,1.3+.5*sin(j+7*t),cream);
  }
  // 100타는 따로 효과 백 개를 쌓지 않는다. 날아가는 손의 간격을 마지막 박자까지 좁힌다.
  if(big&&p.beat>=0&&!p.landed){
    for(j=0;j<4;j++){
      var phase=h*(1.55+h*2.4)+j/4,q=phase%1;
      side=j%2?1:-1;a=side*(.65+(j%3)*.52);
      var ax=sin(a)*r,ay=-cos(a)*r+4,bx=p.tx-x,by=p.ty-y-6;
      var bow=side*(j<2?31:19);
      u=ax+(bx-ax)*q;v=ay+(by-ay)*q+bow*sin(pi*q);
      g.save();g.globalAlpha*=fade(q,.17,.92);
      var bend=bow*q*q*(bx<ax?-1:1);
      P.stroke(g,ax,ay,u,v,bend,4,'#d05c25',cream);
      halo(g,u,v,11,'#ffc24e',.87);
      star(g,u,v,6,cream);
      stamp(g,1,u,v,18+4*q,Math.atan2(by-ay+bow*pi*cos(pi*q),bx-ax)+pi/2,side<0);g.restore();
    }
  }
  g.restore();
}
// 주먹 쪽으로 잔돌과 바람이 빨려든다. 마지막 순간에는 움직임까지 한 점으로 모은다.
function vacuum(g,p){
  var h=p.h,t=p.t,k=ease((h-.57)/.43),j,angle,d,q,x,y;
  move(g,p.x,p.y-6,p.a);
  g.globalAlpha*=1-p.tail;
  halo(g,3,0,64+20*k,'#100e23',.33+.37*k);
  if(!p.landed)halo(g,8,0,16,'#fc351d',.83*k);
  for(j=0;j<16;j++){
    angle=j*2.4+t*.27;q=(h*1.7+j*.618)%1;d=(9+q*54)*(1-.62*k);
    x=d*cos(angle);y=d*sin(angle)*.72;
    g.save();g.globalAlpha*=sin(q*pi)*(.45+.5*k);
    P.stroke(g,x,y,x*.55,y*.55,2,1.5,j%3?'#c5e4fa':'#fa5b35',cream);
    if(j%3===0)P.poly(g,'#de804c',[x-1,y-1,x+1,y-2,x+2,y,x,y+1]);
    g.restore();
  }
  if(!p.landed){
    for(j=0;j<3;j++){
      q=(h*2+j/3)%1;d=(6+q*16)*(1-.84*k);
      g.save();g.globalAlpha*=sin(pi*q)*.86;
      arc(g,5-q*19,0,d*.46,d,j===1?'#ff7038':cream,.55+q*.8,1.4,4.8);
      g.restore();
    }
    star(g,7,0,2+7*k,'#fff4cd');
  }
  g.restore();
}
// 금색 꽃가루와 바람의 흔적. 전용 그림을 가리지 않도록 양옆에만 남긴다.
function orbit(g,p,f,x,y){
  var holy=p.id==='ali',u=f/p.hit,i,a,r;
  for(i=0;i<12;i++){
    a=i*2.4+.85*u;r=(holy?22:38)*(1-.69*min(1,u)+max(0,u-1)*3);
    star(g,x+cos(a)*r,y-5+sin(a)*r*.74,1.1+.6*sin(i+f*15),holy?gold:cream);
  }
}
D.direction.book.ali.draw=shrine;
D.direction.book.saita.draw=vacuum;
D.stellar.designs.w_ali_x.draw=D.stellar.designs.w_saita_x.draw=orbit;
// 주먹의 진행 방향과 직각인 압력파. 앞쪽 호가 뒤쪽 호보다 굵다.
function wave(g,x,r,col){
  if(r<=0)return;
  arc(g,x,0,r*.33,r,col,1.55,-1.42,1.48);
  arc(g,x,0,r*.33,r,col,.48,1.7,4.56);
  arc(g,x-1.5,0,r*.33,r*.85,col,.64,-.48,1.3);
}
function burst(g,n,r,q,c){
  for(var i=0;i<n;i++){
    var a=i*turn/n+.23*X.hs(i,13),d=r*(.48+.7*X.hs(i,17));
    move(g,0,0,a);
    P.poly(g,i%3||c===navy?c:cream,[q*d*.2,0,q*d*.35,-(1-q)*2,d*(.44+.56*q),0,q*d*.38,(1-q)*1.4]);
    g.restore();
  }
}
// 차분한 설정과 가벼운 화면에서는 한 점의 빛과 작은 표지만 쓴다.
X.kind('pwReady',{L:0,draw:function(g,p,f,time,V,x,y){
  if(!V.lite&&!V.calmN)return;
  g.save();g.globalAlpha*=fade(f,.12,.85);
  if(p.holy)stamp(g,0,x,y-13,24,0);
  else {halo(g,x,y-6,16,'#ff7536',.7);star(g,x+5*cos(p.a),y-6,4,cream);}
  g.restore();
}});
// 느린 기기에서 큰 장면을 생략해도, 같은 타격 조각으로 꽃 한 송이나 구름 두 줄만 남긴다.
// 직접 고른 간소화와 움직임 줄이기, 이미 끝동작을 그리고 있는 도감에는 덧그리지 않는다.
function outline(g,p,t,x,y){
  if(t<=0||t>=1)return;
  var q=out(t*1.5);
  move(g,x,y-4,p.holy?0:p.angle);
  g.globalAlpha*=fade(t,.24,.63)*.85;
  if(p.holy){
    g.scale(1,.56);
    stamp(g,0,0,0,37*q,0);
  }else{
    var plane=clouds();
    for(var i=0;i<2;i++){
      g.scale(1,-1);
      g.drawImage(plane,-3,13*q,59,13);
      P.stroke(g,0,3,62,18*q,5,2,aqua,cream);
    }
  }
  g.restore();
}
X.kind('pwBlow',{L:1,draw:function(g,p,f,time,V,x,y){
  if(p.last&&p.big){
    if(V.lowFx&&V.fxK===1&&!V.calmN&&!(V.skillPreview&&V.scenes&&V.scenes.some(function(s){return s.qid===p.qid&&s.landed;}))){
      outline(g,p,(f*p.dur-.16)/.73,x,y);
    }
    f*=p.dur/.59;
    if(f>=1)return;
  }
  var full=!V.lite&&!V.calmN,k=p.holy?(p.last?3:1):2;
  var q=out(f/.58),a=p.angle,s=(p.last?(p.big?37:26):19)*(full?1:.64);
  move(g,x,y-5,a);
  g.globalAlpha*=sat((1-f)/.49);
  if(full){
    var upper=p.holy?gold:'#ff612b',d=p.last?53:26,j,u;
    halo(g,2,0,d,'#210f2b',.9);
    // 검은 잉크를 먼저, 금빛·흰빛을 그 안에 그려 한 프레임 안에서도 닿는 점이 남는다.
    g.save();g.globalAlpha*=1-q*.89;
    burst(g,p.last?23:10,d*1.33,q,navy);burst(g,p.last?17:9,d,q,upper);g.restore();
    if(!p.holy){
      for(j=0;j<7;j++){
        u=(j%2?-1:1)*(3+X.hs(j,29)*12);
        P.stroke(g,2+q*9,u*.12,10+X.hs(j,3)*29+q*46,u*(1.1+q),-u*.62,(1-f)*(j%3?2:4),j%3?aqua:'#ffbd62',cream);
      }
      for(j=0;j<3;j++){
        u=sat(f*1.5-j*.15);g.save();g.globalAlpha*=1-u;
        wave(g,5+u*51,(p.big?37:24)*out(u*1.8),j%2?cream:aqua);g.restore();
      }
    }
    halo(g,3,0,d*.56,cream,.86*(1-f));
    // 손목에서 휘어져 나가는 한 덩어리의 잔상. 뒤로 갈수록 갈라져 사라진다.
    g.save();g.globalAlpha*=sat((.67-f)/.48);
    g.scale(s/34,s/34);
    var shade=p.holy?'#be551c':'#bb132c',len=75-31*q;
    g.beginPath();g.moveTo(-14,-8);g.quadraticCurveTo(-43,-14,-len,5);
    g.quadraticCurveTo(-51,1,-23,10);g.lineTo(-14,7);g.fillStyle=shade;g.fill();
    P.stroke(g,-len,5,-15,-3,-12,8,upper,cream);
    P.stroke(g,-len+8,7,-17,6,-4,4,upper,cream);
    for(j=0;j<5;j++){
      u=(j%2?-1:1)*(8+X.hs(j,3)*5);
      P.stroke(g,-len+12-j*5,u+7+3*sin(j*4),-21,u*.62,-9+j,1.5,upper,cream);
    }
    g.restore();
  }
  // 적이 날아가도 충격은 실제로 맞은 자리에 남긴다.
  g.save();g.globalAlpha*=V.calmN?.8:sat((.8-f)/.42);
  var dx=full?3*q:0;
  stamp(g,k,dx-s*(p.last?.45:.22),0,s,p.last?0:pi/2,p.last?false:p.left);
  star(g,dx+1,0,(p.last?9:5)*(1-f),cream);
  g.restore();g.restore();
}});
D.palmWind={
  open:function(c,holy){
    D.blImg(atlas);
    c.wind=c.fx('pwReady',{x:c.ux,y:c.uy,a:c.ang,holy:holy,dur:c.e.dur||.8});
  },
  cancel:function(c){if(c.wind)c.wind.t=c.wind.dur;},
  land:function(c,T,holy,big,last,i){
    if(last){
      this.cancel(c);
      var scene=(c.V.scenes||[]).find(function(p){return p.qid===c.qid&&p.sk===c.e.sk&&p.caster===c.e.id;});
      if(scene){scene.impact=[T.x*16+8,T.y*16+3];scene.axis=c.ang;}
    }
    var a=c.ang;
    if(holy)a=last?pi*.5:(i===1?.3:.7)*pi;
    c.fx('pwBlow',{x:T.x,y:T.y,angle:a,holy:holy,big:big,last:last,left:i===2,qid:c.qid,dur:last?(big?.89:.59):.32});
  }
};
// 각성의 끝은 밀려난 사람을 쫓지 않는다. 마지막 판정 때의 칸에 남는다.
function anchor(p){
  if(p.impact)return p.impact;
  var a=p.tiles&&p.tiles[0];
  return a?[a[0]*16+8,a[1]*16+5]:[p.tx,p.ty-3];
}
function bloom(g,p,t){
  var xy=anchor(p),q=out(t*1.53),j,a,r,u,x,y;
  move(g,xy[0],xy[1]+3);
  halo(g,0,0,46,'#f87c37',.45*(1-t));
  g.save();g.scale(1,.42);
  for(j=0;j<12;j++){
    a=j*turn/12+.2*t;r=q*(j%2?32:38);
    move(g,0,0,a);g.globalAlpha*=.95*sat((1-t)/.57);
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.48,-13,r,0);
    g.quadraticCurveTo(r*.48,13,0,0);g.fillStyle=j%2?'#e82955':'#ff986d';g.fill();
    g.strokeStyle=cream;g.lineWidth=.8;g.stroke();
    P.poly(g,gold,[0,0,r*.42,-2,r*.9,0,r*.42,2]);g.restore();
  }
  g.restore();
  g.save();g.scale(1,.62);g.globalAlpha*=fade(t,.3,.72);
  stamp(g,0,0,0,47*q,-.25*t);g.restore();
  for(j=0;j<26;j++){
    u=sat((t-.15*X.hs(j,9))*1.19);
    a=turn*j/26;r=out(u)*(19+39*X.hs(j,7));
    x=cos(a+u*.65)*r+8*sin(6*u+a);
    y=sin(a+u*.65)*r*.38-4*u*(1-u)*(14+27*X.hs(j,8))+12*u*u;
    if(j%3)petal(g,x,y,a+u*6,(.38+.54*X.hs(j,1))*(1-u*.65));
    else star(g,x,y,2.4*(1-u),cream);
  }
  g.restore();
}
// 먼 구름과 가까운 구름. 매번 같은 윤곽이 되도록 솟아오른 곳과 그림자를 한 번만 그린다.
var bank;
function clouds(){
  if(bank)return bank;
  bank=document.createElement('canvas');bank.width=142;bank.height=54;
  var c=bank.getContext('2d');
  // 둥근 구름 덩어리들의 높이를 합쳐 햇빛을 받는 면과 아래 그늘을 도트로 나눈다.
  var z=new Float32Array(142*54),x,y,i,r,cx,cy,n,h,b;
  for(i=0;i<116;i++){
    cx=13+114*X.hs(i,2);r=(i<16?12:2)+X.hs(i,6)*(i<16?5:6);
    cy=25+sin(cx*.086)*7+X.hs(i,13)*8-4;
    for(y=max(0,Math.floor(cy-r));y<=min(53,cy+r);y++)for(x=max(0,Math.floor(cx-r));x<=min(141,cx+r);x++){
      h=r*r-(x-cx)*(x-cx)-(y-cy)*(y-cy);if(h<=0)continue;
      n=y*142+x;z[n]=max(z[n],Math.sqrt(h)+(i<16?0:7));
    }
  }
  var pal=['#586daf','#87a7d2','#b7d3ec','#daefff','#fff6d7','#ffffff'];
  for(y=1;y<53;y++)for(x=1;x<141;x++){
    n=y*142+x;if(!z[n])continue;
    b=(z[n]-z[n-142])*.6+(z[n]-z[n-1])*.8+(26-y)*.033;
    c.fillStyle=pal[b>1.4?5:b>.56?4:b>.08?3:b>-.5?2:b>-1?1:0];c.fillRect(x,y,1,1);
  }
  return bank;
}
function split(g,p,t){
  var xy=anchor(p),q=out(t*1.58),s,j,x,y,w,u,plane=clouds();
  // 양쪽에서 때려도 기류가 향하는 쪽으로만 갈라진다. 바람의 중심을 비워 적이 보인다.
  move(g,xy[0],xy[1],p.axis==null?Math.atan2(xy[1]+3-p.from[1]*16-8,xy[0]-p.from[0]*16-8):p.axis);
  g.imageSmoothingEnabled=false;
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.save();g.globalAlpha*=.52*(1-t);
    P.poly(g,'#43abdb',[-11,0,20,8+q*11,113,12+q*42,113,0]);g.restore();
    // 먼 구름은 위아래로 먼저 벌어지고, 가까운 조각은 가장자리를 따라 흘러간다.
    for(j=0;j<6;j++){
      var near=j>=2,seed=j+7*s;
      x=near?(j-2)*21-8+q*(7+X.hs(seed,2)*15):j*53+5+q*5;
      y=(near?4:8)+(near?14:22)*q+x*.34*q+X.hs(seed,6)*5;
      w=near?8+X.hs(seed,4)*15:38+X.hs(seed,5)*13;
      g.save();g.globalAlpha*=(near?.86:.72)*sat((1-t)/.38);
      g.translate(x,y);g.rotate(.31+(near?.4:.1)*sin(seed*4));
      g.scale(j%2?-1:1,-1);
      g.drawImage(plane,-w,-w*.26,w*2,w*(near?.75:.57));g.restore();
    }
    for(j=0;j<6;j++){
      x=26+X.hs(j,3)*88;u=(t+j*.31)%1;y=(6+q*20)*(.2+X.hs(j,4));
      g.save();g.globalAlpha*=sin(pi*u);
      P.stroke(g,x*u,y*.75,x*u+19,y,-3,1.1,aqua,cream);g.restore();
    }
    P.stroke(g,-11,2,93,8+q*31,10,3*(1-t),aqua,cream);
    g.restore();
  }
  star(g,16+85*q,0,9*(1-t),cream);g.restore();
}
M.solo.ali={delay:0,span:1.23,draw:bloom,floor:0};
M.solo.saita={delay:.13,span:.96,draw:split,floor:0};
D.SKFX.w_ali_x.motion='금빛 손이 백 번 몰아치고 연꽃이 피어난다';
D.SKFX.w_saita_x.motion='한 방에 구름이 두 갈래로 갈라진다';
})(DS);
