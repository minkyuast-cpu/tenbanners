(function(A){
'use strict';
// 승려의 기술은 모두 즉시 쓴다. 첫 동작에서 손에 든 것을 드러내고, 그 다음에 빛이 퍼진다.
A.register('mon', {
  heojun:       ['paper', 0, 'buff'],
  nightingale:  ['hearth', 0, 'buff'],
  huatuo:       ['veil', 0, 'field'],
  janggeum:     ['hearth', 1, 'channel'],
  hippocrates:  ['garden', 0, 'buff'],
  seondeok:     ['gate', 0, 'buff'],
  leejema:      ['glass', 0, 'buff'],
  simcheong:    ['garden', 1, 'buff'],
  schweitzer:   ['repair', 0, 'buff'],
  chopper:      ['repair', 1, 'avatar'],
  onyu:         ['garden', 2, 'field'],
  dokkaebi:     ['bastion', 2, 'buff'],
  grut:         ['garden', 3, 'buff'],
  doraeng:      ['gate', 1, 'buff'],
  sue:          ['bastion', 0, 'buff'],
  profx:        ['resonance', 0, 'buff'],
  peggy:        ['paper', 2, 'buff'],
  tsunade:      ['garden', 4, 'summon'],
  brook:        ['resonance', 1, 'buff'],
  king:         ['resonance', 2, 'buff'],
  unohana:      ['veil', 2, 'summon'],
  anya:         ['heart', 1, 'buff'],
  leorio:       ['repair', 2, 'buff'],
  dukchun:      ['paper', 3, 'buff'],
  sinbi:        ['resonance', 4, 'buff'],
  dokja:        ['paper', 1, 'buff'],
  genie:        ['hearth', 3, 'buff'],
  olaf:         ['veil', 3, 'buff'],
  grogu:        ['bastion', 3, 'buff'],
  heiter:       ['hearth', 2, 'buff'],
  recoverygirl: ['heart', 0, 'buff'],
  shoko:        ['heart', 2, 'channel'],
  mantis:       ['veil', 1, 'field'],
  tamayo:       ['glass', 1, 'buff'],
  seolhwa:      ['glass', 2, 'buff'],
  byunggu:      ['bastion', 1, 'buff'],
  galadriel:    ['glass', 3, 'buff'],
  dende:        ['resonance', 3, 'buff'],
  josuke:       ['repair', 3, 'avatar']
}, function(g,p,D){
  var v=p.v, aw=p.aw, C=p.hue, L=p.light, ink='#182747';
  var pi=Math.PI, sin=Math.sin, cos=Math.cos, abs=Math.abs, sat=D.sat;
  var h=p.h, q=p.tail, f=p.f, rise=h*(2-h), out=q*(2-q), lift=sin(pi*f);
  var open=sat((h-.27)*1.72), release=aw?sat((f-.33)*2.9):0, beat=sin(pi*h);
  var s,i,j,x,y,a,b,k,n,w;
  function paint(color,alpha,edge,width){
    var old=g.globalAlpha; g.globalAlpha*=sat(alpha);
    if(color){ g.fillStyle=color; g.fill(); }
    if(edge){ g.strokeStyle=edge; g.lineWidth=width; g.stroke(); }
    g.globalAlpha=old;
  }
  function shape(color,edge,alpha,x0,y0){
    g.beginPath(); g.moveTo(x0,y0);
    for(var m=5;m<arguments.length;m+=2)g.lineTo(arguments[m],arguments[m+1]);
    g.closePath(); paint(color,alpha,edge,1);
  }
  function curve(x0,y0,cx,cy,x1,y1,width,color,alpha){
    g.beginPath(); g.moveTo(x0,y0); g.quadraticCurveTo(cx,cy,x1,y1);
    paint(null,alpha,color,width);
  }
  function pose(X,Y,angle,sx,sy){
    g.save(); g.translate(X,Y); g.rotate(angle); g.scale(sx,sy);
  }
  function leaf(X,Y,angle,size,color){
    pose(X,Y,angle,size,size);
    g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(-6,-4,0,-12);
    g.quadraticCurveTo(6,-4,0,0); paint(color,.94,L,.8);
    D.line(g,0,-1,0,-7,1,L,.85); g.restore();
  }
  function blessing(X,Y,size,up){
    pose(X,Y,0,size,size);
    if(up) shape(L,ink,1,-6,0,0,-6,6,0,2,-1,2,5,-2,5,-2,-1);
    else shape(L,ink,1,-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2,-5,-2,-2,-2);
    g.restore();
  }
  function shield(X,Y,size){
    pose(X,Y,0,size,size);
    shape(C,L,.95,-6,-5,0,-7,6,-5,5,2,0,8,-5,2);
    shape(L,null,.82,0,-5,4,-4,3,2,0,5); g.restore();
  }
  function fist(X,Y,angle,size,side){
    pose(X,Y,angle,side*size,size);
    shape(C,ink,1,-5,8,-5,2,-8,-3,-6,-6,-4,-6,-4,-8,0,-9,2,-8,5,-8,7,-6,7,0,4,4,4,8);
    shape(L,null,1,-4,-6,-1,-7,-1,-3,0,-7,3,-6,3,-3,4,-6,6,-5,5,-1,-1,-1,-2,2,-6,-3);
    shape(L,ink,1,-5,5,5,3,5,6,-5,8); g.restore();
  }
  g.save(); g.translate(p.x,p.y); g.lineJoin='round'; g.lineCap='round';
  if(p.mode==='paper'){
    // 종이를 접은 선이 먼저 펴진 뒤, 각성하면 낱장이 날개처럼 갈라진다.
    y=-8-9*rise-4*out;
    for(s=-1;s<=1;s+=2){
      n=aw?3:2;
      for(i=0;i<n;i++){
        a=(1-rise)*1.18+.18*i+release*(i-.7)*.65;
        if(v===2)a+=.28*sin(9*f+i)-.28;
        if(v===3)a+=.48*lift;
        pose(s*release*3*i,y+2*i-3-release*i*2,-s*a,s,1);
        w=11+i*2+(v===2?5:0);
        shape(i===n-1?L:C,ink,.97,0,0,5,-3,w,-2,w-(v===2?4:0),3,w,8,6,7,0,10);
        if(i===n-1){
          D.line(g,3,5,w-3,3,1.4,C,.95);
          if(v===0||v===3)leaf(7,5,.43,.71,C);
          else shape(C,ink,1,4,-2,9,-3,9,9+beat*4,6,6,4,9);
        }
        g.restore();
      }
    }
    if(v===3||(!v&&aw))shield(0,y-9*open,.87);
    else blessing(0,y-10*open,1,v>0);
  }else if(p.mode==='hearth'){
    // 손에서 올린 등은 흔들리고, 밥상은 뚜껑이 들리며 김이 피어난다.
    y=-8-10*rise+(v===2?6*out:0);
    pose(v===0?5*sin(f*6):0,y,v===0?.48*cos(f*6):0,1,1);
    w=v===1?13:v===0?6:9;
    for(i=-1;i<=1;i++){
      x=i*(3+13*release); k=3+8*open+4*release-abs(i)*3;
      curve(i*3,1,x+5*sin(i+10*f),-k,x,-k-4,2,i?L:C,.85);
      if(v===3||aw)D.spark(g,x,-k-4,2+release,L,open);
    }
    if(v===0){
      curve(-4,-6,0,-18,4,-6,2,L,1);
      shape(C,ink,1,-7,-6,7,-6,5,7,-5,7);
      shape(L,ink,1,-8,-6,-4,-9,4,-9,8,-6);
      D.line(g,-5,6,5,6,2,L,1);
    }else{
      shape(C,ink,1,-w,-3,w,-3,w-4,4,2,6,3,8,6,9,-6,9,-3,8,-2,6,-w+4,4);
      if(v===3){
        curve(w,3,18,-8,5,-1,2,L,1);
        shape(C,L,1,-6,2,-18,-9,-12,-8,-4,-3);
      }
      if(v===1){k=-3-open*9-release*5; shape(C,L,1,-13,k,-6,k-4,6,k-4,13,k);}
      D.line(g,-w,-3,w,-3,2,L,1);
    }
    blessing(0,v===0?0:1,.8,false); g.restore();
  }else if(p.mode==='veil'){
    // 양옆에서 날개가 손을 감싼다. 잠을 부르는 기술만 바깥으로 낮게 흘러간다.
    y=-6-8*rise+(v<2?13*out:-4*out);
    for(s=-1;s<=1;s+=2){
      pose(s*(2+release*4),y,s*((1-rise)*1.4+.32*sin(11*f)-.7*release),s,1);
      if(v<2){
        curve(0,0,4,-16,13,-10,1.6,L,1);
        D.spark(g,13,-10,3,L,.9);
        for(i=0;i<(v===0?2:1);i++){
          pose(1,0,.88+i*1.3+sin(16*f)*.24,1,1);
          g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-9,-14,-2,-21,5,-18);
          g.quadraticCurveTo(12,-8,0,0); paint(C,.84,L,1);
          leaf(1,-2,.14,.91,L); g.restore();
        }
      }else{
        g.beginPath(); g.moveTo(0,-3);
        if(v===2)g.bezierCurveTo(7,-11,14,-8,24,-14+9*sin(7*f));
        else{g.bezierCurveTo(4,-14,13,-14,14,-7);g.bezierCurveTo(27,-9,25,6,19,5);}
        g.quadraticCurveTo(10,1,0,8);paint(C,.9,L,1.3);
        curve(1,3,6,-3,14,-3,1.4,L,1);
        if(v===3)D.spark(g,13,5+out*9,4,L,1);
      }
      g.restore();
    }
    if(v===2||aw)shield(0,y,1);else blessing(0,y,.86,false);
  }else if(p.mode==='garden'){
    // 꽃은 물 위로, 나뭇가지는 땅에서, 꽃비는 손 위에서 시작한다.
    n=!v?6:v===4?4:5; y=-5-10*rise-5*release;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.5*h-.16*abs(j)); a=j*(.15+.52*k+.23*release);
      x=sin(a)*(4+9*release); b=y+2*abs(j);
      if(v===0||v===4){
        a=2*pi*i/n+(v===4?pi*.25:0)+2*(1-rise)-release;
        x=sin(a)*(3+10*release); b=y-cos(a)*(3+10*release);
      }else if(v===2){
        x=j*(4+6*k)+4*sin(i+9*f); b=-6-(10+i%2*7)*k+(out-release)*19;
      }else if(v===3){
        x=10*j*k; b=8-k*(23-4*abs(j))-6*release;
        curve(0,9,x,7,x,b,3,C,.95);curve(0,9,x,7,x,b,1,L,1);
        if(j&&release>0)leaf(x,b+6,-a,.79*release,L);
      }
      if(v===4){ pose(x,b,a,1,1);shape(C,L,1,0,0,-5,-6,0,-13,5,-6);g.restore(); }
      else leaf(x,b,a,.65+.5*k,i%2===1&&v===1?L:C);
    }
    if(v===1)curve(-18,y+4,0,y+10,18,y+4,2,L,.85);
    if(aw&&(v===2||v===4))shield(0,y,1);else blessing(0,y,1,false);
  }else if(p.mode==='glass'){
    // 작은 병 안의 약이 마개를 밀어내고, 체질마다 다른 갈래로 뻗는다.
    y=-6-6*rise; x=(v===2?-8:0)*rise;
    pose(x,y,v===2?.78*rise:-.4*(1-rise),1,1);
    shape(C,L,.9,-4,-9,4,-9,3,-5,8,0,6,6,0,8,-6,6,-8,0,-3,-5);
    curve(-5,1,0,3*sin(15*f),5,1,2,L,1);
    if(v===2){k=9+16*open;shape('#b76338',ink,1,-3,-k,3,-k,4,-k-4,-4,-k-4);}
    g.restore();
    n=v===0?4:v===3?(aw?2:1):3;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.6*h-.17*i); a=j*1.2+k*2+release*2;
      w=(v===0?cos(a)*15:j*13)*k; b=y-6-k*(10+sin(a)*6)+10*out-8*release;
      curve(x+4,y-5,w+8*sin(a),b+5,w,b,1.6,L,.87);
      if(v===1)leaf(w,b,a,.82,C);
      else if(v===3){curve(w-9,b,w,b+9,w+9,b,1.6,L,1);D.spark(g,w,b,6,L,1);}
      else if(v===0)leaf(w,b,a,.78,['#fd7647','#42a2ff','#e6c939','#36ddad'][i]);
      else D.spark(g,w,b,3+k,L,1);
    }
    if(v!==3)blessing(x,y+1,.89,false);
  }else if(p.mode==='bastion'){
    // 장벽은 양쪽을 먼저 잠그고, 각성하면 옆판까지 펼친다.
    n=v===2?6:aw?5:3;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.6*h-.13*abs(j));
      if(v===2){
        pose(0,-13*rise+5*out,pi*i/3+2*(1-rise)+release,.45+rise,.45+rise);
        D.line(g,0,0,0,-13,2,C,1);
        for(s=-1;s<=1;s+=2)D.line(g,0,-7,s*4,-11-3*release,1.5,L,1);
      }else{
        x=j*(5+5*rise+2*release); y=6-k*(19-abs(j)*4)-5*out;
        if(v===0){x+=j*(1-k)*7;y-=17*(1-k)+2*abs(j);}
        if(v===1){x*=.83;y+=3*abs(j)-7*release;}
        if(v===3){x+=6*cos(10*f+i);y+=6*sin(10*f+i);}
        pose(x,y,v===1?j*(1-.84*rise):j*(.8-.57*rise+.3*release),.5+.5*k,.35+(v===1?1.12:.65)*k);
        shape(C,L,.5,-5,-7,0,-10,5,-7,5,5,0,10,-5,5);
        shape(L,null,.64,-4,-6,0,-8,4,-6,4,-4,0,-6,-4,-4);
      }
      g.restore();
    }
    shield(0,-4-9*rise-5*out,.9+.42*release);
  }else if(p.mode==='repair'){
    // 동료를 때리는 것처럼 보이지 않게 주먹은 시전자 앞의 조각으로 향한다.
    y=-6-9*rise;
    if(v===0){
      for(s=-1;s<=1;s+=2){
        pose(0,y,-s*(1.33-.63*rise+.38*sin(f*pi*(aw?5:2))),s,1);
        shape(C,L,1,-2,13,-2,-4,-5,-7,-5,-13,-2,-9,2,-9,5,-13,5,-7,2,-4,2,13);
        g.restore();
      }
    }else if(v===2){
      curve(-5,y-6,0,y-15,5,y-6,2,L,1);
      shape(C,ink,1,-11,y-5,11,y-5,11,y+7,-11,y+7);
      D.line(g,-11,y-5,11,y-5-open*9,3,L,1);
      if(aw)fist(2,y-18*open,.6*(1-rise),.9,1);
    }else{
      n=v===1?2:aw?6:4;
      for(i=n-1;i>=0;i--){
        s=i%2?1:-1; j=i>>1; k=v===1?rise:Math.pow(.5+.5*sin((aw?42:29)*f+3.8*i),2);
        x=s*(v===1?8+7*k+6*release:24-14*k); b=y+6-10*k+(v===1?0:8*j-6);
        D.line(g,s*(v===1?8:25),y+9*j+5,x,b,3,C,.7);
        fist(x,b,-s*(v===1?.5:1.1),v===1?.64+.56*k+.42*release:.61+.18*k,s);
      }
    }
    if(v===3||v===0){
      for(s=-1;s<=1;s+=2){
        x=s*(1-rise)*9; shape(C,L,1,x,y-7,x+s*7,y-2,x,y+7);
      }
    }
    blessing(0,y+1,.9,v===1);
  }else if(p.mode==='resonance'){
    // 활을 긋는 소리와 맥박, 두드리는 소리의 마디를 달리한다.
    y=-5-10*rise; w=6+15*rise+5*release;
    if(v===1){
      for(i=-1;i<=1;i++)curve(-w,y+4*i,0,y+8*sin(14*f+i),w,y+4*i,1.4,i?C:L,1);
      x=w*.66*sin((aw?18:10)*f); D.line(g,x+5,y-12,x-5,y+9,2,L,1);
      leaf(x-6,y+11,1.3,.7,C);
    }else if(v===2){
      k=4+10*Math.pow(abs(sin((aw?14:9)*f)),4);
      pose(-w,y,0,w/20,k/10);
      g.beginPath();g.moveTo(0,0);
      for(i=0;i<2;i++){x=i*20;g.lineTo(x+5,0);g.lineTo(x+8,-10);g.lineTo(x+12,7);g.lineTo(x+15,0);g.lineTo(x+20,0);}
      paint(null,1,C,3.5);paint(null,1,L,1.2);g.restore();
    }else if(v===4){
      k=abs(cos((aw?10:5)*f)); pose(10,y+4,1.05-k*1.3,1,1);
      D.line(g,0,5,0,-15,3,C,1);shape(C,L,1,-8,-18,8,-18,8,-10,-8,-10);g.restore();
      for(s=-1;s<=1;s+=2)D.spark(g,s*(7+9*k),y-4*k,4*(1-k),L,1);
    }else for(s=-1;s<=1;s+=2){
      if(v===3)fist(11*s,y-8*release,-s*.77,.84,s);
      for(i=0;i<(aw?3:2);i++){
        x=s*(w-6*i);curve(x,y-8,x+s*8,y,x,y+8,2,i?C:L,1);
      }
    }
    blessing(0,y-7*release,1+release*.3,true);
  }else if(p.mode==='heart'){
    // 리본을 잡아당기거나 실밥을 꿰면서 양쪽을 하나로 잇는다.
    y=-7-9*rise-5*release;
    for(s=-1;s<=1;s+=2){
      x=s*(9*(1-rise)+(v===1?6*release:0));
      pose(x,y,s*(1-rise+release*.25),s,1);
      if(v===0)shape(L,C,1,7,0,16+6*release,-7,14,0,16+6*release,6);
      if(v===1)leaf(4,1,.8+release,.91,L);
      g.beginPath();g.moveTo(0,-4);g.bezierCurveTo(5,-15,20,-3,0,10);paint(C,.94,L,1);
      if(v===2)for(i=0;i<3;i++)D.line(g,1,4*i-4,6-i,4*i-7,1.3,ink,sat(h*3-i));
      g.restore();
    }
    if(v===2){
      x=19*(1-rise)-10*release; b=y-17*open;
      curve(0,y,12,y-16,x,b,1.3,L,1); D.line(g,x,b,x-6,b-4,1.5,L,1);
    }
    if(v===1)shield(0,y,.78);else blessing(0,y,.8+release*.36,false);
  }else if(p.mode==='gate'){
    // 열린 문 틈새에서 빛이 쏟아지고 관측창 위로는 두 번째 별길이 열린다.
    y=-7-10*rise; w=3+9*open;
    if(v===0){
      shape(C,L,.93,-10,1,-5,y+1,-7,y-4,7,y-4,5,y+1,10,1);
      for(i=0;i<3;i++)D.line(g,-6-i,y+4+i*4,6+i,y+4+i*4,1,L,.75);
      for(i=0;i<(aw?2:1);i++){
        a=pi*(f+i);x=cos(a)*19;b=y-9-7*sin(a);
        curve(-x,y-8,0,b-4,x,b,1.5,C,.89);D.spark(g,x,b,5,L,1);
      }
    }else{
      for(s=-1;s<=1;s+=2){
        x=s*w;shape(C,L,.86,0,y-7,x,y-10,x,y+9,0,y+6);
        D.line(g,x,y-10,x,y+9,2,L,1);
        if(aw)shield(x*(1+release*.55),y-10*release,.69);
      }
      blessing(0,y,.6+.65*open,false);
    }
  }
  g.restore();
});
})(DS.direction);
