// 즉위식. 해가 가린 산문, 두 줄로 갈라져 선 사람들. 이름과 주인공은 그 위에 얹는다.
(function (D) {
'use strict';
var sky, silk, sheet, ranks, frame, formations = [], tick = -1;
var sin = Math.sin, cos = Math.cos, pi = Math.PI, round = Math.round;
function canvas(w,h) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  return c;
}
function rand(i) { var n = sin(i*37.53+19)*17331.9; return n-Math.floor(n); }
function sat(q) { return q < 0 ? 0 : q > 1 ? 1 : q; }
function smooth(q) { q = sat(q); return q*q*(3-2*q); }
function box(g,c,x,y,w,h) {
  g.fillStyle = c; g.fillRect(round(x),round(y),round(w),round(h));
}
function shape(g,c,a) {
  g.fillStyle = c; g.beginPath(); g.moveTo(a[0],a[1]);
  for (var i=2; i<a.length; i+=2) g.lineTo(a[i],a[i+1]);
  g.closePath(); g.fill();
}
function glow(g,x,y,r,c) {
  var a = g.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,c); a.addColorStop(1,c.slice(0,7)+'00');
  box(g,a,x-r,y-r,2*r,2*r);
}
function fade(g,y,h,C) {
  var a = g.createLinearGradient(0,y,0,y+h);
  for (var i=0; i<C.length; i++) a.addColorStop(i/(C.length-1),C[i]);
  box(g,a,0,y,390,h);
}
function dot(g,c,x,y,r) {
  g.fillStyle = c;
  for (var i=-r; i<r; i++) {
    var w = round(Math.sqrt(r*r-(i+.5)*(i+.5)));
    g.fillRect(x-w,y+i,2*w,1);
  }
}
function eclipse(g) {
  var x = 195, y = 248;
  fade(g,0,365,['#0a0614','#17081b','#340e24','#d12a29','#ff9961']);
  for (var i=0; i<172; i++) {
    var u = rand(i+23)*390, v = rand(i+65)*229;
    box(g,i%3 ? '#fb778935' : '#ffcd9866',u,v,1,1);
  }
  glow(g,x,y,150,'#ff3500c9');
  // 검은 해의 뒤에 길고 가는 햇살을 뽑는다.
  g.save(); g.translate(x,y);
  for (i=0; i<280; i++) {
    g.rotate(2*pi/280);
    var z = rand(i*3), h = 69+z*z*z*(i%7 ? 30 : 86);
    shape(g,i%4 ? '#ffbc4318' : '#ff995932',[-1,59,0,h,1+z,63]);
  }
  g.restore();
  dot(g,'#ff681e95',x,y,71); dot(g,'#ff5a2a',x,y,67);
  dot(g,'#ffba53',x,y,65); dot(g,'#ffe7a5',x,y,63);
  dot(g,'#ff6537',x,y,61); dot(g,'#8e1a2e',x,y,60);
  var dark = g.createRadialGradient(x,y-3,27,x,y-3,62);
  dark.addColorStop(0,'#12091b'); dark.addColorStop(.84,'#240a1c'); dark.addColorStop(1,'#600e25');
  dot(g,dark,x,y-1,59);
  for (i=0; i<200; i++) {
    var r = 63+rand(i)*rand(i)*14, a = rand(i+129)*2*pi;
    box(g,i%5 ? '#ffe68b7d' : '#ff703f',x+r*cos(a),y+r*sin(a),1,1+rand(i+1)*2);
  }
  glow(g,149,205,26,'#ff8524a2'); glow(g,149,205,7,'#fffdf5');
  // 바람 따라 갈라지는 구름과 얇은 붉은 노을.
  for (i=0; i<64; i++) {
    var side = i%2, dx = rand(i+10)*142, dy = 130+rand(i)*139;
    var n = round(4+rand(i+37)*8), col = dy<177 ? '#1b092044' : '#65132e71';
    for (var j=0; j<n; j++) {
      var w = 4+rand(j+42*i)*42, l = dx+sin(j*.6)*14;
      box(g,col,side ? 390-l-w : l,dy+j*2,w,2);
      if (j===n-1) box(g,'#ff774830',side ? 383-l-w : l,dy+j*2+2,w+7,1);
    }
  }
  fade(g,0,186,['#090718a1','#0a0419af','#12071bce','#10061900']);
}
// 깊이마다 다른 산의 능선. 밝은 면은 해를 향한다.
function ridge(g,points,d,c,e) {
  var j = 0, v = 0;
  for (var x=0; x<390; x++) {
    if (x>=points[j+2]) j+=2;
    var f = (x-points[j])/(points[j+2]-points[j]), y = points[j+1]*(1-f)+points[j+3]*f;
    v = v*.74+(rand(x+d)-.5)*d;
    y = round(y+v+sin(x*.22)*3+sin(x*.6)*2);
    box(g,c,x,y,1,365-y);
    if ((x<195) === (points[j+3]>points[j+1])) {
      box(g,e,x,y,1,1+rand(x)*3);
      if (x%4) box(g,e,x,y+6+rand(x+2)*6,1,2);
    }
  }
}
function hall(g,x,y,n,w,h,near) {
  var c = near ? '#110c1c' : '#381020', rim = near ? '#ca4433' : '#fb6846';
  box(g,c,x-1,y-10,2,13);
  box(g,rim,x,y-9,1,1); box(g,c,x-2,y-5,5,2);
  for (var j=0; j<n; j++) {
    var r = round(w*(.72+.28*j/n));
    box(g,c,x-r*.64,y+h*.41,r*1.28,h*1.1);
    for (var i=-r; i<=r; i++) {
      var f = Math.abs(i/r), t = y+round(h*(.41-.6*(f-.61)*(f-.61)-Math.pow(f,8)*.24));
      box(g,c,x+i,t,1,2+Math.ceil((1-f)*h*.53));
      if (f>.45 || i%3) box(g,rim,x+i,t,1,1);
    }
    if (h>11) box(g,'#652437',x-r*.72,y+h*.65,r*1.45,1);
    for (i=-r*.48; i<r*.56; i+=h>14 ? 5 : 3) {
      var tone = rand(x+j*15+i);
      box(g,tone<.21 ? '#ffbb53' : tone<.5 ? '#d74728' : '#771f27',x+i,y+h*.85,h>14 ? 3 : 1,h*.23);
      if (tone<.21) glow(g,x+i,y+h*.85,5,'#ff590a75');
    }
    y+=h;
  }
}
// 뾰족한 지붕 처마와 해를 등진 산문.
function palace(g) {
  ridge(g,[0,249,38,178,51,224,68,215,97,264,112,236,165,296,223,287,268,260,291,214,314,236,353,179,390,227],5,'#a62833','#ff7c52');
  ridge(g,[0,179,18,202,52,242,69,224,88,263,118,273,133,260,191,321,255,297,273,248,291,272,322,207,348,233,390,163],7,'#62152a','#c63637');
  fade(g,242,96,['#f2372100','#fa42295c','#fc7b45b9']);
  hall(g,117,270,4,16,10,false); hall(g,268,277,4,15,9,false);
  ridge(g,[0,211,30,244,69,269,100,295,130,302,158,340,207,351,290,293,335,247,362,254,390,229],4,'#2e0e21','#9f2831');
  for (var s=-1; s<=1; s+=2) {
    hall(g,195+104*s,310,2,53,17,true);
    hall(g,195+151*s,272,4,27,17,true);
    hall(g,195+112*s,244,6,30,18,true);
    hall(g,195+87*s,313,2,32,17,true);
    hall(g,195+173*s,309,2,36,17,true);
  }
  box(g,'#160e21',0,341,390,26);
  box(g,'#932a27',0,348,390,2);
  for (var i=0; i<390; i+=8) {
    box(g,'#0d0918',i,337,4,16);
    box(g,'#ed6e40',i,337,4,1);
    box(g,'#0a0712',i,351,6,4);
  }
  fade(g,319,48,['#ff270700','#ff5a162e','#ec2a136b']);
}
// 앞의 진홍색 비단은 가느다란 띠로 그려 바람에 따라 끝단이 더 크게 흔들린다.
function banner() {
  var b = canvas(40,247), g = b.getContext('2d');
  var a = g.createLinearGradient(0,0,40,0);
  ['#3d1126','#81142a','#4a0c1e','#931428','#681022','#8c162d','#371126'].forEach(function(c,i) { a.addColorStop(i/6,c); });
  shape(g,a,[0,0,40,0,40,225,34,242,34,211,20,235,6,211,6,242,0,225]);
  for (var s=-1; s<=1; s+=2) {
    box(g,'#d55d34',19+s*17,0,1,225);
    box(g,'#310e20',19+s*14,0,2,211);
    box(g,'#af402b',19+s*12,1,1,194);
    for (var i=0; i<9; i++) box(g,'#ff8b44',19+s*16,164+4*i,2,2);
  }
  shape(g,'#d65932',[5,184,20,208,35,184,20,218]);
  shape(g,'#ff9d4e',[14,186,20,192,26,186,20,203]);
  box(g,'#de623e',19,21,2,67);
  box(g,'#ffd578',19,41,2,8);
  // 검은 해와 세 갈래 불꽃을 수놓은 깃발.
  shape(g,'#190b1b',[4,86,13,94,20,59,27,94,36,86,30,137,20,179,10,137]);
  shape(g,'#e36431',[7,102,16,116,20,80,24,116,33,102,28,134,20,168,12,134]);
  dot(g,'#f3994d',20,123,13); dot(g,'#33091b',20,121,10);
  dot(g,'#ffcf65',20,121,4); dot(g,'#51091d',20,119,3);
  box(g,'#ffd271',19,136,2,14);
  return b;
}
// 양 끝을 매듭지어 처마에 걸어 둔 줄.
function knots(g) {
  for (var i=0; i<76; i++) {
    var d = round(24-.021*(i-34)*(i-34));
    box(g,'#431124',i,d,1,3);
    box(g,i%4 ? '#872a28' : '#ce693a',i,d,1,1);
  }
  for (i=0; i<2; i++) {
    var x = 12+i*29;
    box(g,'#963023',x,0,1,36);
    box(g,'#370b21',x+1,0,1,36);
    dot(g,'#a3402a',x,34,3); box(g,'#ea9552',x-1,32,2,2);
  }
  shape(g,'#160c1d',[0,17,0,0,100,0,46,5]);
  shape(g,'#3c1626',[0,13,0,16,51,4,32,5]);
  box(g,'#9c3e34',0,13,10,1);
}
function pave(g) {
  fade(g,365,395,['#611626','#2d1020','#190d1d','#100b18','#070815']);
  for (var i=0; i<24; i++) {
    var y = 366+i*4+i*i*.55;
    box(g,'#130814',0,y,390,1+i*.07);
    box(g,'#ae40293d',0,y+2,390,1);
    for (var x=0; x<390; x+=round(8+i*4)) box(g,'#19091b',x+(i%2)*7,y,1,4+i);
  }
  for (i=0; i<410; i++) box(g,'#e86b4124',rand(i)*390,365+rand(i+2)*385,1+rand(i+5)*13,1);
  shape(g,'#300d1b',[181,366,209,366,271,760,119,760]);
  shape(g,'#510f1e',[184,366,206,366,260,760,130,760]);
  for (var s=-1; s<=1; s+=2) {
    shape(g,'#ae4a29',[195+s*14,366,195+s*15,366,195+s*76,760,195+s*73,760]);
    shape(g,'#873023',[195+s*11,366,195+s*12,366,195+s*67,760,195+s*65,760]);
    for (i=0; i<29; i++) {
      y = 372+i*5+i*i*.32; var z = 14+(y-365)*.15;
      box(g,'#d374376c',195+s*(z-2)-1,y,2,1+i*.1);
    }
  }
  for (i=0; i<15; i++) {
    y = 385+i*10+i*i;
    var w = 4+i*1.5;
    shape(g,'#29081744',[195,y,195+w,y+w*.39,195,y+w*.78,195-w,y+w*.39]);
  }
  fade(g,385,375,['#0b041500','#11091a32','#11091a7f','#060317a1']);
}
// 뒷모습을 왼편 기준으로 그린다. 포권 다섯 동작과 무릎을 꿇고 절하는 여덟 동작.
function disciple(g,k,v) {
  var a = sat(k/5), b = sat((k-5)/8);
  var ink = '#080815', red = v ? '#912139' : '#bc2937', fire = v===2 ? '#df6452' : '#ff8045';
  var coat = ['#2a1e34','#26162a','#1b1427'][v], lit = ['#8d4250','#703646','#542b46'][v];
  var x = 14+round(b*6), y = 14+round(a*2+b*7), h = y-5+round(b*2);
  var hip = 24+round(a+b*5), hx = x+1+round(a+b*5);
  // 다리와 접히는 무릎, 도포의 뒷자락.
  box(g,ink,6,36,7,3); box(g,ink,17,36,6,3);
  shape(g,ink,[9,hip-5,19,hip-5,23+4*b,38,5,38]);
  shape(g,coat,[9,hip-5,18,hip-4,22,36,7,37]);
  box(g,lit,8,35,10,1); box(g,red,19,hip,2,36-hip);
  if (b>.5) {
    box(g,ink,18,32,10,6); box(g,lit,23,32,4,1); box(g,'#31162a',21,33,6,2);
    box(g,ink,3,36,11,2);
  }
  // 왼쪽 소매에서 단을 타고 두 손이 올라온다. 절할 때 두 손은 땅에 닿는다.
  var fx = 22+round(7*a+3*b), fy = 26-round(20*a)+round(27*b);
  shape(g,ink,[x+4,y-1,x+8,y+2,fx+3,fy+3,fx+3,fy+7,x+5,y+10]);
  box(g,'#6d2430',fx-2,fy,5,5);
  box(g,'#e38a51',fx-1,fy,3,3);
  if (a>.6) {
    box(g,'#eea064',fx-1,fy-1,2,4);
    box(g,'#ffce7b',fx,fy-1,2,1);
  }
  shape(g,ink,[x-6,y-2,x+4,y-2,x+8,y+1,x+10,y+6,19,hip,8,hip,x-9,y+8,x-8,y]);
  shape(g,coat,[x-6,y,x+5,y,x+7,y+4,18,hip,9,hip,x-8,y+5]);
  box(g,red,8,hip-2,11,2); box(g,fire,16,hip-2,3,1);
  shape(g,ink,[x+3,y+1,x+8,y,fx-2,fy+1,fx+1,fy+5,x+7,y+9,x+4,y+7]);
  shape(g,coat,[x+6,y,x+8,y+2,fx-2,fy+2,fx,fy+4,x+7,y+7]);
  shape(g,lit,[x+7,y+5,fx,fy+3,fx+2,fy+5,x+8,y+8]);
  box(g,red,fx-3,fy+2,3,3); box(g,fire,fx-2,fy+2,2,1);
  box(g,'#a14238',fx+1,fy+4,1,4);
  // 어깨 갑옷과 붉은 옷깃.
  box(g,lit,x-8,y,5,4); box(g,fire,x-7,y,5,1);
  box(g,red,x+3,y,4,4); box(g,fire,x+4,y,4,1);
  box(g,'#eeaa6d',x+7,y+1,1,2); box(g,ink,x-8,y+2,5,1);
  shape(g,red,[x-5,y-1,x+6,y-1,x+3,y+3,x-3,y+7,x-1,y+3]);
  box(g,lit,x-5,y+4,2,3); box(g,fire,x+2,y+1,3,1);
  // 옆얼굴, 머리끈과 상투. 옷 위로 머리카락이 겹치게 한다.
  box(g,ink,hx-4,h-4,8,9); box(g,ink,hx-5,h-3,10,6);
  box(g,'#34172a',hx-3,h-4,6,1);
  box(g,fire,hx+1,h-4,3,1); box(g,red,hx+4,h-3,1,3);
  box(g,'#cb704e',hx+3,h,2,3);
  box(g,'#772736',hx+1,h+2,2,2);
  box(g,'#f1b866',hx+4,h,1,2);
  box(g,ink,hx-5,h-1,6,6);
  shape(g,ink,[hx-5,h-1,hx,h+1,x-3,y+6,x-3,y+3,x-7,y+6]);
  box(g,lit,hx-5,h-2,1,3);
  box(g,'#4c2333',hx-3,h+2,1,4);
  box(g,red,hx-5,h-2,9,1); box(g,fire,hx+2,h-2,2,1);
  if (v!==1) {
    box(g,ink,hx-3,h-7,4,4); box(g,lit,hx-2,h-7,3,1);
    box(g,v===2 ? red : '#f59343',hx-3,h-5,5,1);
  } else {
    box(g,ink,hx-6,h-6,7,3); box(g,lit,hx-6,h-5,4,1);
    box(g,red,hx-4,h-4,4,1);
  }
}
function prepare() {
  sky = canvas(390,760);
  var g = sky.getContext('2d');
  eclipse(g); palace(g); pave(g);
  knots(g); g.save(); g.translate(390,0); g.scale(-1,1); knots(g); g.restore();
  silk = banner();
  sheet = canvas(14*38,3*40); g = sheet.getContext('2d');
  for (var k=0; k<14; k++) for (var v=0; v<3; v++) {
    g.save(); g.translate(k*38,v*40); disciple(g,k,v); g.restore();
  }
  // 산문 가까운 쪽은 작은 줄을 촘촘히, 눈앞은 한 사람의 움직임이 읽히도록 넓게.
  ranks = [];
  for (var i=0; i<=20; i++) {
    var q = i/19, y = round(384+82*q+283*q*q*q), sz = .33+.46*q+1.78*q*q*q;
    var front = Math.min(162,86+(y-382)*1.06)-Math.max(0,y-452)*.188;
    var row = { people:[], d:q };
    for (var j=0, x=front; x>=-16; j++,x-=sz*26) {
      var seed = i*41+j, f = sz*(.96+rand(seed)*.09);
      row.people.push({
        x:round(x+(rand(seed+4)-.5)*sz*3), y:round(y+(rand(seed+31)-.5)*sz*3),
        h:round(f*40), w:round(f*38), v:rand(seed+60)*3|0,
        wait:q*.21+.062*rand(seed+98)+j*.003
      });
    }
    ranks.push(row);
  }
  frame = canvas(390,760);
}
function tail(g,t) {
  for (var j=0; j<247; j+=4) {
    var f = j/247;
    var dx = f*(5*sin(f*5-2.4*t)+2*sin(f*9-3*t));
    g.drawImage(silk,0,j,40,4,7+round(dx),38+j,40,4);
  }
  box(g,'#1c0b1c',0,35,58,6); box(g,'#a94c38',0,36,58,1);
  box(g,'#eba755',51,34,3,7); box(g,'#84292d',56,34,4,7);
  box(g,'#e38145',55,35,4,1); box(g,'#b15239',57,42,1,27);
  box(g,'#cf5235',56,68,4,16); box(g,'#edac53',56,65,4,4);
}
function stance(a,lead,bow) {
  return round(5*smooth((lead-a.wait)/.34)+8*smooth((bow-a.wait)/.44));
}
function line(g,lead,bow) {
  for (var i=0; i<ranks.length; i++) {
    var row = ranks[i], p = row.people;
    var wave = lead-.21*row.d;
    var light = sat(1-Math.abs(wave-.24)*3);
    var kneel = bow-.21*row.d;
    light = Math.max(light,sat(1-Math.abs(kneel-.21)*3));
    if (light>0) {
      g.globalAlpha = light*.17;
      box(g,'#ff4a24',0,p[0].y-p[0].h*.7,p[0].x+p[0].w*.44,p[0].h*.64);
    }
    g.globalAlpha = .68+.30*row.d;
    for (var j=p.length-1; j>=0; j--) {
      var a = p[j], pose = stance(a,lead,bow);
      g.drawImage(sheet,pose*38,a.v*40,38,40,a.x-round(a.w*.38),a.y-a.h,a.w,a.h);
      if (light>.24 && j%2===i%2) box(g,'#ffe69a',a.x+a.w*.23,a.y-a.h*.58,1,2);
    }
  }
  g.globalAlpha = 1;
}
// 줄이 움직일 때만 한 사람씩 그린다. 동작을 멈춘 세 자세는 양쪽이 함께 쓴다.
function assembly(g,t,side) {
  var lead = t-(side ? 2.55 : 1.35), bow = t-3.85;
  var pose = lead<0 ? 0 : lead>.7 && bow<0 ? 1 : bow>.8 ? 2 : -1;
  if (pose<0) { line(g,lead,bow); return; }
  if (!formations[pose]) {
    var c = formations[pose] = canvas(195,395), q = c.getContext('2d');
    q.imageSmoothingEnabled = false; q.translate(0,-365);
    line(q,pose ? 1 : -1,pose===2 ? 1 : -1);
  }
  g.drawImage(formations[pose],0,365);
}
// 기둥 양 옆의 불과 불티.
function brazier(g,x,y,k,t) {
  g.save(); g.translate(x,y); g.scale(k,k);
  box(g,'#0c0816',-3,1,6,28); box(g,'#95352b',-3,3,1,24);
  box(g,'#0c0816',-6,26,12,4); box(g,'#b24a31',-6,26,12,1);
  shape(g,'#14091b',[-10,0,10,0,4,8,-4,8]);
  box(g,'#cf5335',-10,0,20,2); box(g,'#ff9f47',-9,0,18,1);
  box(g,'#a33830',-5,6,10,2);
  glow(g,0,-7,31,'#ff370489');
  for (var i=-4; i<=4; i++) {
    var h = 4+round((5-Math.abs(i))*(2+1.1*sin(t*9+i*.8)+rand(i)));
    box(g,'#ff5723',i*1.5,-h,2,h);
    box(g,'#ffb439',i*1.5,-h*.69,2,h*.69);
    box(g,'#fff397',i*1.5,-h*.31,2,h*.31);
    if (i%2) box(g,'#ff9e3d',i*2,-10-((t*20+rand(i)*19)%19),1,2);
  }
  g.restore();
}
function paint(g,t) {
  g.imageSmoothingEnabled = false;
  g.drawImage(sky,0,0);
  for (var s=0; s<2; s++) {
    g.save();
    if (s) { g.translate(390,0); g.scale(-1,1); }
    tail(g,t+s*.43);
    assembly(g,t,s);
    brazier(g,85,341,1,t+s*3);
    brazier(g,152,455,.55,t+s*2);
    brazier(g,113,622,1.13,t+s*.7);
    g.restore();
  }
  fade(g,354,116,['#dc282100','#be30162b','#48091314','#34071300']);
  fade(g,645,115,['#08031700','#09031728','#0301128c']);
}
// 함성에 맞춰 포권하고 숙이는 실제 머리 위를 말풍선의 끝으로 쓴다.
D.skyCrowd = { head:function(i,j,right) {
  var a=ranks[i].people[j], t=tick/24, k=stance(a,t-(right ? 2.55 : 1.35),t-3.85);
  var x=a.x+round(a.w*(1+sat(k/5)+11*sat((k-5)/8))/38);
  return {x:right ? 390-x : x, y:a.y-a.h+round(a.h*(2+2*sat(k/5)+9*sat((k-5)/8))/40)};
}, draw:function(g,t,still) {
  if (!frame) prepare();
  var k = still ? 144 : Math.max(0,round(t*24));
  if (k !== tick) { paint(frame.getContext('2d'),k/24); tick = k; }
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(frame,0,0); g.restore();
} };
})(globalThis.DS);
