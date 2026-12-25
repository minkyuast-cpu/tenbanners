// 새 위인 100명 가운데 해병 열 명(h1_data.js)의 필살기 연출. 우리 만화 묶음(wi_kr_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글, 난수, 저장은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다 (콜로서스가 던지는 사람 수만 기술대로 셋 → 넷). 크기(s)와 빛깔(c[1])이 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고 (날아가는 상어, 오토바이, 동료는 길 한가운데에 세운다), 가볍게(c.lite)면 조각 수를 줄인다.
//   한 번에 여러 박자로 맞는 기술(키자루 셋, 센고쿠 · 키사메 · 블랙 만타 · 후크 둘)은 박자마다 다른 장면을 그린다 (p.beat).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, TAU = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
// 테를 두른 네모. 밝은 바닥에서도 읽힌다.
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*TAU/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
// 둥근 덩이. 줄 수는 크기와 상관없이 여섯이다.
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
// 글자 그림. 숫자는 빛깔 차례(c[0] 테, c[1] 으뜸, c[2] 어두운, c[3] 곁, c[4] 흰, c[5]부터 그 사람만의 빛깔).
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
// 방향: 기술을 건 쪽(p.dx, p.dy). 없으면 맞는 자리에서 나를 향한 반대쪽.
function dir(p) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by);
  if (p.dx || p.dy) { var n = Math.sqrt(p.dx*p.dx+p.dy*p.dy); return [p.dx/n, p.dy/n]; }
  return m ? [-p.bx/m, -p.by/m] : [1, 0];
}
// 각성 필살기 끝에 나오는 「끝동작」. 정하지 않으면 공용 모양이 장면을 덮는다. 앞의 연출과 이어지게 골랐다 (h1_cav_fx.js 와 같은 꼴).
//   id: [움직임, 소품, 도감에 보일 짧은 말] · 짝과 말은 누구와도 겹치지 않는다 (node tools/endpairs.js).
var OWN_END = {
  kizaru: ['rain', 'sun', '햇살 구슬을 비처럼 쏟기'], sengoku: ['pulse', 'ring', '금빛 고리를 겹겹이 퍼뜨리기'],
  kisame: ['return', 'blade', '빼앗은 기운을 큰 칼로 거두기'], attuma: ['burst', 'wave', '물살을 둥글게 터뜨리기'],
  blackmanta: ['pull', 'arrow', '작살 줄로 끌어당기기'], captainhook: ['burst', 'bomb', '뱃머리 대포를 한꺼번에 쏘기'],
  tsuyu: ['sweep', 'leaf', '혀로 쓸고 연잎 띄우기'], reiner: ['plant', 'shield', '갑옷 어깨를 땅에 박고 버티기'],
  colossus: ['toss', 'ball', '동료를 공처럼 던져 올리기'], hagrid: ['road', 'coin', '달린 길에 금화 흘리기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
var SHARK = ['.......0.....','......010....','0....01110...','00.0011111100','0111111111440','00.0333333300','0....0000....'];
var BIKE = ['.......000.....','......06660....','.....0666660...','..00006666000..','033333333333330','.03300000033300','044400...004440','040040...040040','.0000.....0000.'];
var CLOCK = ['.00000.','0444440','0444040','0400440','0444440','.00000.'];

// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔, 그리기, 살살
//   겨눔: self 제자리 · line 앞으로 · tile 맞는 자리 · 함수면 박자(i)마다 고른다
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mar_' + id, from = null;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    var fx = from && from[2] === c ? from[0] : c.ux, fy = from && from[2] === c ? from[1] : c.uy;
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (fx-x)*16, by: (fy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    // 뛰어드는 기술(콜로서스)은 박자 때 이미 자리를 옮긴 뒤라, 건 순간의 자리를 기억해 날아온 길을 그린다
    from = [c.ux, c.uy, c];
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var t = typeof target === 'function' ? target(i) : target, own = t === 'self' || t === 'line';
    var x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .24 : .14).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .06, .45);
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

// 키자루. 빛 구슬이 비스듬히 비처럼 내리꽂힌다. 박자마다 한 무더기, 셋째가 가장 굵다. 각성하면 마지막에 표식 고리.
guest('kizaru', ['#ffe45c','#a88a2c','#fff6a0','#fff9c8'], 'zap', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var b = p.beat || 0, n = p.lean ? 4 : 7, big = b >= 2 ? 1.5 : 1, i;
  for (i = 0; i < n; i++) {
    var d = i*.05, q = u01((f-d)*3.2), ox = (hs(i+b*13,7)-.5)*52*s, oy = (hs(i+b*13+5,7)-.5)*22*s;
    if (q <= 0) continue;
    var hx = x+ox-34*(1-q), hy = y+oy-6-56*(1-q);
    if (q < 1) { dots(g, hx, hy, hx-10, hy-16, 4, 2, c[3]); B(g, hx-2*big, hy-2*big, 4*big, 4*big, c[1]); R(g, hx-1, hy-1, 2, 2, W); }
    else if (f-d < .55) spark(g, x+ox, y+oy-6, rnd((3+2*big)*s), i%2 ? c[1] : W);
  }
  if (b >= 2 && f > .3 && f < .8) { ring(g, x, y-2, 26*s, 12*s, p.lean ? 8 : 14, 2, c[1], f*3); if (p.up) ring(g, x, y-2, 14, 7, 6, 2, '#ff8a3a', -f*4); }
});

// 센고쿠. 첫 박자: 합장한 몸이 금빛으로 부풀고 머리 뒤에 빛 고리. 둘째: 손바닥에서 금빛 고리가 겹겹이 날아가 적을 친다.
guest('sengoku', ['#f2c84a','#a8801c','#fff1b6','#ffe27a'], 'holy', 'rise', function (i) { return i ? 'tile' : 'self'; }, function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*2.6));
  if (!p.beat) {
    g.globalAlpha *= .38; disc(g, x, y-10, rnd(12*s*q)+2, c[1]); g.globalAlpha /= .38;
    ring(g, x, y-26, 11*s*q, 11*s*q, p.lean ? 8 : 14, 2, c[1], f*2); ring(g, x, y-26, 8*s*q, 8*s*q, 8, 1, W, -f*2);
    for (i = 0; i < (p.lean ? 3 : 5); i++) { var a = -PI/2+(i-2)*.38, l = rnd(10*s*q); dots(g, x+cos(a)*18*s, y-10+sin(a)*18*s, x+cos(a)*(18*s+l), y-10+sin(a)*(18*s+l), 3, 2, c[3]); }
    return;
  }
  var ux = x+p.bx, uy = y+p.by, n = p.lean ? 3 : 5;
  if (f < .45) { B(g, ux-4, uy-14, 8, 8, c[1]); R(g, ux-3, uy-18, 1, 4, c[1]); R(g, ux-1, uy-19, 1, 5, c[1]); R(g, ux+1, uy-19, 1, 5, c[1]); R(g, ux+3, uy-18, 1, 4, c[1]); R(g, ux-2, uy-12, 4, 1, c[2]); }
  for (i = 0; i < n; i++) {
    var t = u01(f*2.2-i*.14); if (t <= 0 || t >= 1) continue;
    var rx = ux+(x-ux)*t, ry = uy-8+(y-6-uy+8)*t, r = (5+t*9)*s;
    ring(g, rx, ry, r*.45, r, p.lean ? 10 : 16, 2, c[1], 0); ring(g, rx, ry, r*.3, r*.7, 8, 1, W, .2);
  }
  if (f > .42 && f < .8) { ring(g, x, y-6, 22*s*u01((f-.42)*4), 10*s*u01((f-.42)*4), 14, 2, c[1], 0); spark(g, x, y-6, rnd(7*s), W); }
});

// 호시가키 키사메. 물로 빚은 상어가 한 줄로 헤엄쳐 나간다. 둘째 박자에는 맞은 자리에서 파란 기운이 키사메 쪽으로 빨려 든다.
guest('kisame', ['#5ab4e8','#1c4a7a','#d8f6ff','#8ad8ff','#e8f8ff'], 'water', 'back', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, q = p.still ? .6 : ease(u01(f*1.8)), hx = x+d[0]*L*q, hy = y-4+d[1]*L*q, i, n = p.lean ? 4 : 8;
  for (i = 1; i <= n; i++) { var t = q-i*.06; if (t <= 0) break; var wx = x+d[0]*L*t, wy = y-4+d[1]*L*t; R(g, wx-1+(i%2)*2, wy+3-(i%3), 2, 2, i%2 ? c[3] : c[1]); }
  if (q < 1) stamp(g, SHARK, c, hx, hy, rnd(2*s), d[0] < 0);
  else if (f < .7) { ring(g, hx, hy, 12*s, 6*s, 10, 2, c[1], f*3); spark(g, hx, hy, rnd(5*s), W); }
  if (p.beat && f > .4) {
    var k = u01((f-.4)*2.2);
    for (i = 0; i < (p.lean ? 4 : 7); i++) { var t2 = u01(k-i*.08), ex = x+d[0]*L*(1-t2), ey = y-6+d[1]*L*(1-t2)+sin(i*1.7+f*9)*4; if (t2 > 0 && t2 < 1) { B(g, ex-2, ey-2, 4, 4, c[1]); R(g, ex-1, ey-1, 2, 2, c[5]); } }
    if (k > .8) { R(g, x-6, y-22, 2, 6, c[1]); R(g, x+4, y-24, 2, 7, c[1]); }
  }
});

// 아투마. 뼈 무기를 내리찍고 물살이 둘레 세 칸으로 둥글게 터진다. 각성하면 고래 그림자가 물살과 함께 한 바퀴 돈다.
guest('attuma', ['#7ad8e8','#1a3a4a','#e8dcc0','#b8f4ff'], 'water', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*4), w = ease(u01((f-.22)*1.8)), r = 48*s*w;
  if (f < .3) { var a = -1.6+q*1.5; dots(g, x+6, y-10, x+6+cos(a)*20, y-10+sin(a)*20, 6, 3, c[3]); R(g, x+5+cos(a)*20, y-11+sin(a)*20, 3, 3, W); }
  if (w > 0) {
    ring(g, x, y+3, r, r*.5, p.lean ? 10 : 18, 3, c[1], 0); ring(g, x, y+3, r*.75, r*.37, p.lean ? 8 : 12, 2, c[3], .2);
    for (i = 0; i < (p.lean ? 5 : 9); i++) { var b = i*TAU/9+.3, h = sin(w*PI)*14*s; R(g, x+cos(b)*r-1, y+3+sin(b)*r*.5-h, 2, 4, c[1]); R(g, x+cos(b)*r-1, y+1+sin(b)*r*.5-h, 2, 2, W); }
    if (f < .5) { R(g, x-10, y+2, 20, 2, c[2]); R(g, x-6, y, 12, 2, c[2]); }
  }
  if (p.up && w > 0) {
    for (i = 0; i < 2; i++) { var e = f*TAU*.8+i*PI, wx = x+cos(e)*r*.9, wy = y+2+sin(e)*r*.45; g.globalAlpha *= .6; R(g, wx-9, wy-2, 18, 4, '#16303e'); R(g, wx-5, wy-4, 10, 2, '#16303e'); R(g, wx+(cos(e+PI/2) > 0 ? 9 : -12), wy-4, 3, 8, '#16303e'); g.globalAlpha /= .6; }
  }
});

// 블랙 만타. 첫 박자: 줄 달린 작살이 날아가 꽂히고 줄이 팽팽하게 끌어온다. 둘째: 투구의 두 눈에서 붉은 빛줄기 두 가닥.
guest('blackmanta', ['#e83a3a','#22222c','#ffb0a0','#ff6a5a','#8a8a9a'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var ux = x+p.bx, uy = y+p.by-12, i;
  if (!p.beat) {
    var go = ease(u01(f*3)), back = u01((f-.45)*2.4), tx = ux+(x-ux)*go*(1-back*.6), ty = uy+(y-6-uy)*go*(1-back*.6), n = p.lean ? 6 : 12;
    for (i = 0; i <= n; i++) { var t = i/n, sag = back > 0 ? 0 : sin(t*PI)*5*(1-go); R(g, ux+(tx-ux)*t-1, uy+(ty-uy)*t+sag-1, 2, 2, c[5]); }
    var d = dir(p); B(g, tx-2+d[0]*3, ty-2+d[1]*3, 4, 4, c[4]); R(g, tx-1+d[0]*5, ty-1+d[1]*5, 2, 2, c[5]);
    if (go >= 1 && back < .3) spark(g, tx, ty, rnd(5*s), c[3]);
    return;
  }
  var q = u01(f*3.4), off = [-3, 3];
  for (var k = 0; k < 2; k++) {
    var sx = ux+off[k], ex = sx+(x+off[k]*.5-sx)*q, ey = uy+(y-6-uy)*q;
    if (f < .62) { dots(g, sx, uy, ex, ey, p.lean ? 8 : 18, 3, c[1]); dots(g, sx, uy, ex, ey, p.lean ? 8 : 18, 1, c[3]); }
  }
  if (q >= 1 && f < .75) { spark(g, x, y-6, rnd(6*s), c[3]); ring(g, x, y-6, 9*s, 9*s, 8, 2, c[1], f*4); R(g, x-12*s, y-6, 6*s, 1, c[1]); R(g, x+6*s, y-6, 6*s, 1, c[1]); }
});

// 후크 선장. 첫 박자: 갈고리가 번뜩이고 둘레 적 머리 위에 식은땀. 둘째: 권총 한 발과 보랏빛 연기, 끝에 똑딱 시계가 떠올라 후크가 움찔한다.
guest('captainhook', ['#a86ad8','#5a1a2a','#e0c8ff','#c89aff','#c9d2e4','#7aa8ff'], 'curse', 'back', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 5 : 9;
  if (!p.beat) {
    var gl = u01(f*4); B(g, x+6, y-22, 2, 6, c[5]); R(g, x+8, y-24, 3, 2, c[5]);
    if (gl > .3 && f < .6) spark(g, x+9, y-24, rnd(6*s), W);
    for (i = 0; i < n; i++) { var a = i*TAU/n+.4, d = u01(f*2.4-i*.05), dx = x+cos(a)*30*s, dy = y-14+sin(a)*12*s+d*8; if (d > 0 && d < 1) { R(g, dx-1, dy-2, 2, 3, c[6]); R(g, dx-1, dy+1, 2, 1, W); } }
    return;
  }
  if (f < .25) { B(g, x+8, y-14, 6, 3, c[5]); spark(g, x+17, y-13, 4, '#ffd04a'); }
  var w = ease(u01((f-.1)*2));
  for (i = 0; i < n; i++) { var b = i*TAU/n, r = 30*s*w, sz = rnd((4-w*2)*s)+2; g.globalAlpha *= .8; R(g, x+cos(b)*r-sz/2, y-4+sin(b)*r*.5-sz/2-w*6, sz, sz, i%2 ? c[1] : c[3]); g.globalAlpha /= .8; }
  if (f > .55) { var cy = y-30-u01((f-.55)*3)*8, wob = (rnd(f*20)%2) ? 1 : -1; stamp(g, CLOCK, c, x-14+wob, cy, 2); }
});

// 아스이 츠유. 분홍 혀가 한 줄로 쭉 뻗어 휘두르고 돌아온다. 끝에서 물방울이 튄다. 각성하면 혀를 따라 빗물 물결이 한 줄 더.
guest('tsuyu', ['#e86a8a','#2a5a3a','#9ad8e8','#ff9ab8','#d8f6ff'], 'swoosh', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, out = f < .45 ? ease(u01(f/.45)) : 1-ease(u01((f-.45)/.4)), len = L*out, i, n = p.lean ? 8 : 14;
  var sx = x+d[0]*4, sy = y-10+d[1]*4, wv = sin(f*18)*2*(1-out*.5);
  for (i = 0; i <= n; i++) { var t = i/n, tx = sx+d[0]*len*t-d[1]*wv*t, ty = sy+d[1]*len*t+d[0]*wv*t; R(g, tx-1.5, ty-1.5, 3, 3, c[1]); }
  var ex = sx+d[0]*len, ey = sy+d[1]*len;
  if (len > 4) { B(g, ex-3, ey-3, 6, 6, c[1]); R(g, ex-1, ey-2, 2, 2, W); }
  if (p.up && len > 8) for (i = 0; i < (p.lean ? 4 : 7); i++) { var t3 = i/6; R(g, sx+d[0]*len*t3+d[1]*6-1, sy+d[1]*len*t3-d[0]*6+sin(i+f*10)*2, 2, 3, c[5]); }
  if (out > .9) for (i = 0; i < 5; i++) { var a = i*1.25+f*3; R(g, ex+cos(a)*8*s, ey+sin(a)*5*s, 2, 2, c[3]); }
});

// 라이너 브라운. 하얀 갑옷 조각이 몸에 모였다가 어깨로 들이받는다. 땅이 갈라지는 고리와 김.
guest('reiner', ['#f2e8c8','#4a3a2a','#c8b89a','#ffffff','#e8dcc0'], 'shieldSlam', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*3.4)), n = p.lean ? 4 : 6;
  if (f < .35) for (i = 0; i < n; i++) { var a = i*TAU/n+.5, r = 22*(1-q)+6; B(g, x+cos(a)*r-3, y-10+sin(a)*r*.7-2, 6, 4, c[5]); }
  var w = ease(u01((f-.3)*2.2));
  if (w > 0) {
    var r2 = 32*s*w, m = p.lean ? 8 : 12;
    for (i = 0; i < m; i++) { var b = i*TAU/m, j = (i%2 ? .8 : 1); dots(g, x+cos(b)*r2*.45*j, y+3+sin(b)*r2*.22*j, x+cos(b)*r2*j, y+3+sin(b)*r2*.5*j, 3, 2, c[2]); }
    if (f < .55) { R(g, x-r2, y+3, r2*2, 1, c[1]); spark(g, x, y-6, rnd(6*s), W); }
    if (f > .5) for (i = 0; i < 3; i++) { var u = u01((f-.5)*2-i*.1); if (u > 0) { g.globalAlpha *= .7; disc(g, x-8+i*8, y-16-u*14, rnd(3+u*3), c[4]); g.globalAlpha /= .7; } }
  }
});

// 콜로서스. 동료를 공처럼 말아 차례로 던지고, 자신도 쇠빛으로 내려앉는다. 각성하면 넷을 던진다 (기술의 아군 수와 같다).
guest('colossus', ['#d8e0ec','#7a8494','#c8102e','#ffffff','#f2c84a'], 'quakeHit', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var ux = x+p.bx, uy = y+p.by, n = p.up ? 4 : 3, i;
  for (i = 0; i < n; i++) {
    var t = u01((p.still ? .3 : f)*2.4-i*.12); if (t <= 0 || t >= 1) continue;
    var a = (i-(n-1)/2)*.6, tx = x+cos(a)*10, ty = y+sin(a)*5, bx = ux+(tx-ux)*t, by = uy-10+(ty-uy+10)*t-sin(t*PI)*30;
    disc(g, bx, by, 4, i%2 ? c[5] : c[3]); R(g, bx-1, by-3, 2, 2, W);
    if (!p.lean) R(g, bx-(tx-ux)*.06-1, by+3, 2, 2, c[1]);
  }
  var land = u01((f-.48)*3);
  if (land > 0 && f < .9) {
    ring(g, x, y+3, 20*s*ease(land), 9*s*ease(land), p.lean ? 10 : 16, 3, c[1], 0); ring(g, x, y+3, 14*s*ease(land), 6*s*ease(land), 10, 2, c[4], .3);
    if (land < .5) { spark(g, x, y-6, rnd(7*s), W); spark(g, x-10, y-2, 3, c[1]); spark(g, x+10, y-2, 3, c[1]); }
  }
});

// 루베우스 해그리드. 하늘을 나는 오토바이가 한 줄로 달리고 연기와 금화가 뒤에 남는다. 각성하면 분홍 불꽃이 길을 따라 튄다.
guest('hagrid', ['#f08ab8','#3a2a1c','#c8ccd8','#ffb0d8','#f2c84a','#6a4a2c'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, q = p.still ? .6 : ease(u01(f*1.7)), hx = x+d[0]*L*q, hy = y-6+d[1]*L*q-sin(q*PI)*4, i, n = p.lean ? 4 : 7;
  for (i = 1; i <= n; i++) { var t = q-i*.09; if (t <= 0) break; g.globalAlpha *= .55; disc(g, x+d[0]*L*t, y-4+d[1]*L*t-i, rnd(2+i*.6), '#b8b0a8'); g.globalAlpha /= .55; }
  for (i = 0; i < (p.lean ? 3 : 5); i++) { var tt = (i+.5)/5; if (tt > q) break; var age = u01((q-tt)*4), cx = x+d[0]*L*tt, cy = y-2+d[1]*L*tt-sin(age*PI)*10; B(g, cx-2, cy-2, 4, 4, c[5]); R(g, cx-1, cy-1, 1, 1, W); }
  if (q < 1) stamp(g, BIKE, c, hx, hy, p.lean ? 2 : rnd(2.6*s), d[0] < 0);
  else if (f < .75) { B(g, hx-4, hy-4, 8, 8, c[6]); spark(g, hx, hy-6, rnd(5*s), W); }
  if (p.up) for (i = 0; i < (p.lean ? 3 : 6); i++) { var t4 = q-i*.07; if (t4 > 0) spark(g, x+d[0]*L*t4+(i%2 ? 5 : -5), y-10+d[1]*L*t4, 2, c[1]); }
});
})();
