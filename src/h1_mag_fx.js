// 새 위인 100명 가운데 법사 열 명(h1_data.js)의 필살기 연출. 손님 영웅 연출(wi_scr_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   장면은 docs/hero100/mag.md 의 ③ 을 따른다. 맞는 자리에 떨어지는 기술(fall)은 시전 때 「예고」 조각을 먼저 띄워 첫 0.3초 안에 무엇을 하는지 보이고,
//   맞는 순간(beat)에 본 조각이 터진다. 각성해도 조각 수는 늘지 않는다. 크기(s)와 빛깔(c[1])이 달라지고, 사람마다 각성 장면 하나가 더 붙는다(p.up).
//   움직임 줄이기(c.calm)면 예고 없이 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
// 테를 두른 네모. 밝은 바닥에서도 읽힌다.
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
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
// 흙먼지 고리: 맞은 자리의 바닥에 퍼진다
function dust(g, x, y, r, n, col) { for (var i = 0; i < n; i++) { var a = i*T/n; R(g, x+cos(a)*r-1, y+4+sin(a)*r*.45-1, 3, 2, col); } }
var TOAD = ['..00...00..', '.0660.0660.', '05555555550', '05522222550', '05555555550', '.055555550.', '0550...0550'];
var DOVE = ['..44.....', '.4044....', '.44444444', '..44444..', '...4.4...'];
var HAT = ['..000000..', '..000000..', '..000000..', '..011110..', '0000000000'];
var KNIGHT = ['..555...', '.56665..', '..555..4', '.5555554', '5.5555.4', '..5555..', '..5..5..', '.55..55.'];
var PHX = ['3.........3', '33.......33', '.331...133.', '..3311133..', '...31113...', '....111....', '...1.1.1...'];
var FIST = ['.0000000.', '055555550', '055555550', '000000550', '055550550', '.0222220.'];

// 각성 필살기의 끝동작 (cadence.js 의 움직임 · 소품 · 도감에 보일 말). 정해 두지 않으면 공용 반달과 번개가 장면을 덮는다.
//   그 사람의 본 장면과 이어지게 골랐다. 짝과 말은 tools/endpairs.js 로 아무와도 겹치지 않는지 본다.
var OWN_END = {
  wanda: ['orbit', 'stone', '떠오른 돌을 둘레로 돌리기'], jeangrey: ['rise', 'feather', '불새 깃털을 솟구치게 하기'],
  endeavor: ['burst', 'sun', '온몸의 불을 해처럼 터뜨리기'], zatanna: ['float', 'card', '마술 카드를 띄워 흩날리기'],
  saruman: ['pulse', 'ring', '목소리를 고리처럼 퍼뜨리기'], mcgonagall: ['cage', 'shield', '돌 기사의 방패로 에워싸기'],
  denken: ['sweep', 'fist', '주먹으로 회오리 걷어 내기'], mera: ['rain', 'wave', '굳은 물을 비처럼 쏟기'],
  yamamoto: ['cage', 'flame', '불의 성벽으로 둘러싸기'], jiraiya: ['drop', 'ball', '푸른 소용돌이 공 내리꽂기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리), 본 장면, 예고 장면(없으면 null)과 그 자리('u' 나 · 't' 맞을 자리)
function guest(id, cols, sound, pose, target, draw, pre, at) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mag_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  if (pre) X.kind(name + '_c', { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .06, .12);
    pre(g, p, f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
    if (pre && !c.calm) {
      var tx = at === 't' ? c.cx : c.ux, ty = at === 't' ? c.cy : c.uy;
      c.fx(name + '_c', { x: tx, y: ty, up: up, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-tx)*16, by: (c.uy-ty)*16, tx: (c.cx-tx)*16, ty: (c.cy-ty)*16, dur: .62 });
    }
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last) c.shake(up ? .2 : .12).stop(up ? .05 : .025);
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

// 완다 막시모프. 붉은 실이 세 갈래로 감겨 나가 둘레를 조였다가 튕긴다. 바닥 돌이 떠올랐다 떨어지고, 각성하면 돌이 거꾸로 쌓였다 무너진다.
guest('wanda', ['#ff4a6a', '#7a1a2a', '#ff9aaa', '#ff2a4a', '#8a7a6a'], 'curse', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), tight = f > .42 ? 1-.45*ease(u01((f-.42)*5)) : 1, back = f > .55 ? ease(u01((f-.55)*3))*.5 : 0, r = (8+38*q)*s*(tight+back), m = p.lean ? 7 : 12, i, k;
  for (k = 0; k < 3; k++) for (i = 0; i < m; i++) {
    var t = i/m, a = t*4.2+f*9+k*T/3, rr = r*(.25+.75*t);
    R(g, x+cos(a)*rr-1, y-4+sin(a)*rr*.55-1, 2, 2, i%3 ? c[1] : c[3]);
  }
  if (f > .4 && f < .6) spark(g, x, y-6, rnd(5*s), c[3]);
  var n = p.lean ? 3 : 6, h0 = f < .6 ? ease(u01(f*2.4)) : 1-ease(u01((f-.6)*4));
  for (i = 0; i < n; i++) {
    var ox = (hs(i,3)-.5)*64*s, oy = (hs(i+5,3)-.5)*20, h = (8+hs(i+1,3)*12)*h0, w = 3+rnd(hs(i+2,3)*2);
    R(g, x+ox-w/2, y+5+oy, w, 1, '#1b162688');
    B(g, x+ox-w/2, y+2+oy-h-w, w, w, c[5]);
    if (p.up && f > .3 && f < .7) B(g, x+ox-w/2+1, y+2+oy-h-w*2-1, w-1, w-1, c[5]);      // 각성: 돌 위에 돌이 거꾸로 얹힌다
  }
});
// 진 그레이. 예고: 맞을 적이 분홍빛 테에 싸여 떠오른다. 본: 바닥에 내리꽂히며 흙먼지가 퍼지고, 각성하면 그 자리에서 불새가 날아오른다.
guest('jeangrey', ['#ff8ad0', '#7a2a5a', '#ffd0ec', '#ff9a3a', '#ffe45c'], 'boom', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), i;
  if (f < .2) for (i = 0; i < 4; i++) R(g, x-1+(i-1.5)*5, y-30+rnd(f*120), 2, 8, i%2 ? c[1] : W);
  dust(g, x, y, (6+24*q)*s, p.lean ? 8 : 14, '#c8b090');
  ring(g, x, y+4, (4+20*q)*s, (2+9*q)*s, p.lean ? 8 : 12, 2, c[1], 0);
  for (i = 0; i < 5; i++) { var a = i*T/5+.3, l = 10*s*q; R(g, x+cos(a)*l-1, y+4+sin(a)*l*.45, 2, 1, K); R(g, x+cos(a)*l*.6-1, y+4+sin(a)*l*.27, 2, 1, K); }
  if (p.up) {
    var by = y-8-44*ease(u01((f-.12)*1.6));
    if (f > .12) { stamp(g, PHX, [K, '#ff9a3a', 0, '#ffe45c'], x, by, 3); for (i = 1; i <= 4; i++) R(g, x-1+rnd(sin(f*20+i)*2), by+10+i*4, 3, 3, i%2 ? c[5] : c[1]); }
  }
}, function (g,p,f,x,y,s,c) {
  var lift = rnd(10*ease(u01(f*1.6))), w = 12*s, h = 16*s, top = y-2-h-lift, i;
  R(g, x-w, top, 5, 2, c[1]); R(g, x-w, top, 2, 5, c[1]); R(g, x+w-5, top, 5, 2, c[1]); R(g, x+w-2, top, 2, 5, c[1]);
  R(g, x-w, top+h-2, 5, 2, c[1]); R(g, x-w, top+h-5, 2, 5, c[1]); R(g, x+w-5, top+h-2, 5, 2, c[1]); R(g, x+w-2, top+h-5, 2, 5, c[1]);
  for (i = 0; i < 3; i++) R(g, x-8+i*8+rnd(sin(f*14+i)*2), top-6-i%2*3, 2, 2, c[3]);
  R(g, x-6, y+5, 12, 1, '#1b162688');
  var hx = p.bx, hy = p.by-24; if (f < .5) { spark(g, hx-2, hy, 2, c[1]); spark(g, hx+3, hy-1, 2, W); }       // 시전한 사람의 관자놀이가 빛난다
}, 't');
// 엔데버. 등 뒤로 불을 뿜으며 곧게 날아가 줄을 태운다. 끝에서 불주먹이 터지고, 각성하면 하얀 불이 줄을 따라 한 번 더 되돌아온다.
guest('endeavor', ['#ff6a1a', '#a8321a', '#ffd04a', '#fff0d0', '#ffb03a'], 'fireRoar', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(p.up ? 124 : 94, p.reach), q = ease(u01(f*2.2)), l = L*q, n = p.lean ? 7 : 12, i, fade = 1-u01((f-.6)*2.5);
  for (i = 0; i < n; i++) {
    var t = i/n; if (t > q) break;
    var px = x+p.dx*L*t, py = y-5+p.dy*L*t, h = max(2, rnd((5+7*hs(i,rnd(f*12)))*fade*s));
    R(g, px-2, py-h, 4, h, c[1]); R(g, px-1, py-h+1, 2, max(1, h-2), c[3]);
  }
  var hx = x+p.dx*l, hy = y-7+p.dy*l;
  if (f < .62) { disc(g, hx, hy, 8*s, c[2]); disc(g, hx, hy, 6.6*s, c[1]); disc(g, hx, hy, 3.6*s, c[3]); disc(g, hx, hy, 1.6*s, W); for (i = 1; i <= 3; i++) R(g, hx-p.dx*i*5-1, hy-p.dy*i*5-1+rnd(sin(f*30+i)*2), 3, 3, i%2 ? c[5] : c[1]); }
  if (f > .42 && f < .7) { stamp(g, FIST, [K, '#e8b894', '#a87858', 0, 0, '#e8b894'], hx+p.dx*6, hy, 2, p.dx < 0); spark(g, hx+p.dx*10, hy, rnd(6*s), W); }
  if (p.up && f > .55) { var r = L*(1-ease(u01((f-.55)*2.4))); for (i = 0; i < 6; i++) R(g, x+p.dx*(r+i*4)-1, y-7+p.dy*(r+i*4)-1, 3, 3, i%2 ? W : c[3]); }
});
// 자타나. 예고: 모자를 들어 인사하고 뒤집힌 물결 말풍선이 뜬다(글자는 없다). 본: 바닥에서 밧줄이 솟아 둘레를 감고, 각성하면 모자 그림자 아래서 비둘기 셋이 날아오른다.
guest('zatanna', ['#c8a0ff', '#4a2a7a', '#e8d8ff', '#e0c8ff', '#c8a05a'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, grow = ease(u01(f*3)), bend = ease(u01((f-.3)*3)), i, j;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.4, bx = x+cos(a)*22*s, by = y+4+sin(a)*10*s, top = 20*s*grow;
    for (j = 0; j < 6; j++) { var t = j/5, xx = bx+(x-bx)*t*bend, yy = by-top*t+(y-8-(by-top))*t*t*bend*.6; R(g, xx-1+rnd(sin(t*7+f*10+i)*1.5), yy-1, 3, 3, j%2 ? c[5] : '#8a6a3a'); }
  }
  if (f > .45) ring(g, x, y-4, 10*s, 5*s, p.lean ? 8 : 12, 2, c[5], f*6);
  if (f > .45 && f < .75) spark(g, x, y-6, rnd(4*s), c[1]);
  if (p.up && f > .35) {
    stamp(g, HAT, [K, c[1]], x, y-30, 2);
    for (i = 0; i < 3; i++) { var k = ease(u01((f-.4-i*.06)*2)); if (k > 0) stamp(g, DOVE, [K, 0, 0, 0, W], x+(i-1)*14*k, y-34-26*k-i%2*4, 2, i === 0); }
  }
}, function (g,p,f,x,y,s,c) {
  stamp(g, HAT, [K, c[1]], x+rnd(p.dx*3), y-30-rnd(6*sin(u01(f*2)*PI)), 2);
  var bx = x+10, by = y-44;
  R(g, bx-1, by-1, 24, 12, K); R(g, bx, by, 22, 10, W); R(g, bx+2, by+10, 3, 3, W);
  for (var i = 0; i < 9; i++) R(g, bx+2+i*2, by+4+rnd(-sin(i*1.4+f*12)*2), 2, 2, c[2]);      // 뒤집힌 물결 줄: 거꾸로 외는 주문
}, 'u');
// 사루만. 예고: 보랏빛 목소리 물결이 겨눈 쪽으로 번진다. 본: 물결이 둘레로 모여들어 적이 흔들리고, 각성하면 땅이 갈라지며 붉은 불이 터진다.
guest('saruman', ['#b89aff', '#4a3a7a', '#e8e0ff', '#d8c8ff', '#ff5a2a', '#ffd04a'], 'curse', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, k, n = p.lean ? 8 : 14;
  for (k = 0; k < 3; k++) { var r = (34-26*ease(u01(f*2-k*.15)))*s; if (r > 4) ring(g, x, y-2, r, r*.5, n, 2, k === 1 ? W : c[1], f*2+k); }
  for (i = 0; i < 4; i++) { var a = i*T/4+f*5, rr = 8*s; R(g, x+cos(a)*rr-1, y-14+sin(a)*3, 2, 2, c[3]); }
  if (p.up && f > .25) {
    var q = ease(u01((f-.25)*3));
    for (i = 0; i < 5; i++) { var b = i*T/5+.2, l = 22*s*q; R(g, x+cos(b)*l*.5-1, y+4+sin(b)*l*.22, 2, 2, K); R(g, x+cos(b)*l-1, y+4+sin(b)*l*.45, 2, 2, K); }
    for (i = 0; i < 4; i++) { var cx = x+(i-1.5)*12*s, h = rnd((10+8*hs(i,rnd(f*10)))*s*(1-u01((f-.75)*4))); if (h > 1) { R(g, cx-2, y+2-h, 5, h, c[5]); R(g, cx-1, y+3-h+2, 3, max(1, h-4), c[6]); } }
  }
}, function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.tx*p.tx+p.ty*p.ty) || 1, ux = p.tx/m, uy = p.ty/m, i, k;
  for (k = 0; k < 3; k++) { var r = 10+k*8+f*26, a0 = Math.atan2(uy, ux); for (i = -3; i <= 3; i++) { var a = a0+i*.22; R(g, x+cos(a)*r-1, y-12+sin(a)*r*.6-1, 2, 2, k === 1 ? W : c[1]); } }
}, 'u');
// 맥고나걸. 예고: 돌 기사들이 시전한 쪽에서 맞을 자리로 줄지어 걸어간다. 본: 칼을 내밀어 밀어붙이고 돌가루로 부서진다. 각성하면 기사가 하나 더 붙어 발을 맞춘다.
guest('mcgonagall', ['#d8c8a0', '#5a5a64', '#f4ecd8', '#fff1b6', '#9a9aa4', '#6a6a74'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.up ? 4 : 3, i, crumb = u01((f-.5)*2.4), push = ease(u01(f*3));
  for (i = 0; i < n; i++) {
    var off = (i-(n-1)/2)*11, kx = x+off-p.dx*(10-6*push), ky = y-6+abs(off)*.15-p.dy*(10-6*push);
    if (crumb < 1) stamp(g, KNIGHT, [K, 0, 0, 0, W, c[5], c[6]], kx, ky+crumb*4, 2, p.dx < 0);
    if (crumb > 0) for (var j = 0; j < (p.lean ? 3 : 6); j++) R(g, kx-6+hs(i*7+j,3)*12, ky+2+crumb*hs(j,4)*10-j%3, 2, 2, j%2 ? c[5] : c[6]);
  }
  dust(g, x, y, (8+20*push)*s, p.lean ? 8 : 12, '#c8b8a0');
  if (f < .3) spark(g, x+p.dx*6, y-8, rnd(5*s), W);
}, function (g,p,f,x,y,s,c) {
  var n = p.up ? 4 : 3, t = ease(u01(f*1.15)), i, step = rnd(sin(f*30))*1;
  for (i = 0; i < n; i++) {
    var off = (i-(n-1)/2)*11, sx = p.bx*.6, sy = p.by*.6, kx = sx+(-p.dx*10-sx)*t+x+off*(p.dy !== 0 ? 1 : 0), ky = sy+(-p.dy*10-sy)*t+y-6+off*(p.dy !== 0 ? 0 : .5);
    stamp(g, KNIGHT, [K, 0, 0, 0, W, c[5], c[6]], kx, ky+(i%2 ? step : -step), 2, p.dx < 0);
  }
  var hx = x+p.bx, hy = y+p.by-30; spark(g, hx, hy, 2, c[3]);      // 들어 올린 지팡이 끝
}, 't');
// 덴켄. 맞은 적을 회오리가 감아올린다. 각성하면 회오리가 걷힌 자리에 주먹이 한 번 꽂힌다.
guest('denken', ['#9ad0e8', '#3a5a6a', '#5a8aa0', '#d8f6ff', '#7ac45a', '#e4ccb4'], 'swoosh', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var grow = ease(u01(f*2.6)), fade = 1-u01((f-.62)*3.5), rows = p.lean ? 5 : 8, i, j;
  if (fade > 0) for (i = 0; i < rows; i++) {
    var t = i/(rows-1), yy = y+4-t*36*s*grow, rx = (4+t*13)*s, n = p.lean ? 6 : 9;
    for (j = 0; j < n; j++) { var a = j*T/n+f*16+t*3, sx = x+cos(a)*rx, sy = yy+sin(a)*rx*.3; if (sin(a) < 0) R(g, sx-2, sy-1, 4, 2, c[2]); else B(g, sx-2, sy-1, 4, 2, (i+j)%3 ? c[1] : W); }
  }
  for (i = 0; i < (p.lean ? 3 : 5); i++) { var b = f*14+i*1.3, h = (6+i*6)*s*grow; R(g, x+cos(b)*(8+i*2)*s-1, y+2-h, 3, 2, c[5]); }
  if (p.up && f > .55) { var k = ease(u01((f-.55)*4)); stamp(g, FIST, [K, 0, '#a87858', 0, 0, c[6]], x-p.dx*(14-10*k), y-8, 3, p.dx < 0); if (k >= 1) spark(g, x, y-8, rnd(6*s), W); }
});
// 메라. 예고: 손 위로 물방울이 모여 모서리 진 물 덩이가 된다. 본: 굳은 물이 내리꽂히며 물이 튄다. 각성하면 물 덩이가 창이 되었다가 방패 꼴로 넓어진다.
guest('mera', ['#4ac8e8', '#1f6a8a', '#d8f6ff', '#8ae0ff', '#2a8ab8'], 'water', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*3)), d = f < .14 ? 30*(1-f/.14) : 0, n = p.lean ? 6 : 10;
  if (!p.up || f < .38) {
    var w = rnd((p.up ? 5 : 9)*s*(1-u01((f-.5)*3))), h = rnd((p.up ? 18 : 9)*s*(1-u01((f-.5)*3)));
    if (w > 1) { B(g, x-w, y-4-h-d, w*2, h*2, c[1]); R(g, x-w, y-4-h-d, w*2, 2, W); R(g, x-w+2, y-4-h-d+2, 2, h*2-4, c[3]); }
  } else {
    var k = ease(u01((f-.38)*4)), sw = rnd((6+10*k)*s), sh = rnd((10-2*k)*s), sx = x+p.dx*8*k;
    B(g, sx-sw, y-6-sh, sw*2, sh*2, c[1]); R(g, sx-sw, y-6-sh, sw*2, 2, W); R(g, sx-1, y-6-sh+2, 2, sh*2-4, c[5]);
  }
  for (i = 0; i < n; i++) { var a = i*T/n, r = (6+22*q)*s, hy = rnd(sin(q*PI)*10*hs(i,2)); R(g, x+cos(a)*r-1, y+2+sin(a)*r*.45-hy-1, 2, 3, i%2 ? c[3] : W); }
  ring(g, x, y+4, (4+20*q)*s, (2+9*q)*s, p.lean ? 8 : 12, 2, c[5], 0);
}, function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 8, i, t = ease(u01(f*1.6));
  for (i = 0; i < n; i++) { var a = i*T/n, r = 14*(1-t)+2; R(g, x+cos(a)*r-1, y-24+sin(a)*r*.6-1, 2, 2, i%2 ? c[1] : W); }
  if (t > .7) { B(g, x-3, y-27, 6, 6, c[1]); R(g, x-3, y-27, 6, 1, W); }
}, 'u');
// 야마모토 겐류사이. 지팡이에서 칼이 나오고 불의 고리가 둘레로 번진다. 각성하면 불이 한순간에 칼 안으로 사라지고 바닥이 말라 갈라진다.
guest('yamamoto', ['#ff6a1a', '#8a1a1a', '#ffd04a', '#ff9a3a', '#c8a080', '#3a2a2a'], 'fireRoar', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = (10+34*q)*s, n = p.lean ? 8 : 14, i, gone = p.up && f > .56;
  if (f < .22) { R(g, x+5, y-24+rnd(f*20), 2, 16, W); R(g, x+4, y-25+rnd(f*20), 4, 2, c[1]); }      // 지팡이 껍질이 타고 칼날이 드러난다
  if (!gone) for (i = 0; i < n; i++) {
    var a = i*T/n+f*1.5, xx = x+cos(a)*r, yy = y+4+sin(a)*r*.48, h = max(3, rnd((10+5*sin(f*24+i*1.7))*s*(1-u01((f-.75)*4))));
    R(g, xx-2, yy-h, 5, h, i%2 ? c[1] : c[2]); R(g, xx-1, yy-h+2, 3, max(1, h-4), c[3]);
  }
  if (gone) {
    var k = ease(u01((f-.56)*3));
    for (i = 0; i < 7; i++) { var b = i*T/7+.3, l = 30*s*k; R(g, x+cos(b)*l*.4-1, y+4+sin(b)*l*.19, 3, 1, c[5]); R(g, x+cos(b)*l*.75-1, y+4+sin(b)*l*.35, 2, 1, c[5]); R(g, x+cos(b)*l-1, y+4+sin(b)*l*.47, 3, 1, c[5]); }
    R(g, x+5, y-26, 2, 20, c[6]); R(g, x+4, y-26, 1, 20, c[1]);
  }
});
// 지라이야. 예고: 연기와 함께 맞을 자리 위로 집채만 한 두꺼비가 떨어져 온다. 본: 두꺼비가 깔아뭉개고 고개를 꾸벅한다. 각성하면 푸른 소용돌이 공이 함께 꽂힌다.
guest('jiraiya', ['#c8702a', '#6a3a1a', '#ffe45c', '#5aa8ff', '#c8702a', '#ffe45c', '#d8f6ff'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), squash = f < .15 ? 1-f/.15 : 0, bow = f > .55 && f < .75 ? 2 : 0, i;
  dust(g, x, y, (6+24*q)*s, p.lean ? 8 : 14, '#d8c8b0');
  if (f < .78) stamp(g, TOAD, c, x, y-8+bow+rnd(squash*3), 3);
  else for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i*T/7, r = 6+12*u01((f-.78)*5); disc(g, x+cos(a)*r, y-8+sin(a)*r*.5, 4, i%2 ? '#e8e8f0' : '#c8c8d4'); }
  if (p.up && f < .6) {
    var r2 = (10+4*sin(f*30))*s;
    disc(g, x, y-16, r2, c[1]); disc(g, x, y-16, r2*.65, c[7]);
    for (i = 0; i < 6; i++) { var b = f*24+i*T/6; R(g, x+cos(b)*r2*.8-1, y-16+sin(b)*r2*.8-1, 2, 2, W); }
  }
}, function (g,p,f,x,y,s,c) {
  var drop = ease(u01((f-.2)*1.6)), ty = y-70+62*drop, i;
  R(g, x-8*drop, y+4, rnd(16*drop)+1, 2, '#1b162688');
  for (i = 0; i < 5; i++) { var a = i*T/5+f*3, r = 8+8*f; disc(g, x+cos(a)*r, y-70+sin(a)*r*.5, 4, i%2 ? '#e8e8f0' : '#c8c8d4'); }
  if (f > .2) stamp(g, TOAD, c, x, ty, 2);
  ring(g, x+p.bx, y+p.by+4, 9, 4, 10, 2, c[3], 0);      // 시전한 사람 발밑의 둥근 무늬
}, 't');
})();
