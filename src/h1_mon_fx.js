// 새 위인 100명 가운데 신관 열 명(h1_data.js)의 필살기 연출. 우리 만화 묶음(wi_kr_fx.js)과 같은 틀이다.
//   그림만 더한다. 회복량, 거리, 글은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라진다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
//   장면의 차례는 docs/hero100/mon.md 의 ③.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
// 테를 두른 네모. 밝은 바닥에서도 읽힌다.
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
// 글자 그림. 숫자는 빛깔 차례(c[0] 테, c[1] 으뜸, c[2] 어두운, c[3] 곁, c[4] 흰, c[5]부터 그 사람만의 빛깔).
function stamp(g, rows, c, x, y, z) {
  var left = x - rows[0].length*z/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left+j*z, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
// 둥근 덩이. 줄 수는 크기와 상관없이 여섯이다.
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var HEART = ['.11.11.','1111111','1144111','.11111.','..111..','...1...'];
var GLASS = ['0000000','0444440','.04440.','..040..','.01110.','0111110','0000000'];
var EYE = ['0.....0','.0...0.','..000..'];
var FLOWER = ['.1.1.','11311','.111.','..2..'];
var VIAL = ['..0..','.000.','.050.','05550','05550','.000.'];
var DIAMOND = ['...0...','..010..','.01410.','0114110','.01110.','..010..','...0...'];
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var LEAF = ['..44','.444','444.','44..'];

// 각성 끝동작. 정해 주지 않으면 공용 모양(반달과 번개)이 제 연출을 덮는다. h1_cav_fx.js 와 같은 길로
//   cadence.js 의 표(D.awakeScore)에 아직 아무도 안 쓴 짝(움직임/소품)을 더한다. 연출의 마지막 모습과 이어지게 골랐다.
//   cadence.js 는 이 파일보다 늦게 읽히므로 모든 파일을 다 읽은 뒤(마이크로태스크)에 넣는다. 이미 누가 정했으면 건드리지 않는다.
var OWN_END = {
  heiter: ['float', 'feather', '흰 깃털을 띄워 내려앉히기'], recoverygirl: ['visit', 'heart', '동료를 찾아가 볼에 쪽'],
  shoko: ['pulse', 'ring', '손바닥 빛으로 맥을 다시 뛰게'], mantis: ['sky', 'moon', '잠의 달을 하늘에 띄우기'],
  tamayo: ['sweep', 'flower', '꽃향기를 둘레로 쓸어 보내기'], seolhwa: ['toss', 'vial', '약병을 높이 던져 깨뜨리기'],
  byunggu: ['beacon', 'sun', '흰 빛 기둥으로 공격대 비추기'], galadriel: ['sky', 'star', '별빛 병을 하늘로 들어 올리기'],
  dende: ['visit', 'leaf', '동료를 찾아가 두 손 얹기'], josuke: ['return', 'fist', '부서진 조각을 주먹으로 되돌리기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 그리기. 신관은 모두 제자리에서 둘레로 퍼진다.
function guest(id, cols, sound, pose, draw) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mon_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, beat: i, dur: up ? 1.9 : 1.6 });
  }
  function cast(c, up) {
    c.dim(up ? 1.2 : .9).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var col = up ? hot[1] : ink[1];
    if (i === 0) emit(c, c.ux, c.uy, up, i);
    c.light(c.ux, c.uy, up ? 43 : 32, col, .7, .55).boom(sound);
    if (up && last) c.wash(col, .06, .45);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 6 : 4, { spd: 26, up: 24, life: .5 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}

// 하이터. 머리 위에 빛 고리가 서고, 넓게 퍼지며 흰 깃털이 내려앉는다. 끝에 발밑 방패 무늬.
guest('heiter', ['#ffe9a0','#a8742c','#2f4fa8','#fff6c8'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), hy = y-20-5*q, n = p.lean ? 5 : 9, i;
  ring(g,x,hy,9*q*s,3*q*s,10,2,c[1],f*3);
  if (f > .3) { var e = ease(u01((f-.3)*2)); ring(g,x,y+3,36*e*s,16*e*s,p.lean ? 10 : 16,2,c[1],0); }
  for (i = 0; i < n; i++) { var t = u01(f*1.5-hs(i,2)*.4), a = hs(i,7)*T, r = (8+hs(i+1,7)*28)*s, fx = x+cos(a)*r+sin(f*8+i)*3, fy = y-30+t*32;
    if (t > 0 && t < 1) { R(g,fx-2,fy,5,2,K); R(g,fx-1,fy,4,1,W); R(g,fx+2,fy+1,1,1,c[3]); } }
  if (f > .62) { var k = ease(u01((f-.62)*3)); ring(g,x,y+5,14*k*s,6*k*s,12,2,c[3],0); }
});
// 리커버리 걸. 분홍 하트가 톡 터지고, 사탕이 포물선으로 사방에 날아간다.
guest('recoverygirl', ['#ff9db8','#e85a6a','#ffd0e0','#ffc0d8','#f7c75b','#8fd0ff'], 'heal', 'hop', function (g,p,f,x,y,s,c) {
  var pop = u01(f*4), n = p.lean ? 4 : 8, i, z = min(3, rnd((1+pop*1.2)*s*1.2));
  if (f < .55) stamp(g,HEART,c,x,y-20-pop*3,max(1,z));
  if (pop >= 1 && f < .4) { spark(g,x-9,y-27,3,W); spark(g,x+9,y-25,3,W); }
  for (i = 0; i < n; i++) { var t = u01((f-.25)*1.8-hs(i,4)*.2), a = i*T/n+.3, r = t*38*s, cx = x+cos(a)*r, cy = y-16+sin(a)*r*.5-sin(t*PI)*14;
    if (t > 0 && t < 1) { var col = i%3 === 0 ? c[5] : i%3 === 1 ? c[6] : c[3]; R(g,cx-3,cy-1,7,3,K); R(g,cx-2,cy-1,5,2,col); R(g,cx-4,cy,1,1,col); R(g,cx+4,cy,1,1,col); } }
  if (f > .55) { var k = ease(u01((f-.55)*2.5)); R(g,x-1,y-24-k*6,3,9,c[1]); R(g,x-4,y-21-k*6,9,3,c[1]); R(g,x,y-23-k*6,1,7,W); }
});
// 이에이리 쇼코. 두 손 사이의 푸른 빛이 커지고, 머리 위에 모래시계. 빛의 실이 사방으로 뻗어 꿰맨다.
guest('shoko', ['#a0e8d8','#3a7a8a','#f4f0e8','#d0fff4','#7a6a80'], 'runeTick', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.5)), pl = 1+.15*sin(f*30), n = p.lean ? 5 : 8, i;
  disc(g,x+5,y-6,rnd((2+4*q)*s*pl),c[2]); disc(g,x+5,y-6,rnd((1.4+2.6*q)*s*pl),c[1]); R(g,x+4,y-7,2,2,W);
  if (f < .8) stamp(g,GLASS,[K,c[5],c[2],c[3],W],x,y-26,2);
  if (f > .3) for (i = 0; i < n; i++) { var t = u01((f-.3)*2.2-i*.04), a = i*T/n, ex = x+5+cos(a)*34*s*t, ey = y-6+sin(a)*16*s*t, m;
    for (m = 1; m <= 4; m++) R(g,x+5+(ex-x-5)*m/4,y-6+(ey-y+6)*m/4,2,2,m%2 ? c[1] : W);
    if (t >= 1) { R(g,ex-2,ey-2,1,1,c[3]); R(g,ex+1,ey+1,1,1,c[3]); R(g,ex-2,ey+1,1,1,c[3]); R(g,ex+1,ey-2,1,1,c[3]); R(g,ex-1,ey-1,2,2,c[1]); } }
});
// 맨티스. 더듬이가 번쩍인 뒤 노란 물결 고리가 둘레로 번지고, 감기는 눈이 떠오른다.
guest('mantis', ['#e8f4a0','#3f6a4a','#fff4b0','#fffbe0','#7ac45a'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 5, i;
  if (f < .25) { spark(g,x-5,y-22,rnd(4*s),c[3]); spark(g,x+5,y-22,rnd(4*s),c[3]); }
  for (i = 0; i < 3; i++) { var t = u01((f-.15-i*.16)*1.8); if (t > 0 && t < 1) ring(g,x,y+2,(8+30*t)*s,(4+15*t)*s,p.lean ? 10 : 16,2,i === 1 ? c[3] : c[1],t*2); }
  if (f > .35) for (i = 0; i < n; i++) { var t = u01((f-.35)*1.6-hs(i,3)*.3), a = i*T/n+.6, ex = x+cos(a)*26*s, ey = y-8+sin(a)*10*s-t*12;
    if (t > 0 && t < 1) stamp(g,EYE,[c[3],K,c[2],c[3],W],ex,ey,2); }
  if (f > .5) { var k = u01((f-.5)*3); disc(g,x+5,y-6,rnd(3*k*s),c[5]); }
});
// 타마요. 붉은 꽃잎 연기가 피어올라 네 빛깔로 나뉘어 퍼지고, 그 끝에 작은 꽃이 핀다.
guest('tamayo', ['#f0a0c0','#c8506a','#5a3a6a','#ffc0d8','#ff6a5a','#5aa0ff','#ffe45c','#7ac45a'], 'runeTick', 'rise', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 8, i, up = ease(u01(f*2.4));
  for (i = 0; i < 6; i++) { var t = u01(f*2-i*.08), yy = y-6-t*20, w = 2+((i*3)%4); if (t > 0) R(g,x+5+sin(f*9+i)*3-w/2,yy,w,w,i%2 ? c[1] : c[5+0]); }
  if (f > .35) for (i = 0; i < n; i++) { var t = ease(u01((f-.35)*2)), a = i*T/n-PI/2, cx = x+cos(a)*32*s*t, cy = y-24*up+sin(a)*14*s*t+t*18, col = c[5+(i%4)];
    R(g,cx-1,cy-1,3,3,col); R(g,(x+cx)/2,(y-24*up+cy)/2,2,2,col);
    if (t >= .99) stamp(g,FLOWER,[K,col,c[2],W,W],cx,cy-3,1); }
});
// 이설화. 약병을 위로 던지면 공중에서 깨져 초록 빗방울이 쏟아지고, 검은 점이 날아간다.
guest('seolhwa', ['#8ad8a0','#3f8a6a','#c8f0d8','#b0ffc8','#e8f4ec','#9a5ad8'], 'heal', 'hop', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), vx = x+4, vy = y-8-sin(q*PI*.5)*20, n = p.lean ? 8 : 16, i;
  if (q < 1) { stamp(g,VIAL,[K,c[5],c[2],c[3],W,c[1]],vx,vy,2); return; }
  if (f < .45) { spark(g,vx,vy,rnd(6*s),W); ring(g,vx,vy,10*s,6*s,8,2,c[1],f*4); }
  for (i = 0; i < n; i++) { var t = u01((f-.33)*1.8-hs(i,5)*.35), dx = (hs(i,9)-.5)*70*s, dy = vy+t*34;
    if (t > 0 && t < 1) { R(g,x+dx,dy,1,3,i%2 ? c[1] : c[3]); R(g,x+dx-1,dy+2,3,2,i%2 ? c[1] : c[3]); } }
  if (f > .6) for (i = 0; i < 4; i++) { var t = u01((f-.6)*2.5), a = i*T/4+.7; R(g,x+cos(a)*14*s,y-8+sin(a)*6-t*18,2,2,K); }
});
// 민병구. 몸에서 흰 빛 기둥이 솟고, 원으로 넓게 퍼지며 아군을 흰 테로 두른다.
guest('byunggu', ['#f8f4c0','#8a8a96','#ffffff','#fffbe0','#4a4e58'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var up = ease(u01(f*3)), h = rnd(44*up*s), fade = f > .6 ? 1-(f-.6)*2.4 : 1, i;
  if (fade > 0) { var w = rnd(6*s*fade)+1; R(g,x-w/2-1,y+4-h,w+2,h,c[1]); R(g,x-w/2+1,y+4-h,max(1,w-2),h,c[3]); R(g,x-1,y+4-h,2,h,W); }
  if (f > .3) { var e = ease(u01((f-.3)*2)); ring(g,x,y+3,40*e*s,18*e*s,p.lean ? 12 : 20,3,c[1],0); ring(g,x,y+3,37*e*s,16.5*e*s,p.lean ? 12 : 20,1,W,.15); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+f*2, r = 12*s+i*2; R(g,x+cos(a)*r,y-10+sin(a)*r*.4-f*16,2,2,c[3]); }
});
// 갈라드리엘. 작은 병의 별빛이 커져 화면을 잠깐 밝히고, 별 하나(각성 둘)가 아군 머리 위를 돈다.
guest('galadriel', ['#b0e0ff','#5a7ab0','#ffffff','#e0f4ff','#f4dc8a'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = rnd((2+4.4*q)*s), cy = y-22, i, n = p.lean ? 6 : 10;
  disc(g,x+5,cy,r+2,c[1]); disc(g,x+5,cy,r,c[3]); disc(g,x+5,cy,max(1,r-3),W);
  for (i = 0; i < 8; i++) { var a = i*T/8+f*.8, L = (i%2 ? 8 : 15)*q*s; R(g,x+5+cos(a)*(r+2),cy+sin(a)*(r+2),1,1,c[3]); if (L > 2) { var m; for (m = 0; m < 3; m++) R(g,x+5+cos(a)*(r+3+L*m/3),cy+sin(a)*(r+3+L*m/3),1,1,m ? c[1] : W); } }
  var stars = s > 1 ? 2 : 1;
  for (i = 0; i < stars; i++) { var a = f*7+i*PI; if (f > .4) spark(g,x+cos(a)*14*s,y-30+sin(a)*4,3,c[5]); }
  for (i = 0; i < n; i++) { var t = u01((f-.45)*2-hs(i,6)*.4); if (t > 0 && t < 1) R(g,x+(hs(i,8)-.5)*64*s,y-24+t*28,1,2,i%2 ? c[3] : W); }
});
// 덴데. 내민 두 손바닥에서 노란 빛이 번지고, 빛이 둘레를 한 바퀴 훑는다. 끝에 붉게 반짝(공격 오름).
guest('dende', ['#f8f0a0','#3f8a3a','#6ac45a','#fff8c8','#ff6a5a'], 'heal', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), i;
  disc(g,x+6,y-6,rnd((2+3.4*q)*s),c[1]); disc(g,x+6,y-6,rnd((1+2*q)*s),W);
  if (f > .25) { var sw = u01((f-.25)*1.8), a0 = -PI/2, m = p.lean ? 8 : 14;
    for (i = 0; i < m; i++) { var a = a0+sw*T*i/m, col = i === m-1 ? W : i%2 ? c[1] : c[3]; R(g,x+cos(a)*30*s-1,y-6+sin(a)*13*s-1,3,3,col); } }
  if (f > .7) { var k = u01((f-.7)*4); spark(g,x-10,y-20-k*6,rnd(3*s),c[5]); spark(g,x+12,y-18-k*6,rnd(3*s),c[5]); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) stamp(g,LEAF,[K,c[2],c[2],c[2],c[2]],x+(i-1.5)*12*s,y-12-u01(f*2-i*.1)*10,1);
});
// 히가시카타 죠스케. 분신의 주먹이 앞으로 쏟아지고, 깨진 조각이 거꾸로 날아와 붙는다. 끝에 다이아몬드 빛.
guest('josuke', ['#e88ab8','#2a3a6a','#c8f0ff','#ffb0d8','#f7c75b'], 'slash', 'back', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i, dir = p.dx < 0 ? -1 : 1;
  if (f < .55) for (i = 0; i < n; i++) { var t = (f*9+hs(i,3))%1; stamp(g,FIST,[K,c[1],c[2],c[3],W,c[1]],x+dir*(6+t*12+hs(i,4)*6)*s,y-10+(hs(i,5)-.5)*14,1); }
  if (f > .3) for (i = 0; i < (p.lean ? 6 : 12); i++) { var t = u01((f-.3)*2.2), a = hs(i,11)*T, r = (1-ease(t))*40*s+4;
    if (t < 1) { R(g,x+cos(a)*r-1,y-8+sin(a)*r*.6-1,3,2,K); R(g,x+cos(a)*r,y-8+sin(a)*r*.6,2,1,c[3]); } }
  if (f > .6) { var k = ease(u01((f-.6)*3)); stamp(g,DIAMOND,[K,c[1],c[2],c[3],W],x,y-24,rnd(1+k*s*1.6)); }
});
})();
