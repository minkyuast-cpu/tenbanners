(function (A) {
'use strict';
// 비병. 비행 궤적은 시전 방향을 따르고, 낙하와 상승 기류는 화면의 높이를 따른다.
A.register('fly', {
  davinci:       ['drop',   'flame',   '#ff682c', '#ffed87', 0],
  icarus:        ['nova',   'flame',   '#ff4a15', '#ffed5e', 0],
  honggildong:   ['wheel',  'blade',   '#10be9d', '#fff0a0', 0],
  daenerys:      ['jet',    'flame',   '#ff381b', '#ffcd5f', 0],
  peterpan:      ['lift',   'leaf',    '#73d92c', '#fffb91', 0],
  thor:          ['bolt',   'prism',   '#2998ff', '#fffacf', 0],
  jeongpyeonggu: ['drop',   'scale',   '#ca8042', '#fff3bc', 1],
  seonnyeo:      ['lift',   'feather', '#c678ff', '#b3fffb', 1],
  aladdin:       ['jet',    'chime',   '#8062ff', '#ffe777', 1],
  earhart:       ['jet',    'feather', '#ed1747', '#ffd3aa', 2],
  narae:         ['moon',   'petal',   '#7567e9', '#a4faff', 0],
  ribawi:        ['wheel',  'blade',   '#6d98bf', '#ebffff', 1],
  toni:          ['jet',    'prism',   '#17bfff', '#fff8c3', 3],
  sera:          ['moon',   'halo',    '#fb59bf', '#fff4a5', 1],
  sam:           ['land',   'ward',    '#ff4153', '#c2edff', 0],
  joaquin:       ['land',   'feather', '#219899', '#edff90', 1],
  johnny:        ['nova',   'flame',   '#ff6f15', '#fffcc2', 1],
  vegeta:        ['jet',    'spike',   '#ffbb17', '#fffde2', 4],
  frieza:        ['drop',   'star',    '#ff2052', '#ffec74', 2],
  ochako:        ['drop',   'prism',   '#fc649b', '#ffe2e3', 3],
  mikasa:        ['drop',   'blade',   '#ad254f', '#dafcff', 4],
  hitsugaya:     ['wheel',  'spike',   '#40c6ff', '#ecffff', 2],
  mustang:       ['nova',   'flame',   '#e7301a', '#ffdd63', 2],
  pororo:        ['land',   'tide',    '#238aff', '#fff791', 2],
  douner:        ['moon',   'chime',   '#ff7338', '#afffe8', 2],
  beru:          ['lift',   'claw',    '#7350e8', '#80ffd0', 2],
  superman:      ['land',   'flame',   '#ff2e23', '#ffdd72', 3],
  buzz:          ['land',   'halo',    '#944def', '#baff6b', 4],
  tinker:        ['lift',   'star',    '#b7dd2d', '#fffeae', 3],
  carol:         ['nova',   'star',    '#ff8034', '#d5fbff', 3],
  storm:         ['bolt',   'halo',    '#8671ff', '#f4ffff', 1],
  kara:          ['land',   'scale',   '#3075ea', '#ffef8b', 5],
  marco:         ['lift',   'flame',   '#09bdf3', '#ffdf6a', 4],
  boba:          ['jet',    'arrow',   '#fb4c2a', '#fff69e', 5],
  tatsumaki:     ['wheel',  'scale',   '#18d292', '#baff85', 3],
  hange:         ['wheel',  'spike',   '#f1931a', '#c9faff', 4],
  kaitokid:      ['moon',   'rune',    '#518af8', '#fffedf', 3],
  gohan:         ['jet',    'tide',    '#307bff', '#c3ffff', 6],
  ulquiorra:     ['bolt',   'spike',   '#04da8b', '#deffac', 2]
}, function (g, p, f, x, y, D) {
  var v = p.v, C = p.hue, L = p.light, pi = Math.PI, tau = pi * 2;
  var sat = D.sat, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit));
  var burst = q * (2 - q), fade = 1 - q * q, kick = sat(1 - 6 * (1 - t) - 2.7 * q);
  var i, j, s, a, b, r, u, w, h, n, k, z, X, Y, prevX, prevY;
  function gem(xx, yy, size, angle, spin, alpha) {
    D.gem(g, p.model, xx, yy, size, angle, spin, C, L, alpha);
  }
  function curve(x0, y0, cx, cy, x1, y1, width, color, alpha) {
    g.save();
    g.globalAlpha *= alpha;
    g.lineWidth = width;
    g.strokeStyle = color;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx, cy, x1, y1);
    g.stroke();
    g.restore();
  }
  function ripple(xx, yy, size, color, alpha) {
    g.save();
    g.translate(xx, yy);
    g.scale(1, .39);
    D.ring(g, 0, 0, size, 1.7, color, alpha);
    g.restore();
  }
  g.save();
  g.translate(x, y);
  if (kick) D.glow(g, 0, 0, 21, C, .56 * kick);
  if (p.mode === 'drop') {
    // 네 번 떨어진 자리에 잔물결을 남긴다. 떠오른 돌은 따로 매달아 뒀다가 함께 놓는다.
    var first = [.313, .362, .229, 1, .246][v], gap = [.104, .121, .071, 0, .105][v];
    for (i = 0; i < 5; i++) {
      s = i % 2 ? 1 : -1;
      b = i === 4 ? 1 : first + gap * i;
      u = sat(1 + (t - b) / (i === 4 ? .34 : v === 2 ? .13 : .26));
      z = sat((t - b) * (v === 4 ? 5 : 3) + q);
      if (z >= 1) continue;
      j = v === 1 ? 14 * (i - 1.5) : s * (i < 2 ? 21 : 10);
      X = i === 4 ? 0 : j;
      Y = i === 4 ? 2 : 5 * s;
      w = v === 3 ? sat(2 * t - .09 * i) : 1;
      h = Y - (32 + 4 * cos(i * 3)) * (1 - u * u) * w;
      a = sat(1 - abs(t - b) * 5 - q * 2);
      if (v === 2 && i !== 4) {
        D.line(g, -15, -34, X, Y, 2.5, C, .7 * a);
        D.line(g, -15, -34, X, Y, 1, L, a);
      } else if (u > 0 || v === 3 || i === 4) {
        k = i === 4 ? 7 + t * 3 : 4.5;
        r = X + (v === 1 ? -11 * (1 - u) : v === 0 ? 7 * sin(pi * u) : 0);
        D.line(g, r, h - 14 * u, r, h, 2.6, C, .65 * (1 - z));
        D.line(g, r, h - 10 * u, r, h, .85, L, 1 - z);
        if (v === 4 && i === 4) gem(r - 4, h, k, pi / 2, f, 1 - z);
        gem(r + (v === 4 && i === 4 ? 4 : 0) + s * z * 10, h - 9 * sin(pi * z), k * (1 - z * .5),
          pi / 2 + s * z * 2, f + i * .16, 1 - z);
      }
      if (z > 0 && z < 1) {
        ripple(X, Y + 3, 3 + (i === 4 ? 32 : 12) * z * (2 - z), L, 1 - z);
        D.spark(g, X - s * z * 8, Y - 14 * sin(pi * z), 4, L, 1 - z);
      }
    }
  } else if (p.mode === 'lift') {
    // 바깥쪽부터 차례로 펼쳐지며 깃 끝의 빛이 위로 떨어져 나간다.
    n = [5, 6, 4, 3, 6][v];
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      j = Math.floor(i / 2);
      u = sat((t - j * .14) * 1.43);
      k = sin(u * pi / 2);
      a = t * tau * (v === 3 ? 1.35 : .58) + i * tau / n;
      X = s * (6 + (27 - j * 6) * k + 3 * burst);
      Y = 10 - (32 - j * 8) * u * u - 12 * burst;
      if (v === 0 || v === 3) {
        X = (11 + 19 * k) * cos(a + burst);
        Y = 10 + 8 * sin(a + burst) - 23 * t - 20 * burst;
      }
      if (v === 2) X *= 1 - .55 * k + .42 * burst;
      h = [19, 16, -24, 8, 24][v] - j * 5;
      curve(0, 7, X * .83, h, X, Y, 2.8, C, .68 * fade);
      curve(0, 6, X * .9, h - 3, X, Y, 1, L, .95 * fade);
      gem(X, Y, 4 + k * 2.6, Math.atan2(Y - h, X * .35), f + i / n, fade);
      D.spark(g, X * .8 + 3 * sin(8 * f + i), Y + 7 - 12 * burst, 2.7 + kick, L, fade);
    }
    ripple(0, 8 - burst * 17, 7 + 19 * t + 8 * burst, L, .8 * fade);
  } else if (p.mode === 'jet') {
    // 바람을 가르는 세 갈래, 한 줄기로 모이는 광선, 앞선 탄을 따라붙는 탄을 나눈다.
    g.rotate(p.angle);
    h = Math.max(31, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
    n = [3, 3, 3, 1, 5, 3, 2][v];
    w = [8, 16, 9, 0, 7, 5, 12][v];
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      b = v === 2 || v === 5 ? (1 + 2.5 * i) / 6 : v === 6 ? .3 + .7 * i : 1;
      u = sat(1 + (t - b) / (v === 4 ? .43 : .7));
      z = sat((t - b) * 1.95 + burst);
      X = -h * (1 - u * u) + z * 34;
      Y = j * w * (1 - u + z);
      if (v === 1 || v === 0) Y += (v === 1 ? 12 : 6) * sin(u * tau + i * pi) * sin(u * pi);
      k = v === 3 || v === 6 ? 6 : 2.6;
      curve(-h * (1 - z), j * w * (1 - z), X - 14, Y - 6 * j, X, Y, k, C, .72 * (1 - z * z));
      D.line(g, X - 15, Y - 3 * j, X, Y, 1.2, L, 1 - z * z);
      gem(X, Y, 4 + k + u, Math.atan2(j * 3, 15), f + i / n, (1 - z * z) * (1 - .62 * kick));
      D.spark(g, X - 8, Y + 4 * sin(i + f * 17), 3, L, 1 - z);
    }
    for (s = -1; s <= 1; s += 2) {
      k = 7 + 15 * burst + 5 * kick;
      X = (v === 3 ? -20 : -9) + 26 * burst;
      curve(X - 12, s * k, X + 10, s * k * .65, X + 6, 0, 1.6, L, fade);
      D.spark(g, X - 12, s * k, 3, L, fade);
    }
  } else if (p.mode === 'bolt') {
    // 번개가 휘어 날아갈 때는 마디를 잇고, 닿을 때에는 갈래마다 다른 방향으로 튕긴다.
    if (v !== 1) g.rotate(p.angle - (v === 2 ? .36 * (1 - t) : 0));
    else g.rotate(pi / 2);
    h = v === 1 ? 38 : Math.max(35, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
    u = v === 0 ? t : sat((t - .27) / .73);
    X = -h * (1 - u * u);
    Y = v === 0 ? -17 * sin(t * pi) : 0;
    prevX = -h;
    prevY = 0;
    for (i = 1; i <= 6; i++) {
      j = i / 6;
      a = -h + (X + h) * j;
      b = Y * j + sin(pi * j) * (i % 2 ? 1 : -1) * (6 + 3 * sin(i + 21 * f));
      D.line(g, prevX, prevY, a, b, 3.3, C, .75 * (1 - burst));
      D.line(g, prevX, prevY, a, b, 1, L, 1 - burst);
      prevX = a;
      prevY = b;
    }
    gem(X + 12 * burst, Y, 9, v === 0 ? tau * t : 0, f, 1 - burst);
    n = v === 2 ? 4 : 6;
    for (i = 0; i < n; i++) {
      a = tau * i / n + (v === 1 ? 4 * t : .55 * t);
      r = 8 + (1 - t) * 19 + (33 - 8 * (i % 2)) * burst;
      X = r * cos(a);
      Y = r * sin(a);
      D.line(g, X * .5, Y * .5, X - 6 * sin(a), Y + 6 * cos(a), 1.6, C, fade);
      D.line(g, X - 6 * sin(a), Y + 6 * cos(a), X, Y, 1, L, fade);
      if (i % 2) gem(X, Y, 4, a, f, fade);
      else D.spark(g, X, Y, 3 + kick, L, fade);
    }
  } else if (p.mode === 'wheel') {
    // 휘감던 호가 마지막 박자에 안으로 접힌다. 얼음은 꽃처럼, 돌은 양옆에서 솟는다.
    n = [8, 2, 6, 6, 4][v];
    u = sat((t - .64) / .36);
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      j = i / n;
      a = tau * (j + [1, 2.25, 1.4, 1.7, .6][v] * (t - 1) + burst * .16);
      r = 23 - 15 * u * u + (v === 2 ? 20 : 27) * burst;
      X = r * cos(a);
      Y = r * sin(a);
      if (v === 3) {
        X += (s * r - X) * u;
        Y = (1 - u) * (Y * .4 - 23 * j) + u * (Math.floor(i / 2) - 1) * 11;
      }
      if (v === 4) {
        k = sat((t - .26 - i * .103) * 6 + 1);
        X = s * (30 - 21 * k + 21 * burst);
        Y = (i < 2 ? -1 : 1) * (25 - 16 * k + 12 * burst);
      }
      b = v === 1 ? 1.55 : .78;
      curve(r * cos(a - b), r * sin(a - b), X + 10 * sin(a), Y - 10 * cos(a), X, Y, 2.1, C, .83 * fade);
      if (v === 1) D.line(g, s * 31, -24, X, Y, .9, L, fade);
      if (q || v === 4) D.line(g, X * .34, Y * .34, X, Y, 1, L, fade);
      if (n === 8 && i % 2) D.spark(g, X, Y, 5, L, fade);
      else gem(X, Y, (v === 3 ? 8 : 6) + kick, Math.atan2(Y, X) + pi * (1 - burst), f + j, fade);
    }
  } else if (p.mode === 'moon') {
    // 머리 위에 떠오른 달 아래로 빛줄기가 교차한다. 끝에 흩날리는 방향도 다르다.
    h = -14 - 12 * t - 6 * burst;
    r = 6 + 5 * t + 3 * kick;
    D.glow(g, 0, h, 19, L, .35 * fade);
    D.ring(g, 0, h, r, 1.6, L, fade);
    curve(0, h - r, -r * (v === 1 ? 2 : .78), h, 0, h + r, 2.5, C, fade);
    for (i = 0; i < 4; i++) {
      s = i % 2 ? 1 : -1;
      j = i < 2 ? -1 : 1;
      b = v === 1 || v === 3 ? .27 + .1 * i : .3 + .16 * i;
      u = sat((t - b) * 3.7 + .5);
      w = sin(pi * u);
      X = s * (22 * cos(pi * u) - 12 * burst);
      Y = (1 - u) * h + j * (9 + 10 * w) + [10, 22, 15 * j, -24][v] * burst;
      curve(-X, h, X * .3, Y + j * 16, X, Y, 1.6, C, .88 * fade);
      curve(0, h, X, Y - j * 8, X, Y, .9, L, fade);
      gem(X, Y, 5 + 2 * w, f * tau * s, u + burst, fade);
      D.spark(g, X * .7, Y + 4 * cos(i + 16 * f), 3, L, fade);
    }
  } else if (p.mode === 'nova') {
    // 한 점에 모인 불씨가 큰 불꽃과 작은 불똥으로 갈라진다.
    n = [6, 4, 4, 5][v];
    h = v === 0 ? -34 * (1 - t * t) : 0;
    for (i = 0; i < n; i++) {
      j = i / n;
      u = v === 2 ? sat((t - .28 - .094 * i) * 7 + 1) : t;
      a = tau * (j + [0, 1.2, .125, -.55][v] * u + .13 * burst);
      r = 6 + (v === 0 ? 9 : 22) * (1 - u * u * u) + 30 * burst;
      X = r * cos(a);
      Y = h + r * sin(a) * (v === 2 ? .62 : 1);
      curve(X * .28, h + (Y - h) * .28, X + 8 * sin(a), Y - 8 * cos(a), X, Y, 3.1, C, .68 * fade);
      D.line(g, X * .61, h * .39 + Y * .61, X, Y, 1, L, fade);
      gem(X, Y, 5 + kick, a, f + j, fade);
      D.spark(g, X * .85 - 8 * sin(a), Y + 8 * cos(a), 2.5 + kick, L, fade);
    }
    D.ring(g, 0, h, 12 + 4 * sin(t * pi) + 27 * burst, 1 + kick, L, fade);
  } else if (p.mode === 'land') {
    // 착지 직전 낙하하는 두 기류를 지면에서 옆으로 꺾고, 파편은 포물선으로 튕긴다.
    u = t * t * t;
    h = -34 + u * 35;
    w = [24, 30, 15, 9, 21, 12][v];
    for (s = -1; s <= 1; s += 2) {
      X = s * (w * (1 - u) + 5 + 31 * burst);
      Y = h + burst * (v === 1 ? -23 : 6);
      curve(s * w, -35, s * 4, Y - 18, X, Y, 3, C, .72 * fade);
      curve(s * (w + 3), -33, s * 6, Y - 13, X, Y, 1, L, fade);
      gem(X, Y, 7, pi / 2 - s * burst * 1.6, f, fade);
    }
    ripple(0, 7, 7 + 22 * (1 - u) + 33 * burst, L, fade);
    ripple(0, 7, 4 + 14 * (1 - u) + 26 * burst, C, fade);
    for (i = 0; i < 8; i++) {
      a = i * pi / 4 + t * (v === 4 ? 2.4 : .4);
      r = 8 + 18 * (1 - u) + 26 * burst;
      X = r * cos(a);
      Y = 7 + r * .39 * sin(a) - [12, 17, 24, 16, 14, 22][v] * sin(pi * q) * (.6 + .4 * (i % 2));
      D.line(g, X * .74, 7 + (Y - 7) * .6, X, Y, 1.4, C, fade);
      if (i % 2) gem(X, Y, 4 + 2 * kick, a + q * pi, f + i / 8, fade);
      else D.spark(g, X, Y, 3.6, L, fade);
    }
  }
  g.restore();
});

})(DS.stellar);
