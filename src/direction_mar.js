(function(A){
'use strict';
// 해병. 포구는 쏜 방향을 따르고, 물마루와 돛은 돌아서도 땅을 향한다.
A.register('mar',{
  yisunsin:   ['battery',0,'channel'],
  nelson:     ['plummet',0,'field'],
  jangbogo:   ['convoy',0,'buff'],
  wanggeon:   ['convoy',1,'rush'],
  blackbeard: ['battery',1,'trap'],
  zhenghe:    ['downwind',0,'flight'],
  hook:       ['tackle',0,'counter'],
  sindbad:    ['plummet',1,'strike'],
  popeye:     ['piston',5,'rush'],
  anyongbok:  ['downwind',1,'channel'],
  haesol:     ['tide',0,'channel'],
  nupi:       ['piston',0,'strike'],
  hunk:       ['piston',1,'avatar'],
  ppopa:      ['upend',0,'rush'],
  namor:      ['tide',1,'field'],
  namora:     ['tide',2,'flight'],
  thing:      ['piston',2,'strike'],
  jinbe:      ['breach',2,'summon'],
  akainu:     ['plummet',3,'avatar'],
  koby:       ['tide',3,'channel'],
  alphonse:   ['piston',3,'summon'],
  todo:       ['reversal',0,'counter'],
  panda:      ['piston',7,'rush'],
  gildong:    ['upend',1,'strike'],
  crong:      ['reversal',3,'strike'],
  dooly:      ['plummet',2,'flight'],
  shrek:      ['reversal',2,'field'],
  incredible: ['piston',4,'strike'],
  chewie:     ['reversal',4,'rush'],
  kizaru:     ['plummet',4,'channel'],
  sengoku:    ['piston',6,'avatar'],
  kisame:     ['breach',0,'flight'],
  attuma:     ['breach',1,'summon'],
  blackmanta: ['tackle',1,'counter'],
  captainhook:['battery',2,'trap'],
  tsuyu:      ['tackle',2,'rush'],
  reiner:     ['reversal',1,'avatar'],
  colossus:   ['convoy',2,'flight'],
  hagrid:     ['downwind',2,'flight']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos,abs=Math.abs,sat=D.sat;
  var v=p.v,m=p.aw,H=p.hue,L=p.light,B='#16203a',W='#fffdf5',G='#ffd15c';
  var t=p.t,u=p.h,z=p.tail,k=p.pulse,d=p.len,dx=p.tx-p.x,dy=p.ty-p.y;
  var i,j,n,a,b,s,q,h,r,w,x,y,f,l,e,o;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function cut(c,o){
    var old=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fill();g.globalAlpha=old;
  }
  function curl(c,o,x,y,a,b,j,k,h,l){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,j,k);g.quadraticCurveTo(h,l,x,y);g.fill();g.globalAlpha=old;
  }
  function breaker(x,y,s,r,a){
    at(x,y,a);g.scale(s,r);
    g.beginPath();g.moveTo(-17,5);g.bezierCurveTo(-3,3,-8,-17,9,-9);
    g.quadraticCurveTo(15,-7,13,-1);g.bezierCurveTo(6,-9,1,1,12,5);g.fillStyle=H;g.fill();
    curl(L,1,-11,3,1,-20,13,-4,2,-14);
    cut(W,.95,2,-10,9,-10,14,-6,14,-1,10,-5,8,-2,8,-6,4,-5,6,-8);
    curl(L,.9,-15,5,-6,4,2,-5,-5,5);g.restore();
  }
  function ship(x,y,r,a){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-13,-3,6,-2,14,-6,8,4,-8,5);
    cut(H,1,-12,-2,8,-1,12,-4,7,2,-8,3);
    D.line(g,-2,-15,-2,-2,1.4,G,1);
    curl(L,1,-1,-15,15,-4,-1,-4,2,-9);
    cut(W,.93,-3,-13,-4,-5,-10,-6);
    cut(G,1,-2,-16,-9,-16,-5,-14,-2,-14);g.restore();
  }
  function ram(x,y,a,r,palm){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-14,-6,-4,-6,0,-9,8,-8,10,-4,10,6,5,9,-6,6,-14,6);
    cut(H,1,-13,-4,1,-7,8,-6,8,6,3,7,-13,4,-9,0);
    cut(L,.86,-11,-5,2,-7,-3,-2,-6,3,-6,-2);
    for(var i=0;i<4;i++){
      var j=-7+3.6*i,l=palm?14-abs(i-1)*2:8-abs(i-1)*.6;
      cut(L,1,2,j,l-1,j,l,j+1,l-1,j+2.8,3,j+2.8);
    }
    cut(W,.92,-4,4,0,-1,6,1,3,3,1,2,-1,5);g.restore();
  }
  at(p.x,p.y,0);
  if(p.mode==='battery'){
    // 두 날개가 열렸다 닫힌다. 두 번째 포격은 바깥 포구부터 안쪽으로.
    g.rotate(p.a);n=m?6:4;
    for(i=0;i<n;i++){
      s=i%2?1:-1;j=Math.floor(i/2);
      a=v?i*tau/n+(v===2?-.6:.23)+s*(1-u)*.54:0;
      y=v?0:s*(7+j*7)*(.36+.64*sat(t*6)-.35*z);
      x=v?10+4*sat(t*5):4+j*(m?5:3)*(1-2*sat((t-.22)*3));
      q=v?sat((t-.37-.018*j)/(.18-.018*j)):t<.16?sat((t-j*.02)/(.15-j*.02)):sat((t-.34+j*.025)/(.26+j*.025));
      at(0,0,a);g.translate(x-4*k,y);
      if(v&&t<.56)curl(v===2?L:B,.83,0,4,-7,-13,9,-12,-2,-7);
      cut(B,1,-5,-3,5,-2,6,-4,8,-4,8,4,6,4,5,2,-5,3,-7,0);
      cut(H,1,-5,-2,6,-1,6,2,-5,2);
      cut(L,1,-4,-2,8,-3,8,0,6,-1);
      if(q>0){
        b=8+q*q*(v?12:Math.max(0,d-x-8))+z*14;
        h=-y*q*q*.87+s*6*z;
        cut(H,.78,b-19,h+s*3,b+4,h,b-6,h-s*2);
        D.line(g,b-9,h,b+2,h,2,L,1);
        if(k&&j!==2)D.spark(g,9,0,7*k,W,1);
      }
      g.restore();
    }
  }else if(p.mode==='downwind'){
    // 역풍에도 선체는 뒤집히지 않는다. 바위 사이에 잡아둔 너울이 마지막에 배를 밀어낸다.
    s=C(p.a)<0?-1:1;n=v===1?(m?4:3):1;
    if(v===1&&m)for(j=-1;j<=1;j+=2){
      at(dx+j*12,dy+5,0);g.scale(j,.2+.8*sat(t*3));
      cut(B,1,-4,0,0,-13,4,-17,9,-6,12,0);cut(L,.8,-4,0,0,-13,4,-17,2,-9);g.restore();
    }
    for(i=0;i<n;i++){
      l=n===1?0:m?[.4,.56,.72,1.3][i]:[.36,.52,.8][i];
      q=l?sat(1+(t-l)/(i===n-1&&m?.5:.31)):u;
      f=i===n-1?z:sat((t-l)*6);if(!q||f===1)continue;
      r=q*q+.12*f;x=dx*r;y=dy*r-(m?13:5)*S(pi*q);
      at(x,y,s*(q-.65)*.5);g.scale(s,1-f*.7);
      breaker(0,6,1,i===n-1?1.2:.78,0);
      if(i===n-1){
        if(v!==2)ship(-4,-4,1,m?-.25*S(pi*q):.08);
        else{
          for(j=-1;j<=1;j+=2)D.ring(g,8*j,0,4.4,2.3,L,1);
          cut(H,1,-13,-5,-3,-4,5,-10,10,-4,8,0,0,-2,-6,0);
          if(m){D.line(g,1,-6,1,-16,1.5,L,1);curl(H,1,-12,-13,1,-30,14,-13,1,-19);}
        }
      }
      g.restore();
    }
    if(v!==1)for(i=1;i<=4;i++){
      q=sat(u*5-i+z*3);r=i/5;if(q)D.line(g,r*dx,r*dy-10*S(pi*q),r*dx,r*dy-10*S(pi*q)+5,3,G,1-q);
    }
  }else if(p.mode==='convoy'){
    // 출항할 땐 돛이 방패로 접힌다. 상륙할 땐 양옆에서 닻처럼 떨어진다.
    q=u*(2-u);n=v?2:3;
    for(i=0;i<n;i++){
      s=i?1:-1;r=v?s*(17-7*q+6*z):(i-1)*(6+13*q+6*z);
      x=dx*q+r;y=dy*q-4-(v===2?32:13)*S(pi*u)-z*8-(v?0:9*(1-abs(i-1)));
      curl(H,.75,0,3,x*.5,y-12,x,y,x*.5+6,y-4);
      h=sat((u-.48)*2.25);
      if(v!==2&&h<1){g.save();g.globalAlpha*=1-h;ship(x,y,.65,r*.02);g.restore();}
      at(x,y,0);g.scale(.3+.7*h,.58+.42*h);
      cut(L,1,-8,-7,0,-10,8,-7,7,2,0,10,-7,2);
      cut(H,1,-6,-6,0,-8,6,-6,5,1,0,7,-5,1);
      cut(W,.9,-4,0,0,-5,4,0,1,-1,1,4,-1,4,-1,-1);
      if(m)for(j=-1;j<=1;j+=2)cut(G,1,j*9,-4,j*(17-7*(1-h)),-10,j*13,-3,j*16,-4,j*10,2,j*8,1);
      g.restore();
    }
  }else if(p.mode==='breach'){
    // 등지느러미가 물 위를 가르다, 서로 다른 쪽에서 솟아오른다.
    n=v===2?(m?3:2):v===1?(m?3:1):m?4:2;
    for(i=0;i<n;i++){
      j=i%2;s=j?1:-1;
      q=v===2?sat((t-(m?.85:.54)-i*.04)/((m?.51:.56)-i*.04)):v?u:sat((t-(j?.22:0)-.03*(i>>1))/((j?.38:.15)-.03*(i>>1)));
      if(v===2&&!q){breaker(12*C(i*tau/n),3+12*S(i*tau/n),.75,.65+k,i*tau/n+t*5);continue;}
      if(!q||(!v&&!j&&t>.32))continue;
      f=!v&&!j?sat((t-.15)*6):z;
      a=v?tau*i/n-.9+q*.45:p.a;r=v?8+15*q+10*f:d*q+12*f;
      h=(v?1:0)+s*(i>1?12:5)*S(pi*q);
      x=r*C(a)-h*S(a);y=r*S(a)+h*C(a)-(v===1?19:9)*S(pi*q)+f*7;
      at(x,y,a-.7*C(pi*q));b=(v===1?1.26:i>1?.71:1)*(1-.55*f);
      g.scale(b,C(a)<0?-b:b);
      curl(L,.9,-23,2,-9,8,9,1,-10,12);
      cut(H,1,-12,-6,-6,-1,-3,-3,-5,-9,3,-4,10,-3,14,0,7,3,1,4,-7,1,-13,5,-10,0);
      curl(L,1,-6,0,3,3,13,0,3,7);
      cut(B,1,6,-2,10,-2,8,0);cut(L,1,-3,1,3,0,-4,7);
      if(m)cut(W,.94,7,1,12,0,11,2,10,1,9,3);g.restore();
    }
  }else if(p.mode==='tackle'){
    // 느슨한 줄이 팽팽해지면 작살이 걸린 곳을 따라 끝을 감는다.
    g.rotate(p.a);q=v===2?sat(u*1.4):sat(t/.15);x=d*q*(1-(v===2?.8:.22)*z);
    n=m?2:1;
    for(i=0;i<n;i++){
      s=i?1:-1;h=s*(v===2?19*S(t*15):v?5:13)*(1-u+.6*z);
      b=v===2?'#fd879e':H;
      curl(b,1,2,s*3,x*.37,h*2,x,0,x*.47,h*2-(v?5:9));
      curl(L,1,3,s*3,x*.35,h*2,x,0,x*.4,h*2-2);
      if(v===2){curl('#e4ffc1',1,x,0,x-4,-12*s,x-14,-6*s,x-8,1);continue;}
      at(x,0,s*sat((u-.26)*3)*1.5);
      cut(L,1,-10,-2,5,-2,6,5,2,9,-4,8,0,3,0,6,3,4,3,1,-10,1);g.restore();
    }
    q=sat((u-.68)*3.2);
    if(v===1&&q)for(s=-1;s<=1;s+=2){
      D.line(g,3,4*s,d*q,0,m?4:2,H,1-z);D.line(g,3,4*s,d*q,0,1,W,1-z);
    }
    if(!v){at(x,0,pi*(1+q));cut(B,1,-3,-23,3,-23,2,4,-2,4);cut(L,1,-2,-23,1,-23,-1,3);g.restore();}
  }else if(p.mode==='plummet'){
    // 0초에 맞는 운석과 빛은 첫 파편부터 그린다. 얼음은 떨어진 자리에서 쪼개진다.
    n=v===4?6:v===0?3:v===3?(m?3:2):m?3:1;
    if((m&&v===4)||v===0){
      at(7,-7,-1.25+u*.65+z*.6);
      cut(H,1,0,-3,20,-2,27,0,19,3,0,2);cut(L,1,-3,0,26,0,6,2,3,8,2,2);g.restore();
    }
    for(i=0;i<n;i++){
      j=v===4?i>>1:i;s=i%2?1:-1;
      l=v===4||!v?.25*j:v===3?(m?.42+j*.18:.42+j*.36):0;
      f=l||v===4||!v?sat((t-l)*3.7):z;if(f===1)continue;
      q=l||v===4||!v?sat(1+(t-l)/.26):u;if(!q)continue;
      r=v===4?.52:v===1?1.23:v===3?.93:1;
      x=dx+(i-(n-1)/2)*8+s*(v===2?18:9)*(1-q)+s*f*12;
      if(v===2)x-=dx*(1-q);
      if(!v&&m)x+=s*13*S(pi*q);
      y=dy+3-(1-q*q)*42-18*S(pi*f);
      at(x,y,pi*.5-s*.28+s*f*3);g.scale(r*(1-.64*f),r*(1-.64*f));
      cut(H,.72,-25,-3,-12,-2,-18,-7,3,-5,6,5,-17,4,-11,1);
      if(v===3)ram(0,0,0,.85,false);
      else{
        cut(v===0?B:H,1,-9,0,-4,-7,5,-6,10,0,4,7,-6,5);
        cut(L,1,-8,0,-3,-6,4,-5,9,0,0,-2,2,4,-3,1);
        if(m)cut(W,1,-3,-6,4,-5,9,0,3,-3);
      }
      g.restore();
      if(f&&v===4)D.spark(g,x,dy,9*f,L,1-f);
      else if(f&&v!==3)breaker(x,dy+4,s*.7,f*.9,0);
    }
    if(v===3&&m&&t>.82)for(i=-2;i<=2;i++){
      x=i*10*sat((t-.82)*3.5);h=(21-abs(i)*6)*sat((t-.82)*3.5)*(1-z);
      cut(H,.9,0,4,x-5,3,x,-h,x+3,1,x+7,6);cut(L,1,x-3,5,x,-h+4,x+2,5);
    }
  }else if(p.mode==='tide'){
    // 등대의 빛이 수면을 끌어오다 반대로 꺾인다. 물기둥은 양쪽에서 안으로 말린다.
    q=u*(2-u);x=dx*q;y=dy*q-18*S(pi*u);
    if(!v){
      at(0,-20,0);cut(B,1,-5,11,-3,-4,0,-8,4,-4,6,11);cut(L,1,-3,-3,3,-3,3,1,-3,1);
      g.rotate(m?t*6-14*Math.max(0,t-.84):u*pi);
      cut(G,.62,0,0,29,-7,36,6);if(m)cut(L,.65,0,0,-29,-7,-36,6);g.restore();
    }
    if(v===3){
      if(m){
        // 두 번째 주먹 뒤에 솟은 물마루가 마지막 박자에 앞으로 넘어온다.
        var crest=sat((u-.28)*2),fall=sat((u-.77)*4.4);
        if(crest)breaker(-17+31*fall,6-16*crest+14*fall,1.4*crest,1.9*crest*(1-.82*fall),-.48+fall);
      }
      ram(-8+23*k,0,0,.6+u*.5,false);
    }
    n=v===3?2:m?4:3;
    for(i=0;i<n;i++){
      s=i%2?1:-1;a=v===3?pi*(i-.5):tau*i/n+(v?u:3*q-(m?6:1)*sat((u-.59)*2.5));
      r=v?8+12*q+14*z:14+12*S(2*pi*u)+k*10+12*z;
      h=(v?18:8)*(S(pi*u)+k)*(1-z);
      b=x+r*C(a);l=y+.6*r*S(a)+4;
      curl(H,.89,x,y+6,b+9*s,l+3,b,l-h,b-7*s,l);
      breaker(b,l-h,s*.82,.76+k*.3,v?s*.25:a+pi*.5);
    }
  }else if(p.mode==='piston'){
    // 서로 다른 박자에 맞춰 들어 올리고, 번갈아 찍고, 마지막에 양손이 모인다.
    l=cadence[v][m?1:0];j=0;
    while(j<l.length-1&&t>l[j]+.04)j++;
    b=j?l[j-1]+.04:0;q=sat((t-b)/(l[j]-b));h=S(pi*q);e=j===l.length-1;
    n=(v===5||v===6||v===4||(!m&&!v)||(!e&&v===2))?1:2;
    if(v===3||v===7){
      at(0,5,v===3?.12*S(t*8):0);g.scale(1,.38+.2*k);
      for(i=0;i<2;i++){
        g.rotate((v===3?pi/3:0)+.2*u);
        if(v===3){D.line(g,-20,9,0,-18,2,H,1);D.line(g,0,-18,20,9,2,H,1);D.line(g,-20,9,20,9,1,L,1);}
        else D.ring(g,0,0,18+i*4,2,i?B:L,1);
      }
      g.restore();
    }
    for(i=0;i<n;i++){
      s=i?1:-1;f=(n===2&&!e&&j%2===i&&v!==3)?1-q:q;
      w=f*f*f; x=s*(13+6*h-5*w+8*z);y=-11-12*h+15*w-5*z;a=pi/2+s*.4*h;
      if((v===2&&!e)||v===3){y=10-23*w+9*z;a=-pi/2;x=v===2?(j?14:-14):s*(8+10*h);}
      if(v===4){x=18*w-10*h;y=2-h*14;a=-h+z;}
      if(!v){x*=m?1:.3;y-=9*(1-w);}
      if(v===5||v===6){
        w=sat((u-.36)*1.5625);w*=w;x=dx*w;y=dy*w-(v===6?18:7)*h;a=p.a;
        if(v===5)for(j=1;j<5;j++)D.line(g,x*(j-1)/4,y*(j-1)/4,x*j/4,y*j/4,10-j,j%2?B:L,1-z);
        else for(j=-2;j<=2;j++)curl(G,.84,0,0,x*.4-j*9,-21,x,y,x*.5-j*5,3);
      }
      if(m)curl(H,.72,x-14*C(a),y-14*S(a),x+12*s,y-9,x+7*C(a),y+7*S(a),x-5*s,y-6);
      ram(x,y,a,(v===7?.7:n===1?1.14:.89)*(.72+.28*f+.13*k),v===6);
      if(k&&v<5)cut(L,k,x,5,s*24,0,s*20,5,s*34,1,s*19,9);
    }
  }else if(p.mode==='reversal'){
    // 손뼉은 가운데서 교차한다. 갑옷은 되돌아오고, 늪의 껍질은 바깥으로 벗겨진다.
    n=v===3?1:v===2&&m?4:2;
    for(i=0;i<n;i++){
      s=i%2?1:-1;q=u+z*.2;
      a=v===1?s*(m?S(t*4):u)*pi:v===2?i*tau/n+t*5:s*(-2.4+4*q+(m?1.5:0)*q);
      r=v===0?18*(1-k):v===1?13+8*k:v===2?7+3*i+z*22:12+9*q;
      if(!v)a=pi*i+pi*(p.beat+1-k);
      if(v===1)a+=pi*i;
      at(r*C(a),.65*r*S(a),a);g.scale(1,s);
      curl(H,.89,6,4,4,-21,-20,-19,14,-16);
      curl(L,1,5,-4,-6,-21,-19,-19,-3,-23);
      if(!v){
        if(m&&p.beat>=p.count-2){
          var reach=16+8*k+3*S(t*24);
          curl('#100f22',1,-7,4,3,-19,reach,-16,10,9);
          curl('#f34f61',.93,-6,3,8,-12,reach,-16,3,2);
          curl('#160f24',1,0,1,8,-1,reach+6,-5,8,10);
        }
        ram(0,0,pi,.78,p.beat<p.count-2);
      }
      else if(v===1)cut(L,1,-5,-9,3,-10,9,-2,4,9,-3,10,0,0);
      else if(v===2)curl(L,.93,5,4,14,-2,1,-12,7,-4);
      else for(j=0;j<3;j++)cut(L,1,2,j*4-9,10+j*2,j*4-4,1,j*4-6);
      g.restore();
    }
  }else if(p.mode==='upend'){
    // 마지막 휘두르기에서 손잡이를 놓으면 밥상이 뒤집히거나 층층이 내려앉는다.
    b=v?(m?.82:.62):(m?.76:.66);f=sat((t-b)/(v?(m?.8:.58):(m?.66:.42)));
    if(f<.65){
      a=2.2*S((t-.34)*(v?14:m?22:19))+f*pi;
      at(0,0,a);curl(H,.8,4,0,24,-2,16,-24,35,-3);
      D.line(g,2,0,18,0,2,L,1);cut(v?G:H,1,13,-4,25,-8,25,8,13,4);
      for(i=-1;i<=1;i++)D.line(g,17,2*i,23,4*i,1.3,v?H:W,1);g.restore();
    }
    if(f){
      at(0,2-25*S(pi*f)-6*z,v?pi*f+.15*z:0);
      if(v){
        cut(B,1,-18,-3,18,-3,18,3,-18,3);cut(H,1,-17,-3,17,-3,17,0,-17,0);
        for(s=-1;s<=1;s+=2)D.line(g,13*s,3,14*s,12,3,G,1);
        if(m)for(i=-1;i<=1;i++)curl(W,1,10*i-5,-4,10*i,-4-21*f,10*i+5,-4,10*i,2);
      }else if(m){
        for(i=0;i<4;i++){
          y=4-i*(4+7*S(pi*f));cut(i===1?B:i===2?'#9adc45':G,1,-13,y,14,y,12,y-4,-11,y-4);
          if(i===3)curl(G,1,-11,y-4,0,y-17,12,y-4,0,y-3);
        }
      }else{g.rotate(pi*f);cut(H,1,-18,-4,14,-6,19,2,5,6,-12,5);cut(L,1,-18,-4,14,-6,19,2,-12,0);}
      g.restore();
    }
  }
  g.restore();
});
var cadence=[[[.4],[.36,.9]],[[.44,.82],[.42,.64,1.02]],[[.34,.7],[.32,.56,.96]],
  [[.4,.75],[.38,.62,1]],[[.32],[.42]],[[.1,.6],[.1,.6]],[[.1,.6],[.1,.6]],[[.42,.6,.78,1.16],[.42,.56,.7,.84,1.3]]];
})(DS.direction);
