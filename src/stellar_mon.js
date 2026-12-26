(function (A) {
'use strict';
// 회복은 시전자 곁에서 일어나므로 머리 위와 발치에 빛을 모으고, 마지막 박에 동료 쪽으로 보낸다.
A.register('mon', {
  heojun:       ['folio', 'leaf',    '#17bb82', '#fff39d', 0],
  nightingale:  ['lamp',  'flame',   '#ff812e', '#fff9ae', 0],
  huatuo:       ['veil',  'petal',   '#9754ec', '#8bfff2', 0],
  janggeum:     ['lamp',  'leaf',    '#f69d2d', '#fff7c2', 1],
  hippocrates:  ['bloom', 'petal',   '#ff8726', '#fffbab', 0],
  seondeok:     ['lamp',  'star',    '#5862db', '#ffef75', 2],
  leejema:      ['brew',  'leaf',    '#27ab82', '#e3ff9c', 0],
  simcheong:    ['bloom', 'petal',   '#ff72bd', '#affff5', 1],
  schweitzer:   ['folio', 'scale',   '#eb982c', '#c4faff', 1],
  chopper:      ['clasp', 'ward',    '#ff4e8a', '#fff0a0', 0],
  onyu:         ['bloom', 'petal',   '#7134d7', '#ffabe1', 2],
  dokkaebi:     ['bloom', 'flame',   '#fa628b', '#fff8d2', 3],
  grut:         ['bloom', 'leaf',    '#53be47', '#faff97', 4],
  doraeng:      ['vault', 'star',    '#f664bb', '#b7fcff', 0],
  sue:          ['vault', 'halo',    '#2595ff', '#c6ffff', 1],
  profx:        ['folio', 'rune',    '#8c55ff', '#ffeca0', 2],
  peggy:        ['pulse', 'feather', '#e54369', '#b1eaff', 0],
  tsunade:      ['bloom', 'prism',   '#21c996', '#e5bcff', 5],
  brook:        ['pulse', 'chime',   '#22c3ca', '#edffb3', 1],
  king:         ['pulse', 'flame',   '#f04f28', '#ffed72', 2],
  unohana:      ['veil',  'tide',    '#bb2861', '#ffdcfa', 1],
  anya:         ['brew',  'petal',   '#fb7d91', '#ffeca1', 1],
  leorio:       ['clasp', 'halo',    '#389bed', '#ffef9a', 1],
  dukchun:      ['folio', 'feather', '#60bdec', '#fffae1', 3],
  sinbi:        ['brew',  'scale',   '#ffaf10', '#faffab', 2],
  dokja:        ['folio', 'rune',    '#607edd', '#c4fffa', 4],
  genie:        ['lamp',  'flame',   '#238aff', '#ffed88', 3],
  olaf:         ['veil',  'star',    '#54caff', '#f2ffff', 2],
  grogu:        ['veil',  'halo',    '#85c64d', '#f2ffd1', 3],
  heiter:       ['vault', 'chime',   '#d99046', '#fffdd6', 2],
  recoverygirl: ['pulse', 'star',    '#ff6a9b', '#fffce4', 3],
  shoko:        ['pulse', 'prism',   '#55cbaf', '#f6fff4', 4],
  mantis:       ['veil',  'feather', '#14bb90', '#ffe3a1', 4],
  tamayo:       ['brew',  'petal',   '#be46ac', '#ffd7c1', 3],
  seolhwa:      ['brew',  'prism',   '#2ac793', '#eaddff', 4],
  byunggu:      ['vault', 'ward',    '#368edb', '#ffeeba', 3],
  galadriel:    ['vault', 'tide',    '#66abc8', '#ffffc1', 4],
  dende:        ['lamp',  'halo',    '#5ac344', '#fff596', 4],
  josuke:       ['clasp', 'prism',   '#f75292', '#83fffa', 2]
}, function (g, p, f, x, y, D) {
  var v = p.v, C = p.hue, L = p.light, pi = Math.PI, tau = 2 * pi;
  var sin = Math.sin, cos = Math.cos, abs = Math.abs, sat = D.sat;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit));
  var out = q * (2 - q), fade = 1 - q * q, kick = sat(1 - 5 * (1 - t) - 2.6 * q);
  var i, j, s, n, a, b, h, w, u, r, z, X, Y, X0, Y0;
  function gem(xx, yy, size, angle, spin, alpha) {
    D.gem(g, p.model, xx, yy, size, angle, spin, C, L, alpha);
  }
  function arc(x0, y0, cx, cy, x1, y1, width, color, alpha) {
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
  function pool(xx, yy, size, alpha) {
    g.save();
    g.translate(xx, yy);
    g.scale(1, .31);
    D.ring(g, 0, 0, size, 2, L, alpha);
    g.restore();
  }
  g.save();
  g.translate(x, y);
  if (kick > 0) D.glow(g, 0, -4, 19, C, .52 * kick);

  if (p.mode === 'folio') {
    // 양쪽 면을 한 장씩 넘긴다. 책등에 모인 빛이 부채꼴로 풀려 나간다.
    n = [5, 6, 4, 4, 6][v];
    w = 1 - t * t + 1.3 * out;
    for (i = 0; i < n; i++) {
      j = 2 * i / (n - 1) - 1;
      s = j < 0 ? -1 : 1;
      a = j * (.45 + .76 * w);
      b = sin(pi * t) * sin(i * .9 + t * tau);
      if (v === 1) a += .45 * sin(3 * pi * t) * (1 - t);
      if (v === 2) a += .5 * cos(t * tau) * (1 - t);
      if (v === 3) a += s * .35 * sin(pi * q);
      if (v === 4) a += 2 * (t - 1) + out * .67;
      r = 13 + 11 * w + 6 * b + 3 * (i % 2);
      X = sin(a) * r;
      Y = -8 - cos(a) * r + (v === 3 ? 5 * b : 0);
      u = sat(1.6 * t - .1 * i) * fade;
      arc(0, -11, X * .55 + 7 * b, Y + 11, X, Y, 2, C, .66 * u);
      arc(0, -11, X * .55 + 7 * b + 3 * s, Y + 11, X, Y, .85, L, u);
      gem(X, Y, 4.6 + kick, a - pi / 2, f + i / n, .6 + .4 * u);
      D.spark(g, X + 4 * s, Y + 4, 1.8, L, fade);
    }
    if (v === 2) D.ring(g, 0, -15, 5 + 15 * t + 13 * out, 1.2, L, .62 * fade);
    D.spark(g, 0, -11, 3 + 4 * kick, L, fade);

  } else if (p.mode === 'lamp') {
    // 발밑에서 걷어 올린 불씨를 등불에 모은 뒤 위에서부터 흘려보낸다.
    n = [4, 5, 2, 4, 6][v];
    h = -12 - 14 * t + 7 * t * t * t - 8 * out;
    w = v === 3 ? 8 * sin(tau * t) * (1 - t) : 0;
    D.glow(g, w, h, 13 + 5 * kick, C, .64 * fade);
    pool(0, 9, 11 + 9 * t + 13 * out, .82 * fade);
    for (i = 0; i < n; i++) {
      j = 2 * i / (n - 1) - 1;
      s = j < 0 ? -1 : 1;
      u = sat(t * (1 + .1 * i) - .1 * i);
      a = tau * (i / n + t * (v === 3 ? 1.6 : .84));
      X = (v === 4 ? 22 * j : cos(a) * (v === 2 ? 27 : 18)) * (1 - u) + w;
      X += s * (5 + (10 + 16 * abs(j)) * out);
      Y = h * u + (6 * sin(a) + 5) * (1 - u) + 37 * q * q;
      if (v === 1) X += 4 * sin(2 * a) * (1 - u);
      if (v === 2) Y -= 9 * sin(a) * (1 - u);
      arc(21 * j, 8, X + (v === 4 ? 0 : 12 * sin(a)), h - 7 * out, X, Y, 1.7, C, .77 * fade);
      D.line(g, X, Y, X - 3 * j, Y + 7 - 19 * out, 1, L, .78 * fade);
      gem(X, Y, (v === 2 ? 6 : 4) + out, -.5 * j, f + i / n, .88 * fade);
      D.spark(g, X, Y + 5, 2, L, fade);
    }
    if (v === 2 || v === 4) pool(0, h, 12 + 14 * out, .94 * fade);
    gem(w, h, 7 + 4 * kick, -.5 * pi, f, fade);

  } else if (p.mode === 'veil') {
    // 물결은 양쪽에서 서로 다른 높이로 들어온다. 닿은 뒤에는 천천히 가라앉힌다.
    n = [6, 4, 6, 3, 5][v];
    w = 28 - 12 * t * t + 13 * out;
    h = -20 + 7 * t + 21 * q * q;
    for (s = -1; s <= 1; s += 2) {
      b = 8 * s * cos(pi * t + v) + 11 * sin(pi * q);
      arc(-w, h - b, 0, h + 2 * b, w, h - b, 2.6, C, .53 * fade);
      arc(-w, h - b - 2, 0, h + 2 * b - 1, w, h - b - 2, .9, L, .8 * fade);
    }
    for (i = 0; i < n; i++) {
      j = 2 * i / (n - 1) - 1;
      a = tau * (t + q * .4 + i / n);
      X = w * j + 3 * sin(a);
      Y = h + (v === 1 ? 11 : 6) * cos(a);
      if (v === 0) Y += 4 * sin(2 * a);
      if (v === 2) Y += 9 * sin(3.7 * i) + 7 * q;
      if (v === 3) Y -= (1 - j * j) * 11 * (1 - out);
      if (v === 4) Y += 7 * j * sin(pi * t);
      D.ring(g, X, Y, 5 + 2 * sin(a) + 3 * out, .86, C, .66 * fade);
      D.spark(g, X + 4, Y - 5, 2, L, .91 * fade);
      gem(X, Y, 5.4 + kick + sin(a), sin(a), f + i / n, fade);
    }

  } else if (p.mode === 'bloom') {
    // 꽃망울은 뿌리에서 솟고 꽃대는 그대로 남겨 둔다. 물에 뜬 꽃은 아래쪽으로도 펼친다.
    n = [6, 5, 6, 5, 4, 5][v];
    pool(0, 10, 8 + 13 * t + 15 * out, fade);
    pool(0, 10, 4 + 10 * t + 8 * out, .68 * fade);
    for (i = 0; i < n; i++) {
      j = 2 * i / (n - 1) - 1;
      s = j < 0 ? -1 : 1;
      b = v === 3 ? i * .11 : v === 2 ? .24 * (i % 2) : .25 * abs(j);
      u = sat((t - b) / (1 - b));
      z = u * (2 - u);
      a = j * (.56 + .55 * z + .44 * out);
      r = 11 + 13 * z + 6 * out;
      X0 = (v === 2 || v === 3 ? 23 : 7) * j;
      X = X0 * (1 - z) + r * sin(a);
      Y = 10 - r * cos(a) * z - 8 * out;
      if (v === 0) {
        a = tau * i / n + pi * t / 3 + .35 * out;
        X = (12 + 5 * z + 15 * out) * sin(a);
        Y = 6 - 11 * z - (10 + 7 * z + 13 * out) * cos(a);
      }
      if (v === 1) Y += 9 * abs(j) * z - 7 * out;
      if (v === 2) Y -= 10 * (i % 2) * z;
      if (v === 3) Y = 10 - (21 + 5 * sin(i * 2)) * z - 8 * out;
      if (v === 4) Y -= 14 * z * abs(j);
      if (v === 5) Y -= 7 * (i % 2) * u * u;
      arc(X0, 11, X - 6 * s, 4 - 12 * z, X, Y, v === 4 ? 3.4 : 1.8, C, .76 * fade);
      arc(X0, 11, X - 4 * s, 4 - 12 * z, X, Y, .8, L, .75 * fade);
      gem(X, Y, 4 + 2.2 * z + kick, a - pi / 2, .44 * f + i / n, fade);
      D.spark(g, X + 3 * s, Y - 6, 1.6 + z, L, fade);
    }

  } else if (p.mode === 'vault') {
    // 조각들이 양옆 저편에서 날아와 방벽을 맞춘다. 맞붙은 이음새로 빛이 한 번 더 돈다.
    n = v === 0 ? 4 : 6;
    w = 29 - 12 * t * t + 12 * out;
    h = 10 + 13 * t + 7 * out;
    for (i = 0; i <= n; i++) {
      j = (i % n) / n;
      a = tau * j - pi / 2 + (v === 0 ? pi / 4 : 0);
      a += [0, 1.7, -.45, .47, -.95][v] * (1 - t);
      r = 1 + .17 * sin((i % n) * 1.7) * (1 - t);
      X = w * cos(a) * r;
      Y = h * sin(a) * r;
      if (v === 2) Y -= 10 * (1 - t) * (i % 2);
      if (v === 3) X *= 1 - .22 * out;
      if (v === 4) Y *= .58 + .42 * t;
      if (i) {
        b = v === 1 || v === 4 ? .66 : .5;
        arc(X0, Y0, (X0 + X) * b, (Y0 + Y) * b, X, Y, 2.7, C, .76 * fade);
        arc(X0, Y0, (X0 + X) * b, (Y0 + Y) * b, X, Y, .9, L, fade);
      }
      if (i < n) {
        gem(X, Y, 5 + 2 * kick, a, f + j, fade);
        D.spark(g, X * .8, Y * .8, 2.4, L, fade);
      }
      X0 = X; Y0 = Y;
    }
    if (v === 1) D.ring(g, 0, 0, w + 3, 1, L, .6 * fade);
    if (v === 4) pool(0, 0, w + 8, .88 * fade);
    if (v === 0) D.line(g, 0, -.7 * h, 0, .7 * h, 1.5, L, .82 * (1 - out));

  } else if (p.mode === 'brew') {
    // 달인 약이 소용돌이 안에서 섞인 뒤 각자 다른 포물선을 그린다.
    n = [4, 6, 5, 5, 3][v];
    w = 26 - 17 * t * t;
    pool(0, 9, w + 23 * out, fade);
    for (i = 0; i < n; i++) {
      j = 2 * i / (n - 1) - 1;
      a = tau * (i / n + t * [1, .5, .75, -.8, 1.3][v]);
      h = 19 + 13 * (1 - abs(j));
      X = w * cos(a) * (1 - out) + 33 * j * out;
      Y = (6 * sin(a) + 7 - 24 * (1 - t) * (1 - t)) * (1 - out) + 8 * out;
      Y -= h * 4 * q * (1 - q);
      if (v === 1) X += 4 * sin(a * 3) * (1 - out);
      if (v === 2) Y -= 12 * (1 - t);
      if (v === 3) Y -= 8 * sin(a) * sin(t * pi);
      if (v === 4) X += 8 * sin(a * 2) * (1 - out);
      arc(X, Y, X + 6 * sin(a), Y + 9 - 15 * q, X * .7, Y + 12 - 26 * q, 2, C, .72 * fade);
      D.spark(g, X + 3 * sin(a), Y + 9 - 16 * q, 2, L, fade);
      gem(X, Y, 5 + kick, a + q * pi, 1.3 * f + i / n, fade);
    }
    D.glow(g, 0, 7, 15, L, .5 * kick);

  } else if (p.mode === 'pulse') {
    // 춤과 종소리는 완만한 곡선, 맥박은 짧은 솟음으로 두 번씩 뛴다.
    n = v === 0 ? 2 : v === 2 ? 4 : 6;
    w = 36 - 13 * t + 15 * out;
    h = 6 + 5 * t + 8 * kick;
    for (i = 0; i <= 12; i++) {
      j = i / 6 - 1;
      a = j * pi * (v === 1 ? 2 : 1) + tau * f;
      b = v < 2 ? sin(a) : (i % 3 === 0 ? 0 : i % 3 === 1 ? -1 : .55);
      if (v === 2) b *= .2 + .8 * abs(cos(tau * t));
      if (v === 3) b *= .3 + .7 * sat(1 - abs(j + 1 - 2 * t) * 2);
      if (v === 4) b *= .55 + .45 * cos(tau * (t - j));
      X = w * j;
      Y = -9 + b * h + (v === 0 ? 10 * j : 0);
      if (i) {
        D.line(g, X0, Y0, X, Y, 2.7, C, .75 * fade);
        D.line(g, X0, Y0, X, Y, .9, L, fade);
      }
      X0 = X; Y0 = Y;
    }
    for (i = 0; i < n; i++) {
      a = tau * (i / n + f);
      X = v === 0 ? 28 * cos(a) : (i - (n - 1) / 2) * w * 2 / n;
      Y = v === 0 ? 18 * sin(2 * a) - 8 : 6 + 4 * sin(a) - 24 * out;
      gem(X, Y, (v === 0 ? 8 : 5) + kick, sin(a), f + i / n, fade);
    }
    D.spark(g, w * (2 * t - 1), -9, 4, L, fade);

  } else if (p.mode === 'clasp') {
    // 양옆에서 밀어 넣은 힘이 맞닿으면 위로 튀고, 금 간 조각은 원래 자리로 돌아간다.
    n = v === 1 ? 4 : 6;
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      j = Math.floor(i / 2);
      b = .19 * j + (v === 2 ? .13 * (i % 2) : 0);
      u = sat((t - b) / (1 - b));
      r = v === 2 ? 7 * abs(sin(3 * pi * u)) : 0;
      X = s * (30 - 18 * u * u + r + (v === 2 ? 17 * sin(pi * q) : 15 * out));
      Y = 10 * j - 13 - (v === 0 ? 10 * out : 5 * sin(pi * q));
      if (v === 1) Y += s * (12 * (1 - t) - 10 * out);
      D.line(g, X, Y, 39 * s, Y + j, 2.4, C, .63 * fade);
      D.line(g, X, Y, s * 37, Y - 2, .9, L, fade);
      gem(X, Y, 5 + (v === 0 ? 4 * out : 1.5 * kick), s < 0 ? 0 : pi, f + j / 3, fade);
      D.spark(g, X - 4 * s, Y, 2 + 2 * kick, L, fade);
    }
    D.ring(g, 0, -2, 10 + 24 * out, 2, C, fade * t * t);
  }
  g.restore();
});

})(DS.stellar);
