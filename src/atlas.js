// 큰 지도는 지금 서 있는 들판 한 장만 보관한다. 작은 지도와 픽셀 모드에는 원래의 칸 지도를 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var last, sheet;
DS.atlas = function (z, flat) {
  var T = DS.THEMES[z.theme];
  if (DS.ART === 'pixel' || !T) return flat;
  if (last === z) return sheet;
  var c = document.createElement('canvas'), g = c.getContext('2d'), rows = z.rows;
  if (!g) return flat;
  c.width = z.w * 8; c.height = z.h * 8;
  g.imageSmoothingEnabled = false;
  g.drawImage(flat, 0, 0, c.width, c.height);
  // 지형을 읽기만 한다. 무리가 움직이거나 같은 지도를 다시 열어도 무늬가 달라지지 않게 한다.
  var x, y, X, Y, t, h, n, e, s, w, snow = z.theme === 'snow';
  function rect(color, x, y, a, b) { g.fillStyle = color; g.fillRect(x, y, a, b); }
  function poly(color, points) {
    g.fillStyle = color; g.beginPath(); g.moveTo(points[0], points[1]);
    for (var i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i+1]);
    g.closePath(); g.fill();
  }
  function trail(k) { return k === 'r' || k === '='; }
  // 해안에는 한 겹 더 얕은 물빛을 두어 길과 물이 붙은 곳도 구별한다.
  function shore(dx, dy, a, b, col) {
    rect(col, X + dx, Y + dy, a, b);
    rect('#fff2bc65', X + (dx ? 7 : 0), Y + (dy ? 7 : 0), a === 8 ? 8 : 1, b === 8 ? 8 : 1);
  }
  for (y = 0; y < z.h; y++) for (x = 0; x < z.w; x++) {
    X = 8*x; Y = 8*y; t = rows[y][x];
    h = Math.imul(x+61, 29171) ^ Math.imul(y+31, 98111);
    h = (Math.imul(h ^ h >>> 11, 15485863) >>> 3);
    n = y ? rows[y-1][x] : t; s = y+1 < z.h ? rows[y+1][x] : t;
    w = rows[y][x-1] || t; e = rows[y][x+1] || t;
    if (t === 'w' || t === 'L') {
      var lava = t === 'L', rim = lava ? T.lavaH+'80' : T.waterL+'70';
      rect(lava ? '#60133160' : '#12395d68', X, Y, 8, 8);
      if (w !== t || e !== t || n !== t || s !== t) rect(lava ? '#f0534320' : '#65becd30',X,Y,8,8);
      if (n !== t && n !== '=') shore(0, 0, 8, 3, rim);
      if (w !== t && w !== '=') shore(0, 0, 3, 8, rim);
      if (s !== t && s !== '=') shore(0, 5, 8, 3, rim);
      if (e !== t && e !== '=') shore(5, 0, 3, 8, rim);
      if (h % 6 === 0) {
        rect(lava ? '#ffad5099' : '#98deee77', X+1, Y+3, 4, 1);
        rect(lava ? '#ffc58077' : '#98deee44', X+4, Y+5, 3, 1);
      }
    } else if (t === 'r' || t === '=') {
      // 길 가운데는 밝게, 다리는 널을 놓은 방향으로 표시한다.
      var vertical = n === '=' || s === '=' || n === 'r' && s === 'r';
      rect('#231d2dad', X, Y, 8, 8);
      var road = '#e5b675';
      if (trail(n) && trail(w) && rows[y-1] && trail(rows[y-1][x-1])) rect(road, X, Y, 2, 2);
      if (trail(s) && trail(w) && rows[y+1] && trail(rows[y+1][x-1])) rect(road, X, Y+6, 2, 2);
      if (trail(n) && trail(e) && rows[y-1] && trail(rows[y-1][x+1])) rect(road, X+6, Y, 2, 2);
      if (trail(s) && trail(e) && rows[y+1] && trail(rows[y+1][x+1])) rect(road, X+6, Y+6, 2, 2);
      rect(road, X+2, Y+2, 4, 4);
      if (trail(n)) rect(road, X+2, Y, 4, 2);
      if (trail(s)) rect(road, X+2, Y+6, 4, 2);
      if (trail(w)) rect(road, X, Y+2, 2, 4);
      if (trail(e)) rect(road, X+6, Y+2, 2, 4);
      if (t === '=') for (var i = 0; i < 8; i += 4) rect('#ffe193', X+(vertical ? 0 : i), Y+(vertical ? i : 0), vertical ? 8 : 3, vertical ? 3 : 8);
    } else if (t === 'h') {
      if (n !== t) rect('#fff2b94a', X, Y, 8, 1);
      if (s !== t) rect('#100e2959', X, Y+6, 8, 2);
      if (w !== t) rect('#fff2b932', X, Y, 1, 8);
      if (e !== t) rect('#100e2922', X+7, Y, 1, 8);
    } else if (t === 'f' || t === 'M') {
      rect(t === 'f' ? '#0a1b3070' : '#140f2566', X,Y,8,8);
    } else if (h%6 === 0) {
      rect('#fffab534', X+(h%5), Y+4, 3, 1);
      rect('#fffab525', X+4, Y+2, 2, t === 's' ? 4 : 1);
    }
    if (t !== 'r' && t !== '=') rect((h&4) ? '#0713340b' : '#fff0af07', X,Y,8,8);
  }
  // 산과 나무가 길을 덮지 않도록 붙어 있는 두 칸 안에서만 크게 그린다.
  for (y = 0; y < z.h; y++) for (x = 0; x < z.w; x++) {
    t = rows[y][x]; if (t !== 'M' && t !== 'f') continue;
    h = ((x+5)*(y+13)*331 + x*181 + y*37) % 17;
    X = x*8+4; Y = y*8+7;
    if (t === 'f') {
      if (h < 3 && rows[y][x+1] === t) continue;
      if (rows[y][x-1] === t && rows[y][x+1] === t) X += h%4-2;
      Y -= h%2;
      var top = Y - (rows[y-1] && rows[y-1][x] === 'f' ? 8+h%5 : 6);
      rect('#090e22aa', X-1,Y-2,3,3);
      poly(T.treeD, [X,top, X+4,Y, X-4,Y]);
      poly(T.treeL+(h%2 ? 'bf' : '90'), [X,top, X,Y-2, X-4,Y-1, X-2,Y-4, X-3,Y-4]);
      poly(T.tree, [X,top+2, X+3,Y-1, X,Y-2]);
    } else {
      if (x > 0 && rows[y][x-1] === 'M' && (x+y)%2 !== 0) continue;
      if (y%2 === 0 && rows[y+1] && rows[y+1][x] === 'M' && rows[y-1] && rows[y-1][x] === 'M') continue;
      var a = rows[y][x+1] === 'M' ? 8 : 4;
      var b = rows[y-1] && rows[y-1][x] === 'M' && (a === 4 || rows[y-1][x+1] === 'M') ? 11+h%4 : 6;
      X += a-4; if (b > 6) Y -= h%2;
      poly('#111325', [X-a,Y, X,Y-b-1, X+a,Y]);
      poly(T.rockD, [X-a+1,Y-1, X,Y-b, X+a-1,Y-1]);
      poly(T.rockL+'d0', [X-a+1,Y-1, X,Y-b, X-2,Y-b/2, X,Y-b/2, X-1,Y-2]);
      if (b > 7 && (snow || h%3 === 1)) poly(T.snow+'b0', [X-a*.5,Y-b*.5, X,Y-b, X+a*.5,Y-b*.5, X+1,Y-b*.6, X-1,Y-b*.45, X-2,Y-b*.6]);
    }
  }
  // 가장자리만 눌러 무리와 입구의 작은 표식이 밝게 남도록 한다.
  var shade = g.createRadialGradient(c.width/2, c.height/2, 0, c.width/2, c.height/2, Math.hypot(c.width,c.height)/2);
  shade.addColorStop(0,'#10192b0a'); shade.addColorStop(.7,'#15152a22'); shade.addColorStop(1,'#080f24a8');
  rect(shade, 0, 0, c.width, c.height);
  last = z; sheet = c; return c;
};
})();
