// 새 위인 100명 가운데 기병 열 명(h1_data.js)의 필살기 연출. 틀은 wi_scr_fx.js 와 같고 그림은 사람마다 새로 그렸다.
//   지시서는 docs/hero100/cav.md 의 ③. 그림만 더한다. 피해, 거리, 글, 난수, 저장은 건드리지 않는다. 조각마다 시계 하나를 써서 멈춤과 배속을 따른다.
//   각성해도 그리는 수는 늘지 않는다. 크기(s)와 빛깔(c[1])만 달라지고, 몇 사람은 각성 때만 보이는 조각이 하나 있다.
//   움직임 줄이기(c.calm)면 가운데 장면 하나로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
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
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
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
var HORN = ['....000','..00330','00333.0','0333..0','.00..00'];
var BIKE = ['...0.....','..030000.','.0.0..0..','0002.000.','0.0.0.0.0','000.0.000'];
var NOTE = ['..00','..010','..0.0','000..','0110.','.00..'];
var DOG = ['00..00','0300300','0333330','0343430','.03330.','..000..'];
var FRUIT = ['...0..','.0000.','011110','011310','.0110.','..00..'];
var BANG = ['000','010','010','000','010','000'];

// 각성 필살기의 끝동작. 표에 없으면 awaken.js 가 기술 꼴(fx)로 공용 끝동작을 고르는데, 에오메르(quake → 바위 기둥)와
//   퀵실버(slash → 엇갈린 큰 칼빛)는 제 연출과 겹쳐 화면이 붐볐다. 또 공용 끝동작은 다른 위인과 겹친다(t_cadence 는 사람마다 다른 짝을 바란다).
//   그래서 열 명 모두 cadence.js 의 표(D.awakeScore)에 아직 아무도 안 쓴 짝(움직임/소품)을 더한다.
//   cadence.js 는 이 파일보다 늦게 읽히므로, 모든 파일을 다 읽은 뒤(마이크로태스크)에 넣는다. 이미 누가 정했으면 건드리지 않는다.
var OWN_END = {
  eomer: ['orbit', 'spear', '창을 둥글게 세워 둘레 지키기'], drogo: ['upper', 'moon', '초승달 칼로 걷어 올리기'],
  valkyrie: ['drop', 'feather', '깃털을 접고 내리꽂기'], mumen: ['roll', 'ring', '바퀴 같은 고리를 굴려 밀기'],
  iida: ['pulse', 'gear', '엔진 톱니를 겹겹이 돌리기'], quicksilver: ['relay', 'shoe', '발자국으로 적을 차례로 잇기'],
  dash: ['road', 'shoe', '달린 길에 발자국 남기기'], jessie: ['chime', 'heart', '요들 메아리에 마음 띄우기'],
  grievous: ['scissor', 'blade', '네 칼날로 죄어 오기'], kakashi: ['rise', 'bolt', '땅에서 번개 솟구치기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리 · multi 맞는 칸마다), 그리기
function rider(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_cav_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.5 : 1.25 });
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

// 에오메르. 뿔피리가 먼저 울려 초록 고리가 퍼지고, 말발굽이 땅을 찍어 흙먼지 고리가 인다. 각성하면 말 탄 그림자 셋이 지나간다.
rider('eomer', ['#7ad86a','#3f6a3a','#c8a050','#c8f0a0','#a8805a'], 'charge', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var horn = u01(f*4), dust = u01((f-.04)*2.2), i, n = p.lean ? 8 : 14;
  if (f < .35) stamp(g,HORN,[K,c[1],c[2],c[3]],x+2,y-30-horn*3,s > 1 ? 3 : 2);
  if (f < .6) { ring(g,x,y+2,(8+horn*30)*s,(4+horn*15)*s,n,2,c[1],f*3); ring(g,x,y+2,(4+horn*20)*s,(2+horn*10)*s,p.lean ? 5 : 9,1,c[3],-f*2); }
  if (dust > 0) { var r = (6+dust*22)*s; ring(g,x,y+5,r,r*.45,n,3,c[5],0); if (dust < .4) for (i = -2; i <= 2; i++) R(g,x+i*4-1,y-2-dust*16+abs(i)*2,2,3,c[5]); }
  for (i = 0; i < 3; i++) { var t = u01(f*1.6-i*.12); if (t > 0 && t < 1) R(g,x-4-i*3,y-26+t*20,2,8,W); }
  if (p.up && !p.lean && f > .3) for (i = 0; i < 3; i++) { var hx = x-40+(f-.3)*130-i*12, hy = y-4+i*5; R(g,hx-4,hy-3,9,4,'#1b162688'); R(g,hx+3,hy-7,3,4,'#1b162688'); R(g,hx-1,hy-9,3,6,'#1b162688'); }
});
// 칼 드로고. 금방울이 짤랑 튀고, 내려앉으며 초승달 칼빛이 아래에서 위로 한 번 휜다. 맞은 자리에 금 간 자국.
rider('drogo', ['#e8ecf4','#6a4a30','#f2cc5c','#fff6c0','#5a3020'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*6), i, n = p.lean ? 7 : 12;
  if (f < .3 && f > .12) for (i = 0; i < 5; i++) { var a = i*1.3+f*14; R(g,x+cos(a)*10-1,y-14+sin(a)*5-abs(sin(f*30+i))*4,3,3,c[3]); }
  if (q > 0) for (i = 0; i < n; i++) {
    var t = i/(n-1); if (t > q) break;
    var a = PI*.85-t*PI*.95, r = 16*s, px = x+cos(a)*r, py = y-6-sin(a)*r*.9, w = t > .3 && t < .8 ? 3 : 2;
    B(g,px-w/2,py-w/2,w,w,c[1]); if (i%2 === 0) R(g,px+1,py-2,1,1,W);
  }
  if (f > .1) { var k = u01((f-.1)*4); R(g,x-1,y-10,2,rnd(10*k),c[5]); R(g,x-4,y-6,rnd(4*k),1,c[5]); R(g,x+1,y-4,rnd(5*k),1,c[5]); if (f < .3) spark(g,x,y-8,rnd(5*s),W); }
});
// 발키리. 하늘로 올라가 땅에 그림자만 남고, 비스듬히 내리꽂힌 길에 흰 깃털 줄이 남는다. 각성하면 하늘에 여전사 그림자가 줄을 선다.
rider('valkyrie', ['#f4f4ee','#8a9ab8','#c8d4e4','#bfe8ff','#5aa8e8'], 'swoosh', 'rise', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), up = u01(f*3.2), dive = ease(u01(f*5)), l = L*dive, i, n = p.lean ? 5 : 9;
  if (f > .25 && f < .7) for (i = 0; i < 4; i++) R(g,x-6+i*4,y-14-(f-.25)*40-(i%2)*3,2,4,c[1]);
  if (dive > 0 && dive < 1) { var hx = x+p.dx*l, hy = y-6+p.dy*l; dots(g,hx-14,hy-26,hx,hy,6,2,c[3]); B(g,hx-3,hy-3,6,5,c[1]); R(g,hx-8,hy-6,5,2,c[1]); R(g,hx+3,hy-6,5,2,c[1]); }
  for (i = 0; i < n; i++) { var t = (i+.5)/n; if (t > dive) break; var fx = x+p.dx*L*t+sin(f*6+i)*3, fy = y-4+p.dy*L*t+(f-t*.6)*10; R(g,fx-2,fy,4,1,c[1]); R(g,fx-1,fy-1,2,1,c[2]); R(g,fx+1,fy+1,1,1,c[5]); }
  if (p.up && !p.lean && f < .5) for (i = 0; i < 5; i++) { var sx = x-20+i*10, sy = y-42-abs(i-2)*3; R(g,sx-1,sy,3,5,'#1b162666'); R(g,sx-3,sy+1,2,2,'#1b162666'); R(g,sx+2,sy+1,2,2,'#1b162666'); }
});
// 무면 라이더. 벨 소리에 느낌표가 뜨고, 자전거가 곧게 달려가 끝에서 쾅 부딪힌다. 붉은 점선이 적에게서 무면에게 이어진다.
rider('mumen', ['#f4f0e8','#3a4a44','#e8862a','#ffffff','#c8322c'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach), q = ease(u01(f*5)), l = L*q, bx = x+p.dx*l, by = y-6+p.dy*l, i;
  if (f < .45) stamp(g,BANG,[K,c[5]],x,y-30-u01(f*6)*4,2);
  for (i = 1; i <= 4; i++) R(g,x+p.dx*l*i/5-1,y+3+p.dy*l*i/5,2,1,'#c8b090');
  if (q < 1) stamp(g,BIKE,[K,c[2],c[1]],bx,by,s > 1 ? 3 : 2,p.dx < 0);
  else if (f < .8) { spark(g,bx,by,rnd(6*s),c[3]); R(g,bx-6,by+4,4,2,c[2]); R(g,bx+3,by+5,4,2,c[2]); }
  if (f > .25) { var k = u01((f-.25)*3); dots(g,bx,by,x,y-6,rnd(2+5*k),1,c[5]); ring(g,x,y-4,9*s,9*s,p.lean ? 5 : 8,1,c[1],f*4); }
});
// 이이다 텐야. 종아리 배기통에서 파란 불꽃이 켜지고, 자로 그은 듯 곧은 파란 줄 두 개가 앞으로 뻗는다. 줄은 휘지 않는다.
rider('iida', ['#7ac8f8','#3f6fd0','#e8ecf0','#ffffff','#bfe4ff'], 'zap', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach), q = u01(f*6), l = L*q, ox = -p.dy, oy = p.dx, i, w = rnd(2*s);
  if (f < .5) for (i = 0; i < 2; i++) { var fl = abs(sin(f*40+i*2))*4; R(g,x-p.dx*8+ox*(i ? 4 : -4)-2,y+2-p.dy*8+oy*(i ? 4 : -4),4,3+fl,i ? c[1] : c[5]); }
  if (q > 0) for (i = -1; i <= 1; i += 2) {
    var sx = x+ox*i*4, sy = y-4+oy*i*4;
    if (abs(p.dx) > 0) R(g,min(sx,sx+p.dx*l),sy-w/2,abs(p.dx*l),w,c[1]); else R(g,sx-w/2,min(sy,sy+p.dy*l),w,abs(p.dy*l),c[1]);
    R(g,sx+p.dx*l-1,sy+p.dy*l-1,3,3,W);
  }
  if (f > .4 && f < .9) for (i = 0; i < 3; i++) R(g,x+p.dx*l-ox*(i-1)*3-1,y-14-(f-.6)*20-i*2,2,2,'#d8dde8');
});
// 퀵실버. 화면이 아주 느려지고, 맞을 적 곁에 은빛 발자국과 떠 있는 과일이 먼저 보인다. 한참 뒤 한꺼번에 맞는다.
rider('quicksilver', ['#d8dce4','#8a8a94','#bfe4ff','#ffffff','#e8503a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.03, slow = u01((f-d)*4), hit = f < .3+d, i, n = p.lean ? 3 : 5;
  if (slow <= 0) return;
  if (!hit) {
    for (i = 0; i < n; i++) { var t = i/n, sx = x+p.bx*(1-t)*.6, sy = y-2+p.by*(1-t)*.6; R(g,sx-1,sy,2,2,c[2]); }
    stamp(g,FRUIT,[K,c[5],'#7a1c1c',W],x+8,y-16-slow*3,2);
    ring(g,x,y-6,12,7,p.lean ? 4 : 8,1,c[2],f*.8);
  } else {
    var k = u01((f-d)*6);
    var hb = 1-abs(k*2-1); for (i = 0; i < 4; i++) R(g,x-8+i*4-1,y-12+((i*5)%7)-hb*3,2,rnd(8*hb)+1,i%2 ? c[1] : c[3]);
    if (k < .7) spark(g,x,y-8,rnd(4*s),W);
    if (p.up && !p.lean) stamp(g,NOTE,[K,c[1]],x-10,y-24-k*6,2);
  }
});
// 대시. 다리가 흐릿한 동그라미가 되어 빨간 줄로 달려가고, 양옆으로 물보라가 튄다. 맞은 적 머리 위에 작은 별이 돈다.
rider('dash', ['#c8322c','#8a1c1c','#e8b84a','#ff6a5a','#bfe4ff'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), q = ease(u01(f*5)), l = L*q, ox = -p.dy, oy = p.dx, i, hx = x+p.dx*l, hy = y-4+p.dy*l;
  for (i = 0; i < 6; i++) { var t = i/6; if (t > q) break; R(g,x+p.dx*l*t-2,y-4+p.dy*l*t-1,4,2,i%2 ? c[1] : c[3]); }
  if (q < 1) { ring(g,hx,hy+4,5,2,p.lean ? 4 : 7,2,c[1],f*30); B(g,hx-3,hy-8,6,7,c[1]); R(g,hx-2,hy-11,4,3,c[3]); }
  if (!p.lean) for (i = 0; i < 4; i++) { var t2 = u01(q-i*.15); if (t2 <= 0) continue; var wx = x+p.dx*L*t2, wy = y+2+p.dy*L*t2, side = i%2 ? 1 : -1, up = abs(sin(f*16+i))*5; R(g,wx+ox*side*6-1,wy+oy*side*6-up,2,2,c[5]); R(g,wx+ox*side*8,wy+oy*side*8-up*.6,1,1,W); }
  if (f > .2) for (i = 0; i < 2; i++) { var a = f*12+i*PI; R(g,x+p.dx*L*.6+cos(a)*5-1,y-18+p.dy*L*.6+sin(a)*2,3,3,c[3]); }
});
// 제시. 모자를 흔들자 큰 음표가 차례로 뜨고, 말이 달린 길 위로 음표가 줄지어 따라온다. 음표에서 제시 쪽으로 점선.
rider('jessie', ['#f2c84a','#c8322c','#f4f0e8','#fff6a0','#7a4a2c'], 'shout', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), q = ease(u01(f*5)), l = L*q, i, n = p.lean ? 3 : 5;
  if (f < .5) for (i = 0; i < 3; i++) { if (f*16 < i) continue; stamp(g,NOTE,[K,c[1]],x-8+i*8,y-26-i*3-f*10,2); }
  for (i = 0; i < n; i++) { var t = (i+1)/(n+1); if (t > q) continue; var nx = x+p.dx*L*t, ny = y-18-(i%2)*6-sin(f*9+i)*2; stamp(g,NOTE,[K,i%2 ? c[1] : c[2]],nx,ny,s > 1 ? 2 : 1.5); if (f > .2) dots(g,nx,ny+4,x,y-8,3,1,c[2]); }
  for (i = 1; i <= 4; i++) { var hx = x+p.dx*l*i/5, hy = y+3+p.dy*l*i/5; R(g,hx-1,hy,3,1,c[5]); }
  B(g,x+p.dx*l-3,y-9+p.dy*l-abs(sin(f*24))*3,7,4,c[5]); R(g,x+p.dx*l-2,y-13+p.dy*l-abs(sin(f*24))*3,5,2,c[2]);
});
// 그리버스 장군. 팔이 넷으로 갈라져 파랑과 초록 칼 넷이 서로 반대로 돌고, 둘레에 칼빛 바퀴가 남는다.
rider('grievous', ['#7ac8f8','#5a5a68','#7ae08a','#e8f8ff','#e8e4d8'], 'slash', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var on = u01(f*7), r = 14*s*ease(on), i, k, n = p.lean ? 4 : 7;
  for (i = 0; i < 4; i++) {
    var dir = i < 2 ? 1 : -1, a = f*(14+i)*dir+i*PI/2, col = i%2 ? c[3] : c[1];
    if (on < (i+1)/4) continue;
    for (k = 1; k <= n; k++) { var t = k/n; R(g,x+cos(a)*r*t-1,y-8+sin(a)*r*t*.6-1,2,2,col); }
    R(g,x+cos(a)*r-1,y-8+sin(a)*r*.6-1,3,3,W);
  }
  if (f > .18) ring(g,x,y-6,r+4,(r+4)*.6,p.lean ? 8 : 14,1,c[5],f*6);
  if (f < .2) { R(g,x+4,y-24-f*20,2,2,'#c8c8c8aa'); R(g,x+6,y-27-f*24,3,2,'#c8c8c888'); }
});
// 하타케 카카시. 손에 하얀 번개가 모이고 적의 뒤로 번쩍 옮겨 찌른다. 땅이 갈라지며 작은 닌자견 셋이 튀어나와 문다. 각성하면 번개가 보랏빛.
rider('kakashi', ['#cfeaff','#4a6a3a','#8a6a4a','#c8a8ff','#ffffff','#2a3448'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 4 : 7, gather = u01(f*10), pop = u01((f-.16)*4);
  if (f < .1) { var cx = x+p.bx, cy = y-10+p.by; for (i = 0; i < n; i++) { var a = i*T/n+f*20, rr = 8*(1-gather)+2; R(g,cx+cos(a)*rr-1,cy+sin(a)*rr-1,2,2,c[1]); } spark(g,cx,cy,rnd(3+gather*2),W); }
  else if (f < .4) { var px = x+p.bx*.15, py = y-10; for (i = 0; i < 5; i++) R(g,px+(i%2 ? 2 : -2)+i*2-1,py+i*2-5,2,3,i%2 ? c[1] : W); spark(g,x,y-9,rnd(5*s),c[1]); }
  if (pop > 0) {
    R(g,x-8,y+4,16,1,c[6]); R(g,x-4,y+3,1,3,c[6]); R(g,x+3,y+3,1,3,c[6]);
    for (i = 0; i < 3; i++) { var hy = y+2-ease(u01(pop*1.4-i*.2))*9; if (hy < y+2) stamp(g,DOG,[K,c[3],c[3],'#d8b890',K],x-9+i*9,hy,s > 1 ? 1.5 : 1.2); }
  }
});
})();
