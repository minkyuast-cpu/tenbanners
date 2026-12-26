(function(A){
'use strict';
// 승려의 손발 대신 힘의 자취를 그린다. 손이 들어갈 때와 거두는 때가 달라야 연타가 읽힌다.
var triple=[.15,.35,.6], cover=[.15,.35,.55], long=[.1,.25,.4,.55,.7], short=[.1,.22,.34,.5],
    palm=[.6,.75,.95], kicks=[.1,.2,.3,.4,.75], gong=[.42,.68,1.08], wake=[.42,.64,.86,1.5],
    whirl=[[.35,.6,.95],[.4,.8],[.55,.95],[.5,.64,.78,1.05],[.3,.44,.58,.85]],
    leap=[.14,.34], vault=[.14,.3,.52], pin=[.32,.5,.68,1.06], thorn=[.32,.47,.62,.77,1.28];
A.register('cle',{
  sunwukong:  ['divide',0,'summon'],
  seosan:     ['parry',2,'buff'],
  wusong:     ['relay',0,'rush'],
  samyeong:   ['parry',3,'counter'],
  luffy:      ['relay',1,'rush'],
  naruto:     ['divide',1,'summon'],
  brucelee:   ['heel',0,'counter'],
  choibaedal: ['pressure',4,'strike'],
  ali:        ['parry',0,'avatar'],
  kenshiro:   ['relay',3,'rush'],
  bitna:      ['peal',0,'channel'],
  sanji:      ['sweep',0,'rush'],
  pito:       ['snare',0,'trap'],
  saita:      ['pressure',0,'channel'],
  shangchi:   ['sweep',2,'flight'],
  beast:      ['vault',0,'rush'],
  kurt:       ['vault',1,'flight'],
  allmight:   ['pressure',1,'strike'],
  jotaro:     ['flurry',0,'avatar'],
  rocklee:    ['flurry',1,'rush'],
  akaza:      ['sweep',3,'field'],
  nezuko:     ['sweep',1,'strike'],
  yor:        ['vault',2,'rush'],
  mori:       ['pressure',2,'flight'],
  hyungseok:  ['flurry',2,'rush'],
  ttochi:     ['sweep',5,'strike'],
  po:         ['pressure',3,'channel'],
  tailung:    ['sweep',4,'rush'],
  elasti:     ['flurry',3,'rush'],
  sakura:     ['pressure',5,'strike'],
  neji:       ['parry',1,'counter'],
  tigress:    ['relay',2,'rush'],
  shifu:      ['heel',1,'counter'],
  tien:       ['divide',2,'summon'],
  widow:      ['snare',1,'trap'],
  ran:        ['parry',4,'counter'],
  garou:      ['relay',4,'rush'],
  daewi:      ['peal',1,'field'],
  gyomei:     ['relay',5,'rush']
},function(g,p,D){
  var v=p.v,aw=p.aw,H=p.hue,L=p.light,I='#20203b',P=Math.PI,C=Math.cos,S=Math.sin,sat=D.sat;
  var t=p.t,h=p.h,f=p.f,z=p.tail,out=z*(2-z),hit=p.pulse,R=p.len,A=p.a,pts=p.targets;
  var i,j,n,a,b,m,r,s,k,q,w,x,y,d,e,o,st,pt;
  function paint(fill,line,alpha,width){
    var old=g.globalAlpha; g.globalAlpha*=sat(alpha);
    if(fill){g.fillStyle=fill; g.fill();}
    if(line){g.strokeStyle=line;g.lineWidth=width||.85;g.stroke();}
    g.globalAlpha=old;
  }
  function poly(fill,edge,alpha,x0,y0){
    g.beginPath();g.moveTo(x0,y0);
    for(var l=5;l<arguments.length;l+=2)g.lineTo(arguments[l],arguments[l+1]);
    g.closePath();paint(fill,edge,alpha);
  }
  function place(X,Y,ang,sz){
    g.save();g.translate(X,Y);g.rotate(ang);g.scale(sz,sz);
  }
  function ribbon(x0,y0,mx,my,x1,y1,dx,dy,alpha){
    g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,x1,y1);
    g.quadraticCurveTo(mx+dx,my+dy,x0,y0);g.closePath();paint(H,L,alpha,.7);
  }
  // 마디가 접히는 권갑. 손바닥은 앞으로 열고 주먹은 엄지로 잠근다.
  function mitt(X,Y,ang,sz,open,alpha){
    place(X,Y,ang,sz);g.globalAlpha*=sat(alpha);
    poly(H,I,1,-9,-4,-4,-5,-2,-7,4,-7,7,-4,7,4,3,7,-3,6,-5,4,-9,4);
    poly(L,null,.96,-8,-3,-5,-4,-5,4,-8,3);
    if(open){
      g.beginPath();
      for(var l=0;l<4;l++){g.moveTo(3,3*l-5);g.lineTo(10+3*S(l+.1),3*l-6);}
      paint(null,L,1,2.25);
    }else poly(L,null,1,-3,-5,3,-6,6,-4,6,4,4,1,2,4,2,-2,-1,1,0,-4);
    poly(H,L,1,-4,2,0,-1,4,1,1,4,-2,5);
    g.restore();
  }
  function guard(X,Y,sz,turn){
    place(X,Y,turn,sz);
    poly(H,L,.95,-8,-6,0,-9,8,-6,7,3,0,10,-7,3);
    poly(I,null,.52,0,-7,6,-5,5,2,0,7);
    poly(L,null,1,-6,1,0,-5,6,1,2,0,0,5,-2,0);
    g.restore();
  }
  // 0.1초 간격이라도 바로 전 동작의 끝과 다음 동작의 준비만 겹쳐 보인다.
  function phase(times){
    var l=0;while(l<times.length-1 && t>times[l]+.025)l++;
    var start=l?times[l-1]+.025:0;
    return l+sat((t-start)/(times[l]-start))*.999;
  }
  g.save();g.translate(p.x,p.y);g.lineJoin='round';g.lineCap='round';
  switch(p.mode){
  case 'relay':
    st=v===1||v===5?long:v===3||v===4?short:triple;
    g.rotate(A);
    for(i=0;i<st.length;i++){
      d=t-st[i];e=i===st.length-1;
      if(d<-.16||(!e&&d>.13))continue;
      q=sat(1+d/(i===0?st[0]:.14));k=e?out:sat(d/.13);s=i%2?1:-1;
      x=(R-3)*q*q-5*(1-q)+(e?8:-14)*k;y=s*(v===2?22:11)*(1-q*q);
      b=(v===4?-1:1)*s*((aw?19:12)+4*S(q*P));o=(1-k)*(.38+.62*q);
      if(v===5){
        g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(x*.55,b,x,y);paint(null,I,o,3.2);
        g.beginPath();
        for(j=0;j<16;j++){
          r=j/16;if(j%2)g.lineTo(r*x,2*r*(1-r)*b+r*r*y);else g.moveTo(r*x,2*r*(1-r)*b+r*r*y);
        }
        paint(null,L,o,1.3);
        place(x,y,6*q+s*P,1+aw*.23);
        if(i%2)poly(H,L,o,-10,-1,1,-2,3,-8,11,-4,11,5,3,8,2,1,-10,1);
        else poly(H,L,o,-9,0,-5,-3,-5,-7,0,-5,4,-8,5,-3,9,0,5,3,5,7,0,5,-4,8,-5,3);
        if(aw)D.glow(g,0,0,12,'#ff6234',o*.8*q);g.restore();
      }else{
        ribbon(0,s*4,x*.46,b,x,y,2,-s*(v===1?14:8),o*.86);
        if(v===0&&!i){for(j=-1;j<=1;j+=2)poly(H,L,o,x-8,y,x+6,y+j*(11-8*q),x-4,y+j*4);}
        else mitt(x,y,-s*(1-q)*.75,(e?1.05:.72)*(aw?1.26:1),v===0&&i===1,o);
        if(v===2||aw&&v===1)for(j=-1;j<=1;j++)ribbon(x+6,y+j*3,x-3,y+j*6,x-13,y+s*8+j*7,0,s*4,o);
      }
      if(aw&&e)ribbon(x-22,0,x-8,-17*k,x+9,0,0,20*k,.9*(1-k));
    }
    if((v===3||v===4)&&z>0){
      place(R,0,(v===4?-1:1)*out*4,1);
      for(i=0;i<3;i++){g.rotate(P*2/3);ribbon(3,0,8,-9,14-8*out,2,5,5,.92);}
      D.glow(g,0,0,8,L,.5);g.restore();
    }
    break;
  case 'parry':
    if(v===2){
      for(i=-1;i<=1;i+=2){
        x=i*(9+(aw?24:18)*f);y=7-10*S(P*f);
        ribbon(0,7,x*.6,y-9,x,y,4*i,12,.85);
        if(aw)ribbon(x,y,x+i*7,y-13,x-i*4,y-18,6*i,8,.86);
      }
      for(i=0;i<pts.length;i++){
        pt=pts[i];q=sat((f-i*.035)*4);
        guard(pt.x-p.x,pt.y-p.y-13*q,.45+.35*q,S(q*P)*.55);
      }
      if(!pts.length)guard(0,-13,1+f*.3,0);
      break;
    }
    q=v<2?sat(t/.49):sat(t/.15);
    for(i=-1;i<=1;i+=2){
      a=v===1?12*t:0;r=9+S(q*P)*6;
      place(0,0,a,1);ribbon(0,-14,i*r*2,0,0,12,i*(aw?11:7),0,.87-.45*z);g.restore();
      if(v===0&&t<.53)mitt(i*(17-12*q),-12,-P/2,.78,true,.9);
    }
    guard(0,-12-4*q,aw?.89:.68,0);
    if(v<2&&t<.47)break;
    b=phase(v<2?palm:cover);i=Math.floor(b);q=b-i;s=i===1?1:-1;
    g.rotate(v<2?A:A+i*2.1);r=v<2?R:16;
    x=r*q*q;y=s*(1-q)*(v===4?17:10);
    ribbon(0,0,x/2,s*14,x,y,0,-s*11,.89);
    mitt(x,y,-s*(1-q),i===2?1.1:.73,v<2&&i<2,1-z);
    if(aw)for(j=-1;j<=1;j+=2)mitt(x*.76,y+j*(9-4*q),j*.32,.53,v<2,.6*(1-z));
    break;
  case 'heel':
    g.rotate(A);b=phase(kicks);i=Math.floor(b);q=b-i;s=i%2?1:-1;
    for(j=0;j<(aw?3:2);j++){
      a=j*2*P/(aw?3:2)+h*(v?4:-4);
      ribbon(0,0,-19*C(a),-17*S(a),-9*C(a+1),-9*S(a+1),5,-3,.75*(1-z));
    }
    if(i<4){
      for(j=0;j<(aw?2:1);j++){
        k=j?-s:s;x=R*q;y=k*18*(1-q*q);
        ribbon(0,0,x,k*24,x,y,8,-k*8,j?.6:1);
        poly(H,L,.9,x-6,y+k*5,x+1,y-5*k,x+7,y-4*k,x+2,y+2*k);
      }
    }else{
      x=R-10+q*q*q*10+out*6;
      if(v){D.line(g,x-28,0,x,0,3,H,1-z);D.line(g,x-27,-1,x,-1,1,L,1-z);D.spark(g,x,0,3+5*q,L,1-z);}
      else mitt(x,0,0,.82+.46*q,false,1-z);
      for(j=-1;j<=1;j+=2)ribbon(x,0,x+4,12*j*q,x-14,16*j*q,7,2*j,.82);
    }
    break;
  case 'pressure':
    // 한 점까지 눌렀다가 바람을 양쪽으로 찢는다. 내려찍기는 화면의 수직을 따른다.
    b=v===2?.42:.6;e=aw&&(v===1||v===2);q=v>=4?sat(.6+h*2):e?sat(t/b):h;
    k=e?sat((t-b)/(v===2?.53:.65)):0;w=q*q*q*q;
    if(k>0){g.translate(p.tx-p.x,p.ty-p.y);g.rotate(P/2);x=-38*S(P*k)+out*8;y=(v===2?13:-5)*S(P*k);}
    else{g.rotate(A);x=(R+12)*w-12+out*12;y=v===2?20*S(P*q):0;}
    for(i=-1;i<=1;i+=2){
      r=21-16*q+18*out;
      ribbon(x+18,r*i,x-15,i*r,x,y,-9,-i*7,.8);
      if(aw)ribbon(x-28,i*(r+5),x,i*r,x+15,i*r,-8,-i*10,.72);
      if(z>0&&v<4)ribbon(x-17,0,x+12,i*23*out,x+28,i*24*out,7,-i*12,.94);
    }
    if(v===2)ribbon(-10,0,x-20,y+31,x+6,y,18,0,1-z);
    else if(v===3){place(x,0,3*q+out*5,1);for(i=0;i<2;i++){g.rotate(P);ribbon(-3,0,0,-19+13*q,11,0,2,10,.91);}g.restore();}
    else mitt(x,y,0,.6+q*.84,false,1-z);
    if(v>=4)for(i=0;i<(aw?7:4);i++){
      a=A+i*2.4;d=6+19*f;
      place(R,0,a,1);poly(H,L,.88,0,0,d/2,1,d/3,-4,d,-5,d/2,-2,d*.66,3);
      if(v===5)ribbon(d,0,d+6,-4,d+7,-12,-8,3,.9);g.restore();
    }
    break;
  case 'sweep':
    b=v===5?h*.999:phase(whirl[v]);i=Math.floor(b);q=b-i;
    if(v===2){
      // 열 개를 풀었다가 한 번에 받는다. 각성하면 다섯 쌍이 반대 방향으로 교차한다.
      for(j=0;j<10;j++){
        s=aw&&j%2?-1:1;a=j*P/5+s*(b*3+out);r=9+22*(i?1-q:q);
        place(C(a)*r,S(a)*r*.84,a,1);g.scale(.61,1);
        D.ring(g,0,0,4,2.7,H,.95);D.ring(g,-1,0,4,1,L,1);g.restore();
      }
      break;
    }
    if(v===3)for(j=0;j<6;j++){
      place(0,5,P*j/3+h*(aw?-2:.26),sat(h*3)+.08);
      poly(H,L,.68,5,0,16,-1,14,-5,21,0,14,5,16,1);g.restore();
    }
    n=v===1?5:v===4?3:v===5?1:2;
    for(j=0;j<n;j++){
      a=A+(aw&&i%2?-1:1)*(b*3+out*2)+(v===4?j*.27:j*2*P/n);r=12+15*q+hit*3;
      place(0,0,a,1);ribbon(3,-6,r,-27,r,0,v===4?-5:-14,7,.88);
      if(v===1)ribbon(r,0,r+10,-9,r-8,-17,-16,0,.95);
      if(v===0||v===5)poly(H,L,.96,5,-6,r+1,-4,r+5,5,r-1,4,r-4,0);
      if(aw)ribbon(r-9,-15,r+13,-7,r+1,6,-9,2,.82);
      if(v===3)mitt(r,0,0,.65,false,.95);
      g.restore();
    }
    break;
  case 'divide':
    n=(v?4:2)+(aw?1:0);q=v?sat(t*10):h;k=v?sat((h-.63)/.37):0;
    for(i=0;i<n;i++){
      a=i*P*2/n+h*(v===1?6:v===2?.5:4)+out;r=5+18*q-16*k+12*out;
      place(0,0,a,1);ribbon(4,0,r*.77,aw?-19:-9,r,0,0,10,.86);
      if(!v){
        place(r,0,f*7,1);D.line(g,-12,0,12,0,3,H,.99);D.line(g,-12,-1,12,-1,1,L,1);
        D.line(g,8,0,13,0,3,L,1);g.restore();
      }else if(v===1)mitt(r,0,a*.3,.62,false,.9);
      else poly(H,L,.94,r-5,-7,r+5,0,r-5,7,r-1,0);
      g.restore();
    }
    if(v===2&&h>.2){
      w=sat((h-.2)*1.25);y=-33+33*w*w*w;
      poly(H,L,.84,-12,y-13,12,y-13,0,y+7);
      if(aw)poly(I,L,.88,-6,y-10,6,y-10,0,y);
    }
    break;
  case 'peal':
    if(!v){
      b=phase(aw?wake:gong);s=Math.floor(b)%2?-1:1;q=b-Math.floor(b);
      place(0,-30,s*hit*.38,(aw?1.17:.93)*(.6+.4*sat(h*4)));
      D.ring(g,0,0,3,2,L,1);D.line(g,0,8,0,20,3,I,1);D.spark(g,0,20,4,L,1);
      g.beginPath();g.moveTo(-11,17);g.bezierCurveTo(-5,11,-11,2,0,2);
      g.bezierCurveTo(11,2,5,11,11,17);g.closePath();paint(H,L,1);
      poly(L,null,.96,-9,15,-7,12,7,12,9,15);D.line(g,-4,6,-5,10,2,L,1);g.restore();
      mitt(s*(18-9*q),-4-14*q,-P/2,.61,false,1-z);
    }
    for(i=-1;i<=1;i+=2){
      q=v?f:1-hit;r=10+(v?33:24)*q;
      place(0,0,0,1);g.scale(i,1);
      if(!v){ribbon(9,-17,r,-11,r,7,9,-6,hit);if(aw)ribbon(8,-17,r+5,-16,r+9,6,5,3,hit);}
      else{
        y=6-(aw?33:22)*S(q*P);g.beginPath();g.moveTo(0,7);g.bezierCurveTo(r,11,r-8,y-10,r+8,y);
        g.quadraticCurveTo(r+16,y,r+9,y+9);g.bezierCurveTo(r+8,y-2,r,16,0,7);paint(H,L,.93);
        if(aw)ribbon(0,4,r*.5,y-23,r,y+7,-10,24,.82);
      }
      g.restore();
    }
    break;
  case 'snare':
    r=6+30*(v?sat(.3+h*1.7):h)+6*out;n=aw?8:6;
    for(i=0;i<n;i++){
      place(0,0,i*2*P/n+(v?.21*S(t*28+i):h*.67),1);
      if(!v)for(j=1;j<=(aw?2:1);j++){
        x=r/j;a=P*2/n;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x*.55,x*.21,x*C(a),x*S(a));paint(null,L,.93,1.15);
      }
      poly(H,L,.88,5,0,r*.5,2,r*.44,-3,r,0,r*.58,0,r*.65,4);
      if(v&&aw)poly(H,L,.9,r*.5,0,r*.95,-11,r*.75,-3);
      g.restore();
    }
    break;
  case 'vault':
  case 'flurry':
    // 순간이동이 끝나도 남아 있는 실제 피격 지점에만 흔적을 잇는다.
    e=p.mode==='vault';b=e?phase(v===2?(aw?thorn:pin):(aw?vault:leap)):h;
    n=pts.length||1;
    for(i=0;i<n;i++){
      pt=pts[i];x=(pt?pt.x:p.tx)-p.x;y=(pt?pt.y:p.ty)-p.y;
      q=e?b-Math.floor(b):sat((h*n-i+.7)/1.45);
      if(!q)continue;
      s=(i+Math.floor(b))%2?1:-1;k=S(P*q);r=aw?24:14;
      m=e?y*q-r*k:y*q+s*r*k;w=x*q+s*9*k;
      if(e&&v===1){
        ribbon(w,m,w+14*s,m-20,w-5*s,m-11,10*s,16,.8);
        D.glow(g,w,m,14,H,.82);if(aw)ribbon(w,m,w-14*s,m+16,w+2*s,m+7,-12*s,-10,.72);
      }else if(e){
        if(!i)ribbon(0,0,x*.45,y*.45-r,w,m,5,3,.71);
        place(w,m,s*(v===2?2*b:1.2),1);
        if(v===2&&aw&&b>=4){
          for(j=0;j<5;j++){g.rotate(P*.4);ribbon(0,0,13*q,-8,12*q,1,-6,17,.96);}
        }else for(j=-1;j<=1;j+=v===2?2:1)poly(H,L,.98,-16,j*4,4,j*2,-10,j*4+3);
        g.restore();
      }else{
        if(q<1||v===3)ribbon(0,0,x*.5,y*.5+s*r,w,m,0,v===3?10:5,.87-.6*z);
        place(w,m,A+s*(1-q),1);
        if(v===1){
          ribbon(-6,12,17,-1,-4,-16,10,-10,.89);
          if(aw)ribbon(6,12,-17,-1,4,-16,-10,-10,.8);
        }else{
          mitt(0,0,0,.74,false,.96-.64*z);
          if(aw||v===2)poly(H,L,.83,-12,-6,-5,0,-12,6,-10,0);
          if(v===2&&aw)ribbon(-17,-8,-6,11,8,8,0,-14,.9);
        }
        if(!v&&aw){D.line(g,0,0,1,-11,1,L,.94);D.line(g,0,0,-6,3,1,L,.94);}
        g.restore();
      }
    }
    break;
  }
  g.restore();
});
})(DS.direction);
