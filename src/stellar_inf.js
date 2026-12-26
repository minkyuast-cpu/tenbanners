(function (A) {
'use strict';
// 보병. 미리 휘두르는 칼과 땅의 흔적은 마지막 타격을 기준으로 시간을 나눈다.
A.register('inf', {
  kimyusin:      ['ridge',   'spike',   '#17949a','#ffec96',0],
  jeanne:        ['mantle',  'feather', '#ef991d','#fffed9',0],
  musashi:       ['shear',   'blade',   '#384d86','#dcfaff',0],
  gyebaek:       ['wheel',   'blade',   '#c52235','#ffce7a',1],
  liubei:        ['mantle',  'leaf',    '#26b678','#fff890',1],
  caesar:        ['rush',    'arrow',   '#e18923','#fff4af',0],
  tanjiro:       ['wheel',   'flame',   '#f14623','#ffe469',0],
  jonsnow:       ['ridge',   'prism',   '#487de6','#b4ffff',4],
  arthur:        ['rush',    'halo',    '#5092fa','#ffeb8a',6],
  cheokjungyeong:['rush',    'blade',   '#258abb','#fef2ce',3],
  seongdol:      ['ridge',   'ward',    '#b78252','#ffdd83',1],
  soro:          ['wheel',   'blade',   '#15a467','#c3ffae',2],
  stibu:         ['rebound', 'ward',    '#3270d5','#e4ffff',0],
  gandal:        ['veil',    'blade',   '#16b292','#beffe7',1],
  bucky:         ['rush',    'claw',    '#6476a5','#c9f5ff',1],
  redg:          ['rush',    'ward',    '#cf303d','#ffde9f',2],
  wolvie:        ['shear',   'claw',    '#bc6214','#fff1ab',1],
  mihawk:        ['shear',   'blade',   '#271544','#92ffc6',2],
  trunks:        ['rebound', 'flame',   '#ff6721','#fff77c',1],
  himmel:        ['fall',    'blade',   '#488fef','#fff8bf',0],
  ichigo:        ['shear',   'spike',   '#341033','#ff6458',3],
  giyu:          ['wheel',   'tide',    '#1678f3','#b1ffff',3],
  rengoku:       ['wheel',   'flame',   '#eb3318','#ffcf4b',4],
  junghyuk:      ['fall',    'star',    '#5535ca','#d4fbff',1],
  igris:         ['ridge',   'blade',   '#8b1e67','#ff8e7a',2],
  hooni:         ['rebound', 'prism',   '#f28613','#fff59a',3],
  batman:        ['veil',    'feather', '#292155','#9e9eff',0],
  wonder:        ['rebound', 'chime',   '#d57925','#fffacc',2],
  gimli:         ['ridge',   'scale',   '#b94a23','#ffbd62',3],
  shanks:        ['fall',    'rune',    '#a80e3b','#ff9674',3],
  sasuke:        ['fall',    'prism',   '#743feb','#c4ffff',2],
  yoriichi:      ['wheel',   'halo',    '#e64a1c','#fff993',5],
  yuta:          ['shear',   'claw',    '#9835c8','#ffcbf7',5],
  chahaein:      ['wheel',   'petal',   '#e75d98','#fff2a3',6],
  luke:          ['rush',    'blade',   '#15c994','#ddffce',5],
  boromir:       ['mantle',  'chime',   '#6085ce','#fff8d5',2],
  brienne:       ['mantle',  'ward',    '#267eb5','#ccfbff',3],
  gamora:        ['shear',   'blade',   '#6c349c','#a7ff87',4],
  puss:          ['rush',    'feather', '#e66218','#ffeb99',4]
}, function(g,p,f,x,y,D) {
  var pi=Math.PI, tau=2*pi, C=Math.cos, S=Math.sin, sat=D.sat;
  var v=p.v, h=p.hue, l=p.light, t=f/p.hit, u=sat(t), z=sat((f-p.hit)/(1-p.hit));
  var out=1-(1-z)*(1-z)*(1-z), impact=sat(1-Math.abs(f-p.hit)*7), pull=sat((u-.76)/.24);
  var i,n,j,s,a,b,r,w,q,k,xx,yy,dx,dy,al;
  function gem(px,py,size,angle,spin,opacity) {
    if (opacity>0) D.gem(g,p.model,px,py,size,angle,spin,h,l,opacity);
  }
  // 가느다란 끝과 두꺼운 등을 따로 잡아 칼자국과 자락의 곡률을 바꾼다.
  function arc(x0,y0,mx,my,x1,y1,bx,by,alpha) {
    if (alpha<=0) return;
    g.save(); g.globalAlpha*=alpha;
    g.beginPath(); g.moveTo(x0,y0); g.quadraticCurveTo(mx,my,x1,y1);
    g.quadraticCurveTo(mx+bx,my+by,x0,y0); g.closePath();
    g.fillStyle=h; g.fill(); g.strokeStyle=l; g.lineWidth=.65; g.stroke();
    g.restore();
  }
  g.save(); g.translate(x,y);
  switch (p.mode) {
    case 'ridge':
      // 봉우리 셋과 마주 선 여섯 칼은 길을 따라 솟는다. 성벽과 얼음은 발밑에서 벌어진다.
      if (v===0 || v===2) g.rotate(p.angle);
      n=v===0 ? 3 : 6;
      for (i=0;i<n;i++) {
        j=i%3; s=i<3 ? -1 : 1;
        q=v===4 ? .16 : v===2 ? .30+.115*j : v===3 ? .41+.105*j : .30+.136*j;
        k=sat((u-q+.22)/.22); w=1-(1-k)*(1-k);
        if (v===0 || v===2) {
          a=v===0 ? -1.27 : s*(1.18+.23*pull);
          xx=(j-1)*17; yy=v===0 ? 9 : s*5;
        } else {
          a=i*tau/6+(v===4 ? .52 : v===3 ? -.26 : 0);
          xx=C(a)*(9+5*out); yy=S(a)*(v===3 ? 4 : 9)+5;
        }
        r=(v===0 ? 22+8*(j%2) : v===1 ? 12 : v===3 ? 18 : 16)*w;
        r+=8*out+2*impact;
        dx=xx+C(a)*r; dy=yy+S(a)*r;
        al=(.24+.68*k)*(1-.7*z);
        b=v===3 ? 3.8*s : 0;
        arc(xx-4*S(a),yy+4*C(a),2*dx-xx+b,2*dy-yy,xx+4*S(a),yy-4*C(a),-C(a)*r,-S(a)*r,al*.6);
        D.line(g,xx,yy,dx,dy,.85,l,al);
        gem(dx,dy,4.5+2.5*w+impact,a+s*out*.7,i*.17+z+u*.36,al);
        if (v===1) D.line(g,dx,dy,14*C(a+pi/3),5+14*S(a+pi/3),1.7,l,.65*k);
        else D.spark(g,dx-4*S(a),dy+4*C(a),1.3+2*impact,l,al);
      }
      if (v===0 || v===2) {
        xx=-37+45*pull+27*out;
        arc(-38,4,xx-12,-6,xx,0,0,8,pull*(1-z));
        gem(xx,0,10,0,pull+z,pull*(1-z));
      } else if (v===3) {
        for (i=-1;i<=1;i+=2) {
          D.line(g,0,5,i*12,12,1.7,l,al);
          D.line(g,i*12,12,i*17,6,1.6,h,al);
          D.line(g,i*17,6,i*(21+15*pull),9,1.3,l,al);
        }
      } else D.ring(g,0,4,11+19*u+10*out,.9+impact,h,.65*u*(1-z));
      break;
    case 'mantle':
      // 빛이 양옆으로 펼쳐져 아군을 감싼 뒤, 끝에 맺힌 조각만 위로 떠오른다.
      n=v===1 ? 4 : 6;
      for (i=0;i<n;i++) {
        s=i%2 ? 1 : -1; j=(i/2)|0;
        q=sat((t-.13*j)/.75); k=S(q*pi*.5);
        w=3*S(tau*f+1.2*j);
        xx=s*(7+(24-4*j)*k+4*out);
        yy=v===0 ? -18+9*j+w : v===1 ? 3-19*j+w : v===2 ? -13+13*j : -12+11*j;
        yy=yy*k-8*z;
        if (v===1) xx*=1-.48*j;
        if (v===2) xx*=.55+.45*S(q*pi*.5);
        if (v===3) { xx=s*(14+5*j+5*out)*k; yy+=10*(1-k); }
        b=v===2 ? 13 : v===3 ? -9 : 3+w;
        arc(s*4,7-j*5,s*(8+12*k),yy+b,xx,yy,s*(v===3 ? 15 : 5),-11*k,.65*k*(1-z));
        gem(xx,yy,4+2.5*k+impact,s*1.1-.9+.32*j+w*.07,i*.17+f*.8,.85*q);
        D.spark(g,xx-s*3,yy-5-4*z,1.6+impact,l,q);
      }
      if (v===2) {
        for (i=0;i<3;i++) D.ring(g,0,-2,9+20*sat((t-i*.19)*1.27)+9*out-i*4,.9,l,.64*sat(t*3-i*.5)*(1-z));
      } else {
        arc(-22*u,4,0,-48*u,22*u,4,0,-7,(.4+.4*impact)*u*(1-z));
        gem(0,-8-20*u-5*z,6+3*u,-pi*.5,.4+f,u);
      }
      break;
    case 'shear':
      // 1차 궤적은 실제 연타 시각에서 벌어진다. 끝 베기는 양쪽 끝에서 마주친다.
      n=[1,6,8,4,0,3][v];
      q=[.429,.296,.313,.361,0,.323][v];
      k=[0,.0704,.0563,.096,0,.129][v];
      g.rotate(p.angle+(v===4 ? -.63 : v===3 ? 0 : .19));
      for (i=0;i<n;i++) {
        j=t-q-k*i;
        if (j<-.1 || j>.19) continue;
        s=i%2 ? 1 : -1;
        a=v===3 ? s*.22 : v===2 ? -.55+i*.16 : v===5 ? tau*i/3 : s*.76;
        al=sat(1-Math.abs(j-.02)*6);
        xx=j*120;
        g.save(); g.rotate(a);
        arc(xx-19,-14,xx+19,0,xx-19,14,-12,1,.77*al);
        D.spark(g,xx,0,2.6,l,al);
        g.restore();
      }
      n=v===1 ? 6 : v===5 ? 3 : 2;
      for (i=0;i<n;i++) {
        s=i%2 ? -1 : 1;
        a=v===5 ? i*tau/3+u*1.4 : v===1 ? s*.74 : v===3 ? s*pi*.5 : v===2 ? s*.24 : s*.87;
        if (v===4) a=i*pi;
        g.save(); g.rotate(a);
        j=v===1 ? ((i/2)|0)-1 : 0;
        xx=-28+8*u+20*pull+23*out; yy=j*5;
        w=v===1 ? 11 : v===2 ? 29 : 20;
        r=v===3 ? 26 : v===4 ? 4 : 16;
        al=(.52+.48*pull)*(1-.58*z);
        arc(xx-r,yy-w,xx+r,yy,xx-r,yy+w,-(5+7*pull),0,al);
        gem(xx,yy,4+3*u+2*impact,1.1*s,.2*i+u*.56+z,al);
        if (v!==1 || j===0) D.spark(g,xx-r*.45,yy+s*w*.7,1.6+1.6*impact,l,al);
        g.restore();
      }
      break;
    case 'rush':
      // 돌진이 지나간 양쪽에 서로 다른 빛줄기가 뒤늦게 흩어진다.
      g.rotate(p.angle);
      r=Math.min(62,Math.max(25,Math.sqrt(p.dx*p.dx+p.dy*p.dy)));
      xx=-r*(1-u*u)+28*out;
      yy=v===3 ? -20*S(u*pi) : v===4 ? 8*S(2*u*pi) : 0;
      n=v===2 ? 4 : v===4 ? 6 : 2;
      for (i=0;i<n;i++) {
        s=i%2 ? 1 : -1; j=(i/2)|0;
        q=v===5 || v===6 ? S(pi*u*1.5) : 1;
        b=v===0 ? 17 : v===1 ? 9 : v===2 ? 8+9*j : v===4 ? 6+j*4 : 14;
        dx=xx-6-j*6; dy=yy+s*(q*b*(1-.35*pull)+out*(17-j*3));
        if (v===1) { dx+=s*7; dy+=s*6*pull; }
        if (v===5) { dx+=s*12*q; dy+=s*3*pull; }
        arc(dx-23,dy+s*4,dx-9,dy-s*7*q,xx,yy,0,s*(6+3*u),.77*(1-z));
        gem(dx,dy,4.8+1.8*impact,-s*q*.55,i*.15+f,.88*(1-z*.6));
        D.line(g,dx-16,dy+s*5,dx-2,dy+s*2,.9,l,.8*(1-z));
      }
      arc(-r,0,xx-16,yy-3,xx+7,yy,0,6+4*impact,.84*u*(1-z));
      gem(xx,yy,7+3*impact,0,1.4*f,.86);
      if (v===4) {
        for (i=0;i<9;i++) D.spark(g,xx-4*i,yy+8*S(i*2+f*7),2-i*.14,l,.75);
      } else if (v===6 || v===2 || v===3) D.ring(g,xx*.43,yy,6+10*u+15*out,1.2+impact,l,.67*u*(1-z));
      else D.glow(g,xx,yy,10+4*impact,h,.42);
      break;
    case 'wheel':
      // 각각 다른 회전 반경을 쓰고 마지막에 세 칼은 평행으로, 꽃잎은 방사형으로 풀린다.
      n=[3,1,3,4,3,6,5][v];
      g.rotate(p.angle);
      for (i=0;i<n;i++) {
        a=tau*(i/n+u*(v===5 ? 1 : v===2 ? 1.66 : .83)+z*.26);
        r=v===3 ? 9+16*u-i*2 : v===6 ? 14+7*pull+4*S(5*a+5*u) : v===1 ? 24 : 17+4*S(u*9);
        r+=11*out-6*pull;
        xx=r*C(a); yy=r*S(a);
        b=v===2 ? pull : v===4 ? pull*(1-z) : 0;
        xx+=b*(30*out-xx);
        yy+=b*((i-1)*(v===2 ? 6 : 8)-yy);
        q=v===1 ? 2.3 : v===3 ? 1.6 : v===5 ? .85 : v===6 ? .42 : 1.1;
        dx=(r-5)*C(a-q); dy=(r-5)*S(a-q);
        if (v===6) { dx=5*C(a); dy=5*S(a); }
        k=(r+6)*(1-b);
        arc(dx*(1-b)-29*b,dy*(1-b)+b*yy,k*C(a-q*.5)-11*b,k*S(a-q*.5)+b*yy,xx,yy,-9*C(a),-9*S(a)-4*b,.8*(1-.75*z));
        w=v===3 ? 9-i*1.6 : v===1 ? 10 : 6;
        gem(xx,yy,w+1.7*impact,(a+pi*.5)*(1-b),f*1.4+i*.21,.94-.52*z);
        D.spark(g,dx,dy,1.6+impact,l,.86*(1-b));
        if (v===5) D.line(g,xx,yy,xx+6*C(a+.23),yy+6*S(a+.23),1.5,l,.9);
      }
      if (v===1 || v===3 || v===0) {
        D.ring(g,0,0,10+11*u+14*out,1.4,h,.6*u*(1-z));
        arc(-29*pull,7,1,-13,30*pull,-3,0,9,impact);
      }
      break;
    case 'fall':
      // 서로 떨어진 빛이 내려와 한 점으로 모인다. 낙뢰의 두 번째 가지는 역방향이다.
      n=v===2 ? 2 : v===1 ? 3 : 4;
      for (i=0;i<n;i++) {
        j=i-(n-1)*.5;
        q=v===0 ? .301+.108*i : v===1 ? .326+.163*i : v===2 ? .428+.572*i : .36+.093*i;
        k=sat(1-Math.abs(t-q)*5);
        xx=j*(v===2 ? 26 : 14)*(1-.52*pull);
        yy=-32+5*S(f*5+i)+17*k+18*pull+out*8;
        if (v===2) yy+=k*(1-pull)*11;
        a=v===3 ? pi*.5+j*.23 : pi*.5;
        if (v===2 || v===3) {
          s=i%2 ? 1 : -1;
          dx=xx-6*s; dy=yy-6;
          D.line(g,xx+6*s,-40,dx,dy,2.1,h,.66);
          D.line(g,dx,dy,xx+4*s,yy-8,2.4,l,.75);
          D.line(g,xx+4*s,yy-8,xx,yy,1.4,l,.9);
          D.line(g,dx,dy,dx-9*s,dy+8,1,h,.85);
        } else arc(xx-6*j,-39,xx-4*j,yy-6,xx,yy,6,0,.78*(1-z));
        gem(xx,yy,5+3*k,a,i*.13+f,.9-.6*z);
        D.spark(g,xx,yy+4,1.4+2*k,l,.9);
      }
      yy=-33+24*pull*pull+out*12;
      arc(-6,-39,0,yy-12,0,yy+10,10,0,pull*(1-z));
      gem(0,yy,7+5*pull,pi*.5,f,pull*(1-z));
      if (z>0) D.ring(g,0,2,7+28*out,1.7,l,.76*(1-z));
      break;
    case 'rebound':
      // 옆으로 튕기는 물체, 구르는 불길, 맞부딪치는 두 파동, 사방으로 날아가는 불씨.
      g.rotate(p.angle);
      n=v===2 ? 2 : v===3 ? 5 : 1;
      for (i=0;i<n;i++) {
        s=i ? -1 : 1;
        a=v===3 ? i*tau/n : 0;
        g.save(); g.rotate(a);
        q=v===0 ? (u-.24)*pi/.099 : v===1 ? (u-.4375)*pi/.1 : v===2 ? (u-.352)*pi/.099 : pi*u;
        if (v!==3) q=Math.max(-pi*.5,Math.min((v===0 ? 3.5 : 2.5)*pi,q));
        k=1-pull;
        xx=v===3 ? 9+17*(1-u)+25*out : -39*(1-u)+24*out;
        yy=v===0 ? 14*S(q)*k : v===1 ? -9*Math.abs(S(q))*k : v===2 ? s*(3+13*Math.abs(S(q))*k+14*out) : 0;
        if (v===0) xx+=8*C(q)*k;
        w=v===3 ? 9+8*pull-30*out : -21-12*pull;
        arc(xx+w,yy-7,xx+w*.5,yy+8*C(q)*k,xx,yy,0,8,.76*(1-z));
        D.line(g,xx+w,yy+4,xx,yy,1.1,l,.74);
        gem(xx,yy,(v===3 ? 5 : 8)+2*impact,a+tau*f,f*2+i*.21,.92-.42*z);
        D.spark(g,xx+w*.7,yy-3,1.8+impact,l,.8);
        if (v!==3) {
          D.ring(g,xx,yy,8+3*C(q)*k+12*out+8*impact,1.2,l,.72*(1-z));
          D.glow(g,xx,yy,12+6*impact,h,.47);
        }
        g.restore();
      }
      break;
    case 'veil':
      // 끌려오던 꼬리가 갑자기 방향을 바꿔 걷힌다.
      n=v ? 3 : 4;
      for (i=0;i<n;i++) {
        s=i%2 ? 1 : -1;
        q=sat((t-.09*i)*1.42);
        a=(v ? .33 : .344)+(v ? .12 : .094)*i;
        k=sat(1-Math.abs(t-a)*5);
        xx=s*(33-21*q-6*pull+19*out);
        yy=(i-(n-1)*.5)*10-13*S(q*pi)+6*k-12*z;
        w=s*(8+8*S(i+5*f));
        arc(xx+w,-26+i*6,xx-2*w,yy-24,xx,yy,s*15,7,.77*(1-z));
        arc(xx+w,yy-12,xx+s*9,yy+8,xx,yy,-s*7,-5,.68*(1-z));
        gem(xx,yy,5+3*k,pi*.5+s*(.76-out*2),.16*i+f,.9-.6*z);
        D.spark(g,xx+s*5,yy+5,1.4+impact,l,.8);
      }
      if (v===1) {
        arc(-33,8,0,-23,33,-7,0,15,pull*(1-z));
        gem(-33+53*pull+11*out,-9,10,-.24,f,pull*(1-z));
      } else arc(-32,0,0,31*u,32,0,0,-13,pull*(1-z));
      break;
  }
  g.restore();
});

})(DS.stellar);
