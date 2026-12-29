(function(A){
'use strict';
// 보병. 맞는 순간에는 본래의 타격이 보이도록 손과 무기는 몸 바깥으로 보낸다.
A.register('inf',{
  kimyusin:      ['bastion',2,'rush'],
  jeanne:        ['standard',0,'buff'],
  musashi:       ['draw',0,'counter'],
  gyebaek:       ['dance',0,'strike'],
  liubei:        ['standard',1,'buff'],
  caesar:        ['breach',0,'rush'],
  tanjiro:       ['current',2,'strike'],
  jonsnow:       ['bastion',1,'field'],
  arthur:        ['pinion',0,'strike'],
  cheokjungyeong:['breach',1,'rush'],
  seongdol:      ['bastion',0,'field'],
  soro:          ['dance',1,'rush'],
  stibu:         ['reel',0,'flight'],
  gandal:        ['effigy',2,'summon'],
  bucky:         ['breach',2,'strike'],
  redg:          ['breach',3,'rush'],
  wolvie:        ['effigy',3,'avatar'],
  mihawk:        ['draw',1,'rush'],
  trunks:        ['reel',3,'rush'],
  himmel:        ['dance',3,'field'],
  ichigo:        ['pinion',3,'flight'],
  giyu:          ['current',0,'channel'],
  rengoku:       ['current',1,'avatar'],
  junghyuk:      ['sky',0,'channel'],
  igris:         ['bastion',3,'strike'],
  hooni:         ['effigy',0,'avatar'],
  batman:        ['effigy',4,'avatar'],
  wonder:        ['reel',1,'channel'],
  gimli:         ['reel',2,'flight'],
  shanks:        ['pinion',2,'rush'],
  sasuke:        ['draw',3,'counter'],
  yoriichi:      ['current',3,'rush'],
  yuta:          ['effigy',1,'summon'],
  chahaein:      ['dance',2,'rush'],
  luke:          ['pinion',1,'strike'],
  boromir:       ['standard',2,'buff'],
  brienne:       ['standard',3,'counter'],
  gamora:        ['draw',2,'strike'],
  puss:          ['breach',4,'rush']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,sat=D.sat,abs=Math.abs;
  var v=p.v,H=p.hue,L=p.light,B='#191733',W='#fffef0',u=p.h,z=p.tail,t=p.t,m=p.aw;
  var pulse=p.pulse,beat=p.beat,reach=p.len,snap=sat((u-.72)/.28),slam=snap*snap,fade=1-z;
  var i,j,n,a,b,s,k,w,r,q,d,x,y,h,f;
  function at(x,y,a){
    g.save();g.translate(x,y);g.rotate(a);
  }
  function shape(c,o){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fillStyle=c;g.fill();g.globalAlpha=alpha;
  }
  function bow(c,o,x,y,b,d,i,j,dx,dy){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(b,d,i,j);g.quadraticCurveTo(b+dx,d+dy,x,y);g.fill();g.globalAlpha=alpha;
  }
  function steel(x,y,a,r,w,o){
    at(x,y,a);g.globalAlpha*=sat(o);
    shape(B,1,-6,-1.5,0,-1.5,2,-w-1,r+1,0,3,w+1,0,1.5,-6,1.5);
    shape(H,1,0,0,3,-w,r,0,3,w);shape(L,1,0,0,3,-w,r,0,4,.5);
    shape(L,1,2,-w-3,1,-1,2,w+3,-1,w+1,-1,-w-1);g.restore();
  }
  function shield(x,y,r,o,heal){
    at(x,y,0);g.scale(r,r);g.globalAlpha*=sat(o);
    shape(L,1,-6,-4,0,-6,6,-4,5,2,0,7,-5,2);
    shape(H,1,-4.6,-3,0,-4.6,4.6,-3,3.7,1,0,5,-3.7,1);
    if(heal)shape(W,1,-1,-3,1,-3,1,-1,3,-1,3,1,1,1,1,3,-1,3,-1,1,-3,1,-3,-1,-1,-1);
    else shape(W,1,-3,.5,0,-3.5,3,.5,1,0,1,3,-1,3,-1,0);
    g.restore();
  }
  function fist(x,y,a,r,claw){
    at(x,y,a);g.scale(r,r);
    shape(B,1,-10,-5,1,-7,6,-4,6,4,2,7,-10,5,-7,0);
    shape(H,1,-8,-4,2,-5,5,-3,4,4,-8,4,-5,0);
    shape(L,1,-8,-4,1,-5,-2,-2,-6,-1,-3,2,-8,4);
    for(var i=-1;i<=1;i++){
      var f=i*3;
      if(claw)bow(L,1,1,f,9,f+i*3,16-abs(i)*4,f+1,0,4);
      else shape(L,.95,2,f-1,5,f-1,5,f+1,1,f+1);
    }
    g.restore();
  }
  at(p.x,p.y,0);
  switch(p.mode){
    case 'standard':
      // 깃대가 땅에 닿은 뒤 천이 펴진다. 뿔나팔은 울림을 좌우로 보낸다.
      k=1-Math.pow(1-u,3);b=S(t*13);q=m?sat((u-.28)*2):0;
      if(v===2){
        at(0,-9-8*k,-.14-.33*k);
        bow(H,1,-11,1,7,5,12,-10,0,18);bow(L,1,-11,1,6,8,12,-10,1,5);
        shape(L,1,9,-9,13,-12,20,-4,16,0,7,-6);shape(B,1,12,-10,18,-4,13,-6);
        g.restore();
        for(i=0;i<(m?3:2);i++){
          r=8+26*sat(1.6*u-.3*i)+9*z;
          bow(L,fade,10+r*.35,-22-r*.44,10+r,-21,10+r*.35,-21+r*.44,5,0);
        }
      }else if(v===3){
        steel(3,3,pi*(1.35+1.15*k),21,2.8,fade);
        shield(-9,-17+19*k-q*9,1.5+.42*q,1,false);
      }else{
        at(-7,7-11*(1-k),-.43*(1-k));
        D.line(g,0,0,0,-34,2,B,1);D.line(g,-.5,0,-.5,-34,1,L,1);
        shape(L,1,0,-39,3,-33,0,-31,-3,-33);
        for(i=0;i<(v===1?2:1);i++){
          s=i?-1:1;w=(4+19*k+5*q)*s;h=i?-25:-31;
          shape(H,1,0,h,w*.53,h-2,w,h+b*3,w*.68,h+5+b,w,h+10+b*3,w*.5,h+8,0,h+11);
          bow(L,1,0,h+1,w*.44,h-3,w,h+1+b*3,-2,5);
          shape(L,1,8*s,h+2,11*s,h+4,8*s,h+8,5*s,h+4);
        }
        g.restore();
      }
      if(m)for(s=-1;s<=1;s+=2)for(j=0;j<3;j++)
        bow(j===1?L:H,.88*q,s*5,6,s*17,-2+j*5,s*(30-4*j)*q,-21+10*j,5*s,10);
      if(v!==3)for(i=0;i<p.targets.length;i++){
        d=p.targets[i];q=sat((u-.055*i)*2.3);
        shield(d.x-p.x,d.y-p.y-8-q*6-z*5,(.69+.19*m)*q,fade*q,v===1);
      }
      break;
    case 'effigy':
      // 수호상은 어깨가 먼저 뜨고 손이 뒤따른다. 주먹과 갈퀴를 반대로 움직여 힘을 모은다.
      k=sat(u*(v===0?4:3));y=-7-12*k+6*slam+5*z;x=beat<0?0:(beat%2?1:-1)*pulse*3*(1-snap);
      at(x,y,.045*x);g.globalAlpha*=.93*fade;
      for(s=-1;s<=1;s+=2){
        g.save();g.scale(s,1);r=10+6*k;
        if(v===4){
          w=6+k*(12+11*(m?S(t*17)*.35:0))+8*snap;
          shape(B,1,3,2,w*.55,-6,w,-11+13*slam,w-6,6,w-9,4,w*.48,16,6,11);
          bow(L,.85,3,3,w*.5,-5,w,-11+13*slam,1,4);
        }else{
          bow(H,.78,1,3,r+11,-6,r,17,2,-15);
          shape(L,.95,5,1,r,-3,r+3,4,r,1,7,4);
        }
        if(v===1)bow(L,1,1,1,12,-6,8,-15,7,7);
        if(v===2||v===3)shape(H,1,1,-5,10,-13,6,-2,2,0);
        g.restore();
      }
      shape(B,1,-8,-4,0,-8,8,-4,6,4,0,10,-6,4);
      shape(H,1,-7,-4,0,-7,7,-4,4,-1,0,6,-4,-1);
      shape(L,1,-6,-3,0,-1,6,-3,4,0,1,1,0,6,-1,1,-4,0);
      if(m)shape(W,1,0,-13,2,-7,0,-4,-2,-7);
      for(s=-1;s<=1;s+=2){
        f=beat<0?0:(beat%2?1:-1)===s?pulse:0;
        w=(13+7*k+5*f)*(1-slam);h=10+f*11-6*snap;
        if(v===0){w+=slam*(m?29:17);h+=(m?-3:12)*slam;}
        else if(v===1){w+=slam*6+(m?23*z:0);h+=slam*(m?2:15);}
        else if(v===2){w+=slam*15;h+=slam*7;}
        else {w+=slam*(m?10:16);h+=slam*8+(m?s*7*S(pi*snap):0);}
        bow(H,.84,9*s,4,s*(w+8),h-12,w*s,h,-s*10,6);
        if(v===2)steel(s*w,h,s<0?pi+.8-f:1.1-f-2*slam,12+12*snap,m?3:1.7,1);
        else fist(w*s,h,v===0?(s<0?pi:0)+s*(.6-.7*slam):1.57+s*(.25+slam*1.1),.74+.25*k,v===3||v===1&&m);
      }
      if(m&&v===4)for(i=0;i<5;i++){
        a=i*1.26-t*7;at(C(a)*23,10+13*S(a),a+1.7);
        shape(B,.96,2,0,-3,-7,4,-3,7,0,4,3,-3,7);g.restore();
      }
      if(v===1&&m)D.glow(g,0,11,5+15*snap+17*z,L,.65*snap);
      g.restore();break;
    case 'bastion':
      // 성문은 따로 닫고, 봉우리는 칼끝이 지나간 뒤에만 양쪽으로 갈라지게 한다.
      if(v===0){
        for(s=-1;s<=1;s+=2){
          k=sat((t-(m?.18:s<0?.15:.55))/.25);x=s*(6+16*(1-k)+4*pulse*(m?1:-.35));
          at(x,-4+11*slam,s*.3*(1-k));
          shape(B,.87,-6,12,-6,-12,-3,-12,-3,-9,3,-9,3,-12,6,-12,6,12);
          shape(H,.96,-5,-8,5,-8,5,10,-5,10);shape(L,1,-5,-8,5,-8,5,-6,-3,-6,-3,10,-5,10);
          for(i=-1;i<=1;i++)D.line(g,-4,i*5+2,4,i*5+2,1,B,.7);
          g.restore();if(m)shield(x+s*9,-7+8*slam-3*pulse,1.1,k,false);
        }
        if(u>.9)shield(0,1,1.2+z,snap,false);
      }else if(v===1){
        for(i=0;i<7;i++){
          a=(i/7)*tau+(m?-3:2)*u;r=9+13*sat(u*4)+11*z;
          at(C(a)*r,4+S(a)*r*.55,a-pi/2);h=(8+7*u)*(1-z*.7);
          shape(H,.91,-4,0,0,-h,4,0,0,4);shape(L,1,0,-h,4,0,0,3);
          g.restore();
        }
        if(m)shield(-8,-4*z,1.5,slam,false);
      }else{
        g.rotate(p.a);n=v===2&&!m?2:3;
        for(i=0;i<n;i++){
          x=reach*(i+1)/(n+.3);q=sat((t-(v===2?.4:.42)+.19-i*(v===2?.2:.16))/.19);
          if(v===3&&!m)q=sat((u-.55)*4-i*.38);
          k=sat((slam*reach-x+10)/14);h=q*(10+3*(i%2));
          for(s=-1;s<=1;s+=2){
            at(x,s*(2+9*k),s*k*.5);g.scale(1,s);g.globalAlpha*=q;
            if(v===2){
              shape(B,.95,-8,0,-3,h,1,h+3,8,0);shape(H,1,-7,0,-1,h+1,2,0);
              shape(L,.95,-1,h+1,2,h-1,6,0);
            }else if(m)steel(0,0,1.06+.51*k,h+5,2.5,fade);
            else shape(L,fade,-10,0,-3,5,0,3,7,h,1,0);
            g.restore();
          }
        }
        x=slam*reach;steel(x,0,(v===2?-1.5:1.9)*(1-snap),17+8*m,3,fade);
      }break;
    case 'breach':
      g.rotate(p.a);k=1-Math.pow(1-u,v===1?2:3);x=k*reach;
      y=(v===1?-14:S(tau*u)*(v===4?8:0))*S(pi*u);
      if(m&&v===0)for(s=-1;s<=1;s+=2)steel(x-11,s*(12-6*k),s*(1-k)*1.6,13,1.7,fade);
      if(v===4&&m)for(i=1;i<9;i++)D.spark(g,x*i/9,6*S(i*.78+u*6),2-k,L,fade);
      for(s=-1;s<=1;s+=2){
        bow(H,.8*fade,-5,5*s,x*.57,y+s*(m?17:10),x,y,-3,s*6);
        bow(L,fade,-1,s*4,x*.56,y+s*9,x,y,0,s*2.5);
      }
      at(x,y,0);
      if(v===2||v===3){
        if(m)for(s=-1;s<=1;s+=2)bow(L,1,0,0,-8,s*20,13,s*10,1,-s*10);
        if(v===2)fist(2,0,-.58*(1-k),1.45,m);
        else{shield(5,0,1.67,1,false);bow(H,1,2,-15,25,1,2,15,-10,0);}
      }else if(v===1){
        g.rotate(u*(m?tau:pi));bow(L,1,-10,13,39,0,-13,-13,-12,3);
        steel(3,2,.23,16,3,1);if(m)steel(-4,-2,pi+.23,16,3,1);
      }else{
        steel(0,0,v===4?.56*(1-k):0,18+6*k,v===4?1.2:3.5,1);
        n=v===4?4:2;
        for(s=-1;s<=1;s+=2)for(i=0;i<n;i++){
          h=s*(6+i*2+5*z);w=9+4*i+6*m;
          bow(i%2?L:H,.94,-i*3,0,-w,h,-w-6,h*(m?1.8:1),-2,-s*6);
        }
      }g.restore();break;
    case 'reel':
      g.rotate(p.a);
      if(v===1){
        q=sat(t/.34);x=reach*q*(1-.52*slam);w=14-11*sat((t-.34)*5);
        for(s=-1;s<=1;s+=2){
          if(m){
            fist(5,s*(4+9*(1-pulse)*(1-slam)),-s*.64,.78,false);
            k=(beat+1+pulse*.15)/p.count;
            bow(L,fade,5,-s*6,reach*.45,s*(13+8*slam),reach*k,0,2,-s*7);
          }else{
            bow(H,fade,0,0,x*.5,s*19*(1-snap),x,0,0,s*5);
            bow(L,fade,x,0,x+22,s*2*w,x+8,0,-15,1);
          }
        }
      }else{
        k=v===0?sat(t/.52)-sat((t-(m?.8:.52))/.34)+(m?.5*slam:0):sat((u-(v===3&&m?.35:.15))/.85);
        x=reach*k;y=v===0?(m?9*S(22*t):9*S(u*tau))*S(k*pi):-abs(S(k*pi*(v===2&&m?2:4)))*(m?18:8);
        bow(H,.8,-2,0,x*.5,y-5,x,y,0,9);at(x,y,(m?-1:1)*tau*u*2);
        if(v===0){
          g.scale(1,.72+.26*C(t*15));shield(0,0,1.46,1,false);
          for(s=-1;s<=1;s+=2)bow(L,1,0,10*s,20*s,0,0,-10*s,5*s,0);
        }else if(v===2){
          D.line(g,-12,0,9,0,3,B,1);D.line(g,-11,-1,9,-1,1,L,1);
          for(s=-1;s<=(m?1:-1);s+=2){
            shape(H,1,1,0,2,6*s,-1,9*s,14,12*s,11,5*s,10,0);
            bow(L,1,-2,9*s,7,14*s,14,12*s,-1,-7*s);
          }
        }else if(m)for(i=0;i<3;i++){
          g.rotate(tau/3);bow(H,1,-6,0,1,-20,10,3,-2,20);bow(L,1,-4,1,3,-11,7,4,1,9);
        }else steel(0,0,0,15,2.5,1);
        g.restore();
        if(v===3&&snap>0)steel(reach*slam,0,0,m?20:9,m?3:1.5,snap);
      }break;
    case 'current':
      if(v===2&&!m){H='#167bd9';L='#c2fcff';}
      if(v===0&&!m){
        k=sat(u*2);x=19*k+10*z;
        bow(H,.95,-x,6,0,4,x,6,0,6*(1-u)+3);bow(L,1,-x,6,0,4,x,6,0,2);
        steel(-6,5,-1.4+slam*1.25,16+11*slam,1.7,1);
      }else{
        // 흐르던 물길과 불길이 한 덩어리가 되어 고개를 들고 마지막에 덮친다.
        if(v>1){g.rotate(p.a);g.translate(reach*sat(u*(v===3?2:1.7)),0);}
        n=v===3?(m?12:6):5;d=v===0?1.8:v===1?1.18:v===2?(m?-2:1.6):(m?1.8:1);
        for(i=n-1;i>=0;i--){
          a=((v===3?tau/n:.72)*-i)+u*tau*d-.7+z;
          r=(v===0?11+10*u-i:v===1?18+4*pulse:v===2?11:15)+7*z;
          at(C(a)*r,S(a)*r*.72,a+1.57);
          bow(H,fade,-17,6,-7,-7,4,0,0,14-i*.36);
          bow(L,fade,-16,5,-7,-6,5,0,1,5);
          if(!i&&m&&v<2){
            shape(B,1,-8,0,-10,-10,-2,-6,5,-5,10,-1,7,1,3,0,7,5,-3,5);
            shape(H,1,-10,-9,0,-5,4,-5,8,-2,2,-1,0,3,-7,3);
            shape(L,1,-3,-3,3,-2,0,0);shape(L,1,6,0,8,0,7,3);
            if(v===0)bow(L,1,-2,-4,-12,-9,-17,-5,3,6);
            else for(j=0;j<3;j++)shape(B,.92,-5+j*2,-5,-4+j*2,-1,-3+j*2,-5);
          }
          g.restore();
        }
        if(v===1&&!m)for(s=-1;s<=1;s+=2)bow(L,slam,0,8,s*16,-8,0,-31*slam,-12*s,1);
      }break;
    case 'dance':
      g.rotate(v===3?0:p.a);n=v===0?2:v===1?3:v===2?(m?5:3):(m?4:2);
      for(i=0;i<n;i++){
        a=tau*(i/n+u*(m?1.75:1));s=i%2?1:-1;r=11+4*pulse;
        x=r*C(a);y=r*S(a)*.8;
        if(v===1||v===2){
          k=slam*reach;x=x*(1-snap)+k;y=y*(1-snap)+(v===1?(i-1)*(m?6:9):5*S(i*tau/n))*snap;
          if(v===1&&!m)y+=s*7*S(snap*pi);
        }
        at(x,y,(a+1.57)*(v===1||v===2?1-snap:1));
        bow(v===0?L:H,fade,-16,9,-8,-7,7,0,-1,10);
        if(v<2)steel(0,0,v===1&&!m?(i-1)*snap*.45:0,11+4*snap,2,1);
        else{bow(L,1,-7,2,1,-9,7,1,0,14);D.spark(g,3,-1,2+pulse,L,fade);}
        g.restore();
      }
      if(v===3||v===2&&m){
        x=v===2?reach*slam:5;y=-17-(m?23:4)*S(pi*snap)+10*slam;
        steel(x,y,1.57,13,2+2*m,v===2?snap:1);
      }else if(v===0&&m)steel(-6,4,pi*(1+u*2),24,3,fade);
      break;
    case 'draw':
      if(v===3&&m){
        for(s=-1;s<=1;s+=2){
          at(p.tx-p.x,p.ty-p.y,0);g.scale(s,1);
          h=26*sat(u*2.3)+11*slam;
          shape(H,.92,-5,-39,8,-24,2,-20,13,-15,0,h-38,6,-14,-4,-18,1,-23);
          shape(L,1,0,-33,5,-24,0,-19,10,-15,0,h-38,7,-14,-2,-19,3,-23);g.restore();
        }
      }
      g.rotate(p.a);x=reach*sat(u*(v===2?2.2:1.2));q=(beat%2===0?1:-1)*pulse;
      if(v===0){
        if(m)for(s=-1;s<=1;s+=2)bow(L,fade,0,s*8,x*.5,-s*18,x,0,-4,s*8);
        for(s=-1;s<=1;s+=2){
          a=s*(1.5-1.9*sat((t-(s<0?.23:0))/.19)+1.5*z*m+(m?.42*C(t*16):0));
          steel(x*.58,s*5,a,13+reach*.48,2.2,1);
        }
      }else if(v===1){
        for(i=0;i<(m?4:2);i++){
          at(x-i*3,0,(1-snap)*(q*.8-i*.42));
          h=13+slam*10;bow(B,fade,-8,-h,18,0,-8,h,-14,0);bow(L,fade,-8,-h,18,0,-8,h,-3,0);g.restore();
        }
        steel(x,0,-1.6+2*slam,19+m*9,3,fade);
      }else if(v===2){
        k=sat(u*2);steel(x-9,3,0,9,2,fade);steel(x,3,pi*(k-1)-.4,13+7*m,2,1);
        if(m)bow(L,fade,-4,-9,x,-13,x+14,6,1,7);
      }else{
        if(!m)shape(L,fade,0,0,x*.5,-6,x*.42,-1,x+7,0,x*.31,3,x*.35,0);
        steel(x*.6,0,-1.27+1.9*snap,13+8*u,2,1);
      }break;
    case 'pinion':
      g.rotate(p.a);x=reach*sat(u*(v===2?slam:1.6));n=v===3?3:4;
      for(s=-1;s<=1;s+=2){
        at(x,0,0);g.scale(1,s);
        for(i=0;i<n;i++){
          h=(5+i*3)*(1+pulse*.3);w=(v===3?18:v===1?7:13)+i*3;
          if(v===3||v===1)bow(i===0?L:H,.9,-w,h+7,10-i*3,h,3-i*4,0,-8,2+6*slam*m);
          else if(v===2&&m)bow(i%2?L:H,.9,1,1,-7,h*.5,-w,3+i*2,-2,7);
          else bow(i%2?L:H,.92,0,2,-w,h,-w+5*i,h+(m?13:7),9,-3);
        }
        g.restore();
      }
      if(v===1&&m)for(s=-1;s<=1;s+=2)bow(L,fade,0,0,x*.5,s*(12-9*slam),x,0,0,s*5);
      if(v===0&&m)for(s=-1;s<=1;s+=2)steel(x-10,s*9,-s*.7*(1-snap),14,1.8,fade);
      if(v===3&&m)for(i=0;i<3;i++){
        x=reach*(i+1)/4;for(s=-1;s<=1;s+=2)bow(L,snap,x-5,13*s,x+1,6*s,x+4*s,(12-16*slam)*s,9,1);
      }else if(v!==3)steel(x*.7,0,(v===2?1.2:1.8)*(1-sat(u*3))+.5*pulse*(beat%2?-1:1),12+x*.31,1.8+1.2*(v===0),1);
      break;
    case 'sky':
      // 칼날은 nightsteel.js에서 한 자루만 편다. 반대 손의 칼집은 베는 쪽으로 입구를 올린다.
      if(!p.steel||p.steel.cut)break;
      g.scale(C(p.a)<0?-1:1,1);
      at(1+2*pulse,-2-pulse,-.23-.19*snap-.12*pulse);
      shape(B,1,1,-1.7,-17,-1.3,-20,-.3,-17,1.3,1,1.7);
      shape(H,1,0,-.9,-17,-.6,-18,0,0,.1);
      shape(p.steel.c.gold,1,1,-2,-1,-2,-1,2,1,2);
      g.restore();break;
  }
  g.restore();
});
})(DS.direction);
