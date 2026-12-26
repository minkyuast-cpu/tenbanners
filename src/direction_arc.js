(function(A){
'use strict';
// 궁병. 활시위가 돌아오는 시간과 화살촉이 닿는 시간을 나눈다.
A.register('arc',{
  genghis:     ['flock',0,'flight'],
  robinhood:   ['recurve',0,'flight'],
  jangyeongsil:['salvo',0,'field'],
  jumong:      ['recurve',1,'channel'],
  williamtell: ['recurve',2,'flight'],
  choemuseon:  ['salvo',1,'field'],
  link:        ['recurve',3,'trap'],
  yangmanchun: ['recurve',4,'channel'],
  legolas:     ['flock',1,'flight'],
  odysseus:    ['salvo',2,'summon'],
  nol:         ['salvo',3,'field'],
  youngi:      ['chorus',0,'field'],
  klintu:      ['flock',2,'flight'],
  gonan:       ['toss',0,'strike'],
  kate:        ['flock',3,'flight'],
  cyclops:     ['cutter',0,'channel'],
  yelena:      ['breech',0,'strike'],
  usopp:       ['toss',1,'flight','#34983f','#effe86'],
  krillin:     ['cutter',1,'flight'],
  fern:        ['relay',0,'channel'],
  nobara:      ['bind',0,'trap'],
  aki:         ['bind',1,'avatar'],
  inumaki:     ['chorus',1,'channel'],
  khun:        ['relay',1,'field'],
  huidong:     ['toss',2,'flight'],
  goni:        ['cutter',2,'flight'],
  judy:        ['chorus',2,'strike'],
  catwoman:    ['relay',2,'strike'],
  nick:        ['toss',3,'flight'],
  riza:        ['breech',1,'strike'],
  hansolo:     ['breech',2,'strike'],
  sasha:       ['flock',4,'flight'],
  quill:       ['relay',3,'flight'],
  rocket:      ['salvo',4,'field'],
  greenarrow:  ['recurve',5,'flight'],
  akai:        ['breech',3,'channel'],
  kamo:        ['cutter',3,'channel'],
  haewonmaek:  ['bind',2,'trap'],
  tenten:      ['relay',4,'summon']
},function(g,p,D){
  var v=p.v,M=p.mode,A=p.aw,t=p.t,h=p.h,q=p.tail,Q=q*(2-q),f=1-q,F=p.pulse;
  var H=p.hue,L=p.light,B='#18152f',W='#fffdea',pi=Math.PI,S=Math.sin,C=Math.cos,sat=D.sat;
  var i,j,s,n,d,a,b,r,u,w,k,x,y,l=p.len,X=p.tx-p.x,Y=p.ty-p.y,T=p.targets,N=T.length;
  var line=D.line,flash=D.spark;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function plate(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2)g.lineTo(arguments[j],arguments[j+1]);
    g.closePath();g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function silk(x,y,u,v,b,d,w,c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(x,y);
    var a=Math.atan2(d-y,b-x),dx=w*S(a),dy=w*C(a);
    g.quadraticCurveTo(u-dx,v+dy,b,d);g.quadraticCurveTo(u+dx,v-dy,x,y);g.fill();g.globalAlpha=old;
  }
  function dart(x,y,a,r,c,o){
    at(x,y,a);g.scale(r,r);
    plate(c,o,-17,-3,-11,-1,-7,-1,-10,-4,1,0,-10,4,-7,1,-11,1,-17,3,-15,0);
    plate(L,o,-15,0,-6,-.9,-7,-2,1,0,-6,1);g.restore();
  }
  // 표적이 넓게 벌어진 경우에도 한 사람씩 다른 방향으로 시위를 놓는다.
  function toward(i){
    var dx=T[i].x-p.x,dy=T[i].y-p.y;
    at(0,0,Math.atan2(dy,dx));return Math.sqrt(dx*dx+dy*dy);
  }
  at(p.x,p.y,0);
  if(M==='recurve'||M==='flock'){
    var fan=M==='flock',again=fan?(v===1||v===4):A&&v===0,step=fan?.1:.52,second=again&&t>=step;
    k=again?(second?sat((t-step)/(fan?.3:.56)):sat(t/step)):h;
    d=fan?.31:v===4?.66:v===1?.35:.49;
    u=sat((k-d)/(1-d));b=sat(k/d);w=b*(1-sat(u*5))-.27*S(5*pi*u)*(1-u);
    r=(A?21:16)+(v===1?3:0)-3*w-8*Q;
    at(0,0,p.a+(fan?(v-2)*.14*(1-u):0));
    for(s=-1;s<=1;s+=2){
      at(8,0,0);g.scale(1,s);
      x=-2-9*w;
      plate(B,f,0,-2,6,4,1,r*.7,x+4,r-3,x,r,-1,6);
      plate(H,f,0,0,5,4,x+5,r-4,x,r,x-2,r-5,-1,7);
      silk(2,0,5,r*.4,x,r,2,L,f);
      line(g,x,r,-3-17*w,0,.95,L,f);
      if(A)plate(L,f,2,8,9,r*.9,4,r*.7,x+3,r+5,1,r*.57);
      g.restore();
    }
    if(!fan){
      x=(5-17*w)*(1-u)+l*u+Q*6;
      y=(v===4?-15:v===0?6:0)*S(pi*u);
      if(second)dart(l,0,0,1.18,H,f);
      if(v===5&&A)for(s=-1;s<=1;s+=2)dart(x-4,y+s*10*(1-u),-.2*s,.8,L,f);
      silk(x,y,x-l*u*.32,y*1.4,4+l*u*Q,0,v===1?7:3,H,.74*f);
      dart(x+8*(1-u),y,y?Math.atan2((v===4?-15:6)*pi*C(pi*u),l):0,v===1?1.75:1.14,H,f);
      if(v===3||v===2)for(i=0;i<(v===3?4:2);i++){
        at(l,0,i*pi/(v===3?2:1)+(v===3?pi*b*(A?2:1):.8*Q));
        r=10+14*(1-u);plate(H,f,r,-6,r+4,0,r,6,r+1,0);line(g,r+2,0,r-5,0,1.25,L,f);g.restore();
      }
      if(v===4&&A)for(i=-1;i<=1;i++){
        at(1-4*Math.abs(i),i*12,0);plate(H,f,0,-6,8,-5,11,0,8,5,0,6,3,0);line(g,7,-4,9,0,1.5,L,f);g.restore();
      }
      if((v===0||v===5)&&q>0)for(i=1;i<N;i++){
        x=T[i].x-p.tx;y=T[i].y-p.ty;a=Math.atan2(y,x)-p.a;d=Math.sqrt(x*x+y*y)*sat(2*Q);
        dart(l+C(a)*d,S(a)*d,a,.83,H,f);
      }
    }
    g.restore();
    if(fan)for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;j=i-(N-1)*.5;
      a=sat((k-.08-i*.052)/(.92-i*.052));x=7-8*w+(d-7)*a;
      b=v===1?(second?-1:1)*12:v===4?-5*Math.sign(T[i].x-p.x):v===2?0:s*(7+i);
      y=(j*4+(A?7:0)*s)*(1-a)+b*S(pi*a*(v===3?2:1));
      silk(x,y,x*.62,y*1.8,x*Q,0,A?3:2,H,.66*f);
      dart(x,y,Math.atan2(-j*4+b*pi*C(pi*a),d),.82,H,f);
      if((A||v===3)&&a>.82)flash(g,d,0,3+S(q*pi)*5,L,f);
      g.restore();
    }
  }else if(M==='salvo'){
    // 화차의 한 줄씩 비워지는 포문. 신호탄일 때는 병사 수만큼 바깥에서 깃발이 달린다.
    n=v===1?3:v===2?(A?4:3):4;
    at(0,0,p.a);
    if(v===0||v===1){
      r=(A?22:17)-6*F;plate(B,f,4,-11,r,-9,r,9,4,11,7,0);
      for(i=0;i<n;i++){
        y=(i-(n-1)*.5)*(v?7:5);x=r-(p.beat===i?4*F:0);
        line(g,4,y,x,y,4,H,f);line(g,x-3,y,x+1,y,2,i<=p.beat?B:L,f);
        if(A){
          line(g,3,y-2,x-1,y-2,.7,L,f);
          if(i===p.beat)plate(L,F,x,y-4,x+17*F,y,x,y+4);
        }
      }
    }else dart(l*sat(h*3)+4,0,0,1.3,H,f);
    g.restore();at(X,Y,0);
    if(v===2){
      y=-37*S(pi*h);silk(0,0,-5,y*.8,0,y,4,H,f);flash(g,0,y,8,L,f);
      for(i=0;i<n;i++){
        a=2*pi*i/n+(A?h*1.5:0);d=(27-18*h)*(1+Q);
        at(C(a)*d,S(a)*d*.68,0);line(g,0,5,0,-12,1.3,L,f);
        plate(H,f,0,-12,12,-10+3*S(i+15*t),8,-7,11,-3,0,-5);g.restore();
      }
    }else if(v===3){
      for(i=-3;i<=3;i++){
        u=sat(h*2.5-Math.abs(i)*.35);x=i*(4+5*u);y=(A?-26:-16)*u*f*(.84+.16*S(i+27*t));
        silk(x,5,x-7,y*.4,x+(A?10:4)*S(13*t+i),y,6,H,f);flash(g,x,2+y*.35,3,L,f);
      }
    }else for(i=0;i<n;i++){
      k=t-p.fall-(p.times&&p.times[i]||0);if(k<-.27||k>.29)continue;
      u=sat(1+k/.27);b=sat(k/.29);j=i-(n-1)*.5;
      x=j*(A?12:8)-(1-u)*(v===1?X:12);y=-(1-u)*(v===1?Y+99*u:58)+5*S(8*i);
      if(v===4){
        x=j*(7+12*b);y=-12*(1-u)-19*S(pi*b);
        if(k<0){at(x,y,u*(A?6:3));D.ring(g,0,0,A?5:3,4,H,f);line(g,4,0,9,0,2,L,f);g.restore();continue;}
      }
      if(k<0){dart(x,y,v===1?Math.atan2(Y+99*(2*u-1),X):pi*.42,A?1.27:.9,H,f);}
      else for(s=-1;s<=1;s+=2){
        d=(A?21:15)*s*b;silk(x,y,x+d*.4,y-27,x+d,y-16*b,6,H,1-b);flash(g,x+d,y-16*b,5*(1-b),L,1-b);
      }
    }
    g.restore();
  }else if(M==='cutter'){
    // 일직선의 탄도는 고정한다. 원반과 패의 회전만 바꾸고 마지막 박에 칼금을 벌린다.
    at(0,0,p.a);
    var times=v===0?(A?[.3,.5,.86]:[.3,.6]):v===1?(A?[.56,.72,.88]:[.62]):v===2?(A?[.36,.52,.68,1.42]:[.34,.56,.9]):[A?.42:.32];
    for(s=-1;s<=1;s+=2){
      r=13*(1-h)+4+F*4;
      if(v===3)silk(-9,s*r,9,s*r*1.7,14,0,7,H,f);
      else plate(H,f,5,s*r,12,s*(r-4),20,s*r,11,s*(r+1),8,s*(r+5));
      line(g,5,s*r,12,s*(r-4),1,L,f);
      if(v===1&&p.beat>=0)line(g,4,s*Q*10,l,s*Q*10,1+F,L,f);
    }
    for(i=0;i<times.length;i++){
      k=t-times[i];if(k<-.42||k>.25)continue;
      u=sat(1+k/(v===1?.34:.24));b=sat(k*4);x=10+(l-10)*u;
      w=A&&i===times.length-1?1.5:1;
      line(g,x*b,0,x,0,(v===0?9:3)*w,H,.72*(1-b));line(g,x*b,0,x,0,w*1.4,L,1-b);
      if(v===1){
        at(x,0,0);g.scale(.5+.28*S(pi*u),w);g.rotate(15*t);
        g.beginPath();for(j=0;j<20;j++){r=j%2?8:14;g.lineTo(r*C(pi*j/10),r*S(pi*j/10));}
        g.closePath();g.globalAlpha*=1-b;g.fillStyle=H;g.fill();D.ring(g,0,0,6,3,L,1);g.restore();
      }else if(v===2){
        at(x,7*(1-u)*(i-1),pi*u+.27*i);g.scale(w,.13+w*Math.abs(C(2*pi*u)));
        plate(B,1-b,-6,-9,6,-9,6,9,-6,9);plate(H,1-b,-5,-8,5,-8,5,8,-5,8);
        plate(L,1-b,0,-6,4,0,0,6,-4,0);g.restore();
      }else{
        dart(x,0,0,w,H,1-b);flash(g,x,0,8*w,L,1-b);
        if(A)for(s=-1;s<=1;s+=2)silk(8,0,x*.65,s*(v===3?11:5),x,0,s*3,H,1-b);
      }
    }
    g.restore();
  }else if(M==='breech'){
    // 탄피가 뒤로 튀는 동안 총구의 덮개를 밀어 열고 초점은 한 점으로 접는다.
    at(0,0,p.a);k=v===2?.16:v===3?.59:.39;u=sat((h-k)/(1-k));w=S(pi*sat(1.8*u));
    r=15+3*v-8*w;plate(B,f,3,-3,r,-3,r+2,2,9,2,5,8,3,7);
    line(g,5,-2,r,-2,2,H,f);line(g,r-5,-2,r,-2,1.2,L,f);
    for(s=-1;s<=1;s+=2){
      y=s*(3+9*w);plate(H,f,9,y,13,y+s*3,r+5,y,r,y-2*s);
      if(A)silk(r,y,r+9,s*12,r+16,0,4,L,f);
    }
    x=r+(l-r)*u;
    if(u>0){
      k=u*.62+q*.38;at(10-k*25,-38*S(pi*k)*Math.sign(C(p.a)),k*10);
      plate(L,f,-4,-1,3,-1,3,1,-4,1);g.restore();
      line(g,r+(x-r)*Q,0,x,0,v===2?5:2,H,f);flash(g,x,0,4+w*7,L,f);
    }
    n=v===0?3:v===1?4:v===3?6:2;
    for(i=0;i<n;i++){
      at(l,0,pi*2*i/n+(A?pi:1)*(1-u)+v*.25);
      b=8+(v+3)*3*(1-u);
      plate(H,f,b,-6,b+4,0,b,6,b+1,0);line(g,b-5,0,b+4,0,1.3,L,f);g.restore();
    }
    g.restore();
  }else if(M==='toss'){
    // 고무줄을 놓은 뒤 공은 두 번 튀고, 씨앗은 박힌 자리에서 싹이 튼다.
    at(0,0,p.a);u=sat((h-.34)/.66);
    b=6-14*sat(h/.34)*(1-sat(u*6));
    for(s=-1;s<=1;s+=2){
      plate(H,f,3,0,7,s*10,13,s*12,11,s*7,8,0);line(g,12,s*10,b,0,1.5,L,f);
    }
    g.restore();n=v===1||v===2?N:1;
    for(i=0;i<n;i++){
      x=n===1&&v!==1&&v!==2?X:T[i].x-p.x;y=n===1&&v!==1&&v!==2?Y:T[i].y-p.y;
      a=sat((h-.34-.05*i)/(.66-.05*i));r=v===0?(A?23:0):v===2?31:18;
      k=-r*Math.abs(S(pi*a*(v===0&&A?2:1)));
      x=x*a+C(p.a)*b*(1-a);y=y*a+S(p.a)*b*(1-a)+k;
      silk(0,0,x*.49,y*.42+k,x,y,3,H,.65*f);
      at(x,y,v===0&&!A?p.a:a*pi*(A?4:2));
      if(v===0&&!A)dart(0,0,0,1,H,f);
      else if(v===3||v===2){
        plate(v===3?'#afaaff':L,f,-5,-4,-3,-8,4,-8,6,-4,5,6,-5,6);
        line(g,0,4,0,11,3,H,f);line(g,-3,-4,-3,1,1,W,f);
      }else{
        w=v===0?3+6*a:3;D.ring(g,0,0,w,w,H,f);flash(g,0,0,w,L,f);
      }
      g.restore();
      if(v===1&&A&&q===0)for(s=-1;s<=1;s+=2)plate('#ff8036',a,x,y,x+s*9,y-11,x+s*7,y-3);
      if(q>0&&v!==0)for(s=-1;s<=1;s+=2)silk(x,y+4,x+s*3,y-12*Q,x+s*13*Q,y-11*Q,5,A?'#ff8c32':H,f);
    }
  }else if(M==='bind'){
    // 한 번 조일 때마다 갈고리 각도를 바꾼다. 마지막에는 묶은 끈을 끊어 날린다.
    k=v===1?(A?.62:.88):v===0?.3:A?.42:.52;u=sat(t/k);
    at(0,0,p.a);
    for(s=-1;s<=1;s+=2){
      silk(4,0,l*.52,s*28*S(pi*u),u*l,0,s*3,H,f);dart(l*u,0,0,.84,H,1-u);
    }
    g.restore();at(X,Y,0);n=v===1?2:3;
    for(i=0;i<n;i++){
      a=2*pi*i/n+(v===0?-.4:v===1?pi*.85:t*3+q);
      at(0,0,a+(A?.68*S(t*7)*(1-h):0));x=(1-u)*19+9-F*6+Q*19;
      if(v===0){
        x+=p.beat<i?10:0;line(g,x-8,0,x+6,0,3,B,f);line(g,x-7,0,x+6,0,1,L,f);
        line(g,x+6,-5,x+6,5,3,H,f);
      }else if(v===1){
        plate(B,f,x,-19,x+10,-10,x+5,11,x-2,17,x-4,6,x+1,8,x-4,-3,x+1,-1);
        silk(x,-19,x+13,4,x-2,17,6,H,f);line(g,x-4,-3,x+1,-1,1.4,L,f);
      }else{
        silk(x,-19,x+17,1,x-8,21,7,B,f);silk(x,-17,x+11,3,x-9,22,3,L,f);
        if(!A)plate('#e42c45',f,x,-6,x+5,-6,x+5,6,x,6);
      }
      if(A&&F>0)plate(L,F,0,0,13,-5,10,-2,26,-3,7,3,8,0);
      if(h>.6&&v===0){r=31*sat((1-h)/.4);silk(r,-16,r+18,0,r,16,6,A?B:H,f);}
      g.restore();
    }
    g.restore();
  }else if(M==='chorus'){
    // 소리는 부채꼴로 펼쳐져 표적의 양옆을 조인다. 우산은 살부터 편다.
    if(v===0){
      u=sat(2*h);r=(A?25:19)*u;
      line(g,0,-17*u,0,9,2,L,f);
      for(i=-3;i<=3;i++){
        a=(i+.5)*.42+(A?0:h*5);b=a-.42;
        x=r*C(a-pi/2);y=r*S(a-pi/2)-5;
        plate(i%2?L:H,.85*f,0,-4,x,y,r*C(b-pi/2),r*S(b-pi/2)-5);
        line(g,x,y,x*(1+q),y+q*27,1,L,f);
      }
    }else{
      at(0,0,p.a);r=7+F*5;plate(H,f,4,-3,17,-r,17,r,4,3);line(g,16,-r,16,r,2,L,f);g.restore();
      k=v===2?h:p.beat<0?sat(t/.4):p.beat===0?sat((t-.4)/(A?.18:.2)):sat((t-(A?.58:.6))/(A?.6:.4));
      for(i=0;i<(v===2?1:N);i++){
        d=v===2?l:toward(i);if(v===2)at(0,0,p.a);
        x=d*k;r=6+6*k+F*4;
        for(j=0;j<(A?3:2);j++)silk(x-6*j,-r,x+r-6*j,0,x-6*j,r,4,j%2?L:H,f);
        if(A&&q>0)line(g,d-5,-r,d+5,r,2,L,f);g.restore();
      }
    }
  }else if(M==='relay'){
    // 시전자 옆에 둥둥 떠오르는 발사대마다 다른 길을 거쳐 표적에 닿는다.
    for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;u=sat((h-i*.073)/(.7-i*.04));r=9+5*S(pi*u);
      y=s*(r+3*(i>>1));x=5+u*(d-5);b=y*(1-u);
      if(v===2||v===4){
        k=(A?32:21)*S(pi*u)*s;if(A)b+=s*12*S(2*pi*u);
        silk(3,0,x*.61,k,x,b,v===2?5:7,H,f);
        silk(3,0,x*.61,k-3,x,b,1.8,L,f);
        if(v===4)line(g,4,y-6,4,y+6,4,L,f);
      }else{
        k=v===1?y*(1-sat((u-.64)/.36)):b+8*S(pi*u*v)*s;if(A)k+=s*13*S(pi*u);
        at(5,y,u*(A?pi*2:pi));w=v===3?3:6;
        plate(B,f,-w,-5,w,-5,w,5,-w,5);plate(H,f,1-w,-4,w-1,-4,w-1,4,1-w,4);
        line(g,-w,-4,w,-4,1.4,L,f);g.restore();
        line(g,5,y,x,k,2.5,H,.78*f);b=k;
      }
      if(v===2)flash(g,x,b,6,L,f);
      else if(v===1)plate(L,f,x-4,b-4,x+4,b-4,x+4,b+4,x-4,b+4);
      else dart(x,b,-s*.4,.76,A?L:H,f);
      if(A&&u===1)line(g,x-4,-10-8*q,x+6,8+8*q,1.7,H,f);
      if(v===3)plate(L,f,3,y-2,-7-8*u,y,3,y+2);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);
