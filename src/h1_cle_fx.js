// 새 위인 100명 가운데 승려 열 명(h1_data.js)의 필살기 연출. 앞선 묶음(wi_kr_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글, 난수, 저장은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   기술의 박자(beats)는 tpl 영웅의 것이라, 조각은 박자 번호(p.beat)로 그 박자에 맞는 몸짓을 고른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
//   지시서는 docs/hero100/cle.md.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
// 꺾인 번개 줄: 끝점 둘 사이를 n 마디로 지그재그
function bolt(g, x0, y0, x1, y1, n, amp, col, ph) {
  var px = x0, py = y0, dx = x1-x0, dy = y1-y0, L = Math.sqrt(dx*dx+dy*dy) || 1, nx = -dy/L, ny = dx/L;
  for (var i = 1; i <= n; i++) {
    var t = i/n, o = i < n ? ((i + (ph || 0)) % 2 ? amp : -amp) : 0, qx = x0+dx*t+nx*o, qy = y0+dy*t+ny*o;
    dots(g, px, py, qx, qy, 4, 2, col); px = qx; py = qy;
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
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var GLOVE = ['.0000000.','022222220','022222220','022222220','000002220','022220220','.0333330.','.0000000.'];
var PALM = ['.0.0.0.0.','0101010100','0101010100','01111111100','01111111100','.01111110.','..011110..','...0000...'].map(function (r) { return (r + '...........').slice(0, 11); });
var PAW = ['..4.4.4..','.04040400','011111110','011111110','011111110','.0111110.','..00000..'];
var HAETAE = ['.....5.....','.....5.....','.0..111..0.','.01111111..','0111111111.','01411111410','01111111110','.011666110.','..0111110..','...00000...'];
var AXE = ['.000..','04440.','044440','04440.','.000..','..3...','..3...','..3...'];

// 각성 필살기의 끝동작: id: [움직임, 소품, 도감에 보일 짧은 말]. 움직임과 소품은 cadence.js 의 이름이고, 짝과 말은 아무와도 겹치지 않는다 (tools/endpairs.js).
//   그 사람의 연출과 이어지게 골랐다. 정해 두지 않으면 공용 반달과 번개가 장면을 덮는다.
var OWN_END = {
  sakura: ['furrow', 'fist', '주먹으로 땅을 갈라 금 내기'], neji: ['orbit', 'shield', '회천으로 둘레를 감싸 막기'],
  tigress: ['rake', 'stone', '앞발로 바위를 쪼개 긁기'], shifu: ['bounce', 'leaf', '나뭇잎처럼 가볍게 튀어 차기'],
  tien: ['split', 'sun', '넷으로 나뉘어 해처럼 빛 쏘기'], widow: ['sweep', 'bolt', '다리를 휘둘러 전기로 쓰러뜨리기'],
  ran: ['cross', 'shoe', '두 발차기를 엇갈려 차기'], garou: ['return', 'fist', '흘려보낸 주먹을 되돌려 꽂기'],
  daewi: ['flood', 'shield', '물벽을 세워 동료 지키기'], gyomei: ['wheel', 'chain', '쇠사슬을 바퀴처럼 돌려 치기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_cle_' + id;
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
    var own = target === 'self', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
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

// 하루노 사쿠라. 초록 빛이 모인 검은 장갑이 위에서 내리꽂히고, 바닥에 금이 별 모양으로 번진 뒤 돌 조각이 튄다.
guest('sakura', ['#7fe0a0','#2e2e38','#c8343c','#b8ffd0','#9a5ad8','#8a7a6a'], 'punch', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), gy = y+4, i, n = p.lean ? 5 : 8;
  if (q < 1) { var fy = y-34*s+28*s*q*q; stamp(g, GLOVE, c, x, fy, rnd(2*s)); ring(g, x, fy, 7*s, 7*s, 6, 2, c[1], f*9); return; }
  var k = u01((f-.25)*3), L = rnd(22*s*k);
  for (i = 0; i < n; i++) {
    var a = i*T/n + .3, ex = x+cos(a)*L, ey = gy+sin(a)*L*.45;
    dots(g, x, gy, ex, ey, 6, 2, K); R(g, ex-1, ey-1, 2, 2, c[3]);
  }
  R(g, x-4, gy-1, 8, 3, K);
  if (f < .7) { for (i = 0; i < (p.lean ? 3 : 6); i++) { var b = i*1.05+.4, r = 10*s+40*s*(f-.25); B(g, x+cos(b)*r, gy-14*s*sin((f-.25)*PI*1.6)-abs(sin(b))*6, 3, 3, c[6]); } spark(g, x, y-6, rnd(6*s), c[1]); }
  if (p.up) ring(g, x, y-6, 12*s, 12*s, 8, 2, c[5], -f*6);
});

// 휴가 네지. 첫 박자에 내 둘레로 하늘빛 반구(회천)가 돌고, 이어지는 손바닥마다 적의 몸에 점이 찍힌다. 마지막에 점이 한꺼번에 빛난다.
guest('neji', ['#a8d8ff','#3a5a8a','#e8dfcc','#e8f6ff','#f0d6bf'], 'whirl', 'spin', 'tile', function (g,p,f,x,y,s,c) {
  var i;
  if (p.beat === 0) {
    var ux = x+p.bx, uy = y+p.by-6, r = rnd((10+10*u01(f*3))*s), n = p.lean ? 10 : 16;
    for (i = 0; i < 3; i++) ring(g, ux, uy, r-i*3, (r-i*3)*.8, n, 2, i ? c[3] : c[1], f*14+i);
    R(g, ux-r, uy+r*.8-1, r*2, 1, c[2]);
    return;
  }
  var m = p.beat, k = u01(f*5), pts = [[-5,-12],[5,-12],[-7,-6],[7,-6],[-4,-1],[4,-1],[0,-9],[0,-3]], shown = min(8, m*3);
  if (k < 1 && f < .25) stamp(g, PALM, c, x - p.dx*10*(1-k)*s, y-7 - p.dy*10*(1-k)*s, rnd(1.4*s));
  for (i = 0; i < shown; i++) { var P = pts[i]; B(g, x+P[0]*s, y+P[1]*s, 2, 2, m === 3 && f > .3 ? W : c[1]); }
  if (m === 3 && f > .3 && f < .7) { ring(g, x, y-7, 12*s, 10*s, 12, 2, c[1], f*5); spark(g, x, y-7, rnd(7*s), W); }
});

// 타이그리스. 왼 주먹과 오른 주먹 자리에 주황 발톱 잔상 세 줄, 마지막 박자에는 위에서 아래로 세로 금이 쩍 갈라진다.
guest('tigress', ['#ffb040','#7a1a28','#e8873a','#ffe0a0','#2a1e16'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*5);
  if (p.beat < 2) {
    var sg = p.beat ? 1 : -1;
    for (i = 0; i < 3; i++) { var o = (i-1)*4*s; dots(g, x-10*s*sg+o, y-16*s, x-10*s*sg+o+20*s*sg*q, y-16*s+18*s*q, 7, 2, i === 1 ? W : c[1]); }
    if (q >= 1 && f < .5) spark(g, x, y-7, rnd(5*s), c[1]);
    return;
  }
  if (f > .7) return;
  var h = rnd(22*s*q), w = 2;
  for (i = 0; i < h; i += 2) { var zx = x + ((i/2) % 2 ? 1.5 : -1.5)*s; R(g, zx-w, y-18*s+i, w*2+1, 2, K); R(g, zx-1, y-18*s+i, 2, 2, c[3]); }
  if (q < 1) stamp(g, PAW, c, x, y-26*s+10*s*q, rnd(1.3*s));
  if (q >= 1 && f < .6) { for (i = 0; i < 4; i++) B(g, x+(i-1.5)*9*s, y+2-6*sin(f*PI*2)*(i%2+1), 2, 2, c[2]); }
});

// 시푸 사부. 작은 흰 섬광이 적 둘레 네 자리에서 차례로 터지고(발차기), 마지막 박자에 지팡이 끝이 콕 찍는다.
guest('shifu', ['#e8f0ff','#5a2a1e','#c8a060','#ffffff','#b8562a'], 'kick', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*6), m = p.beat, a, i;
  if (m < 4) {
    a = m*PI/2 + PI/4; var px = x+cos(a)*12*s, py = y-7+sin(a)*9*s;
    dots(g, px+cos(a)*8*s, py+sin(a)*6*s, px+cos(a)*(8-8*q)*s, py+sin(a)*(6-6*q)*s, 5, 2, c[1]);
    if (q > .6 && f < .5) { spark(g, px, py, rnd(4*s), c[1]); B(g, px-1, py-1, 3, 3, c[5]); }
    return;
  }
  var ux = x+p.bx*.5, uy = y+p.by*.5-7, ex = x, ey = y-7;
  dots(g, ux, uy, ux+(ex-ux)*q, uy+(ey-uy)*q, 8, 2, c[2]); B(g, ux+(ex-ux)*q-1, uy+(ey-uy)*q-1, 2, 2, c[3]);
  if (q >= 1 && f < .7) { spark(g, ex, ey, rnd(8*s), W); for (i = 0; i < (p.lean ? 4 : 8); i++) { a = i*T/8; R(g, ex+cos(a)*(6+16*f)*s, ey+sin(a)*(6+16*f)*s*.8, 2, 2, c[1]); } }
});

// 천진반. 첫 박자에 몸 넷이 X 자로 흩어져 달려 나가고, 둘째 박자에 노란 네모 빛이 위에서 내리눌러 바닥이 꺼진다.
guest('tien', ['#ffe060','#24603a','#3a8a4a','#fff4a0','#f2d6b0','#c83030'], 'shout', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*3);
  if (p.beat === 0) {
    if (f > .5) return;
    for (i = 0; i < 4; i++) {
      var a = i*PI/2 + PI/4, d = 30*s*q, bx = x+cos(a)*d, by = y-6+sin(a)*d*.7;
      disc(g, bx, by-6, 3, K); disc(g, bx, by-6, 2, c[5]); B(g, bx-2, by-3, 4, 5, c[3]); R(g, bx-2, by+1, 4, 1, c[6]);
      if (!p.lean) dots(g, x, y-6, bx, by, 4, 1, c[1]);
    }
    return;
  }
  var top = y-48*s+42*s*q*q, hw = rnd((22-6*q)*s);
  R(g, x-hw, top, hw*2, 2, c[1]); R(g, x-hw, top, 2, y+2-top, c[1]); R(g, x+hw-2, top, 2, y+2-top, c[1]);
  if (!p.lean) for (i = 0; i < 4; i++) R(g, x-hw+4+i*(hw*2-8)/3, top+2, 1, y-top, c[3]);
  if (q >= 1 && f < .75) { R(g, x-hw-4, y+1, hw*2+8, 3, K); R(g, x-hw, y, hw*2, 2, c[2]); ring(g, x, y+1, hw+6, 5, 12, 2, c[1], f*4); }
});

// 블랙 위도우. 두 손목에서 파란 번개 줄이 둘레로 갈라져 뻗고, 끝에 닿은 자리마다 파르르 떠는 점이 남는다.
guest('widow', ['#6ad0ff','#1e1e26','#b8c0cc','#d0f4ff','#c8402a'], 'zap', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.2), n = p.lean ? 4 : 7, i, R0 = 40*s;
  for (i = 0; i < n; i++) {
    var a = i*T/n + .4, ex = x+cos(a)*R0*q, ey = y-6+sin(a)*R0*q*.7;
    bolt(g, x, y-6, ex, ey, 4, 3*s, i % 2 ? c[3] : c[1], rnd(f*20));
    if (q >= 1 && f < .8) { var j = ((rnd(f*30)+i) % 2) ? 1 : -1; B(g, ex-2+j, ey-2, 3, 3, c[1]); }
  }
  B(g, x-2, y-8, 4, 4, c[3]);
  if (p.up && q >= 1) ring(g, x, y+2, 18*s, 6*s, 10, 2, c[5], f*3);
});

// 모리 란. 정권 하나에 흰 충격 원, 돌려차기 한 바퀴에 흰 반원, 마지막 정권 뒤에 가장 다친 동료 쪽으로 분홍 줄이 선다.
guest('ran', ['#ffffff','#2a2230','#ff8aa0','#ffd0dc','#f4d8c0'], 'kick', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), i;
  if (p.beat === 1) {
    if (f > .6) return;
    var a0 = -PI/2, sweep = T*q, n = p.lean ? 8 : 12;
    for (i = 0; i < n && i/n*T <= sweep; i++) { var a = a0 + i/n*T; R(g, x+cos(a)*18*s-1, y-6+sin(a)*12*s-1, 2, 2, i > n-3 ? c[3] : c[1]); }
    return;
  }
  var hx = x+p.dx*14*s, hy = y-6+p.dy*10*s, r = rnd((3+7*q)*s);
  if (f < .5) { ring(g, hx, hy, r, r*.8, 6, 2, c[1], .5); if (f < .3) spark(g, hx, hy, rnd(4*s), W); }
  if (p.beat === 2 && f > .3) {
    var k = u01((f-.3)*3), tx = x-p.dx*26*s, ty = y-6-p.dy*20*s-10*s;
    dots(g, x, y-10, x+(tx-x)*k, y-10+(ty-y+10)*k, 7, 2, c[3]); if (k >= 1) { B(g, tx-3, ty-3, 6, 6, c[3]); R(g, tx-1, ty-1, 2, 2, W); }
  }
});

// 가로우. 하늘빛 곡선을 따라 주먹이 휘어 들고, 넷째 박자에 적 몸에 금 간 바위 무늬가 남는다 (늦게 터지는 것은 엔진의 몫).
guest('garou', ['#6ab8ff','#24242c','#8a8a94','#c8e8ff','#8a1a24'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), i, n = p.lean ? 6 : 10;
  if (p.beat < 3) {
    var sg = p.beat === 1 ? -1 : 1, rr = 16*s;
    for (i = 0; i < n && i <= q*(n-1); i++) { var t = i/(n-1), a = PI*(.15+t*.85)*sg; R(g, x+cos(a)*rr*(1-t*.6)-1, y-7-sin(a)*rr*.7*(1-t*.6)-1, 3, 3, i === n-1 ? W : c[1]); }
    if (q >= 1 && f < .45) spark(g, x, y-7, rnd(5*s), c[3]);
    return;
  }
  if (f > .75) return;
  var k = u01(f*3), w = rnd(8*s), cc = p.up ? c[5] : c[2];
  dots(g, x-1, y-15*s, x+3, y-9, 4, 2, cc); dots(g, x+3, y-9, x-3, y-3, 4, 2, cc);
  if (k > .4) { dots(g, x+3, y-9, x+w, y-12, 4, 2, cc); dots(g, x-1, y-6, x-w, y-8, 4, 2, cc); }
  if (k > .8) { dots(g, x-3, y-3, x-w+2, y, 3, 2, cc); dots(g, x+w, y-12, x+w+2, y-5, 3, 2, cc); }
  if (k < .5) spark(g, x+1, y-8, rnd(5*s), c[1]);
});

// 한대위. 내 머리 위로 물빛 해태가 솟아 입을 벌리고, 둘레에 물이 둥글게 쏟아지며 물방울이 튄다.
guest('daewi', ['#5ac8e8','#2a4a8a','#2878b4','#c8f4ff','#ffffff','#1a5a8a'], 'water', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), i, hy = y-22*s-8*s*q;
  stamp(g, HAETAE, c, x, hy, rnd(2*s*(.6+.4*q)));
  if (f > .2) {
    var k = u01((f-.2)*2.2), r = rnd(44*s*k), n = p.lean ? 12 : 20;
    ring(g, x, y, r, r*.6, n, 3, c[1], 0); if (!p.lean) ring(g, x, y, r*.8, r*.48, n, 2, c[3], .2);
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i*T/8, h = sin(k*PI)*10*s; B(g, x+cos(a)*r, y+sin(a)*r*.6-h, 2, 3, c[3]); }
  }
});

// 히메지마 교메이. 내 손에서 적까지 쇠사슬이 그어지고, 박자마다 철구와 손도끼가 번갈아 적을 친다. 마지막 철구가 내리꽂혀 먼지가 인다.
guest('gyomei', ['#a8a8b0','#3a3a30','#7a7a84','#ff6a3a','#c8a878','#ffd0a0'], 'hook', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), ux = x+p.bx, uy = y+p.by-8, m = p.beat, last = m === 4, i;
  if (f > .55 && !last) return;
  var tx = x + (last ? 0 : (m % 2 ? 6 : -6))*s, ty = y - 8 - (last ? 14*s*(1-q) : 4*s);
  if (f < .6) dots(g, ux, uy, ux+(tx-ux)*q, uy+(ty-uy)*q, p.lean ? 8 : 14, 1, c[2]);
  var bx = ux+(tx-ux)*q, by = uy+(ty-uy)*q;
  if (m % 2 && !last) stamp(g, AXE, c, bx, by, rnd(1.6*s));
  else { disc(g, bx, by, rnd(4*s)+1, K); disc(g, bx, by, rnd(4*s), p.up ? c[1] : c[3]); R(g, bx-2, by-3, 2, 2, W); if (p.up) for (i = 0; i < 3; i++) R(g, bx-p.dx*(6+i*4)*s, by-p.dy*(6+i*4)*s, 2, 2, c[1]); }
  if (last && q >= 1 && f < .75) { for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = PI + i*PI/7; B(g, x+cos(a)*(8+18*f)*s, y+2+sin(a)*4*s, 3, 2, c[5]); } R(g, x-10*s, y+2, 20*s, 2, K); }
});
})();
