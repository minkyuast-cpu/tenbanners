(function(A){
'use strict';
// 창병. 찌른 직후에 창끝을 잠깐 붙들고, 다음 박자는 거두는 동작부터 시작한다.
var rhythm={
  guanyu:[[.4,.78],[.38,.6,.98]], zhaoyun:[[.3,.55],[.28,.48,.85]],
  spartacus:[[.56,.8,1.24],[.56,.78,1,1.5]], baram:[[.38,.58,.98],[.4,.56,.72,1.35]],
  shuri:[[.3,.6],[.3,.5,.86]], gambit:[[.14,.34],[.14,.3,.52]],
  kaido:[[.42,.82],[.4,.62,1]], sabo:[[.34,.47,.6,1],[.34,.47,.6,1.16]],
  stark:[[.36,.64],[.34,.56,.92]], edward:[[.44,.64,1.14],[.44,.6,.76,1.4]],
  erwin:[[.4,.58,1.02],[.42,.58,.74,1.24]], renji:[[.3,.62],[.32,.58,.95]]
};
A.register('pike',{
  guanyu:    ['wyrm',0,'flight'],
  zhaoyun:   ['vanguard',0,'rush'],
  leonidas:  ['phalanx',0,'buff'],
  zhangfei:  ['rupture',0,'field'],
  xiangyu:   ['rupture',1,'strike'],
  achilles:  ['riposte',0,'rush'],
  gwonyul:   ['hammer',0,'field'],
  hector:    ['phalanx',1,'counter'],
  lancelot:  ['auger',0,'rush'],
  spartacus: ['hammer',1,'avatar'],
  baram:     ['pierce',0,'strike'],
  tanjiru:   ['auger',1,'rush'],
  rokki:     ['retinue',0,'summon'],
  akua:      ['shoal',0,'flight'],
  mbaku:     ['rupture',2,'strike'],
  shuri:     ['pierce',1,'channel'],
  gambit:    ['riposte',2,'flight'],
  kaido:     ['rupture',3,'strike'],
  sabo:      ['riposte',3,'strike'],
  stark:     ['pierce',2,'strike'],
  byakuya:   ['retinue',1,'summon'],
  edward:    ['hammer',2,'avatar'],
  erwin:     ['vanguard',1,'rush'],
  jinwoo:    ['retinue',2,'summon'],
  bam:       ['pierce',3,'channel'],
  hyunsu:    ['rupture',4,'field'],
  robin:     ['pierce',4,'strike'],
  mando:     ['rupture',5,'strike'],
  frodo:     ['retinue',3,'summon','#268fed','#c8fcff'],
  okoye:     ['vanguard',2,'rush'],
  oberyn:    ['wyrm',2,'rush'],
  katakuri:  ['hammer',3,'trap'],
  maul:      ['auger',2,'rush'],
  renji:     ['wyrm',1,'channel'],
  orm:       ['shoal',1,'field'],
  endorsi:   ['vanguard',3,'rush'],
  saturn:    ['phalanx',2,'counter'],
  polnareff: ['riposte',1,'strike'],
  nightking: ['retinue',4,'summon']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,abs=Math.abs,sat=D.sat;
  var v=p.v,m=p.aw,H=p.hue,L=p.light,B='#151732',W='#fffcf1';
  var t=p.t,u=p.h,z=p.tail,k=p.pulse,d=p.len,dx=p.tx-p.x,dy=p.ty-p.y;
  var i,b,n,a,h,w,r,x,y,f,o,l,e,c,j=0,q=u,s=1,last=true,R=rhythm[p.id];
  if(R){
    R=R[m?1:0];
    while(j<R.length-1&&t>R[j]+.034)j++;
    b=j?R[j-1]+.034:0;q=sat((t-b)/(R[j]-b));last=j===R.length-1;s=j%2?-1:1;
  }
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function cut(c,o){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fill();g.globalAlpha=alpha;
  }
  function bow(c,x,y,a,b,r,h,f,l){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,r,h);g.quadraticCurveTo(f,l,x,y);g.fillStyle=c;g.fill();
  }
  function point(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-16,-1.6,-9,-2,-11,-5,2,0,-11,5,-9,2,-16,1.6);
    cut(H,1,-16,-.8,-8,-1,-9,-4,1,0,-9,3,-8,1,-16,.8);
    cut(L,1,1,0,-9,-4,-6,-1,-12,0);g.restore();
  }
  function guard(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-9,-7,0,-11,9,-7,8,4,0,12,-8,4);
    cut(L,1,-8,-6,0,-10,8,-6,7,3,0,10,-7,3);
    cut(H,1,-6,-5,0,-8,6,-5,5,2,0,8,-5,2);
    cut(W,.96,-5,-2,0,-6,5,-2,1,-3,0,5,-1,-3);g.restore();
  }
  at(p.x,p.y,0);
  if(p.mode==='phalanx'){
    // 바깥 방패가 먼저 잠긴다. 물결은 안쪽으로 말리고, 낫창은 땅에 꽂힌다.
    f=v?u*u:sat(u*1.4);h=v?sat(5*(u-.8)+z):sat((u-.48)*2);
    if(v===2){
      at(9,9-20*(1-f),-.85*(1-f));D.line(g,0,0,0,-38,2,L,1);
      bow(H,-3,-31,-5,-50,20,-26,7,-36);bow(L,0,-37,10,-40,20,-26,10,-36);g.restore();
    }
    for(i=-1;i<=1;i++){
      x=i*(24-10*f+7*z);y=(i?4:9)+14*(1-f)-6*z;
      if(v===1){
        bow(H,x+8,7,x-16,-12*f,x+4,-23*f,x-6,-10*f);
        bow(L,x-3,-9*f,x-4,-25*f,x+8,-15*f,x,-20*f);
      }
      at(x,y,i*.4*(1-f));a=-pi*.5+i*(m?1:.65);
      r=6+(m?15:10)*S(pi*sat(.82*h+.55*z));
      if(m){b=a+(i?i:-1)*(.64-.36*h);point((r+2)*C(b),(r+2)*S(b),b,.85);}
      point(r*C(a),r*S(a),a,.95);guard(0,0,0,.65+.2*f-.12*abs(i));g.restore();
    }
  }else if(p.mode==='vanguard'){
    // 선두 창과 후열의 간격이 줄어든다. 신호탄은 위로, 전열은 진행 방향으로.
    if(v===1&&!j){y=-30*S(pi*q*.72);D.line(g,0,0,6,y,2,H,1-q);D.spark(g,6,y,7,L,1-q);}
    g.rotate(p.a);f=q*q*(2-q);x=d*f+10*z;n=v===1||v===2&&m?1:0;
    for(i=-n;i<=n;i++){
      y=i*(15-8*f)+s*5*S(pi*q);r=x-abs(i)*10;
      bow(H,r-35,y+4,r-20,y-6,r,y,r-22,y+1);
      point(r+7,y,0,i?.8:1.15);
      if(v===1){
        D.line(g,r-9,y-13,r-9,y+6,1.2,L,1);
        cut(H,1,r-9,y-13,r-23,y-14+4*S(t*24),r-18,y-9,r-24,y-6,r-9,y-5);
        if(m)cut(B,.85,d-r,10*i-6,d-r-5,10*i-10,d-r+1,10*i-14,d-r+5,10*i-9);
      }
      if(v===1||v===2)guard(r-9,y,.32,i?.46:.68);
    }
    if(!v||v===3){
      at(x-10,y,0);
      for(i=-1;i<=1;i+=2){
        h=i*(9+7*S(pi*q)+8*z);
        bow(v?H:W,4,0,-11,h*1.7,-23,h,-13,h*.55);
        if(m)bow(L,4,1,-8,h*1.25,-25,h*.45,-15,h*.77);
      }
      if(!v)cut(W,1,-9,5,-6,-6,-9,-13,-2,-9,6,-5,8,0,5,2,-1,-1,-3,6);
      else guard(-2,0,pi*.5,.83);g.restore();
    }
  }else if(p.mode==='auger'){
    // 가시를 닫아 길을 묶거나, 뿔로 들어 올리거나, 두 날을 회전시킨다.
    g.rotate(p.a);x=d*u*(2-u)+z*12;
    for(i=-1;i<=1;i+=2){
      y=i*(m?11:8);a=v===2?(u*(m?3:2)+z)*pi+i*pi/2:i*(.45-u);
      bow(H,x,0,x-12,y*2,x-37,y*.7,x-15,y*.8);
      at(x,0,a);
      if(v===2){
        bow(H,19,0,15,-19,-3,-21,19,-18);
        cut(H,1,0,-3,16,-3,22,0,16,3,0,3);cut(W,1,4,-1,20,0,4,1);
      }else if(v){
        bow(L,-15,y,5,2*y,9,-y,-1,y);cut(H,1,-13,y,-3,0,-6,y,-2,y*1.7);
      }else point(6,y*(1-u),0,1.4);
      g.restore();
      if(m||!v)for(b=1;b<=4;b++){
        f=sat((u+z-.14*b)*4);r=d*b/5;h=y*f;
        if(f)cut(L,1-f*.64,r-6,h,r,0,r+7,-h,r+1,-h*.25);
      }
    }
  }else if(p.mode==='wyrm'){
    // 용의 갈기, 관절마다 튀어나오는 뼈, 독사의 송곳니.
    g.rotate(p.a);f=sat(q*1.18-.18);x=d*f*f+9*z;
    if(!v&&!last){
      at(0,0,s*(q*4-3));D.line(g,-7,0,16,0,2,L,1);
      bow(H,10,0,38,2,23,-27,22,-3);bow(L,17,-3,34,-6,23,-27,36,-4);
      g.restore();cut(L,q*q,12,-3,x,0,7,4);
    }else{
      e=v===1&&last&&m;if(e)x*=.33;
      if(v===2){at(0,0,u*tau*(m?2:1));point(12,0,0,1.35);g.restore();}
      for(i=0;i<7;i++){
        r=i/7;y=S(10*r-t*18)*S(pi*r)*(v===2?13:8)*(1-.65*f);
        at(x*r,y,.45*C(10*r-t*18));w=4+x/8;
        cut(v===1?L:H,.92,-3,0,w*.3,-4,w,-2,w+3,1,w*.5,4);
        cut(v===1?B:L,.94,-1,-8,1,-1,w,-2,w*.4,-4);g.restore();
      }
      at(x,0,0);h=e?7:2+4*S(q*pi);
      for(i=-1;i<=1;i+=2){
        g.save();g.scale(1,i);cut(H,1,-13,-13,-3,-8,9,-h-3,13,-h,-1,-h,-7,1);
        cut(L,1,-13,-13,2,-h-3,11,-h,7,-h,5,2-h,-2,-h);g.restore();
      }
      cut(B,1,-6,-7,2,-5,-1,-3);D.spark(g,-2,-5,2,W,1);
      if(e){r=d*f+8*z-x;cut(H,1,0,-4,r,-6,r,6,0,4);cut(W,1,0,-1,r,-3,r,3,0,1);}
      if(m&&v!==1)for(i=-1;i<=1;i+=2)bow(L,5,0,-18,i*20,-34,i*7,-24,i*9);
      g.restore();
    }
  }else if(p.mode==='pierce'){
    // 풀을 눕혀 돛을 가르고, 두 포구를 맞추고, 도끼가 긁은 자리를 벌린다.
    g.rotate(p.a);e=m&&last;f=q*q;x=d*f+8*z;
    if(v===1||v===2){
      n=e?2:1;
      for(i=0;i<n;i++){
        h=(i?-s:s)*(1-f);at(-4*k,8*h,(v===2?1.8:.6)*h);
        if(v===1){
          cut(B,1,-6,-6,10,-4,12,0,10,4,-6,6,-10,0);
          cut(H,1,-6,-4,9,-3,5,0,10,3,-6,4,-8,0);cut(L,1,-1,0,14,-2,11,2);
        }else{
          D.line(g,-6,0,18,0,2,L,1);bow(H,10,-3,25,0,21,13,16,10);
          bow(L,11,6,19,15,25,11,19,19);
        }
        g.restore();
      }
      if(v===1){cut(H,.88,8,-2,x,-5,x+7,0,x,5,8,2);cut(W,1,9,0,x,-2,x+4,0,x,2);}
      else for(i=0;i<6;i++){
        b=x*i/6;h=(i%2?-1:1)*(3+10*z);
        cut(B,.9,b,0,b+3,h,b+x/6,0,b+3,h*.4);cut(L,.97,b,0,b+2,h,b+x/6,0,b+4,h);
      }
    }else{
      w=v===4?5:v===3?1.5:3;D.line(g,-4,0,x,0,w+1.5,B,1);D.line(g,-4,0,x,0,w,H,1);
      if(v===4)for(i=0;i<6;i++)D.line(g,i*x/5,-3,i*x/5,3,2,L,1);
      else point(x+5,0,0,v===3?.9:1.35);
      if(!v||m)for(i=1;i<8;i++){
        b=d*i/8;h=(i%2?1:-1)*(5+(e?7:2)*S(pi*f));r=sat((f+z-i/8)*6);
        bow(i%2?L:H,b,1,b+7,h,b+16*r,h*(1-r*.8),b+3,h*.35);
      }
      if(!v&&e)for(i=-1;i<=1;i+=2)bow(L,d,i*(1+14*z),d-15,i*11,d+7*z,i*19,d+3,i*10);
    }
  }else if(p.mode==='shoal'){
    g.rotate(p.a);x=d*u*(2-u)+10*z;
    D.line(g,x-30,0,x,0,2,L,1);
    for(i=-1;i<=1;i++){bow(H,x-17,0,x-10,9*i,x,6*i,x-11,3*i);point(x+(i?0:5),i*6,0,.72);}
    for(i=0;i<(m?5:3);i++){
      b=sat(u*1.5-i*.13+z);if(!b)continue;r=x-i*6;h=(i%2?1:-1)*(6+6*S(t*17+i));
      if(!v){
        at(r-11,h,.4*S(t*18+i));cut(H,1,-9,-4,-3,0,0,-4,8,0,1,4,-3,1,-9,4,-7,0);
        cut(L,1,-6,1,8,0,1,3);cut(B,1,3,-2,5,-1,3,0);g.restore();
      }else{
        at(d*(i+1)/(m?5:3),0,-p.a);h=b*(1-.65*z)*(14+(m?14:4)*S(pi*b));
        bow(H,-7,3,5,-h,11,-h,2,-h*.3);bow(L,-5,4,-1,-h-7,10,-h,-2,-h*.65);
        if(m)bow(W,6,-h,16,-h-3,14,4-h,11,-h);g.restore();
      }
    }
  }else if(p.mode==='riposte'){
    if(v>=2)for(l=-1;l<=1;l++)bow(l?H:L,-6,l*3,-13,l*12,9+6*k,l*8,-8,l*4+4);
    if(v<2){
      // 같은 자리를 번갈아 찌르고 마지막에 날을 멈춘다.
      n=m?6:5;f=u*n;j=Math.min(n-1,Math.floor(f));q=f-j;g.rotate(p.a);
      for(i=Math.max(0,j-2);i<=j;i++){
        h=(i%2?-1:1)*(8+i);b=i===j?sat(q*1.6):1;
        at(d,0,-Math.atan2(h,d+5));g.globalAlpha*=1-.39*(j-i);
        w=Math.sqrt((d+5)*(d+5)+h*h);x=-w*(1-b)+6-12*z;
        cut(H,.8,-w,-3,x,0,-w,3,-w+5,0);D.line(g,-w,0,x,0,v?1:2,L,1);
        if(v)bow(L,x-22,-7,x-10,0,x-22,7,x-17,0);
        else point(x,0,0,.94);
        if(m&&j===n-1)cut(W,1,x,0,x-12,-2,x+11,0,x-14,2);
        g.restore();
      }
    }else for(i=0;i<Math.min(3,p.targets.length);i++){
      c=p.targets[i];r=c.x-p.x;h=c.y-p.y;b=i-1;f=q*q;
      x=r*f+14*b*S(pi*q);y=h*f-(m&&last?32:10)*S(pi*q);
      bow(H,0,0,x*.5+10*b,y*.5-16,x,y,x*.5+10*b,y*.5-9);
      at(x,y,s*(q*3+z)+(v===2?b:pi*.5));
      if(v===2){
        w=(m&&last?1.6:1)*(.4+.6*abs(C(q*6)));g.scale(w,1);
        cut(L,1,-5,-8,5,-8,5,8,-5,8);cut(H,1,-4,-7,4,-7,4,7,-4,7);cut(W,1,0,-5,3,0,0,5,-3,0);
      }else for(l=-1;l<=1;l++){
        b=l*(m&&last?9:5);bow(H,-15,b-9,12,b-3,12,b+8,2,b-2);bow(L,-8,b-6,11,b-4,12,b+8,9,b-2);
      }
      g.restore();
    }
  }else if(p.mode==='hammer'){
    // 돌과 떡은 첫 타격과 동시에 떨어지고 다음 두 발은 포물선을 그린다.
    if(!v||v===3){
      for(i=0;i<3;i++){
        var eta=t-p.fall-(p.times&&p.times[i]||0);
        if(eta<-.25){
          // 마지막 돌이 떠날 때까지 준비한 포탄이 차례로 들어 올려진다.
          x=(i-1)*12;y=-8*sat(t*5)-3*S(t*10+i);
          cut(B,1,x-6,y,x,y-7,x+6,y,x,y+4);
          cut(v?L:H,1,x-5,y,x,y-6,x+4,y,x,y+2);
          continue;
        }
        q=sat(1+eta/.25);f=sat(eta*3);if(!q||f===1)continue;
        x=dx*q+(i-1)*12;y=dy*q-29*S(q*pi)-14*S(f*pi)-(1-q)*(8+3*S(t*10+i));
        at(x,y,v?0:q*4+f*3);g.scale(1+f*(v?1:.2),1-f*(v?.86:.5));
        if(!v){cut(B,1,-8,-4,0,-9,8,-3,6,6,-4,8,-9,1);cut(H,1,-7,-3,0,-8,7,-3,0,3,-6,5);cut(L,1,-7,-3,0,-8,5,-4,-1,-5);}
        else{bow(L,-9,4,-3,-20,9,4,2,12);for(b=-1;b<=1;b++)bow(H,b*5-2,0,b*5,-5,b*5+2,1,b*5,6);}
        g.restore();
        if(m&&f)for(s=-1;s<=1;s+=2)bow(v?L:H,x,dy+6,x+s*16,dy-15*f,x+s*21*f,dy+8,x+s*11,dy);
      }
    }else{
      if(v===2&&!last)for(i=-2;i<=2;i++){
        x=i*10;h=(12+7*j)*q*q;cut(H,1,x-6,6,x+i*3,-h,x+6,6);cut(L,1,x-5,6,x+i*3,-h,x,3);
      }
      for(i=-1;i<=1;i+=2){
        f=last?q*q:sat(q*1.33);x=i*(last?11:18);
        y=last?-34+37*f:!j?14-32*f:-14;
        if(!last)x*=v===2?1-f*.64:i===s?1-1.88*f:1;
        at(x,y,last?i*.27:i*(1-f)*pi*.5);g.scale(m?1.23:1,m?1.23:1);
        cut(B,1,-7,-18,6,-18,10,-3,8,7,-7,8,-10,2);
        cut(H,1,-5,-15,4,-15,8,-2,6,6,-6,6,-9,0);
        for(l=-1;l<=1;l++)cut(L,1,5*l-2,0,5*l+2,-1,5*l+2,5,5*l-1,6);
        cut(W,1,-8,1,-4,-6,3,-4,1,-1,-4,-2);g.restore();
      }
    }
  }else if(p.mode==='rupture'){
    h=q*q;f=sat(1.45*h+z);
    if(v===1||v===2||v===3||v===5){
      at(0,0,v===5||!last?s*tau*h:pi*.5-2*(1-h));D.line(g,-16,0,20,0,3,B,1);D.line(g,-16,0,21,0,1.5,L,1);
      if(v===2||v===3){cut(H,1,3,-4,17,-6,21,0,17,6,3,4);for(i=0;i<3;i++)cut(L,1,4+i*4,-4,8+i*4,-8,8+i*4,4);}
      else point(24,0,0,1);
      g.restore();
    }
    n=v===4?6:m?8:5;
    for(i=0;i<n;i++){
      a=v===4?i*.36+(m?4:2.5)*h-2.4:i*tau/n+(v===5?tau*h*(m?2:1):.35*s);
      at(0,3,a);r=8+17*f+9*z;w=4+(i%2?4:0)+6*k;
      if(m&&i%2)r-=v===2?9*S(pi*q):7*(1-z);
      if(v===4){bow(H,4,0,r,-6,r+7-i*2,10,r-5,1);bow(L,3,0,r+1,-5,r+6-i*2,10,r-1,-2);g.restore();continue;}
      if(!v||v===5){
        bow(H,r-w,-12,r+14,0,r-5,12,r,0);bow(L,r-w,-12,r+10,0,r-2,7,r+5,0);
        if(m)bow(W,r-6,-8,r+2,0,r-9,7,r-3,0);
      }else{
        cut(B,1,4,0,r-8,-w,r+4,0,r-6,w*.6);cut(H,1,5,0,r-8,-w,r+3,0,r-12,1);
        cut(L,1,r-10,-w,r+3,0,r-5,-2);if(m)cut(L,.92,r+3,0,r+7,-5,r+9,2);
      }
      g.restore();
    }
  }else if(p.mode==='retinue'){
    // 쌍날이 갈라지는 순간, 두 자루 또는 세 자루가 서고 본체 자리는 비워 둔다.
    n=m?3:2;f=sat((u-.65)*2.85);h=f*(2-f);
    for(i=0;i<n;i++){
      a=tau*(i/n+u*(m?2:1));r=7+10*u+z*5;
      x=r*C(a);y=r*S(a)*.63+3;
      if(v===2){x=(i%2?1:-1)*(14-30*u)*(1-h)+x*h;y=(18-29*u)*(1-h)+y*h;}
      if(v===3){x*=2-u;y-=S(pi*u)*12;}
      at(x,y,a+pi/2+(pi-tau*i/n)*h);g.scale(.65+.45*f,1);
      bow(H,-13,0,-20,18,-2,22,-15,15);
      if(!v)guard(-3,0,pi*.5,.72);
      if(v===1)for(b=-1;b<=1;b++)bow(b?H:L,-7,0,0,b*14,12,b*8,2,b*3);
      if(v===4)for(b=-1;b<=1;b+=2)cut(L,1,-8,0,-2,8*b,1,3*b,8,0);
      if(v===2)cut(B,1,-14,0,1,-6,13,0,-2,5,-3,2,-6,6);
      point(12+7*z,0,0,1.2);D.line(g,-14,0,1,0,1.4,L,1);g.restore();
    }
  }
  g.restore();
});
})(DS.direction);
