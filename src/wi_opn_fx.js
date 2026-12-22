// 만화책에서 온 서른 명(wi_opn.js)의 필살기 연출. 손님 영웅 연출(wi_parody_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_OPN_IDS) return;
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
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];
var SWORD = ['..0..','.040.','.040.','.040.','.040.','.040.','00400','03330','.050.','.050.','..0..'];
var MAGMA = ['..00000..','.0222220.','021212120','022222220','021322120','022212220','.0222220.','..02220..','..02120..'];
var AXE = ['..0000...','.044440..','04444400.','044440550','04444055.','.04440.5.','..000..5.','.......5.','.......5.'];
var SLUG = ['.4...4...','.0...0...','.4...4...','.444440..','4414144..','44444444.','.4141444.','..444444.'];
var BOOK = ['000000000','022222220','024444420','022222220','024442220','022222220','024444420','022222220','000000000'];
var SKULLCAP = ['..555..','.55555.','5553555','.4.4.4.'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_opn_' + id;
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
// 미호크. 풀빛 테의 검은 칼바람이 초승달 꼴로 날아가 멀리까지 가른다.
guest('mihawk', ['#58d67c','#16161e','#c9d2e4','#b6ff9a'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, q = ease(u01(f*1.7)), l = -m+(m+44*s)*q, i;
  for (i = 0; i < 8; i++) { var t = i/7*q; R(g,x+ax*(-m+(m+44*s)*t)-1,y+4+ay*(-m+(m+44*s)*t),3,1,c[2]); }
  for (i = -5; i <= 5; i++) {
    var e = i/5, d = l-e*e*9*s, w = e*15*s, xx = x+ax*d-ay*w, yy = y-6+ay*d+ax*w;
    R(g,xx-2,yy-2,5,5,c[1]); R(g,xx-ax*2-1,yy-ay*2-1,3,3,c[2]);
  }
  if (q >= 1) spark(g,x+ax*l,y-6+ay*l,4,W);
});
// 트랭크스. 달려가며 칼로 여러 번 엇갈려 긋고, 끝에서 빛덩이를 터뜨린다.
guest('trunks', ['#ffe45c','#3f4fa8','#c9d2e4','#fff6a0'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(64,p.reach), n = 5, i, j, hz = abs(p.dx) >= abs(p.dy);
  for (i = 0; i < n; i++) {
    if (f < i*.09) continue;
    var l = L*(i+.5)/n, cx = x+p.dx*l, cy = y-6+p.dy*l, d = i%2 ? 1 : -1;
    for (j = -2; j <= 2; j++) { R(g,cx+(hz ? j*2*d : j*3)-1,cy+(hz ? j*3 : j*2*d)-1,3,3,j ? c[3] : W); }
  }
  var t = u01((f-.5)/.5), ex = x+p.dx*(L+4), ey = y-6+p.dy*(L+4);
  if (f > .5) { ring(g,ex,ey,14*s*t,14*s*t,10,2,c[1],0); disc(g,ex,ey,rnd(6*s*(1-t*.6)),c[1]); spark(g,ex,ey,rnd(5*s),W); }
});
// 힘멜. 칼을 높이 들면 빛이 내리고 둘레에 푸른 꽃이 핀다.
guest('himmel', ['#7ad0ff','#3f6fd0','#ffe98a','#c8f0ff','#7a4a2c'], 'holy', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 30*s*q, n = p.lean ? 6 : 10, i;
  R(g,x-3,y-60,6,rnd(46*q),c[1]); R(g,x-1,y-60,2,rnd(46*q),W);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, fx = x+cos(a)*r, fy = y+4+sin(a)*r*.5, o = sin(f*8+i) > 0 ? 1 : 0;
    R(g,fx-2,fy-1+o,5,1,c[1]); R(g,fx,fy-3+o,1,5,c[1]); R(g,fx,fy-1+o,1,1,c[3]);
  }
  stamp(g,SWORD,c,x,y-30-8*q,s > 1 ? 3 : 2);
});
// ── 기병 ──
// 미나토. 겨눈 자리마다 세 갈래 칼이 꽂히고 노란 번쩍임이 지나간다.
guest('minato', ['#ffe45c','#3f6fd0','#f4f0e8','#fff6c0'], 'zap', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%4)*.07, q = u01((f-d)*6), i;
  R(g,x-1,y-12,2,10,c[3]); R(g,x-4,y-9,2,5,c[3]); R(g,x+2,y-9,2,5,c[3]); R(g,x-4,y-5,8,2,K); R(g,x-1,y-2,2,5,c[2]);
  if (!p.lean) ring(g,x,y+4,9*s,4.5*s,6,1,c[1],f*4);
  if (q > 0 && f < d+.5) for (i = 0; i < 6; i++) {
    var t = i/5, k = (i%2 ? 4 : -4)*s;
    R(g,x+ax*30*s*(1-t)*(1-q*.4)-ay*k-1,y-6+ay*30*s*(1-t)*(1-q*.4)+ax*k-1,3,3,i === 5 ? W : c[1]);
  }
  if (q >= 1 && f < d+.6) spark(g,x,y-7,rnd(5*s),W);
});
// 마이트 가이. 날아 차기가 긴 꼬리를 끌며 지나간다. 각성하면 붉은 김이다.
guest('maitogai', ['#58d67c','#1f4a2a','#ffe98a','#ff4a3a'], 'kick', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) {
    var t = i/n, w = max(1,rnd((2+t*5)*s)), xx = x+p.dx*l*t, yy = y-6+p.dy*l*t+rnd(sin(t*9+f*20)*1.5);
    R(g,xx-w,yy-w,w*2,w*2,c[1]); if (i%2) R(g,xx-1,yy-1,2,2,c[3]);
  }
  var fx = x+p.dx*l, fy = y-6+p.dy*l;
  B(g,fx-3,fy-3,7,5,'#e8862a'); R(g,fx+p.dx*4-2,fy+p.dy*4-2,4,4,K);
  for (i = 1; i <= 3; i++) { R(g,fx+p.dx*(6+i*4)-p.dy*i*3,fy+p.dy*(6+i*4)+p.dx*i*3,2,2,W); R(g,fx+p.dx*(6+i*4)+p.dy*i*3,fy+p.dy*(6+i*4)-p.dx*i*3,2,2,W); }
});
// 버기. 머리, 손, 발이 따로따로 날아간다. 코가 제일 앞이다.
guest('buggy', ['#e0443c','#3f8fd8','#f4f0e8','#ff8a5a','#e8862a'], 'swoosh', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), i;
  for (i = 0; i < 5; i++) {
    var l = L*q*(1-i*.16), w = sin(f*16+i*1.7)*(4+i)*s, bx = x+p.dx*l-p.dy*w, by = y-8+p.dy*l+p.dx*w-(i%2)*4;
    if (i === 0) { B(g,bx-4,by-4,8,7,c[5]); R(g,bx-4,by,8,3,'#f2d6b0'); R(g,bx-5,by-1,2,4,c[2]); R(g,bx+3,by-1,2,4,c[2]); B(g,bx-1+p.dx*3,by,3,3,c[1]); }
    else if (i < 3) { B(g,bx-2,by-2,5,4,c[3]); R(g,bx-2,by+2,5,1,c[1]); }
    else { B(g,bx-3,by-1,6,3,'#7a4a2c'); R(g,bx-3,by-3,3,2,c[3]); }
    if (!p.lean) { R(g,bx-p.dx*7,by-p.dy*7,2,1,W); R(g,bx-p.dx*11,by-p.dy*11,1,1,W); }
  }
});
// ── 비병 ──
// 베지터. 빛덩이가 날아와 터진다. 각성하면 금빛이다.
guest('vegeta', ['#8fd0ff','#2f4fa8','#ffffff','#ffe45c'], 'meteorHit', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), sx = x+p.bx*.7, sy = y+p.by*.7-34, bx = sx+(x-sx)*q, by = sy+(y-6-sy)*q, t = ease(u01((f-.3)/.7)), i;
  if (q < 1) {
    for (i = 1; i <= 5; i++) R(g,bx+(sx-x)*i*.05-1,by+(sy-y+6)*i*.05-1,3,3,i%2 ? c[1] : W);
    disc(g,bx,by,rnd(8*s),c[1]); disc(g,bx,by,rnd(5*s),W);
  } else {
    var r = 30*s*t; ring(g,x,y+3,r,r*.5,14,2,c[1],0); ring(g,x,y+3,r*.6,r*.3,8,2,W,.3);
    disc(g,x,y-6,rnd(11*s*(1-t*.5)),c[1]); disc(g,x,y-6,rnd(7*s*(1-t)),W);
    R(g,x-1,y-6-rnd(30*s*(1-t)),2,rnd(60*s*(1-t))+1,W); R(g,x-rnd(26*s*(1-t)),y-7,rnd(52*s*(1-t))+1,2,W);
  }
});
// 프리저. 손가락 끝에서 가는 빛줄기가 하나씩 꿰뚫는다. 각성하면 금빛이다.
guest('frieza', ['#ff7ab8','#7a4fa8','#ffd0e8','#ffd24a'], 'zap', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.08, q = u01((f-d)*7), sx = x+p.bx, sy = y+p.by-10, n = p.lean ? 5 : 8, i;
  if (q <= 0) return;
  if (f < d+.45) for (i = 0; i <= n; i++) { var t = i/n*q; R(g,sx+(x-sx)*t-1,sy+(y-7-sy)*t-1,s > 1 ? 3 : 2,s > 1 ? 3 : 2,i%3 ? c[1] : W); }
  ring(g,sx,sy,3,3,4,2,c[3],f*9);
  if (q >= 1) { var e = u01((f-d-.14)*2.4); ring(g,x,y-7,10*s*e,10*s*e,8,2,c[1],0); spark(g,x,y-7,3,W); R(g,x-1,y-8,3,3,c[2]); }
});
// 오차코. 띄워 둔 돌이 한꺼번에 떨어진다. 손끝 다섯 개가 닿으면 풀린다.
guest('ochako', ['#ff9db8','#6a6a74','#c8ccd8','#ffc8dc'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, i;
  for (i = 0; i < n; i++) {
    var q = u01((f-i*.05)*3.2), ox = (hs(i,5)-.5)*52*s, oy = (hs(i+3,5)-.5)*18*s, h = 58*(1-q*q), m = 4+rnd(hs(i+7,5)*4*s), rx = x+ox, ry = y+2+oy-h;
    R(g,x+ox-m/2,y+5+oy,m,2,'#1b162688');
    B(g,rx-m/2,ry-m/2,m,m,c[3]); R(g,rx-m/2,ry+m/2-2,m,2,c[2]); R(g,rx-m/2+1,ry-m/2+1,2,1,W);
    if (q >= 1 && f < .75) { R(g,rx-m,ry+m/2,2,2,W); R(g,rx+m-1,ry+m/2-1,2,2,W); }
  }
  if (f < .5) for (i = 0; i < 5; i++) B(g,x+(i-2)*5*s-1,y-52-abs(i-2)*-2,3,3,c[1]);
});
// ── 해병 ──
// 징베. 주먹으로 친 물방울이 사방으로 총알처럼 날아간다.
guest('jinbe', ['#6ac4ff','#2f6fa8','#d6fbff','#a8e4ff','#5a9ad8'], 'water', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), r = 46*s*q, n = p.lean ? 7 : 12, i;
  ring(g,x,y+4,r*.55,r*.3,10,2,c[3],f*2);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.2, cx = cos(a), sy = sin(a)*.55;
    R(g,x+cx*r*.7-1,y-4+sy*r*.7,2,2,c[2]); R(g,x+cx*r*.85-1,y-4+sy*r*.85,2,2,c[1]); B(g,x+cx*r-1,y-5+sy*r,3,3,c[3]);
  }
  var k = u01(f*5), fx = x+p.dx*(4+8*k), fy = y-8;
  B(g,fx-4,fy-4,8,8,c[5]); R(g,fx-4,fy-1,8,1,K); R(g,fx+p.dx*4-1,fy-3,2,6,c[3]);
});
// 아카이누. 끓는 돌주먹이 땅에서 솟고 용암이 튄다.
guest('akainu', ['#ff7a2a','#3a1a14','#ffe45c','#ffb03a'], 'fireRoar', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 30*s*ease(f), n = p.lean ? 5 : 8, i;
  ring(g,x,y+5,r,r*.5,10,3,c[1],0); ring(g,x,y+5,r*.6,r*.3,6,2,c[3],.4);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.5, t = u01((f-.15)*1.4), lx = x+cos(a)*(8+26*t)*s, ly = y+2+sin(a)*10*s-sin(t*PI)*24*s;
    B(g,lx-2,ly-2,4,4,c[1]); R(g,lx-1,ly-1,2,2,c[3]);
  }
  stamp(g,MAGMA,c,x+p.dx*8,y+12-26*q*s,s > 1 ? 3 : 2);
});
// 코비. 온 힘을 모은 주먹 하나. 곧은 바람이 앞으로 터진다.
guest('koby', ['#8fd0ff','#2f4fa8','#ffffff','#c8f0ff','#f2d6b0'], 'punch', 'back', 'self', function (g,p,f,x,y,s,c) {
  var k = u01(f*5), e = ease(u01((f-.15)/.85)), fx = x+p.dx*(6+10*k), fy = y-7, i, j;
  for (j = 0; j < 2; j++) {
    var l = (14+26*e-j*10)*s, hw = (8+14*e)*s;
    for (i = -4; i <= 4; i++) { var t = i/4; R(g,x+p.dx*(l*(1-t*t*.3))-p.dy*t*hw-1,y-7+p.dy*(l*(1-t*t*.3))+p.dx*t*hw-1,3,3,j ? c[1] : W); }
  }
  ring(g,x,y+4,26*s*e,13*s*e,10,2,c[1],0);
  if (!p.lean) for (i = -1; i <= 1; i++) R(g,fx-p.dx*(10+abs(i)*3)-(p.dx ? 5 : 0),fy+i*4-(p.dx ? 0 : 5),p.dx ? 7 : 1,p.dx ? 1 : 7,W);
  stamp(g,FIST,c,fx,fy,s > 1 ? 3 : 2);
});
// ── 창병 ──
// 카이도. 징 박힌 쇠몽둥이가 한 바퀴 돌고 번개가 갈라진다.
guest('kaido', ['#b08ae8','#3a2a5a','#ffe45c','#ff7a5a'], 'thunderBig', 'back', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2.2+d*T*1.05*ease(f), r = 26*s, n = p.lean ? 6 : 10, i, j;
  for (i = n; i >= 1; i--) { var b = a-d*i*.2; R(g,x+cos(b)*r-1,y-4+sin(b)*r*.55-1,3,3,i < 3 ? W : c[1]); }
  for (j = 2; j <= 6; j++) { var xx = x+cos(a)*r*j/6, yy = y-6+sin(a)*r*.55*j/6; R(g,xx-3,yy-3,6,6,K); R(g,xx-2,yy-2,4,4,'#5a5468'); if (j%2) R(g,xx-1,yy-4,2,2,c[4]); }
  for (i = 0; i < 3; i++) {
    var za = a+(i-1)*.7, zx = x+cos(za)*r, zy = y-6+sin(za)*r*.55;
    for (j = 0; j < 4; j++) R(g,zx+cos(za)*j*5*s+((j+rnd(f*10))%2 ? 2 : -2),zy+sin(za)*j*3*s-j*2,2,3,j%2 ? c[3] : W);
  }
});
// 사보. 불붙은 주먹이 날아와 용의 발톱 자국 셋을 남긴다.
guest('sabo', ['#ff7a2a','#b8281c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%3)*.08, q = u01((f-d)*5), fx = x+ax*26*(1-q), fy = y-7+ay*26*(1-q), i;
  if (q <= 0) return;
  for (i = 1; i <= 4; i++) { var h = rnd((6-i)*s+2*sin(f*30+i)); R(g,fx+ax*i*5-2,fy+ay*i*5-h/2,4,max(1,h),i%2 ? c[1] : c[2]); }
  for (i = -2; i <= 2; i++) { var hh = rnd((7-abs(i)*2)*s*(1+.25*sin(f*28+i))); R(g,fx+i*2-1,fy-hh,3,hh+3,c[1]); R(g,fx+i*2,fy-hh+2,1,max(1,hh-2),c[3]); }
  if (q >= 1) for (i = -1; i <= 1; i++) { R(g,x+i*5-3,y-13,2,5,c[3]); R(g,x+i*5-2,y-8,2,5,c[1]); R(g,x+i*5-1,y-3,2,4,c[2]); }
});
// 슈타르크. 큰 도끼를 내리찍으면 땅이 앞으로 길게 갈라진다.
guest('stark', ['#ffb03a','#7a3a2a','#ffe98a','#ffe45c','#7a4a2c'], 'quakeHit', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var k = u01(f*4), q = ease(u01((f-.2)/.5)), L = min(80,p.reach), n = p.lean ? 8 : 12, i;
  for (i = 0; i < n && i <= q*n; i++) {
    var l = 8+(L-8)*i/(n-1), w = (i%2 ? 3 : -3)+rnd((hs(i,3)-.5)*3), xx = x+p.dx*l-p.dy*w, yy = y+4+p.dy*l+p.dx*w;
    R(g,xx-2,yy-1,5,3,K); R(g,xx-1,yy,3,1,c[1]);
    if (i%3 === 1 && !p.lean) { var t = u01(q*n-i)*.9; B(g,xx-1,yy-3-rnd(sin(t*PI)*16*s),3,3,c[2]); }
  }
  stamp(g,AXE,c,x+p.dx*8,y-12-30*(1-k)*(1-k),s > 1 ? 3 : 2,p.dx < 0);
  if (k >= 1 && f < .5) spark(g,x+p.dx*10,y+2,rnd(6*s),W);
});
// ── 궁병 ──
// 우솝. 씨앗별이 맞은 자리에서 싹이 터 휘감는다. 각성하면 불새 빛이다.
guest('usopp', ['#7ad84a','#2f6a2c','#ffe98a','#ff8a3a'], 'arrow', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.6, d = (p.beat%5)*.05, q = u01((f-d)*5), e = ease(u01((f-d-.2)*2.2)), i;
  if (q <= 0) return;
  if (q < 1) { B(g,x+ax*28*(1-q)-1,y-6+ay*28*(1-q)-1,3,3,c[1]); R(g,x+ax*34*(1-q),y-6+ay*34*(1-q),2,2,c[3]); return; }
  var h = rnd(16*s*e);
  for (i = 0; i < 4; i++) R(g,x+rnd(sin(i*1.4+f*4)*2)-1,y+5-(i+1)*h/4,2,max(1,rnd(h/4)),c[2]);
  B(g,x-5,y+5-h*.5,4,2,c[1]); B(g,x+2,y+5-h*.75,4,2,c[1]);
  spark(g,x,y+3-h,rnd(3*s),c[1]); R(g,x-1,y+2-h,3,3,c[3]);
});
// 크리링. 톱날 원반이 곧게 날아가며 지나간 자리를 가른다.
guest('krillin', ['#ffe45c','#e8862a','#fff6c0','#ffffff'], 'whirl', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, dx = x+p.dx*l, dy = y-7+p.dy*l, r = rnd(9*s), i;
  for (i = 0; i < 10; i++) { var t = i/10; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t,3,1,i%2 ? c[1] : W); }
  for (i = 0; i < 8; i++) { var a = i*T/8+f*26; B(g,dx+cos(a)*(r+2)-1,dy+sin(a)*(r+2)*.45-1,2,2,c[1]); }
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,dx-w,dy+i*2-1,w*2,2,abs(i) > 1 ? c[1] : c[3]); }
  R(g,dx-2,dy-1,4,2,W);
  if (!p.lean) for (i = 0; i < 3; i++) R(g,dx-p.dx*(r+4+i*4)+p.dy*(i-1)*3,dy-p.dy*(r+4+i*4)-2-i*2,2,2,W);
});
// 페른. 흔한 공격 마법이 쉴 새 없이 꽂힌다.
guest('fern', ['#d8b8ff','#7a4fa8','#ffffff','#ff9ad8'], 'runeTick', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%4)*.04, n = p.lean ? 2 : 4, i;
  ring(g,x,y-7,8*s,8*s,6,2,c[1],f*5);
  for (i = 0; i < n; i++) {
    var q = u01((f-d-i*.13)*4.5); if (q <= 0 || q >= 1) continue;
    var k = (i%2 ? 5 : -5)*s, bx = x+ax*34*(1-q)-ay*k*(1-q), by = y-7+ay*34*(1-q)+ax*k*(1-q);
    R(g,bx+ax*6-1,by+ay*6-1,2,2,c[2]); R(g,bx+ax*3-1,by+ay*3-1,3,3,c[1]); B(g,bx-2,by-2,4,4,W);
  }
  if (f > d+.2) spark(g,x+rnd(sin(f*30)*3),y-7+rnd(cos(f*23)*3),rnd(3*s),W);
});
// ── 승려 ──
// 올마이트. 주먹 한 방에 바람 기둥이 하늘로 감겨 오른다.
guest('allmight', ['#ffe45c','#2f4fa8','#e0443c','#ffffff','#f2d6b0'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, k = u01(f*6), e = ease(u01((f-.14)/.86)), n = p.lean ? 8 : 14, i;
  for (i = 0; i < n; i++) {
    var t = i/n, a = t*T*2.2+f*14, h = t*64*s*e, w = (5+t*17)*s*e;
    R(g,x+cos(a)*w-1,y-4-h+sin(a)*w*.3-1,sin(a) > 0 ? 3 : 2,sin(a) > 0 ? 3 : 2,i%4 === 0 ? c[3] : sin(a) > 0 ? W : c[1]);
  }
  for (i = 0; i < 8; i++) { var b = i*T/8, r = (8+16*e)*s; R(g,x+cos(b)*r-1,y+3+sin(b)*r*.5-1,3,2,c[1]); R(g,x+cos(b)*r*1.4-1,y+3+sin(b)*r*.7-1,2,2,W); }
  if (f < .58) stamp(g,FIST,c,x+p.bx*(1-k)-ax*5,y-6+p.by*(1-k)-ay*5,s > 1 ? 3 : 2);
});
// 죠타로. 푸른 주먹이 수없이 꽂힌다.
guest('jotaro', ['#8a7aff','#3a2a8a','#ffe45c','#c8b8ff'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i;
  for (i = 0; i < n; i++) {
    var ph = (f*5+i/n+p.beat*.13)%1, a = hs(i+rnd(f*5-.5+i/n)*3,p.beat+2)*T, r = (11-ph*8)*s, fx = x+cos(a)*r, fy = y-7+sin(a)*r*.7;
    if (ph < .7) { B(g,fx-2,fy-2,5,4,c[1]); R(g,fx-2,fy-2,5,1,c[3]); }
    else { R(g,fx-3,fy,7,1,W); R(g,fx,fy-3,1,7,W); }
  }
  if (!p.lean) { R(g,x-9*s,y-18*s,2,2,c[3]); R(g,x+8*s,y-15*s,2,2,c[3]); }
});
// 록 리. 풀린 붕대가 감아 올리고 위에서 내리찍는다.
guest('rocklee', ['#58d67c','#1f4a2a','#f4f0e8','#b6ff9a'], 'kick', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%3)*.07, q = ease(u01((f-d)*2.2)), n = p.lean ? 6 : 10, i, top = y-8-26*s*q;
  for (i = 0; i < n; i++) {
    var t = i/(n-1), a = t*T*1.6+f*10, yy = y+3-t*(30*s*q+6);
    R(g,x+cos(a)*7*s-2,yy,4,2,sin(a) > 0 ? c[3] : '#b8b4a8');
  }
  if (!p.lean) for (i = 0; i < 4; i++) { var b = i*T/4+f*7; B(g,x+cos(b)*13*s-1,y-10+sin(b)*6*s-1,3,2,c[1]); }
  if (f > d+.45) { spark(g,x,top,rnd(5*s),W); R(g,x-1,top,2,rnd((y-top)*u01((f-d-.45)*5)),c[1]); }
});
// ── 신관 ──
// 츠나데. 이마의 마름모가 풀려 퍼지고 큰 민달팽이가 감싼다.
guest('tsunade', ['#b08ae8','#5a3a8a','#8aff9a','#e0c8ff'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), r = 34*s*q, n = p.lean ? 8 : 16, i;
  for (i = 0; i < n; i++) {
    var t = i/n*4, k = t%1, e = rnd(t-k), px = e === 0 ? k : e === 1 ? 1-k : e === 2 ? -k : k-1, py = e === 0 ? k-1 : e === 1 ? k : e === 2 ? 1-k : -k;
    R(g,x+px*r-1,y+4+py*r*.5-1,3,2,i%2 ? c[1] : W);
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f+hs(i,6))%1; R(g,x+(hs(i+2,6)-.5)*60*s,y-u*40,2,2,c[3]); R(g,x+(hs(i+2,6)-.5)*60*s-1,y-u*40+1,4,1,c[3]); }
  stamp(g,SLUG,[K,c[1],c[2],c[3],W],x-14*s,y-22-rnd(sin(f*6)*2),s > 1 ? 3 : 2);
  R(g,x-14*s-2,y-22+2,10,2,'#5a8ad8');
}, true);
// 브룩. 노랫가락이 물결치며 퍼지고 음표가 떠오른다.
guest('brook', ['#ffe45c','#3a3a48','#8affc8','#fff6c0'], 'chant', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), n = p.lean ? 7 : 12, i, j;
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    var t = (i-(n-1)/2)/((n-1)/2), xx = x+t*52*s*q;
    R(g,xx-1,y-16-j*5+rnd(sin(t*5+f*9+j)*3),3,1,j ? c[1] : W);
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var u = (f*.9+hs(i,8))%1, nx = x+(hs(i+4,8)-.5)*84*s, ny = y-10-u*36;
    B(g,nx-2,ny,4,3,i%2 ? c[1] : c[3]); R(g,nx+1,ny-7,1,7,K); R(g,nx+1,ny-7,4,2,K);
  }
  stamp(g,SKULLCAP,[K,c[1],c[2],c[1],W,c[2]],x,y-34-rnd(sin(f*7)*2),2);
}, true);
// 킹. 쿵, 쿵, 쿵. 심장 소리가 고리로 퍼지고 가운데로 맥박 줄이 지나간다.
guest('king', ['#ffb03a','#3a3a48','#e0443c','#ffe45c'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 8 : 12, i, j;
  for (j = 0; j < 3; j++) { var k = (f*1.6+j/3)%1, r = (8+44*k)*s; if (k < .85) ring(g,x,y-2,r,r*.5,n,k < .4 ? 3 : 2,j === 1 ? W : c[1],j); }
  var pts = [0,0,0,-7,9,-3,0,0,0], w = 5*s;
  for (i = 0, j = 0; i < 9; i++) {      // 맥박 줄: 가로 토막과 그 사이를 잇는 세로 토막
    var b = rnd((sin(f*T*3) > 0 ? 1.4 : 1)*pts[i]*s);
    R(g,x-22*s+i*w,y-30+min(b,j),2,abs(b-j)+2,c[3]); R(g,x-22*s+i*w,y-30+b,rnd(w)+1,2,c[3]); j = b;
  }
}, true);
// ── 법사 ──
// 프리렌. 마법진에서 검고 흰 빛줄기가 곧게 뻗는다.
guest('frieren', ['#f4f8ff','#22222c','#8fd0ff','#bfe0ff'], 'thunderBig', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = -p.bx/m, ay = -p.by/m, sx = x+p.bx+ax*8, sy = y+p.by-8+ay*8, q = u01(f*5), L = (m+26*s)*q, n = p.lean ? 8 : 13, w = rnd((f < .55 ? 6 : 3)*s), i;
  for (i = 0; i < n; i++) { var t = i/(n-1), xx = sx+ax*L*t, yy = sy+ay*L*t; R(g,xx-w/2-1,yy-w/2-1,w+2,w+2,c[1]); R(g,xx-w/2+1,yy-w/2+1,max(1,w-2),max(1,w-2),c[2]); }
  for (i = 0; i < 10; i++) { var a = i*T/10+f*5; R(g,sx-ay*cos(a)*11*s+ax*0-1,sy+ax*cos(a)*11*s*.8+sin(a)*11*s*(abs(ax) > .5 ? 1 : .3)-1,2,2,i%2 ? c[3] : W); }
  if (q >= 1) spark(g,x,y-7,rnd(6*s),c[3]);
});
// 트라팔가 로. 푸른 방이 덮이고 그 안의 것들이 서로 자리를 바꾼다.
guest('law', ['#6ac4ff','#22222c','#f2d24a','#a8e4ff'], 'ward', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 34*s*q, n = p.lean ? 10 : 16, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],f);
  for (i = 0; i <= n; i++) { var a = PI+i*PI/n; R(g,x+cos(a)*r-1,y+4+sin(a)*r*.95-1,2,2,i%2 ? c[1] : W); }
  if (q >= 1) for (i = 0; i < 4; i++) {
    var b = i*PI/2+rnd(f*6)*PI/2, k = r*.5, hx = x+cos(b)*k, hy = y-8+sin(b)*k*.5;
    B(g,hx-3,hy-3,6,6,i%2 ? c[3] : c[2]); R(g,hx-3,hy-(i%2 ? 1 : 3),6,1,W);
  }
  if (f > .4 && f < .8) { var t = (f-.4)/.4; R(g,x-r*.8,y-8+rnd((t-.5)*10),rnd(r*1.6*t)+1,1,W); }
});
// 쇼토. 얼음 산이 비스듬히 솟는다. 각성하면 반은 불길이다.
guest('shoto', ['#8fdcff','#2f6fa8','#f4f8ff','#ff7a2a','#8fdcff'], 'iceBreak', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1;
  for (var i = -3; i <= 3; i++) {
    var a = abs(i), h = (38-a*8)*s*ease(u01((f-(i+3)*.035)*3.6)), bx = x+i*7*s, by = y+5+(a%2)*3, col = i > 0 ? c[1] : c[5];
    if (h < 2) continue;
    var h1 = rnd(h*.45), h2 = rnd(h*.35), h3 = max(1,rnd(h*.2)), lean = d*h*.18;
    R(g,bx-3,by-h1,6,h1,c[2]); R(g,bx-3,by-h1,5,h1,col);
    R(g,bx-2+lean*.5,by-h1-h2,4,h2,c[2]); R(g,bx-2+lean*.5,by-h1-h2,3,h2,col);
    R(g,bx-1+lean,by-h1-h2-h3,2,h3,col); R(g,bx-2,by-h1+1,1,max(1,h1-2),W);
  }
  if (f > .3 && !p.lean) { spark(g,x-18*s,y-22*s,2,c[3]); spark(g,x+18*s,y-20*s-rnd(sin(f*9)*3),2,s > 1 ? '#ffe45c' : c[3]); }
});
// ── 사교 ──
// 라이토. 검은 공책에 이름이 적히고 사십 초 시계가 한 바퀴 돈다.
guest('light', ['#e0443c','#16161e','#f4f0e8','#ff7a5a'], 'curse', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var n = 12, i, r = 15*s, k = u01(f*1.5), z = s > 1 ? 3 : 2, by = y-34*s;
  for (i = 0; i < n; i++) { var a = -PI/2+i*T/n, on = i/n <= k; R(g,x+cos(a)*r-1,y-6+sin(a)*r-1,on ? 3 : 2,on ? 3 : 2,on ? c[1] : c[3]); }
  var ha = -PI/2+k*T; dots(g,x,y-6,x+cos(ha)*(r-4),y-6+sin(ha)*(r-4),4,2,W);
  stamp(g,BOOK,c,x,by,z);
  for (i = 0; i < 3; i++) { var w = rnd(u01(f*3-i*.5)*5*z); if (w > 0) R(g,x-2.5*z,by-2.5*z+i*2*z,w,z,c[1]); }
  if (k >= 1) { spark(g,x,y-6,rnd(6*s),c[1]); R(g,x-1,y-9,3,6,W); }
});
// 디오. 시간이 멈추고, 멈춘 칼들이 한꺼번에 날아든다.
guest('dio', ['#ffe45c','#3a3a48','#c9d2e4','#fff6a0'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), r = 44*s*q, n = p.lean ? 6 : 10, i, stop = f < .62, t = u01((f-.62)/.25);
  ring(g,x,y+4,r,r*.5,12,stop ? 3 : 2,stop ? c[1] : c[3],0);
  ring(g,x,y+4,r*.9,r*.45,4,4,W,0);
  R(g,x-1,y+4-rnd(r*.3),2,rnd(r*.3)+1,c[1]); R(g,x,y+3,rnd(r*.4)+1,2,c[1]);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, d = (30-22*t)*s, kx = x+cos(a)*d, ky = y-8+sin(a)*d*.6, cx = -cos(a), cy = -sin(a)*.6;
    R(g,kx-cx*5-1,ky-cy*5-1,3,3,'#7a4a2c'); R(g,kx-1,ky-1,3,3,c[3]); B(g,kx+cx*4-1,ky+cy*4-1,2,2,W);
  }
});
// 마다라. 하늘에서 큰 별똥이 그림자를 키우며 떨어진다.
guest('madara', ['#c8a070','#4a3a30','#ff7a2a','#e8c8a0'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*2.6), r = rnd(15*s), my = y-8-70*(1-q*q), t = u01((f-.4)/.6), i;
  R(g,x-rnd(r*(.4+.6*q)),y+4,rnd(r*(.4+.6*q))*2,3,'#1b162699');
  if (q < 1 || f < .55) {
    disc(g,x,my,r+1,K); disc(g,x,my,r,c[1]);
    R(g,x-rnd(r*.5),my-rnd(r*.4),rnd(r*.4),rnd(r*.3),c[2]); R(g,x+rnd(r*.1),my+rnd(r*.2),rnd(r*.5),rnd(r*.25),c[2]); R(g,x+rnd(r*.3),my-rnd(r*.6),rnd(r*.25),2,c[2]);
    if (q < 1) for (i = 0; i < 4; i++) R(g,x+(i-1.5)*r*.5-1,my-r-4-i%2*5-rnd(hs(i,rnd(f*12))*6),3,5,i%2 ? c[3] : '#ffe45c');
  }
  if (q >= 1) {
    ring(g,x,y+4,34*s*t,17*s*t,12,3,c[3],0);
    if (!p.lean) for (i = 0; i < 6; i++) { var a = i*T/6+.4; B(g,x+cos(a)*(10+22*t)*s-2,y+sin(a)*8*s-rnd(sin(t*PI)*20*s),4,4,c[1]); }
  }
});
})();
