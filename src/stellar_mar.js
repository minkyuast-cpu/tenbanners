(function (A) {
'use strict';
// 해병. 물살과 포격은 발사 방향을 따르고, 파편과 물보라는 땅 쪽으로 떨어진다.
A.register('mar', {
  yisunsin:    ['wake',    'arrow', '#1985ef', '#ffeb96', 0],
  nelson:      ['rain',    'scale', '#9e51fd', '#ffc993', 0],
  jangbogo:    ['harbor',  'tide',  '#09bdb2', '#ffefac', 0],
  wanggeon:    ['harbor',  'ward',  '#298bff', '#c6ffea', 1],
  blackbeard:  ['echo',    'flame', '#b62e69', '#ffb563', 0],
  zhenghe:     ['wake',    'star',  '#00cdd9', '#fff18a', 1],
  hook:        ['tow',     'halo',  '#90add2', '#f4ffff', 0],
  sindbad:     ['rain',    'prism', '#3acaff', '#d7ffff', 1],
  popeye:      ['tow',     'scale', '#e64d32', '#7afaff', 1],
  anyongbok:   ['wake',    'tide',  '#1971ea', '#a4ffff', 2],
  haesol:      ['gyre',    'tide',  '#067bda', '#77ffe3', 0],
  nupi:        ['fault',   'star',  '#8150f5', '#ffdf88', 0],
  hunk:        ['fault',   'prism', '#41c337', '#dbff84', 1],
  ppopa:       ['rain',    'halo',  '#ff9b23', '#fffca3', 2],
  namor:       ['surge',   'feather','#04bd88','#ffe692', 0],
  namora:      ['gyre',    'prism', '#325bea', '#82faff', 1],
  thing:       ['fault',   'scale', '#eb6a1a', '#ffdd7e', 2],
  jinbe:       ['surge',   'spike', '#168bff', '#bcffff', 1],
  akainu:      ['rain',    'flame', '#fa331b', '#ffd951', 3],
  koby:        ['surge',   'tide',  '#2fbcf3', '#ffcbe7', 2],
  alphonse:    ['fault',   'rune',  '#ca334c', '#bceaff', 3],
  todo:        ['gyre',    'flame', '#6925ab', '#ff647e', 2],
  panda:       ['echo',    'chime', '#707edd', '#f9f8ff', 1],
  gildong:     ['echo',    'leaf',  '#f27a20', '#fffdad', 2],
  crong:       ['echo',    'star',  '#44b934', '#ffea70', 3],
  dooly:       ['rain',    'spike', '#14bfc3', '#ebfff6', 4],
  shrek:       ['gyre',    'leaf',  '#82b129', '#f6ff90', 3],
  incredible:  ['harbor',  'ward',  '#fe3a41', '#ffe48b', 2],
  chewie:      ['fault',   'claw',  '#bd6338', '#fff1ba', 4],
  kizaru:      ['rain',    'star',  '#ffb023', '#ffffc7', 5],
  sengoku:     ['tow',     'halo',  '#ea9815', '#fff7a9', 2],
  kisame:      ['wake',    'spike', '#3859d9', '#5dfcf5', 3],
  attuma:      ['surge',   'scale', '#0478a6', '#8cffd1', 3],
  blackmanta:  ['tow',     'blade', '#fc184a', '#ffdbbe', 3],
  captainhook: ['echo',    'spike', '#cf3650', '#ffe885', 4],
  tsuyu:       ['wake',    'leaf',  '#20b877', '#ccfffe', 4],
  reiner:      ['gyre',    'scale', '#c2863c', '#fff2cb', 4],
  colossus:    ['harbor',  'scale', '#738cdc', '#fff4ce', 3],
  hagrid:      ['wake',    'petal', '#fb55a9', '#fff2ab', 5]
}, function (g, p, f, x, y, D) {
  var m = p.mode, v = p.v, C = p.hue, L = p.light, pi = Math.PI, tau = 2 * pi;
  var sat = D.sat, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit));
  var out = q * (2 - q), fade = 1 - q * q, kick = sat(1 - 6 * (1 - t) - 2.4 * q);
  var len = Math.max(29, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
  var i, j, n, s, u, a, b, r, h, k, w, z, d, X, Y, B, beats;
  function gem(xx, yy, size, angle, spin, alpha) {
    D.gem(g, p.model, xx, yy, size, angle, spin, C, L, alpha);
  }
  function arc(x0, y0, cx, cy, x1, y1, width, color, alpha) {
    g.save();
    g.globalAlpha *= alpha;
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx, cy, x1, y1);
    g.stroke();
    g.restore();
  }
  function ripple(xx, yy, radius, aspect, color, alpha) {
    g.save();
    g.translate(xx, yy);
    g.scale(1, aspect);
    D.ring(g, 0, 0, radius, 1.5, color, alpha);
    g.restore();
  }
  g.save();
  g.translate(x, y);
  if (kick > 0) D.glow(g, 0, 2, 17, C, .57 * kick);

  if (m === 'wake') {
    // 물마루를 따라 양옆으로 갈라진다. 두 번에 여섯 발씩, 또는 잔물결 셋 뒤에 너울 하나.
    g.rotate(p.angle);
    beats = v === 2 ? [.31, .43, .55, 1] : v === 0 || v === 3 ? [.25, 1] : [1];
    for (i = 0; i < beats.length; i++) {
      d = beats[i];
      u = sat(1 + (t - d) / (d === 1 ? (beats.length > 1 ? .48 : 1) : .27));
      z = d === 1 ? out : sat((t - d) * 3.4);
      if (!u || z === 1) continue;
      X = -len * (1 - u * u) + 29 * z;
      Y = v === 4 ? 13 * sin(u * tau) : v === 3 ? (i ? 1 : -1) * 9 * sin(pi * u) : 0;
      w = (d === 1 ? 15 : 8) * (.55 + .45 * u) + z * 5;
      h = (d === 1 ? fade : 1 - z);
      arc(X - 14, Y - w, X + 12, Y, X - 14, Y + w, d === 1 ? 4 : 2, C, .78 * h);
      arc(X - 16, Y - w, X + 16, Y, X - 16, Y + w, 1, L, h);
      if (v === 2) gem(X - 4, Y - w * .62, d === 1 ? 9 : 5, -.3, u + z, h);
    }
    n = [6, 5, 3, 5, 4, 6][v];
    // 포탄은 좁게 모아서 쏘고, 통과한 뒤에는 부채처럼 편다.
    d = beats.length === 4 ? .55 : beats.length === 2 ? .25 : 0;
    u = t < d ? t / d : (t - d) / (1 - d);
    h = fade * (d ? sat(abs(t - d) * 12) : 1);
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = i % 2 ? 1 : -1;
      a = j * (v === 5 ? .47 : .29);
      X = -len * (1 - u * u) + 31 * out * cos(a) - abs(j) * (v === 0 ? 2 : 5);
      Y = j * (4 + 2 * u) + sin(a) * out * 18;
      if (v === 1 || v === 5) Y += s * 12 * sin(pi * u + pi * out);
      if (v === 3 || v === 4) Y += 10 * sin(tau * u - i * .69) * (1 - out);
      arc(X - 21, Y - 3 * j, X - 12, Y + s * (v ? 6 : 2), X, Y, 1.8, C, h * .83);
      D.line(g, X - 9, Y - j, X, Y, .9, L, h);
      gem(X, Y, 4 + u + kick, a * out + (v === 5 ? tau * u : 0), u + i / n, h);
      D.spark(g, X - 10, Y + 4 * s, 2.5, L, h);
    }
  } else if (m === 'rain') {
    // 낙하 속도와 낙하각이 다르다. 얼음은 모였다 깨지고, 불씨는 튀어 올랐다가 다시 떨어진다.
    n = [3, 5, 5, 4, 4, 6][v];
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      j = n - i - 1;
      d = v === 5 ? 1 - Math.floor(j / 2) * .38 : v === 3 ? [.375, .54, .70, 1][i] :
          v === 0 ? [.19, .5, 1][i] : 1 - j * (v === 2 ? .04 : .02);
      u = sat(t / d);
      z = sat((t - d) * 1.7 + q);
      b = 1 - (1 - z) * (1 - z);
      h = 1 - z * z;
      k = v === 2 ? 0 : v === 5 ? s * (j + 1) * 3.8 : s * j * (v === 0 ? 9 : 5);
      w = [14, -k, 0, s * 9, -26, 5][v];
      X = k + w * (1 - u) + s * b * (v === 2 ? 7 + i * 5 : 13);
      Y = 6 - (v === 2 ? 19 + i * 6 : 39 + i % 2 * 6) * (1 - u * u) - (17 + 6 * (i % 3)) * 4 * z * (1 - z);
      a = Math.atan2(65 * u, -w);
      if (v === 2) ripple(X, Y, 13 + 3 * sin(pi * u), .28, i % 2 ? C : L, h);
      else if (t < d) {
        D.line(g, X + w * .43, Y - 16, X, Y, 3.3, C, .7);
        D.line(g, X + w * .24, Y - 12, X, Y, .95, L, 1);
      } else {
        ripple(k, 6, 3 + b * 16, .4, L, h);
        arc(k, 6, X, Y - 11 * z, X, Y, 1.7, C, .8 * h);
      }
      gem(X, Y, (v === 5 ? 5 : j ? 6 : 10) * (1 - .55 * z), a - b * s * pi, u + z + i / n, h);
      D.spark(g, X + s * 4, Y - 5, 2.6, L, h);
    }
  } else if (m === 'harbor') {
    // 세 물길은 안에서 바깥으로, 넷이 뛰어들 때는 시전자 쪽에서 하나로 모인다.
    n = [3, 4, 6, 4][v];
    u = t * t * (3 - 2 * t);
    h = v === 1 || v === 3 ? 1 - u : 0;
    r = 13 + (v === 0 ? -4 : 16) * (1 - u) + 17 * out;
    for (i = 0; i < n; i++) {
      a = i * tau / n + (v === 0 ? 4.3 * u : v === 2 ? pi / 6 : pi / 4 + h * pi);
      X = p.dx * h + r * cos(a);
      Y = p.dy * h + r * sin(a) * .73 - (v === 3 ? 24 : 9) * sin(pi * t);
      b = a + tau / n;
      arc(X, Y, X + 9 * cos(b), Y + 9 * sin(b), p.dx * h + r * cos(b),
        p.dy * h + .73 * r * sin(b) - (v === 3 ? 24 : 9) * sin(pi * t), 2, C, .8 * fade);
      arc(X, Y, X * .4 - 8 * sin(a), Y - 16, 0, -12 - out * 21, 1, L, fade * .72);
      gem(X, Y, 5 + 2 * u, a + pi / 2, f + i / n, fade);
      D.spark(g, X * .82, Y - 6, 3, L, fade);
    }
    ripple(0, 6, r + 4, .46, L, .85 * fade);
  } else if (m === 'gyre') {
    // 마지막 박자에 거꾸로 감거나, 궤도 한쪽이 일어나면서 겹겹이 벗겨진다.
    n = [5, 6, 2, 4, 4][v];
    a = tau * ([1.52, -.8, 1, 1.35, -1.55][v] * t + (v ? .22 : -.61) * out);
    h = v === 4 ? 24 * sin(tau * t) * (1 - t) : 0;
    w = [ .55, .75, 1, .68, .88 ][v];
    for (i = 0; i < n; i++) {
      b = a + i * tau / n;
      s = i % 2 ? 1 : -1;
      r = 10 + (v === 2 ? 21 * abs(cos(pi * t * 2.5)) : 17 * (1 - t)) + out * (v === 3 ? 9 + i * 6 : 23);
      if (v === 4) r = 11 + 11 * (1 - t) + 20 * out;
      X = h + cos(b) * r;
      Y = w * sin(b) * r + (v === 1 ? -23 * (1 - t) * i / n : 0);
      k = v === 0 ? 1 - 2 * sat((t - .94 + q) * 8) : 1;
      z = r + (v === 3 ? i * 2 : 7);
      arc(h + cos(b - k * 1.8) * z, Y - w * sin(b) * r + w * sin(b - k * 1.8) * z,
        h + cos(b - k * .9) * z * 1.42, Y - w * sin(b) * r + w * sin(b - k * .9) * z * 1.42,
        X, Y, 2.7, C, .76 * fade);
      D.line(g, X + k * 7 * sin(b), Y - k * 7 * w * cos(b), X, Y, 1, L, fade);
      gem(X, Y, (v === 2 ? 9 : 5) + kick * 2, b + k * pi / 2, i / n + f, fade);
      D.spark(g, X + 5 * cos(b), Y + 4 * sin(b), 2.8, L, fade);
    }
    ripple(h, 4, 6 + 25 * (1 - t) + 31 * out, w, L, .64 * fade);
  } else if (m === 'fault') {
    // 지면을 누른 힘이 금을 따라 달리고, 갈라진 끝에서 파편이 튀어 오른다.
    n = [6, 6, 4, 3, 4][v];
    u = sin(pi * t * [2, 3, 3, 3, 1][v]);
    r = 9 + 13 * abs(u) + 25 * out;
    ripple(0, 5, r, .47, C, fade);
    if (v === 3) ripple(0, 5, r + 3, .47, L, .8 * fade);
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      a = tau * (i + .35) / n + (v === 0 ? t * pi : 0);
      X = r * cos(a);
      Y = 5 + .47 * r * sin(a);
      if (v === 4) X = s * r;
      k = X * .55 + s * 4;
      z = Y * .58 + 4 * sin(a);
      h = (v === 2 ? Math.max(0, s * u) * 25 : abs(u) * (v === 3 ? 26 : 12)) + (14 + i % 3 * 6) * 4 * q * (1 - q);
      D.line(g, 0, 5, k, z, 1.6, C, .83 * fade);
      D.line(g, k, z, X, Y, 1.1, L, fade);
      D.line(g, X, Y, X + s * 4 * out, Y - h, 2.2, C, .65 * fade);
      gem(X + s * 4 * out, Y - h, 5 + 3 * kick, a - s * out * pi, f + i / n, fade);
      D.spark(g, X - 3, Y - h * .54, 2.8, L, fade);
    }
  } else if (m === 'echo') {
    // 먼저 친 자리는 낮게 번지고 마지막 파장은 공중까지 들어 올린다.
    beats = v === 1 ? [.32, .43, .54, .65, 1] : v === 2 ? [.23, .37, .51, 1] : v === 3 ? [1] : [.18, 1];
    for (i = 0; i < beats.length; i++) {
      u = sat((t - beats[i]) * 1.6 + q);
      if (u > 0 && u < 1) ripple(0, 5, 4 + 34 * u * (2 - u), .34 + .5 * u, i % 2 ? C : L, 1 - u);
    }
    n = [5, 4, 5, 6, 6][v];
    for (i = 0; i < n; i++) {
      s = i % 2 ? 1 : -1;
      a = i * tau / n + (v === 2 ? 1.3 * sin(3 * pi * t) : .43);
      r = 10 + (v === 1 ? 6 : 16) * (1 - t) + 25 * out;
      X = r * cos(a);
      Y = r * sin(a) * (.61 + .31 * out);
      if (v === 4) { X = s * r; Y = 7 * (Math.floor(i / 2) - 1); }
      h = v === 1 ? 15 * abs(sin(pi * 5 * t)) : v === 3 ? 11 * sin(tau * t + a) : 6 * s;
      k = v === 0 ? -13 * s * sin(pi * t) : 0;
      arc(X * .42, Y * .42, X + k, Y - h - s * 8, X, Y - h, 2.3, C, .78 * fade);
      D.line(g, X, Y - h, X + 6 * cos(a), Y - h + 6 * sin(a), 1.1, L, fade);
      gem(X, Y - h, 5 + 2 * kick, v === 4 ? (s < 0 ? pi : 0) : a, f + i / n, fade);
      D.spark(g, X + k * .5, Y - h + s * 4, 2.5, L, fade);
    }
  } else if (m === 'surge') {
    // 물기둥이 솟기 전에 발밑에서 물결을 모은다. 마지막엔 꺾인 포말이 작은 방울로 흩어진다.
    n = [6, 5, 4, 3][v];
    for (i = 0; i < 3; i++) {
      u = sat((t - i * .14) * 1.37);
      ripple(0, 6, 5 + 21 * (v === 1 ? u : 1 - u) + out * (v === 1 ? 8 : 29 - i * 7), .36, i === 1 ? L : C, fade * .8);
    }
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = j < 0 ? -1 : 1;
      u = sat((t - .21 * abs(j)) / (1 - .21 * abs(j)));
      w = v === 3 ? 18 : 9;
      X = j * w + (v === 2 ? -15 * (1 - t) + out * 18 : s * out * 11);
      Y = 6 - (v === 0 ? 39 - 7 * abs(j) : v === 3 ? 28 : 18 + 7 * abs(j)) * (u * u - q * q);
      h = v === 3 || v === 2 ? 13 : s * (v === 1 ? -11 : 8);
      arc(j * w, 9, X - h, Y - 2, X, Y, 4.5, C, .65 * fade);
      arc(j * w + 2, 7, X - h + 2, Y - 4, X, Y, 1, L, fade);
      gem(X, Y, (v === 3 ? 8 : 5) + 2 * kick, -.5 * pi + h * .07 + s * out * pi, f + i / n, fade);
      D.spark(g, X + h * .4, Y - 5, 2.9, L, fade);
      D.line(g, X - 3, Y + 5, X - 6, Y + 8, 1.2, L, fade);
    }
  } else if (m === 'tow') {
    // 닻줄이 팽팽해지는 순간 끌려오는 고리와, 반대로 밀려나는 고리를 구분한다.
    g.rotate(p.angle);
    B = v === 0 || v === 3;
    n = v === 1 ? 3 : 5;
    u = B ? sat(t * 3.67) : t * t;
    X = -len * (1 - u) + (B ? -19 : 29) * out;
    h = (1 - t) * (B ? 11 : 6);
    for (i = 0; i < n; i++) {
      j = i / (n - 1);
      z = B ? t < .27 ? j : j * (1 - .5 * sin(pi * (t - .27) / .73)) : j;
      k = -len + (X + len) * z;
      a = tau * (z + 1.4 * t);
      Y = h * sin(a) + (v === 1 ? (i - 1) * 9 : 0);
      r = v === 2 ? 8 + j * 10 + kick * 5 : 4 + 2 * j;
      if (i) {
        D.line(g, w, d, k, Y, 2.3, C, .72 * fade);
        D.line(g, w, d, k, Y, .85, L, fade);
      }
      if (v === 2) {
        g.save();
        g.translate(k, Y);
        g.rotate(pi / 2);
        ripple(0, 0, r, .24, L, fade);
        g.restore();
      }
      gem(k, Y, (i === n - 1 ? 8 : 4) + kick, v === 0 ? a : 0, j + f, fade);
      D.spark(g, k + 2, Y - r * .64, 2.5, L, fade);
      w = k;
      d = Y;
    }
    if (B) {
      D.line(g, -len, 0, X, 0, 3.4, C, .75 * kick);
      D.line(g, -len, 0, X, 0, 1, L, kick);
    }
  }
  g.restore();
});

})(DS.stellar);
