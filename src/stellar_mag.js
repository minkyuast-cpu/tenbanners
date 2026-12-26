(function (A) {
'use strict';
// 법사. 맞기 직전까지는 당기고, 맞은 뒤에는 여운이 남는 쪽으로 시간을 따로 잰다.
A.register('mag', {
  sejong:       ['script', 'rune',    '#6885ff', '#fff0aa', 0],
  zhugeliang:   ['volley', 'flame',   '#f34d29', '#ffeb79', 0],
  merlin:       ['bloom',  'halo',    '#7561fb', '#aafaff', 0],
  euljimundeok: ['surf',   'tide',    '#2b8ae7', '#a1fffb', 0],
  jeongyakyong: ['fall',   'ward',    '#b97a56', '#ffe4ab', 0],
  newton:       ['fall',   'leaf',    '#ea3856', '#fff59b', 1],
  yoda:         ['corona', 'scale',   '#67cf82', '#eeffbf', 0],
  jeonwoochi:   ['script', 'rune',    '#ef5549', '#fff189', 1],
  curie:        ['corona', 'prism',   '#65db40', '#e5ff75', 1],
  gandalf:      ['corona', 'ward',    '#a5cafa', '#ffffe1', 2],
  byeol:        ['traces', 'star',    '#9b67f4', '#fff69a', 0],
  youngu:       ['surf',   'tide',    '#2885ec', '#d4fbff', 1],
  toru:         ['traces', 'chime',   '#00be97', '#ffdd75', 1],
  elssa:        ['spire',  'spike',   '#5e9dfa', '#e1ffff', 0],
  reed:         ['traces', 'prism',   '#407af5', '#a0fffd', 2],
  magneto:      ['corona', 'blade',   '#c752e2', '#ffd2e8', 3],
  sentry:       ['corona', 'star',    '#ff9b1a', '#ffffaa', 4],
  frieren:      ['volley', 'prism',   '#5abfea', '#ffffef', 2],
  law:          ['traces', 'scale',   '#15a4df', '#dbfffe', 3],
  shoto:        ['spire',  'prism',   '#459dff', '#c8faff', 1],
  megumi:       ['corona', 'claw',    '#6643c3', '#9bf6de', 5],
  jogo:         ['fall',   'flame',   '#e54419', '#ffde66', 2],
  rukia:        ['spire',  'petal',   '#83d4ff', '#fcffff', 2],
  jongin:       ['bloom',  'flame',   '#f53212', '#ffdf59', 1],
  rai:          ['bloom',  'spike',   '#ba0f56', '#ffb196', 2],
  gangrim:      ['script', 'chime',   '#543fa7', '#7dfbd6', 2],
  harry:        ['volley', 'star',    '#80b4ed', '#f5ffff', 3],
  hermione:     ['spire',  'rune',    '#656ed4', '#ffebb3', 3],
  dumbledore:   ['bloom',  'star',    '#fcac4e', '#fffdea', 3],
  wanda:        ['fall',   'prism',   '#da1549', '#ffc0b1', 3],
  jeangrey:     ['bloom',  'feather', '#ff5628', '#fff188', 4],
  endeavor:     ['volley', 'flame',   '#f52e15', '#ffb435', 1],
  zatanna:      ['script', 'feather', '#a955f9', '#fff5fa', 3],
  saruman:      ['spire',  'flame',   '#ea4a17', '#ffde74', 4],
  mcgonagall:   ['spire',  'ward',    '#7b9a94', '#ffedb1', 5],
  denken:       ['surf',   'prism',   '#ca864d', '#fff4cf', 3],
  mera:         ['surf',   'tide',    '#11bfae', '#c1fffc', 2],
  yamamoto:     ['volley', 'blade',   '#ff641c', '#ffffdd', 4],
  jiraiya:      ['surf',   'halo',    '#3575ea', '#acf3ff', 4]
}, function (g, p, f, x, y, D) {
  var v = p.v, ink = p.hue, lit = p.light, sat = D.sat;
  var PI = Math.PI, tau = 2 * PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  var wind = sat(f / p.hit), tail = sat((f - p.hit) / (1 - p.hit));
  var pull = wind * wind, out = tail * (2 - tail), lift = sin(PI * tail);
  var impact = sat(5 * wind - 4) * (1 - out);
  var i, n, a, b, r, t, k, h, u, w, xx, yy, sx, sy, dx, dy, side, col, hot;
  function piece(px, py, size, angle, opacity, model, mid, light) {
    D.gem(g, model || p.model, px, py, size, angle, f + angle / tau,
      mid || ink, light || lit, opacity);
  }
  function ray(ax, ay, bx, by, width, color, opacity) {
    D.line(g, ax, ay, bx, by, width, color, opacity);
  }
  function bend(ax, ay, cx, cy, bx, by, width, color, opacity) {
    g.save();
    g.globalAlpha *= opacity;
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(ax, ay);
    g.quadraticCurveTo(cx, cy, bx, by);
    g.stroke();
    g.restore();
  }
  function ripple(px, py, radius, flat, angle, opacity) {
    g.save();
    g.translate(px, py);
    g.rotate(angle);
    g.scale(1, flat);
    D.ring(g, 0, 0, radius, 1.3, lit, opacity);
    g.restore();
  }

  g.save();
  g.translate(x, y);
  if (p.mode === 'script') {
    // 여섯 줄의 낙하 순서. 종이는 흔들리고, 두 줄의 방울은 맞교차한다.
    for (i = 0; i < 6; i++) {
      side = i % 2 ? 1 : -1;
      k = i - 2.5;
      t = sat((wind - 0.06 * (i * 5 % 6)) / 0.7);
      u = t * t;
      xx = k * (10 + out * 4);
      yy = -36 + u * (42 - abs(k) * 3);
      dx = 0;
      if (v === 0) {
        yy -= lift * (13 - k * 3);
        dx = 2 * sin(i + f * 5);
      } else if (v === 1) {
        dx = 6 * sin(t * tau + i) * (1 - u);
        yy -= 22 * out;
        xx += side * (6 * lift + 3 * u);
      } else if (v === 2) {
        xx = side * (30 - 40 * u - 9 * out);
        yy = (-25 + 11 * (i - i % 2)) * (1 - 0.6 * out);
        dx = side * 9 * (1 - u);
      } else {
        xx *= 0.4 + 0.45 * t + 0.15 * out;
        yy = 9 - (30 + 6 * side) * t - 9 * out + 3 * sin(f * 9 + i);
        dx = 5 * cos(5 * t + i);
      }
      sx = xx - (v === 2 ? -side * 12 : dx);
      sy = yy + (v === 3 ? 11 : v === 2 ? 0 : -10);
      ray(sx, sy, xx + dx, yy, 2, ink, 0.55);
      ray(sx, sy, xx + dx, yy, 0.65, lit, 0.85);
      D.spark(g, sx, sy, 1.5 + u, lit, 0.7);
      piece(xx + dx, yy, 4 + impact, dx * 0.09 + (v === 1 ? side * out * 2 : 0), 0.9);
    }
    ripple(0, 5, 8 + 20 * wind + out * 10, 0.32, 0, 0.6);
    if (v === 2) ray(-18, -19, 18, 15, 1.2, lit, impact);
    if (v === 1) D.ring(g, 0, 0, 8 + 26 * out, 2, ink, impact);
  } else if (p.mode === 'fall') {
    // 중력이 뒤집힐 때만 파편부터 솟는다. 낙하 뒤에는 파편이 포물선으로 흩어진다.
    var reverse = v === 3, meteor = v === 2;
    n = meteor ? 3 : 6;
    for (i = 0; i < n; i++) {
      side = i % 2 ? 1 : -1;
      a = i * tau / n + (v === 1 ? 3 * wind : 0.4);
      r = 34 - 25 * pull + 27 * out;
      xx = cos(a) * r;
      yy = sin(a) * 0.55 * r + 5 - lift * (12 + 4 * (i % 3));
      if (meteor) {
        t = sat((wind - 0.2 - i * 0.081) / 0.269);
        xx = (i - 1) * (12 + out * 16) + 12 * (1 - t);
        yy = -36 + 42 * t * t - lift * (8 + i * 6);
      } else if (reverse) {
        xx = cos(a) * (22 + 7 * sin(i + 4 * wind) + 7 * out);
        yy = sin(a) * 12 + 7 - wind * (15 + i * 3) + 29 * tail * tail;
      } else if (v === 0) {
        xx = (i - 2.5) * (11 - 6 * pull + 8 * out);
        yy = 5 - 5 * sin(i + 4 * wind) * (1 - pull) - 12 * lift;
      }
      sx = xx + (meteor ? 4 : cos(a) * 6 * (1 - out));
      sy = yy + (meteor ? -10 : reverse ? 8 : 3);
      ray(sx, sy, xx, yy, 1.4, lit, 0.64);
      piece(xx, yy, 3 + wind, a + tail * 3, 0.84, v === 0 ? 'ward' : 'prism');
      D.spark(g, sx, sy, 2, lit, 0.75);
    }
    t = sat((wind - 0.37) / 0.63);
    xx = meteor ? (1 - t * t) * -16 : v === 1 ? 9 * sin(PI * t) : 0;
    yy = -34 + 33 * t * t - 6 * lift;
    if (reverse) yy = 4 - 16 * sin(wind * PI) - 20 * out;
    D.glow(g, xx, yy, 13 + impact * 5, ink, 0.55);
    if (meteor) bend(-21, -42, xx - 8, yy - 7, xx, yy, 4, lit, 0.5 * (1 - out));
    if (v === 1) ripple(0, 0, r, 0.55, 0, 0.6);
    if (v === 0) ray(-18, 8, 18, 8, 2, lit, 0.6 * pull);
    piece(xx, yy, 8 + 3 * wind - 4 * out, (v === 0 ? 0 : 3 * wind), 0.88 - 0.65 * out);
    ripple(0, 6, 4 + out * 36, 0.42, 0, impact);
  } else if (p.mode === 'corona') {
    // 반사막, 독의 궤도, 보호막, 자력선, 작은 해, 그림자의 소용돌이.
    n = v === 3 ? 4 : 6;
    r = 31 - (v === 4 ? 26 : v === 2 ? 9 : 17) * pull + (v === 2 ? 10 : v === 4 ? 31 : 21) * out;
    for (i = 0; i < n; i++) {
      side = i % 2 ? 1 : -1;
      a = tau * i / n + (v === 2 ? 0.25 * wind : v === 5 ? -6 * f : 3 * f);
      h = v === 1 ? 0.46 : v === 5 ? 0.62 : 0.85;
      b = a - 0.95 * (v === 5 ? -1 : 1);
      sx = r * cos(b);
      sy = r * h * sin(b);
      xx = r * cos(a);
      yy = r * h * sin(a);
      if (v === 3) {
        xx = side * (i < 2 ? r : r * 0.6);
        yy = (i < 2 ? 1 : -1) * (12 + 9 * sin(3 * PI * wind));
        bend(-9, 0, xx * 1.65, yy * 2, 9, 0, 1.3, side > 0 ? lit : ink, 0.64);
        a = side * PI / 2 + f * tau;
      } else {
        if (v === 1) yy -= 12 * sin(i * 2 + f * tau);
        if (v === 0) { sx *= 1.2; sy *= 1.2; }
        if (v === 5) sy -= 16 * pull;
        bend(sx, sy, r * 1.15 * cos((a + b) / 2), h * r * 1.15 * sin((a + b) / 2),
          xx, yy, v === 5 ? 3 : 1.5, ink, 0.7);
        D.spark(g, sx, sy, 2, lit, 0.75);
      }
      if (v === 4 || v === 2) ray(xx, yy, xx * 0.5, yy * 0.5, 1.2, lit, 0.6 * pull);
      piece(xx, yy, 4 + (v === 2 ? 2 : impact), v === 2 ? 0 : a, 0.92);
    }
    ripple(0, 0, r, v === 1 ? 0.46 : 0.85, v === 3 ? 0.9 : 0, 0.52);
    if (v === 1 || v === 2) ripple(0, 0, r, 0.46, 1.05, 0.53);
    if (v === 0 || v === 2) D.ring(g, 0, 0, 9 + out * 31, 1.5, lit, impact);
    D.glow(g, 0, 0, 19, ink, v === 1 ? 0.56 : impact * 0.62);
  } else if (p.mode === 'surf') {
    // 水. 물결 마루를 이어 물보라를 만들고 바람은 아래에서 좁아지게 감는다.
    for (i = 0; i < 6; i++) {
      side = i % 2 ? 1 : -1;
      k = i - 2.5;
      a = i * PI / 3 + f * 5;
      r = 35 - 24 * pull + 26 * out;
      sx = cos(a - 1.2) * r;
      sy = sin(a - 1.2) * r * 0.58;
      xx = cos(a) * r;
      yy = sin(a) * r * 0.58;
      dx = 0;
      dy = -16 - lift * 19;
      if (v === 0) {
        dx = -side * 26 * (1 - out);
        xx += 10 * out;
      } else if (v === 1) {
        sx = k * 11 - 8;
        sy = 9 + 3 * cos(i + f * 8);
        xx = k * 10 + 8 * out;
        yy = 7 - (32 - abs(k) * 6) * sin(PI * wind) - 11 * lift;
        dx = xx - 14;
        dy = yy - 12;
      } else if (v === 2) {
        sx = k * 9;
        sy = 7;
        xx = k * (10 - 5 * pull + 6 * out);
        yy = 4 - (32 - abs(k) * 6) * (pull - out) - 12 * out;
        dx = sx + side * 6;
        dy = yy;
      } else if (v === 3) {
        r = (30 - i * 4) * (1 - pull * 0.65) + 8 * out;
        xx = r * cos(a + f * 6) + out * 22;
        yy = 6 * i - 27 + 14 * pull + 4 * sin(a);
        sx = -r;
        sy = yy - 4;
        dx = r * 1.5;
        dy = yy + 12 * side;
      } else {
        sx = side * 26;
        sy = -12;
        xx = side * (24 - 18 * pull + out * 15) + cos(a) * 10;
        yy = sin(a) * 16;
        dx = -side * 12;
        dy = 24 * cos(a);
      }
      bend(sx, sy, dx, dy, xx, yy, 2.6, ink, 0.66);
      bend(sx, sy, dx, dy - 3, xx, yy, 0.9, lit, 0.89);
      piece(xx, yy, 4 + impact, Math.atan2(yy - dy, xx - dx), 0.87, v === 2 && tail > 0.28 ? 'ward' : p.model);
      D.spark(g, xx + side * 3, yy - 5, 2.4, lit, 0.72);
    }
    ripple(0, 6, 7 + 9 * wind + 21 * out, 0.35, 0, 0.8);
    if (v === 4) {
      ripple(-23, -9, 4 + pull * 9, 0.45, 1.3, 0.7);
      ripple(23, -9, 4 + pull * 9, 0.45, -1.3, 0.7);
    }
  } else if (p.mode === 'volley') {
    // 연타의 박자에 맞춰 끝이 먼저 지나가고 꼬리가 따라 꺾인다.
    var beats = v === 0 ? [0.36, 0.48, 0.60, 0.72, 1] :
      v === 1 ? [0.44, 0.52, 0.59, 0.67, 1] :
      v === 2 ? [0.37, 0.43, 0.49, 0.55, 0.61, 0.67] :
      v === 3 ? [0.41, 0.49, 0.57, 0.65, 0.73] : [1, 1, 1, 1, 1];
    n = beats.length;
    g.save();
    g.rotate(v === 4 ? -0.21 : p.angle);
    for (i = 0; i < n; i++) {
      side = i % 2 ? 1 : -1;
      k = i - (n - 1) / 2;
      t = sat(1 + (wind - beats[i]) / (v === 4 ? 0.85 : 0.33));
      u = sat((wind - beats[i]) * 2 + out);
      h = v === 4 ? 28 : v === 3 ? 18 : v === 0 ? 9 : v === 2 ? 7 : 4;
      sx = v === 4 ? k * 14 : -32 - 4 * cos(i);
      sy = v === 4 ? side * h : v === 3 ? side * h : k * h;
      dx = v === 0 ? -12 : sx / 2;
      dy = v === 0 ? side * 30 : v === 3 ? side * -21 : sy * 0.7;
      xx = sx * (1 - t) * (1 - t) + 2 * dx * t * (1 - t) + u * 34;
      yy = sy * (1 - t) * (1 - t) + 2 * dy * t * (1 - t) + k * u * 6;
      w = (1 - 0.8 * u) * (0.5 + 0.5 * t);
      bend(sx, sy, dx, dy, xx, yy, v === 1 ? 3.8 : 2, ink, 0.6 * w);
      bend(sx, sy - 1, dx, dy - 1, xx, yy, 0.8, lit, 0.96 * w);
      D.spark(g, xx, yy, 2 + 2 * t, lit, w);
      piece(xx, yy, 4 + t, v === 4 ? 1.5 * (1 - t) : -0.03 * sy, w,
        v === 4 && i !== 2 ? 'flame' : p.model);
    }
    ray(-39, 0, 39, 0, 3, lit, impact * 0.77);
    g.restore();
    if (v === 2) {
      ray(0, -44, 0, 3, 4, ink, impact);
      ray(0, -44, 0, 3, 1.5, lit, impact);
      piece(0, -32 + 20 * pull, 6, PI / 2, wind * (1 - tail));
    }
    if (v === 3) D.ring(g, 0, 0, 10 + 27 * out, 1.3, lit, impact);
  } else if (p.mode === 'spire') {
    // 얼음 처마, 열기, 흩날리는 눈, 결박, 지열, 여섯 칸의 방벽.
    var fire = v === 1 && tail > 0;
    for (i = 0; i < 6; i++) {
      k = i - 2.5;
      side = k > 0 ? 1 : -1;
      t = sat(wind * 1.5 - (v === 4 ? i * 0.1 : abs(k) * 0.17));
      h = (37 - abs(k) * 6) * t * (1 - tail * 0.65);
      sx = k * 9;
      sy = 9;
      xx = sx + k * (2 + 2 * out);
      yy = sy - h;
      if (v === 1) {
        xx = sx + 6 * side * out;
        yy -= lift * 15;
      } else if (v === 2) {
        xx += 4 * sin(i + 6 * f);
        yy = -35 + wind * (25 + 6 * side) - 18 * lift;
        sy = yy + 11;
      } else if (v === 3) {
        sx = k * (13 - 7 * pull);
        xx = sx + side * 2;
        yy = 9 - t * 29;
      } else if (v === 4) {
        sy += 5 * sin(i * 3);
        xx += 4 * cos(8 * f + i);
        yy = sy - h * pull - 11 * lift;
      } else if (v === 5) {
        xx = sx;
        yy = -29 + 20 * wind + 15 * out - abs(sin(f * 14 + i * PI / 2)) * 3;
        sy = yy + 12;
      }
      col = fire ? '#ff5a26' : ink;
      hot = fire ? '#ffed91' : lit;
      ray(sx - 3, sy, xx, yy, 2.4, col, 0.72);
      ray(sx + 3, sy, xx, yy, 1, hot, 0.93);
      ray(sx - 3, sy, sx + 3, sy, 1.1, hot, 0.7);
      D.spark(g, xx, yy - 5, 1.8 + impact, hot, 0.73);
      piece(xx, yy, 4.5 + 1.3 * t, v === 5 || v === 3 ? 0 : -PI / 2 + k * 0.17, 0.92, fire ? 'flame' : p.model, col, hot);
    }
    if (v === 3) {
      ray(-18, -12, 18, 5, 1, lit, pull);
      ray(18, -12, -18, 5, 1, lit, pull);
    }
    if (v === 4) D.glow(g, 0, 7, 22, ink, 0.65 * pull);
    ripple(0, 9, 12 + pull * 15 + 11 * out, 0.28, 0, 0.8);
  } else if (p.mode === 'traces') {
    // 별자리의 점을 잇고, 시간은 회전하고, 격자는 접히고, 마주 본 두 점은 자리를 바꾼다.
    var lastX, lastY;
    for (i = 0; i < 6; i++) {
      side = i % 2 ? 1 : -1;
      a = i * PI / 3 + wind * 0.53;
      r = 30 - pull * 11 + 13 * out;
      if (v === 0) {
        xx = (i - 2.5) * (12 - 5 * pull + 6 * out);
        yy = 14 * sin(i * 2 + wind * 1.5) - i * 3 + 2;
        if (i > 0) ray(lastX, lastY, xx, yy, 1.25, lit, sat(2.5 * wind - i * 0.24));
      } else if (v === 1) {
        b = a + side * (4 * wind - 3 * out);
        xx = r * cos(b);
        yy = r * sin(b);
        ray(xx * 0.8, yy * 0.8, xx * 1.2, yy * 1.2, 1.5, lit, 0.83);
        if (i < 2) ray(0, 0, xx, yy, 1, ink, 0.85);
      } else if (v === 2) {
        k = ((i % 3) - 1) * (r - 8);
        xx = i < 3 ? k : r;
        yy = i < 3 ? -r : k;
        sx = i < 3 ? k : -r;
        sy = i < 3 ? r : k;
        ray(sx, sy, xx, yy, 1, ink, 0.9);
        D.spark(g, sx, sy, 2.6, lit, 0.9);
      } else {
        a += PI * (wind * wind * (3 - 2 * wind));
        xx = r * cos(a);
        yy = r * sin(a) * 0.75;
        bend(-xx, -yy, -yy * 1.3, xx * 1.3, xx, yy, 1.2, ink, 0.8);
      }
      lastX = xx;
      lastY = yy;
      D.spark(g, xx, yy, 3 + impact * 3, lit, 0.94);
      piece(xx, yy, 3.4 + 1.3 * sin(PI * wind) + impact, a, 0.83);
    }
    if (v === 1 || v === 3) {
      ripple(0, 0, r, v === 1 ? 1 : 0.75, 0, 0.77);
      ripple(0, 0, r + 5, 0.34, f * PI, 0.58);
    }
    if (v === 2) ray(-r, r, r, -r, 0.9, lit, pull);
    D.ring(g, 0, 0, 5 + out * 28, 1.2, lit, impact);
  } else if (p.mode === 'bloom') {
    // 두 갈래 빛은 양옆으로 튀고 불길은 위로 퍼진다. 중압은 반대로 바닥에 붙는다.
    for (i = 0; i < 6; i++) {
      side = i % 2 ? 1 : -1;
      k = Math.floor(i / 2);
      a = 0.45 + k * 0.86;
      r = 28 - 20 * pull + (29 - k * 3) * out;
      xx = side * r * sin(a);
      yy = -r * cos(a);
      dx = side * (22 - 6 * k);
      dy = -33 + 14 * k;
      if (v === 0 || v === 4) {
        xx = side * r;
        yy = (k - 1) * (v === 0 ? 7 : 11) - 13 * lift;
        dy -= v === 4 ? 9 : 0;
        dx += side * sin(wind * PI) * 8;
      } else if (v === 1) {
        xx = side * (8 + k * 7) * (1 - 0.45 * pull + 0.32 * out);
        yy = -r + k * 7;
        dx = side * (9 + 8 * sin(f * 8 + k));
        dy = -32;
      } else if (v === 2) {
        xx = side * (12 + 9 * k);
        yy = -29 + (33 - k * 4) * pull + 8 * out;
        dx = side * (20 + 8 * k);
        dy = -20 + 5 * k;
      } else {
        dx = side * (33 - 9 * k);
        dy = -24 + 22 * k;
      }
      bend(0, -4, dx, dy, xx, yy, 2.7, ink, 0.64);
      bend(0, -5, dx - side * 3, dy, xx, yy, 0.9, lit, 0.91);
      piece(xx, yy, 4.6 + impact, v === 2 ? PI / 2 : Math.atan2(yy - dy, xx - dx), 0.88);
      D.spark(g, xx + side * 4, yy - 3, 2, lit, 0.7);
      if (k === 0 && (v === 0 || v === 4)) D.ring(g, xx, yy + 7, 3 + 9 * out, 1, lit, lift);
    }
    D.glow(g, 0, -5, 13 + 11 * impact, ink, 0.4 + 0.26 * impact);
    ripple(0, v === 2 ? 9 : -4, 6 + 30 * out, v === 2 ? 0.22 : 0.94, 0, impact);
  }
  g.restore();
});

})(DS.stellar);
