// 우리 만화와 웹툰에서 온 서른 명(wi_kr.js)의 필살기 연출. 손님 영웅 연출(wi_parody_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_KR_IDS) return;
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
// 둥근 덩이. 줄 수는 크기와 상관없이 여섯이다.
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
// 둥근 덩이. 줄 수는 크기와 상관없이 여섯이다.
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var ROBOT = ['...030...','..01110..','.0111110.','.0144410.','.0141410.','.0111110.','003333300','013111310','011131110','.0110110.'];
var SHOE = ['..0000...','.022220..','0222222000','0222222220','.000000000'].map(function (r) { return (r + '..........').slice(0, 10); });
var BOOK = ['000000000','044404440','041404140','044404440','041404140','044404440','000000000'];
var BOWL = ['.3.3.3...','..3.3.3..','000000000','044444440','.0444440.','..00000..'];
var CARD = ['00000','01110','01310','01110','00000'];
var CROWN = ['3...3...3','33.333.33','333333333','.3333333.'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_kr_' + id;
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

// ── 보병 ──
// 유중혁. 한 칼. 검은 칼자국 하나가 금빛 테를 두르고 지나간다.
guest('junghyuk', ['#f7c75b','#16161e','#c9d2e4','#fff1b6'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, q = u01(f*5), n = p.lean ? 7 : 11, i;
  for (i = 0; i < n && i <= q*(n-1); i++) {
    var t = i/(n-1)-.5, w = rnd((1-abs(t)*2)*4*s)+1, xx = x+(ax*.4-ay)*t*40*s, yy = y-7+(ay*.4+ax)*t*40*s;
    R(g,xx-w-1,yy-w-1,w*2+2,w*2+2,c[1]); R(g,xx-w,yy-w,w*2,w*2,c[2]);
  }
  if (q >= 1 && f < .6) { spark(g,x,y-7,rnd(6*s),W); R(g,x-20*s,y-7,rnd(40*s),1,W); }
});
// 이그리트. 붉은 기사가 큰 칼을 내리긋고 칼바람이 길게 뻗는다.
guest('igris', ['#e0443c','#5a1c1c','#c9d2e4','#b08aff'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), L = min(84,p.reach), n = p.lean ? 8 : 12, hz = abs(p.dx) >= abs(p.dy), i;
  for (i = 0; i < n && i <= q*n; i++) {
    var l = L*i/n, h = rnd((10-abs(i-n/2)*.9)*s)+2, xx = x+p.dx*l, yy = y-4+p.dy*l;
    R(g,xx-(hz ? 2 : h/2),yy-(hz ? h/2 : 2),hz ? 5 : h,hz ? h : 5,i%2 ? c[1] : c[2]); R(g,xx-1,yy-1,2,2,W);
  }
  B(g,x+p.dx*4-1,y-30+rnd(22*q),3,18,c[3]); R(g,x+p.dx*4-4,y-13+rnd(22*q),9,2,'#f7c75b');
});
// 훈이. 큰 쇠 사람이 내려앉아 둘레를 쓸어 낸다.
guest('hooni', ['#6a9aff','#27447a','#e0443c','#a8c8ff'], 'shieldSlam', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), e = ease(u01((f-.28)/.72)), r = 32*s*e, z = s > 1 ? 4 : 3;
  if (f > .28) { ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0); ring(g,x,y+4,r*.6,r*.3,8,2,W,.4); }
  R(g,x-10*s,y+5,rnd(20*s),3,'#1b162688');
  stamp(g,ROBOT,c,x,y-8-z*3-50*(1-q)*(1-q),z);
});
// ── 기병 ──
// 하니. 이를 악물고 달린다. 먼지와 땀방울, 그리고 끊어지는 결승선.
guest('hani', ['#e0443c','#7a1c20','#ffffff','#ff8a5a'], 'kick', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), l = L*q, n = p.lean ? 4 : 7, i, fx = x+p.dx*l, fy = y+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, m = rnd(3+t*3); R(g,x+p.dx*l*t-m/2,y+4+p.dy*l*t-f*6*(1-t)-m/2,m,m,'#e8dcc8'); }
  for (i = 0; i < 3; i++) R(g,fx-p.dx*(8+i*5)-(p.dx ? 3 : 0),fy-10+i*5,p.dx ? 7 : 1,p.dx ? 1 : 7,W);
  stamp(g,SHOE,[K,c[1],W],fx,fy+2-abs(sin(f*26))*5,2,p.dx < 0);
  var gx = x+p.dx*(L+6), gy = y-7+p.dy*(L+6), cut = q > .92 ? rnd(8*s) : 0;
  R(g,gx-(p.dx ? 1 : 12)-(p.dx ? 0 : cut),gy-(p.dx ? 12 : 1)-(p.dx ? cut : 0),p.dx ? 2 : 10,p.dx ? 10 : 2,c[3]); R(g,gx-(p.dx ? 1 : -2)+(p.dx ? 0 : cut),gy+(p.dx ? 2 : -1)+(p.dx ? cut : 0),p.dx ? 2 : 10,p.dx ? 10 : 2,c[3]);
});
// 라크. 붉은 창이 곧게 꿰뚫고 뒤로 돌조각이 튄다.
guest('rak', ['#e0443c','#3f8a4a','#ffb03a','#ff8a5a'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), L = min(94,p.reach), l = L*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var t = i/n; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t-1,3,3,i%2 ? c[1] : c[3]); }
  for (i = 0; i < 5; i++) { var w = (4-i)*1.4*s; R(g,x+p.dx*(l+i*3)-p.dy*w-1,y-7+p.dy*(l+i*3)+p.dx*w-1,3,3,W); R(g,x+p.dx*(l+i*3)+p.dy*w-1,y-7+p.dy*(l+i*3)-p.dx*w-1,3,3,W); }
  if (!p.lean) for (i = 0; i < 5; i++) { var u = u01(q*1.3-i*.12); B(g,x+p.dx*l*(i+1)/6-1,y+2+p.dy*l*(i+1)/6-rnd(sin(u*PI)*14*s),3,3,'#9a8a7a'); }
});
// 기영이. 고무신 한 짝이 앞서 날아가고 바나나 껍질이 뒤에 남는다.
guest('kiyoung', ['#f5cf3f','#22222c','#ffffff','#fff07a'], 'swoosh', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, i;
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*5,4,3,'#e8dcc8');
  stamp(g,SHOE,[K,c[2],c[2]],x+p.dx*l,y-10+p.dy*l-sin(f*PI)*14*s,s > 1 ? 3 : 2,(rnd(f*10)%2 > 0) !== (p.dx < 0));
  var bx = x+p.dx*l*.45, by = y+3+p.dy*l*.45;
  R(g,bx-4,by-1,9,3,K); R(g,bx-3,by,7,1,c[1]); R(g,bx-5,by-3,3,3,c[1]); R(g,bx+3,by-3,3,3,c[1]); R(g,bx-1,by-4,2,3,'#7a4a2c');
});
// ── 비병 ──
// 뽀로로. 하늘에서 파란 것이 내리꽂히고 눈덩이가 사방으로 튄다.
guest('pororo', ['#6a9aff','#27447a','#f2a03a','#a8c8ff'], 'quakeHit', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), by = y-8-64*(1-q*q), n = p.lean ? 5 : 8, i, r = rnd(7*s);
  R(g,x-r,y+5,r*2,3,'#1b162688');
  if (q < 1 || f < .5) { disc(g,x,by,r+1,K); disc(g,x,by,r,c[1]); R(g,x-rnd(r*.5),by,r,rnd(r*.6),W); R(g,x-1,by+1,3,2,c[3]); R(g,x-r,by-r+1,r*2,2,'#d8a04a'); }
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,W,0); for (i = 0; i < n; i++) { var a = i*T/n+.3; B(g,x+cos(a)*(8+22*e)*s-2,y+sin(a)*8*s-rnd(sin(e*PI)*18*s)-2,4,4,W); } }
});
// 도우너. 바이올린 소리가 별과 음표가 되어 꽂힌다.
guest('douner', ['#ffe45c','#a85a2c','#8fd0ff','#fff6a0'], 'chant', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*4), ny = y-40+30*q, i;
  if (q <= 0) return;
  if (q < 1) { B(g,x-2,ny,4,3,c[1]); R(g,x+1,ny-7,1,7,K); R(g,x+1,ny-7,4,2,K); R(g,x-1,ny-10,1,3,c[3]); }
  else { spark(g,x,y-8,rnd(5*s),c[1]); if (!p.lean) for (i = 0; i < 4; i++) { var a = i*T/4+f*6; R(g,x+cos(a)*11*s-1,y-8+sin(a)*8*s-1,2,2,i%2 ? c[3] : W); } ring(g,x,y+4,9*s,4.5*s,6,1,c[3],f*3); }
});
// 베르. 울부짖음이 푸른 고리로 번져 겁을 준다.
guest('beru', ['#6ac4ff','#2a2a40','#b8ff9a','#8aff9a'], 'shout', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.06, k = ((f-d)*2.2)%1, i;
  if (f <= d) return;
  ring(g,x,y-7,(15-11*k)*s,(15-11*k)*s,p.lean ? 6 : 9,2,c[1],k*2);
  for (i = -1; i <= 1; i += 2) { R(g,x+i*6*s-1,y-22*s,2,7,c[2]); R(g,x+i*9*s-1,y-25*s,2,5,c[2]); R(g,x+i*4*s-1,y-16*s,2,3,W); }
  if (f > d+.3) R(g,x-1,y-9,3,3,W);
});
// ── 해병 ──
// 고길동. 빗자루를 한 바퀴 휘두른다. 먼지가 인다.
guest('gildong', ['#d8b070','#7a4a2c','#ffffff','#ffe08a'], 'whirl', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.4+d*T*1.3*ease(f), r = 26*s, n = p.lean ? 6 : 10, i;
  for (i = n; i >= 1; i--) { var b = a-d*i*.2, m = rnd(3+i*.3); R(g,x+cos(b)*r-m/2,y+2+sin(b)*r*.55-m/2,m,m,'#e8dcc8'); }
  for (i = 1; i <= 5; i++) R(g,x+cos(a)*r*i/6-1,y-4+sin(a)*r*.55*i/6-1,3,3,c[2]);
  var hx = x+cos(a)*r, hy = y-4+sin(a)*r*.55;
  B(g,hx-4,hy-4,8,8,c[1]); R(g,hx-4,hy-4,8,2,'#e0443c'); R(g,hx-2,hy-1,1,5,c[2]); R(g,hx+1,hy-1,1,5,c[2]);
  if (!p.lean) { R(g,x-3,y-30,2,6,c[3]); R(g,x+3,y-32,2,7,c[3]); R(g,x-8,y-27,2,4,c[3]); }
});
// 크롱. 꼬리로 한 바퀴 쓸고 발을 구른다.
guest('crong', ['#7ac45a','#3f8a4a','#f2e08a','#b8ff6a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = 1+d*T*1.1*ease(f), r = 24*s, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var b = a-d*i*.22, w = max(2,rnd((7-i*.5)*s)); B(g,x+cos(b)*r*(1-i*.03)-w/2,y+1+sin(b)*r*.5-w/2,w,w,i ? c[1] : c[3]); }
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[3],0);
  if (f < .4) { B(g,x-9,y-22,5,5,c[1]); B(g,x+5,y-25,5,5,c[1]); R(g,x-8,y-21,2,2,W); R(g,x+6,y-24,2,2,W); }
});
// 둘리. 호이! 손끝의 별이 날아가 얼음 섞인 물이 쏟아진다.
guest('dooly', ['#8fdcff','#2f6fa8','#ffe45c','#d8f6ff'], 'water', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), r = 30*s*q, n = p.lean ? 5 : 9, i;
  ring(g,x,y+4,r,r*.5,12,2,c[1],0);
  for (i = 0; i < n; i++) {
    var u = (f*1.3+hs(i,7))%1, xx = x+(hs(i+3,7)-.5)*50*s, yy = y-46+u*50;
    if (i%3) { R(g,xx-1,yy-3,2,6,c[1]); R(g,xx-1,yy+2,2,2,W); } else { B(g,xx-3,yy-3,6,6,c[4]); R(g,xx-2,yy-2,2,2,c[1]); }
  }
  for (i = 0; i < 6; i++) R(g,x-r*.8+i*r*.32,y+3+(i%2)*3,rnd(r*.2)+1,1,W);
  if (f < .35) spark(g,x+p.bx*(1-u01(f*4)),y+p.by*(1-u01(f*4))-12,4,c[3]);
});
// ── 창병 ──
// 성진우. 일어나라. 발밑의 그림자에서 병사들이 솟는다.
guest('jinwoo', ['#8a7aff','#16161e','#c8b8ff','#b08aff'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 26*s*q, i, n = p.lean ? 3 : 5;
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,x-w,y+3+i*3,w*2,3,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.6, up = ease(u01((f-.15-i*.05)*2.6)), sx = x+cos(a)*r*.8, sy = y+6+sin(a)*r*.4-16*s*up;
    if (up <= 0) continue;
    R(g,sx-3,sy,6,rnd(12*s*up)+2,c[2]); R(g,sx-2,sy-4,4,4,c[2]); R(g,sx-1,sy-3,1,1,c[1]); R(g,sx+1,sy-3,1,1,c[1]); R(g,sx+3,sy-8,1,rnd(10*s*up),c[3]);
  }
});
// 밤. 검은 바늘이 곧게 나아가고 푸른 기운이 감긴다.
guest('bam', ['#6ac4ff','#22222c','#f7c75b','#ff7a7a'], 'thunderBig', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), L = min(84,p.reach), l = L*q, n = p.lean ? 8 : 14, i;
  for (i = 0; i < n; i++) { var t = i/n, a = t*9-f*14, w = sin(a)*6*s; R(g,x+p.dx*l*t-p.dy*w-1,y-7+p.dy*l*t+p.dx*w-1,cos(a) > 0 ? 3 : 2,cos(a) > 0 ? 3 : 2,cos(a) > 0 ? c[1] : W); }
  for (i = 0; i < 8; i++) R(g,x+p.dx*(l-i*4)-1,y-7+p.dy*(l-i*4)-1,i ? 2 : 3,i ? 2 : 3,i === 3 ? c[3] : i ? c[2] : W);
  if (q >= 1) spark(g,x+p.dx*l,y-7+p.dy*l,rnd(5*s),c[1]);
});
// 차현수. 팔이 날 선 날개로 펼쳐져 둘레를 벤다.
guest('hyunsu', ['#b08ae8','#2a2040','#e0c8ff','#ff7ab8'], 'slash', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2+d*T*1.1*ease(f), n = p.lean ? 4 : 6, i, j;
  for (i = 0; i < n; i++) {
    var b = a-d*i*.34, len = (30-i*3)*s;
    for (j = 1; j <= 4; j++) { var w = 5-j; R(g,x+cos(b)*len*j/4-w/2,y-5+sin(b)*len*.55*j/4-w/2,w+1,w+1,j === 4 ? W : i%2 ? c[1] : c[2]); }
  }
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});
// ── 궁병 ──
// 쿤. 빛나는 등대 상자가 하나씩 떠서 빛줄기를 내리쏜다.
guest('khun', ['#8fe8ff','#3f6fd0','#ffffff','#c8f6ff'], 'runeTick', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = ease(u01((f-d)*3)), z = rnd(4*s), ly = y-34*s, i;
  if (q <= 0) return;
  B(g,x-z,ly-z,z*2,z*2,c[1]); R(g,x-z+1,ly-z+1,z,2,W); R(g,x-1,ly-1,2,2,c[2]);
  if (f > d+.25) { for (i = 0; i < 5; i++) R(g,x-1,ly+z+2+i*(y-8-ly-z)/5,i%2 ? 3 : 2,3,i%2 ? W : c[1]); ring(g,x,y+4,8*s,4*s,6,2,c[1],f*4); }
  if (!p.lean) { R(g,x-z-3,ly,2,1,W); R(g,x+z+1,ly,2,1,W); }
});
// 희동이. 젖병과 딸랑이가 날아와 맞고, 깨문 자국이 남는다.
guest('huidong', ['#ffe45c','#e8862a','#8fd0ff','#ff9db8'], 'punch', 'hop', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.8, d = (p.beat%5)*.05, q = u01((f-d)*4.5), i;
  if (q <= 0) return;
  if (q < 1) { var bx = x+ax*30*(1-q), by = y-8+ay*30*(1-q); if (p.beat%2) { B(g,bx-2,by-4,4,7,W); R(g,bx-1,by-6,2,2,c[1]); R(g,bx-2,by-1,4,1,c[3]); } else { B(g,bx-3,by-3,6,6,c[1]); R(g,bx-1,by+3,2,4,c[2]); } return; }
  for (i = 0; i < 6; i++) { var a = i*T/6+.5; R(g,x+cos(a)*6*s-1,y-8+sin(a)*5*s-1,2,2,W); }
  if (f < d+.6) spark(g,x,y-8,rnd(4*s),c[1]);
});
// 고니. 화투 한 장이 돌면서 곧게 날아간다.
guest('goni', ['#e0443c','#22222c','#ffe45c','#ff8a5a'], 'swoosh', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, cx = x+p.dx*l, cy = y-7+p.dy*l, z = s > 1 ? 3 : 2, flip = rnd(f*18)%2, i;
  for (i = 1; i <= 8; i++) R(g,cx-p.dx*i*5-1,cy-p.dy*i*5-1+(i%2 ? 2 : -2),2,2,i%2 ? c[1] : W);
  if (flip) stamp(g,CARD,c,cx,cy,z); else { B(g,cx-z,cy-z*2.5,z*2,z*5,c[1]); R(g,cx-z+1,cy-1,z*2-2,2,c[3]); }
  if (!p.lean) for (i = 0; i < 3; i++) { var u = (f*2+i/3)%1; R(g,x+p.dx*l*(.2+i*.25)-2,y-4+p.dy*l*(.2+i*.25)+u*10,4,3,i%2 ? c[1] : W); }
});
// ── 승려 ──
// 진모리. 뒤돌려 차기 한 방. 바람이 초승달 꼴로 감긴다.
guest('mori', ['#6ac4ff','#27447a','#ffffff','#ffe45c'], 'kick', 'spin', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, a0 = Math.atan2(m ? -p.by : p.dy, m ? -p.bx : p.dx), sw = ease(u01(f*3))*4.4, n = p.lean ? 8 : 13, i;
  for (i = 0; i < n; i++) { var t = i/(n-1), a = a0+2.2-sw*t, r = (14+6*sin(t*PI))*s, w = rnd(sin(t*PI)*3)+2; R(g,x+cos(a)*r-w/2,y-7+sin(a)*r*.8-w/2,w,w,t > .7 ? W : c[1]); }
  var e = ease(u01((f-.25)/.75)); ring(g,x,y+4,26*s*e,13*s*e,10,2,c[1],0);
  for (i = 0; i < 3; i++) R(g,x+ax*(14+i*9)*s*e-1,y-7-i*3,3,2,W);
});
// 박형석. 본 대로 따라 하는 주먹이 잔상을 남기며 꽂힌다.
guest('hyungseok', ['#c9d2e4','#3a3a48','#ffffff','#fff1b6','#f2d6b0'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%5)*.05, q = u01((f-d)*5), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, i;
  if (q <= 0) return;
  for (i = 2; i >= 0; i--) { var o = (1-q)*20+i*5; if (i && q >= 1) continue; R(g,x+ax*o-3,y-8+ay*o-3,7,6,i ? c[1] : K); if (!i) { R(g,x+ax*o-2,y-8+ay*o-2,5,4,c[5]); R(g,x+ax*o-2,y-7+ay*o,5,1,K); } }
  if (q >= 1 && f < d+.6) { spark(g,x-ax*3,y-8-ay*3,rnd(5*s),W); R(g,x-ax*9-1,y-8-ay*9-1,2,2,c[1]); }
});
// 또치. 긴 다리로 걷어차고 깃털이 흩날린다.
guest('ttochi', ['#f2a03a','#8a5a3c','#ffffff','#ffc86a'], 'kick', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2.2+d*T*.9*ease(u01(f*1.6)), r = 26*s, n = p.lean ? 5 : 9, i;
  for (i = 1; i <= 6; i++) R(g,x+cos(a)*r*i/6-1,y-6+sin(a)*r*.55*i/6-1,3,3,c[1]);
  B(g,x+cos(a)*r-3,y-6+sin(a)*r*.55-2,7,4,'#f5cf3f');
  for (i = 0; i < n; i++) { var u = (f+hs(i,5))%1, fx = x+(hs(i+2,5)-.5)*60*s+sin(f*6+i)*3, fy = y-34+u*38; R(g,fx,fy,1,5,i%2 ? c[3] : c[2]); R(g,fx-1,fy+1,3,2,i%2 ? c[3] : c[2]); }
  ring(g,x,y+4,28*s*ease(f),14*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});
// ── 신관 ──
// 덕춘. 등불이 떠오르고 나비가 둘레를 돈다.
guest('dukchun', ['#ffd0a0','#c8322c','#8fd0ff','#fff1b6'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var up = ease(u01(f*2)), ly = y-22-14*up, n = p.lean ? 3 : 6, i;
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
  B(g,x-4,ly-6,8,11,c[2]); R(g,x-3,ly-4,6,7,c[4]); R(g,x-1,ly-2,2,3,'#ffe45c'); R(g,x,ly-10,1,4,K);
  for (i = 0; i < n; i++) { var a = i*T/n+f*4, bx = x+cos(a)*24*s, by = y-16+sin(a)*10*s, w = sin(f*30+i) > 0 ? 2 : 1; R(g,bx-w-1,by-1,w,3,i%2 ? c[3] : '#ff9db8'); R(g,bx+1,by-1,w,3,i%2 ? c[3] : '#ff9db8'); R(g,bx,by,1,2,K); }
}, true);
// 신비. 방망이를 뚝딱 두드리면 금빛이 쏟아진다.
guest('sinbi', ['#ffe45c','#8a5a2c','#7ac45a','#fff6a0'], 'holy', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var hit = sin(f*T*3), n = p.lean ? 5 : 10, i, cy = y-26-(hit > 0 ? 0 : 5);
  B(g,x-3,cy-8,7,12,c[2]); R(g,x-1,cy+4,3,7,'#5a3a1c'); R(g,x-5,cy-5,2,2,'#d8b070'); R(g,x+4,cy-2,2,2,'#d8b070'); R(g,x-1,cy-10,2,2,'#d8b070');
  if (hit > .6) { spark(g,x,cy+12,rnd(5*s),c[1]); }
  for (i = 0; i < n; i++) { var u = (f*1.2+hs(i,3))%1, a = hs(i+4,3)*T, r = (6+u*34)*s; B(g,x+cos(a)*r-1,y-10+sin(a)*r*.5-sin(u*PI)*16-1,3,3,i%3 ? c[1] : W); }
}, true);
// 김독자. 책이 펼쳐지고 읽은 줄이 별이 되어 흩어진다.
guest('dokja', ['#8fd0ff','#3a3a58','#ffffff','#c8f0ff'], 'runeTick', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), n = p.lean ? 5 : 10, i, by = y-26-6*q;
  stamp(g,BOOK,[K,c[1],c[2],c[3],'#fff1b6'],x,by,s > 1 ? 3 : 2);
  for (i = 0; i < n; i++) { var t = u01(f*1.6-i*.06), a = i*T/n-1.2, r = (10+34*t)*s; if (t > 0) { R(g,x+cos(a)*r-1,by+sin(a)*r*.6-1,i%3 ? 2 : 3,i%3 ? 2 : 3,i%2 ? c[1] : W); if (i%3 === 0) R(g,x+cos(a)*r*.7,by+sin(a)*r*.42,1,1,c[1]); } }
  ring(g,x,y+4,30*s*q,15*s*q,p.lean ? 8 : 12,2,c[1],0);
}, true);
// ── 법사 ──
// 최종인. 불로 빚은 창이 날아가 꽂히고 불기둥이 선다.
guest('jongin', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = -p.bx/m, ay = -p.by/m, q = u01(f*4.5), sx = x+p.bx*(1-q), sy = y+p.by*(1-q)-8, i;
  if (q < 1) { for (i = 0; i < 7; i++) { var w = i < 2 ? 2 : i < 5 ? 4 : 3; R(g,sx-ax*i*4-w/2,sy-ay*i*4-w/2,w,w,i < 2 ? W : i%2 ? c[1] : c[3]); } return; }
  for (i = -2; i <= 2; i++) { var h = max(2,rnd((34-abs(i)*9)*s*sin(u01((f-.22)*1.5)*PI)*(1+.2*sin(f*30+i)))); R(g,x+i*4-2,y+4-h,4,h,abs(i) > 1 ? c[2] : c[1]); R(g,x+i*4-1,y+6-h,2,max(1,h-5),c[3]); }
  ring(g,x,y+4,18*s*ease(f),9*s*ease(f),8,2,c[1],0);
});
// 라이. 붉은 기운이 둘레를 덮고 모두가 무릎을 꿇는다.
guest('rai', ['#e0342c','#5a1018','#ff9a8a','#ff5a6a'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 44*s*q, n = p.lean ? 6 : 10, i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0); ring(g,x,y+4,r*.66,r*.33,10,2,c[2],.3);
  for (i = 0; i < n; i++) { var a = i*T/n+.3, k = r*(.35+.6*hs(i,4)), h = rnd((10+8*hs(i+2,4))*s*q*(1-.3*sin(f*12+i))); R(g,x+cos(a)*k-1,y+4+sin(a)*k*.5-h,2,h,c[1]); R(g,x+cos(a)*k-1,y+4+sin(a)*k*.5-h,2,2,c[3]); }
  for (i = -1; i <= 1; i += 2) { R(g,x+i*10,y-40+rnd(12*q),2,12,c[1]); R(g,x+i*10-2,y-34+rnd(12*q),6,2,c[1]); }
});
// 강림. 붉은 밧줄이 날아가 둘레를 감아 묶는다.
guest('gangrim', ['#e0443c','#5a1c1c','#ffe45c','#6ac4ff'], 'hook', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.2)*2.4)), r = 28*s*(1-.45*e), n = p.lean ? 10 : 16, i;
  if (f < .35) dots(g,x+p.bx,y+p.by-8,x+p.bx*(1-q),y+p.by*(1-q)-8,6,2,c[1]);
  if (q >= 1) for (i = 0; i < n; i++) { var a = i*T/n+f*5; B(g,x+cos(a)*r-1,y-6+sin(a)*r*.5+rnd(sin(a*3)*2)-1,3,2,i%2 ? c[1] : c[2]); }
  if (e >= 1 && f < .8) { spark(g,x,y-8,rnd(4*s),c[3]); R(g,x-1,y-22,2,6,c[3]); }
});
// ── 사교 ──
// 한수영. 또 하나의 내가 검은 불을 두르고 덮친다.
guest('sooyoung', ['#7a5ad8','#1a1428','#c8b8ff','#b08aff'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.4)), sx = x+p.bx*(1-q), sy = y+p.by*(1-q), i;
  for (i = 1; i <= 3; i++) { var o = (1-q)*i*.12; if (q < 1) R(g,x+p.bx*(1-q+o)-3,y+p.by*(1-q+o)-14,6,12,c[2]); }
  R(g,sx-4,sy-15,8,13,K); R(g,sx-3,sy-14,6,11,c[2]); R(g,sx-3,sy-19,6,5,K); R(g,sx-2,sy-18,1,1,c[1]); R(g,sx+1,sy-18,1,1,c[1]);
  if (q >= 1) for (i = -2; i <= 2; i++) { var h = max(2,rnd((18-abs(i)*5)*s*(1+.25*sin(f*28+i)))); R(g,x+i*4-2,y+3-h,4,h,c[2]); R(g,x+i*4-2,y+3-h,4,2,c[1]); }
});
// 프랑켄슈타인. 보랏빛 창이 하늘에서 내리꽂힌다.
guest('frank', ['#b08ae8','#3a2060','#e0c8ff','#ff7ab8'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), ty = y-6-70*(1-q*q), L = rnd(34*s), n = p.lean ? 5 : 8, i;
  R(g,x-2,ty-L,5,L,K); R(g,x-1,ty-L+1,3,L-2,c[2]); R(g,x,ty-L+2,1,L-6,c[1]);
  R(g,x-4,ty-8,9,4,c[2]); R(g,x-2,ty-4,5,4,c[1]); R(g,x-1,ty,3,3,W);
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,c[1],0); for (i = 0; i < n; i++) { var a = i*T/n+.2; R(g,x+cos(a)*(6+20*e)*s-1,y+2+sin(a)*10*s*e-rnd(sin(e*PI)*14*s),2,4,i%2 ? c[1] : c[3]); } }
});
// 아귀. 싸늘한 눈이 뜨이고 화투장이 뒤집힌다.
guest('agwi', ['#c8a04a','#22222c','#e0443c','#ffe98a'], 'curse', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), ey = y-32*s, w = rnd(11*s), h = max(1,rnd(6*s*q)), i, flip = f > .45;
  R(g,x-w-1,ey-h-1,w*2+2,h*2+2,K); R(g,x-w,ey-h,w*2,h*2,c[1]); R(g,x-rnd(w*.4),ey-h,rnd(w*.8),h*2,K); R(g,x-1,ey-1,2,2,W);
  for (i = 0; i < 2; i++) { var k = ((f*2)+i*.5)%1; ring(g,x,y-7,(18-14*k)*s,(18-14*k)*s*.8,p.lean ? 6 : 8,2,i ? c[3] : c[1],k); }
  B(g,x-3,y-12,6,9,flip ? W : c[3]); if (flip) R(g,x-1,y-9,2,3,c[3]);
  if (f > .45 && f < .7) spark(g,x,y-8,rnd(5*s),W);
});
})();
