(function (A) {
'use strict';
// 승려. 마지막 일격에 기를 모았다가 타격의 방향과 범위에 따라 풀어 준다.
A.register('cle', {
  sunwukong:  ['echo',    'flame',  '#eb7027','#fff99a',0],
  seosan:     ['resound', 'ward',   '#16a184','#fffaaf',0],
  wusong:     ['torrent', 'prism',  '#df8c14','#fff7bf',0],
  samyeong:   ['gyre',    'ward',   '#3581bb','#e8ffe0',0],
  luffy:      ['torrent', 'flame',  '#e8321a','#ffd94f',1],
  naruto:     ['echo',    'tide',   '#278bf1','#c7fff8',1],
  brucelee:   ['torrent', 'spike',  '#cc671c','#fffa60',2],
  choibaedal: ['scar',    'spike',  '#05b491','#c0fff5',0],
  ali:        ['torrent', 'halo',   '#e2922a','#fffdd4',3],
  kenshiro:   ['scar',    'prism',  '#341736','#ff4960',1],
  bitna:      ['resound', 'chime',  '#dd8725','#fff780',1],
  sanji:      ['gyre',    'flame',  '#ff5312','#fff690',1],
  pito:       ['snare',   'spike',  '#2c76da','#fff3a2',0],
  saita:      ['plunge',  'tide',   '#66b0d9','#fffee4',0],
  shangchi:   ['gyre',    'halo',   '#317cdb','#ffdd72',2],
  beast:      ['plunge',  'claw',   '#4b5acb','#8efff7',1],
  kurt:       ['echo',    'flame',  '#6636b5','#f5b5ff',2],
  allmight:   ['plunge',  'star',   '#ef8424','#fffbaa',2],
  jotaro:     ['echo',    'star',   '#6d43c5','#f4f2a6',3],
  rocklee:    ['bloom',   'petal',  '#0c9d66','#fff0c0',0],
  akaza:      ['bloom',   'prism',  '#238de4','#ccffff',1],
  nezuko:     ['gyre',    'flame',  '#f13583','#ffd1ea',3],
  yor:        ['bloom',   'petal',  '#c91443','#ffbd98',2],
  mori:       ['plunge',  'tide',   '#1377c7','#acffee',3],
  hyungseok:  ['echo',    'blade',  '#495376','#f3faff',4],
  ttochi:     ['gyre',    'star',   '#ed5485','#fff078',4],
  po:         ['resound', 'leaf',   '#60aa35','#fffba9',2],
  tailung:    ['bloom',   'claw',   '#335885','#a6faff',3],
  elasti:     ['snare',   'halo',   '#df4a4c','#ffde99',1],
  sakura:     ['scar',    'petal',  '#df589e','#fff1ea',2],
  neji:       ['torrent', 'rune',   '#278f95','#c3fffa',4],
  tigress:    ['torrent', 'claw',   '#b94b25','#ffe79e',5],
  shifu:      ['torrent', 'leaf',   '#468a49','#fff0a5',6],
  tien:       ['echo',    'rune',   '#dd9a19','#fffcc9',5],
  widow:      ['snare',   'blade',  '#94203e','#ff9b81',2],
  ran:        ['gyre',    'spike',  '#9763db','#ffe8ff',5],
  garou:      ['scar',    'tide',   '#26244a','#6df2ff',3],
  daewi:      ['resound', 'tide',   '#1878c9','#98fff3',3],
  gyomei:     ['torrent', 'scale',  '#9c2e25','#ffb643',7]
}, function(g,p,f,x,y,D) {
  var pi=Math.PI, tau=2*pi, C=Math.cos, S=Math.sin, sat=D.sat;
  var v=p.v, h=p.hue, l=p.light, t=f/p.hit, u=sat(t), z=sat((f-p.hit)/(1-p.hit));
  var out=z*(2-z), drive=sat((u-.65)/.35), hit=sat(1-Math.abs(f-p.hit)*8);
  var i,n,j,a,b,q,w,k,r,s,px,py,tx,ty,al,beats;
  function gem(X,Y,size,angle,spin,opacity) {
    if (opacity>0) D.gem(g,p.model,X,Y,size,angle,spin,h,l,opacity);
  }
  // 곡선의 양 끝은 가늘게, 가운데는 힘을 받은 쪽으로 휜다.
  function bow(x0,y0,mx,my,x1,y1,bx,by,opacity) {
    if (opacity<=0) return;
    g.save(); g.globalAlpha*=opacity;
    g.beginPath(); g.moveTo(x0,y0); g.quadraticCurveTo(mx,my,x1,y1);
    g.quadraticCurveTo(mx+bx,my+by,x0,y0); g.closePath();
    g.fillStyle=h; g.fill(); g.strokeStyle=l; g.lineWidth=.65; g.stroke();
    g.restore();
  }
  function oval(X,Y,radius,height,thick,color,opacity) {
    if (opacity<=0) return;
    g.save(); g.translate(X,Y); g.scale(1,height);
    D.ring(g,0,0,radius,thick,color,opacity); g.restore();
  }
  g.save(); g.translate(x,y);
  switch (p.mode) {
    case 'echo':
      // 세 갈래 불씨, 다섯 갈래 회오리, 짧은 연기, 멈춘 별, 교차하는 잔상, 곧은 빛줄기.
      n=v===0 || v===2 ? 3 : 5;
      q=sat(u/.27); k=1-(1-q)*(1-q);
      w=v===3 ? Math.min(u,.40) : u;
      for (i=0;i<n;i++) {
        s=i%2 ? 1 : -1;
        b=v===2 ? sat((u-.27-i*.31)/.11) : drive*drive;
        a=i*tau/n-pi/2+(v===0 ? 2.3*w : v===1 ? 6*w+2*out :
          v===2 ? .7 : v===3 ? -4*w : v===4 ? s*.52*S(pi*w) : 0);
        r=8+(v===4 ? 25 : 22)*k*(1-b)+(v===5 ? 31 : 25)*out;
        px=C(a)*r; py=S(a)*r;
        tx=C(a-.68)*r; ty=S(a-.68)*r;
        al=v===2 ? .25+.75*sat(1-Math.abs(t-.27-i*.31)*4) : .84;
        if (v===2) {
          D.ring(g,C(a)*28,S(a)*28,4+10*b,2.4,h,.55*(1-b));
          D.glow(g,px,py,13,h,.6*al);
        } else if (v===5) {
          D.line(g,7*C(a),7*S(a),px,py,3.5,h,.7);
          D.line(g,7*C(a),7*S(a),px,py,1,l,.93);
        } else if (v===3) {
          D.line(g,px,py,C(a)*1.22*r,S(a)*1.22*r,1.3,l,.86);
        } else {
          if (v===4) { tx=-px*.75; ty=py*.75; }
          bow(tx,ty,px+ty*.32,py-tx*.32,px,py,-px*.36,-py*.36,.62);
        }
        gem(px,py,5.8+1.7*hit,a+pi*(1-out),w+i*.19+z,al);
        D.spark(g,px-3*S(a),py+3*C(a),1.7+hit,l,al);
      }
      if (v===3) D.ring(g,0,0,r,1.25,l,.75*(1-z));
      D.ring(g,0,0,8+34*out,2+hit,h,.8*(drive-z));
      break;
    case 'resound':
      // 종소리는 네 번 발밑을 지나고, 물결은 아래에서 위로 솟아오른다.
      beats=v===1 ? [.28,.427,.573,1] : v===0 ? [.44,.72,1] : v===2 ? [1] : [.34,.56,.78,1];
      b=0;
      for (i=0;i<beats.length;i++) {
        q=t-beats[i];
        if (q<0) continue;
        w=sat(q/(i===beats.length-1 ? (1-p.hit)/p.hit : .66));
        b+=S(q*14)*Math.exp(-q*5);
        r=6+35*w*(2-w); py=v===3 ? 12-29*w : 7;
        oval(0,py,r,.42,3.2-2*w,h,.87*(1-w));
        oval(0,py-1,r+1,.42,1.6,l,.9*(1-w));
      }
      px=v===1 ? b*7 : 0;
      py=-13-8*S(u*pi)-10*out+2*b;
      if (v===1) D.line(g,0,-35,px,py,1.4,l,.83);
      if (v===2) oval(0,6,32-24*u+24*out,.38,2,l,.8*(1-z));
      D.glow(g,px,py,16,h,.46);
      gem(px,py,10+2*hit,b*.38,f*.63,.96);
      for (i=0;i<6;i++) {
        a=i*tau/6+(v===2 ? u*3.6 : v===1 ? u*.45 : -u);
        r=(v===2 ? 29-18*u : 12+10*u)+13*out;
        tx=C(a)*r; ty=7+S(a)*r*.45;
        k=S(a+u*5)*3; w=v===3 ? 15+11*u+k : v===0 ? 12+4*u : 5;
        if (v===3 || v===0) {
          bow(tx,ty,tx+k*4,ty-w,tx+k,ty-w-4,6,-3,.5*(1-z));
        }
        py=ty-w-10*z;
        if (v!==1) gem(tx+k,py,4.4+hit,a+2*z,i*.16+f,.72*(1-.5*z));
        D.spark(g,tx+k,py-4,2+hit,l,.85);
      }
      break;
    case 'torrent':
      // 실제 연타 간격에 맞춰 앞 타격의 꼬리가 다음 타격을 받친다.
      beats=v===0 || v===5 ? [.25,.583,1] : v===1 || v===7 ? [.143,.357,.571,.786,1] :
        v===2 || v===6 ? [.133,.267,.4,.533,1] : v===3 ? [.632,.789,1] : [.45,.54,.63,.71,.79,.87,1];
      g.rotate(p.angle);
      n=beats.length;
      if (v===3 || v===4) {
        D.ring(g,-13,0,9+13*S(pi*u),2.5,h,.75*(1-drive));
        D.ring(g,-13,0,11+13*S(pi*u),.9,l,.8*(1-drive));
      }
      for (i=0;i<n;i++) {
        j=i===n-1; s=i%2 ? 1 : -1;
        q=t-beats[i];
        k=j ? .32 : v===4 ? .18 : .25;
        w=j ? out : sat(q/.31);
        if (q < -k || w>=1) continue;
        b=sat(1+q/k);
        a=j ? 0 : v===0 ? s*.43 : v===1 ? s*(.23+.18*i) :
          v===2 ? s*1.2 : v===3 ? s*.76 : v===4 ? i*tau/6 :
          v===5 ? s*1.04 : v===6 ? s*(1.5-.28*i) : s*1.54;
        r=-33+27*b*b+29*w;
        py=(j ? 0 : s*7)*S(b*pi);
        al=(.25+.72*b)*(1-.75*w);
        g.save(); g.rotate(a);
        tx=v===7 ? -4 : -29+16*w; ty=v===7 ? -s*26 : -py*.5;
        bow(tx,ty,(tx+r)*.5,py+(v===1 ? s*9 : -py*.5),r,py,0,s*(j ? 12 : 6),al*.81);
        if (v===5 || v===6) D.line(g,tx,ty+s*4,r,py+s*4,1,l,al);
        gem(r,py,j ? 9+2*hit : 5.6,0,i*.23+b*.52+w,al);
        D.spark(g,r+4,py,2.2+2*w,l,al);
        g.restore();
      }
      if (v===3 || v===4) gem(-20,0,8,0,u,.85*sat((.65-u)/.25));
      if (drive>0) {
        g.rotate(pi/2);
        oval(0,-19*out,10+18*out,.36,3+hit,h,drive*(1-z));
        oval(0,-19*out-2,10+18*out,.36,1.5,l,drive*(1-z));
      }
      break;
    case 'scar':
      // 미세한 균열이 압축되고 꺾인 틈으로 빛이 샌다. 어두운 두 계열은 여진을 늦춘다.
      n=v===2 ? 5 : 6;
      q=v===1 || v===3 ? sat((z-.28)/.72) : z;
      w=1-(1-q)*(1-q);
      for (i=0;i<n;i++) {
        s=i%2 ? -1 : 1;
        a=i*tau/n+p.angle+(v===3 ? -u*2.4+2*w : v===2 ? 1.4*u : .13*S(i+u*7));
        b=v===2 ? 6 : v===0 ? 11 : 4+4*S(u*pi*8+i);
        r=10+(22+3*C(3*i))*(1-drive)+25*w;
        px=C(a)*r; py=S(a)*r;
        tx=C(a)*(r-9)-s*b*S(a); ty=S(a)*(r-9)+s*b*C(a);
        k=v===3 ? 2.4 : v===1 ? 3.6 : 2;
        D.line(g,C(a)*6,S(a)*6,tx,ty,k+hit,h,.85);
        D.line(g,tx,ty,px,py,k+hit,h,.91);
        D.line(g,tx,ty,px,py,.9,l,.95);
        gem(px,py,4+2.5*hit,a+pi*(1-w),i*.12+f,.87);
        D.spark(g,tx,ty,1.7+2*hit,l,.85);
      }
      D.ring(g,0,0,8+31*w,1+2*hit,l,.85*drive*(1-z));
      if (v===1 || v===3) D.ring(g,0,0,11+25*out,2.3,h,.95*drive*(1-z));
      break;
    case 'plunge':
      // 옆에서 치고 솟은 뒤 수직 낙하. 수평으로 남는 바람은 두 갈래로 갈린다.
      if (v===0) g.rotate(p.angle);
      s=v===0 || C(p.angle)>=0 ? 1 : -1;
      q=v===0 ? u*u : sat(u/(v===3 ? .442 : .48));
      k=v===0 ? 0 : sat((u-(v===3 ? .442 : .48))/(v===3 ? .558 : .52));
      px=s*(-34+29*q+5*k+(v===0 ? 34*out : 0));
      py=v===0 ? 0 : -7-30*S(k*pi)+17*out;
      if (v===1) py-=15*S(pi*q);
      if (v===3) px+=s*17*S(k*pi);
      D.glow(g,px,py,12,h,.48);
      gem(px,py,9+2*hit,v===0 ? 0 : pi*(k-.52),u*1.6+z,.98-.55*z);
      for (i=0;i<6;i++) {
        j=Math.floor(i/2); b=i%2 ? 1 : -1;
        r=5+j*4+15*out;
        if (v===0) {
          tx=-28+13*j+25*out; ty=b*(r+4*out);
          bow(px-5,0,tx,b*(r+6),tx-10,ty,0,b*(7-j),.73*(1-z));
        } else {
          tx=b*(10+9*j+9*out); ty=5-j*5-11*S(out*pi);
          bow(px,py,tx*.45,py-12+3*j,tx,ty,b*(7-j),7,.68*(1-z));
        }
        gem(tx,ty,4+j*.65,Math.atan2(ty-py,tx-px),f+i*.16,.35+.56*drive);
        D.spark(g,tx+3*b,ty-4,1.6+hit,l,.81);
      }
      if (v===0) g.rotate(pi/2);
      oval(0,7,8+31*out,.41,2.6+hit,l,.9*drive*(1-z));
      break;
    case 'gyre':
      // 차올린 궤적을 반 바퀴 뒤까지 끌고 간다. 고리는 반대 방향으로 지나간다.
      n=v===2 || v===3 ? 2 : v===4 ? 5 : 3;
      for (i=0;i<n;i++) {
        s=v===2 && i ? -1 : 1;
        b=v===1 ? [.368,.632,1][i] : v===3 ? .5+i*.5 : v===2 ? .579+i*.421 :
          v===4 ? .36+i*.16 : [.273,.636,1][i];
        q=sat((u-b+.42)/.42);
        a=i*tau/n+s*(u*3.3+2.6*q+1.8*out);
        r=12+14*q+(v===4 ? 4*S(2*a) : 0)+9*out;
        k=v===5 ? .94 : v===4 ? .84 : .58;
        px=r*C(a); py=r*S(a)*k;
        tx=r*C(a-s*1.85); ty=r*S(a-s*1.85)*k;
        w=a-s*.92;
        al=.28+.62*q;
        g.save();
        if (v===2 || v===5) g.rotate((i-.5)*.7);
        bow(tx,ty,1.65*r*C(w),1.65*r*S(w)*k,px,py,-10*C(w),-10*S(w),al);
        gem(px,py,6+2*q+hit,a+s*pi/2,u*1.4+i*.1+out,al);
        D.spark(g,tx,ty,1.3+2*q,l,al);
        if (v===2) oval(0,0,r,k,1.1,l,.62);
        else D.line(g,tx,ty,tx*.79,ty*.79,1.45,l,al);
        g.restore();
      }
      if (v===0 || v===3) oval(0,5,10+19*drive+8*out,.55,2.4,h,.88*drive*(1-z));
      break;
    case 'bloom':
      // 꽃은 위로 피고, 가시는 네 박자에 안으로 찔렀다가 바깥으로 뻗는다.
      n=v===0 ? 6 : v===2 ? 5 : 4;
      for (i=0;i<n;i++) {
        a=i*tau/n-pi/2+(v===1 ? .34 : v===2 ? u*4.8 : v===0 ? u*2 : -u*2.6);
        q=v===1 ? [.476,.61,.743,1][i] : v===2 ? [.25,.367,.484,.602,1][i] :
          v===3 ? [.353,.518,.682,1][i] : .55+.07*i;
        k=sat(1-Math.abs(t-q)*6);
        r=18+10*S(u*pi)-6*k-5*drive+22*out;
        px=C(a)*r; py=S(a)*r*(v===0 ? .65 : 1)-(v===0 ? 9*out : 0);
        b=v===1 ? 0 : v===3 ? -9 : 7;
        tx=.6*px-S(a)*b; ty=.6*py+C(a)*b;
        bow(5*C(a),5*S(a),tx,ty,px,py,S(a)*14,-C(a)*14,.77);
        gem(px,py,5+3*k+1.8*out,a+pi*(1-out),u+i*.23+.7*out,.92);
        if (v===1 || v===3) D.line(g,tx,ty,px+7*C(a),py+7*S(a),1.4,l,.86);
        D.spark(g,px-4*S(a),py+4*C(a),1.5+2*k,l,.87);
      }
      D.ring(g,0,0,8+26*out,1.7,l,.7*drive*(1-z));
      break;
    case 'snare':
      // 조여 드는 다섯 가닥의 탄성, 바깥으로 튀는 파동, 양쪽에서 엇갈리는 실.
      n=v===1 ? 5 : 6;
      for (i=0;i<n;i++) {
        s=i%2 ? 1 : -1;
        a=i*tau/n+(v===2 ? s*u*1.4 : v===1 ? u*1.6 : -.5);
        q=S(3*pi*u+i); k=sat((u-.06*i)*2);
        r=12+(19+4*q)*k*(1-drive)+23*out;
        px=C(a)*r; py=S(a)*r;
        b=v===1 ? 17*q : v===0 ? 6*s : 0;
        tx=px*.62-b*S(a); ty=py*.62+b*C(a);
        if (v===2) {
          D.line(g,-px,-py,px,py,1.9,h,.7);
          D.line(g,px,py,px*.38,py*.38,.85,l,.89);
        } else if (v===0) {
          D.line(g,C(a)*7,S(a)*7,tx,ty,1.7,h,.88);
          D.line(g,tx,ty,px,py,1.2,l,.92);
          D.line(g,px,py,px-4*C(a+.85),py-4*S(a+.85),1.2,l,.92);
        } else bow(6*C(a),6*S(a),tx,ty,px,py,-9*S(a),9*C(a),.78);
        gem(px,py,5+hit*2,a+v*pi/2,u*.67+i*.14+out,.88);
        D.spark(g,px+4*C(a),py+4*S(a),1.7+hit,l,.87);
      }
      D.ring(g,0,0,8+33*out,1.35,l,.92*drive*(1-z));
      break;
  }
  g.restore();
});

})(DS.stellar);
