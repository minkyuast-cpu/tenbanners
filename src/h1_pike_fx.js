// 새 위인 100명 가운데 창병 열 명(h1_data.js)의 필살기 연출. 우리 만화 묶음(wi_kr_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글, 난수, 저장은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); } }
// 숫자 그림. 0 테, 1 으뜸, 2 어두운, 3 곁, 4 흰, 5부터 그 사람만의 빛깔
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
// 곧은 줄 하나를 네모 점으로 (각도가 있어도 끊기지 않게)
function bar(g, x0, y0, x1, y1, w, col) {
  var n = max(1, rnd(max(abs(x1-x0), abs(y1-y0))/2));
  for (var i = 0; i <= n; i++) { var t = i/n; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
var MOCHI = ['..00000..', '.0444440.', '044444440', '044444440', '044444440', '.0444440.', '..00000..'];
var KNIGHT = ['...55....', '..0110...', '.011110..', '.010010..', '.011110..', '..0110...', '.033330..', '03333330.', '0.3333.0.', '..3..3...', '..0..0...'];
var WIGHT = ['..0000..', '.022220.', '.065560.', '.022220.', '..0220..', '.022220.', '02022020', '..0..0..'];
var SKULL = ['..0000000.', '.044444440', '04554445540', '04444444440', '.044444440', '..0404040.'];

// 각성 필살기의 끝동작. 정하지 않으면 공용 모양이 장면을 덮는다. 그 사람의 연출과 이어지는 움직임과 소품을 고른다 (cadence.js 의 짝과 겹치지 않게 · tools/endpairs.js).
var OWN_END = {
  okoye: ['plant', 'ring', '창을 꽂고 금빛 고리 퍼뜨리기'], oberyn: ['rain', 'vial', '독방울을 흩뿌리기'],
  katakuri: ['drop', 'bowl', '떡메로 떡 치듯 내리찍기'], maul: ['wheel', 'moon', '붉은 반달 둘을 바퀴처럼 굴리기'],
  renji: ['relay', 'chain', '마디 칼을 적마다 이어 감기'], orm: ['rise', 'wave', '발밑에서 물기둥 솟구치기'],
  endorsi: ['road', 'star', '달려간 길 끝에서 별 터뜨리기'], saturn: ['cage', 'tower', '둘레에 조용한 벽 세우기'],
  polnareff: ['rake', 'star', '칼끝 별빛으로 여러 번 찌르기'], nightking: ['drop', 'ice', '얼음 창을 내리꽂기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리), 그리기
function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_pike_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .2);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.2 : 1 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .34, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .22 : .12).stop(up ? .05 : .025);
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

// 오코예. 창을 앞세운 붉은 돌진. 끝 칸에 창을 꽂으면 금빛 고리가 퍼져 적의 눈길을 끈다.
guest('okoye', ['#e0443c','#6e1a1e','#f7c75b','#ff8a6a','#c9d2e4','#8a7ad8'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.2)), L = min(96,p.reach), l = L*q, n = p.lean ? 5 : 9, i, hx = x+p.dx*l, hy = y-6+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, w = rnd((1-t)*3*s)+1; R(g,x+p.dx*l*t-p.dy*w-1,y-6+p.dy*l*t+p.dx*w-1,2,2,c[1]); R(g,x+p.dx*l*t+p.dy*w-1,y-6+p.dy*l*t-p.dx*w-1,2,2,c[2]); }
  bar(g,hx-p.dx*16,hy-p.dy*16,hx,hy,3,K); bar(g,hx-p.dx*16,hy-p.dy*16,hx,hy,1,c[5]);
  B(g,hx+p.dx*2-2,hy+p.dy*2-2,4,4,W); if (!p.lean) R(g,hx-p.dx*9-p.dy*3,hy-p.dy*9-p.dx*3,2,2,c[6]);
  if (q >= 1) { var e = ease(u01((f-.32)/.5)), r = 10+20*e*s; ring(g,hx,hy+6,r,r*.5,p.lean ? 10 : 16,2,c[3],f*2); if (f < .8) spark(g,hx,hy,rnd(5*s),W); }
});
// 오베린 마르텔. 창을 두 바퀴 돌리고 길게 벤다. 베인 자리마다 초록 독방울이 떨어진다.
guest('oberyn', ['#e8b84a','#7a4a1a','#5ab84a','#fff07a','#c9d2e4','#7ae06a'], 'slash', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var i, L = min(80,p.reach);
  if (f < .45) { var a = f*24; for (i = 0; i < 2; i++) { var aa = a+i*PI; bar(g,x-cos(aa)*12*s,y-8-sin(aa)*6,x+cos(aa)*12*s,y-8+sin(aa)*6,2,i ? c[3] : c[1]); } if (!p.lean) ring(g,x,y-8,13*s,7,10,1,c[5],a); }
  var q = ease(u01(f*3.4)), l = L*q, n = p.lean ? 6 : 10;
  if (f > .75) return;
  bar(g,x,y-6,x+p.dx*l,y-6+p.dy*l,2,c[1]); bar(g,x,y-7,x+p.dx*l,y-7+p.dy*l,1,W);
  for (i = 0; i < n && i/n <= q; i++) { var t = (i+.5)/n, dr = u01((f-.15-t*.2)*3)*10; B(g,x+p.dx*L*t-1,y-4+p.dy*L*t+dr,2,3,c[3]); }
});
// 샬롯 카타쿠리. 하얀 떡 주먹이 세 번 떨어져 철퍽 퍼지고, 떡이 바닥에 늘어붙는다.
guest('katakuri', ['#f4f0e8','#a8323a','#ff5a5a','#ffffff','#d8d0c8'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var z = (p.beat === 2 ? 3 : 2)*(s > 1 ? 1.2 : 1), drop = u01(f*8), i;
  if (drop < 1) { R(g,x-8*s,y+5,rnd(16*s*drop),2,'#1b162666'); stamp(g,MOCHI,c,x,y-4-40*(1-drop)*(1-drop),z); return; }
  if (f > .7) return; var e = ease(u01((f-.12)*3)), r = (6+6*e)*s*(p.beat === 2 ? 1.15 : 1); if (f > .45) g.globalAlpha *= 1-(f-.45)*3.6;
  disc(g,x,y+4,r*.9,K); disc(g,x,y+3,r*.8,c[5]); disc(g,x-2,y+2,r*.55,c[4]);
  if (!p.lean) for (i = 0; i < 6; i++) { var a = i*T/6+.3, k = r*(1.2+.4*e); B(g,x+cos(a)*k-1,y+3+sin(a)*k*.5-1,2,2,W); }
  if (f < .55) spark(g,x,y-6,rnd(5*s),c[2]);
});
// 다스 몰. 붉은 칼날 둘이 바퀴처럼 돌며 길을 굴러간다. 지나간 자리에 붉은 원이 남는다.
guest('maul', ['#e83a3a','#5a1010','#ffd0c8','#ff7a6a'], 'whirl', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), L = min(96,p.reach), l = L*q, cx = x+p.dx*l, cy = y-7+p.dy*l, a = f*30, r = 11*s, i, n = p.lean ? 3 : 5;
  for (i = 1; i <= n; i++) { var t = l*i/(n+1); ring(g,x+p.dx*t,y-7+p.dy*t,r*.8,r*.4,8,1,c[2],a*.5); }
  bar(g,cx-cos(a)*r,cy-sin(a)*r,cx+cos(a)*r,cy+sin(a)*r,3,c[1]); bar(g,cx-cos(a)*r,cy-sin(a)*r,cx+cos(a)*r,cy+sin(a)*r,1,c[3]);
  B(g,cx-2,cy-2,4,4,'#5a5a66');
  if (q >= 1 && f < .7) { ring(g,cx,cy,r+4,r*.6,12,2,c[1],a); spark(g,cx,cy,rnd(5*s),W); }
});
// 아바라이 렌지. 마디로 나뉜 칼이 뱀처럼 뻗었다가 철컥 되돌아온다. 각성하면 뼈 뱀이 입을 벌려 붉은 빛을 쏜다.
guest('renji', ['#c9d2e4','#5a5a6a','#c8322c','#e8dcc0','#ff5a3a'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var out = f < .5 ? ease(u01(f*4)) : 1-ease(u01((f-.5)*2.4)), L = min(70,p.reach), l = L*out, n = 6, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/n, wv = sin(f*14+i)*3*(1-out*.5), xx = x+p.dx*l*t-p.dy*wv, yy = y-7+p.dy*l*t+p.dx*wv;
    if (s > 1) { B(g,xx-3,yy-3,6,6,c[1]); R(g,xx-1,yy-1,2,2,c[2]); }
    else { B(g,xx-2,yy-2,5,4,c[1]); R(g,xx+p.dx*3-p.dy*3,yy+p.dy*3-p.dx*3,2,2,W); }
  }
  var hx = x+p.dx*l, hy = y-7+p.dy*l;
  if (s > 1) { stamp(g,SKULL,c,hx+p.dx*6,hy,2,p.dx < 0); if (out > .9 && f < .55) { bar(g,hx,hy,hx+p.dx*24,hy+p.dy*24,3,c[5]); bar(g,hx,hy,hx+p.dx*24,hy+p.dy*24,1,W); } }
  else if (out > .9) spark(g,hx,hy,rnd(4*s),c[3]);
});
// 오션 마스터. 삼지창을 내리긋자 길 위에 물기둥이 차례로 솟았다 가라앉는다.
guest('orm', ['#5ac8e8','#1e3a6a','#c9d2e4','#8ae0f8','#2a5a9a'], 'water', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(84,p.reach), n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/n, k = u01((f-t*.18)*2.6), up = sin(k*PI), h = rnd(up*26*s), xx = x+p.dx*L*t, yy = y+4+p.dy*L*t;
    if (h < 1) continue;
    B(g,xx-4,yy-h,8,h,c[5]); R(g,xx-2,yy-h,3,h,c[1]); R(g,xx-3,yy-h-2,6,2,W);
    if (!p.lean && up > .6) { R(g,xx-7,yy-h+4,2,2,c[1]); R(g,xx+6,yy-h+6,2,2,c[1]); }
  }
  if (f < .3) { bar(g,x,y-20,x+p.dx*10,y-4+p.dy*10,2,c[3]); spark(g,x+p.dx*10,y-4,3,W); }
});
// 엔도르시 자하드. 푸른 신수를 두르고 쏜살같이 꿰뚫는다. 세 줄 바람자국 끝에서 별이 터진다.
guest('endorsi', ['#8ac8f0','#4a3a8a','#e8c64a','#c8f0ff','#7a5ab8'], 'kick', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.6)), L = min(84,p.reach), l = L*q, i, hx = x+p.dx*l, hy = y-6+p.dy*l;
  for (i = -1; i <= 1; i++) { var o = i*4*s, st = l*(.2+abs(i)*.15); bar(g,x+p.dx*st-p.dy*o,y-6+p.dy*st+p.dx*o,hx-p.dy*o,hy+p.dx*o,i ? 1 : 2,i ? c[5] : c[1]); }
  disc(g,hx,hy,5*s,c[1]); disc(g,hx,hy,3*s,W);
  if (q >= 1 && f < .85) { var e = ease(u01((f-.28)*2.5)); spark(g,hx,hy,rnd((5+6*e)*s),c[3]); if (!p.lean) ring(g,hx,hy,12*e*s,6*e*s,8,2,c[1],0); }
});
// 세일러 새턴. 낫창을 땅에 찧자 보랏빛 물결이 퍼지고, 아군 둘레에 조용한 벽이 둥글게 선다.
guest('saturn', ['#b89ae8','#3a1e5a','#e8d8ff','#d8c8ff','#9a8ab8'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var e = ease(u01(f*2.2)), r = 34*s*e, n = p.lean ? 10 : 18, i;
  B(g,x-1,y-26,2,30,c[5]); R(g,x-8,y-26,8,2,c[3]); R(g,x-9,y-24,3,2,c[3]);
  ring(g,x,y+4,r,r*.5,n,2,c[1],0); if (!p.lean) ring(g,x,y+4,r*.7,r*.35,n,1,c[2],.2);
  if (f > .3) {
    var w = ease(u01((f-.3)*2.4)), wr = 24*s;
    for (i = 0; i < n; i++) { var a = i*T/n, hh = rnd(w*12*s*(.6+.4*sin(a))); if (sin(a) > -.2 || p.lean) R(g,x+cos(a)*wr-1,y+4+sin(a)*wr*.5-hh,2,hh,i%2 ? c[1] : c[3]); }
  }
  if (f < .3) spark(g,x,y+4,rnd(6*s),W);
});
// 폴나레프. 곁에 선 은빛 기사가 가는 칼로 한 적을 눈 깜짝할 새 다섯 번 찌른다.
guest('polnareff', ['#d8dce8','#5a6078','#c8b8f0','#ffffff','#e8e8f0','#c8b8f0'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, kx = x+ax*14, ky = y-8+ay*8, i, n = s > 1 ? 6 : 5;
  if (s > 1 && !p.lean) { g.globalAlpha *= .4; stamp(g,KNIGHT,c,kx-6,ky,2,ax > 0); stamp(g,KNIGHT,c,kx+6,ky,2,ax > 0); g.globalAlpha /= .4; }
  stamp(g,KNIGHT,c,kx,ky,2,ax > 0);
  for (i = 0; i < n; i++) {
    var t0 = i*.08, k = u01((f-t0)*7); if (k <= 0 || k >= 1) continue;
    var oy = ((i*37)%9-4)*1.4, ox = ((i*53)%7-3);
    bar(g,kx-ax*2,ky+oy*.3,x+ox,y-7+oy,2,c[3]); bar(g,kx-ax*2,ky+oy*.3,x+ox,y-7+oy,1,W); spark(g,x+ox,y-7+oy,3,c[5]);
  }
  if (f > .45 && f < .7) spark(g,x,y-7,rnd(7*s),W);
});
// 나이트 킹. 얼음 창을 한 바퀴 휘두르고 두 팔을 들면 땅에서 파란 눈의 망자가 일어난다.
guest('nightking', ['#a8e0f0','#1e2a40','#5ac8ff','#d8f4ff','#3a4a6a','#5ac8ff'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 8 : 14, sw = u01(f*3);
  if (sw < 1) { var a = sw*T; bar(g,x,y-8,x+cos(a)*16*s,y-8+sin(a)*8,2,c[1]); ring(g,x,y-4,16*s,8,n,1,c[3],a); }
  var rise = ease(u01((f-.2)*2.4)), spots = s > 1 ? [-18,0,18] : [-14,14];
  for (i = 0; i < spots.length; i++) {
    var sx = x+spots[i]*s, sy = y+8-rnd(rise*12);
    if (rise > 0) { R(g,sx-6,y+9,12,2,'#1b162688'); g.save(); g.beginPath(); g.rect(sx-12,y-40,24,49); g.clip(); stamp(g,WIGHT,c,sx,sy,2); g.restore(); }
  }
  if (!p.lean) for (i = 0; i < 6; i++) { var fy = ((f*40+i*13)%30); R(g,x-20+i*8,y-26+fy,1,1,W); }
});
})();
