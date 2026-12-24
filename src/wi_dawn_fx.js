// 새 위인 열 명. 시전 때 보인 표식이 타격 때 전장에 펼쳐진다.
// 조각마다 하나의 시계를 써서 멈춤과 배속을 따른다. 각성 끝동작 한 조각은 awaken.js에서 맡는다.
//   한 필살기는 네 장면이다: 쌓기(빛이 표식으로 감겨 든다) → 펼침(그 사람의 그림) → 맞음(맞은 이 머리 위에 표식이 튄다) → 남는 빛(땅에 찍힌 표식과 오르는 알갱이).
//   표식 그림에는 어두운 테를 둘러 밝은 바닥에서도 읽힌다. 움직임 줄이기는 장면마다 한 장으로 멈추고, 가볍게는 낱개를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V = DS.WI_VFX;
if (!X || !H || !V || !DS.WI_DAWN_IDS) return;
var R = H.rect, W = '#fffff1', T = Math.PI * 2, sin = Math.sin, cos = Math.cos;
function spark(g, x, y, r, col) {
  R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W);
}
// 같은 빛깔이 이어진 가로줄은 한 번에 그린다. sy 는 세로 배율(없으면 s), one 은 한 빛깔로 찍을 때.
// 크게 찍는 표식(두 배부터)과 ol 을 준 표식은 테를 두른 그림(p.orow)으로, 여럿 흩날리는 작은 표식은 테 없이 가볍게 그린다.
function stamp(g, p, x, y, s, flip, sy, one, ol) {
  var rows = (s > 1 || ol) && !one ? p.orow : p.rows, dx = flip ? -s : s, zy = sy || s, left = x - rows[0].length*dx/2, top = y - rows.length*zy/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      if (one) { for (k = j+1; k < row.length && (row[k] === '.') === (row[j] === '.'); k++) {} }
      else for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left + j*dx, top + i*zy, (k-j)*dx, zy, one || p.ink[row[j]]);
    }
  }
}
// 그림과 닿은 빈칸에 어두운 테(0)를 두른다. 한 번만 셈한다.
function outlined(rows) {
  var h = rows.length, w = 0, out = [], i, j, r;
  function at(y, x) { return y >= 0 && y < h && x >= 0 && x < rows[y].length && rows[y].charAt(x) !== '.'; }
  for (i = 0; i < h; i++) w = Math.max(w, rows[i].length);
  for (i = -1; i <= h; i++) {
    for (r = '', j = -1; j <= w; j++) r += at(i, j) ? rows[i].charAt(j) : (at(i-1, j) || at(i+1, j) || at(i, j-1) || at(i, j+1)) ? '0' : '.';
    out.push(r);
  }
  return out;
}
function motif(id, palette, rows, sound, pose, target, draw) {
  var ink = ['#201531', palette[0], palette[1], palette[2], W], name = 'wi_dawn_' + id, orow = outlined(rows);
  X.kind(name, { L: 1, rows: rows, orow: orow, ink: ink, draw: function (g, p, f, time, view, x, y) {
    var a = X.env(f, .08, .23), q, n, k, u, i;
    g.globalAlpha = a;
    if (p.sign) {      // 쌓기: 빛이 감겨 들고, 표식이 크게 찍혔다가 제 크기로 떠오른다
      q = p.still ? .5 : f; n = p.lean ? 3 : 6;
      if (q < .6 && !p.still) for (i = 0; i < n; i++) { k = i*T/n + q*6; u = 22*(1 - q/.6); R(g, x+cos(k)*u-1, y-20+sin(k)*u*.6-1, 2, 2, i%2 ? ink[1] : ink[3]); }
      stamp(g, p, x, y-20-6*q, q < .14 ? 2 : 1, false, 0, null, true);
      if (p.up) { spark(g, x-12, y-20-6*q, 3, ink[1]); spark(g, x+12, y-20-6*q, 3, ink[1]); }
    } else if (p.hit) {      // 맞음: 맞은 이 머리 위에 작은 표식이 튀고 빛이 여섯 갈래로 퍼진다
      q = X.ease(Math.min(1, (p.still ? .4 : f)*4)); u = y-19-5*q;
      for (i = 0; i < 6; i++) { k = i*T/6 + .5; R(g, x+cos(k)*(5+9*q)-1, u+sin(k)*(5+9*q)-1, 2, 2, i%2 ? ink[1] : W); }
      stamp(g, p, x, u, 1, false, 0, null, true);
    } else if (p.glow) {      // 남는 빛: 땅에 납작하게 찍힌 표식이 식어 가고 알갱이가 오른다
      q = p.still ? .3 : f; n = p.lean ? 3 : 5;
      g.globalAlpha = a * .4; stamp(g, p, x+1, y+7, 3, false, 1, ink[0]);
      g.globalAlpha = a * (1 - q*.7); stamp(g, p, x, y+6, 3, false, 1, q < .3 ? ink[1] : ink[2]);
      for (i = 0; i < n; i++) { u = (q*1.5 + i*.21) % 1; g.globalAlpha = a * (1-u); k = x+(i-(n-1)/2)*8+sin(u*6+i)*2; R(g, k-1, y+2-20*u, 3, 1, ink[1]); R(g, k, y+1-20*u, 1, 3, i%2 ? W : ink[3]); }
    } else draw(g, p, p.still ? .48 : f, x, y, p.up, ink);
    g.globalAlpha = 1;
  } });
  // k: 0 펼침 · 1 쌓기 · 2 맞음 · 3 남는 빛
  function emit(c, x, y, up, k, i, d) {
    c.fx(name, { x:x, y:y, rows:rows, orow:orow, ink:ink, up:up, sign:k === 1, hit:k === 2, glow:k === 3, still:c.calm, lean:c.lite,
      dx:c.dx, dy:c.dy, reach:Math.max(1, c.tiles.length)*16-2, beat:i, d:d || 0, L:k === 3 ? 0 : 1,
      dur:k === 1 ? .5 : k === 2 ? .5 : k === 3 ? 1.5 : up ? 1.07 : .87 });
  }
  var art = V[id] = {
    cast: function (c, up) {
      c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
      if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
      emit(c, c.ux, c.uy, up, 1, 0);
    },
    beat: function (c, i, last, up) {
      var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, n = 0;
      if (target === 'multi' && c.tiles.length) {
        c.each(function (tx, ty, j) { emit(c, tx, ty, up, 0, i+j); if (last && j < (c.lite ? 1 : 2)) emit(c, tx, ty, up, 3, j, .3); }, 4);
      } else {
        emit(c, x, y, up, 0, i);
        c.hits(function (tx, ty, j) { if (Math.abs(tx-c.ux)+Math.abs(ty-c.uy) > .5) emit(c, tx, ty, up, 2, j, .04*j); }, c.lite ? 2 : 4);
        if (last) { n = target === 'line' ? c.tiles.length/2 : 0; emit(c, x+c.dx*n, y+c.dy*n, up, 3, 0, .3); }
      }
      c.light(x, y, up ? 43 : 32, ink[1], .7, .55).boom(sound);
      if (last && id !== 'onyu') c.shake(up ? .26 : .15).stop(up ? .05 : .025);
      if (up && last) c.wash(ink[1], .07, .5);
      c.hits(function (tx, ty) {
        c.burst(tx, ty-.3, [ink[1], ink[3], W], up ? 7 : 4, { spd:36, up:20, life:.42 });
      }, c.lite ? 4 : 8);
    }
  };
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier:up ? 5 : 4,
      cast:function (c) { H.con(c); art.cast(c, up); },
      beat:function (c, i, last) { art.beat(c, i, last, up); }
    });
  });
}
// 성돌. 바닥에서 맞물리는 방패, 각성하면 양옆의 성가퀴도 솟는다.
motif('seongdol', ['#ffcf53','#aa5727','#52efed'], [
  '....0....','..00400..','041141110','012141210','012333210','012343210','012232210','.0121210.','..01110..','...010...','....0....'
], 'shieldUp', 'sink', 'self', function (g,p,f,x,y,u,c) {
  var q = X.ease(Math.min(1, f*2.5)), n = u ? 3 : 2;
  for (var i = -n; i <= n; i++) {
    var a = Math.abs(i), xx = x + i*(11+6*(1-q)), yy = y - q*(9+a*2) + (1-q)*11;
    if (u) {
      R(g, xx-5, yy-9, 10, 13, c[2]); R(g, xx-5, yy-11, 3, 5, c[1]); R(g, xx+2, yy-11, 3, 5, c[1]);
    }
    if (i) stamp(g,p,xx,yy,1);
  }
  stamp(g,p,x,y-8*q,2); spark(g,x,y-20*q,3,c[1]);
});
// 달마루. 돌진 방향으로 푸른 초승달을 겹쳐 베고 각성한 달은 세 갈래로 벌어진다.
motif('dalma', ['#76dfff','#3067c9','#b5baff'], [
  '....1111.','..144....','.144.....','1442.....','1442.....','14432....','.1443211.','..1144441','....111..'
], 'charge', 'back', 'line', function (g,p,f,x,y,u,c) {
  var q = X.ease(Math.min(1, f*1.35)), reach = Math.min(94, p.reach);
  for (var k = u ? -1 : 0; k <= (u ? 1 : 0); k++) {
    for (var i = -14; i <= 14; i++) {
      var t = i/14, l = reach*q - t*t*15 - Math.abs(k)*11, w = i + k*16*q;
      var xx = x+p.dx*l-p.dy*w, yy = y-5+p.dy*l+p.dx*w;
      R(g,xx-p.dx*4,yy-p.dy*4,4,4,c[2]); R(g,xx-p.dx*2,yy-p.dy*2,3,3,c[1]); R(g,xx,yy,2,2,W);
    }
    spark(g,x+p.dx*reach*q-p.dy*k*16*q,y-5+p.dy*reach*q+p.dx*k*16*q,4,c[1]);
  }
  for (var j = 1; j < 5; j++) stamp(g,p,x+p.dx*q*j*reach/5,y-5+p.dy*q*j*reach/5,1,p.dx>0);
});
// 나래. 깃털이 서로 다른 높이에서 감겨 들어온 뒤 다시 풀린다.
motif('narae', ['#ff9ee6','#b44699','#ffe0f5'], [
  '.....111','...11341','..113441','.113411.','..34111.','.3411...','241.....','4.......'
], 'whirl', 'rise', 'multi', function (g,p,f,x,y,u,c) {
  var n = p.lean ? 3 : 5, r = (u ? 8 : 6)+25*Math.abs(1-2*f);
  for (var i=0;i<n;i++) {
    var a = T*(i/n + (p.beat%2 ? -f : f)), b = i%2 ? 1 : -1;
    var xx = x+cos(a)*r, yy = y-8+sin(a)*r*.62+b*(u ? 10 : 5);
    stamp(g,p,xx,yy,1,b>0);
    R(g,xx+sin(a)*6,yy-cos(a)*4,2,1,c[1]);
  }
  if (u) { stamp(g,p,x-6,y-5,2,true); stamp(g,p,x+6,y-5,2); }
});
// 해솔. 마주 보던 물결이 양쪽으로 터지고 각성하면 두 번째 파도가 따라간다.
motif('haesol', ['#46f3e5','#1664bf','#8cf9ff'], [
  '....44444..','...4311344.','..431222.44','.43122...41','.41122....3','4311222....','3111122....','111311222..','22344111344','22222311112'
], 'swoosh', 'hop', 'self', function (g,p,f,x,y,u,c) {
  for (var d=-1;d<=1;d+=2) {
    var q = X.ease(f), xx=x+d*q*43;
    for (var j=0;j<q*43;j+=2) {
      var h=3+Math.round(2*sin(j*.26-f*12));
      R(g,x+d*j,y-h,2,h+2,c[2]); R(g,x+d*j,y-h,2,2,c[1]);
    }
    stamp(g,p,xx,y-7-5*sin(f*3),2,d<0);
    if (u) stamp(g,p,x+d*22*q,y-4,2,d<0);
    for (j=0;j<8;j++) R(g,xx+d*(j-2)*2,y-7-(19+j%4*4)*sin(f*3.1+j*.07),2,2,j%2 ? W : c[1]);
  }
});
// 바람결. 창날을 따라 나선이 감긴다. 각성하면 역방향 나선과 곁창이 함께 달린다.
motif('baram', ['#b8ff71','#239970','#ecff9e'], [
  '....4....','...141...','..13411..','.1334121.','133341221','..13412..','...141...','...242...'
], 'slash', 'back', 'line', function (g,p,f,x,y,u,c) {
  var q=X.ease(Math.min(1,f*2)), n=u ? 2 : 1, reach=Math.min(78,p.reach);
  for (var j=0;j<n;j++) for(var i=0;i<reach*q;i+=2) {
    var a=i*.19 - f*12 + j*Math.PI, w=sin(a)*8;
    if (!j) R(g,x+p.dx*i,y-5+p.dy*i,2,2,W);
    R(g,x+p.dx*i-p.dy*w,y-5+p.dy*i+p.dx*w,3,3,cos(a)>0 ? c[1] : c[2]);
  }
  for (var k=u ? -1 : 0;k<=(u ? 1 : 0);k++) {
    var l=reach*q-Math.abs(k)*12;
    for (i=0;i<11;i++) for (j=-i/2;j<=i/2;j++) {
      var b=k*12+j;
      R(g,x+p.dx*(l-i)-p.dy*b,y-5+p.dy*(l-i)+p.dx*b,2,2,Math.abs(j)<1 ? W : j>0 ? c[1] : c[2]);
    }
  }
});
// 노을. 불붙은 화살이 부채꼴로 박힌 뒤 불꽃만 남긴다.
motif('nol', ['#ff9937','#cd382a','#ffed61'], [
  '1..4..1','21.4.12','.21312.','...4...','...4...','...4...','..131..','.13431.','1334331','..141..','...1...'
], 'fireRoar', 'back', 'tile', function (g,p,f,x,y,u,c) {
  // 각성한 불화살은 예고 중 운석으로 떨어졌다. 닿은 자리에서 불티가 부채꼴로 튄다.
  if (u) {
    for(var j=0;j<7;j++){
      var a=(j-3)*.32, r=26*Math.min(1,f*2);
      spark(g,x+sin(a)*r,y-cos(a)*r+f*f*40,2,j%2?c[1]:c[3]);
    }
    return;
  }
  var n=2;
  for (var i=-n;i<=n;i++) {
    var q=Math.min(1, f*2.2-Math.abs(i)*.11), xx=x+i*(4+6*q), yy=y-5-58*(1-q)+Math.abs(i)*2;
    for (var j=-3;j<=3;j++) {
      var h=Math.round((1+.24*sin(f*26+j+i))*(5-Math.abs(j))*(q<1 ? 5 : 3));
      R(g,xx+j,yy-h,1,h,Math.abs(j)>1 ? c[2] : c[1]);
    }
    if (q<1) stamp(g,p,xx,yy,1);
    else { spark(g,xx,yy,4,c[3]); R(g,xx+i,yy-18-5*sin(i+f*12),2,3,c[3]); }
  }
});
// 빛나. 종의 흔들림에 맞춰 음파를 새긴다.
motif('bitna', ['#ffdd72','#bd7327','#5bffdc'], [
  '....000....','....131....','...04410...','..0411110..','.041111120.','.041222120.','.041131120.','.041222120.','01411111120','04444441110','00000300000','....333....','.....3.....'
], 'holy', 'rise', 'self', function (g,p,f,x,y,u,c) {
  var d=sin(f*T*2)*4;
  for(var j=0;j<(u ? 3 : 2);j++) {
    var r=48*((f+j*.33)%1);
    for(var i=0;i<64;i++) R(g,x+r*cos(i*T/64),y+r*.42*sin(i*T/64),2,1,j ? c[1] : W);
  }
  stamp(g,p,x+d,y-23,2);
  if (u) { stamp(g,p,x-21-d,y-14,1); stamp(g,p,x+21-d,y-14,1); }
});
// 온유. 꽃봉오리가 피면서 꽃잎이 비처럼 내린다.
motif('onyu', ['#78fc99','#17997b','#ffadd5'], [
  '...131...','..13431..','11.343.11','121131121','123343321','.1233321.','..12121..','....2....'
], 'heal', 'rise', 'self', function (g,p,f,x,y,u,c) {
  var n=p.lean ? 5 : u ? 13 : 9;
  for (var i=0;i<n;i++) {
    var a=(f+i*.317)%1, xx=x+sin(f*6+i)*6+(i-(n-1)/2)*7, yy=y-56+a*60;
    if (i%3) { R(g,xx,yy,4,2,c[3]); R(g,xx+1,yy-1,2,2,W); }
    else stamp(g,p,xx,yy,1);
  }
  for(i=-2;i<=2;i++) {
    var h = X.ease(Math.min(1,f*2))*13;
    R(g,x+i*14,y-h,1,h,c[1]); stamp(g,p,x+i*14,y-h+sin(i+f*5)*3,i ? 1 : 2);
    if(u) spark(g,x+i*14,y-h-10,3,c[1]);
  }
});
// 별하. 제각각 다른 궤도에서 미끄러진 별들이 모여 별무리가 된다.
motif('byeol', ['#70caff','#464de1','#feeb98'], [
  '....1....','...131...','...141...','.1144411.','134444431','.1144411.','...141...','...131...','....1....'
], 'frost', 'rise', 'tile', function (g,p,f,x,y,u,c) {
  var n=p.lean ? 4 : u ? 10 : 6;
  for(var i=0;i<n;i++) {
    var a=i*T/n, q=Math.min(1,f*1.8-i%3*.12), xx=x+cos(a)*27+25*(1-q), yy=y+sin(a)*15-60*(1-q);
    for(var j=0;j<9;j++) R(g,xx+j,yy-j*2,2,2,j<4 ? c[1] : c[2]);
    stamp(g,p,xx,yy,1);
  }
  if(f>.25) stamp(g,p,x,y-8-18*Math.max(0,1-f*2),u ? 3 : 2);
});
// 무영. 눈을 뜬 그림자가 좌우에서 닫힌 뒤 각성하면 발밑에서도 솟는다.
motif('muyeong', ['#c580ff','#43216d','#ff4097'], [
  '0.........0','10..000..01','12002220021','01222222210','02332223320','02243234220','.022222220.','..0122210..','...02220...','....010....'
], 'curse', 'sink', 'tile', function (g,p,f,x,y,u,c) {
  var q=1-X.ease(Math.min(1,f*1.9));
  for (var d=-1;d<=1;d+=2) {
    for(var i=0;i<20;i++) {
      var xx=x+d*(i+30*q), yy=y-5+sin(i*.22+f*7)*5;
      R(g,xx,yy-8,2,14,c[2]); R(g,xx,yy-9,2,2,c[1]);
    }
    stamp(g,p,x+d*30*q,y-8,2);
    if(u) stamp(g,p,x+d*(17+q*8),y+4-q*23,1);
  }
  if(f>.52) spark(g,x,y-4,6,c[3]);
});
})();
