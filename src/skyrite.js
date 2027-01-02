// 확정된 승계의 즉위식. 천마 도전 창에서도 현재 주인의 의식을 볼 수 있다. 다른 들판의 전투 시계나 천마 정산은 기다리지 않는다.
(function (D) {
'use strict';
var sin = Math.sin, pi = Math.PI, round = Math.round;
var beats = [0,1.35,2.55,3.85,5.12];
var active = false, busy = D.cineBusy;
D.cineBusy = function () { return active || !!(busy && busy()); };
var gold = '#ffd28d', white = '#fff4d8';
function sat(x) { return Math.min(1,Math.max(0,x)); }
function polygon(g,c,p) {
  g.beginPath(); g.moveTo(p[0],p[1]);
  for (var i=2; i<p.length; i+=2) g.lineTo(p[i],p[i+1]);
  g.fillStyle = c; g.closePath(); g.fill();
}
function glow(g,x,y,r,col) {
  var a = g.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,col); a.addColorStop(1,col.slice(0,7)+'00');
  g.fillStyle = a; g.fillRect(x-r,y-r,2*r,2*r);
}
function shade(g,y,h) {
  var a = g.createLinearGradient(0,y,0,y+h);
  a.addColorStop(0,'#0c031000'); a.addColorStop(.36,'#0c0310dd');
  a.addColorStop(.64,'#0c0310ed'); a.addColorStop(1,'#0c031000');
  g.fillStyle = a; g.fillRect(0,y,390,h);
}
function dais(g,t) {
  var z = sat((t-3.83)*4), i, w, y;
  g.save(); g.translate(195,364);
  for (i=5; i>=0; i--) {
    w = 66 + i*5; y = i*7;
    polygon(g,'#1c0d21',[-w,y,w,y,w-14,y+9,0,y+14,14-w,y+9]);
    polygon(g,i ? '#612439' : '#aa4150',[-w,y,0,y+6,w,y,w,y+2,0,y+8,-w,y+2]);
    polygon(g,z && !i ? '#ffe291' : '#f07f58',[-w,y,0,y+6,w,y,0,y+7]);
  }
  polygon(g,'#5c2033',[-66,0,-48,-7,48,-7,66,0,0,6]);
  g.fillStyle = '#170c1b'; g.beginPath(); g.ellipse(0,-2,42,5,0,0,2*pi); g.fill();
  // 양쪽 난간을 타고 단 위로 옮겨 붙는 불씨
  for (i=-1; i<=1; i+=2) {
    g.save(); g.scale(i,1);
    polygon(g,'#290e21',[58,0,66,-3,100,33,92,42,52,6]);
    polygon(g,'#e88b5b',[58,0,66,-3,100,33,91,36]);
    polygon(g,'#9e3341',[61,1,66,-2,98,33,92,35]);
    for (var j=0; j<3; j++) {
      var p = 1-((t*.9+j/3)%1);
      glow(g,62+32*p,33*p,12,'#ff701977');
      g.fillStyle = '#ffeb9a'; g.fillRect(round(62+32*p),round(33*p)-1,2,2);
    }
    g.restore();
  }
  g.restore();
}
// 전대 천마의 옷자락이 밑에서부터 타 들어가 검은 해에 빨려 든다.
function ashes(g,t,past) {
  var q = sat((t-.18)/.97);
  g.save(); g.translate(195,367);
  g.imageSmoothingEnabled = D.ART !== 'pixel';
  for (var i=0; i<40; i++) {
    var z = sat(2.5*q-(39-i)*.035), a = i*13.6, x = sin(a)*z*(1-z)*32;
    if (z>=1) continue;
    g.globalAlpha = 1-z;
    g.drawImage(past,0,i*4,160,4,round(x-58*(1-z)),round(-116+i*2.9-z*(i*2.9+12)),116*(1-z),3);
    if (!z) continue;
    g.fillStyle = i%2 ? '#ffcd81' : '#fc5b30';
    g.fillRect(round(x+Math.cos(a)*40*(1-z)),round(-116+i*2.9-z*(i*2.9+18)),2,5);
  }
  g.restore();
}
function rise(g,t,body,mask,force) {
  var q = sat((t-3.85)*3.5), surge = 1-sat((t-3.85)/.78), i;
  var h = round(102+18*sat(t/3.85)+q*(12+surge*15));
  if (force != null) h += round(13+force*7);
  g.save(); g.translate(195,364);
  g.globalCompositeOperation = 'lighter';
  // 발끝에서 갈라진 기운이 두 번 감기고 마지막 함성에 위로 터진다.
  for (i=0; i<10; i++) {
    var d = (i%2)*2-1, p = (i*.37+t*.68)%1, x = d*(38+30*p+q*8);
    var y = -p*(80+70*q), v = sin(i+t*3)*12;
    g.globalAlpha = sin(pi*p)*(.44+q*.45);
    polygon(g,i%3 ? '#cc363c' : '#fb943f',[d*25,0,x+v,y*.67,x+d*5,y,x+v-d*7,y*.67]);
  }
  if (q) {
    g.globalAlpha = q;
    glow(g,0,-52,112,'#fa451275'); glow(g,0,-34,65,'#ffc65e9c');
    for (i=0; i<17; i++) {
      g.save(); g.rotate(i*2.4+.14*t);
      polygon(g,'#ffcc7745',[-2,-28,0,-(82+i*3+surge*80),3,-28]);
      g.restore();
    }
  }
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = sat((t-1.14)*3.5);
  g.imageSmoothingEnabled = D.ART !== 'pixel';
  g.drawImage(body,-round(h/2),4-h,h,h);
  if (q<1) { g.globalAlpha *= (1-q)*.91; g.drawImage(mask,-round(h/2),4-h,h,h); }
  g.restore();
  for (i=0; i<62; i++) {
    var f = (i*.318+t*(.23+i%9*.013))%1;
    g.fillStyle = i%4 ? '#ff914c' : white;
    g.globalAlpha = sin(pi*f)*(.42+.56*q);
    g.fillRect(round(195+sin(i*21.8)* (80+110*f)+sin(f*6)*13),round(395-f*278),i%3 ? 1 : 2,2+i%3);
  }
  g.globalAlpha = 1;
}
// 천, 세, 느낌표의 붓끝. 중심선에 먹을 모았다가 오른쪽 위로 뺀다.
var strokes = [
  [[9,4,16,2,27,6,19,10],[0,14,31,9,34,14,20,17,17,22,33,32,26,36,14,27,7,34,-3,37,6,27,10,18,3,20],
   [27,19,38,17,39,2,47,4,44,40,37,42,38,24,30,26],[6,40,15,41,15,52,43,49,49,56,12,59,7,55]],
  [[9,6,18,9,15,23,25,37,20,43,12,30,4,42,-4,46,5,29],[19,20,27,18,28,5,35,7,33,51,26,54,27,25,21,27],[40,2,48,4,45,57,39,60,38,48]],
  [[3,3,16,0,6,42,1,44],[-1,50,6,48,9,54,4,59,-3,57]]
];
function cry(g,stage,dt) {
  var ids = stage===3 ? [0,0,1,2] : [0,1,2];
  var size = stage===3 ? 1.35 : 1.13, i;
  g.save(); g.translate(195,117);
  var s = size * (1+.18*(1-sat(dt*7)));
  g.scale(s,s); g.transform(1,-.065,-.1,1,0,0);
  g.translate(1-((ids.length-1)*55+13)/2,-30);
  var a = g.createLinearGradient(0,0,0,60);
  a.addColorStop(0,'#fffcec'); a.addColorStop(.51,'#ffeda5'); a.addColorStop(1,'#ff8c36');
  g.shadowBlur = 12; g.shadowColor = '#da1c09';
  for (i=0; i<ids.length; i++) {
    g.save(); g.translate(i*55,0);
    var v = strokes[ids[i]];
    for (var j=0; j<v.length; j++) polygon(g,a,v[j]);
    g.restore();
  }
  g.restore();
}
function line(g,text,y,size,col,max) {
  g.font = '700 '+size+'px "TB Title B","TB Body B",sans-serif';
  g.fillStyle = col; g.shadowColor = '#0b0210'; g.shadowBlur = 6;
  g.fillText(text,195,y,max||334); g.shadowBlur = 0;
}
function paint(g,t,stage,r,body,mask,still) {
  var dt = t-beats[stage], tt = still ? 6 : t;
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  D.skyCrowd.draw(g,t,still);
  dais(g,tt);
  if (tt<1.16 && r.previous) ashes(g,tt,r.previous);
  rise(g,tt,body,mask);
  if (!stage) {
    g.fillStyle = 'rgba(6,2,11,'+(.52*(1-sat(t/1.3)))+')'; g.fillRect(0,0,390,760);
    line(g,r.replay ? '제'+r.gen+'대 천마' : r.past ? r.past.name : '이천상',100,27,gold,258);
    line(g,r.replay ? r.hero.name : '전대 천마가 쓰러졌다',138,19,white);
  } else if (stage<4) {
    cry(g,stage,still ? 1 : dt);
  } else {
    line(g,'제'+r.gen+'대  천마',70,18,gold);
    line(g,r.hero.name,116,39,white,260);
    if (r.hero.own) line(g,'('+r.hero.own+')',155,18,gold,252);
  }
  shade(g,428,152);
  var call = ['대호법','왼쪽 진영','오른쪽 진영','마교 일동','마교 일동'];
  var oath = ['전 교도는 새 주인을 맞으라!','산이 무너져도!','하늘이 갈라져도!','오직 천마의 명을 받들리라!','목숨을 바쳐 주군을 따르겠나이다.'];
  line(g,call[stage],481,15,gold);
  line(g,oath[stage],517,20,white,346);
  if (stage===3 && !still) {
    g.globalAlpha = .26*(1-sat(dt*4)); g.fillStyle = '#ffcb83'; g.fillRect(0,0,390,760);
  }
  g.restore();
}
// 자비를 구하는 도전자는 검을 눕혀 내려놓고, 허락을 받아야 일어나 뒷걸음친다.
function petitioner(g,t,leave) {
  var retreat = sat((leave-.3)/1.56), stand = sat(leave*3), bow = sat((t-.33)*2.7)*(1-stand);
  var stride = sin(retreat*7*pi), y = 559+round(238*retreat*retreat);
  g.save(); g.translate(195,y); g.scale(1+retreat*.53,1+retreat*.53);
  g.fillStyle='#0b0614c9'; g.beginPath(); g.ellipse(0,0,28,6,0,0,2*pi); g.fill();
  var ink='#0a0716', leg=round(stand*14);
  for (var i=-1;i<=1;i+=2) {
    g.save(); g.scale(i,1);
    var lift=round(Math.max(0,stride*i)*6);
    polygon(g,ink,[2,-11-leg,10,-12-leg,12,-lift-3,15,-lift,4,-lift]);
    polygon(g,'#775260',[8,-9-leg,10,-8-leg,12,-lift-3,9,-lift-4]);
    g.restore();
  }
  g.translate(0,-leg+round(2*Math.abs(stride)));
  // 등 뒤의 닳은 망토와 빛 받는 어깨선
  var h=round(-32+bow*13), a=round(bow*8);
  polygon(g,ink,[-7,h-4,7,h-4,18,h+3,21,-7,13,-3,-13,-3,-21,-7,-18,h+3]);
  polygon(g,'#677390',[-17,h+4,-9,h,-10,h+9,-17,-8,-19,-9]);
  polygon(g,'#464766',[17,h+4,9,h,10,h+9,17,-8,19,-9]);
  polygon(g,'#ffbf74',[-18,h+4,-8,h,-6,h+2,-16,h+6]);
  polygon(g,'#ec945c',[18,h+4,8,h,6,h+2,16,h+6]);
  polygon(g,ink,[-9,h+3,9,h+3,14,-10,18,1,4,-2,-6,1,-18,0,-13,-11]);
  polygon(g,'#344167',[-8,h+4,8,h+3,11,-10,15,-2,4,-5,-7,-1,-15,-2]);
  polygon(g,'#889abb',[-8,h+4,-5,h+6,-11,-4,-15,-2]);
  polygon(g,'#16203c',[0,h+4,5,h+6,12,-4,4,-6,1,-10,-4,-5]);
  polygon(g,'#a04c36',[-9,h+4,8,h+4,5,h+8,0,h+11,-10,h+7]);
  polygon(g,gold,[-8,h+4,8,h+4,3,h+6,-8,h+5]);
  g.save(); g.translate(0,h);
  polygon(g,ink,[-9,-2,-8,-12,-4,-16,4,-16,9,-12,8,0,4,4,-6,3]);
  polygon(g,'#583443',[-9,-7,-8,-12,-4,-15,4,-15,7,-12,-2,-12]);
  polygon(g,'#f18b50',[-7,-13,-4,-16,4,-16,6,-14,-3,-14]);
  g.fillStyle='#87353c'; g.fillRect(-8,-8,16,3); g.fillStyle=gold; g.fillRect(-7,-8,5,1);
  g.restore();
  g.translate(15,-13+a); g.rotate(-.95*(1-bow)+.19);
  g.fillStyle=ink; g.fillRect(-7,-2,34,5); g.fillRect(1,-5,4,11);
  g.fillStyle=gold; g.fillRect(2,-4,2,9); g.fillStyle='#8f9cb0'; g.fillRect(5,-1,20,2);
  g.fillStyle=white; g.fillRect(5,-1,19,1);
  g.restore();
}
// 천마가 발을 구르자 계단을 타고 내려온 파문이 무릎 앞에서 양쪽으로 갈라진다.
function command(g,t) {
  for (var i=0;i<2;i++) {
    var p=sat((t-i*.14)/.79);
    if (!p || p>=1) continue;
    g.save(); g.translate(195,366+152*p); g.globalAlpha=sin(pi*p);
    var w=33+205*p;
    for (var d=-1;d<=1;d+=2) {
      g.save(); g.scale(d,1);
      polygon(g,'#fe522c99',[0,8,w*.7,-10,w,-44,w*.71,0,0,17]);
      polygon(g,white,[0,10,w*.66,-7,w,-44,w*.69,-5,0,13]);
      for (var j=0;j<8;j++) {
        var x=16+j*10+p*j*16, y=-x*.19-sin(p*pi)*(12+j%3*10);
        polygon(g,j%2 ? gold : '#d84d2b',[x,y,x+3,y-4,x+12,y-9,x+6,y-2]);
      }
      g.restore();
    }
    g.restore();
  }
}
function bubble(g,text,row,n,right,beat) {
  var head=D.skyCrowd.head(row,n,right), y=head.y-33, h=18;
  g.save(); g.font='700 17px "TB Body B",sans-serif';
  var w=Math.min(79,Math.ceil(g.measureText(text).width/2)+12);
  var x=Math.max(w+9,Math.min(177-w,right ? 390-head.x : head.x));
  if (right) x=390-x;
  var point=Math.max(x-w+13,Math.min(x+w-13,head.x));
  var l=x-w,r=x+w,b=y+h,u=y-h;
  g.shadowBlur=6; g.shadowColor='#0d0414';
  polygon(g,beat ? '#6c1727' : '#fff0cf',[l+6,u,r-6,u,r,u+6,r,b-6,r-6,b,point+8,b,head.x,head.y-2,point-6,b,l+6,b,l,b-6,l,u+6]);
  g.shadowBlur=0; g.strokeStyle=beat ? gold : '#451629'; g.lineWidth=1.6; g.stroke();
  g.fillStyle=beat ? white : '#341321'; g.fillText(text,x,y+1,2*w-16); g.restore();
}
// 명이 떨어지면 신도들이 엎드린 사이, 발치부터 산문까지 불길이 양 옆으로 길을 튼다.
function part(g,t) {
  var reach=sat(t*1.4);
  g.save(); g.translate(195,406); g.globalCompositeOperation='lighter';
  for (var d=-1;d<=1;d+=2) {
    g.save(); g.scale(d,1);
    for (var j=0;j<30;j++) {
      var y=round(352*j*j/900), x=round(20+y*.157), f=sat((reach-y/352)*6);
      if (!f) break;
      var h=round(f*(12+y*.14)*(1+.34*sin(8*t-j)));
      g.globalAlpha=.54*f;
      polygon(g,'#c93e18',[x,y+6,x+4,y-h*.54,x+12,y-h,x+8,y+5]);
      polygon(g,'#ffb034',[x,y+7,x+3,y-h*.36,x+4,y+6]);
      g.globalAlpha=.8*f; g.fillStyle=gold; g.fillRect(x+round(6*sin(j)),y-h-9,2,3);
    }
    g.restore();
  }
  g.restore();
}
var mercyDelay=.95, pardon='하하, 살려는 드릴게.';
function mercy(g,t,k,r,body,mask,still) {
  var now=still ? 6 : 4.7+t, call=Math.max(0,t-mercyDelay);
  var leave=k===4 ? (still ? .3 : call-beats[4]) : 0;
  g.save(); g.textAlign='center'; g.textBaseline='middle';
  D.skyCrowd.draw(g,call,still); dais(g,now);
  if (r.hero) rise(g,now,body,mask,still ? 1 : .5+.5*Math.cos(3*t));
  else {
    g.save(); g.translate(195,364);
    D.skyArt.audience(g,still ? 1 : t);
    g.restore();
  }
  if (k===4) part(g,still ? 1 : leave);
  if (!still) command(g,k===4 ? leave : t-.2);
  petitioner(g,still ? 1 : t,leave);
  if (!k || k===4) {
    line(g,'제'+r.gen+'대 천마  '+(r.hero ? r.hero.name : '이천상'),71,19,gold,250);
    line(g,k ? '길을 열어라!' : pardon,123,k ? 36 : 28,white,278);
    if (!k) {
      shade(g,397,95); line(g,'“제발… 살려 주십시오.”',446,18,white);
    } else {
      shade(g,406,82); line(g,'그 목숨, 귀히 쓰거라.',447,20,white);
    }
  } else {
    cry(g,k,still ? 1 : call-beats[k]);
    if (k===1) {
      bubble(g,'천세!',13,1,false,true);
      bubble(g,'저 나약한 녀석!',16,1,true);
    } else if (k===2) {
      bubble(g,'천세!',13,2,true,true);
      bubble(g,'칼은 장식이냐?',16,2,false);
    } else {
      bubble(g,'천천세!',13,2,false,true);
      bubble(g,'천천세!',14,1,true,true);
      bubble(g,'다리가 떨리는군!',17,1,false);
      bubble(g,'목숨은 건졌구나!',18,1,true);
    }
  }
  g.restore();
}
// 보좌에 선 바로 그 분신의 채색만 바꾼다. 복장과 무기, 머리 모양은 그대로 남긴다.
function stained(body) {
  var c=document.createElement('canvas'); c.width=c.height=body.width;
  var g=c.getContext('2d');
  g.drawImage(body,0,0);
  // 승계 때 한 번만 원래 갑옷과 날의 밝기를 읽어 먹·자주·주홍으로 물들인다.
  var image=g.getImageData(0,0,c.width,c.height), pixels=image.data;
  for(var i=0;i<pixels.length;i+=4) {
    if(!pixels[i+3]) continue;
    var v=(pixels[i]*.32+pixels[i+1]*.53+pixels[i+2]*.15)/255;
    var y=Math.floor(i/4/c.width)/c.height, heat=sat((v-.35)*2);
    pixels[i]=9+v*49+heat*191;
    pixels[i+1]=5+v*22+heat*heat*(91-63*y);
    pixels[i+2]=20+v*94+heat*16-heat*y*46;
  }
  g.putImageData(image,0,0);
  return c;
}
// 불길은 팔과 투구 바깥을 휘돈다. 가장 긴 불길의 끝이 검은 해의 테에 닿는다.
function blaze(g,t,rise) {
  for(var side=-1;side<=1;side+=2) {
    g.save();g.translate(195,426);g.scale(side,1);
    for(var i=0;i<9;i++) {
      var a=i*1.75+t*3+side,u=sin(a),x=81+10*i,y=-rise*(38+39*i+13*u);
      var tip=x-39+u*22,back=x+28+sin(a+1)*14;
      for(var j=0;j<3;j++) {
        g.beginPath();g.moveTo(10,7);
        g.bezierCurveTo(132,0,back+29-j*11,y*.63,x+4-j*4,y*.82);
        g.quadraticCurveTo(tip+5,y+28,tip,y);
        g.bezierCurveTo(tip-7,y+46,x+32,y*.55,101,y*.44);
        g.quadraticCurveTo(124,y*.26,10,7);
        g.fillStyle=['#9c104e','#ff553e','#170924'][j]; g.fill();
      }
    }
    g.restore();
  }
}
function sun(g,x,y,s,c) {
  g.beginPath(); g.arc(x,y,s,0,pi*2); g.fillStyle=c; g.fill();
}
// 산 아래 먼동. 한 줄씩 옅어지는 봉우리 사이로 다음 세대의 깃발만 남는다.
function dawn(g,t,r) {
  var a=g.createLinearGradient(0,0,0,540);
  a.addColorStop(0,'#17122b'); a.addColorStop(.36,'#884158'); a.addColorStop(.68,'#ffb576'); a.addColorStop(1,'#1c172e');
  g.fillStyle=a; g.fillRect(0,0,390,760);
  var y=304-32*t, i,j,x;
  glow(g,195,y,170,'#ff885ae0'); sun(g,195,y,51,'#fff0b4');
  for(i=0;i<22;i++) {
    x=(83*i+22*t)%490-96;
    g.fillStyle='#fff4c441';g.fillRect(x,205+i*71%147,25+i*29%87,1+i%3);
  }
  for(i=0;i<6;i++) {
    var p=[0,760];
    for(j=0;j<=195;j++) {
      x=2*j;
      y=257+46*i-Math.abs(195-x)*.44+46*Math.abs(sin(i*2+x*.037))+31*Math.abs(sin(i+x*.082))+4*sin(x*38+i);
      if (i>=3 && j%4===1 && Math.abs(195-x)>53) {
        var f=6+round(i*2*(1+sin(x*81)));
        p.push(x-6,y-1,x-2,y-f*.4,x-5,y-f*.36,x,y-f,x+4,y-f*.4,x+2,y-f*.44,x+6,y);
      }
      p.push(x,round(y));
    }
    polygon(g,['#b7615c88','#a05561a0','#7a4658cd','#4a2f4e','#281e38','#130f22'][i],p.concat([390,760]));
  }
  polygon(g,'#130f22',[132,503,154,459,189,443,213,446,241,485,260,530]);
  g.fillStyle='#180f23'; g.fillRect(190,350,3,96);
  polygon(g,'#180f23',[187,353,191,343,196,353]);
  var d=sin(t*4)*4;
  polygon(g,'#9e1731',[193,356,215,352+d,247,359,269,354-d,253,366,265,370,227,384,218,380+d,193,385]);
  polygon(g,'#ffc883',[193,356,215,352+d,247,359,215,354+d,193,359]);
  line(g,'100년 후',122,39,white);
  line(g,'제'+r.house+'대 맹주',524,19,gold);
  line(g,'산 아래, 새 깃발이 올랐다.',561,21,white);
}
function eclipse(g,t,k,r,body,ink,still) {
  var a=still ? (k===5 ? 1.35 : k===6 ? 3.2 : 5.65) : t-7.35;
  var q=sat((a-.15)/2.12), b=sat((a-2.16)*2), i,x,y;
  g.save();g.textAlign='center';g.textBaseline='middle';
  if(k===7) {
    dawn(g,sat((a-4.3)/2),r);
  } else {
    D.skyCrowd.draw(g,7,true);
    g.fillStyle='rgba(9,4,22,'+(.56+.19*q)+')';g.fillRect(0,0,390,760);
    var radius=97+q*33;
    glow(g,195,261,240,'#b60041');sun(g,195,261,radius+2,'#ff384a');
    sun(g,195,261,radius,'#ff915f');sun(g,195,249+11*q,radius-1,'#12081c');
    blaze(g,a,q);
    glow(g,195,391,152,'#ff203994');
    for (i=0;i<20;i++) {
      var angle=i*.31+a*.31;
      g.strokeStyle=i%3 ? '#f54061' : '#ffda95';g.lineWidth=i%2 ? .8 : 1.5;
      g.beginPath();g.arc(195,261,radius+4+4*sin(i+a),angle,angle+.03+.16*sat(sin(i*9)));
      g.stroke();
    }
    var h=round(163+84*q+8*sin(b*pi)), left=round(195-h/2), top=424-h;
    g.shadowColor='#f52461'; g.shadowBlur=18+25*q;
    g.drawImage(q===1 ? ink : body,left,top,h,h); g.shadowBlur=0;
    if(q<1) {
      // 같은 장비 실루엣 안에서 먹빛이 발끝부터 차오른다.
      g.save();g.beginPath();g.moveTo(left,430);
      for (i=0;i<=h+4;i+=4) g.lineTo(left+i,440-(h+50)*q+8*sin(i*.18+a*7)+5*sin(i*.54));
      g.lineTo(left+h,430);g.clip();g.drawImage(ink,left,top,h,h);g.restore();
    }
    // 발밑의 충격파가 바깥으로 걷히면 무기와 얼굴만 온전히 남는다.
    var pulse=sat((a-2.2)*1.6);
    g.fillStyle='rgba(255,197,126,'+(.19*sin(pulse*pi))+')';g.fillRect(0,0,390,760);
    for(i=0;i<3;i++) {
      g.strokeStyle=i ? '#eb284e' : '#ffb966';g.lineWidth=.8;
      g.beginPath();g.ellipse(195,423,77+17*i+9*sin(a*5+i),5+i*3,0,0,pi*2);g.stroke();
    }
    for(i=0;i<68;i++) {
      var f=(i*.618+a*.28)%1;
      x=195+(i%2 ? -1 : 1)*(24+97*f+51*sin(i+f*6));
      y=440-f*(226+175*q);
      g.fillStyle=i%3 ? '#f75242' : '#ffd881';g.fillRect(round(x),round(y),2,2+i%5);
    }
    if(k===5) {
      line(g,'십만대산',84,18,gold);
      line(g,'발밑의 그림자가',509,21,white);
      line(g,'내 심장까지 파고들었다.',545,21,white);
    } else {
      line(g,'제'+r.gen+'대 천마',68,18,gold);line(g,r.hero.name,108,35,white,290);
      line(g,'“이제, 내가 하늘이다.”',525,26,white);
    }
  }
  g.fillStyle='#0a0512';
  g.globalAlpha=Math.max(sat(1-a*3),sat(1-Math.abs(a-4.3)*3),sat((a-6.18)*3));
  g.fillRect(0,0,390,760);
  g.restore();
}
D.skyRite = { show:function (r,done) {
  var U = D.ui, still = U.calm(), body = (r.hero || !r.mercy) && D.skyArt.effigy({skyHero:r.hero});
  var draw = r.mercy ? mercy : paint, delay = r.mercy ? mercyDelay : 0;
  if (!still && !r.replay && !r.mercy) r.previous = D.skyArt.effigy({skyHero:r.past});
  var end=r.ending && !r.replay && !r.mercy, ink=end && stained(body);
  var stages=end ? beats.concat([7.35,9.55,11.65]) : beats;
  var mask;
  if (!r.mercy && !still) {
    mask = document.createElement('canvas'); mask.width = mask.height = body.width;
    var m = mask.getContext('2d'); m.drawImage(body,0,0); m.globalCompositeOperation = 'source-in';
    m.fillStyle = '#120719'; m.fillRect(0,0,mask.width,mask.height);
  }
  var o = U.overlay('<canvas role="img"></canvas><button data-close type="button">건너뛰기</button>','modal center sky-rite');
  var c = o.querySelector('canvas'), g = c.getContext('2d'), btn = o.querySelector('button');
  c.width = 780; c.height = 1520; g.scale(2,2);
  c.setAttribute('aria-label',r.mercy ? '천마의 자비. '+pardon+' 천세! 천세! 천천세! 길을 열어라!' : '천세! 천세! 천천세! 마교의 새 주인, 제'+r.gen+'대 천마 '+r.hero.name);
  // 조작하던 손이 느린 기기의 첫 그림을 건너뛰지 않도록 실제 표시 시간부터 센다.
  btn.disabled = true;
  try { draw(g,0,0,r,body,mask,still); }
  catch (e) { o.close(); throw e; }
  active = true;
  var frame, last, elapsed = 0, stage = -1, prev = -1;
  function render(now) {
    if (!o.isConnected) return;
    if (last && !document.hidden) elapsed += Math.min(100,now-last);
    last = now;
    if (btn.disabled && elapsed>=800) btn.disabled = false;
    if (elapsed>=(end ? 13850 : 7350+delay*1000)) { o.close(); return; }
    var t = elapsed/1000, k = 0;
    while (k+1<stages.length && stages[k+1]+delay<=t) k++;
    var changed = k!==stage;
    if (changed) {
      stage = k; o.dataset[r.mercy ? 'mercy' : 'rite'] = k;
      if (k===4 && !end) btn.textContent = '들판으로';
      if (k===7) btn.textContent = '다음 세대로';
      if (k>=5) c.setAttribute('aria-label',['마기에 물드는 '+r.hero.name,'제'+r.gen+'대 천마 '+r.hero.name,'100년 후, 제'+r.house+'대 맹주'][k-5]);
      U.A(k===4 && r.mercy ? 'boom' : ['bossIn','boom','slam','thunderBig','rare','bossIn','thunderBig','rare'][k]);
      if (k>=1 && k<=3) {
        U.A(k===3 ? 'skyBow' : 'skyHail');
        if (!still) U.haptic(k===3 ? 48 : 16);
      }
    }
    var tick = Math.floor(t*30);
    if (changed || (!still && tick!==prev)) {
      if (k>=5) eclipse(g,t,k,r,body,ink,still);
      else draw(g,t,k,r,body,mask,still);
      prev = tick;
    }
    frame = requestAnimationFrame(render);
  }
  o.onclose = function () { active = false; cancelAnimationFrame(frame); done(); };
  frame = requestAnimationFrame(render);
  return o;
} };
})(globalThis.DS);
