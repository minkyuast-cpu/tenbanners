// 새 위인 100명 가운데 사교 열 명(h1_data.js)의 필살기 연출. 손님 영웅 연출(wi_scr_fx.js)과 같은 틀이다.
//   지시서는 docs/hero100/sha.md. 그림만 더한다. 피해, 거리, 글, 난수는 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 거의 늘지 않는다. 크기(s)와 빛깔(c[1])이 달라지고, 사람마다 한 가지 모양이 더해진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나(f = .48)로 멈춰 보여 준다. 그 장면에도 그 사람의 표시(뱀, 실, 책, 부채 …)가 보이게 그렸다.
//   가볍게(c.lite)면 조각 수를 줄인다. 글자는 그리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
// 두 점 사이를 점으로 잇는다 (실, 빛줄기)
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
// 꺾이는 번개 줄기. 꺾이는 자리는 시계(f)와 순번으로만 정한다 (난수를 쓰지 않는다)
function bolt(g, x0, y0, x1, y1, n, w, col, ph) {
  var px = x0, py = y0, i, dx = x1-x0, dy = y1-y0, L = Math.sqrt(dx*dx+dy*dy) || 1, nx = -dy/L, ny = dx/L;
  for (i = 1; i <= n; i++) {
    var t = i/n, j = i < n ? sin(i*2.7+ph)*6 : 0, qx = x0+dx*t+nx*j, qy = y0+dy*t+ny*j;
    dots(g, px, py, qx, qy, max(2, rnd(L/n/2)), w, col); px = qx; py = qy;
  }
}
// 글자 그림. 숫자는 빛깔 차례(c[0] 테, c[1] 으뜸, c[2] 어두운, c[3] 곁, c[4] 흰, c[5]부터 그 사람만의 빛깔)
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
var SNAKE = ['..000..','.03330.','0335330','0333330','.03330.','..0.0..'];
var BOOK = ['000000.000000','044440.044440','040040.040040','044440.044440','040040.040040','044440.044440','0000002000000'];
var FAN = ['...0.0.0...','..030303..','.03030303.','0303030303','.0333333.','...0330...','....00....'];
var SCALE = ['0000000000000','0.....3.....0','0.....3.....0','0.....3.....0','33....3....33','.33...3...33.','......3......','.....333.....'];
var SWORD = ['.0.','010','010','010','010','010','222','.2.'];
var BIRD = ['2.........2','22.......22','.222...222.','..2222222..','...22322...','....222....','.....2.....'];
var APPLE = ['...05.','..00..','.0110.','011411','011111','.0110.'];
var HELM = ['.000.','02220','05250','02220','.000.'];
var LOTUS = ['..4..','.414.','41414','.111.'];

// 각성 끝동작: 정해 두지 않으면 공용 모양(파랑 · 노랑 반달)이 장면을 덮는다. 그 사람의 연출과 이어지는 움직임과 소품을 고른다 (짝 겹침은 tools/endpairs.js)
var OWN_END = {
  orochimaru: ['pull', 'blade', '입에서 꺼낸 칼로 끌어당기기'], doflamingo: ['cage', 'feather', '실 새장에 분홍 깃털 흩날리기'],
  chrollo: ['pages', 'letter', '훔친 책장을 넘기고 탁 덮기'], douma: ['sweep', 'ice', '부채로 얼음 가루를 쓸어내기'],
  palpatine: ['sky', 'bolt', '하늘 가득 푸른 번개 내리기'], bellatrix: ['burst', 'star', '깔깔 웃으며 저주 불꽃 터뜨리기'],
  raven: ['eclipse', 'wing', '검은 날개로 빛을 가리기'], aura: ['beacon', 'lamp', '천칭의 혼불을 높이 들기'],
  hela: ['rain', 'blade', '검은 칼을 비처럼 내리꽂기'], ryuk: ['float', 'apple', '사과를 떨구고 날아오르기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기, 길이(초)
function guest(id, cols, sound, pose, target, draw, len, pre) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_sha_' + id, d = len || 1.2;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .06, .2);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? d+.2 : d });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
    // 떨어지기를 기다리는 기술: 걸 때부터 떨어질 자리에 그림을 미리 그려, 떨어지는 순간과 맞춘다
    if (pre && !c.calm) c.fx(name, { x: c.cx, y: c.cy, up: up, still: false, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-c.cx)*16, by: (c.uy-c.cy)*16, reach: 14, beat: -1, dur: pre });
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last) c.shake(up ? .22 : .12).stop(up ? .05 : .025);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}

// 오로치마루. 맞는 순간 소매에서 뱀 네 마리가 앞으로 쭉 뻗어 적을 문다. 잠깐 꿈틀대다 되감겨 돌아온다.
//   떠난 자리에 하얀 허물의 테가 남았다가 흩어진다. 각성하면 뱀이 여덟.
guest('orochimaru', ['#d8c8ff','#3a2052','#f2d25c','#f4eeff','#ece6e0'], 'swoosh', 'sink', 'line', function (g,p,f,x,y,s,c) {
  var out = ease(u01(f*5.5)), back = u01((f-.62)*2.6), L = min(84,p.reach)*out*(1-back), n = p.up ? 8 : 4, i, j, nx = -p.dy, ny = p.dx;
  var seg = max(3, rnd(L/(p.lean ? 5 : 2.6)));
  for (j = 0; j < n; j++) {
    var off = (j-(n-1)/2)*(p.up ? 3 : 5)*s, hx = x, hy = y-9;
    for (i = 0; i <= seg; i++) {
      var t = i/seg, w = sin(t*9+f*16+j*1.7)*3.2*s*t, px = x+p.dx*L*t+nx*(off*t+w), py = y-9+p.dy*L*t+ny*(off*t+w);
      R(g, px-1, py-1, 3, 3, K); R(g, px-.5, py-.5, 2, 2, (i/3|0)%2 ? c[1] : c[2]); hx = px; hy = py;
    }
    if (L > 4) { B(g, hx-2, hy-2, 4, 3, c[1]); R(g, hx+(p.dx < 0 ? -1 : 1), hy-1, 1, 1, c[3]); if (f > .1 && f < .62 && (rnd(f*12)+j)%3 === 0) R(g, hx+p.dx*3-1, hy+1, 3, 1, '#d84a4a'); }
  }
  // 허물: 사람 꼴의 하얀 테만 남기고 흩어진다 (속은 비운다)
  var a = 1-u01((f-.5)*2.2), kx = x-p.dx*5, ky = y-14;
  if (a > 0) { g.globalAlpha *= a; ring(g, kx, ky, 4*s, 4*s, 9, 1, c[5]); dots(g, kx-4, ky+4, kx-5, ky+14, 6, 1, c[5]); dots(g, kx+4, ky+4, kx+5, ky+14, 6, 1, c[5]); g.globalAlpha /= a; }
  else for (i = 0; i < 6; i++) R(g, kx-6+i*2.4, ky+10-(f-.95)*60-i%2*3, 1, 2, c[5]);
}, 1.3);
// 돈키호테 도플라밍고. 첫 박자: 하늘의 한 점에서 하얀 실이 둘레 적에게 단숨에 꽂혀 팽팽히 떤다.
//   둘째 박자: 실로 짠 새장의 창살이 솟아 안쪽으로 조여 든다. 각성하면 굵은 실 다섯 가닥이 위에서 내리친다 (모두 하양).
guest('doflamingo', ['#fffbe8','#c84a8a','#f07ab0','#ffffff','#f07ab0'], 'hook', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var i, k, n = p.lean ? 6 : 10, R0 = 44*s, fade = 1-u01((f-.7)*3.3);
  g.globalAlpha *= fade;
  if (!p.beat) {
    var top = y-58, q = ease(u01(f*6)), m = p.lean ? 10 : 18;
    for (i = 0; i < n; i++) {
      var a = i*T/n+.3, ex = x+cos(a)*R0*.85, ey = y-6+sin(a)*R0*.45, sw = f > .17 ? sin(f*40+i)*1.2 : 0;
      for (k = 0; k <= m*q; k++) { var t = k/m; R(g, x+(ex-x)*t+sw*sin(t*PI), top+(ey-top)*t, 1, 2, k%4 ? c[1] : c[2]); }
      if (q >= 1) { R(g, ex-1, ey-1, 3, 3, c[4]); R(g, ex-3, ey+2, 2, 1, c[1]); R(g, ex+2, ey+2, 2, 1, c[1]); }
    }
    spark(g, x, top, 3, c[1]);
  } else {
    var q2 = ease(u01(f*5)), r = R0*(1.05-.22*q2), h = 26*s*q2, nb = p.lean ? 10 : 16;
    for (i = 0; i < nb; i++) { var b = i*T/nb, bx = x+cos(b)*r, by = y+sin(b)*r*.45, front = sin(b) > 0; R(g, bx-1, by-h, front ? 2 : 1, h, front ? c[1] : c[3]); }
    ring(g, x, y-h, r, r*.45, nb*2, 2, c[1], 0); ring(g, x, y, r, r*.45, nb*2, 1, c[2], 0);
    if (q2 >= 1) R(g, x-1, y-h-r*.45-6, 3, 6, c[1]);
    if (p.up && f < .45) for (i = -2; i <= 2; i++) { var d = u01(f*4.5)*52; R(g, x+i*8-1, y-52, 3, d, c[4]); R(g, x+i*8-2, y-52+d-2, 5, 3, W); }
  }
  for (i = 0; i < 4; i++) { var fx = x-28+i*19+sin(f*5+i)*4, fy = y-38+f*40+i*4; B(g, fx, fy, 4, 2, c[5]); R(g, fx+1, fy-1, 2, 1, c[3]); }
  g.globalAlpha /= fade || 1;
}, 1.2);
// 클로로 루실후르. 적 머리 위에 큰 책이 펼쳐지고, 맞는 순간 한 장에서 빛 덩어리가 터진다. 책장이 넘어가다 탁 덮이면
//   검은 조각이 흩어진다 (자리 옮기기). 빛 덩어리의 빛깔은 박자 순번으로 정한다 (빨강 · 파랑 · 초록). 각성하면 책이 둘.
guest('chrollo', ['#c8a0e8','#2a1a3a','#8a5a3a','#e8d8ff','#f4ecd8','#e0342c','#4a8ae8','#5ac85a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, orb = c[5+((p.beat|0)%3)], by0 = y-34, shut = u01((f-.5)*8);
  var books = p.up ? [-14, 14] : [0];
  books.forEach(function (o) {
    var bx = x+o;
    if (f < .66) {
      var w = rnd(13*(1-shut*.85));
      R(g, bx-w-1, by0-8, w*2+2, 14, K); R(g, bx-w, by0-7, w, 12, c[4]); R(g, bx, by0-7, w, 12, c[4]); R(g, bx-1, by0-7, 2, 12, c[2]);
      for (i = 0; i < 3 && w > 6; i++) { R(g, bx-w+2, by0-5+i*3, w-4, 1, '#b8a88a'); R(g, bx+2, by0-5+i*3, w-4, 1, '#b8a88a'); }
      if (f < .45 && w > 6) { var t = (f*7)%1; R(g, bx+sin(t*PI-PI/2)*w*.9, by0-8-sin(t*PI)*3, 2, 13, c[3]); }
    }
  });
  // 빛 덩어리: 책장에서 적에게 (맞는 순간)
  var q = u01(f*7);
  if (q < 1) { var oy = by0+(y-8-by0)*ease(q); B(g, x-3, oy-3, 6, 6, orb); R(g, x-1, oy-1, 2, 2, W); }
  else if (f < .55) { ring(g, x, y-8, (5+f*20)*s, (3+f*12)*s, 10, 2, orb, f*4); if (f < .3) spark(g, x, y-8, rnd(6*s), W); }
  // 책을 덮으면 검은 조각이 흩어진다
  if (f > .6) { var k = (f-.6)*50; for (i = 0; i < 8; i++) { var a = i*T/8+.2; R(g, x+cos(a)*k-1, by0+sin(a)*k*.6-1, 3, 3, i%2 ? c[2] : K); } }
}, 1.3);
// 도우마. 금빛 부채를 부치는 순간 하늘빛 얼음 가루가 둘레로 확 퍼진다. 얼음 연꽃 잎이 피었다 지고, 분홍 알갱이가 나에게 흘러 든다.
//   각성하면 곁에 얼음 인형이 하나 서서 같이 부친다.
guest('douma', ['#a8e0f0','#3a5a7a','#e8c64a','#e4f6ff','#f0a8d8','#ffffff','#b8902c'], 'iceBreak', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 12 : 22, q = ease(u01(f*4)), r = 36*s*q;
  function fan(fx, fy, z, sw) {
    for (var j = 0; j <= 6; j++) { var a = -PI/2-1+j/3+sw, L2 = 11*z; for (var k = 2; k <= L2; k += 1.5) R(g, fx+cos(a)*k-1, fy+sin(a)*k-1, 2, 2, k > L2-2 ? c[6] : j%2 ? c[3] : c[7]); }
    R(g, fx-1, fy-1, 3, 3, c[7]);
  }
  if (f < .6) fan(x+7, y-16, 1, sin(f*14)*.35);
  if (p.up && f < .7) { R(g, x-20, y-14, 7, 11, c[1]); R(g, x-19, y-19, 5, 5, c[4]); R(g, x-18, y-17, 1, 1, K); R(g, x-16, y-17, 1, 1, K); fan(x-15, y-16, .7, sin(f*14+1)*.35); }
  for (i = 0; i < n; i++) { var a = i*T/n+f*1.5, m = i%3 ? 2 : 3; R(g, x+cos(a)*r-m/2, y-4+sin(a)*r*.55-m/2-f*5, m, m, i%2 ? c[1] : c[6]); }
  if (f < .25) ring(g, x, y-4, r*.6, r*.33, 12, 2, c[4], 0);
  if (f > .12 && f < .8) {
    var k2 = u01((f-.12)*5)*(1-u01((f-.62)*6));
    for (i = 0; i < 5; i++) { var b = i*T/5+.4, lx = x+cos(b)*24*s, ly = y-2+sin(b)*13*s; if (k2 > .15) stamp(g, LOTUS, c, lx, ly, k2 > .6 ? 2 : 1); }
  }
  if (f > .45) for (i = 0; i < 6; i++) { var t = u01((f-.45)*2.4-i*.08), a2 = i*T/6+1; if (t < 1) R(g, x+cos(a2)*30*(1-t)-1, y-6+sin(a2)*16*(1-t)-1, 2, 2, c[5]); }
}, 1.4);
// 팰퍼틴. 손끝에서 푸른 번개가 적 하나에게 꽂힌다. 박자마다 줄기가 굵어지고, 둘째 박자에는 둘레 적 위로 잔 번개가 튄다.
//   각성하면 줄기가 둘로 갈라졌다가 적에게서 하나로 모인다.
guest('palpatine', ['#a8c8ff','#2a3a6a','#e8f0ff','#d8e8ff'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var b = p.beat|0, sx = x+p.bx, sy = y+p.by-14, w = b >= 2 ? 3 : 2, ph = rnd(f*12);
  var on = f < .75 || (rnd(f*20)%2 === 0);
  if (on) {
    if (p.up) { var mx = (sx+x)/2, my = (sy+y-8)/2; bolt(g, sx, sy, mx, my-10, 3, w, c[1], ph); bolt(g, sx, sy, mx, my+10, 3, w, c[1], ph+2); bolt(g, mx, my-10, x, y-8, 3, w, c[1], ph+4); bolt(g, mx, my+10, x, y-8, 3, w, c[1], ph+5); }
    else { bolt(g, sx, sy, x, y-8, 6, w+1, c[2], ph); bolt(g, sx, sy, x, y-8, 6, w, c[1], ph); bolt(g, sx, sy, x, y-8, 6, 1, c[4], ph); }
  }
  spark(g, sx, sy, 3, c[3]);
  // 묶인 적: 살짝 떠서 떤다
  ring(g, x+(ph%2), y-10, 8*s, 9*s, 8, 2, c[1], f*9);
  if (b === 1 && f > .2 && f < .7) for (var i = 0; i < 4; i++) { var a = i*T/4+f*3; bolt(g, x, y-8, x+cos(a)*26, y-6+sin(a)*14, 2, 1, c[1], ph+i); }
  if (b >= 2 && f > .1 && f < .3) spark(g, x, y-8, rnd(8*s), W);
}, 1.0);
// 벨라트릭스 레스트레인지. 지팡이에서 분홍 빛줄기가 적마다 차례로 꽂힌다. 둘째 박자에는 적 머리 위에 보랏빛 거품이 남는다 (중독).
//   각성하면 빛줄기가 지그재그로 날아간다.
guest('bellatrix', ['#f080c0','#5a2a4a','#b86ae8','#ffa8e0','#c84a8a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-18, q = ease(u01((f-.04*((p.beat|0)%5))*3.2)), i;
  var ex = sx+(x-sx)*q, ey = sy+(y-10-sy)*q;
  if (q < 1) { if (p.up) bolt(g, sx, sy, ex, ey, 4, 2, c[1], (p.beat|0)); else { dots(g, sx, sy, ex, ey, 10, 3, c[2]); dots(g, sx, sy, ex, ey, 10, 2, c[1]); } B(g, ex-2, ey-2, 4, 4, c[4]); }
  else if (f < .7) { ring(g, x, y-10, 7*s, 5*s, 8, 2, c[1], f*7); spark(g, x, y-10, rnd(4*s), c[4]); }
  // 웅크린 적 위의 짧은 금
  if (q >= 1 && f < .8) { R(g, x-5, y-20, 2, 2, c[2]); R(g, x+4, y-21, 2, 2, c[2]); }
  if ((p.beat|0) >= 1 || f > .55) for (i = 0; i < 3; i++) { var t = u01((f-.4)*2-i*.15); if (t > 0 && t < 1) B(g, x-4+i*4, y-20-t*12, 3, 3, c[3]); }
  // 지팡이 끝의 반짝임
  if (f < .4) spark(g, sx, sy, 3, c[1]);
}, 1.1);
// 레이븐. 첫 박자: 이마 보석이 번쩍이고 몸 둘레에 검은 기운이 불꽃처럼 인다. 둘째 박자: 큰 검은 새가 둘레를 재빨리 한 바퀴 휩쓸며 할퀴고 날아오른다.
//   각성하면 새의 눈이 붉게 넷.
guest('raven', ['#6a4ac8','#1a1030','#c8322c','#9a7aff','#2a1a3a'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 6 : 10;
  if (!p.beat) {
    for (i = 0; i < n; i++) { var a = i*T/n, h = (6+sin(f*18+i*2)*3)*s*(1-f*.5); R(g, x+cos(a)*9*s-1, y-6+sin(a)*4-h, 3, h, i%2 ? c[2] : c[1]); }
    if (f < .35) { spark(g, x+1, y-20, rnd(5*s), c[3]); R(g, x, y-21, 2, 2, W); }
  } else {
    var sp = ease(u01(f*2.6)), a0 = -PI/2+sp*T, r = 20*s, up = u01((f-.4)*2.5)*30, bx = x+cos(a0)*r, by = y-8+sin(a0)*r*.6-up;
    for (i = 1; i < 6 && sp < 1; i++) { var a1 = a0-i*.22; R(g, x+cos(a1)*r-1, y-8+sin(a1)*r*.6-1, 3-(i > 3 ? 1 : 0), 3-(i > 3 ? 1 : 0), c[5]); }
    stamp(g, BIRD, c, bx, by, p.up ? 3 : 2, sp < 1 ? cos(a0) < 0 : false);
    if (p.up) { R(g, bx-4, by-1, 2, 1, c[3]); R(g, bx+2, by-1, 2, 1, c[3]); R(g, bx-3, by+1, 1, 1, c[3]); R(g, bx+2, by+1, 1, 1, c[3]); }
    if (sp > .1 && sp < 1) for (i = 0; i < 3; i++) R(g, x+cos(a0-.5)*r-3+i*3, y-8+sin(a0-.5)*r*.6-2, 1, 5, c[4]);
  }
}, 1.1);
// 아우라. 금빛 천칭이 고른 자리 위에 떠서 흔들리다 내 쪽으로 쿵 기운다. 그림자가 떨어지고, 쓰러진 자리에서 연둣빛 불이 일어선다.
//   각성하면 빈 투구 둘이 곁에 떠서 고개를 숙인다 (안쪽은 어둡게만).
guest('aura', ['#e8c64a','#6a4a1a','#a8e0c8','#fff1a0','#7a4fa8'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*2.4)), tilt = f < .4 ? sin(f*30)*2 : 3, sy = y-36+8*u01((f-.4)*6);
  if (f < .85) {
    stamp(g, SCALE, c, x, sy, 2);
    R(g, x-12, sy+4-tilt*2, 4, 2, c[5]); R(g, x+9, sy+4+tilt*2, 4, 2, c[1]);
    R(g, x-13, sy+6-tilt*2, 6, 1, c[2]); R(g, x+8, sy+6+tilt*2, 6, 1, c[2]);
  }
  if (f > .4 && f < .7) { ring(g, x, y-2, 16*s*q, 8*s*q, 12, 2, c[1], 0); spark(g, x, y-6, rnd(6*s), W); }
  if (f > .6) for (i = 0; i < 4; i++) { var t = u01((f-.6)*3-i*.1), fx = x-9+i*6; if (t > 0) { R(g, fx, y-4-t*16, 2, 4, c[3]); R(g, fx, y-6-t*16, 2, 2, W); } }
  if (p.up && f > .2) { stamp(g, HELM, [K, c[1], '#8a8a98', c[3], W, '#16141c'], x-24, y-14, 2); stamp(g, HELM, [K, c[1], '#8a8a98', c[3], W, '#16141c'], x+24, y-14, 2); }
}, 1.4);
// 헬라. 등 뒤에 떠오른 검은 칼이 맞는 순간 줄지어 앞으로 날아가 적의 발밑 땅에 꽂힌다. 꽂힌 칼이 초록으로 빛나고, 금 간 땅이 남는다.
//   각성하면 칼이 두 줄로 겹쳐 날아간다.
guest('hela', ['#7ac88a','#16141c','#3f8a4a','#a8f0b8','#3a3a48'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, rows = p.up ? 2 : 1, L = min(92, p.reach), i, j, nx = -p.dy, ny = p.dx, fade = 1-u01((f-.8)*5);
  g.globalAlpha *= fade;
  for (j = 0; j < rows; j++) for (i = 0; i < n; i++) {
    var q = u01((f-i*.025)*7), off = (j-(rows-1)/2)*7, sx = x-p.dx*8+nx*(i-(n-1)/2)*4, sy = y-26-abs(i-(n-1)/2)*2;
    var d = 10+i*(L-10)/max(1, n-1), tx = x+p.dx*d+nx*off, ty = y+3+p.dy*d+ny*off, kx = sx+(tx-sx)*ease(q), ky = sy+(ty-11-sy)*ease(q);
    stamp(g, SWORD, [K, q >= 1 && f > .3 ? c[1] : c[5], c[2], c[1]], kx, ky, 2);
    if (q >= 1) { R(g, tx-4, ty, 9, 1, c[2]); R(g, tx-6, ty+1, 2, 1, c[2]); R(g, tx+5, ty-1, 2, 1, c[2]); if (f > .3 && f < .6) R(g, tx-1, ty-19, 2, 2, W); }
  }
  g.globalAlpha /= fade || 1;
}, 1.4);
// 류크. 걸 때: 사과를 한 입 와삭 먹고 공책을 끄적인다. 고른 자리에 검은 날개 그림자가 비쳐 커지고, 위에서 날개가 내려와 떨어질 때 딱 맞는다.
//   맞을 때: 둘레가 출렁이고 검은 깃털과 사과 꼭지가 흩어진다. 각성하면 날개가 두 겹.
guest('ryuk', ['#3a3a48','#0e0e16','#f2d25c','#5a5a6a','#e83a3a','#5aa83a'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, layers = p.up ? 2 : 1, k;
  if (p.beat < 0) {
    var sx = x+p.bx, sy = y+p.by-24, grow = ease(u01(f*1.3)), drop = ease(u01((f-.45)/.55));
    if (f < .5) stamp(g, APPLE, [K, c[5], c[2], c[3], f > .18 ? K : W, c[6]], sx+7, sy, 1);
    if (f > .2 && f < .7) { R(g, sx-6, sy+4, 7, 5, K); R(g, sx-5, sy+5, 5, 3, c[4]); R(g, sx-4+rnd(f*20)%4, sy+6, 2, 1, K); }
    for (k = 0; k < layers; k++) {
      var w = (22+k*8)*s*grow, yy = y-64*(1-drop)-k*5;
      g.globalAlpha *= .55; R(g, x-w, y-1, w*2, 3, c[2]); g.globalAlpha /= .55;
      // 날개 한 쌍: 가운데서 바깥으로 갈수록 짧아지는 깃 여섯 장씩
      if (drop > 0) for (i = 0; i < 6; i++) for (var sd = -1; sd <= 1; sd += 2) { var fx2 = x+sd*(3+i*w/6.5), fy2 = yy-6-i*2.6, fh = (12+i*.4-(i > 3 ? (i-3)*3 : 0))*s; R(g, fx2-2, fy2, 4, fh, c[1]); R(g, fx2-2, fy2, 4, 1, c[5]); R(g, fx2-1, fy2+fh, 2, 2, c[1]); }
    }
    return;
  }
  // 움직임 줄이기: 내려앉은 날개 한 쌍만 멈춰 보여 준다
  if (p.still) for (i = 0; i < 5; i++) for (k = -1; k <= 1; k += 2) { var wx = x+k*(3+i*3.6), wy = y-12-i*2.4; R(g, wx-2, wy, 4, (12-(i > 2 ? (i-2)*3 : 0))*s, c[1]); R(g, wx-2, wy, 4, 1, c[5]); }
  if (f < .35) { ring(g, x, y-3, (16+f*30)*s, (8+f*14)*s, 12, 2, c[1], 0); if (f < .2) spark(g, x, y-8, rnd(6*s), W); }
  for (i = 0; i < 9; i++) { var a = i*T/9+.3, r = f*56*s; R(g, x+cos(a)*r-1, y-8+sin(a)*r*.5+f*f*26, 2, 3, i%2 ? c[1] : c[5]); }
  if (f < .7) { var cy = y+p.by-20+f*30; R(g, x+p.bx+6, cy, 2, 3, c[4]); R(g, x+p.bx+5, cy-1, 4, 1, c[6]); }
}, 1.2, 1.12);
})();
