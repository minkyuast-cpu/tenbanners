// 만화책에서 온 서른 명 둘째 묶음(wi_jjk.js)의 필살기 연출. 손님 영웅 연출(wi_parody_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_JJK_IDS) return;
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
var PAW = ['.0.0.0.','0503050','.0.0.0.','.00000.','0555550','0553550','.00000.'];
var DOLL = ['..000..','.05550.','..050..','0555550','..050..','.05050.','.0...0.'];
var FOX = ['00.....00','010...010','011000110','011111110','013111310','.0144410.','..04440..','...000...'];
var RAY = ['....0....','...010...','..01110..','.0114110.','011111110','.0011100.','...010...','...010...','....0....'];
var DOG = ['00...00.','040.040.','04404440','04444340','04444440','.0444400','..0000..'];
var CASE = ['...000...','..0...0..','000000000','055545550','055444550','055545550','000000000'];
var HAND = ['.0.0.0.','0505050','0505050','0555550','0555550','.05550.','..000..'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_jjk_' + id;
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
// 이치고. 초승달 꼴 칼바람이 곧게 날아간다. 각성하면 검붉다.
guest('ichigo', ['#8fd0ff','#16161e','#ffffff','#e0342c'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), L = min(84,p.reach), l = L*q, i;
  for (i = 0; i < 8; i++) { var t = i/8; R(g,x+p.dx*l*t-1,y+4+p.dy*l*t,3,1,c[1]); }
  for (i = -5; i <= 5; i++) {
    var e = i/5, d = l-e*e*10*s, w = e*16*s, xx = x+p.dx*d-p.dy*w, yy = y-6+p.dy*d+p.dx*w;
    R(g,xx-3,yy-3,6,6,c[1]); R(g,xx-p.dx*2-2,yy-p.dy*2-2,4,4,c[2]);
  }
  if (q >= 1) spark(g,x+p.dx*l,y-6+p.dy*l,rnd(5*s),W);
});
// 기유. 둘레의 물이 잔잔해지고, 고요한 둥근 물결 안에서 칼이 번쩍인다.
guest('giyu', ['#6ac4ff','#2f6fa8','#d6fbff','#a8e4ff'], 'water', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), r = 22*s*q, n = p.lean ? 8 : 14, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],0); ring(g,x,y+4,r*.62,r*.31,p.lean ? 6 : 10,2,c[3],.3);
  for (i = 0; i < 6; i++) R(g,x-r*.8+i*r*.3,y+2+(i%2)*4,rnd(r*.22)+1,1,W);
  for (i = 0; i < 4; i++) {
    var a = i*T/4+rnd(f*8)*.9, k = r*.9;
    if ((rnd(f*16)+i)%2) { R(g,x+cos(a)*k-4,y-6+sin(a)*k*.5,9,1,W); R(g,x+cos(a)*k,y-10+sin(a)*k*.5,1,9,W); }
  }
});
// 렌고쿠. 불길이 둘레를 한 바퀴 휩쓸고 가운데로 솟는다.
guest('rengoku', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 30*s*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) {
    var a = i*T/n+f*5, h = max(3,rnd((9+4*sin(f*26+i))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]);
  }
  for (i = -2; i <= 2; i++) { var hh = max(2,rnd((30-abs(i)*8)*s*sin(u01(f*1.4)*PI)*(1+.2*sin(f*30+i)))); R(g,x+i*4-2,y+2-hh,4,hh,abs(i) > 1 ? c[2] : c[1]); R(g,x+i*4-1,y+4-hh,2,max(1,hh-5),c[3]); }
});
// ── 기병 ──
// 젠이츠. 한 줄기 번개가 꺾이며 지나간다.
guest('zenitsu', ['#ffe45c','#e8862a','#ffffff','#fff6a0'], 'thunderBig', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), L = min(84,p.reach), n = p.lean ? 7 : 11, w = f < .5 ? 5 : 3, i;
  for (i = 0; i <= n && i <= q*n; i++) {
    var l = L*i/n, k = (i%2 ? 5 : -5)*s*(i && i < n ? 1 : 0), xx = x+p.dx*l-p.dy*k, yy = y-6+p.dy*l+p.dx*k;
    R(g,xx-w/2-1,yy-w/2-1,w+2,w+2,c[1]); R(g,xx-1,yy-1,w > 3 ? 3 : 2,w > 3 ? 3 : 2,W);
    if (i%3 === 1 && !p.lean) R(g,xx-p.dy*9*(i%2 ? 1 : -1),yy-8+p.dx*9*(i%2 ? 1 : -1),2,4,c[1]);
  }
  if (q >= 1) spark(g,x+p.dx*L,y-6+p.dy*L,rnd(6*s),W);
});
// 요루이치. 번쩍하는 번개 뒤에 고양이 발자국이 남는다.
guest('yoruichi', ['#fff6c0','#5a3a8a','#ffffff','#ffe45c','#4a3a5a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*6), i;
  if (q <= 0) return;
  if (f < d+.4) for (i = 0; i < 5; i++) { var k = (i%2 ? 3 : -3); R(g,x+k-1,y-34+i*7,3,7,i%2 ? c[1] : W); }
  if (!p.lean) ring(g,x,y+3,(6+10*q)*s,(3+5*q)*s,8,2,c[1],f*3);
  var z = s > 1 ? 2 : 1.5;      // 발자국: 큰 바닥 하나와 발가락 셋 (맞은 이를 가리지 않게 머리 위에 작게)
  y -= 14; B(g,x-2*z,y-9,4*z,3*z,c[5]); R(g,x-3*z,y-9-2*z,2*z,2*z,c[5]); R(g,x-z,y-9-3*z,2*z,2*z,c[5]); R(g,x+z,y-9-2*z,2*z,2*z,c[5]);
});
// 덴지. 톱날이 드르륵 지나가고 불티가 튄다.
guest('denji', ['#ff8a3a','#5a5a68','#ffe45c','#e0342c'], 'whirl', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), l = L*q, hz = abs(p.dx) >= abs(p.dy), n = p.lean ? 5 : 8, i, bx = x+p.dx*l, by = y-7+p.dy*l;
  for (i = 0; i < 7; i++) { var t = i/7; R(g,x+p.dx*l*t-1,y+3+p.dy*l*t,2,2,'#7a2a22'); }
  B(g,bx-(hz ? 11 : 3),by-(hz ? 3 : 11),hz ? 22 : 6,hz ? 6 : 22,'#9a9aa4');
  for (i = 0; i < 6; i++) { var o = ((i*4+rnd(f*40))%22)-11; R(g,bx+(hz ? o : -5),by+(hz ? -5 : o),2,2,W); R(g,bx+(hz ? -o : 3),by+(hz ? 3 : -o),2,2,W); }
  B(g,bx-p.dx*14-3,by-p.dy*14-3,6,6,c[1]);
  for (i = 0; i < n; i++) { var a = hs(i,rnd(f*9))*T, r = (6+hs(i+3,rnd(f*9))*12)*s; R(g,bx+cos(a)*r,by+sin(a)*r*.7,2,2,i%3 ? c[3] : c[4]); }
});
// ── 비병 ──
// 미카사. 줄을 타고 날아들어 두 칼로 엇갈려 벤다.
guest('mikasa', ['#e8eef8','#4a6b52','#e0443c','#ffffff'], 'slash', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*5), i;
  if (f < d+.35) dots(g,x+p.bx*.8,y+p.by*.8-10,x,y-8,5,1,c[1]);
  if (q <= 0) return;
  for (i = -3; i <= 3; i++) {
    if (abs(i) > q*3.5) continue;
    var w = abs(i) < 2 ? 3 : 2;
    R(g,x+i*4*s-1,y-7+i*4*s-1,w,w,i ? c[1] : W); R(g,x+i*4*s-1,y-7-i*4*s-1,w,w,i ? c[1] : W);
  }
  R(g,x-8*s,y-18*s,4,2,c[3]); R(g,x-10*s,y-16*s,3,2,c[3]);
  if (q >= 1 && f < d+.6) spark(g,x,y-7,rnd(4*s),W);
});
// 히츠가야. 맞은 자리마다 얼음꽃이 핀다.
guest('hitsugaya', ['#8fdcff','#2f6fa8','#f4f8ff','#d8f6ff'], 'iceBreak', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.06, q = ease(u01((f-d)*3)), r = 13*s*q, i, j;
  if (q <= 0) return;
  for (i = 0; i < 6; i++) {
    var a = i*T/6+.5;
    for (j = 1; j <= 3; j++) R(g,x+cos(a)*r*j/3-1,y-7+sin(a)*r*j/3-1,j === 3 ? 3 : 2,j === 3 ? 3 : 2,j === 3 ? W : c[1]);
  }
  B(g,x-1,y-8,3,3,W); if (!p.lean) ring(g,x,y+4,r*.9,r*.45,4,2,c[3],0);
});
// 머스탱. 손가락을 튕기면 불꽃이 줄을 타고 가서 둘레가 터진다.
guest('mustang', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'emberPop', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01((f-.12)*1.7)), r = 46*s*q, n = p.lean ? 8 : 12, i;
  if (f < .2) { spark(g,x+p.dx*7,y-14,3,c[3]); return; }
  ring(g,x,y+4,r*.5,r*.25,8,2,c[3],f*4);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.2, h = max(3,rnd((10+5*sin(f*24+i*2))*s*(1-q*.4))), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]); R(g,xx,yy-h-3,2,2,'#5a5a68');
  }
});
// ── 해병 ──
// 알폰스. 땅에 연성진이 그려지고 큰 쇠주먹이 내지른다.
guest('alphonse', ['#8fd0ff','#5a6478','#c9d2e4','#c8f0ff','#9aa4b8'], 'shieldSlam', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 30*s*q, k = u01((f-.15)*5), i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0);
  for (i = 0; i < 3; i++) { var a = i*T/3-PI/2, b = a+T/3; dots(g,x+cos(a)*r,y+4+sin(a)*r*.5,x+cos(b)*r,y+4+sin(b)*r*.5,p.lean ? 3 : 5,2,c[1]); }
  for (i = 0; i < 4; i++) { var z = i*T/4+rnd(f*9); R(g,x+cos(z)*r*.8,y-2+sin(z)*r*.4-(i%2)*5,2,4,W); }
  stamp(g,FIST,c,x+p.dx*(4+12*k),y-8,s > 1 ? 3 : 2);
});
// 토도. 손뼉 한 번에 자리가 뒤바뀐다.
guest('todo', ['#b08ae8','#3a2a5a','#ffe45c','#e0342c','#e8b890'], 'punch', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var k = u01(f*6), gap = rnd(9*(1-k)), e = ease(u01((f-.16)/.84)), r = 30*s, n = p.lean ? 4 : 7, i;
  for (i = 0; i < n; i++) {
    var a = -2.6+i*.32+e*3.2;
    R(g,x+cos(a)*r-1,y+3+sin(a)*r*.5-1,3,3,i === n-1 ? W : c[1]); R(g,x-cos(a)*r-1,y+3-sin(a)*r*.5-1,3,3,i === n-1 ? W : c[3]);
  }
  stamp(g,HAND,c,x-5-gap,y-24,2); stamp(g,HAND,c,x+5+gap,y-24,2,true);
  if (k >= 1 && f < .5) { spark(g,x,y-24,rnd(6*s),W); R(g,x-1,y-36,2,5,W); R(g,x-9,y-33,2,2,W); R(g,x+8,y-33,2,2,W); }
});
// 판다. 두 앞발로 북 치듯 번갈아 내리친다.
guest('panda', ['#f4f0e8','#22222c','#ff9db8','#c8c8d0','#22222c'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 8 : 12;
  for (i = 0; i < 2; i++) {
    var ph = (f*3+i*.5)%1, up = sin(ph*PI)*18*s, px = x+(i ? 13 : -13)*s, hit = ph < .18 || ph > .9;
    stamp(g,PAW,c,px,y-10-up,s > 1 ? 3 : 2);
    if (hit) { ring(g,px,y+4,12*s,6*s,6,2,W,0); R(g,px-8*s,y-2,2,2,c[1]); R(g,px+7*s,y-3,2,2,c[1]); }
  }
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),n,2,c[1],0);
});
// ── 창병 ──
// 뱌쿠야. 칼이 꽃잎으로 흩어져 소용돌이친다.
guest('byakuya', ['#ff9db8','#c85a8a','#ffd0e0','#ffb8d0'], 'whirl', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 12 : 24, q = ease(u01(f*1.8)), i;
  for (i = 0; i < n; i++) {
    var t = i/n, a = t*T*3+f*9, r = (6+t*20)*s*q, yy = y+2-t*30*s*q+sin(a)*r*.35;
    R(g,x+cos(a)*r-1,yy-1,3,2,i%3 ? c[1] : c[3]); if (i%4 === 0) R(g,x+cos(a)*r,yy-2,1,1,W);
  }
  if (f > .35) for (i = -1; i <= 1; i += 2) { B(g,x+i*15*s-1,y-18,2,16,'#dfe6f4'); R(g,x+i*15*s-3,y-3,6,2,'#f7c75b'); }
});
// 에드워드. 손뼉을 치고 땅을 짚으면 돌창이 둘레로 솟는다.
guest('edward', ['#8fd0ff','#6a5a4a','#c8b090','#c8f0ff'], 'quakeHit', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 6 : 8, i;
  ring(g,x,y+4,12*s,6*s,8,2,c[1],f*5);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, q = ease(u01((f-i*.02)*3.4)), r = 24*s, h = (16+(i%2)*7)*s*q, bx = x+cos(a)*r, by = y+5+sin(a)*r*.5, lean = cos(a)*h*.35;
    if (h < 2) continue;
    R(g,bx-3,by-h*.4,7,rnd(h*.4)+1,c[2]); R(g,bx-2+lean*.5,by-h*.75,5,rnd(h*.36)+1,c[3]); R(g,bx-1+lean,by-h,3,rnd(h*.27)+1,c[3]); R(g,bx-3,by-h*.4,2,rnd(h*.4),c[3]);
  }
  for (i = 0; i < 4; i++) { var z = i*T/4+rnd(f*10); R(g,x+cos(z)*16*s,y-4+sin(z)*8*s,2,4,W); }
});
// 엘빈. 돌격 신호가 오르고 병사들이 줄지어 달려간다.
guest('erwin', ['#7ad84a','#4a6b52','#ffffff','#b8ff6a'], 'shout', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(84,p.reach), n = p.lean ? 3 : 5, i, j;
  for (i = 0; i < n; i++) {
    var l = L*q*(1-i*.18); if (l < 2) continue;
    for (j = -2; j <= 2; j++) { var a = abs(j); R(g,x+p.dx*(l-a*4)-p.dy*j*5*s-1,y-6+p.dy*(l-a*4)+p.dx*j*5*s-1,3,3,i ? c[1] : W); }
  }
  for (i = 0; i < 5; i++) R(g,x+p.dx*L*q*i/5+sin(i*3)*3,y+4+p.dy*L*q*i/5-f*5,3,2,'#c8b090');
  var h = rnd(40*s*u01(f*3)); R(g,x-1,y-10-h,2,h,c[1]); R(g,x-3,y-12-h,6,4,c[1]); R(g,x+3,y-14-h,4,3,'#c8d8c0');
});
// ── 궁병 ──
// 노바라. 짚 인형에 못이 박히면 멀리 있는 적에게서 검은 가시가 터진다.
guest('nobara', ['#e0443c','#22222c','#d8c08a','#ff8a5a','#d8c08a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var k = u01(f*5), e = ease(u01((f-.25)/.5)), dy = y-34*s, i, j;
  stamp(g,DOLL,c,x,dy,s > 1 ? 3 : 2);
  B(g,x-1,dy-8*(1-k)-6,2,8,'#c9d2e4'); R(g,x-2,dy-8*(1-k)-7,4,2,'#c9d2e4');
  if (k < 1) { B(g,x+4,dy-16+rnd(k*6),8,5,'#5a5a68'); R(g,x+7,dy-11+rnd(k*6),2,9,'#7a4a2c'); }
  if (f > .25) for (i = 0; i < 6; i++) {
    var a = i*T/6+.4, r = 15*s*e;
    for (j = 1; j <= 3; j++) R(g,x+cos(a)*r*j/3-1,y-7+sin(a)*r*.8*j/3-1,j === 3 ? 2 : 3,j === 3 ? 2 : 3,j === 3 ? c[1] : c[2]);
  }
  if (f > .25 && f < .6) spark(g,x,y-7,rnd(5*s),c[1]);
});
// 아키. 콩. 땅에서 큰 여우 머리가 솟아 덥석 문다.
guest('aki', ['#f08a2a','#a8501c','#ffe45c','#ffb03a'], 'hook', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), z = s > 1 ? 4 : 3, bite = f > .4 && f < .56 ? 3 : 0, hy = y+8-22*q*s+bite, i;
  R(g,x-14*s,y+5,rnd(28*s),3,'#1b162688');
  stamp(g,FOX,c,x,hy,z);
  for (i = -2; i <= 2; i++) R(g,x+i*z*1.6-1,hy+z*3.6+(bite ? 0 : 2),2,3,W);
  if (bite) { R(g,x-16*s,y-8,5,2,W); R(g,x+12*s,y-8,5,2,W); R(g,x-1,y-26*s,2,5,W); }
});
// 이누마키. 말 한마디가 보랏빛 고리로 퍼져 닿는다.
guest('inumaki', ['#b08ae8','#5a3a8a','#f4f0e8','#ff9ad8'], 'shout', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.05, i;
  var k = ((f-d)*2)%1, z = s > 1 ? 2 : 1.5, sy = y-24*s;
  if (f > d && k < .9) ring(g,x,y-7,(16-13*k)*s,(16-13*k)*s,p.lean ? 5 : 8,2,c[1],0);
  if (f > d+.2) { B(g,x-3*z,sy-3*z,6*z,6*z,c[1]); R(g,x-2*z,sy-2*z,4*z,4*z,c[3]); R(g,x-z,sy-z,2*z,2*z,c[2]); R(g,x-2*z,sy+3*z,z,2*z,W); R(g,x+z,sy+3*z,z,2*z,W); }      // 입가의 무늬: 눈 하나와 송곳니 둘
});
// ── 승려 ──
// 아카자. 발밑에 눈꽃 나침반이 펼쳐진다.
guest('akaza', ['#8fd0ff','#2f4fa8','#ff9db8','#c8f0ff'], 'frost', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 44*s*q, i, j, m = p.lean ? 3 : 5;
  for (i = 0; i < 6; i++) {
    var a = i*T/6+f*.6, cx = cos(a), sy = sin(a)*.5;
    for (j = 1; j <= m; j++) R(g,x+cx*r*j/m-1,y+4+sy*r*j/m-1,j === m ? 3 : 2,j === m ? 3 : 2,j === m ? W : c[1]);
    R(g,x+cx*r*.6+cos(a+1)*r*.2-1,y+4+sy*r*.6+sin(a+1)*r*.1-1,2,2,c[1]); R(g,x+cx*r*.6+cos(a-1)*r*.2-1,y+4+sy*r*.6+sin(a-1)*r*.1-1,2,2,c[1]);
  }
  ring(g,x,y+4,r*.3,r*.15,6,2,c[3],-f*3);
  if (f > .3 && f < .7) spark(g,x,y-6,rnd(5*s),W);
});
// 네즈코. 분홍 불이 둘레에 번지고 걷어찬다.
guest('nezuko', ['#ff7ab8','#c83a7a','#ffd0e8','#ff5a8a'], 'kick', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 28*s*q, n = p.lean ? 6 : 10, i, d = p.dx < 0 ? -1 : 1;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, h = max(3,rnd((8+4*sin(f*28+i*2))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,4,h,c[1]); R(g,xx-1,yy-h+2,2,max(1,h-3),c[3]); R(g,xx-2,yy-2,4,2,c[2]);
  }
  for (i = 0; i < 7; i++) { var b = -2.4+i*.5+f*4; R(g,x+d*cos(b)*14*s-1,y-8+sin(b)*10*s-1,3,3,i > 4 ? W : c[1]); }
});
// 요르. 긴 바늘이 세 방향에서 한 점으로 꽂히고 붉은 꽃잎이 진다.
guest('yor', ['#f2c84a','#22222c','#e0342c','#ffe98a'], 'slash', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%3)*.08, q = u01((f-d)*5), i, j;
  if (q <= 0) return;
  for (i = 0; i < 3; i++) {
    var a = -PI/2+(i-1)*1.1, ax = cos(a), ay = sin(a), o = 22*s*(1-q)+3;
    for (j = 0; j < 5; j++) R(g,x+ax*(o+j*4)-1,y-7+ay*(o+j*4)-1,2,2,j ? c[1] : W);
    R(g,x+ax*(o+21)-2,y-7+ay*(o+21)-2,4,4,K);
  }
  if (q >= 1) for (i = 0; i < 3; i++) { var t = u01((f-d-.2)*1.6); R(g,x+(i-1)*7*s+sin(f*8+i)*3,y-12+t*16,3,2,c[3]); }
});
// ── 신관 ──
// 우노하나. 큰 가오리가 머리 위를 천천히 돌며 감싼다.
guest('unohana', ['#5ab8a8','#2a6a5a','#8aff9a','#8ae0d0'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var a = f*T*.8-1, n = p.lean ? 4 : 8, i;
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
  for (i = 0; i < n; i++) { var u = (f+hs(i,6))%1; R(g,x+(hs(i+2,6)-.5)*70*s,y-u*40,2,2,c[3]); R(g,x+(hs(i+2,6)-.5)*70*s-1,y-u*40+1,4,1,c[3]); }
  for (i = 1; i <= 4; i++) R(g,x+cos(a-i*.16)*24*s-1,y-30+sin(a-i*.16)*8*s,2,2,c[2]);
  stamp(g,RAY,c,x+cos(a)*24*s,y-30+sin(a)*8*s,s > 1 ? 3 : 2);
}, true);
// 아냐. 두근두근. 별과 땅콩이 쏟아진다.
guest('anya', ['#ff9db8','#c85a8a','#ffe45c','#ffc8dc','#d8b070'], 'holy', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i;
  for (i = 0; i < 2; i++) { var k = (f*1.5+i*.5)%1; ring(g,x,y-20,(6+20*k)*s,(4+12*k)*s,8,2,i ? c[3] : c[1],0); }
  for (i = 0; i < n; i++) {
    var u = (f*.9+hs(i,4))%1, px = x+(hs(i+3,4)-.5)*76*s, py = y-44+u*46;
    B(g,px-2,py-2,4,4,c[5]); B(g,px-1,py+2,4,4,c[5]);
  }
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var a = i*T/4+f*3; spark(g,x+cos(a)*26*s,y-18+sin(a)*12*s,rnd(3*s),c[3]); }
}, true);
// 레오리오. 가방이 열리고 붕대와 약이 날아오른다.
guest('leorio', ['#8aff9a','#2f4fa8','#ffffff','#c8ffd0','#7a4a2c'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), n = p.lean ? 7 : 12, i;
  for (i = 0; i < n; i++) { var t = i/n, a = t*T*1.5+f*6; R(g,x+cos(a)*(8+t*26)*s*q-1,y-8-t*26*q+sin(a)*5,3,2,i%2 ? W : '#e8e0d0'); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) {
    var u = (f+hs(i,9))%1, gx = x+(hs(i+2,9)-.5)*64*s, gy = y-8-u*36;
    R(g,gx-1,gy-3,3,7,c[1]); R(g,gx-3,gy-1,7,3,c[1]);
  }
  stamp(g,CASE,c,x,y-6-4*q,s > 1 ? 3 : 2);
}, true);
// ── 법사 ──
// 메구미. 그림자가 바닥에 고이고 그 속에서 개가 솟는다.
guest('megumi', ['#7a8ad8','#16161e','#f4f0e8','#a8b8ff','#e0342c'], 'dark', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 30*s*q, i, up = ease(u01((f-.2)*2.4));
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,x-w,y+3+i*3,w*2,3,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.4, h = rnd((8+6*sin(f*14+i))*s*q); R(g,x+cos(a)*r*.8-1,y+3+sin(a)*r*.4-h,2,h,c[2]); }
  stamp(g,DOG,[K,c[1],c[2],c[5],W],x-9*s,y+8-20*up,s > 1 ? 3 : 2); stamp(g,DOG,[K,c[1],c[2],c[5],c[2]],x+9*s,y+10-18*up,s > 1 ? 3 : 2,true);
});
// 죠고. 발밑이 분화구가 되어 불덩이가 사방으로 튄다.
guest('jogo', ['#ff7a2a','#3a2a2a','#ffe45c','#ffb03a'], 'meteorHit', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(f), r = 44*s*q, n = p.lean ? 6 : 10, i;
  ring(g,x,y+4,r,r*.5,12,3,c[1],0);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.5, t = u01((f-.1-(i%3)*.05)*1.5), lx = x+cos(a)*(8+34*t)*s, ly = y+2+sin(a)*14*s*t-sin(t*PI)*30*s;
    B(g,lx-2,ly-2,5,5,c[1]); R(g,lx-1,ly-1,3,3,c[3]); R(g,lx-cos(a)*4,ly+3,2,2,c[2]);
  }
  R(g,x-10,y-2,20,6,c[2]); R(g,x-7,y-7,14,5,c[2]); R(g,x-5,y-8,10,2,c[1]);
  for (i = -1; i <= 1; i++) { var h = max(2,rnd((16-abs(i)*5)*s*(1+.3*sin(f*30+i)))); R(g,x+i*4-1,y-8-h,3,h,i ? c[1] : c[3]); }
});
// 루키아. 바닥에 둥근 달이 그려지고 그 위로 얼음 기둥이 하늘까지 선다.
guest('rukia', ['#d8f6ff','#6ab0e8','#ffffff','#ffffff'], 'iceBreak', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), r = 22*s*q, h = rnd(70*s*ease(u01((f-.2)*2.6))), i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,W,f); ring(g,x,y+4,r*.7,r*.35,8,2,c[2],-f);
  if (h > 2) {
    var w = rnd(r*.7);
    R(g,x-w-1,y+4-h,w*2+2,h,c[2]); R(g,x-w+1,y+4-h,w*2-2,h,c[1]); R(g,x-w+2,y+4-h,2,h,W); R(g,x+w-4,y+6-h,2,max(1,h-4),c[2]);
    for (i = 0; i < 4; i++) R(g,x-w+3+i*(w*2-6)/3,y+4-h+((i*7+3)%max(4,h-2)),3,1,W);
  }
  if (f > .5 && !p.lean) for (i = 0; i < 4; i++) spark(g,x+(i-1.5)*13*s,y-20-i%2*14-rnd((f-.5)*20),2,W);
});
// ── 사교 ──
// 마키마. 빵. 겨눈 자리가 보이지 않는 힘에 죄어든다.
guest('makima', ['#e0443c','#3a3a48','#ffe45c','#ff8a5a'], 'ward', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, k = u01(f*8), i, j;
  if (f < .2) dots(g,x+p.bx*(1-k),y+p.by*(1-k)-8,x+p.bx*(1-k)*.7,y+p.by*(1-k)*.7-8,3,2,W);
  for (i = 0; i < 3; i++) { var t = ((f-.1)*1.6+i/3)%1, r = (26-22*t)*s; if (f > .1) ring(g,x,y-7,r,r*.8,p.lean ? 6 : 10,t > .7 ? 3 : 2,i === 1 ? c[3] : c[1],i+f*2); }
  if (f > .1) for (j = 0; j < 6; j++) { var a = j*T/6+f*2; R(g,x+cos(a)*30*s-2,y-7+sin(a)*20*s-1,4,3,c[2]); R(g,x+cos(a)*30*s-1,y-7+sin(a)*20*s,2,1,'#9a9aa4'); }
  if (f > .45 && f < .7) spark(g,x,y-7,rnd(6*s),W);
});
// 마히토. 길게 늘어난 손이 지나가며 닿는 것의 꼴을 바꾼다.
guest('mahito', ['#8a9ab8','#3a3a58','#c8e8ff','#b8a8e8','#f2d6b0'], 'curse', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(84,p.reach), l = L*q, n = p.lean ? 5 : 9, i, hx = x+p.dx*l, hy = y-7+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, w = sin(t*7+f*12)*4*s; R(g,x+p.dx*l*t-p.dy*w-2,y-7+p.dy*l*t+p.dx*w-2,4,4,c[5]); }
  B(g,hx-4,hy-4,8,8,c[5]);
  for (i = -1; i <= 1; i++) { var e = rnd((5+2*sin(f*20+i))*s); B(g,hx+p.dx*(4+e/2)-p.dy*i*4-1-(p.dx ? e/2 : 0),hy+p.dy*(4+e/2)+p.dx*i*4-1-(p.dy ? e/2 : 0),p.dx ? e : 2,p.dx ? 2 : e,c[5]); }
  for (i = 0; i < (p.lean ? 2 : 5); i++) { var u = (f+hs(i,5))%1; R(g,x+p.dx*l*hs(i+2,5)-1,y-10+p.dy*l*hs(i+2,5)-u*18,2,3,c[3]); R(g,x+p.dx*l*hs(i+2,5),y-12+p.dy*l*hs(i+2,5)-u*18,1,2,c[1]); }
});
// 히소카. 분홍 끈이 사방에 붙었다가 한꺼번에 당겨진다. 카드도 따라온다.
guest('hisoka', ['#ff7ab8','#c85a9a','#ffe45c','#ff5a8a'], 'hook', 'back', 'self', function (g,p,f,x,y,s,c) {
  var out = ease(u01(f*3)), back = ease(u01((f-.5)*2.4)), r = 44*s*out*(1-back*.75), n = p.lean ? 5 : 8, m = p.lean ? 3 : 5, i, j;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.25, ex = x+cos(a)*r, ey = y-6+sin(a)*r*.55;
    for (j = 1; j < m; j++) { var t = j/m, sag = sin(t*PI)*(back > 0 ? 0 : 4); R(g,x+(ex-x)*t-1,y-6+(ey-y+6)*t+sag-1,2,2,j%2 ? c[1] : c[3]); }
    B(g,ex-2,ey-3,4,6,W); R(g,ex-1,ey-1,2,2,i%2 ? '#e0342c' : K);
  }
  if (back > 0 && f < .8) spark(g,x,y-6,rnd(5*s),c[1]);
});
})();
