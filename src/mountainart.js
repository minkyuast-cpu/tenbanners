// 십만대산 전용 원화. 먼 봉우리부터 기와와 등까지 한 번만 굽고, 바람과 물빛만 움직인다.
var DS = globalThis.DS = globalThis.DS || {};
(function (X) {
'use strict';
function canvas(w,h) {
  var c=document.createElement('canvas'); c.width=w; c.height=h; return c;
}
function brush(g) {
  return {
    box:function (c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); },
    poly:function (c,a) {
      g.fillStyle=c; g.beginPath(); g.moveTo(a[0],a[1]);
      for (var i=2;i<a.length;i+=2) g.lineTo(a[i],a[i+1]);
      g.closePath(); g.fill();
    },
    dot:function (c,x,y,r) { g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill(); },
    glow:function (x,y,r,c) {
      var a=g.createRadialGradient(x,y,0,x,y,r); a.addColorStop(0,c); a.addColorStop(1,'rgba(244,85,32,0)');
      g.fillStyle=a; g.fillRect(x-r,y-r,r*2,r*2);
    }
  };
}
X.paint = function (m) {
  var rows=m.rows, w=rows[0].length, h=rows.length, c=canvas(w*32,h*32), g=c.getContext('2d'),
    b=brush(g), box=b.box, poly=b.poly, dot=b.dot, glow=b.glow, lamps=c._peaks=[], seed=1721;
  function n(max) { seed=(Math.imul(1664525,seed)+1013904223)>>>0; return Math.floor(seed/4294967296*max); }
  function band(y,h,c1,c2) { var a=g.createLinearGradient(0,y,0,y+h); a.addColorStop(0,c1); a.addColorStop(1,c2); return a; }
  function lamp(x,y) {
    box('#281d29',x-1,y-10,2,24); box('#f5a246',x-1,y+9,2,6);
    box('#792135',x-6,y-6,12,11); box('#ef3c2c',x-4,y-7,8,14);
    box('#ff9141',x-3,y-5,6,10); box('#fff2b1',x-2,y-4,3,7);
    box('#ffbf56',x-4,y-8,8,1); box('#ffc64b',x-4,y+6,8,1);
    glow(x,y,29,'rgba(255,104,28,.63)'); lamps.push([x/2,y/2]);
  }
  function tree(x,y,r,red) {
    // 쌓인 잎은 윗면만 따뜻한 빛을 받고, 바람을 등진 쪽에 가지가 길게 뻗는다.
    var pal=red?['#351c2d','#722036','#ac2734','#e24632','#ff8d49']:['#10222f','#142f36','#1d4848','#35706a','#86a580'];
    poly('#171624',[x-6,y,x-3,y-r*.4,x-12,y-r*.78,x,y-r*.5,x+6,y-r*.83,x+6,y-r*.64,x+16,y-r*.69,x+4,y-r*.43,x+2,y-4,x+9,y]);
    box('#855042',x-3,y-r*.39,2,r*.35);
    for (var k=0;k<5;k++) {
      var a=x+[-.32,.33,-.15,.21,-.07][k]*r, t=y-r*(.44+.128*k), z=r*(.35-.025*k);
      poly('#1d1b29',[x,y-r*.29,a,t+2,a,t-1,x,y-r*.41]);
      for (var j=0;j<4;j++) {
        var l=z*(1-j*.12), v=t-j*z*.16;
        poly(pal[j],[a-l,v+1,a-l*.28,v-z*.44,a+l*.35,v-z*.32,a+l,v,a+l*.55,v+z*.22,a-l*.52,v+z*.22]);
        for (var i=0;i<7;i++) box(pal[j],a+n(l*2)-l,v+n(1+z*.25)-z*.2,1+n(1+z*.31),1+n(1+z*.19));
      }
      for (i=0;i<6;i++) box(pal[4],a+n(z)-z*.69,t-z*.65-n(z*.26),1+n(z*.19),1+n(2));
    }
  }
  // 처마 끝은 들어 올리고 기왓골은 용마루에서 양쪽으로 벌어진다.
  function roof(x,y,r,H) {
    for (var i=0;i<2;i++) {
      g.save();g.translate(x,y);g.scale(i?-1:1,1);
      poly('#110f23',[-1,-H, r*.28,-H,r*.54,-H*.32,r*.84,-7,r,-17,r-6,1,r*.62,9,-1,10]);
      poly('#283349',[-1,-H,r*.25,-H,r*.57,-H*.4,r*.86,-10,r,-17,r-7,-4,r*.56,1,-1,1]);
      for (var k=0;k<17;k++) {
        var f=k/17, u=f*r*.25, v=f*r*.88, t=-Math.pow(f,3)*10;
        poly(i?'#3b4457':'#556477',[u,-H,u+1.4,-H,v+2,t,v,t]);
      }
      poly('#8a4a37',[-1,1,r*.55,0,r*.89,-5,r,-17,r-6,-1,r*.6,5,-1,6]);
      poly('#ffc372',[-1,1,r*.55,-1,r*.9,-7,r,-17,r-9,-5,r*.6,1,-1,3]);
      for (k=1;k<r*.69;k+=7) box('#ee8d46',k,5-3*Math.pow(k/r,2),3,3);
      box('#19192a',-1,-H-4,r*.29+1,6); box('#fdad62',-1,-H-5,r*.29,2);
      poly('#faac50',[r-7,-9,r-5,-21,r-3,-17,r+3,-25,r,-14]);
      g.restore();
    }
  }
  function hall(x,y,r,count) {
    for (var i=0;i<count;i++) {
      var R=r*(1-i*.16), z=y-i*43, H=i===count-1?24:18;
      box('#1d1523',x-R*.69,z-38,R*1.38,40);
      for (var k=-3;k<=3;k++) {
        var p=x+k*R*.18;
        if (i || k) {
          box(band(z-24,18,'#a32b26','#ffbc58'),p-R*.066,z-24,R*.13,18);
          for (var a=-1;a<=1;a++) box('#562027',p+a*R*.034,z-24,1,18);
          box('#572024',p-R*.07,z-14,R*.14,2);
        }
        box('#ad2927',p-R*.092,z-30,5,30); box('#f68441',p-R*.092,z-26,1,20);
        box('#b58854',p-R*.092-1,z-4,7,3);
      }
      box('#0e1526',x-R*.74,z,R*1.48,5); box('#bb6550',x-R*.74,z,R*1.48,1);
      roof(x,z-34,R,H);
      lamp(x-R*.78,z-20); lamp(x+R*.78,z-20);
      if (i===count-1) {
        var top=z-H-40;
        box('#552e36',x-2,top-14,4,15); dot('#f1a64f',x,top-5,4); box('#ffdd87',x,top-18,1,17);
      }
    }
    for (i=0;i<5;i++) {
      box('#141b2c',x-r*.22-i*4,y+i*3,r*.44+i*8,3); box('#93807a',x-r*.22-i*4,y+i*3,r*.44+i*8,1);
    }
    box('#efab56',x-14,y-27,28,11); box('#241722',x-13,y-26,26,9);
    for (i=-1;i<2;i++) poly('#ffda83',[x+i*7,y-25,x+i*7+2,y-21,x+i*7,y-18,x+i*7-2,y-21]);
  }
  function crag(x,y,r,H,lit,shade) {
    poly(shade,[x-r,y,x-r*.66,y-H*.41,x-r*.63,y-H*.72,x-r*.2,y-H,x+r*.21,y-H*.97,x+r*.39,y-H*.61,x+r*.53,y-H*.56,x+r*.6,y-H*.29,x+r,y]);
    poly(lit,[x-r,y,x-r*.66,y-H*.41,x-r*.63,y-H*.72,x-r*.2,y-H,x+r*.21,y-H*.97,x-r*.11,y-H*.9,x-r*.36,y-H*.36,x-r*.23,y-H*.41,x-r*.43,y]);
    for (var i=0;i<9;i++) box(lit,x+n(r*.67)-r*.43,y-H*.78+n(H*.56),1+n(3),n(H*.2));
  }
  function scene(s,idx) {
    var x=s[0]*32, y=s[1]*32, W=s[2]*32, H=s[3]*32, kind=s[4], mx=x+W/2, foot=y+H, i,j;
    box('#243643',x,y,W,H);
    // 운해의 위쪽은 바위 틈으로, 아래쪽은 난간 너머로 보인다.
    g.save(); g.beginPath(); g.moveTo(x,foot);
    g.lineTo(x,y+H*.37); g.lineTo(x+W*.07,y+H*.22); g.lineTo(x+W*.13,y+H*.15);
    for (i=0;i<=12;i++) g.lineTo(x+W*(.16+i*.056),y+H*(.045+Math.pow(i-6,2)*.0017)+n(7));
    g.lineTo(x+W*.93,y+H*.19);g.lineTo(x+W,y+H*.35);g.lineTo(x+W,foot);g.closePath();g.clip();
    var warm=kind===1||kind===3||idx===6, sun=mx+(idx%2?-1:1)*W*.19;
    box(band(y,H*.74,warm?'#3f3257':'#172944',warm?'#ff9959':'#75c3bb'),x,y,W,H);
    if (kind) dot(warm?'#ffcf6f':'#bbf2e3',sun,y+H*.32,H*.185); glow(sun,y+H*.32,H*.46,'rgba(255,208,121,.46)');
    for (i=0;i<30;i++) box('#fbe1b544',x+n(W),y+n(H*.5),n(47)+3,1+n(2));
    for (i=0;i<3;i++) {
      var fg=['#77607c','#435272','#20374d'][i], bg=['#595271','#313b5a','#12253a'][i];
      for (j=0;j<W+50;j+=27+n(32)) crag(x+j,foot-8,20+n(28),H*(.33+.48*n(100)/100-i*.1),warm?fg:['#61989f','#3c7684','#274d62'][i],bg);
      var sy=y+H*(.55+i*.19);
      box(band(sy,foot-sy,'#b9ded900',warm?'#ffb698':'#aed8ce'),x,sy,W,foot-sy);
      for (j=0;j<18;j++) box('#f2ecdc48',x+n(W),sy+n(18),12+n(43),1+n(2));
    }
    for (i=0;i<6;i++) {
      var ax=x+W*.19+n(W*.24), ay=y+H*.18+n(H*.24);
      poly('#272339',[ax-5,ay-2,ax,ay,ax+6,ay-3,ax,ay+2]);
    }
    if (kind===2) {
      crag(x+28,foot,60,H*.74,'#253d50','#112335');
      for (i=0;i<18;i++) box(['#73bfc9','#4d9cba','#cbf7ea'][n(3)],x+33+n(17),y+H*.48+n(7),1+n(3),H*.5);
      tree(x+25,y+H*.46,33,false);
      var cx=x+W*.71;
      crag(cx,foot,70,H*.44,'#233645','#101d2e'); hall(cx,y+H*.58,43,1);
      for (i=0;i<32;i++) box('#c0ebde60',x+n(W),foot-14-n(H*.25),8+n(64),1+n(4));
    } else if (kind) {
      if (kind===3) {
        hall(x+W*.12,foot-15,W*.145,1);
        hall(x+W*.88,foot-15,W*.145,1);
      }
      hall(mx,foot-21,W*(kind===3 ? .36 : .43),H>=184?3:2);
    }
    else crag(mx,foot,W*.42,H*.87,'#33515e','#1a3042');
    for (i=0;i<2;i++) {
      var side=x+i*W;
      crag(side,foot,W*.23,H*.94,'#233e4f','#142738');
      tree(side+(i?-1:1)*23,foot-9,Math.min(67,H*.6),i!==idx%2);
    }
    g.restore();
    for (i=0;i<2;i++) {
      var sx=x+(i ? .91 : .09)*W;
      crag(sx,y+H*.34,W*.11,H*.32,'#394c59','#192b39');
      tree(sx,y+H*.29,H*.21,i===idx%2);
      tree(sx,foot-3,H*.38,i!==idx%2);
    }
    for (i=1;i<W;i+=3) {
      var bandH=Math.min(H*.16,4+Math.pow((i-W/2)/W,2)*H*.53);
      box('#253a46',x+i-1,y,3,bandH);
      box('#132434',x+i-1,y+bandH,3,n(7)+1);
    }
    for (i=0;i<W;i+=16) {
      box('#111f2c',x+i,foot-6,16,7); box('#717775',x+i,foot-7,15,2);
      if (i%48===0) { box('#132032',x+i,foot-13,5,11); box('#d0a36d',x+i-1,foot-14,7,2); }
    }
  }
  function tile(x,y) { return rows[y] && rows[y][x]; }
  function road(x,y) { var t=tile(x,y); return t==='r'||t==='='; }
  var x,y,i,j,t,a,q,pine=[],stone=['#445563','#404e5c','#394858','#475864'];
  for (y=0;y<h;y++) for (x=0;x<w;x++) {
    a=x*32; q=y*32; t=tile(x,y);
    if (t==='H') continue;
    if (road(x,y)) {
      box('#1b2636',a,q,32,32);
      for (i=0;i<4;i++) {
        var Y=q+i*8, mid=i%2?8+n(14):32;
        for (j=0;j<2;j++) {
          var X0=a+(j?mid:0), width=j?32-mid:mid;
          if (width<2) break;
          box(t==='='?'#754237':stone[n(4)],X0,Y,width-1,7);
          box(t==='='?'#d9865a':'#687381',X0,Y,width-1,1);
          box('#17233256',X0+n(width*.5),Y+3+n(4),width*.47,1);
        }
      }
      for (i=0;i<4;i++) {
        if (road(x+[0,1,0,-1][i],y+[-1,0,1,0][i])) continue;
        g.save(); g.translate(a+16,q+16); g.rotate(i*Math.PI/2);
        box('#192436',-16,-16,32,5); box('#938679',-16,-15,31,2); box('#ad6955',-16,-11,32,1);
        if ((x+y)%3===0) { box('#a07958',-3,-16,6,5); box('#ffd287',-1,-15,2,2); }
        g.restore();
      }
    } else if (t==='w') {
      box('#16465c',a,q,32,32);
      for (i=0;i<17;i++) box(['#18556b','#20657b','#387f89','#8fcac1'][n(i<15?3:4)],a+n(19),q+n(32),4+n(10),1+n(3));
      for (i=0;i<2;i++) if (tile(x+(i?1:-1),y)!=='w') {
        box('#89b9ad',a+i*30,q,2,32); box('#192437',a+i*29,q,3,28);
      }
    } else {
      var woods=t==='f', field=woods?'#1d383e':t==='h'?'#3b3c4c':'#2c414a';
      box(field,a,q,32,32);
      for (i=0;i<10;i++) box(['#627c8219','#162a3c3b','#a8c6b418'][n(3)],a+n(23),q+n(29),3+n(8),1+n(4));
      if (woods || !n(5)) {
        var px=a+6+n(19), py=q+8+n(19);
        for (i=0;i<6;i++) {
          var vx=px-7+n(13), vy=py+n(5);
          box('#192836',vx,vy,5,2); box(woods?'#487369':'#496267',vx,vy-1-n(4),2,3+n(3));
        }
        if (woods || !n(4)) pine.push([px,py,woods?21+n(15):14+n(10),!n(4)]);
      }
      if (t==='M') crag(a+16,q+32,18,31,'#364c60','#162436');
      if (!n(4)) for (j=0;j<6;j++) box(['#af4735','#e77c42','#a1494b'][n(3)],a+n(30),q+n(30),2+n(3),2);
    }
  }
  pine.forEach(function (p) { tree.apply(null,p); });
  X.sites.forEach(scene);
  // 산문과 본전 앞의 돌계단
  X.sites.forEach(function(s) {
    if (s[4]!==1 && s[4]!==3) return;
    var x=(s[0]+s[2]*.5)*32,y=(s[1]+s[3])*32;
    for (var j=0;j<6;j++) {
      box('#23243a',x-28-2*j,y-7+j*4,56+j*4,4);
      box('#968479',x-27-2*j,y-7+j*4,54+j*4,2);
      box('#833337',x-15,y-7+j*4,30,3);
      box('#e79c58',x-14,y-7+j*4,2,3);
      box('#e79c58',x+12,y-7+j*4,2,3);
    }
  });
  // 산문 앞 등불은 길옆에 두어 걷는 두 줄을 가리지 않는다.
  function post(x,y,banner) {
    box('#101a28',x-7,y-5,14,7); box('#67707a',x-6,y-6,12,2);
    box('#201923',x-3,y-(banner?56:25),6,banner?50:20);
    box('#a24b31',x-2,y-(banner?56:25),2,banner?50:20);
    if (banner) {
      box('#db924c',x-9,y-52,20,2);
      poly('#7d162c',[x-7,y-50,x+9,y-50,x+9,y-20,x+1,y-26,x-7,y-20]);
      box('#f26134',x-6,y-50,2,27);
      poly('#ffb24b',[x+2,y-46,x+5,y-38,x+1,y-31,x-3,y-37,x,y-35]);
    }
    lamp(x,y-15);
  }
  for (y=3;y<h-2;y++) for (x=3;x<w-2;x++) if (road(x,y) && (x+2*y)%9===1) {
    var dx=road(x,y-1)&&road(x,y+1)?(road(x-1,y)?1:-1):0, dy=dx?0:road(x,y-1)?1:-1;
    if (tile(x+dx,y+dy)==='.') post(x*32+16+dx*24,y*32+18+dy*24,false);
  }
  post(72*32+13,28*32-3,true); post(79*32-14,28*32-3,true);
  post(72*32+13,31*32-5,false); post(79*32-14,31*32-5,false);
  tree(69*32+6,27*32+12,65,true); tree(68*32-4,33*32,54,false);
  return c;
};
X.air = function (v,g,lamps) {
  if (v.calmN || v.lowFx) return;
  var x=v.cam.x,y=v.cam.y,w=v.W/v.k,h=v.H/v.k,t=v.time;
  g.save();
  for (var i=0;i<lamps.length;i++) {
    var p=lamps[i];
    if (p[0]<x-12||p[0]>x+w+12||p[1]<y-12||p[1]>y+h+12) continue;
    g.globalAlpha=.13+.09*Math.sin(t*4+i);g.fillStyle='#ffb343';g.beginPath();g.arc(p[0],p[1],5,0,Math.PI*2);g.fill();
  }
  for (i=0;i<27;i++) {
    var f=t*(.4+i%4*.13)+i;
    g.fillStyle=i%3?'#fb6b47':'#ffc469'; g.globalAlpha=.46+Math.sin(f)*.28;
    g.fillRect(x+((i*73+f*17+x*.12)%(w+14))-7,y+((i*47+f*10+y*.13)%(h+14))-7+Math.sin(f*3)*3,1.8+Math.cos(f*5),1);
  }
  g.restore();
};
// 겉옷, 안감, 머리 장식, 무기. 발과 옷자락은 같은 보폭을 따른다.
var look={
  ma_blade:['#708ca2','#c52d42',0,0], ma_veil:['#97a1da','#873da1',1,1], ma_song:['#49aaac','#df5476',3,2],
  ma_red:['#dd4932','#ff914f',0,3], ma_orb:['#ad495b','#fa7951',1,4], ma_flame:['#ee813a','#a31b35',2,3],
  ma_eye:['#91dedb','#28779e',1,5], ma_iron:['#a5a5ab','#bf3c43',2,6], ma_fang:['#e4b47a','#ce3630',3,0],
  ma_pike:['#7599b7','#bd3446',2,5], ma_rock:['#cca358','#5c7985',2,6], ma_axe:['#b89592','#cf3849',3,7],
  ma_gold:['#e7b963','#ae2e42',2,7]
};
X.lords.forEach(function (l,i) {
  var r=look[X.ranks[l.type][1]];
  look['ma_lord'+i]=[r[0],r[1],4+i%3,r[3]];
});
function warrior(g,r,pose,step) {
  var ink='#0b1020', light='#ffe6a5', cloth=r[0], silk=r[1], hat=r[2], w=r[3], high=hat>3,
    d=step?1:0, b=brush(g), box=b.box, poly=b.poly;
  g.scale(2,2);
  g.translate(16,30);
  if (pose==='die') { g.rotate(-.95); g.scale(.8,.48); }
  else if (pose==='hit') g.rotate(-.12);
  else if (pose==='atk') g.rotate(.1);
  g.translate(-16,-30);
  // 무복과 어깨 갑옷, 허리띠
  if (high) {
    poly(ink,[14,14,4,10,5,17,0,25,5,24,3,29,14,26,21,20]);
    poly(silk,[14,14,4,11,7,17,2,24-d*3,10,21,5,27,15,22]);
    box(light,5,13,2,4);
  }
  box(ink,9-d*2,24,6,7); box(ink,18+d*2,24,6,7-d);
  box('#657185',10-d*2,27,4,1); box('#657185',19+d*2,27-d,4,1);
  poly(ink,[8,13,20,13,25,19,22,21,25,28,15,26,6,28,9,21,5,20]);
  poly(cloth,[10,14,19,15,23,19,19,19,22,26,16,24,9,26,12,20,7,19]);
  poly('#262238',[12,15,17,18,20,15,17,21,20,26,10,26,15,20]);
  box(silk,10,19,11,3); box(light,16,19,3,2);
  poly(silk,[11,20,4,21,0,17+d*4,4,18,12,18]);
  box(ink,9,5,14,11); box(ink,8,8,16,5); box('#46324a',11,9,11,5);
  box('#f7bd80',14,10,8,3);box(ink,15,11,2,2);box(ink,20,11,2,2);
  box(high?'#ffdb64':'#ff6b41',15,11,1,1); box(high?'#ffdb64':'#ff6b41',20,11,1,1);
  box('#13162a',12,13,11,3); box(silk,10,14,11,2);
  if (hat===0 || hat===4) {
    poly(ink,[3,11,14,3,19,3,28,11]); poly(cloth,[5,10,14,4,19,4,25,10]);
    poly('#242238',[11,9,17,4,23,9]); box(light,6,9,19,1);
  } else if (hat===2 || hat===5) {
    box(cloth,10,5,12,4); box(light,12,4,8,1);
    poly(cloth,[8,5,10,9,10,15,7,16]); poly(light,[12,8,6,2,9,7,5,6,12,10,18,9,23,6,25,1,18,7]);
    box(silk,15,5,3,4);
  } else {
    box(ink,10,4,11,3);box(ink,12,1,6,4);box(cloth,11,4,8,2);
    poly(hat===3?'#c8c6ba':cloth,[12,5,6,9,3,19,10,13,10,9,19,6,21,10,23,9,20,5]);
    box(silk,14,7,8,2);
  }
  if (high) {
    box(light,12,2,9,2); box('#fc8a2c',15,0,3,5);
    for (var i=0;i<2;i++) {
      var x=i?20:4;
      box(ink,x,14,8,5); box('#d7954e',x,14,8,3); box(light,x+2,14,6,1); box(silk,x+2,17,5,2);
    }
  }
  if (pose==='atk' || pose==='cast') g.translate(1,-2);
  if (w===0 || w===2) {
    poly(ink,[18,23,31,6,31,14,20,24]);
    poly('#b9dfed',[20,22,30,9,29,14]); box(light,20,18,6,2);
    if (w===2) { box(ink,9,15,16,4); box(light,10,16,15,1); box('#c42e41',10,17,2,6); }
  } else if (w===1 || w===3) {
    poly(ink,[22,21,16,10,26,7,31,12]); poly(cloth,[22,19,17,10,26,8,30,12]);
    poly(light,[22,19,21,10,24,9,22,15,28,11]);
  } else {
    box(ink,24,7,3,23); box('#b77146',25,8,1,21);
    if (w===4) { b.dot('#85203c',26,9,5); b.dot('#ff9338',26,9,3); b.dot(light,25,8,2); }
    if (w===5) { poly('#c3dade',[22,10,26,0,28,9,25,12]); box(silk,23,10,5,3); }
    if (w===6) { box(ink,21,4,11,9); box(cloth,22,5,9,6); box(light,23,5,2,6); }
    if (w===7) { poly('#cfd6da',[22,9,31,2,29,9,31,14]); box(silk,23,8,5,3); }
  }
  box(ink,20,19,6,5); box('#ebb27a',21,20,4,2);
}
// 평소에는 게임의 적 그림 굽기를 쓴다. 픽셀 모드의 작은 격자도 같은 옷과 무기를 입힌다.
Object.keys(look).forEach(function (id) {
  var r=look[id], big=r[2]>3;
  if (DS.mon6) DS.mon6.MON6[id]={ g:'dusk', rim:big?'#ffc35b':'#fda37c', ra:big?1:.55, draw:function(g,p,d) { warrior(g,r,p,d); } };
  var rows=[
    big?'......oYoY......':'.......oo.......',
    big?'.....oYYYYo.....':'......oRRo......',
    '.....oooooo.....','....oCCCCCCo....','...oCCCCCCCCo...',
    '..oYYYYYYYYYYo..','....ooYoYoYo....','....ooRRRRoo....',
    '...oCCooooCCo...','...oCoCooCoCo...','...ooRRYRRRoo...',
    '...oRoCCCCoo....','..oRoCooooCo....','..ooCoo..ooCo...',
    '....oo....oo....','....ooo...ooo...'];
  for (var i=0;i<8;i++) {
    var y=4+i,x=r[3]<4?15-(i>>1):13;
    rows[y]=rows[y].slice(0,x)+(i===0?'Y':i>5?'R':'W')+rows[y].slice(x+1);
  }
  DS.SPR[id]={rows:rows,pal:{o:'#141122',C:r[0],R:r[1],Y:'#ffd47a',W:'#cae8f4'}};
});
})(DS.tenPeaks);
