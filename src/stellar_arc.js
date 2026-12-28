(function (A) {
'use strict';
// 궁병. 쏜 방향을 따라 날아오는 빛과 땅에 닿아 퍼지는 빛은 좌표계를 나눴다.
A.register('arc', {
  genghis:      ['volley', 'feather', '#318df6', '#bef7ff', 0],
  robinhood:    ['volley', 'arrow',   '#55d557', '#fff69c', 1],
  jangyeongsil: ['shower', 'arrow',   '#ff5125', '#ffeb76', 0],
  jumong:       ['pierce', 'arrow',   '#ffb224', '#fffbd5', 0],
  williamtell:  ['sight',  'star',    '#609aff', '#e4feff', 0],
  choemuseon:   ['shower', 'flame',   '#ff682d', '#a7fff9', 1],
  link:         ['sight',  'halo',    '#1bd6ec', '#ffe996', 1],
  yangmanchun:  ['sight',  'ward',    '#389dd7', '#fff5c1', 2],
  legolas:      ['volley', 'leaf',    '#8ddd42', '#e7fff0', 2],
  odysseus:     ['shower', 'star',    '#f34744', '#fff299', 2],
  nol:          ['echo',   'flame',   '#ff4455', '#ffcf5c', 0],
  youngi:       ['echo',   'petal',   '#eb8b27', '#fff69b', 1],
  klintu:       ['volley', 'flame',   '#bb52f1', '#ffbb48', 3],
  gonan:        ['skip',   'halo',    '#386aff', '#dcffff', 0],
  kate:         ['volley', 'arrow',   '#9f52ff', '#ffdf85', 4],
  cyclops:      ['pierce', 'spike',   '#ff183e', '#ffdf8b', 1],
  yelena:       ['cross',  'blade',   '#789fec', '#fff2ca', 0],
  usopp:        ['echo',   'feather', '#ff611d', '#fff87a', 2],
  krillin:      ['pierce', 'halo',    '#f6a11a', '#fffc98', 2],
  fern:         ['volley', 'prism',   '#813ee5', '#f3dfff', 5],
  nobara:       ['cross',  'spike',   '#ea3058', '#ffdb8e', 1],
  aki:          ['cross',  'claw',    '#d95721', '#ffe5aa', 2],
  inumaki:      ['echo',   'chime',   '#816bf6', '#e7fbff', 3],
  khun:         ['shower', 'prism',   '#3faff3', '#ebfdff', 3],
  huidong:      ['echo',   'tide',    '#ff7737', '#c5faff', 4],
  goni:         ['pierce', 'rune',    '#e22c49', '#ffedaa', 3],
  judy:         ['skip',   'star',    '#4e75e8', '#ffe580', 1],
  catwoman:     ['cross',  'claw',    '#9955e2', '#ffdcfc', 3],
  nick:         ['skip',   'leaf',    '#51bf76', '#ffcc6d', 2],
  riza:         ['sight',  'feather', '#e48b2a', '#fff7c1', 3],
  hansolo:      ['skip',   'spike',   '#f53432', '#fff8b5', 3],
  sasha:        ['volley', 'arrow',   '#bd7534', '#fff699', 6],
  quill:        ['echo',   'chime',   '#ed4faa', '#78f9ff', 5],
  rocket:       ['shower', 'flame',   '#ff8c1a', '#fff39c', 4],
  greenarrow:   ['volley', 'arrow',   '#17c776', '#e4ff88', 7],
  akai:         ['sight',  'arrow',   '#db3650', '#b8edff', 4],
  kamo:         ['pierce', 'tide',    '#db1748', '#ffa98c', 4],
  haewonmaek:   ['cross',  'blade',   '#644abb', '#bffaff', 4],
  tenten:       ['shower', 'blade',   '#db345c', '#fff4bf', 5]
}, function (g, p, f, x, y, D) {
  var C = p.hue, L = p.light, v = p.v, mode = p.mode, pi = Math.PI, tau = 2 * pi;
  var sin = Math.sin, cos = Math.cos, abs = Math.abs, sat = D.sat;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit));
  var out = q * (2 - q), fade = 1 - q * q, kick = sat(1 - (1 - t) * 6 - q * 2);
  var len = Math.max(26, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
  var i, n, a, r, u, h, k, s, z, b, w, d, m, j;
  function mesh(X, Y, radius, angle, turn, alpha) {
    D.gem(g, p.model, X, Y, radius, angle, turn, C, L, alpha);
  }
  function path(X, Y, cx, cy, ex, ey, width, color, alpha) {
    g.save();
    g.globalAlpha *= alpha;
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(X, Y);
    g.quadraticCurveTo(cx, cy, ex, ey);
    g.stroke();
    g.restore();
  }
  function oval(X, Y, radius, aspect, color, alpha) {
    g.save();
    g.translate(X, Y);
    g.scale(1, aspect);
    D.ring(g, 0, 0, radius, 1.1, color, alpha);
    g.restore();
  }

  g.save();
  g.translate(x, y);
  if (mode !== 'shower' && mode !== 'echo') g.rotate(p.angle);
  if (kick > 0) D.glow(g, 0, 0, 21, C, kick * .55);
  if (mode === 'sight') {
    // 조준점 사이로 한 발이 빠져나간다. 시간의 고리는 맞는 순간 멈춘다.
    n = [6, 12, 4, 4, 8][v];
    r = 10 + (1 - t) * (19 + v) + (v === 1 ? 0 : 18 * out);
    a = (v === 2 ? pi / 4 : 0) + (1 - t) * (v === 1 ? tau : 1.5) - (v === 1 ? 0 : q * .6);
    D.ring(g, 0, 0, r, .85, L, fade * .73);
    D.ring(g, 0, 0, r + 4 + 2 * sin(pi * t), 1.4, C, fade * .63);
    for (i = 0; i < n; i++) {
      b = a + tau * i / n;
      k = r + (v === 3 ? 14 : (i % 2 ? 4 : 8));
      D.line(g, (r - 2) * cos(b), (r - 2) * sin(b), k * cos(b), k * sin(b), 1.3, L, fade);
      if (v === 2 || v === 1 && i % 3 === 0 || v === 0 && i % 2 === 0) {
        mesh(k * cos(b), k * sin(b), 4.5, b + pi, t + i / n, fade);
      } else if (i % 2 === 0) D.spark(g, k * cos(b), k * sin(b), 2.5, L, fade);
    }
    if (p.id !== 'akai') { // 조준경의 눈금만 남긴다. 은탄은 longglass.js가 발사한다.
      d = [.38, .53, .55, .65, .72][v];
      u = sat((t - d) / (1 - d));
      h = -len * (1 - u * u) + out * 34;
      D.line(g, -len + out * len, 0, h, 0, 2.8, C, fade * .65);
      D.line(g, -len, 0, h, 0, .85, L, fade);
      mesh(h, 0, 6 + 2 * u, 0, 1.6 * f, fade);
    }
  } else if (mode === 'volley') {
    // 여러 가닥의 빛이 한곳에 모였다가 갈라진다. 첫 화살은 두 번째가 닿을 때까지 남겨 둔다.
    n = [6, 2, 5, 5, 4, 4, 5, 5][v];
    w = [7, 0, 6, 6, 9, 8, 5, 4][v];
    if (v === 1) {
      h = -len * (1 - sat(t / .48)) - 5;
      D.line(g, h - 11, 0, h, 0, 1.5, L, 1 - out);
      mesh(h, 0, 7, 0, t, 1 - out);
    }
    for (i = 0; i < n; i++) {
      j = i - (n - 1) * .5;
      s = i % 2 ? 1 : -1;
      d = v === 1 ? .5 : (v === 5 ? .24 : i * .052);
      u = sat((t - d) / (1 - d));
      b = v === 1 ? s * 21 : j * (v === 3 ? 13 : w);
      k = j * w;
      z = (v === 2 || v === 6) ? (v === 2 ? -10 : 8) * sin(tau * u) : (v === 0 ? s * 7 * sin(pi * u) : 0);
      h = -len * (1 - u * u) + out * (31 - abs(j) * 4);
      r = k * (1 - u) + z + b * out;
      path(-len + len * out, k * (1 - out), h - 14, r + z - b * out * .5, h, r, 1.8, C, fade * .8);
      D.line(g, h - 10, r + 4 * k / len - b * out * .35, h, r, .9, L, fade);
      a = Math.atan2(-k * (1 - u) + b * out, len * (1 - u) + 28 * out + 1);
      mesh(h, r, (v === 1 ? 7 : 5) + kick, a, f + i / n, fade);
      if (v === 2 || v === 6) D.spark(g, h - 9, r + s * 3, 2.3, L, fade);
      if (q > 0) D.spark(g, h * .72, r * .68 + s * 3, 3, L, fade);
    }
  } else if (mode === 'shower') {
    // 첫 탄의 착탄 고리에 다음 탄이 꽂힌다. 포탄은 포물선을, 신호탄은 솟구친 뒤 네 줄기를 그린다.
    n = [4, 3, 4, 4, 4, 5][v];
    if (v === 2) {
      h = -36 * sat(t * 2);
      D.line(g, 0, h + 22, 0, h, 2, C, 1 - t);
      D.spark(g, 0, h, 8, L, 1 - t);
    }
    if (v === 3) {
      for (i = 0; i < 3; i++) oval(0, -34 + i * 5, (10 + i * 4) * (1 - out) + 1, .35, L, fade);
    }
    for (i = 0; i < n; i++) {
      j = (i % 2 ? 1 : -1) * (n - i - 1);
      k = j * (v === 5 ? 6 : 7);
      d = v === 2 ? .4 : i * .11;
      u = sat((t - d) / ((v === 2 ? 1 : 1 - .14 * (n - i - 1)) - d));
      z = sat((t - 1 + (v === 2 ? 0 : .14 * (n - i - 1))) * 1.28 + out);
      s = v === 4 || v === 1 ? -34 : v === 2 ? 0 : k + (v === 5 ? 12 : -6);
      b = v === 4 || v === 1 ? 7 - 40 * sin(pi * u) : -37 * (1 - u * u);
      h = s + (k - s) * u;
      r = b + (i % 2 ? 4 : -3) * u - z * (16 + (i % 3) * 5);
      a = Math.atan2(v === 4 || v === 1 ? -126 * cos(pi * u) : 74 * u + 4, k - s);
      if (u < 1) {
        D.line(g, h - 15 * cos(a), r - 15 * sin(a), h, r, 2.5, C, .8);
        D.line(g, h - 9 * cos(a), r - 9 * sin(a), h, r, 1, L, .95);
      } else {
        oval(k, b + (i % 2 ? 4 : -3), 4 + z * 14, .38, L, 1 - z);
        D.line(g, k, b, h + j * z, r, 1.3, C, 1 - z);
        D.spark(g, h + 6 * sin(i + 2 * z), r + z * 5, 3.3, L, 1 - z);
      }
      mesh(h + j * z, r, 6.6 - z * 3, a + z * pi, u + z, 1 - z);
    }
  } else if (mode === 'pierce') {
    // 가로로 길게 남는 빛줄기. 관통하는 곳마다 고리가 옆으로 들린다.
    n = v === 2 || v === 3 ? 4 : v === 1 ? 3 : 1;
    for (i = 0; i < n; i++) {
      d = i === n - 1 ? 1 : (v === 3 ? .25 : v === 1 ? .35 : .41) + (v === 1 ? .22 : .115) * i;
      u = sat((t - d + .35) / .35);
      z = sat((t - d) * 3 + out);
      if (u === 0 && i !== n - 1 || z === 1) continue;
      h = -len * (1 - u) + 37 * z;
      r = v === 3 ? (i - 1.5) * 7 * (1 - u) : v === 2 ? (i % 2 ? 6 : -6) * sin(u * pi) : 0;
      w = i === n - 1 ? (v === 1 ? 6 : 4) : 2;
      D.line(g, -len + z * len, r, h, 0, w, C, .72 * (1 - z));
      D.line(g, -len + z * len, r, h, 0, 1, L, 1 - z);
      mesh(h, r, w + 5, v === 3 ? pi * u : 0, 2 * u + z, 1 - z);
    }
    for (i = 0; i < 3; i++) {
      h = (i - 1) * 15 + 7 * out;
      r = 5 + 11 * (1 - t) + kick * 7 + 8 * out + i * 2;
      g.save();
      g.translate(h, 0);
      g.rotate(pi / 2);
      oval(0, 0, r, .28, i === 1 ? L : C, fade * .82);
      g.restore();
      for (s = -1; s <= 1; s += 2) {
        b = v === 4 ? 1 - out : out;
        k = h + (b - .5) * 16;
        D.line(g, k - 8, s * (r + 2), k, s * r, 1, L, fade * .87);
        if (v === 4 || v === 0 && i !== 1) mesh(k, s * r, 4, v === 4 ? pi : 0, f, fade);
        else D.spark(g, k, s * r, 2.7, L, fade);
      }
    }
  } else if (mode === 'echo') {
    // 열기와 음파가 휘어 퍼진다. 우산 가장자리는 불꽃보다 무겁게 떨어진다.
    n = [5, 6, 5, 4, 5, 6][v];
    w = v === 0 ? .2 : v === 3 ? .88 : .58;
    for (i = 0; i < 3; i++) {
      u = sat(t * 1.65 - i * .3);
      r = (28 - i * 5) * (1 - u) + 5 + i * 2 + out * (31 - 7 * i);
      oval(0, v === 1 ? -9 : 2, r, w, i % 2 ? L : C, fade * .85);
    }
    for (i = 0; i < n; i++) {
      j = i / (n - 1) - .5;
      a = v === 3 || v === 5 ? tau * (i / n + .33 * t + .18 * out) : -pi / 2 + j * [2.8, pi, 2.2, 0, 3.9, 0][v];
      r = 9 + (1 - t) * 16 + out * (v === 1 ? 23 : 26);
      h = cos(a) * r;
      k = v === 0 ? .3 : v === 1 ? .67 : 1;
      b = v === 1 ? -11 + 24 * q * q : v === 4 ? 9 * q * q : v === 5 ? 4 * sin(tau * (2 * f + i / n)) : 0;
      z = sin(a) * r * k + b;
      path(h * .32, z * .32, h * .65 - 5 * sin(a), z * .65 + 4 * cos(a), h, z, 1.4, C, fade);
      if (v === 1 && i) path(d, m, (d + h) * .5, (m + z) * .5 - 5, h, z, 1.1, L, fade);
      mesh(h, z, 4.6 + 1.8 * sin(pi * (t + out)), a, f + i / n, fade);
      D.spark(g, h + 3 * cos(a), z + 4 * sin(a), 2.8, L, fade);
      d = h;
      m = z;
    }
  } else if (mode === 'cross') {
    // 교차 지점에 부채꼴로 자국을 남기고, 마지막 일격에는 궤적을 반대로 푼다.
    n = [2, 3, 3, 4, 3][v];
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      d = [0, .23, .43, .18, .32][v] + i * .12;
      u = sat((t - d + .24) / .25);
      a = v === 3 ? -1.08 + i * .18 : v === 1 ? i * tau / 3 : v === 4 ? tau * t + i * pi / 3 : s * (1 + i * .51);
      g.save();
      g.rotate(a + out * (v === 4 ? 1.8 : .42));
      k = v === 3 ? (i - 1.5) * 5 : 0;
      h = -30 + (v === 1 ? 21 : 48) * u;
      b = (v === 4 ? 22 : 10) * s;
      z = k + b * u * (1 - u);
      if (v === 1) {
        D.line(g, h - 7, k, h, k, 1.8, C, fade);
        if (u === 1) {
          D.line(g, h, k, -5, s * 4, 3, '#321633', fade);
          D.line(g, -5, s * 4, 3, 0, 2.6, '#321633', fade);
          D.line(g, -5, s * 4, 3, 0, .8, L, fade);
        }
      } else {
        path(-29, k, h * .5, k + b * u, h, z, 2.3, C, .76 * fade);
        path(-24, k, h * .5, k + b * u - 2, h, z, .9, L, fade);
      }
      mesh(h + out * (v === 1 ? -20 : 14), z + out * s * 9, 6, v === 1 ? 0 : -.46 * s, u + out, fade);
      D.spark(g, h, z, 3, L, fade);
      g.restore();
    }
    if (kick > 0 || q > 0) {
      h = 7 + 31 * sat(kick + out);
      path(-h, 8, 2, -14, h, 1, 3.4, C, fade);
      path(-h, 8, 2, -16, h, 1, 1, L, fade);
    }
  } else if (mode === 'skip') {
    // 튀어 오르거나 옆으로 속이는 탄도. 탄착 뒤 진행 방향으로 부채꼴의 잔광을 밀어 준다.
    u = t * t;
    h = -len * (1 - u) + 31 * out;
    b = [14, 19, 17, 0][v];
    z = v === 1 ? -abs(sin(tau * t)) : v === 2 ? sin(tau * t) : -sin(pi * t);
    r = b * z + out * (v === 2 ? -10 : 0);
    for (i = -1; i <= 1; i++) {
      k = i * 5 * (1 - out);
      path(-len * (1 - out), k, h - 13, r + k, h, r, i ? .9 : 2.4, i ? L : C, fade);
    }
    w = v === 0 ? 4 + u * 7 : 7;
    D.glow(g, h, r, w * 1.5, C, .68 * fade);
    mesh(h, r, w, v === 3 ? 0 : tau * f, 2 * f, fade);
    for (i = 0; i < 6; i++) {
      j = i - 2.5;
      a = j * [.44, .29, .55, .22][v] + (v === 2 ? -.23 : 0);
      k = 7 + 9 * (1 - t) + out * (i % 2 ? 31 : 24);
      s = (k - 6) * cos(a);
      d = (k - 6) * sin(a);
      D.line(g, s, d, k * cos(a), k * sin(a), 1.5, C, fade);
      D.spark(g, k * cos(a), k * sin(a), 2.4 + kick * 2, L, fade);
    }
  }
  g.restore();
});

})(DS.stellar);
