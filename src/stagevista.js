// 다섯 싸움터의 풍경. 바닥과 예고 사이, 지도 양쪽 빈 폭부터 채운다.
// 판정과 관계없는 그림이다. 난수를 쓰지 않고, 돌과 물과 기차는 한 번만 그려 돌려 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View || typeof document === 'undefined') return;
var sin = Math.sin, round = Math.round, min = Math.min, max = Math.max;
function tile(w, h, paint) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  var g = c.getContext('2d'); g.imageSmoothingEnabled = false; paint(g); return c;
}
function box(g,x,y,w,h,c) { g.fillStyle=c; g.fillRect(round(x),round(y),w,h); }
function fall(g,w,h,colors) {
  var p=g.createLinearGradient(0,0,0,h);
  for (var i=0;i<colors.length;i++) p.addColorStop(i/(colors.length-1),colors[i]);
  box(g,0,0,w,h,p);
}
function glow(g,x,y,r,c) {
  var p=g.createRadialGradient(x,y,0,x,y,r);
  p.addColorStop(0,c); p.addColorStop(1,c.slice(0,7)+'00'); box(g,x-r,y-r,2*r,2*r,p);
}
function shine(g,x,y,c) { box(g,x-1,y,3,1,c); box(g,x,y-2,1,5,c); box(g,x,y,1,1,'#ffffea'); }
function clamp(n) { return max(0,min(1,n)); }
function mod(v,m) { return (v%m + m)%m; }
function repeat(g,c,x,y0,y1,offset) {
  for (var y=y0-mod(y0+round(offset),c.height);y<y1;y+=c.height) g.drawImage(c,x,y);
}
// 두 옆에서 같은 그림을 쓰되 화면 폭이 좁으면 물가에 바짝 붙인다.
function side(g,q,i) { g.save(); if (i) { g.translate(q.w,0); g.scale(-1,1); } }
function strip(g,q,c,edge,offset) {
  box(g,-q.pad,q.y, q.pad, q.end-q.y,c);
  repeat(g,offset,-offset.width+edge,q.y,q.end,0);
}
function pixel(g,x,y,rows,ink) {
  for (var i=0;i<rows.length;i++) for (var j=0;j<rows[i].length;j++) {
    var c=ink[rows[i][j]]; if(c) box(g,x+j,y+i,1,1,c);
  }
}
// 갑천. 하늘로 치솟는 세 줄기의 물과, 흰 거품을 뒤에 끌고 올라가는 방앗간의 물건들.
function stream() {
  return tile(62,112,function(g){
    var i,x,y;
    for(x=0;x<62;x++) box(g,x,0,1,112,['#112545','#13385b','#145679','#11698a','#1e899f','#36a7b4','#236c8e'][min(6,x/10|0)]);
    for(i=0;i<140;i++){
      x=(i*43+i*i*3)%58; y=i*19%112;
      box(g,x,y,1+i%3,2+i%11,i%4?'#83f6f326':'#02296636');
    }
    for(i=0;i<3;i++) for(y=0;y<112;y++){
      x=round(25+13*i+sin(y*Math.PI/28+i*7)*2+sin(y*Math.PI/56+i)*4);
      box(g,x-4,y,8,1,'#91f6ff30'); box(g,x-1,y,2,1,'#76e6e6');
      if ((y+9*i)%15<9) box(g,x,y,1,1,'#e1fffa');
    }
    for(i=0;i<17;i++) shine(g,22+i*29%36,i*17%111,'#b9f5f6');
    for(y=0;y<112;y++){
      x=57+round(sin(y*Math.PI/14)*2);
      box(g,x,y,5,1,'#84e4da'); box(g,x+1,y,2,1,'#d2ffed'); g.clearRect(x+4,y,6,1);
    }
  });
}
function flotsam() {
  var ink={x:'#17213b',b:'#793f34',a:'#c47943',o:'#ffcc70',w:'#fff3cb',k:'#383145',p:'#f09b85',r:'#f27a36'};
  return [
    ['..xx..xx..xx..','..xb..xb..xb..','.xxxxxxxxxxxx.','.xwwkkwwwkkkx.','.xwwwkkwwkkwxx','xxkkwwwwwkkkxx','xppwxwwwwwwxx.','xppxxxxxkxx...','.xx.....x.....'],
    ['.......x.......','......xox......','.....xox.......','....xox........','xxx.xox.....xxx','xowxoxxxxxxxoox','.xababababaaax.','..xoooooaaaax..','...xxxxxxxxx...'],
    ['.xxxxx...','xooooox..','xabbbax..','xakkkax..','xoaabax..','xoaabax..','xakkkax..','xabbbax..','.xxxxx...'],
    ['...xx.....','x.xrrxxx..','xxoorrrxx.','xrroowkoxx','xxowwwwxx.','x.xxxxx...']
  ].map(function(a){return tile(17,12,function(g){pixel(g,1,1,a,ink);});});
}
function river(g,q,t) {
  var c=q.stream||(q.stream=stream()), things=q.things||(q.things=flotsam());
  for (var i=0;i<2;i++) {
    side(g,q,i);
    var speed=i?17:24, edge=round(max(3,min(9,13-q.pad/5))), x=min(1,round((edge-min(30,q.pad))/2));
    box(g,-q.pad,q.y,q.pad,q.end-q.y,'#112545');
    repeat(g,c,edge-62,q.y,q.end,speed*t+41*i);
    for (var j=0;j<4;j++) {
      var y=round(mod(43+94*j+71*i-32*t-q.y,376)+q.y-20);
      if (y>q.end+4) continue;
      var h=x+round(2*sin(t*1.8+j)), k=(j+i*2)%4;
      box(g,h-5,y+7,11,3,'#07557999'); box(g,h-3,y+11,1,6,'#d5fffa'); box(g,h+2,y+10,2,4,'#86f7fc');
      g.drawImage(things[k],h-8,y-2);
    }
    if(!q.low) for(j=0;j<16;j++) {
      var yy=q.y+mod(j*39-q.y-t*(29+j%5),624);
      if (yy<q.end) box(g,edge+sin(j*4+t)*3,yy,1,1+j%3,'#dffff4cc');
    }
    g.restore();
  }
}
// 대전역. 증기기관차의 황동 테와 화실, 객차 지붕, 바퀴 없는 막차의 유리 돔을 위에서 내려다본다.
function rail() {
  return tile(60,96,function(g){
    box(g,0,0,60,96,'#17142f'); box(g,33,0,24,96,'#252142');
    var i;
    for(i=0;i<96;i+=6){box(g,34,i,22,3,'#443049');box(g,34,i,22,1,'#73505b');}
    [37,51].forEach(function(x){box(g,x,0,2,96,'#574c72');box(g,x,0,1,96,'#a4919c');});
    box(g,57,0,3,96,'#564860'); box(g,58,0,1,96,'#b89685');
    for(i=0;i<96;i+=24) { box(g,58,i,1,5,'#ffe09c'); box(g,18,i+5,11,2,'#44344e'); }
  });
}
function train(future) {
  return tile(24,146,function(g){
    var brass=future?'#71ffff':'#ffbb66', rim=future?'#5083b6':'#995444', d='#111428',i,j;
    for(i=0;i<3;i++){
      var y=43+34*i;
      box(g,9,y-5,6,8,d); box(g,4,y,16,32,d); box(g,3,y+2,18,28,rim); box(g,4,y+1,16,29,future?'#d1e6ef':'#713947');
      box(g,6,y+3,12,25,future?'#87b6d3':'#3b2940'); box(g,7,y+3,2,24,future?'#e9ffff':'#904649');
      box(g,10,y+4,5,20,future?'#28517b':'#252039');
      for(j=0;j<5;j++) {
        box(g,3,y+4+j*5,2,3,brass); box(g,19,y+4+j*5,2,3,brass);
        box(g,10,y+4+j*5,5,2,future?'#5abedf':'#604554');
      }
      if(i===2) {box(g,5,y+30,3,2,'#fc5f5c'); box(g,16,y+30,3,2,'#fc5f5c');}
    }
    if(future) {
      for(i=0;i<40;i++){
        var a=min(10,2+Math.floor(Math.sqrt(i*4)));
        box(g,12-a,i,a*2,1,'#173759'); box(g,13-a,i,a*2-2,1,i<22?'#d4f7ff':'#72b3d6');
        if(i>6 && i<32){var z=min(6,i-6,32-i);box(g,12-z,i,z*2,1,i<12?'#449fbe':'#254877');box(g,12-z,i,1,1,brass);}
      }
      box(g,10,3,4,2,'#ffffff'); box(g,4,20,1,18,brass);box(g,19,20,1,18,brass);
    } else {
      box(g,3,5,18,34,d); box(g,2,4,20,3,rim); box(g,4,3,16,1,brass); box(g,9,1,6,3,'#fffbdb');
      for(i=0;i<5;i++) {box(g,2,9+5*i,20,3,'#41263a');box(g,3,9+5*i,18,1,rim);}
      box(g,6,7,12,23,'#34324a');box(g,8,7,2,23,'#746577');
      for(i=0;i<4;i++) box(g,6,8+i*6,12,1,brass);
      box(g,8,10,8,8,rim);box(g,9,10,6,8,brass);box(g,9,11,6,6,d);box(g,8,11,8,5,d);
      box(g,3,29,18,9,'#ab4442');box(g,4,29,16,1,'#f78e52'); box(g,5,31,14,5,'#582639');
      box(g,5,31,5,2,brass); box(g,14,31,5,2,brass);
    }
    glow(g,12,5,11,brass+'ac');
  });
}
function station(g,q,t) {
  if (!q.rail) {
    q.rail=rail(); q.cars=[train(false),train(true)];
    q.shadow=tile(43,146,function(b){
      for(var i=0;i<4;i++){
        var y=i*35;
        box(b,0,y,39,33,'#0d0923'); for(var j=0;j<5;j++) b.clearRect(3,y+4+5*j,31,2);
      }
    });
  }
  for(var i=0;i<2;i++) {
    side(g,q,i);
    var x=max(-14,round(6-q.pad/3)), y0=q.y-160;
    strip(g,q,'#17142f',x+15,q.rail);
    for(var y=y0+mod((i?32:-21)*t+(i?107:15)-y0,216);y<q.end+10;y+=216) {
      var yy=round(y);
      g.save(); g.translate(x,yy+(i?146:0)); if(i) g.scale(1,-1);
      g.globalAlpha=0.29;g.drawImage(q.shadow,11,6);g.globalAlpha=1;
      g.drawImage(q.cars[i],-12,0);
      if(!q.low) {
        for(var j=0;j<5;j++) {
          var z=mod(t*10+j*4,20);
          g.globalAlpha=0.55-z/40;
          if (i) box(g,-7+j*3,142+z,1,12,'#66f5ff');
          else { box(g,-3+sin(t+j)*4,12+z,4+round(z/4),5,'#eee1cf'); box(g,-2+sin(t+j)*4,10+z,3,4,'#fff4da'); }
        }
      }
      g.restore();
    }
    g.restore();
  }
}
// 용암이 있는 칸만 밝아진다. 입김의 박자는 view.js liveOf에서 큰 몸이 부푸는 박자와 같다.
function magma(q) {
  var rows=q.map.rows;
  q.rim=tile(56,128,function(g){
    box(g,0,0,56,128,'#270e20');
    for(var y=0;y<128;y++){
      var z=round(33+6*sin(y*Math.PI/32)+3*sin(y*Math.PI/8));
      box(g,z-12,y,21,1,'#6e1f22'); box(g,z-6,y,10,1,'#c14123'); box(g,z-3,y,4,1,'#ff9e3b');
      box(g,z+7,y,2,1,'#f85123'); box(g,z-14,y,2,1,'#a62326');
    }
    for(var i=0;i<41;i++) {
      var x=i*13%42; y=i*37%128;
      box(g,x,y,4+i%7,2,'#160c22'); box(g,x+1,y+2,3+i%4,1,'#fc5935'); box(g,x+3,y+1,2,1,'#ffb33d');
    }
  });
  q.lava=tile(q.w+64,q.h,function(g){
    for(var x=0;x<q.w/16;x++) for(var y=0;y<rows.length;y++) if(rows[y][x]==='L'){
      var px=x*16+32, py=y*16;
      glow(g,px+8,py+8,24,'#ff66159c');
      for(var j=0;j<16;j++) {
        var a=round(7+3*sin((py+j)*0.39+x)+sin((py+j)*1.42));
        box(g,px+a-2,py+j,5,1,'#ff8a20'); box(g,px+a,py+j,2,1,'#ffeb81');
        if((x+y+j)%4===0) box(g,px+a+2,py+j,3,1,'#ffb23a');
      }
    }
    for(y=0;y<q.h;y+=30) {glow(g,17,y,27,'#ff781ddd');glow(g,q.w+46,y+9,27,'#ff8124dd');}
  });
}
function furnace(g,q,t,v) {
  if (!q.lava) magma(q);
  var b=q.boss, body=b && v.vu[b.id], flame=b && v.lastSk && v.lastSk[b.id];
  var fire=flame && (flame.sk==='bb_firebreath'||flame.fx==='fire')?clamp(1-(v.time-flame.t)/1.45):0;
  var cast=b && b.casting;
  if(cast && cast.sk==='bb_firebreath' && cast.dur>0) fire=max(fire,clamp(1-cast.t/cast.dur));
  var breath=q.still?0.5:max(fire,0.5+0.5*sin(v.time*1.3+(body?body.bob*2:0)));
  if(b && b.dead) breath=0;
  for(var i=0;i<2;i++) {
    side(g,q,i);
    strip(g,q,'#270e20',0,q.rim);
    g.restore();
  }
  g.save(); g.globalAlpha=0.18+0.74*breath;
  g.drawImage(q.lava,-32,0);
  if (!q.low) {
    for(i=0;i<26;i++) {
      var y=q.y+mod(i*29-t*(13+i%6)-q.y,754), x=(i%2?q.w+2:-2)+4*sin(i+t);
      if(y<q.end) box(g,x,y,1,2+i%3,'#ffce63');
    }
  }
  g.restore();
}
// 수정 굴. 한 층씩 깊어질수록 홍채가 보이고, 주인 층에서 모두 맹주 쪽을 본다.
function crystal() {
  return tile(26,29,function(g){
    glow(g,13,14,13,'#8464f9ac');
    for(var y=0;y<=24;y++){
      var a=round(min(10,1+y*0.7,1+(24-y)*0.88)), x=13-a;
      box(g,x,y+1,2*a,1,'#241741'); box(g,x+1,y,2*a-1,1,'#7758c6');
      box(g,x+1,y,a,1,y>14?'#422887':'#a890e5'); box(g,x+1,y,1,1,'#c8caff');
      box(g,13+a-1,y,1,1,y<11?'#9473fc':'#6b40a9');
      box(g,12-round((y<13?y:25-y)/3),y,2,1,y<14?'#d9faff':'#9774ff');
    }
    shine(g,11,5,'#ecfcff');
  });
}
function wall(g,q,t,v) {
  if(!q.rock) q.rock=crystal();
  var stage=q.sc.caveK, win=v.sim.result==='win' || (q.boss && q.boss.dead);
  if(win && q.closed==null) q.closed=v.time;
  var h=v.vu[v.sim.heroId], mx=h?h.x*16+8:q.w/2, my=h?h.y*16+8:q.h/2;
  for(var i=0;i<2;i++) {
    side(g,q,i);
    box(g,-q.pad,q.y,q.pad,q.end-q.y,'#100e29');
    for(var j=0;j<q.h/32;j++){
      var y=round(j*32+14+5*i), x=5+(j%2)*2;
      if(y<q.y-17 || y>q.end+17)continue;
      g.drawImage(q.rock,x-13,y-14);
      if(q.pad>10 && !q.low) g.drawImage(q.rock,-21,y-19,13,16);
      var open=stage===4 || (j*7+i*3)%5<stage;
      var cycle=mod(t*1.12+j*2.73+i,7.2);
      var eye=q.still?(win?0:1):win?clamp(1-(v.time-q.closed-j*0.05)*3):clamp((t-0.03*j)*2)*min(1,Math.abs(cycle-3.75)*4);
      if(!open)continue;
      var height=round(eye*4);
      box(g,x-7,y,15,1,'#311441');
      if(height<1)continue;
      for(var k=-height;k<=height;k++){
        var w=round(7-4*Math.pow(k/height,2));
        box(g,x-w,y+k,2*w+1,1,'#271246'); if(Math.abs(k)<height) box(g,x-w+1,y+k,2*w-1,1,'#ffd5eb');
      }
      var dx=q.still?0:min(3,round((i?q.w-mx:mx)/48)), dy=q.still?0:round(max(-1,min(1,(my-y)/46)));
      box(g,x+dx-2,y-height+1,5,2*height-1,'#da468d'); box(g,x+dx-1,y-height+1,3,2*height-1,'#321535');
      if(height>=3) box(g,x+dx-1,y-1+dy,2,1,'#fff2b1');
    }
    g.restore();
  }
}
// 한빛탑 전망대. 도시와 불 켜진 창, 두 겹의 상을 따로 구워 먼 구역부터 불을 걷는다.
function skyline(g,w,h,lit) {
  var i,x,y,j;
  for(i=0;i<2;i++){
    for(x=0,j=0;x<w;x+=7+(j*13)%6,j++){
      var n=16+(j*7+3*j*j+11*i)%31, top=h-6-i*5-round(n*(i?0.54:0.97)), bw=7+(j*13)%6;
      if (!lit) {
        box(g,x,top,bw,h-top,i?'#15122c':'#332652'); box(g,x,top,bw,1,i?'#4c355b':'#774974');
        box(g,x+2,top-3,bw-4,3,i?'#161331':'#332652');
        if(!i && j%3===1) box(g,x+4,top-8,1,7,'#765576');
      } else {
        if(!i && j%3===1) box(g,x+4,top-8,1,1,'#ff5172');
        for(y=top+2;y<h-6;y+=3) for(var z=1;z<bw-1;z+=3)
          if((x+z+y*7)%5>1) box(g,x+z,y,2,1,(z+y)%4?'#f3af70':'#87d5ff');
      }
    }
  }
  // 갑천 위에서 엇갈리는 두 색의 엑스포다리 아치
  if(!lit) { box(g,0,h-10,w,10,'#211c44');box(g,0,h-11,w,2,'#171127'); }
  for(x=0;x<w;x++){
    var f=x/w;
    if (!lit && x%5===0) box(g,x,h-12-round(sin(f*Math.PI)*9),1,11,'#614364');
    if(lit && x%4===0) box(g,x,h-7,1,2+x%3,x%3?'#7dd4ed':'#ffc87b');
    if(f<0.77)box(g,x,h-12-sin(f*4.08)*11,1,2,lit?'#f26e7e':'#3e2446');
    if(f>0.23)box(g,x,h-12-sin((f-0.23)*4.08)*10,1,2,lit?'#72c3f3':'#292a4e');
  }
}
// 32화의 문과 열 별 앞에 겹치지 않게 좌우에서만 갈라진다.
function rift(g,x,y,k) {
  var i,p=x;
  for(i=0;i<57;i++){
    var a=round(x+sin(i*0.4)*2+sin(i*0.18)*4+i*k*0.36);
    var l=min(a,p), w=Math.abs(a-p)+1;
    box(g,l-3,y+i,w+6,1,'#b950ff33');box(g,l-1,y+i,w+2,1,'#cc65ff');
    box(g,l,y+i,w,1,i%9<6?'#fff4f1':'#ffb9ed');
    if(i===13||i===30||i===41) for(var b=0;b<14;b++) box(g,a+(i===30?1:-1)*k*b,y+i+b*0.65+sin(b*0.6),1,1,'#dc90fc');
    p=a;
  }
}
// 카메라 아래 하나의 강과 도시를 둔다. 긴 화면에서도 다리와 수평선은 한 번만 보인다.
function panorama(w,h) {
  var bank=round(h*.72), zero=bank-1;
  function shore(g,lit) {
    g.save(); g.translate(0,bank-h); skyline(g,w,h,lit); g.restore();
    // 강 건너 불빛이 꺼질 때 잔물결에 늘어진 빛도 같이 거둔다.
    if (lit) for(var i=0;i<w;i+=3) {
      var len=5+(i*11)%23;
      for(var r=0;r<len;r+=2) {
        g.globalAlpha=0.67*(1-r/len);
        box(g,i+sin(r*2+i)*1.8,bank+1+r,1+(i+r)%4,1,i%2?'#89c1ff':'#ff9975');
      }
    }
  }
  var night=tile(w,h,function(g){
    fall(g,w,bank,['#090d26','#18123a','#402052','#9e4776','#512954']);
    g.save(); g.translate(0,bank); fall(g,w,h-bank,['#372552','#1d173d','#110f2d']); g.restore();
    glow(g,round(w*.23),bank-49,62,'#ff884e77');
    glow(g,round(w*.83),bank-64,74,'#8c67ff59');
    for (var i=0;i<w;i++) {
      var x=(i*113+i*i*7)%w, y=(i*i*23+11*i)%(bank-34);
      if(i%37===0)shine(g,x,y,'#ffc4b7');
      else box(g,x,y,1,1,['#ffdadf','#e7daff99','#9481bd'][i%3]);
      box(g,(i*17)%w,bank+1+(i*i*11+i)%(h-bank),3+i%7,1,i%4?'#655fa331':'#b592d133');
    }
    shore(g,false);
    box(g,0,zero,w,1,'#0e0c27');
  });
  return {night:night,light:tile(w,h,function(g){shore(g,true);}),
    crack:tile(w,h,function(g) {
      for(var d=0;d<2;d++) {
        if(d){g.translate(w,0);g.scale(-1,1);}
        g.save();
        g.translate(round((w-208)/2)-9,d?bank*.27:bank*.09);
        g.scale(1,max(.85,bank*(d ? .0085 : .011)));
        rift(g,0,0,1);
        g.restore();
      }
    })};
}
function city(g,q,t,v) {
  var hero=v.vu[v.sim.heroId];
  var rise=clamp(1-(hero?hero.y*16:q.h)/q.h);
  var phase=q.still?0.55:max(q.rise||0,rise,min(0.35,t/23));
  if(!q.still) q.rise=phase;
  // 승강로 아래 같은 도시를 작은 크기로 비춘다. 구멍이 막힌 곳은 그리지 않는다.
  if (!q.holes) {
    q.holes=[];
    var rows=q.map.rows;
    for(var y=0;y<rows.length;y++) for(var x=1;x<rows[y].length-1;x++)
      if(rows[y][x]==='v')q.holes.push([x*16,y*16]);
  }
  g.save(); g.beginPath(); g.rect(-q.pad-1,q.y,q.pad+17,q.end-q.y); g.rect(q.w-16,q.y,q.pad+17,q.end-q.y);
  for(var n=0;n<q.holes.length;n++) g.rect(q.holes[n][0],q.holes[n][1],16,16);
  g.clip();
  var width=q.w+2*q.pad+4, h=max(160,Math.ceil(q.end-q.y)+30);
  var p=q.city;
  // 줌 중에는 이미 그린 넓은 하늘을 잘라 쓴다.
  if (!p || p.night.width<width || p.night.height<h)
    p=q.city=panorama(max(240,Math.ceil(width/32)*32),Math.ceil(h/32)*32);
  var w=p.night.width, left=round((q.w-w)/2), top=q.y-6-round(phase*17);
  g.globalAlpha=1; g.drawImage(p.night,left,top,w,h);
  g.globalAlpha=0.55+0.36*phase+(q.still?0:0.08*sin(t*1.6)); g.drawImage(p.crack,left,top,w,h);
  for(var i=0;i<w;i+=16){
    var lit=clamp(1-((phase*1.36-0.08)-mod(i/16*7+3,13)/13)*6);
    if(lit>0){g.globalAlpha=lit;g.drawImage(p.light,i,0,16,p.light.height,left+i,top,16,h);}
  }
  g.restore();
}
DS.paintVistaSky=function(g,key) {
  if(key==='Z')return;
  g.save(); g.globalAlpha=0.68;
  for(var i=0;i<2;i++){
    if(i){g.translate(208,0);g.scale(-1,1);}
    g.save();g.translate(-10,-32);g.scale(0.85,0.55);
    skyline(g,96,58,false);
    g.globalAlpha=key==='A'?0.4:0.8;
    rift(g,21,-23,1);g.restore();
  }
  g.restore();
};
var painters={1:river,19:station,29:furnace,31:city,gem:wall};
DS.View.prototype.drawStageVista=function(g) {
  var G=DS.G, sc=G && G.scn;
  if(!sc || sc.stand || !this.sim || this.sim.mode!=='scn' || G.sim!==this.sim) {this.vista=null;return;}
  var key=sc.pit?(sc.cave==='gem'?'gem':0):sc.id, paint=painters[key];
  if(!paint) {this.vista=null;return;}
  var q=this.vista;
  if(!q || q.map!==this.map || q.sc!==sc) {
    q=this.vista={map:this.map,sc:sc,w:this.mw*16,h:this.mh*16,start:this.time};
    for(var i=0;i<this.sim.units.length;i++) if(this.sim.units[i].obj && this.sim.units[i].role==='boss'){q.boss=this.sim.units[i];break;}
  }
  q.low=this.lite || this.lowFx;
  q.still=!!this.calmN || q.low;
  q.pad=max(0,Math.ceil((this.W/this.k-q.w)/2));
  q.y=Math.floor(this.cam.y)-1; q.end=Math.ceil(this.cam.y+this.H/this.k)+1;
  g.save(); paint(g,q,q.still?1.75:max(0,this.time-q.start),this); g.restore();
};
})();
