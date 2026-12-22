// 만화와 만화영화, 이야기책에서 온 서른 명(wi_scr.js)의 필살기 연출. 손님 영웅 연출(wi_parody_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_SCR_IDS) return;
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
var BAT = ['0.......0','00.0.0.00','000000000','.0000000.','..00.00..'];
var EYE = ['..00000..','.0111110.','011303110','.0111110.','..00000..'];
var STAG = ['4.4.4.4','.44.44.','..444..','..444..','.44444.','.4.4.4.'];
var BIRD = ['3.......3','13.....31','.113.311.','..11311..','...131...','...1.1...'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_scr_' + id;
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
// 배트맨. 박쥐 떼가 둘레를 감싸 돌고 그 속에서 주먹이 번쩍인다.
guest('batman', ['#f2c84a','#16161e','#4a4a58','#fff1b6'], 'dark', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 7, i, r = 22*s*ease(u01(f*2.4));
  for (i = 0; i < n; i++) { var a = i*T/n+f*7, bx = x+cos(a)*r, by = y-8+sin(a)*r*.55, w = sin(f*36+i) > 0 ? 3 : 2; R(g,bx-1,by,3,2,c[2]); R(g,bx-1-w,by-(w > 2 ? 1 : 0),w,2,c[2]); R(g,bx+2,by-(w > 2 ? 1 : 0),w,2,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 6 : 10,2,c[3],f*2);
  if ((rnd(f*14)%3) === 0) spark(g,x+cos(f*20)*10*s,y-8+sin(f*17)*6*s,rnd(4*s),c[1]);
  if (f < .5) stamp(g,BAT,[c[2]],x,y-30,s > 1 ? 3 : 2);
});
// 원더우먼. 빛나는 올가미 고리가 곧게 날아가 죈다.
guest('wonder', ['#ffe45c','#a8803c','#ffffff','#fff6a0'], 'hook', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.7)), L = min(80,p.reach), l = L*q, n = p.lean ? 8 : 12, i, r = (10-4*u01((f-.5)*3))*s;
  for (i = 0; i < 8; i++) { var t = i/8; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t+rnd(sin(t*8+f*12)*2)-1,2,2,i%2 ? c[1] : c[3]); }
  for (i = 0; i < n; i++) { var a = i*T/n+f*5; B(g,x+p.dx*l+cos(a)*r-1,y-7+p.dy*l+sin(a)*r*.7-1,2,2,i%3 ? c[1] : W); }
  if (f > .5) spark(g,x+p.dx*l,y-7+p.dy*l,rnd(4*s),W);
});
// 김리. 두 날 도끼가 빙글 돌며 앞을 가른다.
guest('gimli', ['#c9d2e4','#7a4a2c','#ffffff','#fff1b6'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(64,p.reach), l = L*q, ax = x+p.dx*l, ay = y-8+p.dy*l, a = f*18, i, r = 9*s;
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*4,4,3,'#c8b090');
  for (i = -1; i <= 1; i += 2) { var bx = ax+cos(a)*r*i, by = ay+sin(a)*r*i*.8; B(g,bx-3,by-3,6,6,c[1]); R(g,bx-2+cos(a)*2*i,by-2+sin(a)*2*i,3,3,W); }
  for (i = -2; i <= 2; i++) R(g,ax+cos(a)*r*i*.4-1,ay+sin(a)*r*i*.32-1,2,2,c[2]);
  if (!p.lean) for (i = 0; i < 6; i++) { var b = a-i*.5; R(g,ax+cos(b)*(r+3)-1,ay+sin(b)*(r+3)*.8-1,2,2,i < 2 ? W : c[1]); }
});
// ── 기병 ──
// 플래시. 붉은 줄기와 노란 번개가 한 사람씩 훑고 지나간다.
guest('flash', ['#ffe45c','#c8322c','#ffffff','#fff6a0'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*6), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, i;
  if (q <= 0) return;
  for (i = 0; i < 6; i++) { var t = (i-2.5)/2.5, k = (i%2 ? 3 : -3)*s; if (abs(t) > q*1.2) continue; R(g,x+ax*t*16*s-ay*k-2,y-7+ay*t*16*s+ax*k-1,5,3,i%2 ? c[1] : c[2]); }
  for (i = 0; i < 3; i++) R(g,x-ax*(8+i*5)*s*q-3,y-12+i*4,7,1,c[2]);
  if (f < d+.55) spark(g,x,y-7,rnd(4*s),W);
});
// 우디. 장난감 말이 내달리고 올가미가 앞서 날아간다.
guest('woody', ['#f2c84a','#7a4a2c','#c8322c','#fff1b6'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, i, n = p.lean ? 4 : 7;
  for (i = 0; i < n; i++) { var t = (i+.5)/n, hx = x+p.dx*l*t+(i%2 ? 3 : -3)*abs(p.dy), hy = y+4+p.dy*l*t+(i%2 ? 2 : -2)*abs(p.dx); R(g,hx-2,hy-1,4,1,c[2]); R(g,hx-2,hy,1,2,c[2]); R(g,hx+1,hy,1,2,c[2]); }
  var lx = x+p.dx*(l+10), ly = y-12+p.dy*(l+10); ring(g,lx,ly,7*s,4*s,8,2,c[1],f*10); dots(g,x+p.dx*l,y-8+p.dy*l,lx,ly,4,1,c[1]);
  B(g,x+p.dx*l-4,y-10+p.dy*l-abs(sin(f*24))*3,8,4,c[2]); R(g,x+p.dx*(l+4)-2,y-13+p.dy*l-abs(sin(f*24))*3,4,4,c[2]); R(g,x+p.dx*l-1,y-13+p.dy*l-abs(sin(f*24))*3,3,3,c[3]);
});
// 동키. 달리면서 쉬지 않고 떠든다. 말풍선이 줄줄이 따라온다.
guest('donkey', ['#ffffff','#8a8a94','#22222c','#fff6c0'], 'shout', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/(n+1), bx = x+p.dx*l*t, by = y-20-(i%2)*7-sin(f*8+i)*2, w = rnd((9+(i%3)*3)*s);
    if (f < t*.5) continue;
    B(g,bx-w/2,by-4,w,7,c[1]); R(g,bx-1,by+3,3,3,c[1]); R(g,bx-w/2+2,by-1,2,2,c[3]); R(g,bx-1,by-1,2,2,c[3]); R(g,bx+w/2-4,by-1,2,2,c[3]);
  }
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*4,4,3,'#c8b090');
  B(g,x+p.dx*l-3,y-10+p.dy*l,7,5,c[2]); R(g,x+p.dx*l-3,y-14+p.dy*l,2,4,c[2]); R(g,x+p.dx*l+2,y-14+p.dy*l,2,4,c[2]);
});
// ── 비병 ──
// 슈퍼맨. 두 줄기 붉은 빛이 하늘에서 내리꽂혀 바닥을 긋는다.
guest('superman', ['#ff5a4a','#7a1c20','#ffe45c','#ffb03a'], 'fireRoar', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-22, q = u01(f*5), sw = (f-.3)*24*s, n = p.lean ? 6 : 10, i, k;
  for (k = -1; k <= 1; k += 2) for (i = 0; i <= n; i++) { var t = i/n*q, tx = x+(q >= 1 ? sw : 0)+k*2, xx = sx+k*2+(tx-sx-k*2)*t, yy = sy+(y+3-sy)*t; R(g,xx-1,yy-1,3,3,i%4 === 3 ? c[3] : c[1]); }
  if (q >= 1) { for (i = 0; i < 6; i++) { var h = rnd((5+3*sin(f*30+i))*s); R(g,x-7*s+i*((sw+7*s)/5)-1,y+4-h,3,h,i%2 ? c[1] : c[3]); } spark(g,x+sw,y+3,rnd(4*s),W); }
});
// 버즈. 붉은 점이 겨누고, 날개를 편 흰 것이 멋지게 떨어진다.
guest('buzz', ['#8aff9a','#7a4fa8','#ffffff','#c8ffd0'], 'quakeHit', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), by = y-8-62*(1-q*q), i, z = s > 1 ? 3 : 2;
  R(g,x-1,y+3,3,3,'#e0342c'); R(g,x-8*s,y+5,rnd(16*s),2,'#1b162688');
  if (q < 1 || f < .5) { B(g,x-3*z,by-2*z,6*z,4*z,c[3]); R(g,x-7*z,by-z,4*z,z,c[3]); R(g,x+3*z,by-z,4*z,z,c[3]); R(g,x-7*z,by-z,z,z,'#e0342c'); R(g,x+6*z,by-z,z,z,c[1]); R(g,x-2*z,by-3*z,4*z,z,c[2]); R(g,x-2*z,by-z,4*z,z,c[1]); if (q < 1) { R(g,x-1,by-4*z-6,2,6,'#ffe45c'); R(g,x-2,by-4*z-2,4,2,'#ff8a3a'); } }
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,c[1],0); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.4; B(g,x+cos(a)*(8+20*e)*s-1,y+sin(a)*7*s-rnd(sin(e*PI)*14*s)-1,3,3,'#c8ccd8'); } }
});
// 팅커벨. 반짝이는 가루가 머리 위에서 쏟아진다.
guest('tinker', ['#ffe45c','#7ac45a','#ffffff','#fff6a0'], 'holy', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.05, n = p.lean ? 4 : 8, i;
  if (f <= d) return;
  for (i = 0; i < n; i++) { var u = ((f-d)*1.6+hs(i,p.beat+2))%1, xx = x+(hs(i+3,p.beat+2)-.5)*18*s+sin(f*8+i)*2, yy = y-34*s+u*30*s; R(g,xx,yy,2,2,i%3 ? c[1] : W); if (i%4 === 0) { R(g,xx-2,yy,6,1,c[1]); R(g,xx,yy-2,1,6,c[1]); } }
  spark(g,x+rnd(sin(f*14+p.beat)*8*s),y-36*s,2,W); ring(g,x,y+4,8*s,4*s,6,1,c[1],f*3);
});
// ── 해병 ──
// 슈렉. 으르렁 소리가 둘레로 퍼지고 진흙이 튄다.
guest('shrek', ['#9ad85a','#5a7a3c','#7a5a3c','#c8ff7a'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 8 : 12, i, j;
  for (j = 0; j < 3; j++) { var k = (f*1.5+j/3)%1, r = (8+34*k)*s; if (k < .9) ring(g,x,y-4,r,r*.55,n,k < .4 ? 3 : 2,j === 1 ? W : c[1],j); }
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i*T/8+.3, t = u01(f*1.4-i*.03), lx = x+cos(a)*(6+26*t)*s, ly = y+2+sin(a)*10*s*t-sin(t*PI)*16*s; B(g,lx-2,ly-2,4,4,c[3]); R(g,lx-1,ly-1,2,1,'#a88a5a'); }
});
// 인크레더블. 두 주먹으로 바닥을 친다. 둥근 무늬가 붉게 번진다.
guest('incredible', ['#ff6a4a','#22222c','#f2a03a','#ffb03a','#e0443c'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.22)/.6)), r = 32*s*e, i;
  if (f > .22) { ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,3,c[1],0); ring(g,x,y+4,r*.6,r*.3,8,2,c[3],.3); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.5, t = u01((f-.22)/.6); B(g,x+cos(a)*(10+20*t)*s-1,y+2+sin(a)*8-rnd(sin(t*PI)*18*s),3,3,'#9a8a7a'); } }
  if (f < .6) { stamp(g,FIST,c,x-11*s,y-6-40*(1-q)*(1-q),2); stamp(g,FIST,c,x+11*s,y-6-40*(1-q)*(1-q),2); }
});
// 츄바카. 긴 팔을 풍차처럼 휘두르며 운다.
guest('chewie', ['#c89060','#5a3a26','#ffffff','#e8b080'], 'shout', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var a = f*T*2.2, r = 24*s, n = p.lean ? 4 : 6, i, k;
  for (k = 0; k < 2; k++) { var b = a+k*PI; for (i = 1; i <= n; i++) { var w = 5-i*.4; B(g,x+cos(b)*r*i/n-w/2,y-6+sin(b)*r*.55*i/n-w/2,rnd(w),rnd(w),i === n ? c[4] : c[1]); } for (i = 1; i <= 3; i++) R(g,x+cos(b-i*.3)*r-1,y-6+sin(b-i*.3)*r*.55-1,2,2,W); }
  for (i = 0; i < 3; i++) R(g,x-8+i*8,y-30-(i%2)*4-rnd(sin(f*20+i)*2),2,6,W);
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});
// ── 창병 ──
// 로빈. 긴 봉이 곧게 뻗는다. 붉고 노랗고 푸른 빛이 따라간다.
guest('robin', ['#ffe45c','#3f8a4a','#e0443c','#fff6a0'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), L = min(84,p.reach), l = L*q, n = p.lean ? 8 : 12, i;
  for (i = 0; i < n; i++) { var t = i/n; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t-1,3,3,'#c9d2e4'); }
  for (i = 0; i < 6; i++) { var w = (i%2 ? 5 : -5)*s, t2 = (i+.5)/6; R(g,x+p.dx*l*t2-p.dy*w-1,y-7+p.dy*l*t2+p.dx*w-1,3,2,[c[3],c[1],c[2]][i%3]); }
  B(g,x+p.dx*l-2,y-9+p.dy*l,4,4,W); if (q >= 1 && f < .7) spark(g,x+p.dx*(l+4),y-7+p.dy*(l+4),rnd(5*s),c[1]);
});
// 만달로리안. 쇠 창을 한 바퀴 돌린다. 등의 불꽃이 잠깐 켜진다.
guest('mando', ['#c9d2e4','#5a6478','#ffb03a','#ffffff'], 'whirl', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.6+d*T*1.2*ease(f), r = 28*s, n = p.lean ? 8 : 13, i;
  for (i = n; i >= 0; i--) { var b = a-d*i*.17, m = i < 3 ? 3 : 2; R(g,x+cos(b)*r-m/2,y-2+sin(b)*r*.5-m/2,m,m,i < 3 ? W : c[1]); }
  for (i = 1; i <= 6; i++) R(g,x+cos(a)*r*i/6-1,y-6+sin(a)*r*.5*i/6-1,2,2,c[2]);
  B(g,x+cos(a)*r-2,y-6+sin(a)*r*.5-2,4,4,W);
  if (f < .5) { R(g,x-d*5-1,y-2,3,rnd(8*s*(1-f*2))+1,c[3]); R(g,x-d*5,y-2,1,rnd(5*s*(1-f*2))+1,'#ffe45c'); }
});
// 프로도. 푸른 칼빛이 번지고 벗들이 달려온다. 반지는 머리 위에서 돈다.
guest('frodo', ['#8fd0ff','#3f6a3a','#f7c75b','#c8f0ff','#7a5a3c'], 'holy', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 20*s*q, i;
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = -1; i <= 1; i += 2) { var up = ease(u01((f-.15)*2.4)), hx = x+i*17*s, hy = y+8-14*up; if (up > 0) { B(g,hx-3,hy-2,6,8,c[2]); B(g,hx-2,hy-7,5,5,c[5]); R(g,hx-1,hy-5,1,1,K); R(g,hx+1,hy-5,1,1,K); R(g,hx+3,hy-1,1,7,'#c9d2e4'); } }
  var a = f*T*1.5; ring(g,x+cos(a)*3,y-30,4*s,2.4*s,8,2,c[3],a);
  for (i = 0; i < 4; i++) R(g,x-1,y-22+i*4,2,3,i%2 ? c[1] : W);
});
// ── 궁병 ──
// 주디. 당근 꼴 펜이 떠서 녹음한 말이 물결로 퍼진다.
guest('judy', ['#ff8a3a','#2f4fa8','#7ac45a','#ffb03a'], 'runeTick', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var py = y-32*s-rnd(sin(f*8)*2), z = s > 1 ? 3 : 2, i, j;
  B(g,x-z,py-4*z,2*z,6*z,c[1]); R(g,x-z,py-5*z,2*z,z,c[3]); R(g,x-z,py-z,2*z,z,'#a85a1c'); R(g,x,py+2*z,1,z,c[1]); R(g,x-1,py-2*z,2,2,(rnd(f*10)%2) ? '#e0342c' : '#7a1c20');
  for (j = 0; j < 3; j++) { var k = (f*1.8+j/3)%1, r = (5+16*k)*s; if (k < .85) for (i = -3; i <= 3; i++) R(g,x+i*r*.3-1,py+8+r*.7-abs(i)*r*.07,2,2,j%2 ? W : c[1]); }
  ring(g,x,y+4,10*s,5*s,6,2,c[2],f*3); if (f > .3 && f < .6) spark(g,x,y-7,rnd(4*s),W);
});
// 캣우먼. 채찍이 휘감겨 딱 소리를 낸다.
guest('catwoman', ['#c9d2e4','#22222c','#8fd0ff','#ffffff'], 'hook', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*4), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, n = p.lean ? 6 : 9, i;
  if (q <= 0) return;
  for (i = 0; i < n && i <= q*n; i++) { var t = 1-i/n, w = sin(t*7+f*10)*5*s*t; B(g,x+ax*t*28*s-ay*w-1,y-7+ay*t*28*s+ax*w-1,2,2,'#4a3a2a'); }
  if (q >= 1 && f < d+.6) { spark(g,x,y-7,rnd(5*s),W); R(g,x-7*s,y-13*s,2,2,c[3]); R(g,x+6*s,y-11*s,2,2,c[3]); }
  if (q >= 1 && !p.lean) { B(g,x-2,y-22*s,4,4,c[3]); R(g,x-1,y-22*s,2,1,W); }
});
// 닉. 발바닥 꼴 얼음과자가 빙글 돌며 날아가 터진다.
guest('nick', ['#e0443c','#3f8a4a','#ffffff','#ff8a5a','#d8b070'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), px = x+p.bx*(1-q), py = y+p.by*(1-q)-8-sin(q*PI)*12, z = s > 1 ? 3 : 2, fl = rnd(f*16)%2, i;
  if (q < 1) { B(g,px-2*z,py-2*z,4*z,3*z,c[1]); R(g,px-2*z,py-3*z,z,z,c[1]); R(g,px,py-3*z-1,z,z,c[1]); R(g,px+z,py-3*z,z,z,c[1]); R(g,px-(fl ? 1 : 0),py+z,fl ? 2 : 1,3*z,c[5]); return; }
  var e = ease(u01((f-.3)/.7)); ring(g,x,y-7,14*s*e,12*s*e,10,2,c[1],0);
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i*T/7+.4; R(g,x+cos(a)*(4+14*e)*s-1,y-7+sin(a)*(4+12*e)*s+e*e*8-1,3,3,i%2 ? c[1] : c[3]); }
  R(g,x-1,y-2,2,7,c[5]);
});
// ── 승려 ──
// 포. 새끼손가락을 편다. 금빛 물결이 아주 멀리까지 번진다.
guest('po', ['#ffe45c','#c8a04a','#ffffff','#fff6a0','#f4f0e8'], 'quakeHit', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var e = ease(u01((f-.2)/.8)), n = p.lean ? 10 : 16, i, j;
  if (f < .3) { B(g,x-4,y-12,8,7,c[5]); R(g,x-4,y-12,8,2,K); B(g,x+3,y-18,2,6,c[5]); spark(g,x+4,y-20,2,c[1]); }
  for (j = 0; j < 3; j++) { var k = u01(e*1.3-j*.15), r = 60*s*k; if (k > 0 && k < 1) ring(g,x,y+2,r,r*.5,n,j ? 2 : 3,j === 1 ? W : c[1],j); }
  if (f > .2 && f < .55) { R(g,x-1,y-40,2,40,W); R(g,x-22*s,y-6,rnd(44*s),2,W); }
});
// 타이렁. 눈보다 빠른 손끝이 여기저기 급소를 찍는다.
guest('tailung', ['#8fd0ff','#7a4fa8','#ffffff','#c8f0ff'], 'punch', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i, st = rnd(f*12);
  for (i = 0; i < n; i++) {
    var a = hs(i,st+3)*T, r = (12+hs(i+5,st+3)*30)*s, tx = x+cos(a)*r, ty = y-6+sin(a)*r*.55;
    R(g,tx-1,ty-1,3,3,W); R(g,tx-3,ty,7,1,c[1]); R(g,tx,ty-3,1,7,c[1]);
    if (i%3 === 0) { R(g,tx-cos(a)*6-1,ty-sin(a)*4-1,2,2,c[2]); R(g,tx-cos(a)*10-1,ty-sin(a)*7-1,2,2,c[2]); }
  }
  ring(g,x,y+4,44*s*ease(f),22*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
});
// 엘라스티걸. 길게 늘어난 팔이 휘어 가서 한 대씩 친다.
guest('elasti', ['#e0443c','#22222c','#f2a03a','#ff8a5a'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%5)*.05, q = ease(u01((f-d)*4)), n = p.lean ? 6 : 10, i;
  if (q <= 0) return;
  for (i = 0; i <= n && i <= q*n; i++) { var t = i/n, bend = sin(t*PI)*(p.beat%2 ? 10 : -10)*s; R(g,x+p.bx*(1-t)-1+(p.by ? bend : 0),y+p.by*(1-t)-8+(p.by ? 0 : bend)-1,3,3,c[1]); }
  if (q >= 1) { B(g,x-3,y-11,7,6,c[2]); R(g,x-3,y-9,7,1,'#4a4a58'); if (f < d+.6) spark(g,x,y-8,rnd(4*s),W); }
});
// ── 신관 ──
// 지니. 램프에서 파란 연기가 솟고 소원 셋이 별이 되어 터진다.
guest('genie', ['#6ac4ff','#2f6fa8','#ffe45c','#a8e4ff','#f7c75b'], 'holy', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), n = p.lean ? 7 : 12, i;
  B(g,x-6,y-8,10,4,c[5]); R(g,x+4,y-10,4,2,c[5]); R(g,x-8,y-9,2,3,c[5]); R(g,x-2,y-10,3,2,c[5]);
  for (i = 0; i < n; i++) { var t = i/n*q, w = rnd((2+t*7)*s); R(g,x+6+sin(t*7+f*8)*(4+t*8)*s-w/2,y-10-t*34*s-w/2,w,w,i%3 ? c[1] : c[4]); }
  for (i = 0; i < 3; i++) { var u = u01((f-.25-i*.14)*4); if (u > 0 && u < 1) spark(g,x+(i-1)*20*s,y-34*s-(i%2)*8,rnd(2+5*sin(u*PI)*s),c[3]); }
  ring(g,x,y+4,30*s*q,15*s*q,p.lean ? 8 : 12,2,c[1],0);
}, true);
// 올라프. 눈송이가 내리고 따뜻한 마음이 떠오른다.
guest('olaf', ['#d8f6ff','#8fb8d8','#ff7ab8','#ffffff'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var u = (f*.8+hs(i,3))%1, xx = x+(hs(i+9,3)-.5)*110*s, yy = y-50+u*58; R(g,xx-1,yy-1,3,3,c[2]); R(g,xx,yy,1,1,W); if (i%4 === 0) { R(g,xx-3,yy,7,1,c[1]); R(g,xx,yy-3,1,7,c[1]); } }
  for (i = 0; i < (p.lean ? 1 : 2); i++) { var t = (f+i/2)%1; stamp(g,HEART,c,x+(i*2-1)*12*s,y-14-t*26,1); }
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
}, true);
// 그로구. 작은 손을 들면 둥근 막이 모두를 감싸고 쇠 구슬이 떠오른다.
guest('grogu', ['#8aff9a','#3f8a4a','#c9d2e4','#c8ffd0'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 34*s*q, n = p.lean ? 10 : 16, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],f);
  for (i = 0; i <= n; i++) { var a = PI+i*PI/n; R(g,x+cos(a)*r-1,y+4+sin(a)*r*.9-1,2,2,i%2 ? c[1] : W); }
  var by = y-18-20*q-sin(f*8)*2; B(g,x-3,by-3,6,6,c[3]); R(g,x-2,by-2,2,2,W);
  for (i = 0; i < 3; i++) R(g,x-1,by+5+i*4,2,2,i%2 ? W : c[1]);
}, true);
// ── 법사 ──
// 해리 포터. 붉은 빛줄기가 날아가 꽂힌다. 각성하면 은빛 사슴이 달려 나간다.
guest('harry', ['#ff5a4a','#7a1c20','#ffe45c','#d8f6ff'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4.5), sx = x+p.bx, sy = y+p.by-10, n = p.lean ? 7 : 11, w = f < .5 ? 4 : 2, i;
  if (f < .7) for (i = 0; i <= n; i++) { var t = i/n*q, k = i && i < n ? (hs(i,rnd(f*8))-.5)*4 : 0; R(g,sx+(x-sx)*t-w/2,sy+(y-7-sy)*t+k-w/2,w,w,i%3 ? c[1] : W); }
  if (q >= 1) { ring(g,x,y-7,(6+10*u01((f-.22)*2))*s,(6+10*u01((f-.22)*2))*s,8,2,c[1],0); spark(g,x,y-7,rnd(5*s),W); }
  stamp(g,STAG,[K,c[1],c[2],c[3],s > 1 ? '#d8f6ff' : c[1]],sx+(x-sx)*u01(f*1.4),sy-14,s > 1 ? 2 : 1);
});
// 헤르미온느. 깃털과 돌이 둥실 떠올랐다가 한꺼번에 떨어진다.
guest('hermione', ['#b08ae8','#7a4a2c','#ffffff','#e0c8ff'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 7, i, up = f < .55 ? ease(u01(f*2.2)) : 1-ease(u01((f-.55)*4));
  ring(g,x,y+4,26*s,13*s,p.lean ? 8 : 12,2,c[1],f*3);
  for (i = 0; i < n; i++) {
    var ox = (hs(i,6)-.5)*44*s, h = (12+hs(i+2,6)*22)*s*up, m = 3+rnd(hs(i+4,6)*3);
    if (i%3 === 0) { R(g,x+ox+rnd(sin(f*10+i)*2),y-6-h-5,1,7,W); R(g,x+ox-1+rnd(sin(f*10+i)*2),y-6-h-3,3,3,W); }
    else { B(g,x+ox-m/2,y+2-h-m,m,m,'#9a8a7a'); R(g,x+ox-m/2,y+2-h-m,2,1,W); }
    R(g,x+ox-m/2,y+5,m,1,'#1b162688');
  }
  if (f > .78) spark(g,x,y+2,rnd(5*s),W);
});
// 덤블도어. 불새가 날아와 불의 고리를 두른다.
guest('dumbledore', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 28*s*q, n = p.lean ? 6 : 10, i, a0 = f*7;
  for (i = 0; i < n; i++) { var a = i*T/n+a0, h = max(3,rnd((9+4*sin(f*26+i))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5; R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]); }
  var by = y-44+26*u01(f*2.4)-rnd(sin(f*20)*2); stamp(g,BIRD,c,x,by,s > 1 ? 3 : 2);
  for (i = 1; i <= 3; i++) R(g,x-1,by+6+i*4,2,3,i%2 ? c[3] : c[1]);
});
// ── 사교 ──
// 조커. 풀빛 웃음 가스가 피어오르고 붉은 웃음이 떠 있다.
guest('joker', ['#9ad85a','#7a4fa8','#e0342c','#c8ff7a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i, q = ease(u01(f*2));
  for (i = 0; i < n; i++) { var a = i*T/n+f*2, r = (6+12*q)*s, m = rnd((5+3*sin(f*9+i))*s); R(g,x+cos(a)*r-m/2,y-6+sin(a)*r*.6-f*8-m/2,m,m,i%3 ? c[1] : c[4]); }
  var gy = y-30*s; for (i = -4; i <= 4; i++) { var d = rnd(i*i*.35*s); R(g,x+i*3*s-1,gy-d,3,3,c[3]); if (abs(i) < 4) R(g,x+i*3*s-1,gy-d-2,3,2,W); }
  R(g,x-7*s,gy-10*s,3,3,W); R(g,x+5*s,gy-10*s,3,3,W);
});
// 스네이프. 지팡이를 긋는 대로 흰 칼자국이 난다.
guest('snape', ['#d8f6ff','#16161e','#7ac45a','#ffffff'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, j, n = p.lean ? 5 : 7;
  for (j = 0; j < 3; j++) {
    var q = u01((f-j*.14)*5); if (q <= 0) continue;
    var a = [-.7,.6,-.1][j], cx = cos(a), sy = sin(a);
    for (i = 0; i < n && i <= q*(n-1); i++) { var t = (i/(n-1)-.5)*26*s, w = 1+rnd(sin(i/(n-1)*PI)*2); R(g,x+cx*t-w-1,y-8+sy*t-w/2-1,w*2+2,w+2,c[2]); R(g,x+cx*t-w,y-8+sy*t-w/2,w*2,w,c[1]); }
  }
  R(g,x+p.bx*.85-1,y+p.by*.85-14,2,8,c[2]); R(g,x+p.bx*.85-1,y+p.by*.85-16,2,2,c[1]);
  if (f > .5 && f < .75) spark(g,x,y-8,rnd(5*s),W);
});
// 사우론. 불타는 큰 눈이 뜨이고 눈길이 내리꽂힌다.
guest('sauron', ['#ff8a2a','#3a1a14','#ffe45c','#ffb03a'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), ey = y-40*s, e = ease(u01((f-.3)/.7)), i, z = s > 1 ? 4 : 3;
  for (i = -2; i <= 2; i++) { var h = rnd((6-abs(i)*1.6)*z*q*(1+.15*sin(f*26+i))); R(g,x+i*z*2-z,ey-h,z*2,h*2,abs(i) > 1 ? c[2] : c[1]); }
  R(g,x-z*3,ey-1,z*6,2,c[3]); R(g,x-1,ey-rnd(5*z*q*.7),2,rnd(10*z*q*.7)+1,K);
  if (f > .3) { for (i = 0; i < 6; i++) R(g,x-1-(i%2),ey+6+i*(y-2-ey)/6,2+i%2,rnd((y-2-ey)/6)+1,i%2 ? c[1] : c[3]); ring(g,x,y+4,28*s*e,14*s*e,12,2,c[1],0); R(g,x-4,y+1,8,5,K); R(g,x-3,y+2,6,3,c[1]); }
});
})();
