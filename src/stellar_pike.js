(function (A) {
'use strict';
// 창병. 날끝이 닿을 때를 기준으로 찌르기와 여진의 시간을 따로 잡는다.
A.register('pike', {
  guanyu:     ['coil',    'blade',   '#00c47c', '#fff291', 0],
  zhaoyun:    ['wedge',   'spike',   '#43aaff', '#f3ffff', 0],
  leonidas:   ['curtain', 'ward',    '#fc6122', '#ffed8a', 0],
  zhangfei:   ['echo',    'spike',   '#4095fb', '#bfffff', 0],
  xiangyu:    ['echo',    'flame',   '#f52a28', '#ffd15b', 1],
  achilles:   ['thrust',  'spike',   '#ff940b', '#fffcc5', 0],
  gwonyul:    ['fault',   'prism',   '#cb7533', '#fff1a7', 0],
  hector:     ['curtain', 'scale',   '#16bfcb', '#fffdcc', 1],
  lancelot:   ['wedge',   'blade',   '#21c893', '#daff96', 1],
  spartacus:  ['fault',   'feather', '#16a4bd', '#eaffee', 1],
  baram:      ['thrust',  'leaf',    '#53ce74', '#eeffb7', 1],
  tanjiru:    ['rake',    'claw',    '#52a3db', '#dfffff', 0],
  rokki:      ['triad',   'prism',   '#1dc89e', '#fff165', 0],
  akua:       ['coil',    'tide',    '#079ffc', '#71ffdd', 1],
  mbaku:      ['fault',   'scale',   '#e58031', '#ffffdf', 2],
  shuri:      ['thrust',  'prism',   '#aa49ff', '#fddeff', 2],
  gambit:     ['rake',    'rune',    '#ff358d', '#ffdedf', 1],
  kaido:      ['rake',    'flame',   '#ee3c14', '#ffda50', 2],
  sabo:       ['rake',    'claw',    '#ff661e', '#ffef89', 3],
  stark:      ['rake',    'blade',   '#ec193a', '#ffe082', 4],
  byakuya:    ['triad',   'petal',   '#ff5ba2', '#fff0f6', 1],
  edward:     ['fault',   'spike',   '#ffb120', '#bdfcff', 3],
  erwin:      ['wedge',   'arrow',   '#25b17b', '#fff59d', 2],
  jinwoo:     ['triad',   'blade',   '#7641fa', '#baaaff', 2],
  bam:        ['coil',    'petal',   '#226dff', '#74fffe', 2],
  hyunsu:     ['echo',    'claw',    '#dc1849', '#ffa879', 2],
  robin:      ['wedge',   'feather', '#d81d40', '#ffef63', 3],
  mando:      ['echo',    'ward',    '#47aec7', '#e5ffff', 3],
  frodo:      ['triad',   'halo',    '#de9b1b', '#fffda1', 3],
  okoye:      ['wedge',   'spike',   '#ed3e22', '#ffdf60', 4],
  oberyn:     ['thrust',  'spike',   '#b2d725', '#fff8aa', 3],
  katakuri:   ['fault',   'chime',   '#bc5694', '#fff4df', 4],
  maul:       ['coil',    'blade',   '#f41236', '#ffe6d2', 3],
  renji:      ['coil',    'scale',   '#ef1933', '#ffefa8', 4],
  orm:        ['coil',    'tide',    '#664dff', '#88ffff', 5],
  endorsi:    ['wedge',   'star',    '#ff7c24', '#fff6be', 5],
  saturn:     ['curtain', 'halo',    '#783ef9', '#f1cfff', 2],
  polnareff:  ['thrust',  'blade',   '#78adff', '#ffffff', 4],
  nightking:  ['triad',   'spike',   '#2f6bdc', '#b0fdff', 4]
}, function (g, p, f, x, y, D) {
  var m = p.mode, v = p.v, c = p.hue, l = p.light;
  var pi = Math.PI, tau = 2 * pi, sin = Math.sin, cos = Math.cos, abs = Math.abs, sat = D.sat;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit)), out = q * (2 - q);
  var fade = 1 - q * q, hit = sat(1 - (1 - t) * 5 - q * 2.4);
  var len = Math.max(33, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
  var i, j, n, a, b, s, r, h, w, u, z, k, X, Y, ox, oy, beats;
  function gem(X, Y, size, angle, turn, alpha) {
    D.gem(g, p.model, X, Y, size, angle, turn, c, l, alpha);
  }
  // 잔상 위에 가는 빛을 한 번 더 그려 작은 화면에서도 방향이 읽히게 한다.
  function trail(X, Y, cx, cy, ex, ey, width, alpha) {
    g.save();
    g.beginPath();
    g.moveTo(X, Y);
    g.quadraticCurveTo(cx, cy, ex, ey);
    g.globalAlpha *= alpha;
    g.lineWidth = width;
    g.strokeStyle = c;
    g.stroke();
    g.strokeStyle = l;
    g.lineWidth = 1;
    g.stroke();
    g.restore();
  }
  function oval(X, Y, radius, ratio, width, color, alpha) {
    g.save();
    g.translate(X, Y);
    g.scale(1, ratio);
    D.ring(g, 0, 0, radius, width, color, alpha);
    g.restore();
  }
  g.save();
  g.translate(x, y);
  if (m === 'thrust' || m === 'wedge' || m === 'coil' || (m === 'rake' && v !== 2)) g.rotate(p.angle);
  if (hit) D.glow(g, 0, 0, 20, c, .47 * hit);

  if (m === 'thrust') {
    // 여섯 갈래의 연타, 세 번 스치는 바람, 두 줄로 합쳐지는 빛.
    beats = v === 1 ? [.4 / 1.35, .56 / 1.35, .72 / 1.35, 1] :
      v === 2 ? [.3 / .86, .5 / .86, 1, 1] : v === 3 ? [.22, .45, .61, .76, 1] :
      v === 4 ? [.2, .31, .48, .59, .81, 1] : [.18, .34, .5, .66, .82, 1];
    n = beats.length;
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      z = t + q * .38 - beats[i];
      u = sat(1 + z / (beats[i] === 1 ? .31 : .21));
      k = sat(z / .35);
      // 뒤따르는 창은 어둡게 대기했다가 하나씩 뽑혀 나간다.
      w = (.32 + u * .68) * (1 - k * k);
      if (!w) continue;
      a = v === 0 ? (i * 2.4 + .55) : v === 4 ? s * (.53 - .095 * i) :
        v === 2 ? s * .39 : v === 3 ? s * (.88 - .2 * i) : s * (.45 - .13 * i);
      r = (v === 0 ? 32 : Math.min(len, 52)) * (1 - u * u) + 5 - 31 * k;
      h = v === 4 ? (i - 2.5) * 2 : v === 2 ? s * 2 : 0;
      X = -cos(a) * r; Y = -sin(a) * r + h;
      b = 7 + 17 * u + 6 * k;
      ox = X - b * cos(a); oy = Y - b * sin(a);
      trail(ox, oy, (X + ox) * .5, (Y + oy) * .5 + (v === 1 ? s * 12 : 0), X, Y,
        beats[i] === 1 ? 4 : 2.6, w * .8);
      gem(X, Y, (beats[i] === 1 ? 8 : 5.2) + 1.3 * u, a, f + i / n, w);
      if (k) D.spark(g, 11 * cos(a), 11 * sin(a) + h, 4 - 2 * k, l, w);
    }
    if (hit || q) {
      oval(0, 0, 8 + 29 * out, v === 0 ? 1 : .67, 2, c, (q ? 1 : hit) * fade);
      D.ring(g, 0, 0, 9 + 16 * out, 1, l, hit);
    }
  } else if (m === 'wedge') {
    // 선두를 따르는 두 날개가 돌파 직후 벌어지거나 안으로 접혀 길을 막는다.
    u = t * (.38 + .62 * t);
    if (v === 0) u += .16 * sin(pi * t) * sin(4 * pi * t);
    if (v === 2) u -= .045 * sin(4 * tau * t) * sin(pi * t);
    X = -len * (1 - u) + (v === 1 ? 6 : 31) * out;
    Y = v === 5 ? -21 * sin(pi * u) : v === 3 ? 10 * sin(tau * u) : 0;
    trail(-len, 0, X - 22, Y * 1.5, X, Y, 3.8, .72 * fade);
    for (i = 0; i < 6; i++) {
      j = (i >> 1) + 1; s = i % 2 ? 1 : -1;
      a = j * (v === 4 ? .13 : .32) + (v === 3 ? sin(tau * t * 2) * .38 : 0);
      if (v === 1) a += 2.6 * out;
      b = v === 2 ? 18 * sat(1 - abs(t - (.26 + .16 * j) / 1.24) * 9) : 0;
      r = j * (v === 4 ? 10 : 8) + 4 * out;
      ox = X - r * cos(a) + b; oy = Y + s * (4 + r * sin(a));
      h = v === 0 ? 10 * sin(pi * u) : v === 5 ? -9 : 0;
      trail(ox - 15, oy + s * 6, ox - 6, oy + h, ox, oy, 2.3, .64 * fade);
      gem(ox, oy, 6.4 - .57 * j, -s * a, f + j * .23, fade);
      D.spark(g, ox - 13, oy + s * 6, 2.3, l, .8 * fade);
    }
    gem(X, Y, 8 + 2 * hit, 0, f * 1.8, fade);
    if (hit || q) {
      g.rotate(pi / 2);
      oval(0, 0, 18 + 14 * out, v === 1 ? .92 - .7 * out : .28, 2, l, fade * (q ? 1 : hit));
    }
  } else if (m === 'curtain') {
    // 반원 모양으로 떠오른 방벽은 받아치는 순간에만 바깥으로 솟는다.
    n = v === 0 ? 7 : v === 1 ? 5 : 4;
    r = 13 + 10 * sin(t * pi) + 8 * t + 13 * sin(pi * out);
    h = v === 2 ? .95 : v === 1 ? .68 : .8;
    oval(0, 1, r - 4, h, 2, c, .59 * fade);
    if (v) oval(0, 1, r - 6, h, 1, l, .66 * fade);
    for (i = 0; i < n; i++) {
      a = tau * i / n - pi / 2 + (v === 2 ? -tau * t + out : v === 1 ? .8 * sin(pi * t) : t * 1.4);
      b = a + tau / n;
      X = r * cos(a); Y = r * h * sin(a);
      k = v === 1 ? 1.54 : 1.25;
      trail(X, Y, r * k * cos((a + b) / 2), r * h * k * sin((a + b) / 2),
        r * cos(b), r * h * sin(b), 3.4, .8 * fade);
      u = 4 + hit * 10 + 2 * sin(tau * f + i);
      D.line(g, X, Y, X + u * cos(a), Y + u * sin(a), 1.5, l, .8 * fade);
      D.spark(g, X + u * cos(a), Y + u * sin(a), 1.9, l, fade);
      gem(X, Y, 7 + hit, a + pi * (1 - t) / 2, i / n + f, fade);
    }
  } else if (m === 'echo') {
    // 원을 따라 번지는 파동에 얼음 조각, 불꽃, 뒤틀린 가시, 압력판을 얹는다.
    r = 12 + 16 * sin(pi * t) + 24 * out;
    n = v === 0 ? 6 : v === 3 ? 4 : 7;
    for (i = 0; i < 3; i++) {
      u = (t * (v === 0 ? 2 : 1) + i / 3) % 1;
      if (q) u = i / 3 + out * (1 - i / 3);
      D.ring(g, 0, 0, 9 + 31 * u, i === 1 ? 2.4 : 1.2, i === 1 ? c : l, .74 * (1 - u));
    }
    for (i = 0; i < n; i++) {
      a = tau * i / n + (v === 1 ? t * 3 + 2 * out : v === 3 ? pi * .25 : .37 * sin(tau * f));
      b = a + pi / n;
      h = r + (v === 2 ? 6 * sin(tau * f * 2 + i) : v === 1 ? -6 * (i % 2) : 0);
      X = cos(a) * h; Y = sin(a) * h;
      s = v === 2 ? sin(9 * f + i) : 0;
      ox = (r - 7) * cos(b); oy = (r - 7) * sin(b);
      D.line(g, ox, oy, X, Y, 2.9, c, .78 * fade);
      D.line(g, (r - 7) * cos(a - pi / n), (r - 7) * sin(a - pi / n), X, Y, 1.1, l, .77 * fade);
      gem(X, Y, 6.5 + hit, a + s + (v === 3 ? pi / 2 : 0), i / n + f, fade);
      D.spark(g, X + 7 * cos(a + s), Y + 7 * sin(a + s), 2 + hit, l, fade);
    }
  } else if (m === 'fault') {
    // 세 쌍의 낙하물이 찍힌 자리에 균열이 벌어진다. 돌창일 때는 지면에서 먼저 솟는다.
    beats = v === 1 ? [.56 / 1.5, .78 / 1.5, 1 / 1.5] :
      v === 3 ? [.44 / 1.4, .6 / 1.4, .76 / 1.4] : v === 2 ? [.6, .78, 1] : [0, .5, 1];
    for (i = 0; i < 6; i++) {
      j = i >> 1; s = i % 2 ? 1 : -1;
      z = t + .63 * q - beats[j];
      if (z < -.48) continue;
      u = sat(1 + z / .48);
      k = sat(z / .62);
      w = sat(u * 4) * (1 - k);
      X = s * (v === 2 || v === 3 ? 8 + 8 * j : 25 - 8 * j);
      Y = 7 - j * 4;
      h = v === 3 || v === 2 ? -27 * sin(k * pi) : -42 * (1 - u * u);
      if (v === 4) h -= 15 * abs(sin(tau * k)) * (1 - k);
      ox = X + s * (7 * (1 - u) + 5 * k); oy = Y + h;
      oval(X, Y, 4 + 12 * k, .42, 2, l, .83 * w);
      trail(X, Y, X + 5 * s, oy, ox, oy + (v === 2 || v === 3 ? 0 : -9), 3, .72 * w);
      gem(ox, oy, 7 + 2 * sin(pi * k), (v === 3 ? -1 : 1) * pi / 2 + .23 * s, f + i / 6, w);
    }
    if (v === 1 || v === 3) {
      u = sat((t - .58) / .42);
      gem(0, -39 + 34 * u * u, 11, pi / 2, t, u * (1 - out));
    }
    if (hit || q) {
      w = fade * (q ? 1 : hit);
      oval(0, 3, 10 + 31 * out, .47, 2.7, c, w);
      for (i = 0; i < 4; i++) {
        a = (.1 + i / 4) * tau;
        X = (14 + 25 * out) * cos(a); Y = (8 + 18 * out) * sin(a);
        D.line(g, 6 * cos(a), 5 * sin(a), X, Y, 1.4, l, w);
        D.spark(g, X, Y - 16 * sin(pi * q), 3, l, w);
      }
    }
  } else if (m === 'triad') {
    // 모여든 세 줄기와 그 잔상을 분리해 마지막에 세 곳만 남긴다.
    u = v === 1 ? 2 * t : v === 0 ? -1.25 * t : v === 3 ? .25 * t : .5 * t;
    r = 9 + (v === 3 ? 28 * (1 - t) : 17 * sin(pi * t)) + 23 * out;
    for (i = 0; i < 3; i++) {
      a = tau * (i / 3 + u) - pi / 2 + .52 * out;
      b = a + (v === 0 ? 1.4 : -1.4) * (1 - out);
      X = r * cos(a); Y = r * sin(a) * .73;
      if (v === 4) Y += 12 * (1 - t) - 9 * out;
      ox = (r + 6) * cos(b); oy = (r + 6) * sin(b) * .73;
      if (v === 2) { ox = (i - 1) * 27; oy = 24 * (i === 1 ? -1 : 1); }
      trail(ox, oy, v === 2 ? -X : r * 1.5 * cos(a), v === 4 ? Y + 18 : oy, X, Y, 3, .85 * fade);
      gem(ox, oy, 4.5, b, f + i / 3, .68 * (1 - out));
      gem(X, Y, 7.4, v === 4 ? -pi / 2 : a, 1.4 * f + i / 3, fade);
      oval(X, Y + 4, 4 + 6 * out, v === 3 ? 1 : .48, 1.3, l, .7 * fade);
      D.spark(g, X + 5 * cos(a), Y + 5 * sin(a), 2.3, l, fade);
    }
    if (q) oval(0, 0, 9 + 32 * out, .75, 2, c, fade);
  } else if (m === 'coil') {
    // 두 겹으로 꼬여 가는 물결이 끝에서 곧은 창이 되었다가 양쪽으로 풀린다.
    n = v === 3 ? 6 : 4;
    u = t * t;
    X = -len * (1 - u) + 28 * out;
    h = v === 1 ? 14 : v === 5 ? 24 : v === 3 ? 19 : 11;
    k = v === 0 ? .39 : .34;
    w = v === 0 || v === 4 ? 1 - .76 * sat(1 - Math.min(abs(t - k), abs(t - .61)) * 7) : 1;
    for (i = 0; i < n; i++) {
      j = i >> 1; s = i % 2 ? 1 : -1;
      a = tau * (t * (v === 3 ? 2.4 : 1.25) + out * .4) - 1.6 * j;
      r = h * w * (1 - .72 * u + out);
      ox = X - j * (v === 3 ? 9 : 13);
      oy = r * s * sin(a);
      if (v === 2) {
        ox += 12 * out * cos(a);
        oy += 9 * out * s;
      }
      if (v === 1 || v === 5) oy += s * (8 - 6 * u) + 5 * sin(a + j);
      trail(ox - 34, -oy, ox - 15, r * 1.7 * s * cos(a), ox, oy, 3.6, .75 * fade);
      b = Math.atan2(oy - r * 1.7 * s * cos(a), 15);
      gem(ox, oy, 6.2 + 1.6 * s * cos(a), b, f + i / n, fade);
      D.spark(g, ox - 30, -oy, 2.2, l, .8 * fade);
    }
    D.line(g, -len, 0, X, 0, 1.3 + hit * 2, l, (.25 + .58 * hit) * fade);
    gem(X, 0, 8 + 2 * hit, 0, f * 2, fade);
  } else if (m === 'rake') {
    // 번갈아 휘두른 궤적이 마지막 한 획에 쏠린 다음 부채처럼 펼쳐진다.
    beats = v === 1 ? [.14 / .52, .3 / .52, 1] : v === 2 ? [.4, .62, 1] :
      v === 3 ? [.34 / 1.16, .47 / 1.16, .6 / 1.16, 1] :
      v === 4 ? [.34 / .92, .56 / .92, 1] : [.21, .39, .53, .7, .86, 1];
    n = beats.length;
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      z = t + .32 * q - beats[i];
      u = sat(1 + z / .32);
      k = sat(z / .29);
      w = u * (1 - k * k);
      if (!w) continue;
      a = (v === 4 || v === 2 && i === n - 1) ? pi / 2 + .2 * s : s * (.5 + i * .12);
      r = 34 * (u - 1) + 25 * k;
      X = r * cos(a); Y = r * sin(a);
      ox = X - 24 * cos(a); oy = Y - 24 * sin(a);
      b = v === 4 ? .35 : .8;
      trail(ox, oy, ox - 23 * b * s * sin(a), oy + 23 * b * s * cos(a), X, Y, 4.2, w);
      gem(X, Y, 7 + 2 * u, a - s * b, f + i / n, w);
      D.spark(g, X + 5 * cos(a), Y + 5 * sin(a), 2.6, l, w);
    }
    if (hit || q) for (i = 0; i < 5; i++) {
      a = v === 2 ? i * tau / 5 : (i - 2) * (v === 1 ? .65 : .39);
      r = 10 + (i % 2 ? 24 : 30) * out;
      X = cos(a) * r; Y = sin(a) * r;
      w = (q ? 1 : hit) * fade;
      D.line(g, X * .4, Y * .4, X, Y, 1.6, c, w);
      if (i % 2 === 0) gem(X, Y, v === 1 ? 7 : 5, a, q + i / 5, w);
      else D.spark(g, X, Y, 3, l, w);
    }
  }
  g.restore();
});

})(DS.stellar);
