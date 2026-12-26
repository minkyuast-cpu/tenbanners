(function(A){
'use strict';
// 비병. 날개는 날아가는 쪽에 맞춰 접어도 낙하물과 상승 기류는 늘 지면을 기준으로 그린다.
A.register('fly',{
  davinci:       ['hangar',0,'summon'],
  icarus:        ['stoop',0,'flight'],
  honggildong:   ['grapnel',0,'rush'],
  daenerys:      ['strafe',0,'summon'],
  peterpan:      ['updraft',0,'buff'],
  thor:          ['thunder',0,'strike'],
  jeongpyeonggu: ['hangar',1,'flight'],
  seonnyeo:      ['updraft',1,'avatar'],
  aladdin:       ['hangar',2,'flight'],
  earhart:       ['strafe',1,'flight'],
  narae:         ['flock',0,'flight'],
  ribawi:        ['grapnel',1,'rush'],
  toni:          ['lens',0,'channel'],
  sera:          ['flock',1,'avatar'],
  sam:           ['stoop',1,'flight'],
  joaquin:       ['flock',2,'summon'],
  johnny:        ['flare',0,'avatar'],
  vegeta:        ['lens',1,'channel'],
  frieza:        ['lens',2,'channel'],
  ochako:        ['crags',0,'field'],
  mikasa:        ['grapnel',2,'strike'],
  hitsugaya:     ['flock',3,'summon'],
  mustang:       ['flare',1,'field'],
  pororo:        ['stoop',2,'flight'],
  douner:        ['flock',4,'flight'],
  beru:          ['flock',5,'avatar'],
  superman:      ['lens',3,'channel'],
  buzz:          ['stoop',3,'flight'],
  tinker:        ['flock',6,'flight'],
  carol:         ['lens',4,'avatar'],
  storm:         ['thunder',1,'field'],
  kara:          ['stoop',4,'strike'],
  marco:         ['updraft',2,'avatar'],
  boba:          ['strafe',2,'rush'],
  tatsumaki:     ['crags',1,'channel'],
  hange:         ['grapnel',3,'trap'],
  kaitokid:      ['flock',7,'rush'],
  gohan:         ['lens',5,'channel'],
  ulquiorra:     ['stoop',5,'strike']
},function(g,p,D){
  var m=p.mode,v=p.v,aw=p.aw,H=p.hue,L=p.light,B='#17203e';
  var sat=D.sat,pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos;
  var t=p.t,h=p.h,z=p.tail,k=p.pulse,dx=p.tx-p.x,dy=p.ty-p.y,aim=p.a,far=p.len;
  var list=p.targets,n=list.length,i,j,a,b,s,x,y,r,u,q,l,w,e,d,f;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function end(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function cut(c,o){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    end(c,o);
  }
  function sweep(c,o,x,y,a,b,u,v,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);
    var k=w/(Math.sqrt((u-x)*(u-x)+(v-y)*(v-y))||1);
    g.quadraticCurveTo(a+(v-y)*k,b-(u-x)*k,x,y);end(c,o);
  }
  function wing(s,fold,span,type){
    at(0,0,s*fold);g.scale(span,s*span);
    if(type===1)cut(H,1,4,0,1,14,-5,21,-5,13,-10,15,-6,2);
    else if(type===2){
      g.beginPath();g.moveTo(4,0);g.lineTo(5,12);g.lineTo(-8,22);
      g.quadraticCurveTo(-4,14,-12,13);g.quadraticCurveTo(-5,9,-10,4);g.lineTo(4,0);end(H,.94);
    }else cut(H,1,5,0,4,10,0,17,-8,23,-4,15,-11,19,-6,11,-13,14,-7,4);
    cut(L,.94,4,0,3,11,type===1?-5:-7,21,0,10,0,4,-6,5);
    cut(B,.76,-1,6,-2,11,-8,14);g.restore();
  }
  function rock(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-5,-2,-1,-6,4,-5,6,1,2,5,-4,4);
    cut(H,1,-4,-2,0,-5,4,-4,1,1,-3,3);
    cut(L,.95,0,-5,4,-4,2,-2,-4,-2);g.restore();
  }
  at(p.x,p.y,0);
  if(m==='stoop'){
    // 먼저 부양한 뒤 접힌 날개가 창끝을 쫓아 떨어진다. 바닥에서 기류가 양쪽으로 갈린다.
    u=sat(h*1.42);b=S(pi*u);a=v===0?tau*2*u:v===2?tau*u:0;
    r=v===4?47:25+v*2;q=1-(1-u)*(1-u);
    x=dx*q+(v===2?12*S(tau*u):0);y=dy*q-r*b;
    e=sat((h-.704)*2.3+z);
    if(e<.8){
      at(x,y,a+Math.atan2(2*dy*(1-u)-r*pi*C(pi*u),2*dx*(1-u)));
      g.globalAlpha*=sat(1-e*1.3);
      for(s=-1;s<=1;s+=2){
        if(v===4||v===0)sweep(v===4?'#fa2548':H,1,5,0,-16,s*(8+6*S(25*t)),-31,s*(9+3*v),s*15);
        else wing(s,-.25+u*1.3-e,1+b*.12,v===5?2:v===1||v===3?1:0);
        if(aw)sweep(L,.9,-26,s*(10+6*C(t*23)),-9,-s*8,8,0,s*5);
      }
      cut(H,1,-21,-5,6,-4,aw&&v===5?23:11,0,6,4,-21,5,-12,0);
      cut(L,1,-10,-2,aw&&v===5?21:10,0,-12,2);g.restore();
    }
    for(s=-1;s<=1&&e>0;s+=2){
      q=s*(7+e*(aw?31:18));y=6-17*S(e*pi);
      sweep(H,1-e,dx,dy+5,dx+q,dy+12,dx+q,dy+y,s*14);
      sweep(L,1-e,dx,dy+6,dx+q,dy+9,dx+q,dy+y,s*5);
      if(aw)sweep(L,1-e,dx+q*.5,dy+3,dx+q*.64,dy-12,dx+q*1.2,dy-14+9*e,s*6);
    }
  }else if(m==='hangar'){
    // 투하 중에도 기체의 관성은 남긴다. 나무 비거는 직진하고 폭격기는 목표지 상공을 선회한다.
    u=v?h:sat(h*3);x=dx*u;y=dy*u-(v===2?8+6*S(t*16):22)*sat(t*5);
    if(v===2){
      at(x,y,aim);w=5*S(t*19);
      cut(H,1,-15,-7+w,0,-7,15,-7-w,15,7-w,0,7,-15,7+w);
      for(s=-1;s<=1;s+=2){
        sweep(L,1,-24,9*s+w,-13,4*s+w,15,s*6-w,4*s);
        if(aw||s===1)D.spark(g,-6-z*8,s*(3+z*12),5,L,1);
      }
      cut(L,1,-6,0,1,-4,8,0,1,4);g.restore();
    }else{
      for(i=0;i<(aw&&!v?3:1);i++){
        a=6*t+tau*i/3;at(x+(v?0:16*C(a)*u),y+(v?0:6*S(a)*u),v?aim:a+pi/2);
        r=i?.55:.86;g.scale(r,r);
        for(s=-1;s<=1;s+=2){
          wing(s,.28+.38*S(t*15+i),1,1);D.line(g,-10,0,0,12*s,1,B,1);
        }
        cut(B,1,-13,-3,5,-4,11,0,3,4,-13,3,-9,0);cut(L,1,-9,-1,9,0,-7,2);g.restore();
      }
      for(i=0;i<p.count;i++){
        a=i===p.count-1?(v?(aw?1.16:.78):(aw?1.34:1.16)):.42+i*(aw?.14:.16);
        u=1+(t-a)/.22;if(u<=0||u>1.24)continue;
        q=v?h:1;e=6*(a-.22)+(aw?i*tau/3:0);
        x=q*dx+(v?0:16*C(e));y=q*dy-22*(1-u*u)+(v?0:6*S(e)*(1-u));
        D.line(g,x,y,x,y-9*u,2,L,.94);rock(x,y,9*t,v&&aw&&i===4?1.6:.72);
      }
    }
  }else if(m==='strafe'){
    // 직선 거리 전체를 써야 마지막 칸까지 낮게 훑는 동작이 보인다.
    at(0,0,aim);q=v?h:0;x=q*far;y=v?5*S(h*tau)*(1-q):0;
    at(x,y,0);
    for(s=-1;s<=1;s+=2){
      if(v===2)cut(H,1,8,s*3,-11,s*7,-29-8*k,s*4,-8,0);
      else wing(s,.4+.5*S(t*17),1,v===0?2:0);
      sweep(L,.85,0,0,-14,s*(14+3*k),-32,s*(4+3*S(18*t)),s*3);
    }
    g.restore();
    for(i=0;i<(v?3:2);i++){
      a=v?.1+.25*i:.15+.35*i;u=1+(t-a)/(i?.19:.14);
      if(u<0||u>1.9)continue;
      r=sat(u);b=1-sat(u-1);e=v?sat(a/.6-.31)*far:0;
      q=e+(far-e)*r;
      for(s=-1;s<=1;s+=2){
        a=s*(v?6:aw?12:5);w=v?5:13;
        sweep(H,b,e,a*(1-r),q*.7+e*.3,a,q,0,s*w);
        sweep(L,b,e,0,q*.7+e*.3,a,q,0,s*3);
        if(aw&&v)cut(L,b,q+4,0,q-14,s*7,q-10,0);
        if(v===2&&aw&&i===2)cut(H,b,q+9,0,q-1,s*4,q-15,s*4,q-22,s*8,q-19,0);
      }
      if(aw&&!v)sweep(L,b,0,0,q*.5,-4*S(t*25),q,0,7);
    }
    g.restore();
  }else if(m==='updraft'){
    // 망토처럼 접힌 빛이 어깨에서 펼쳐진다. 가속은 위로 솟는 꺾쇠로 읽히게 한다.
    q=S(pi*h*.5);b=8*q+14*z;
    for(s=-1;s<=1;s+=2){
      at(0,-3,-pi/2);wing(s,.85-q*1.35+.25*S(t*12),.54+.56*q,0);g.restore();
      for(i=0;i<(aw?3:2);i++){
        u=(p.f+i*.31)%1;x=s*(8+u*18);y=9-(v===0?28:17)*u;
        if(v===1)x*=C(t*9+i);
        sweep(H,S(pi*u),s*4,6,s*(v===1?36:10),y+7,x,y,s*(v===2?16:8));
        sweep(L,S(pi*u),s*3,4,s*12,y+6,x,y,s*5);
        if(v===2)cut(L,S(pi*u),x-4,y,x,y-12,x+3,y-3,x,y+4);
      }
      if(aw&&v)cut(L,1-z,s*3,-6-b,s*25,-18-b,s*15,-5-b);
    }
    if(!v)for(i=aw?-1:0;i<=(aw?1:0);i++){
      y=-11-b+6*i;cut(L,1,-8,y+4,0,y-3,8,y+4,0,y+1);
    }
  }else if(m==='grapnel'){
    // 줄을 짧게 당길 때 칼끝이 표적에 닿고 다음 베기를 위해 반대쪽으로 넘어간다.
    for(i=0;i<n;i++){
      x=list[i].x-p.x;y=list[i].y-p.y;s=i%2?-1:1;
      a=v===2?pi/2:v===1?t*(aw?24:17)+i:aim+s*(p.beat%2?.84:-.84);
      u=sat(t/(v===0?.22:.28));r=15*(1-k)+z*17;
      q=x*u-r*C(a);b=y*u-r*S(a);
      if(v)D.line(g,q,b,v===3?x:s*9,v===3?y:-12,1,L,.68*(1-z));
      at(q,b,a);g.globalAlpha*=1-z;
      if(v===3){
        cut(B,1,-12,-3,8,-3,14,0,5,3,-12,3);
        if(h>.68)D.spark(g,8,0,4+9*k,L,1-z);
      }
      for(j=-1;j<=1;j+=2){
        if(j===1&&!aw&&v!==2&&v!==1)continue;
        d=j*(v===2?3:9);sweep(H,1,-17,d,-2,-d,16,0,j*9);
        cut(L,1,-9,d*.4,11,-j,17,0,2,2*j);
      }
      if(aw&&h>.73)cut(L,1,-4,-16,0,3,-1,14,4,-3);
      g.restore();
    }
  }else if(m==='lens'){
    // 두 광원을 모아 쏘되, 가는 연사는 맞는 박자에만 뻗고 끝에 붉은 별을 풀어 놓는다.
    u=v===5?sat(h/.3):v===2?sat(t/.32):sat(h*2.5);q=v===5||v===2?k:1-z;
    b=v===5?-12*(1-u):-12*u*(1-z);
    if(v===4){
      for(j=0;j<5;j++){
        at(0,b,t*6+tau*j/5);cut(H,.62,4,-4,15+8*S(t*11),0,5,3);g.restore();
      }
    }
    if(v===2&&aw&&h>.49){
      r=sat((h-.55)/.45);D.glow(g,dx,dy-30+30*r*r,17,H,1);
      D.spark(g,dx,dy-30+30*r*r,10+5*z,L,1);
    }
    for(i=0;i<(v===2?n:1);i++){
      x=v===2?list[i].x-p.x:dx;y=v===2?list[i].y-p.y:dy;
      at(0,b,Math.atan2(y-b,x));d=Math.sqrt(x*x+(y-b)*(y-b));
      w=v===3?2:v===2?1.3:v===1?9:6;
      for(s=-1;s<=1;s+=2){
        l=s*(v===3?2:v===2?0:4+(1-u)*9);e=aw?l*C(t*22):l*.7;
        if(s===1&&v===2)break;
        if(i===0){
          cut(H,1,-8,l,4,l-5,10,l,4,l+5);D.spark(g,4,l,w+3*q,L,1);
          if(v===4||v===0)cut(L,1,-10+s*4,l-6,-1,l,-8+s*4,l+7,-4,l);
        }
        r=d*u;f=q+(1-u)*.4;
        sweep(H,f,4,l,r*.6,e*(aw?2:1),r,v===3?l:0,s*w*(aw?3:1.8));
        D.line(g,4,l,r,v===3?l:0,w*.54,L,f);
        if(aw&&v!==2)cut(L,.83*f,r-21,e*2,r,0,r-18,e);
      }
      g.restore();
    }
  }else if(m==='flare'){
    // 공전하는 불길을 거두거나 불씨를 하나씩 튕겨 보낸 뒤 폭발시킨다.
    u=sat((h-.62)/.38);r=(8+20*sat(h*4))*(1-u*u)+36*S(z*pi*.5);
    for(i=0;i<(aw?4:3);i++){
      a=i*tau/(aw?4:3)+(v?.25:14*t);
      q=v?sat((t-.25-i*(aw?.14:.18))/.17):1;
      at(r*q*C(a),r*q*S(a)*.66,a+(v?0:pi/2-u*pi));
      w=11+k*7;cut(H,q,w,0,2,6,-12,3,-8,0,-24,-5,-6,-4,0,-7);
      sweep(L,q,-16,-5,0,4,w,0,9);g.restore();
    }
    if(aw&&u){D.glow(g,0,0,23*u,H,1-z);D.spark(g,0,0,(5+u*10)*(1-z),L,u);}
  }else if(m==='flock'){
    // 한 점에서 갈라져 각 표적 위로 활강한다. 마지막에는 각성한 깃만 다시 솟아오른다.
    if(v===1||(v===7&&aw)){
      y=-12-10*sat(t*3);r=9+3*k;
      g.beginPath();g.arc(0,y,r,0,tau);end(L,aw?.94:.8);
      if(!aw){g.beginPath();g.arc(4,y-3,r*.86,0,tau);end(B,.98);}
    }
    if(v===4)for(i=0;i<4;i++)D.line(g,-11,5-2*i,14,-3-2*i,1,L,.8);
    if(aw&&(v===6||v===3)){
      at(0,-5,-pi/2);for(s=-1;s<=1;s+=2)wing(s,-.5+.44*S(t*17),.88,0);g.restore();
    }
    for(i=0;i<n;i++){
      s=i%2?-1:1;x=list[i].x-p.x;y=list[i].y-p.y;
      u=sat(t/(v===7?.36:v===1?.32:v===3?.34:v===6?.35:aw?.29:.2));
      a=aim+i*2.4+t*(v===3?13:8);r=(1-k)*u*(h<1?10:10-8*sat(z*3));
      q=x*u+r*C(a);b=y*u-22*S(pi*u)+r*S(a)-(aw?26*z:-9*z);
      if(u<1||(v===3&&!z)||v===4)sweep(H,.86-z,0,0,q*.54+s*8,b*.5-21,q,b,s*(v===3?11:5));
      at(q,b,(v===7||v===1?16*t:Math.atan2(y,x)+s*1.3*z));
      if(v===0){
        cut(H,1,-14,4,-4,-4,9,0,-4,5,-1,2);cut(L,1,-10,3,9,0,-3,2);
      }else if(v===1){
        sweep(H,1,-9,-6,16,0,-9,6,10);sweep(L,1,-9,-6,18,0,-9,6,3);
      }else if(v===2){
        cut(B,1,10,0,-5,-9,-2,0,-5,9);cut(H,1,8,0,-4,-7,1,0,-4,7);
        D.spark(g,4,0,4,L,1);
      }else if(v===3){
        for(j=0;j<(aw&&h>.8?5:2);j++){
          g.rotate(tau/5);cut(L,1,-4,0,5,-3,10+3*k,0,4,2);
        }
      }else if(v===4||v===6){
        D.spark(g,0,0,8,L,1);
        for(j=0;j<3;j++)D.line(g,-9,j*3-3,-16-4*S(t*31+j),j*3-3,1,H,1);
      }else if(v===5){
        for(j=0;j<3;j++)sweep(j===1?L:H,1,j*5-9,-10,j*5+3,0,j*5-9,10,6);
      }else{
        cut(L,1,-7,-5,7,-5,7,5,-7,5);cut(H,1,-4,0,0,-3,4,0,0,3);
      }
      if(aw&&z){
        w=7+5*S(30*t+i);cut(L,1,-13,-w,0,0,-13,w,-6,0);
      }
      g.restore();
    }
  }else if(m==='thunder'){
    // 던진 쇳덩이는 시전자에게 돌아오고 하늘에서 치는 번개는 지면에 남는다.
    u=sat(h*1.55);q=v?1:u*(1-sat(z*1.55));x=dx*q;y=dy*q-(v?0:17*S(q*pi));
    if(!v){
      at(x,y,t*(aw?26:18));cut(L,1,-2,-5,2,-5,1,14,-2,14);
      cut(B,1,-10,-10,9,-10,10,0,-9,1);cut(H,1,-9,-9,8,-9,7,-2,-7,0);
      cut(L,1,-9,-10,-5,-10,-6,0,-9,0);g.restore();
    }
    for(i=0;i<(aw?3:1);i++){
      a=v?x+(i-1)*10+13*C(t*12+i):0;b=v?y-43:0;
      if(v)sweep(H,1-z,x-15,b+i*5,x-2,b-14,x+15,b+4,12);
      for(j=1;j<=5;j++){
        q=j/5;r=(v?x:x*q)+S(pi*q)*10*S(31*t+4*j+i*2);e=v?y-43+43*q:y*q;
        D.line(g,a,b,r,e,3,H,1-z);D.line(g,a,b,r,e,1,L,1-z);a=r;b=e;
      }
    }
  }else if(m==='crags'){
    // 떠오른 돌을 순서대로 놓거나 양쪽 절벽을 세워 맞부딪친다.
    q=v?sat((h-.69)/.31):sat((h-.34)/.66);
    for(i=0;i<(aw?6:5);i++){
      s=i%2?-1:1;a=t*9+tau*i/6;r=21*(1-q*q)+z*24;
      x=dx+(v?(aw?s*r:r*C(a)):7*(i-(aw?2.5:2)));
      u=v||aw?q:sat(q*1.6-i*.15);y=dy-((v&&aw?10:26)+8*S(a))*sat(t*12)*(1-u*u);
      if(v&&aw)y=dy+7-(2-(i>>1))*10*sat(t*3);
      sweep(H,.8-z,x,y,x-s*7,y-11,x,y-21,s*7);
      rock(x,y,v&&aw?s*.36:a,(v&&aw?1.56:1.05)*(1-z*.5));
    }
  }
  g.restore();
});
})(DS.direction);
