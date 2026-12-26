(function(A){
'use strict';
// 기병. 질주 중에는 시전자와 목표 사이에 남은 거리만 사용한다.
A.register('cav',{
  gwanggaeto:  ['squadron',0,'field'],
  napoleon:    ['carriage',0,'flight'],
  alexander:   ['breach',0,'strike'],
  gwakjaeu:    ['parry',0,'counter'],
  lubu:        ['breach',1,'rush'],
  hannibal:    ['reversal',0,'rush'],
  gangkamchan: ['breaker',0,'field'],
  ondal:       ['squadron',2,'rush'],
  donquixote:  ['breach',2,'rush'],
  mulan:       ['breaker',1,'field'],
  dalma:       ['breaker',2,'rush'],
  taku:        ['carriage',1,'rush'],
  skat:        ['stride',0,'rush'],
  jjangi:      ['bugle',0,'rush'],
  cassie:      ['stride',1,'strike'],
  dpool:       ['ricochet',0,'rush'],
  walker:      ['bulwark',0,'rush'],
  minato:      ['ricochet',1,'rush'],
  maitogai:    ['stride',2,'strike'],
  buggy:       ['carriage',2,'flight'],
  zenitsu:     ['reversal',2,'rush'],
  yoruichi:    ['ricochet',2,'rush'],
  denji:       ['bulwark',1,'rush'],
  hani:        ['stride',3,'rush'],
  rak:         ['breach',3,'rush'],
  kiyoung:     ['stride',4,'flight'],
  flash:       ['ricochet',3,'rush'],
  woody:       ['squadron',3,'rush'],
  donkey:      ['bugle',1,'rush'],
  eomer:       ['squadron',1,'summon'],
  drogo:       ['breach',4,'strike'],
  valkyrie:    ['squadron',4,'flight'],
  mumen:       ['bulwark',2,'rush'],
  iida:        ['stride',5,'rush'],
  quicksilver: ['ricochet',4,'rush'],
  dash:        ['breaker',3,'rush'],
  jessie:      ['bugle',2,'rush'],
  grievous:    ['parry',1,'counter'],
  kakashi:     ['reversal',1,'rush']
},function(g,p,D){
  var m=p.mode,v=p.v,A=p.aw,H=p.hue,L=p.light,B='#18203d';
  var S=Math.sin,C=Math.cos,P=Math.PI,T=P*2,abs=Math.abs,sat=D.sat;
  var h=p.h,t=p.t,z=p.tail,k=p.pulse,d=p.len,b=p.beat,ls=p.targets,dx=p.tx-p.x,dy=p.ty-p.y;
  var e=z*(2-z),go=h*(1.54-.54*h),x=d*go,y=0,j,i,u,r,w,q,a,s,n;
  function put(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function ink(c,alpha){
    var prev=g.globalAlpha;g.globalAlpha*=sat(alpha);g.fillStyle=c;g.fill();g.globalAlpha=prev;
  }
  function plate(c,alpha){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    ink(c,alpha);
  }
  function bow(c,alpha,x,y,i,j,X,Y,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(i,j,X,Y);
    var n=w/(Math.sqrt((X-x)*(X-x)+(Y-y)*(Y-y))||1);
    g.quadraticCurveTo(i+(Y-y)*n,j-(X-x)*n,x,y);ink(c,alpha);
  }
  function wheel(x,y,r,a){
    put(x,y,a);
    D.ring(g,0,0,r,3,B,.92);D.ring(g,0,0,r,1.6,H,1);
    for(var i=0;i<3;i++){
      g.rotate(P/3);plate(L,.94,-r,0,0,-1.5,r,0,0,1.5);
    }
    g.restore();
  }
  function steed(x,y,a,r,step){
    put(x,y,a);g.scale(r,r);
    var f=4*S(step),s=3*C(step);
    bow(H,.85,-5,0,-15,2,-25,4+s,-7);
    plate(B,.9,-10,-2,1,-4,5,-10,12,-11,16,-5,13,-3,9,-5,6,3,-6,4);
    for(var j=-1;j<=1;j+=2){
      plate(j<0?H:L,1,2,1,7,2,10+j*f,5,12+j*f+s,9,8+j*f,7);
      plate(j<0?H:L,1,-4,0,-8,2,-9+j*s,5,-14+j*s-f,8,-9+j*s,8,-3,4);
    }
    plate(H,1,-12,2,-6,-3,2,-3,6,-10,9,-13,10,-10,14,-6,13,-4,8,-7,5,2,-5,3);
    plate(L,1,-11,-6,4,-8,8,-10,4,-5,1,1,-3,-2,-15,-2,0,-5);
    if(v===4)plate(L,.96,3,-3,-13,-17+s,-10,-11,-19,-12+s,-12,-6,-21,-7,-12,-2);
    g.restore();
  }
  // 활처럼 휜 대열이 말발굽이 닿는 순간 일렬로 펴진다.
  put(p.x,p.y,0);
  if(m==='squadron'){
    if(v<2){
      n=v?3:4;
      q=sat((h-.62)/.38);
      if(!q){
        r=8+10*h+5*k;
        for(s=-1;s<=1;s+=2){
          put(s*r,-6-s*2,-s*.26);g.scale(s,1);
          if(v)bow(L,.98,-7,3,12,6,8,-12,13);
          else plate(H,.96,-4,15,-6,-7,-3,-7,-3,-3,1,-3,1,-8,5,-8,3,12);
          g.restore();
        }
      }
      if(v&&C(p.a)<0)g.scale(-1,1);
      for(i=0;i<n;i++){
        a=v?(i-1)*.45*(1-q):i*P/2+(A?P*.25*q:0);
        u=v?(t-(i===0?.38:i===1?(A?.54:.6):.7))/.24:(t-(A?.34+.16*i:.3+.18*i))/.2;
        if(!A&&i>=2)u=2;
        if(!q&&abs(u)>1)continue;
        put(0,v?(i-1)*(9+6*(1-q)):0,a);g.globalAlpha*=q?1:sat(2-2*abs(u));
        x=q?-21+33*q*q+22*e-(A?9*abs(i-1)*S(P*q):0):u*22;
        steed(x,-9*S(P*q),.33*S(T*q),v?.87:.72,t*25+i);
        if(k)plate(L,k,x-12,10,x,6,x+15,11,x,9);
        g.restore();
      }
    }else{
      n=v===4&&A?3:1;
      for(i=0;i<n;i++){
        s=i===0?0:i===1?-1:1;
        u=sat(go-.11*abs(s)*S(P*h));r=S(u*P);
        x=dx*u+12*e*C(p.a)-s*12*S(p.a);
        y=dy*u+12*e*S(p.a)+s*12*C(p.a)-(v===4?24:v===3?8:A?18:12)*r;
        put(x,y,-.28*C(P*u)+(v===3?.25*S(22*t):0));g.scale(C(p.a)<0?-1:1,1);
        steed(0,0,0,s?.72:1.06,31*t);
        if(A&&!s&&v===2)plate(L,.92,-22,-6,-2,-8,17,-6,25,-4,-22,-5);
        if(v===3)bow(L,.93,-9,-5,12,-32,17,A?10*S(t*24):3,6+4*e);
        g.restore();
      }
    }
  }else if(m==='carriage'){
    // 포미가 먼저 밀리고 포탄이 떨어진다. 미끄러질 때도 잔 속의 물은 수평이다.
    u=v===1?go:sat(h*2.9);s=C(p.a)<0?-1:1;
    x=v===1?dx*go-13*S(P*h)*S(p.a):s*(5-9*S(P*u));
    y=v===1?dy*go+13*S(P*h)*C(p.a):0;
    if(v!==2){
      put(x,y,v===1?-.55*s*S(T*h):0);g.scale(s,1);
      plate(B,1,-15,-5,13,-6,10,3,-10,4);plate(H,1,-16,-7,11,-6,8,0,-9,1);
      if(!v){
        put(-4,-5,-.64-.24*S(P*u));
        plate(B,1,-5,-4,15,-4,15,-6,19,-6,19,5,-6,4);
        plate(L,.97,-4,-3,18,-4,18,-2,-5,0);g.restore();
      }
      wheel(-8,3,6,t*19);wheel(8,3,5,t*23);g.restore();
      if(v===1){
        plate(L,1,-5+x,y-15,5+x,y-15,x+3,y-6,x-3,y-6);
        plate('#45bff1',1,x-4,y-13,x+4,y-13,x+2,y-8,x-2,y-8);
        for(i=-1;i<=1;i+=2)bow(A?L:H,.9,x,y+i*6,x-dx*.32,y-dy*.32+i*16,x-dx*.45-i*5,y-dy*.45+i*9,A?8:4);
      }
    }
    if(v!==1){
      u=v===0?sat((h-.17)/.83):h;n=A?(v===2?5:3):1;
      for(i=0;i<n;i++){
        s=i-(n-1)/2;r=S(P*u);
        x=dx*u+s*(r*11+e*10);y=dy*u-(v===2?19*abs(S(T*u)):32*r)+abs(s)*5*r;
        put(x,y,u*8+s);g.scale(n===1||!s?1:.65,n===1||!s?1:.65);
        plate(B,.94,-8,0,-5,-7,4,-8,8,-2,7,5,0,8,-6,5);
        plate(H,1,-7,-1,-4,-6,3,-7,6,-3,4,1,0,4,-5,3);
        bow(L,1,-6,-1,-4,-7,4,-6,-5);
        if(v===2)plate(L,1,-2,-6,4,-16,2,-10,7,-10,0,-5);
        g.restore();
      }
      if(z)for(i=-1;i<=1;i+=2)bow(L,1-z,dx,dy,dx+15*i,dy-22*e,dx+28*i*e,dy+2,i*14);
    }
  }else if(m==='ricochet'){
    // 실제 명중한 지점을 차례로 잇고, 마지막 칼길은 뒤로 돌아온다.
    n=Math.min(4,ls.length)||1;
    var ox=0,oy=0,seq=v===1||v===2;
    for(i=0;i<n;i++){
      var target=ls[i],X=target?target.x-p.x:dx,Y=target?target.y-p.y:dy;
      q=seq?(i===0?h*(v===1?(A?5:3.08):(A?4.36:3.5)):b<i-1?0:b>=i?1:1-k):go*n-i;
      u=sat(q);s=i%2?1:-1;
      if(!u&&i)break;
      x=ox+(X-ox)*u;y=oy+(Y-oy)*u;
      w=(v===4?25:v===1?-13:v===3?6:16)*s;
      bow(H,.74-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,9*s);
      bow(L,.94-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,3*s);
      a=Math.atan2(Y-oy,X-ox)+s*(.86+v*.3);
      put(x,y,a+(v===4?8*h:0));r=7+6*(u===1?k:1)+4*e;
      if(v===4)wheel(0,0,r*.7,t*5);
      else if(v===3)plate(L,1,-13,-6,4,-3,1,0,14,6,-5,2,-2,-1);
      else for(j=0;j<(v===2?3:v===0?2:1);j++){
        if(v===0)g.rotate(P/2);
        bow(L,1,-r,-4+j*4,r*.2,j*4+6,r,4*j-5,7);
      }
      g.restore();ox=X;oy=Y;
    }
    if(A&&h>.67){
      u=sat((h-.67)*3.03);r=(1-u)*21+6;
      put(x*(1-e),y*(1-e),t*19);
      for(i=0;i<3;i++){g.rotate(T/3);bow(L,.96,-r,0,-r,-r*1.6,r*.75,-r*.7,-9);}
      g.restore();
    }
  }else{
    g.rotate(p.a);
    if(m==='parry'){
      // 펼쳤던 자락과 칼날을 마지막에 몸 쪽으로 꺾어 막는다.
      n=v||A?4:3;
      for(i=0;i<n;i++){
        s=A&&i%2?-1:1;
        a=T*i/n+s*((v?8:4)*go-1.2*e);r=11+9*S(P*h)+6*S(P*z);
        put(0,0,a);g.scale(1,s);
        bow(H,.78,-r,-r,1,-1.65*r,r,1,14);
        put(r,0,-.65+1.6*e);
        if(v){
          plate(B,1,-2,9,-2,-14,0,-18,3,-13,2,9);
          plate(L,1,-1,3,-1,-12,0,-18,2,-12,1,3);
          plate(H,1,-5,3,5,2,4,5,-4,5);
        }else{
          plate(H,1,-3,9,-8,-10,-1,-6,4,-14,8,4,3,9);
          bow(L,.97,-7,-10,7,0,3,9,6);
        }
        if(z)D.spark(g,4,1,5*S(P*z),L,1);
        g.restore();g.restore();
      }
    }else if(m==='bulwark'){
      // 방패, 톱날, 바퀴가 달려 나갔다가 몸을 감싼다.
      q=sat((h-.72)*3.6+e);x=(x+7)*(1-e)+e*10+(A?6*S(P*q):0);
      if(v===1||v===2){
        put(x,0,A?t*17+e*3:t*17);
        if(v===2){wheel(-7,0,7,t*9);wheel(7,0,7,t*9);D.line(g,-7,0,7,0,2,L,1);}
        else for(i=0;i<9;i++){g.rotate(T/9);plate(H,1,3,-2,14,-8,11,1,4,5);}
        g.restore();
      }
      for(s=-1;s<=1;s+=2){
        put(x-(A?3:0),s*(1-q)*9,s*(1-q)*.74);g.scale(1,s);
        plate(B,.96,-3,0,6,-2,3,12,-7,18,-6,10);
        plate(H,1,-2,1,5,0,2,11,-6,16,0,8);
        plate(L,1,3,0,6,0,2,12,-7,17,1,10);
        if(A)bow(L,.96,3,1,14,13,-14,18,-6);
        g.restore();
      }
    }else if(m==='breach'){
      if(!v&&!A){
        r=19-11*sat(h*1.75);q=sat((h-.76)*4.2+e);
        for(s=-1;s<=1;s+=2){
          put(d+s*q*18,0,s*(.65+q));g.scale(1,s);
          bow(H,1,-r,0,0,-r*2.3,r,0,10);bow(L,.95,r,0,0,r*2.3,-r,0,6);
          g.restore();
        }
      }
      n=!v&&A?3:1;
      for(i=0;i<n;i++){
        u=n===3&&h<.62?sat((t-i*.18)/.36):v?go:sat((h-.6)/.4);
        if(n===3&&h<.62&&i!==Math.min(2,Math.max(0,b+1))&&b!==i)continue;
        a=v===4?P*(1-u)-1.4*e:v===2?1.6-2.8*u:n===3?(i-1)*(.6-.45*u):-.7*(1-u);
        x=d*u+15*e-(1-u)*7+(!v&&A?6*k:0);y=v===4?-18*S(P*u):n===3?(i-1)*16*(1-u):0;
        put(x,y,a+(A?e*1.25:0));
        D.line(g,-26,0,6,0,3,B,1);D.line(g,-26,0,5,0,1.3,L,1);
        if(v===4||v===1){
          bow(H,1,-11,-11,25,-4,6,13,-18);bow(L,1,-11,-11,25,-4,6,13,-6);
        }
        if(v!==4){
          r=v===2?8:v===3?6:4;
          plate(H,1,-12,0,-5,-r,17,v===2?-5:0,-6,r,-5,2);
          plate(L,1,-8,-2,-5,-r,17,v===2?-5:0,-3,0);
        }
        if(A||v===3)plate(L,.84,-9,-3,-31,-9,-23,-3,-35,1,-12,1);
        g.restore();
      }
    }else if(m==='reversal'){
      // 뒤쪽으로 넘은 빛이 역방향으로 찍힌다.
      u=sat(h*1.56);q=sat((h-.64)/.36);s=v===1?-1:1;
      x=v===2?d*go+18*e:(d+21)*u-21*q-10*e;y=v===2?0:21*s*S(P*u);
      n=v===2&&A?6:3;
      for(i=0;i<n;i++){
        r=i%2?1:-1;
        put(x-i*3,y+r*(i*2)*(1-e),v===2?r*(A?.16+u*.53:.27):i*.12+P*q);
        plate(H,.83,-30,r*6,-8,-5,-12,2,10,-1,-19,8,-15,1);
        plate(L,1,-24,r*4,-9,-4,-15,3,9,0,-18,6,-12,-1);
        g.restore();
      }
      if(v!==2&&q)for(i=-1;i<=1;i+=2){
        put(d,0,i*(1-q)*(A?3.1:1.4));g.scale(1,i);
        plate(A?L:H,q,-16,16,-9,6,-2,11,3,v?3:8,12,7,16,15,8,12,0,15);
        g.restore();
      }
    }else if(m==='breaker'){
      n=A?3:2;
      for(i=0;i<n;i++){
        u=v<2?(i===0?sat(t/(v?.15:.2)):sat((h-.21)/.79)):go;
        x=d*u+19*e-i*8;s=i%2?-1:1;
        put(x,0,A&&i===2?-1.4*(1-u):0);g.scale(1,A&&i===2?-1:s);
        if(v===1){
          r=i===0?6:13;
          plate(H,.91,-24,6,-12,-3,-6,-r,7,-7,14,2,5,8);
          plate(i?L:'#ff7b30',1,-23,5,-6,-r,8,-7,14,2,1,-3,-6,3,-9,-2);
        }else if(v===2){
          bow(i?H:L,.94,-9,-16,25,0,-9,16,A?-20:-11);
        }else{
          r=v===3?7:14;
          bow(H,.93,-25,3,12,-r*2,10,4,-20);
          bow(v===3?'#9effff':L,1,-18,-3,9,-r*1.55,13,0,-8);
          bow(L,.97,12,-1,4,10,2,1,-5);
        }
        g.restore();
      }
    }else if(m==='stride'){
      // 발을 뗄 때 작게 모이고 마지막 디딤에 커진다.
      n=v<2?4:v===5?2:3;
      for(i=n-1;i>=0;i--){
        u=sat(h-.105*i);s=i%2?-1:1;
        r=v<2?.26+(v||A?1.48:.43)*sat((u-.67)*4):1-.18*i;
        x=d*u+(v===4?17:8)*e;y=v===5?s*5:v===2?-17*S(P*u):s*6*S(P*u);
        put(x,y,v===4?T*u:v===5?0:s*(1-u)*.86);g.scale(r*(A?1+.53*S(P*u):1),r);
        if(A||v===5)plate(H,.77,-5,-4,-31-i*2,-2,-16,0,-29,4,-6,4);
        plate(B,.94,-11,-4,-4,-4,2,-6,9,-5,13,0,9,6,1,6,-5,3,-11,4);
        plate(H,1,-10,-3,-5,-3,-1,0,1,-5,8,-4,12,0,8,5,3,5,-4,2,-10,3);
        plate(L,1,2,-4,8,-3,11,0,6,-1,2,2);
        g.restore();
      }
    }else if(m==='bugle'){
      y=v===0?8*S(T*h):v===2?-7*S(P*h):0;
      put(x+9*e,y,(v===0?.44:.2)*S(22*t)+(A?.55*S(T*h):0));
      plate(B,1,-15,-2,-4,-4,7,-12,7,12,-5,4,-15,2);
      plate(H,1,-14,-1,-5,-3,6,-10,6,10,-4,3,-14,2);
      plate(L,1,4,-11,8,-13,8,13,4,11);
      for(i=0;i<(A?4:2);i++){
        u=(t*2+i*.28)%1;r=8+u*(v===1?17:12);
        bow(i%2?L:H,1-u,7+u*13,-r,12+u*26,0,7+u*13,r,-9);
      }
      if(A&&v===0)plate(L,1,8,-3,33,0,8,3);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);
