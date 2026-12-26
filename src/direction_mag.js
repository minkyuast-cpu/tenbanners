(function (A) {
'use strict';
A.register('mag', {
  zhugeliang:['conduit',0,'channel'], endeavor:['conduit',1,'rush'],
  frieren:['conduit',2,'channel'], harry:['conduit',3,'channel'],
  merlin:['fusion',0,'flight'], sentry:['fusion',1,'strike'],
  jongin:['fusion',2,'flight'], denken:['fusion',3,'strike'],
  jeongyakyong:['suspension',0,'trap'], newton:['suspension',1,'field'],
  byeol:['suspension',2,'flight'], jogo:['suspension',3,'field'], hermione:['suspension',4,'trap'],
  sejong:['brocade',0,'buff'], jeonwoochi:['brocade',1,'flight'],
  reed:['brocade',2,'trap'], gangrim:['brocade',3,'trap','#e92c52','#ffce8c'],
  zatanna:['brocade',4,'trap'], saruman:['brocade',5,'channel'],
  yoda:['bastion',0,'counter'], gandalf:['bastion',1,'buff'], mcgonagall:['bastion',2,'summon'],
  toru:['orrery',0,'field'], law:['orrery',1,'field'], curie:['orrery',2,'field'],
  magneto:['flux',0,'channel'], wanda:['flux',1,'channel'],
  rai:['flux',2,'field'], yamamoto:['flux',3,'strike'],
  elssa:['facets',0,'field'], shoto:['facets',1,'strike'],
  rukia:['facets',2,'field'], mera:['facets',3,'strike'],
  youngu:['breach',0,'summon'], euljimundeok:['breach',1,'trap'], jiraiya:['breach',2,'summon'],
  dumbledore:['pinion',0,'summon'], jeangrey:['pinion',1,'strike'], megumi:['pinion',2,'summon']
}, function (g,p,D) {
  var v=p.v,m=p.mode,aw=p.aw,H=p.hue,L=p.light,K='#201535',W='#fffdf4',S=D.sat;
  var pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos,abs=Math.abs;
  var h=p.h,t=p.t,u=p.tail,o=u*(2-u),lift=sin(pi*u),hit=p.pulse,d=p.len;
  var i,n,s,a,b,k,r,w,z,x,y,X,Y,q,c;
  function at(x,y,a) { g.save(); g.translate(x,y); if(a) g.rotate(a); }
  function poly(c,f) {
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.beginPath(); g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2) g.lineTo(arguments[j],arguments[j+1]);
    g.closePath(); g.fillStyle=c; g.fill(); g.globalAlpha=old;
  }
  function line(x,y,X,Y,w,c,f) { D.line(g,x,y,X,Y,w,c,f); }
  function bend(x,y,k,l,X,Y,w,c,f) {
    if(w<=0||f<=0) return;
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.strokeStyle=c; g.lineWidth=w;
    g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(k,l,X,Y); g.stroke(); g.globalAlpha=old;
  }
  function bead(x,y,r,c,f) {
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.fillStyle=c;
    g.beginPath(); g.arc(x,y,r,0,tau); g.fill(); g.globalAlpha=old;
  }
  function shield(c,l) {
    poly(K,.86,-7,-6,0,-9,7,-6,6,3,0,10,-6,3);
    poly(c,.94,-6,-5,0,-8,6,-5,5,2,0,8,-5,2);
    poly(l,.97,-5,-4,0,-7,5,-4,0,-2,0,6,-3,1);
    line(1,4,4,0,1,l,.94);
  }
  // 빛살은 시전자의 손에서 붙들고, 적이 밀릴 때는 끝만 따라간다.
  if(m==='conduit') {
    at(p.x,p.y,p.a);
    var first=v===0?(aw?.45:.4):v===1?(aw?.6:.4):v===2?(aw?.5:.38):(aw?.62:.3);
    var charge=S(t/first),fire=S((t-first+.15)/.15),last=S(6*h-5)*(1-o);
    if(v===3&&!aw) { H='#ec2445'; L='#ffcf90'; }
    x=Math.min(d*.48,11)-2*hit; X=x+(d-x)*fire;
    if(!v) {
      for(i=-3;i<=3;i++) {
        at(5,0,i*(.04+.26*charge)*(1-.66*o)+.24*sin(12*t));
        poly(i%2?L:H,.88,0,0,12,-2.6,16,0,12,2.6); line(0,0,13,0,.8,K,.8); g.restore();
      }
    } else if(v===1) {
      for(s=-1;s<=1;s+=2) poly(H,.92,8,0,-8,s*9,-5,s*5,-12-15*charge,s*(5+3*sin(29*t)),-5,0);
    } else if(v===3) {
      line(-3,6,x,0,3,K,1); line(-3,5,x,-1,1.3,L,1);
    }
    D.glow(g,x,0,6+9*charge,H,.66); D.spark(g,x,0,3+6*hit,L,.93);
    n=v===2?(aw?6:4):v===3?2:3;
    for(i=0;i<n;i++) {
      k=i-(n-1)/2; y=k*(v===2?6:10)*charge*(1-last); b=x-abs(y)*.35;
      q=v===2?S(1-abs(t-first-i*(aw?.08:.10))/.14):.62+.36*cos(t*18+i*2);
      if(v===2) {
        at(b,y,.24*sin(i+7*t)); poly(H,1,-3,0,0,-4,4,0,0,4); poly(L,1,-2,0,0,-3,1,0,0,2); g.restore();
      }
      Y=v<2?sin(20*t+i)*5:0;
      w=v===2?y*.52:y*(1.5+.5*cos(t*18))+Y;
      bend(b,y,(b+X)/2,w,X,Y,2+2*q,H,q*fire*(1-o));
      bend(b,y,(b+X)/2,w,X,Y,.65+q,L,q*fire*(1-o));
    }
    w=(1-o)*(v===2?.8:1.8+2*hit)+(aw?10:6)*last;
    line(x,0,X,0,w*1.8,H,.55*fire); line(x,0,X,0,w*.72,W,.98*fire);
    if(aw&&v===2) { line(d,0,d-56*sin(p.a),-56*cos(p.a),14*last,H,.65); line(d,0,d-56*sin(p.a),-56*cos(p.a),5*last,W,.96); }
    if(aw&&v===3) {
      for(s=-1;s<=1;s+=2) {
        b=X-10*charge; line(X,0,b,13*s,2,L,.96); line(b,13*s,b-9,s*15,1.6,L,.9);
        line(b,13*s,b+4,s*20,1.5,W,.9); line(b+4,7*s,b-7,9*s,1.2,W,.94);
      }
    }
    if(v<2) {
      for(i=0;i<3;i++) {
        q=(t*3+i/3)%1; at(x+(X-x)*q,aw&&!v?6*sin(q*tau):0);
        if(aw&&!v) { g.rotate(tau*q); poly(H,fire*(1-o),-8,-10,6,-1,9,8,0,4,-6,7); }
        if(aw&&v) g.scale(1.8,.5+1.4*(1-q));
        poly(L,(1-o)*fire,-8,-6,3,0,-8,6,-3,0); g.restore();
      }
    }
    D.spark(g,X,0,4+9*hit+6*last,L,fire); g.restore(); return;
  }
  // 당긴 힘을 한 점에 모은 뒤, 가속하다가 끝에서 모양이 풀린다.
  if(m==='fusion') {
    at(p.x,p.y,p.a);
    q=S(h*(v===1&&aw?2:1)); k=S((q-.25)/.75); b=v===1&&aw?S(2*h-1):o;
    x=d*k*k-6*sin(pi*q)+7*o; n=v===0?2:v===1?5:3;
    for(i=0;i<n;i++) {
      a=tau*i/n+5*q; r=(1-k)*13+(aw?15:6)*sin(pi*b);
      X=x+r*cos(a); Y=r*sin(a); c=v===0?(i?'#ee304b':'#2f99ff'):H;
      bend(0,0,x*.7-r*sin(a),2*Y,X,Y,3,c,.78*(1-o));
      bead(X,Y,3+sin(pi*b),c,.96); bead(X-1,Y-1,1.5,L,1);
    }
    at(x,0); w=1+.4*hit+.45*sin(pi*b); g.scale(w,w);
    if(v===2) {
      poly(H,.98,-32,-4,-14,-2,-20,-8,-4,-4,6,0,-7,5,-24,6,-13,2);
      poly(L,1,-19,0,-6,-2,-12,-5,5,0,-12,5,-6,2);
      if(aw) for(s=-1;s<=1;s+=2) bend(-22,10*s,-5,11*s,5,0,2,W,.88);
    } else if(v===1||v===3&&aw&&h>.68) {
      poly(H,.95,-14,-5,-6,-6,-4,-9,4,-8,7,-3,6,6,1,8,-8,5,-14,5);
      for(i=-2;i<=1;i++) line(0,i*3+1,5-abs(i),i*3+1,2,L,.96);
      poly(L,1,-4,2,0,0,5,4,0,6,-6,5); line(-9,-4,-9,4,2,L,.9);
    } else if(v===3) {
      g.rotate(-p.a);
      for(i=0;i<5;i++) { y=6-5*i; r=5+2*i+3*o; bend(-r,y-3,4*cos(i+32*t),y+6,r,y-6,2+i*.4,i%2?H:L,.88); }
    } else {
      bead(0,0,2+6*k,H,k); D.spark(g,0,0,3+6*k,L,k);
      if(aw) for(s=-1;s<=1;s+=2) poly(W,b,0,0,4,3*s,10,(9+13*b)*s,1,4*s);
    }
    g.restore(); g.restore(); return;
  }
  at(p.tx,p.ty); var cx=p.x-p.tx,cy=p.y-p.ty;
  if(m==='suspension') {
    // 도르래가 풀리면 밧줄부터 튀고 돌은 바닥에 남는다.
    q=S((h-.34)/.66); y=-35+37*q*q; r=8+3*aw;
    if(!v) {
      bend(cx,cy,cx*.48,-38,0,-38-12*lift,1.5,L,1);
      for(s=-1;s<=1;s+=2) {
        x=s*(aw?10:7); line(x,-36,x,y-6-18*o,1.3,L,1-o);
        at(x,-36-9*o,s*h*8); bead(0,0,4,K,.92); D.ring(g,0,0,3,1.2,L,.95); line(-3,0,3,0,1,L,1); g.restore();
      }
      at(0,y); poly(K,.98,-r,-5,-r+4,-9,r-2,-9,r,-4,r,6,-r,6);
      poly(H,1,1-r,-5,r-2,-5,r-1,4,1-r,4); poly(L,.9,1-r,-5,4-r,-8,r-3,-8,r-1,-5);
      if(aw) for(i=-1;i<=1;i++) poly(H,1,i*7-2,-7,i*7-2,-13,i*7+2,-13,i*7+2,-7);
      g.restore();
    } else if(v===1) {
      for(i=0;i<5;i++) {
        a=i*tau/5+(aw?7:2)*h; r=26-22*h+24*o; x=cos(a)*r; Y=sin(a)*r*.6;
        bend(x*1.4,Y*1.4,x-Y,Y+x,0,0,1,L,.78); poly(K,.82,x-3,Y,x,Y-3,x+4,Y+1,x,Y+3);
      }
      if(aw) { at(0,y,-1+h*2); g.scale(1,.42); D.ring(g,0,0,15,1.5,L,.91); g.restore(); }
      at(0,y-8*lift,.32*sin(h*8)); bead(-3,0,6,H,1); bead(3,0,6,H,1);
      line(0,-3,2,-9,2,K,1); poly('#97ef63',1,1,-7,4,-11,10,-10,6,-7); bead(-4,-3,1.8,L,1); g.restore();
    } else {
      n=v===2?2:v===3?4:5;
      if(v===2) {
        bend(cx,cy,-7,-22,8,-21,1.5,H,1-o);
        for(i=-1;i<=1;i++) { x=i*14; y=-20+6*sin(t*5+i); D.spark(g,x,y,aw?5:3,L,1-o); if(aw) line(x,y,8,-21,1,L,1-o); }
      } else if(v===3) {
        for(i=-1;i<=1;i++) { x=i*15; poly(H,.87,x-6,7,x,3-5*hit,x+9,5,x+1,6,x-3,11); }
      }
      for(i=0;i<n;i++) {
        x=v===2?(i?7:-7):v===3?(i===3?0:(i-1)*16):(i-2)*8;
        b=v===2?(i?.7:.1):v===3?(i===3?(aw?1.6:1.1):(aw?.75+i*.13:.42+i*.16)):0;
        q=S(1+(t-b)/.34); k=S((t-b)/.23);
        if(v!==4&&(!q||k>=1&&i<n-1)) continue;
        Y=v===4?5-(19+i%2*9)*sin(pi*h):v===3&&!aw?6-(17+8*k)*q:4-44*(1-q*q)-11*k;
        X=x+(v===2?(i?1:-1)*19*(1-q):0); r=v===4?4:i===n-1?10:5;
        line(X,Y,X+(v===2?X*.25:0),Y+(v===3&&!aw?17:-18),r*.6,H,.75);
        if(v===2) { poly(H,.97,X-r,Y,X,Y-r,X+r,Y,X,Y+r); D.spark(g,X,Y,r+4,L,.98); }
        else { poly(H,1,X-r,Y,X-2,Y-r,X+r,Y-3,X+r*.8,Y+r,X-r*.7,Y+r); line(X-r,Y,X-2,Y-r,2,L,1); }
        if(aw&&v!==3) line(X,Y,0,v===4?-11:5,1,L,.9);
      }
    }
  } else if(m==='brocade') {
    // 종이가 펴지는 순서와 밧줄을 감는 순서를 반대로 한다.
    if(v<2) {
      at(cx,cy-9,-.3*sin(t*10)); w=3+8*sin(pi*p.f);
      poly(L,.94,-w,-5,w,-5,w,5,-w,5); line(0,-5,0,5,1,H,.8);
      for(s=-1;s<=1;s+=2) line(s*w,-7,s*w,7,3,H,1);
      if(!v&&aw) poly('#ffd94e',1,-5,-8,0,-15,5,-8,1,-10,1,-3,-1,-3,-1,-10);
      g.restore();
      for(i=-2;i<=2;i++) {
        k=S(h*1.6-.12*abs(i)); x=i*(9+6*o); y=4-(1-k*k)*33-abs(i)*3;
        if(v) { x+=sin(i+8*k)*5; y-=24*o; }
        at(x,y,.3*sin(i+7*t)+i*(aw?o:0)); g.scale(1,1-.8*o);
        poly(L,.98,-3,-8,3,-8,3,5,0,3,-3,5); poly(H,.94,-2,-4,0,-7,2,-4,0,0);
        line(-2,1,2,1,1,H,1); g.restore();
        if(aw&&v) D.spark(g,x,y,8*lift,L,.88);
      }
    } else {
      for(s=-1;s<=1;s+=2) {
        r=8+16*sin(h*pi*.8)-(aw?11:5)*o; y=s*(v===5?7:12)*(1-.75*o);
        x=s*r; X=v===4?x:cx; Y=v===4?9:cy+s*4;
        bend(X,Y,X*.45+s*29,-26*s,x,y,v===2?5:3,H,.95);
        bend(X,Y,X*.45+s*29,-26*s,x,y,1,L,.93);
        if(v===5&&!aw) bend(x,y,x+14*s,0,x,-y,2,L,h);
        else if(v===5&&aw) poly(H,.96,x,6,x-7,-24*lift,x+2,-14*lift,x+6,-32*lift,x+5,5);
        else bend(x,y,-s*12,y+19*s,-x,-y,v===2?4:2,H,.94);
        if(v===4&&aw) { at(cx+s*12*h,cy-27*h-12*o); poly(W,1,-8,-5*cos(25*t),0,0,9,-7*cos(25*t),0,5); g.restore(); }
      }
      if(aw) { at(0,-6,-.76+o); poly(L,h,-5,-5,5,-5,5,5,-5,5); poly(H,h,-3,-3,3,-3,3,3,-3,3); g.restore(); }
    }
  } else if(m==='bastion') {
    // 맞은편으로 튕기는 거울, 지팡이에서 솟는 방패, 발을 맞춰 나가는 방패.
    if(v===1) {
      at(8,9-18*(1-h),.8*(1-h)); line(0,0,0,-29,3,H,1);
      poly(W,1,0,-19,-5,-29,0,-26,5,-29); D.spark(g,0,-29,6,L,1); g.restore();
    }
    n=aw?5:3;
    for(i=0;i<n;i++) {
      k=i-(n-1)/2; a=k*tau/n+(v===0?3*h+1.4*o:0)+(aw?sin(pi*h):0); r=8+12*h+4*lift;
      if(v===2) {
        x=cx*(1-h)+k*10*sin(p.a)+8*o*cos(p.a); y=cy*(1-h)-k*10*cos(p.a)+7*o*sin(p.a);
        y-=4*abs(sin(h*10+(aw?0:i))); line(x-4,y+2,x-4,y+10,4,K,1); line(x+4,y+3,x+4,y+9,4,H,1);
      } else { x=r*sin(a); y=r*.65*cos(a)-8*lift; }
      at(x,y,v===0?.35*sin(a):0); g.scale(.7+.24*h,.55+.42*h);
      if(v===0) {
        q=2*p.f-1; line(0,0,27*abs(q)*sin(a),17*abs(q)*cos(a),aw?2:1,L,.87);
        poly(L,.95,-6,0,0,-11,6,0,0,11); poly(H,.98,-4,0,0,-7,2,1,0,8);
      } else shield(H,L);
      g.restore();
    }
  } else if(m==='orrery') {
    r=4+15*sin(pi*.64*h)-13*o; b=aw?1.4*sin(pi*p.f):.4;
    bend(cx,cy,cx*.52,-19,0,-r,1.3,L,1-o);
    if(!v) {
      // 여덟 개의 조리개 날이 어긋나며 열렸다가 한 번에 잠긴다.
      for(i=0;i<8;i++) {
        at(0,0,tau*i/8+6*p.f); at(r,0,b-.9);
        poly(H,.9,-4,-7,4,-4,6,4,-5,11,0,0); line(-4,-7,4,-4,1.3,L,1);
        if(aw) line(-5,11,-13,9,1.2,W,1);
        g.restore(); g.restore();
      }
    } else if(v===1) {
      at(0,4); g.scale(1,.87); bead(0,0,r,H,.23);
      for(i=-1;i<=1;i++) bend(-r,0,0,i*r*1.9,r,0,1.3,L,.84);
      for(s=-1;s<=1;s+=2) {
        a=pi*h+b*o; x=s*r*.75*cos(a); y=s*r*.5*sin(a); at(x,y,s*a);
        poly(s<0?H:L,1,-5,-4,4,-4,4,4,-5,4); line(-5,4,4,-4,1,K,.8); g.restore();
        if(aw) line(x,y,-x,y,1,L,.85);
      }
      g.restore();
    } else {
      for(i=0;i<3;i++) {
        at(0,0,i*pi/3+b); g.scale(1,.32); D.ring(g,0,0,r,1.6,H,.95); g.restore();
        a=i*pi/3+b; k=t*13+i*2; x=r*cos(k); y=.32*r*sin(k);
        at(0,0,a); bead(x,y,3,L,1); g.restore();
        if(aw) poly(H,h,(i-1)*14-6,8,(i-1)*14,-21*lift,(i-1)*14+5,8);
      }
      D.glow(g,0,0,16,H,.8); poly(L,.92,-5,-5,2,-9,6,3,-2,8);
    }
  } else if(m==='flux') {
    // 마지막 칼은 불길을 빨아들여 가로로 남은 자국 한 줄에 모은다.
    q=v===3&&aw?1-h:h; n=v===1?4:6;
    for(i=0;i<n;i++) {
      a=tau*i/n+(v===2?.3:4*p.f); s=i%2?1:-1;
      r=9+q*14+hit*5+o*8; x=r*cos(a); y=r*.67*sin(a);
      if(!v) {
        bend(-9,0,2*x,2*y,9,0,1.1,i%2?H:L,.78);
        at(x,y,aw?a+6*t:s*.4); poly(K,.97,-7,-2,4,-2,8,0,4,2,-7,2); line(-6,-1,5,-1,1.6,L,.92); g.restore();
      } else if(v===1) {
        bend(s*7,0,-s*y*2,s*x*2,x,y,3+2*hit,H,.84); bend(s*7,0,-s*y*2,s*x*2,x,y,1,L,1);
        if(aw) { y-=22*h-22*u*u; poly(K,.94,x-4,y,x,y-5,x+4,y+1,x,y+3); }
      } else {
        at(x,y,a); k=v===2?7+10*h:4+17*q;
        poly(H,.9,-5,1,4,-6,k,-3,4,-2,6,3,-4,6); line(2,-3,k,-3,1.3,L,.92); g.restore();
      }
    }
    if(v===3&&aw) { at(0,0,-.28); line(-28,0,28,0,1+6*hit,W,h); g.restore(); }
    else if(v===3||v===2&&aw) poly(L,.95,-7,6,-4,-28*h,2,-20*h,6,-39*h,5,6);
  } else if(m==='facets') {
    // 얼음은 밑에서 자라고 물창은 위에서 내려와 넓게 접힌다.
    line(cx,cy,cx*(1-h),cy*(1-h)+5,1.6,L,1-o);
    if(v===2) { at(0,5); g.scale(1,.42); D.ring(g,0,0,22*h,2,L,1); g.restore(); }
    for(i=-2;i<=2;i++) {
      q=S(1.6*h-.25*abs(i)); r=(27-abs(i)*6)*q;
      k=v===1&&aw?S(2*o):0; x=i*(8+4*k); y=7-r-16*k;
      if(v===3) y=5-(1-q*q)*41;
      if(v===2) { y=3-29*q-9*o; if(aw) x+=13*lift*sin(i); }
      at(x,y,v===3?pi+i*.18*lift:v===1?i*.25:i*.07);
      z=(v===3?17:r)*(1-.78*o); w=(v===2?2:5)*(1-.64*o);
      poly(k>.2?'#fd4019':H,.94,0,0,w,z*.43,w*.74,z,-w,z,-w,z*.29);
      poly(k>.2?'#ffdc4c':L,.9,0,0,w,z*.43,1,z,-1,z*.51,-w,z*.29);
      if(!v&&aw) { line(-6,6,6,6,2,L,q); line(0,3,0,10,1.4,L,q); }
      if(v===2&&aw) D.spark(g,0,3,6*lift,W,1);
      g.restore();
    }
    if(v===3&&aw&&u>0) { at(0,-5); g.scale(1.7*lift,1.5*lift); shield(H,L); g.restore(); }
  } else if(m==='breach') {
    if(!v) {
      at(0,8-14*h-7*lift,.55*sin(5*p.f)); g.scale(1+.25*aw,.7+.35*h);
      poly(H,1,-5,11,-4,1,-14,-6,-17,-14,-5,-12,0,-7,7,-14,17,-14,12,-4,4,2,6,11);
      poly(L,.9,-12,-7,-4,-5,0,-2,10,-7,1,2,0,9,-2,0);
      if(aw) for(i=-1;i<=1;i++) bend(0,-10,5*i,-30,12*i,-21,1.8,L,.9);
      g.restore();
    } else if(v===2) {
      for(i=0;i<(aw?2:1);i++) {
        at(aw?(i?12:-12):0,1-30*(1-h*h)-8*lift); k=aw?.73:1; g.scale(k,k);
        poly(H,.96,-16,6,-9,-9,8,-9,16,6,10,5,0,9,-9,5);
        for(s=-1;s<=1;s+=2) { bead(s*7,-8,5,H,1); bead(s*7,-8,3,L,1); bead(s*7,-8,1.6,K,1); }
        bend(-8,0,0,6,8,0,1.7,L,1); g.restore();
      }
    }
    for(s=-1;s<=1;s+=2) {
      x=v===1?25-22*h+22*o:6+13*h+5*o; y=(v===1?9+8*h:6)+12*lift;
      at(s*x,7); g.scale(s,1);
      poly(H,.94,-14,0,-5,-6,0,-y,7,-y-1,12,-y+6,6,-y+5,12,0,4,4);
      poly(L,1,0,-y,7,-y-1,12,-y+6,6,-y+3,-5,-3);
      if(v===1&&aw) bend(5,0,23,-34,-6,-y+4,2,L,.9);
      g.restore();
    }
  } else if(m==='pinion') {
    // 그림자는 바닥을 헤집고, 불새는 두 날개를 접어 내리찍는다.
    q=S(h*1.4); y=v===2?6-9*h:-6-19*sin(q*pi)-10*lift;
    at(cx*(1-q),cy*(1-q)+y); c=v===2?K:H;
    for(s=-1;s<=1;s+=2) {
      at(0,0); g.scale(s,1);
      g.rotate(v===2?.48-.66*h:.31+.32*cos(9*p.f)-(aw?.25*sin(12*p.f):0));
      for(i=0;i<3;i++) {
        x=23-i*4+6*lift; Y=-14+i*7;
        if(v===1&&!aw) { x=8+i*3; Y=-18+2*i; }
        if(v===2) { x=24-5*i; Y=5-4*i-8*hit; }
        poly(c,.97,0,5,7,Y-3,x,Y-7,x-4,Y+1,9,Y+6);
        line(5,2,x-2,Y-4,1.25,v===2?H:L,.92);
      }
      if(aw) bend(2,4,21,16,27,-6-15*o,2,L,.85);
      g.restore();
    }
    poly(L,1,-4,-4,0,-9,4,-4,0,10); g.restore();
  }
  g.restore();
});
})(DS.direction);
