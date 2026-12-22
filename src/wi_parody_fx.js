// 손님 영웅 서른 명(wi_parody.js 열 명, wi_parody2.js 스무 명)의 필살기 연출. 누구의 기술인지 한눈에 알아보게 한다.
//   새벽 영웅(wi_dawn_fx.js)과 같은 틀이다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_PARODY_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
// 테를 두른 네모. 밝은 바닥에서도 읽힌다.
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
// 글자 그림. 숫자는 빛깔 차례(c[0] 테, c[1] 으뜸, c[2] 어두운, c[3] 곁, c[4] 흰, c[5]부터 그 사람만의 빛깔). 같은 빛깔이 이어진 가로줄은 한 번에 그린다.
function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];
var EYE = ['..0000000..','.443303344.','44333333344','43333033334','44303330344','.443333344.','..0000000..'];
var BOAR = ['00.....00','050000050','055555550','053555350','055555550','405666504','405060504','.0066600.'];
var DOLL = ['..00000..','.0000000.','005555500','0.50505.0','0.55555.0','..55355..','...111...','..31113..'];
var WHALE = ['00....00000..','010.001111100','0110111111010','.011111111110','..0144444410.','...00444400..','.....0000....'];
var HORNS = ['3.....3','33...33','.30003.','.01110.','.05550.','0011100','0111110','0111110','.01110.','.01.10.'];
var GLOVE = ['.0.0.0.','0303030','0303030','0333330','0353630','0337330','0333330','.03330.','.00000.'];
var FLAG = ['000000000','024242420','022242220','024444420','022444220','022242220','022242220','024444420','022222220','00.000.00'];
var BUTT = ['.0333330.','005555500','055505550','055505550','055505550','.0550550.','..00.00..'];
var MOON = ['..0000.','.01100.','0110...','0110...','0110...','.01100.','..0000.'];
var POCKET = ['000000000','044444440','044444440','.0444440.','..00000..'];
var SKULL = ['.00000.','0111110','0101010','0111110','.01010.','.00000.'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_guest_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}

// ── 첫 열 명 (wi_parody.js) ──
// 가프. 큰 주먹이 떨어지고 둘레로 물결이 번진다. 사랑이라서 하트가 뜬다.
guest('nupi', ['#ffd24a','#2f4fa8','#e8443c','#fff09a','#f2c79a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), e = ease(u01((f-.28)/.72)), r = 34*s*e;
  if (f > .28) { ring(g,x,y+4,r,r*.45,16,2,c[1],0); ring(g,x,y+4,r*.6,r*.27,8,2,W,.4); }
  stamp(g,FIST,c,x+p.dx*9,y-7-56*(1-q)*(1-q),s > 1 ? 3 : 2);
  if (f > .32) stamp(g,HEART,c,x+p.dx*9+14*s,y-27-10*e,1);
});
// 조로. 칼 세 자루. 엇갈린 두 칼자국 위로 입에 문 칼이 곧게 지나간다.
guest('soro', ['#58d67c','#1f6a3e','#e8e0c8','#b6ff9a'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach)+6, n = p.lean ? 7 : 10, hz = abs(p.dx) >= abs(p.dy), seg = Math.ceil(L/(n-1))+1;
  for (var k = 0; k < 3; k++) {
    var q = u01((f-k*.13)*4.5), w0 = k === 2 ? 0 : (k ? 17 : -17)*s;
    for (var i = 0; i < n && i <= q*(n-1); i++) {
      var u = i/(n-1), l = u*L, w = w0*(1-2*u), th = 1+rnd(sin(u*PI)*(s > 1 ? 3 : 2));      // 가운데가 두꺼운 칼자국
      var xx = x+p.dx*l-p.dy*w, yy = y-5+p.dy*l+p.dx*w;
      if (hz) { R(g,xx-seg/2,yy-th/2-1,seg,th+2,k === 2 ? c[2] : c[1]); R(g,xx-seg/2,yy-th/2,seg,th,W); }
      else { R(g,xx-th/2-1,yy-seg/2,th+2,seg,k === 2 ? c[2] : c[1]); R(g,xx-th/2,yy-seg/2,th,seg,W); }
    }
    if (q >= 1) spark(g,x+p.dx*L+p.dy*w0,y-5+p.dy*L-p.dx*w0,3,W);
  }
});
// 상디. 불붙은 다리가 한 바퀴 돌고 불길이 꼬리처럼 따라간다. 각성하면 파란 불이다.
guest('sanji', ['#ff7a2a','#b8281c','#ffe45c','#6ad8ff','#3a3a5a'], 'fireRoar', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.2+d*T*1.2*ease(f), r = 21*s, n = p.lean ? 8 : 13, j;
  for (j = n; j >= 1; j--) {
    var b = a-d*j*.24, h = max(2,rnd((n+2-j)*(1+.3*sin(f*30+j))*s*.8)), xx = x+cos(b)*r, yy = y+2+sin(b)*r*.55;
    R(g,xx-2,yy-h,4,h,c[1]); R(g,xx-1,yy-h+2,2,max(1,h-3),c[3]);
  }
  for (j = 1; j <= 5; j++) R(g,x+cos(a)*r*j/5-1,y-3+sin(a)*r*.55*j/5-1,3,3,c[5]);
  B(g,x+cos(a)*r-2,y-3+sin(a)*r*.55-2,4,3,c[3]);
});
// 이타치. 붉은 눈이 뜨이고 꺼지지 않는 검은 불이 붙는다. 까마귀가 흩어진다.
guest('narutto', ['#e0342c','#4a1a4a','#e0342c','#ff5a8a'], 'dark', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var grow = u01(f*3), n = p.lean ? 3 : 5, j;
  for (j = -3; j <= 3; j++) {
    var h = max(2,rnd((7-abs(j)*1.6)*3*s*grow*(1+.25*sin(f*26+j*2))));
    R(g,x+j*4-2,y+5-h-2,4,3,c[1]); R(g,x+j*4-2,y+5-h,4,h,c[2]);
  }
  for (j = 0; j < n; j++) {
    var a = j*T/n+.5, r = 8+36*f*s, xx = x+cos(a)*r, yy = y-12+sin(a)*r*.6-f*10, w = sin(f*40+j*2) > 0 ? -2 : 1;
    R(g,xx-4,yy+w,3,2,c[2]); R(g,xx+2,yy+w,3,2,c[2]); R(g,xx-1,yy,3,3,c[2]); R(g,xx,yy+1,1,1,c[1]);
  }
  if (f > .08) stamp(g,EYE,c,x,y-31*s,2);
  else R(g,x-10,y-31*s,20,2,c[1]);
});
// 리바이. 줄을 쏘아 날아든 뒤 두 칼이 팽이처럼 돈다.
guest('ribawi', ['#cfe8dc','#2a5f3f','#f4f1e6','#9affc0','#4a8b5c'], 'whirl', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var a = f*T*2.6+p.beat, r = 15*s, j;
  if (f < .5) dots(g,x+p.bx*.85,y+p.by*.85-8,x,y-6,4,1,c[3]);
  for (var k = 0; k < 2; k++) {
    var b = a+k*PI;
    if (!p.lean) for (j = 1; j <= 4; j++) R(g,x+cos(b-j*.3)*r-1,y-6+sin(b-j*.3)*r*.6-1,3,3,c[5]);
    for (j = 1; j <= 5; j++) R(g,x+cos(b)*r*j/5-1,y-6+sin(b)*r*.6*j/5-1,3,3,j > 3 ? W : c[1]);
  }
});
// 타쿠미. 미끄러지며 도는 바퀴 자국과 흰 연기. 짐칸의 두부는 흔들리지 않는다.
guest('taku', ['#f7d250','#4a4a58','#f4f4ee','#fff6b0'], 'swoosh', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), i, fx = x+p.dx*L*q, fy = y-3+p.dy*L*q;
  for (i = 0; i < 10; i++) {
    var l = L*q*i/9, w = sin(i/9*PI)*9*s, xx = x+p.dx*l-p.dy*w, yy = y+3+p.dy*l+p.dx*w;
    R(g,xx-p.dy*3,yy-p.dx*3,2,2,c[2]); R(g,xx+p.dy*3,yy+p.dx*3,2,2,c[2]);
  }
  for (i = 0; i < 6; i++) {
    var t = (i+1)/7, m = rnd(3+f*4*s);
    R(g,x+p.dx*L*q*t-p.dy*sin(t*PI)*9*s-m/2,y-2+p.dy*L*q*t-f*10*t-m/2,m,m,i%2 ? c[3] : '#c8ccd8');
  }
  R(g,fx+p.dx*9-p.dy*3-1,fy+p.dy*9-p.dx*3-1,3,3,c[1]); R(g,fx+p.dx*9+p.dy*3-1,fy+p.dy*9+p.dx*3-1,3,3,c[1]);
  B(g,fx-5,fy-4,10,6,W); R(g,fx-5,fy-1,10,2,K);
  B(g,fx-2,fy-10,5,4,c[3]);
});
// 이노스케. 멧돼지 탈이 앞장서고 이 빠진 두 칼이 뒤에서 긋는다.
guest('tanjiru', ['#8fb0e8','#3a4a6a','#6ad0ff','#c8e0ff','#8a94b0','#e0a090'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(84,p.reach), l = L*q, j, k;
  for (j = 0; j < 3; j++) {
    var b = l-12-j*10; if (b < 0) continue;
    for (k = 0; k < 3; k++) {
      var w = (k+1)*3*s, bx = x+p.dx*(b-k*3), by = y-5+p.dy*(b-k*3);
      R(g,bx-p.dy*w-1,by+p.dx*w-1,3,3,k ? c[1] : W); R(g,bx+p.dy*w-1,by-p.dx*w-1,3,3,k ? c[1] : W);
    }
  }
  for (j = 0; j < 5; j++) R(g,x+p.dx*l*j/5+sin(j*3)*3,y+4+p.dy*l*j/5-f*6,3,2,'#c8b090');
  stamp(g,BOAR,c,x+p.dx*l,y-7+p.dy*l+sin(f*30)*1.5,s > 1 ? 3 : 2);
});
// 영희. 인형이 고개를 돌린다. 초록 불이 붉은 불로 바뀌고 눈길이 운동장을 훑는다.
guest('youngi', ['#f39a2e','#a8322c','#e8342c','#ffb84a','#f6d8b8','#58d67c'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var red = f > .34, r = 46*s, hx = x, hy = y-38*s, q = u01((f-.34)/.5);
  ring(g,x,y+4,r,r*.5,p.lean ? 12 : 20,2,red ? c[3] : c[6],f*.6);
  stamp(g,DOLL,c,hx,hy,2,!red);
  if (red) {
    R(g,hx-3,hy-2,2,2,c[3]); R(g,hx+1,hy-2,2,2,c[3]);
    dots(g,hx,hy+2,x+(q*2-1)*r,y+4,8,2,c[3]);
  }
});
// 도깨비. 푸른 불이 타는 칼이 떠오르고 첫눈이 내린다.
guest('dokkaebi', ['#8ad4ff','#3c5a9a','#e8d9a0','#d8f4ff'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var up = 8*ease(u01(f*2)), top = y-36*s-up, n = p.lean ? 7 : 14, i;
  for (i = 0; i < n; i++) {
    var xx = x+(hs(i,3)-.5)*124*s, yy = y-54+((f*.8+hs(i+9,3))%1)*62;
    R(g,xx-1,yy-1,3,3,c[1]); R(g,xx,yy,1,1,W);
  }
  for (i = 0; i < 6; i++) { var h = rnd(3+2*sin(f*24+i*1.7)); R(g,x+(i%2 ? 2 : -4),top+3+i*4-h,2,h,c[1]); }
  B(g,x-1,top,3,26,'#dfe6f4'); B(g,x-4,top+26,9,2,c[3]); R(g,x-1,top+28,3,5,c[2]);
}, true);
// 우영우. 고래가 솟아 넘어간다. 좋은 생각이 났다.
guest('youngu', ['#4f9be8','#27447a','#a8e4ff','#7ad0ff'], 'water', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, wx = x+d*(f-.5)*38*s, wy = y-8-sin(f*PI)*30*s, i;
  for (i = 0; i < 12; i++) R(g,x-28*s+i*4.8*s,y+5+rnd(sin(i*.9+f*12)*2),3,2,i%2 ? c[3] : c[1]);
  for (i = -2; i <= 2; i++) {
    var e = f < .5 ? -1 : 1, h = rnd((6-abs(i)*2)*3*s*sin(u01(f < .5 ? f*2.6 : (f-.5)*2.6)*PI));
    if (h > 0) { R(g,x+d*e*19*s+i*3-1,y+5-h,3,h,c[3]); R(g,x+d*e*19*s+i*3-1,y+5-h,3,2,W); }
  }
  stamp(g,WHALE,c,wx,wy,s > 1 ? 3 : 2,d < 0);
  if (f > .3 && f < .7) for (i = 0; i < 3; i++) R(g,wx+d*8+(i-1)*3,wy-12*s-i%2*3-f*6,2,2,W);
});

// ── 다음 스무 명 (wi_parody2.js) ──
// 스티브 로저스. 둥근 방패가 날아갔다가 손으로 돌아온다.
guest('stibu', ['#e0443c','#1c3566','#3f7fe0','#ff6a5a'], 'shieldSlam', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = sin(u01(f*1.15)*PI), L = min(80,p.reach), sx = x+p.dx*L*q, sy = y-6+p.dy*L*q, i, yy, w;
  for (i = 1; i <= 8; i++) R(g,sx-p.dx*i*5*(f < .5 ? 1 : -1)-1,sy-p.dy*i*5*(f < .5 ? 1 : -1)-1,2,2,i%2 ? c[3] : W);
  var rr = [rnd(7*s),rnd(6*s),rnd(4*s),rnd(2*s)], cc = [K,c[1],W,c[3]];
  for (i = 0; i < 4; i++) for (yy = -3; yy < 3; yy++) {
    var h = rr[i]/3, m = (yy+.5)*h;
    w = rnd(Math.sqrt(max(0,rr[i]*rr[i]-m*m)));
    if (w > 0) R(g,sx-w,sy+rnd(yy*h),w*2,Math.ceil(h),cc[i]);
  }
  R(g,sx-1,sy-1,2,2,W);
  if (q > .93) spark(g,sx+p.dx*8,sy+p.dy*8,4,W);
});
// 토니 스타크. 손바닥의 둥근 빛에서 곧은 광선이 나가 꽂힌다.
guest('toni', ['#8fe8ff','#a8322c','#f2c84a','#ffe98a'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), sx = x+p.bx, sy = y+p.by-7, w = rnd((f < .6 ? 5 : 3)*s), n = p.lean ? 8 : 12, i, r = 22*s*ease(f);
  ring(g,x,y+3,r,r*.5,12,2,c[1],f);
  for (i = 0; i < n; i++) {
    var t = i/(n-1)*q, xx = sx+(x-sx)*t, yy = sy+(y-5-sy)*t;
    R(g,xx-w/2,yy-w/2,w,w,c[1]); R(g,xx-1,yy-1,w > 3 ? 3 : 2,w > 3 ? 3 : 2,W);
  }
  ring(g,sx,sy,5,5,8,2,c[3],-f*8);
  if (q >= 1) spark(g,x,y-5,rnd(6*s),W);
});
// 헐크. 두 주먹으로 땅을 내려친다. 금이 가고 돌이 튄다.
guest('hunk', ['#7ad84a','#7a4fa8','#c8a070','#b8ff6a','#6cc24a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.22)/.5)), i, j;
  if (f > .22) for (i = 0; i < 6; i++) {
    var a = i*T/6+.4;
    for (j = 1; j <= 4; j++) {
      var r = (5+j*7.5*s)*e, k = (hs(i*7+j,5)-.5)*.5;
      R(g,x+cos(a+k)*r-1,y+5+sin(a+k)*r*.5-1,j < 3 ? 3 : 2,2,j === 1 ? W : c[1]);
    }
    if (!p.lean && i%2) { var t = u01((f-.22)/.6); B(g,x+cos(a+.5)*(10+24*t)*s-1,y+2+sin(a+.5)*8-sin(t*PI)*22*s,3,3,c[3]); }
  }
  if (f < .6) { stamp(g,FIST,c,x-12*s,y-6-40*(1-q)*(1-q),2); stamp(g,FIST,c,x+12*s,y-6-40*(1-q)*(1-q),2); }
});
// 로키. 뿔 투구를 쓴 가짜 둘이 양옆에 섰다가 초록 조각으로 흩어진다.
guest('rokki', ['#4fc46a','#1f4a2a','#e8c64a','#8affa8','#e8d0b0'], 'dark', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), a0 = g.globalAlpha, i;
  for (var d = -1; d <= 1; d += 2) {
    var xx = x+d*(6+13*q)*s, yy = y-8;
    if (f < .62) {
      g.globalAlpha = a0*(.62+.38*sin(f*34+d));
      stamp(g,HORNS,c,xx,yy,s > 1 ? 3 : 2,d < 0);
      g.globalAlpha = a0;
    } else for (i = 0; i < 9; i++) {
      var t = (f-.62)/.38;
      R(g,xx+(hs(i,d+3)-.5)*14+d*t*10,yy-9+i*2-t*16*hs(i+4,2),3,2,i%3 ? c[1] : c[3]);
    }
    spark(g,xx-d*9,yy+2,2,c[3]);
  }
});
// 호크아이. 겨눈 자리마다 화살이 하나씩 박힌다.
guest('klintu', ['#b07ae8','#2c2238','#e8d2a0','#ff7ab0'], 'arrow', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.9, q = u01((f-(p.beat%5)*.05)*5), r = rnd((13-7*q)*s), i;
  var hx = x+ax*30*(1-q), hy = y-3+ay*30*(1-q);
  R(g,x-r-3,y+2,4,1,c[1]); R(g,x+r,y+2,4,1,c[1]); R(g,x,y+2-r*.5-2,1,3,c[1]); R(g,x,y+2+r*.5,1,3,c[1]);
  if (!p.lean) ring(g,x,y+2,r,r*.5,6,1,c[1],f*3);
  if (q > 0) {
    for (i = 1; i <= 6; i++) R(g,hx+ax*i*2+(q >= 1 ? sin(f*40)*i*.2 : 0),hy+ay*i*2,2,2,i > 4 ? c[1] : c[3]);
    B(g,hx-1,hy-1,2,2,W);
    if (q >= 1 && f < .7) spark(g,x,y-3,3,c[1]);
  }
});
// 스파이더맨. 발밑에서 거미줄이 사방으로 펴진다.
guest('pito', ['#f4f4f0','#2f4fa8','#e0342c','#fff4b0'], 'hook', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var r = 46*s*ease(u01(f*2.2)), ry = r*.55, i, j, k, a, a2, cy = y+4, n = p.lean ? 2 : 3;
  R(g,x-r,cy,rnd(r*2),1,c[1]); R(g,x,cy-ry,1,rnd(ry*2),c[1]);      // 곧은 살은 한 번에
  for (i = 0; i < 4; i++) {      // 비낀 살은 짧은 가로줄 넷으로 계단처럼
    a = i*T/4+T/8;
    for (j = 0; j < 4; j++) R(g,x+cos(a)*r*(j+.5)/4-r/9,cy+sin(a)*ry*(j+.5)/4,rnd(r/4.5)+1,1,c[1]);
  }
  for (k = 1; k <= 2; k++) for (i = 0; i < 8; i++) {      // 살 사이를 잇는 줄. 안으로 조금 처진다
    a = i*T/8; a2 = a+T/8;
    for (j = 0; j < n; j++) {
      var t = (j+.5)/n, m = r*k/2*(1-.12*sin(t*PI));
      R(g,x+(cos(a)*(1-t)+cos(a2)*t)*m-1,cy+(sin(a)*(1-t)+sin(a2)*t)*m*.55-1,2,2,k > 1 ? W : c[1]);
    }
  }
  B(g,x-2,cy-2,4,4,c[3]); R(g,x-1,cy-1,2,2,c[2]);
});
// 그루트. 덩굴이 자라 올라 잎을 틔우고 빛나는 씨가 떠오른다.
guest('grut', ['#8ad85a','#6a4a2c','#ffe98a','#c8ff7a'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), i, j;
  for (i = -2; i <= 2; i++) {
    var h = (22+(2-abs(i))*8)*s*q, xx = x+i*14*s, m = max(1,rnd(h/5));
    for (j = 0; j < 5; j++) R(g,xx+rnd(sin(j*.9+i+f*3)*2)-1,y+6-(j+1)*m,3,m,c[2]);
    if (q > .5) { B(g,xx-5,y+6-m*3,4,3,c[1]); B(g,xx+3,y+6-m*4.5,4,3,c[1]); }
  }
  if (q > .4) { R(g,x-2,y+6-rnd(38*s*q)+4,1,2,K); R(g,x+2,y+6-rnd(38*s*q)+4,1,2,K); }
  for (i = 0; i < (p.lean ? 4 : 8); i++) {
    var t = (f+hs(i,7))%1;
    R(g,x+(hs(i+2,7)-.5)*70*s+sin(f*6+i)*3,y-t*44*s,2,2,i%2 ? c[3] : W);
  }
}, true);
// 닥터 스트레인지. 불티가 튀는 둥근 문이 돌면서 열린다.
guest('toru', ['#ff9a2a','#a8481c','#ffe07a','#ffd24a'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var r = 18*s*ease(u01(f*2.5)), cy = y-12, i, j, a;
  ring(g,x,cy,r+2,r+2,16,2,c[2],f*6+.2);      // 어두운 테. 밝은 바닥에서도 고리가 읽힌다
  ring(g,x,cy,r,r,16,3,c[1],f*6);
  ring(g,x,cy,r*.62,r*.62,10,2,c[3],-f*8);
  if (!p.lean) for (i = 0; i < 4; i++) {
    a = i*T/4+f*2;
    dots(g,x+cos(a)*r,cy+sin(a)*r,x+cos(a+T/4)*r,cy+sin(a+T/4)*r,4,2,c[1]);
  }
  for (i = 0; i < 6; i++) {
    a = i*T/6+f*6;
    for (j = 1; j <= 2; j++) R(g,x+cos(a)*r-sin(a)*j*3*s,cy+sin(a)*r+cos(a)*j*3*s,2,2,j > 1 ? W : c[3]);
  }
});
// 타노스. 손가락을 튕긴다. 둘레가 먼지가 되어 날아간다.
guest('tanosu', ['#b07ae8','#5a3a7a','#f2c84a','#ff9ad8','#e0443c','#4f9be8','#58d67c','#c8a888'], 'thunderBig', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var t = u01((f-.3)/.7), n = p.lean ? 12 : 22, i, gy = y-36*s;
  if (f > .3) for (i = 0; i < n; i++) {
    var k = .5+hs(i+2,9), m = t*k < .45 ? 3 : t*k < .8 ? 2 : 1;
    R(g,x+(hs(i,9)-.5)*92*s+t*38*k,y+(hs(i+5,9)-.5)*50*s-t*20*k,m,m,i%2 ? c[8] : c[2]);
  }
  stamp(g,GLOVE,c,x,gy,s > 1 ? 3 : 2);
  if (f > .22 && f < .5) { spark(g,x+7,gy-10,rnd(6*s),W); ring(g,x+7,gy-10,(f-.22)*60,(f-.22)*60,8,1,c[3],0); }
});
// 앤트맨. 개미 떼가 줄지어 달린다. 맨 앞의 개미는 커졌다 작아졌다 한다.
guest('skat', ['#e0443c','#7a2a22','#d8d2c4','#ff8a5a'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), n = p.lean ? 7 : 12, i;
  for (i = 0; i < n; i++) {
    var l = L*q*(i+.5)/n, w = sin(i*2.1+f*20)*4*s, xx = x+p.dx*l-p.dy*w, yy = y+2+p.dy*l+p.dx*w;
    R(g,xx-2,yy+1,5,1,K); R(g,xx-1-p.dx*2,yy-1-p.dy*2,3,3,c[2]); R(g,xx+p.dx*2-1,yy+p.dy*2-1,2,2,c[1]);
  }
  var z = rnd((1+(rnd(f*5)%2))*s), fx = x+p.dx*L*q, fy = y-2+p.dy*L*q;
  for (i = -1; i <= 1; i++) R(g,fx+p.dx*i*z*2-p.dy*z*2-(abs(p.dx) > .5 ? 0 : z*2),fy+p.dy*i*z*2+(abs(p.dx) > .5 ? 0 : -z*.5),abs(p.dx) > .5 ? 1 : z*4,abs(p.dx) > .5 ? z*3 : 1,K);
  B(g,fx-p.dx*z*3-z*1.5,fy-p.dy*z*3-z*1.5,z*3,z*3,c[2]);
  B(g,fx-z,fy-z,z*2,z*2,c[1]);
  B(g,fx+p.dx*z*2.5-z,fy+p.dy*z*2.5-z,z*2,z*2,c[2]);
  R(g,fx+p.dx*z*4-p.dy*z,fy+p.dy*z*4-p.dx*z-z,1,z,c[3]); R(g,fx+p.dx*z*4+p.dy*z,fy+p.dy*z*4+p.dx*z-z,1,z,c[3]);
});
// 아라고른. 흰 나무 깃발이 서고 긴 칼이 둘레를 한 바퀴 벤다.
guest('gandal', ['#c9d2e4','#2a3a34','#e8c64a','#ffffff'], 'slash', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.6+d*T*1.15*ease(f), r = 30*s, i, n = p.lean ? 9 : 14;
  ring(g,x,y+4,r,r*.5,8,1,c[3],0);
  for (i = n; i >= 0; i--) {
    var b = a-d*i*.16, m = i < 3 ? 3 : 2;
    R(g,x+cos(b)*r-m/2,y+3+sin(b)*r*.5-m/2,m,m,i < 3 ? W : c[1]);
  }
  R(g,x-1,y-52+rnd(8*(1-ease(u01(f*3)))),1,40,c[3]);
  stamp(g,FLAG,c,x+9,y-40+rnd(8*(1-ease(u01(f*3)))),2);
});
// 짱구. 엉덩이를 흔들며 달려간다. 부리부리.
guest('jjangi', ['#f2d24a','#a86a3c','#e0443c','#ffe98a','#f6cfa8'], 'kick', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), wg = sin(f*38)*3, bx = x+p.dx*L*q+wg, by = y-6+p.dy*L*q, z = s > 1 ? 3 : 2, i;
  for (i = 1; i <= 6; i++) { var t = i/7; R(g,x+p.dx*L*q*t-2,y+3+p.dy*L*q*t-f*5,4,3,'#e8dcc8'); }
  stamp(g,BUTT,c,bx,by,z);
  for (var d = -1; d <= 1; d += 2) for (i = 0; i < 2; i++) {
    if ((sin(f*38) > 0) !== (d > 0)) continue;
    var ex = bx+d*(z*5+3+i*4);
    R(g,ex,by-4,1,2,c[1]); R(g,ex+d,by-2,1,4,c[1]); R(g,ex,by+2,1,2,c[1]);
  }
});
// 세일러 문. 초승달이 돌며 내려오고 하트가 터진다.
guest('sera', ['#ffd84a','#3f6fd0','#ff7ab8','#fff2a0'], 'holy', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), my = y-40+22*q, z = 2;      // 여러 칸에 겹쳐 뜨므로 각성해도 달은 키우지 않는다
  if (f < .58) {
    R(g,x-1,my+6,2,max(1,rnd(y-6-my)),c[3]);
    stamp(g,MOON,c,x,my,z,rnd(f*9+p.beat)%2 > 0);
  }
  else {
    stamp(g,HEART,c,x,y-9-8*f,s > 1 ? 2 : 1);
    if (!p.lean) { var a = f*5+p.beat; spark(g,x+cos(a)*14*s,y-9+sin(a)*9*s,2,c[1]); spark(g,x-cos(a)*14*s,y-9-sin(a)*9*s,2,c[1]); }
  }
});
// 스폰지밥. 뒤집개를 휘두르면 버거가 사방으로 뒤집힌다. 방울도 올라온다.
guest('ppopa', ['#f5cf3f','#8a5a2c','#8fe8ff','#fff07a','#e0a050','#58d67c'], 'punch', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), i;
  for (i = 0; i < 4; i++) {
    var a = i*T/4+.6, bx = x+cos(a)*24*s*q-4, by = y+sin(a)*10*s*q-sin(f*PI)*26*s, o = rnd(f*6+i)%2;
    R(g,bx-1,by-1,10,9,K); R(g,bx,by,8,2,c[5]); R(g,bx,by+(o ? 4 : 2),8,1,c[6]); R(g,bx,by+(o ? 2 : 3),8,2,c[2]); R(g,bx,by+5,8,2,c[5]);
  }
  var sx = x+sin(f*18)*12, sy = y-22;
  B(g,sx-3,sy-6,7,6,'#dfe6f4'); R(g,sx-1,sy-5,1,4,K); R(g,sx+1,sy-5,1,4,K); B(g,sx-1,sy,2,8,c[2]);
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var t = (f+hs(i,4))%1, ux = x+(hs(i+3,4)-.5)*64*s+sin(f*7+i)*2, uy = y+4-t*46;
    R(g,ux-1,uy-1,3,3,c[3]); R(g,ux,uy,1,1,W);
  }
});
// 아쿠아맨. 물고기 떼가 물결을 타고 몰려가고 맨 앞에 세 갈래 창이 선다.
guest('akua', ['#f0a02a','#2f7a5a','#7ad8ff','#ffd24a','#f2c84a'], 'water', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), n = p.lean ? 5 : 8, i, l, w, xx, yy;
  for (i = 0; i < 10; i++) { l = L*q*i/9; R(g,x+p.dx*l-1,y+4+p.dy*l+rnd(sin(i*1.1+f*14)*2),3,2,i%2 ? c[3] : W); }
  for (i = 0; i < n; i++) {
    l = L*q-8-i*8; if (l < 0) continue;
    w = sin(i*1.3+f*14)*6*s; xx = x+p.dx*l-p.dy*w; yy = y-6+p.dy*l+p.dx*w;
    R(g,xx-p.dx*4-1,yy-p.dy*4-2,2,4,c[1]); B(g,xx-2,yy-1,4,3,i%2 ? c[3] : c[1]); R(g,xx+p.dx,yy-1,1,1,K);
  }
  xx = x+p.dx*L*q; yy = y-6+p.dy*L*q;
  for (i = 1; i <= 5; i++) R(g,xx-p.dx*i*3-1,yy-p.dy*i*3-1,2,2,c[5]);
  for (i = -1; i <= 1; i++) { R(g,xx-p.dy*i*4-1,yy+p.dx*i*4-1,2,2,c[5]); B(g,xx+p.dx*4-p.dy*i*4-1,yy+p.dy*4+p.dx*i*4-1,2,2,i ? c[5] : W); }
});
// 코난. 시계 뚜껑의 겨눔 표가 조여들고 바늘이 날아가 꽂힌다. 맞으면 잠든다.
guest('gonan', ['#e0443c','#2f4fa8','#f4f0e8','#ff8a5a'], 'arrow', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), r = rnd((17-10*q)*s), cy = y-6, i;
  ring(g,x,cy,r,r,12,2,c[1],f*2);
  R(g,x-r-4,cy,5,1,c[1]); R(g,x+r,cy,5,1,c[1]); R(g,x,cy-r-4,1,5,c[1]); R(g,x,cy+r,1,5,c[1]);
  if (f < .32) for (i = 0; i < 4; i++) { var t = u01(q-i*.06); R(g,x+p.bx*(1-t),cy+(p.by-2)*(1-t),2,1,i ? c[3] : W); }
  else for (i = 0; i < 3; i++) {
    var k = 3+i, zx = x+7+i*7, zy = y-18-i*8-f*8;
    if (f < .36+i*.1) continue;
    R(g,zx-1,zy-1,k+2,k+2,K); R(g,zx,zy,k,1,c[3]); R(g,zx,zy+k-1,k,1,c[3]);
    for (var j = 1; j < k-1; j++) R(g,zx+k-1-j,zy+j,1,1,c[3]);
  }
});
// 사이타마. 그냥 주먹 한 번. 그런데 바람이 저 뒤까지 갈라진다.
guest('saita', ['#f2d24a','#b88a1c','#ffe98a','#ffffff','#e0443c'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, t = u01(f*6), k, j;
  for (k = 0; k < 3; k++) {
    var l = (f-.14-k*.1)*112*s; if (l <= 0) continue;
    var hw = 9+l*.42, sz = k ? 2 : 3;
    for (j = -5; j <= 5; j++) {
      var e = j/5, d = l*(1-e*e*.25);
      R(g,x+ax*d-ay*e*hw-1,y-6+ay*d+ax*e*hw-1,sz,sz,k === 1 ? c[3] : W);
    }
  }
  for (j = 0; j < 3; j++) for (k = -1; k <= 1; k += 2) {      // 저 뒤의 구름이 둘로 갈라진다
    var cx = x+ax*26+k*(7+u01(f*1.6)*20*s+j*9), cy = y-36-(j%2)*3;
    R(g,cx-4,cy,9,4,W); R(g,cx-2,cy-2,5,2,W);
  }
  if (f < .58) stamp(g,FIST,c,x+p.bx*(1-t)-ax*5,y-6+p.by*(1-t)-ay*5,2);
});
// 도라에몽. 흰 주머니에서 문, 대나무 날개, 단팥빵, 방울이 튀어나온다.
guest('doraeng', ['#4fa8f0','#2a5fa8','#f2d24a','#8ad4ff','#ff8ab8','#b87a3c'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  stamp(g,POCKET,c,x,y+1,2);
  for (var i = 0; i < 4; i++) {
    var q = ease(u01((f-i*.09)*2.3)); if (q <= 0) continue;
    var a = (-1.05+i*.7), gx = x+sin(a)*32*s*q, gy = y-2-cos(a)*18*s*q-sin(q*PI)*14, z = s > 1 ? 2 : 1;
    if (i === 0) { B(g,gx-3*z,gy-5*z,6*z,10*z,c[5]); R(g,gx+z,gy,z,z,c[3]); }
    else if (i === 1) { var w = rnd(f*14)%2 ? 9*z : 3*z; B(g,gx,gy-2*z,z,5*z,c[3]); B(g,gx-rnd(w/2),gy-3*z,w,z,c[3]); }
    else if (i === 2) { B(g,gx-4*z,gy-2*z,8*z,4*z,c[6]); R(g,gx-4*z,gy-z,8*z,z,'#5a3018'); }
    else { B(g,gx-2*z,gy-2*z,4*z,4*z,c[3]); R(g,gx-2*z,gy-z,4*z,1,K); R(g,gx,gy+z,1,z,K); }
    if (!p.lean) spark(g,gx+6*z,gy-6*z,1,c[1]);
  }
}, true);
// 엘사. 얼음 가시가 가운데부터 차례로 솟는다.
guest('elssa', ['#8fdcff','#2f6fa8','#f4f8ff','#d8f6ff'], 'iceBreak', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  for (var i = -3; i <= 3; i++) {
    var a = abs(i), h = (32-a*7)*s*ease(u01((f-a*.04)*4)), bx = x+i*7*s, by = y+5+(a%2)*3;
    if (h < 2) continue;
    var h1 = rnd(h*.45), h2 = rnd(h*.35), h3 = max(1,rnd(h*.2));
    R(g,bx-3,by-h1,6,h1,c[2]); R(g,bx-3,by-h1,5,h1,c[1]);
    R(g,bx-2,by-h1-h2,4,h2,c[2]); R(g,bx-2,by-h1-h2,3,h2,c[1]);
    R(g,bx-1,by-h1-h2-h3,2,h3,c[1]); R(g,bx-2,by-h1-h2+1,1,rnd(h*.6),W);
  }
  if (f > .25 && !p.lean) for (i = -1; i <= 1; i++) spark(g,x+i*19*s,y-24*s+abs(i)*12-sin(f*6+i)*3,2,c[3]);
});
// 볼드모트. 지팡이 끝에서 초록 빛이 꺾이며 나가고 해골과 뱀이 떠오른다.
guest('beida', ['#5ae06a','#1f6a3a','#c8ffd0','#a8ff5a'], 'dark', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-8, m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, nx = -p.by/m, ny = p.bx/m, q = u01(f*5), i, n = p.lean ? 7 : 10, w = f < .35 ? 3 : 2;
  if (f < .62) for (i = 0; i <= n; i++) {
    var t = i/n*q, k = i && i < n ? (hs(i,rnd(f*8)+p.beat)-.5)*9 : 0, xx = sx+(x-sx)*t+nx*k, yy = sy+(y-6-sy)*t+ny*k;
    R(g,xx-1,yy-1,w,w,c[1]); R(g,xx,yy,1,1,W);
  }
  if (q >= 1) spark(g,x,y-6,rnd(6*s),c[1]);
  if (f > .2) {
    var ky = y-30*s-4*f;
    for (i = 0; i < 9; i++) R(g,x+rnd(sin(i*.9+f*8)*(1+i*.4)),ky+5+i*2,2,2,i === 8 ? W : i%2 ? c[2] : c[1]);
    stamp(g,SKULL,c,x,ky,s > 1 ? 3 : 2);
  }
});
})();
