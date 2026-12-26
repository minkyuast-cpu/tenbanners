(function(A){
'use strict';
var silk=['#ff6b86','#ffca6c','#ade776','#61dfff','#ec97ff'];
A.register('sha',{
  dracula:      ['vesper',0,'summon'],
  faust:        ['snare',0,'trap'],
  nostradamus:  ['vault',0,'trap'],
  darthvader:   ['talon',0,'channel'],
  frankenstein: ['vault',1,'summon'],
  wednesday:    ['talon',1,'trap'],
  gumiho:       ['vesper',1,'avatar'],
  medusa:       ['quarry',0,'flight'],
  jekyll:       ['mantle',0,'buff'],
  phantom:      ['snare',1,'field'],
  muyeong:      ['talon',2,'strike'],
  narutto:      ['oracle',0,'channel'],
  tanosu:       ['stillness',0,'field'],
  beida:        ['venom',0,'strike'],
  doom:         ['vault',2,'field'],
  mystique:     ['molt',0,'rush'],
  ghost:        ['molt',1,'rush'],
  light:        ['oracle',1,'channel'],
  dio:          ['stillness',1,'strike'],
  madara:       ['quarry',1,'field'],
  makima:       ['venom',1,'strike'],
  mahito:       ['molt',2,'rush'],
  hisoka:       ['snare',2,'trap'],
  sooyoung:     ['molt',3,'rush'],
  frank:        ['quarry',2,'strike','#9533f1','#ffd6ff'],
  agwi:         ['talon',3,'trap'],
  joker:        ['venom',2,'rush'],
  snape:        ['venom',3,'strike'],
  sauron:       ['oracle',2,'field'],
  orochimaru:   ['molt',4,'summon'],
  doflamingo:   ['snare',3,'trap'],
  chrollo:      ['oracle',3,'rush'],
  douma:        ['vesper',2,'field'],
  palpatine:    ['venom',4,'channel'],
  bellatrix:    ['venom',5,'trap'],
  raven:        ['mantle',1,'buff'],
  aura:         ['vault',3,'summon'],
  hela:         ['quarry',3,'flight'],
  ryuk:         ['oracle',4,'trap']
},function(g,p,D){
  var H=p.hue,L=p.light,K='#180f29',W='#fffbe4',R='#ff3852',G='#ffcf64';
  var v=p.v,m=p.aw,t=p.t,u=p.h,q=p.tail,k=p.pulse,sat=D.sat,pi=Math.PI,T=2*pi,S=Math.sin,C=Math.cos;
  var X=p.x,Y=p.y,U=p.tx,V=p.ty,l=p.len,hit=p.beat,fall=1-q,open=sat(u*3),snap=sat(4*u-3);
  var i,j,n,x,y,r,h,w,a,b,s,f,d,z,c,o,point;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function paint(fill,edge){
    if(fill){g.fillStyle=fill;g.fill();}
    if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke();}
  }
  function tile(fill,edge){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2)g.lineTo(arguments[j],arguments[j+1]);
    g.closePath();paint(fill,edge);
  }
  function disk(x,y,r,fill,edge){g.beginPath();g.arc(x,y,r,0,T);paint(fill,edge);}
  function curl(x,y,a,b,c,d,w,h,fill,edge){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,c,d);g.quadraticCurveTo(a+w,b+h,x,y);paint(fill,edge);
  }
  function wing(x,y,a,w,h){
    at(x,y,a);g.scale(w,h);
    tile(K,H,0,0,4,-7,11,-9,18,-8,14,-4,13,2,10,0,9,5,6,3,5,8);
    tile(L,null,0,0,4,-7,16,-8,6,-5);g.restore();
  }
  function palm(x,y,a,s,c){
    at(x,y,a);g.scale(s,s);
    tile(K,H,-6,12,-8,3,-13,-3,-11,-6,-6,-3,5,-6,7,3,4,12,0,9);
    for(var j=0;j<4;j++){
      var d=j*3.6-5,b=-11-(j===1?4:j===3?0:2)+c*5;
      tile(K,L,d-2,-2,d-2,b+2,d-3+c*3,b,d-1+c*5,b-1,d+1,b+3,d+1,-3);
    }
    tile(H,null,-5,2,-1,-2,4,0,0,5);g.restore();
  }
  function eye(x,y,r,w){
    at(x,y,0);g.scale(r,r);
    curl(-12,0,0,-13*w,12,0,0,26*w,K,L);
    disk(0,0,5*w,H);tile(W,null,0,-5*w,1.5,0,0,5*w,-1.5,0);g.restore();
  }
  g.save();g.lineJoin='round';
  switch(p.mode){
  case 'vesper':
    // 날갯짓은 맞는 순간 접힌다. 구슬은 마지막 박까지 커졌다가 안쪽으로 깨진다.
    at(X,Y,0);
    if(!v){
      n=m?5:3;
      for(i=0;i<n;i++){
        point=p.targets[i%Math.max(1,p.targets.length)];a=T*i/n;
        h=.5+.2*(i%3);b=sat(t/h)*sat(1-(t-h)*3);r=(m?22:13)*S(pi*b);if(m)a+=3.7*t;
        x=(point?point.x-X:25*C(a))*b+r*C(a);y=(point?point.y-Y:20*S(a))*b+r*S(a)-4;
        d=.68*S(29*t+i)+.43;wing(x,y,.32*S(a),.46,d*.6);wing(x,y,.32*S(a),-.46,d*.6);
        disk(x,y,1.6,R,L);
      }
    }else{
      n=v===1?(m?9:5):7;
      for(i=0;i<n;i++){
        j=i-(n-1)*.5;a=j*(v===1?.52:.36)*(m?sat(4*u-.17*Math.abs(j)):open)+(v===1?.09*S(i+9*t):.82-1.65*u);
        at(0,5,a);r=(v===1?32+3*S(i+7*t)-7*k:30)*fall;
        if(v===1){
          curl(0,0,-12,-r*.34,3,-r,19,0,K,H);
          tile(L,null,3,-r,4,-r*.6,0,-r*.7,-2,-r*.56);
        }else{
          tile(i%2?H:K,G,0,0,-5,-r,1,-r-3,6,-r,2,-8);
          tile(L,null,0,-5,-2,-r+2,2,-r+2);
        }
        g.restore();
      }
      if(v===1){
        y=-11-8*open+19*q;r=(4+4*u+2*k)*fall;
        if(m)for(i=0;i<4;i++){a=i*pi/2+t*3;d=5+17*q;disk(d*C(a),y+d*S(a),2,L,H);}
        D.glow(g,0,y,2*r+2,H,.6);disk(0,y,r,K,L);disk(-1,y-1,r*.69,H);disk(-2,y-3,r*.28,W);
      }else if(m){at(19*open,-19*open+15*q,0);tile(H,L,-8,12,-4,-4,0,-7,5,-4,8,12,0,8);disk(0,-9,5,K,L);g.restore();}
    }
    g.restore();break;
  case 'mantle':
    // 공격을 올릴 땐 먼저 위로. 두 번째 박에 양옆으로 날을 펼친다.
    at(X,Y,0);r=12+15*open+8*q;
    for(i=0;i<2;i++){
      s=i?1:-1;at(s*(7+9*q),0,s*(snap+q)*.65);g.scale(s,1);
      if(v)wing(0,-4,.8-1.5*u,open*(m?1.45:1),1);
      else tile(K,H,0,4,1,-15,8,-r,7,-11,15,-17,9,1,5,-6);
      if(m&&v){eye(5,-18,.48,open);eye(11,-11,.39,open);}
      for(j=0;j<(m?3:1);j++)curl(-4,4,21,-3-j*4,6+18*(snap+q),-16+27*snap+j*5,4,9,K,j?H:L);
      g.restore();
    }
    for(i=0;i<2;i++){h=-6-14*open-8*i-11*q;tile(H,L,-7,h+4,0,h-2,7,h+4,0,h+2);}
    g.restore();break;
  case 'snare':
    // 휜 실이 팽팽해진 뒤 끊어진 양 끝이 튕겨 나간다.
    n=v===3?5:v===2?6:4;
    for(i=0;i<n;i++){
      a=T*i/n+.42;s=i%2?1:-1;j=i-(n-1)/2;
      point=p.targets[i];z=v===2?sat(3*u-2):snap;
      x=point?point.x:U+28*C(a);y=point?point.y:V+17*S(a);
      d=v===3?U+j*7:v===1?U+10*j:X;h=v===3||v===1?V-36+26*z:Y;
      f=(v===2?20*S(T*u):s*(m?28:14))*(1-z)+s*16*q;
      b=(x+d)/2+f;r=(y+h)/2-13*(1-z);
      c=m&&v===3?silk[i]:H;
      if(!v||v===2){w=open*(1-(v?.58:m?.22:0)*z);x=d+(x-d)*w;y=h+(y-h)*w;}
      curl(d,h,b,r,x,y,s*(v===1?12:5),4,K,c);
      if(!v){
        for(j=1;j<5;j++){w=j*.2;o=1-w;D.ring(g,d*o*o+2*b*o*w+x*w*w,h*o*o+2*r*o*w+y*w*w,2.1,1.3,L,fall);}
      }else if(v===1)tile(K,L,d-5,h-9,d+5,h-12,d+4,h,d,h+5,d-5,h);
      else if(v===2)disk(x,y,m?5:3,c,L);
      else tile(c,L,d-2,h-7,d+2,h-7,x,y+4);
    }
    if(!v)eye(X,Y-14,m?1:.67,fall);
    if(m&&v===1)tile(K,H,U-24,h-10,U,h-18,U+24,h-10,U,h);
    if(m&&v===2)tile(H,L,X-13,z*17+Y-19,X+11,Y-17,X+16,Y-6,X-7,Y-8+z*17);
    break;
  case 'talon':
    // 다섯 손가락이 닫히는 때를 각각의 마지막 박에 맞춘다.
    if(v===1){
      n=Math.min(p.targets.length,m?4:3);if(!n)palm(X,Y-12,pi,.66,open);
      for(i=0;i<n;i++){
        point=p.targets[i];f=sat(4*u-i*.73);x=X+(point.x-X)*f;y=Y+(point.y-Y)*f-12*S(pi*f);
        at(x,y,0);if(m)curl(-9,7,-4,-18,9,5,8,7,K,H);
        palm(1,-6+3*S(33*t),pi,.52,f);
        disk(5,-3-11*q,1+3*snap,L,H);g.restore();
      }
    }else{
      f=v===3?sat(u*1.7):sat(t*5);x=X+(U-X)*f;y=Y+(V-Y)*f;
      if(v===2&&m)disk(U,V-16*open,11*open,'#ffaf34',L);
      if(v===3){
        for(i=-1;i<=1;i++){
          at(x+8*i*(1-snap),y+4-6*S(i+u*pi),i*(.8-.6*u));
          tile(K,L,-5,-8,5,-8,5,8,-5,8);tile(H,null,-3,1,0,-5,3,1,0,5);g.restore();
        }
      }else if(v===2){
        for(i=0;i<4;i++){
          z=sat((t-(i===3?1.2:.42+.18*i)-(m?i===3?.3:.18:0))/.16+1);
          at(U+(i===3?0:9*i-9),V+5-28*(1-z),(i-1)*.28);
          if(m)curl(-8,-15,9,0,-3,8,7,1,K,L);
          else tile(K,L,-1,-14,i===3?5:2,-19,0,4,-2,-16);
          g.restore();
        }
      }else{
        curl(X,Y,(X+x)*.5,(Y+y)*.5-17,x,y,0,m?10:4,K,H);
        if(m)palm(x+10,y-4+4*k,1.4,.86,k);
      }
      if(!v||m)palm(x-(v?0:8),y-(v?22-20*snap:10*open)-8*q,v?pi:-1.42,v?1.26:1,k+snap*.35);
    }
    break;
  case 'vault':
    // 저울추가 뒤집히면 발밑의 그림자가 솟는다. 관은 양쪽 문을 안으로 닫는다.
    x=X+(U-X)*open;y=Y+(V-Y)*open;h=y-12-11*open;
    if(v===3){
      a=.61*C(pi*(u+q));D.line(g,x-17,h-17*a,x+17,h+17*a,2,G,1);
      for(i=-1;i<=1;i+=2){
        b=x+17*i;r=h+17*a*i;tile(null,L,b,r,b-6,r+10,b+6,r+10);
        curl(b-7,r+10,b,r+19,b+7,r+10,0,-9,K,G);
      }
    }
    if(v===1||v===3){
      at(x,y+8-17*(v===1?1-u:q)-14*q,(v===1?T*u:0));
      if(v===1)for(i=0;i<(m?5:3);i++){
        at(0,0,T*i/(m?5:3));curl(0,0,29,-17,10,13,-15,5,K,H);g.restore();
      }
      if(m){wing(2,-4,-q,.88,1);wing(-2,-4,q,-.88,1);}
      tile(K,L,-8,-6,0,-11,8,-6,5,4,2,2,0,10,-5,3);eye(0,-4,.48,.91);g.restore();
    }else{
      at(x,y,0);d=1-u*u;
      for(i=-1;i<=1;i+=2){
        at(i*(17*d+11*q),-6*q,i*(m?.56*d:0));g.scale(i,1);
        if(!v)tile(K,H,0,-22,7,-21,13,-13,9,10,0,12);
        else tile(K,L,4,10,4,-21+24*d,10,-29+24*d,13,-8,20,-16,18,8);
        tile(H,L,2,-17*open,5,-8*open,2,7);if(m)tile(K,L,9,-6,18,-19,14,0);g.restore();
      }
      eye(0,-6,.66,u*fall);g.restore();
    }
    break;
  case 'oracle':
    // 펼친 책의 장이 날아간다. 시선은 깜빡인 뒤 땅을 훑는다.
    h=Y-13-7*open;r=sat(1.45*u-.45);
    if(v===1||v>=3){
      for(i=-1;i<=1;i+=2){
        at(X,h,i*(1-open));g.scale(i,1);
        tile(K,H,0,0,6,-4,14,-4,14,7,0,10);tile(L,null,1,1,7,-3,12,-3,11,5,1,8);g.restore();
      }
      for(i=0;i<(m?4:2);i++){
        z=sat(r*(1.5-i*.16));a=(i%2?1:-1)*S(pi*z);x=X+(U-X)*z+12*a;y=h+(V-h)*z-18*S(pi*z);
        at(x,y,T*z+i);tile(i%2?K:H,L,-3,-7,4,-5,4,6,-4,5);g.restore();
      }
      if(v===4){for(i=-1;i<=1;i+=2)wing(U,V-5,.85*i*(1-2*r),i*1.35,r+.2);if(m)disk(U+9*q,V-8-14*S(pi*q),5,R,L);}
      else if(m){if(v===3)for(i=-1;i<=1;i+=2)curl(U,V,U+21*i,V-19,U+14*i,V+8,-5*i,3,K,H);eye(U,V-11,r,fall);}
    }else{
      x=v===2?U:X;y=v===2?V-24:h;
      if(v)tile(K,H,x-10,V+6,x-6,y-5,x,y+7,x+7,y-5,x+9,V+6,x,V);
      tile(H,null,x-3,y,U+13*(1-r),V+4,U-7,V+5,x+3,y);
      eye(x,y,v?1.28:1,.16+.84*open*fall);
      for(i=-1;i<=1;i+=2){
        if(m)wing(x+i*8,y,i*.4,i*r,.64);
        curl(U,V+6,U+16*i,V-11,U+6*i,V-21*sat(u+q),-14*i,4,K,H);
      }
    }
    break;
  case 'molt':
    // 탈피할 때 얇은 껍질은 그 자리에 두고 새 그림자만 전진한다.
    at(X,Y,p.a);
    n=v===4?(m?8:3):v===2?(m?3:2):m?4:v===3?2:3;
    for(i=0;i<n;i++){
      j=i-(n-1)*.5;s=i%2?1:-1;d=sat(1.6*u-i*.085);x=l*d;
      y=v===4?j*3.8*open:v===1?5*S(8*d+i):j*12*S(pi*d);if(m)y+=s*7*S(T*d+i*.5)*fall;
      curl(Math.max(0,x-27),0,x-15,y+14*s,x,y,s*6,8,K,i%2?H:L);
      if(v===4){
        at(x,y,.4*C(11*u+i));tile(K,H,-8,1,-4,-4,5,-2,8,0,1,3);disk(2,-1,1,L);g.restore();
      }else if(v===2)palm(x,y,pi/2,.65,k);
      else{
        at(x,y,-p.a+s*(.4-1.1*d)+q*i);
        if(v===3)wing(1,1,q,s*.83,.87);
        if(v===1)curl(-10,11,-4,-27,6,1,15,7,H,L);
        else tile(i%2?H:K,L,-7,-7,0,-4,7,-7,5,3,0,9,-5,3);
        if(v!==1)tile(L,null,-5,-2,0,1,5,-2,2,2,-2,2);
        if(m)tile(H,L,0,-3,3,3,0,10+10*q,-2,4);g.restore();
      }
    }
    g.restore();break;
  case 'venom':
    // 세 번의 낙뢰 사이엔 전류를 가늘게 유지한다. 끝이 여러 갈래일 때는 실제 걸린 곳만 잇는다.
    if(v===2)for(i=0;i<6;i++){at(X,Y,T*i/6+u);curl(0,0,10,-9,0,-15,-18,0,H,L);g.restore();}
    n=v===5?Math.min(p.targets.length,m?4:3):v===4?m?3:2:1;
    if(!n)eye(X,Y-11,.8,open);
    for(i=0;i<n;i++){
      point=v===5?p.targets[i]:null;x=point?point.x:U;y=point?point.y:V;
      z=v===4||v===5?sat(7*t):v===3?sat(t/(m?.55:.32)):u*u;
      d=X+(x-X)*z;b=Y+(y-Y)*z;s=i%2?-1:1;
      if(v>=4){
        g.beginPath();g.moveTo(X,Y);
        for(j=1;j<8;j++){
          r=j/8;a=27*t+i*7+j*4;h=(4+7*k)*fall;
          g.lineTo(X+(d-X)*r+h*C(a),Y+(b-Y)*r+h*S(a*1.37));
        }
        g.lineTo(d,b);g.strokeStyle=H;g.lineWidth=3+3*k;g.stroke();g.strokeStyle=L;g.lineWidth=1+k;g.stroke();
        if(m)eye(x,y-10,.64,z*fall);
      }else{
        at(X,Y,p.a);h=v===3?18*S(16*t):v===2?12:0;
        curl(0,0,l*z*.5,h,l*z,0,0,7+5*k,K,H);
        D.line(g,3,0,l*z,0,v===1?2.6:1,L,fall);
        if(v===1)for(j=-1;j<=1;j+=2)tile(K,L,l*z-8,-j*8,l*z+8,0,l*z-3,j*-2);
        if(v===2)for(j=0;j<(m?6:3);j++)disk(l*z-7*S(j+u*4),9*C(j*2+u*4),4+5*q,j%2?H:L,K);
        if(v===3)for(j=0;j<=hit&&j<3;j++)curl(l-12,12,l,j*7-5,l+10,-14+8*j,6,8,K,L);
        if(m&&v!==2)for(j=0;j<(v?3:7);j++){
          r=9+14*q;a=j*2.69+u*4;at(l*z+C(a)*r,S(a)*r,a);
          tile(H,L,4,0,-2,2,-6,0,-2,-2);g.restore();
        }
        g.restore();
      }
    }
    break;
  case 'quarry':
    // 하늘에서 내려오는 질량과 일렬로 땅에 박히는 날은 다른 속도로 그린다.
    n=v===1?(m?2:1):v===2?(m?3:1):m?7:5;
    for(i=0;i<n;i++){
      j=i-(n-1)/2;s=i%2?1:-1;a=sat(u*(1+.15*(n-i-1)));d=a*a;
      if(v===1||v===2){if(m&&v===1)d=sat((u-.32*i)*1.47);x=U+(v===1?s*21*(1-d):j*10);y=V-37*(1-d*d);}
      else{x=X+(U-X)*d*(i+1)/n;y=Y+(V-Y)*d*(i+1)/n-(v?18:4)*S(pi*d);}
      at(x,y,v===1?u*3+i:v===2?.46*j:v===3?-.35:p.a-pi/2);
      if(v===1){
        tile(K,H,-11,-4,-5,-12,5,-10,12,-4,9,7,-1,12,-10,7);
        tile(H,L,-10,-4,-5,-11,4,-10,-3,-3,0,4,-6,1,-9,7);
        tile(L,null,7,-7,10,-2,5,6,6,1,2,-1);
      }else if(!v)tile(H,L,0,6,-7,-1,-6,-5,-3,-6,0,-3,4,-6,7,-5,7,-1);
      else{r=v===2?21:9;tile(K,H,-1,-r,4,-6,0,8,-4,-6);tile(L,null,-1,-r,0,6,-3,-5);}
      if(m)tile(L,H,0,5,-3,-3,7*s*(1-d),-16-8*q,3,-3);g.restore();
    }
    break;
  case 'stillness':
    // 멈춘 칼은 한 박에 하나씩 놓아 준다. 두 번째 튕김에는 보석의 앞뒷면이 바뀐다.
    at(X,Y,0);n=v?(m?5:4):6;
    for(i=0;i<n;i++){
      a=T*i/n+(v?.8*open:hit===0&&m?-2*u:2*u);
      d=v?sat((t-(m?.6+i*.1:.55+i*.12))/.12+1):k;
      r=v?14+17*d:22-13*d+9*q;
      at(r*C(a),r*S(a)*.8,a);
      if(v){tile(K,L,-6,-1,-2,-2,-2,-4,9,0,-2,3,-2,1);tile(H,null,-1,-2,8,0,-2,0);}
      else tile(m&&hit===0?L:H,K,6,0,0,5,-5,0,0,-5);
      g.restore();
    }
    if(!v)palm(0,-14+8*k,.25,.96,k);
    else if(m){y=-34+30*snap;tile(H,K,-16,y-6,12,y-6,12,y+6,-16,y+6);disk(12,y,7,K,L);disk(12,y,3,H);}
    else D.line(g,0,0,20*C(T*u),20*S(T*u),2,L,fall);
    g.restore();break;
  }
  g.restore();
});
})(DS.direction);
