(function (A) {
'use strict';
// 사교의 어둠은 가장자리에 빛을 남긴다. 마지막 박에 모였다가 바깥으로 풀린다.
A.register('sha', {
  dracula:      ['ebb',     'petal',   '#ee1b56', '#ffb594', 0],
  faust:        ['lattice', 'halo',    '#e88c16', '#fcffbc', 0],
  nostradamus:  ['press',   'ward',    '#8f3deb', '#f9adff', 0],
  darthvader:   ['press',   'claw',    '#fb233b', '#ffd1c5', 2],
  frankenstein: ['ebb',     'tide',    '#7830ed', '#bbffec', 4],
  wednesday:    ['lattice', 'feather', '#9547cd', '#d4ff93', 1],
  gumiho:       ['ebb',     'halo',    '#ed388d', '#cbffff', 1],
  medusa:       ['surge',   'arrow',   '#ed3687', '#ffebcf', 0],
  jekyll:       ['eclipse', 'blade',   '#e41947', '#ffefa1', 5],
  phantom:      ['press',   'rune',    '#d14b8b', '#ffd791', 1],
  muyeong:      ['eclipse', 'claw',    '#9f38d6', '#ffcf53', 0],
  narutto:      ['eclipse', 'flame',   '#bd1e4c', '#ff9974', 1],
  tanosu:       ['mirror',  'prism',   '#9954f4', '#ffe590', 0],
  beida:        ['ebb',     'spike',   '#18b76a', '#d4ffaf', 2],
  doom:         ['press',   'spike',   '#18b48e', '#ecff87', 3],
  mystique:     ['mirror',  'scale',   '#2769e6', '#9cffff', 1],
  ghost:        ['surge',   'feather', '#6198b7', '#ddffff', 1],
  light:        ['fall',    'feather', '#be295e', '#fff7e5', 4],
  dio:          ['fall',    'chime',   '#f0a321', '#ffffae', 1],
  madara:       ['fall',    'star',    '#f16033', '#fff19c', 0],
  makima:       ['press',   'rune',    '#f04e36', '#ffeda3', 4],
  mahito:       ['surge',   'tide',    '#3475c9', '#b8ffe4', 2],
  hisoka:       ['lattice', 'petal',   '#fc3985', '#faff94', 4],
  sooyoung:     ['eclipse', 'flame',   '#6721db', '#fbabff', 2],
  frank:        ['fork',    'ward',    '#30bba1', '#f1ff73', 2],
  agwi:         ['fall',    'rune',    '#eb4932', '#fff9c8', 2],
  joker:        ['mirror',  'leaf',    '#9d35e8', '#baff74', 2],
  snape:        ['ebb',     'leaf',    '#1dafa9', '#ddfff8', 3],
  sauron:       ['eclipse', 'halo',    '#f14a17', '#fff290', 3],
  orochimaru:   ['surge',   'scale',   '#9149da', '#efff96', 3],
  doflamingo:   ['lattice', 'spike',   '#f354aa', '#fffac0', 2],
  chrollo:      ['lattice', 'rune',    '#7270c9', '#efdcff', 3],
  douma:        ['mirror',  'prism',   '#30bfdc', '#efffff', 3],
  palpatine:    ['fork',    'star',    '#6146fd', '#9ffcff', 0],
  bellatrix:    ['fork',    'blade',   '#65ba32', '#eeff9b', 1],
  raven:        ['eclipse', 'claw',    '#ad246e', '#ffaaa1', 4],
  aura:         ['press',   'scale',   '#ae56cc', '#fff29d', 5],
  hela:         ['surge',   'blade',   '#0db67a', '#cdffbe', 4],
  ryuk:         ['fall',    'petal',   '#f02a3d', '#faff92', 3]
}, function (g, p, f, x, y, D) {
  var v = p.v, C = p.hue, L = p.light, K = '#1b0d32';
  var pi = Math.PI, tau = 2 * pi, sin = Math.sin, cos = Math.cos, sat = D.sat;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit));
  var out = q * (2 - q), fade = 1 - q * q, kick = sat(1 - 6 * (1 - t) - 3 * q);
  var i, j, n, s, a, b, u, r, w, h, X, Y, U, V, color, power;
  function gem(xx, yy, size, angle, spin, alpha) {
    D.gem(g, p.model, xx, yy, size, angle, spin, C, L, alpha);
  }
  // 두 끝이 가늘어지는 붓자국. 같은 곡선을 따라 빛 알갱이가 달린다.
  function sweep(ax, ay, bx, by, cx, cy, width, edge, alpha) {
    var dx = cx - ax, dy = cy - ay, len = Math.sqrt(dx * dx + dy * dy) || 1;
    g.save();
    g.globalAlpha *= alpha;
    g.beginPath();
    g.moveTo(ax, ay);
    g.quadraticCurveTo(bx, by, cx, cy);
    g.quadraticCurveTo(bx - width * dy / len, by + width * dx / len, ax, ay);
    g.fillStyle = K;
    g.fill();
    g.strokeStyle = edge;
    g.lineWidth = 1;
    g.stroke();
    g.restore();
  }
  function pulse(at, width) { return sat(1 - Math.abs(t - at) / width); }
  g.save();
  g.translate(x, y);
  g.lineJoin = 'round';

  if (p.mode === 'ebb') {
    // 세 번 거두는 밤, 아홉 갈래 부채, 일곱 파편, 세 잎, 낙하하는 소용돌이.
    n = [6, 9, 7, 3, 5][v];
    power = v === 1 ? pulse(.28,.07) + pulse(.4,.07) + pulse(.52,.07) + pulse(.64,.07) :
      v === 0 ? pulse(.56,.11) + pulse(.78,.11) : v === 3 ? pulse(.65,.09) + pulse(.8,.09) : 0;
    h = v === 4 ? -24 + 17 * t * t : -11 - 5 * sin(pi * t);
    D.glow(g, 0, h, 13 + 7 * kick, C, .55 * fade);
    for (i = 0; i < n; i++) {
      a = v === 1 ? -pi / 2 + (i - 4) * (.14 + .37 * sat(3 * t)) :
        tau * i / n + (v === 4 ? -5 : v === 3 ? -1.6 : 2.3) * t + out;
      r = 30 - 5 * power - 14 * t * t + 20 * out;
      X = r * cos(a);
      Y = r * sin(a) * (v === 4 ? .53 : .87) + h * .45;
      b = a + (v === 2 ? .2 : v === 1 ? .3 * sin(a + 7 * f) : 1.16);
      U = (r + 8) * cos(b);
      V = h + (r + 6) * sin(b) * .6;
      sweep(X, Y, U, V, 0, h, v === 2 ? 3 : 7, i % 3 ? C : L, .85 * fade);
      u = q > 0 ? 1 - out : (t * (v === 1 ? 4 : 2) + i / n) % 1;
      b = 1 - u;
      D.spark(g, X * b * b + 2 * U * u * b, Y * b * b + 2 * V * u * b + h * u * u, 2 + power, L, fade);
      if (v !== 1 || i % 2 === 0) gem(X, Y, 4 + 1.3 * kick, a + pi, f + i / n, .87 * fade);
    }
    if (v !== 2) gem(0, h, 5 + 3 * t + 2 * power, -.6 * f, f, fade);
    D.ring(g, 0, h, 6 + 4 * t + 24 * out, 1.5 + power, L, .78 * fade);

  } else if (p.mode === 'lattice') {
    // 매듭을 당겨 팽팽하게 했다가 실을 튕긴다. 다섯 줄은 색마다 한 박씩 뒤처진다.
    n = [6, 4, 5, 6, 4][v];
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = i % 2 ? -1 : 1;
      color = v === 2 ? ['#ff6677','#ffbc4d','#82ffc3','#60ccff','#eb8fff'][i] : C;
      u = sat((t - .07 * i) / (1 - .07 * i));
      a = v === 0 ? s * .86 : v === 2 ? j * -.16 : i * pi / n + (v === 3 ? 1.5 * f : .18);
      g.save();
      g.rotate(a);
      X = j * (v === 2 ? 7 : v === 0 ? 6 : 3);
      Y = -32 + u * u * (v === 2 ? 44 : 27 + j * 3) + 19 * out;
      w = (1 - u) * (v === 4 ? 26 * sin(tau * t) : 15) + 20 * sin(2 * pi * q) * fade;
      U = X + s * w;
      D.line(g, X, -33, U, Y, 2.6, K, .75 * fade);
      D.line(g, X, -33, U, Y, 1.1, color, fade);
      D.line(g, U, Y, v === 2 ? X : -X, 32, 1, L, .76 * fade);
      if (v === 0) D.ring(g, (X + U) / 2, (Y - 33) / 2, 2.7, 1.2, L, fade);
      if (v === 1) D.ring(g, U, Y, 4 + out * 10, 1.5, L, fade);
      gem(U, Y, 4.5 + kick, pi / 2 + s * w * .05, u + i / n, fade);
      g.restore();
    }
    if (v === 3) D.ring(g, 0, 0, 11 + out * 25, 1.2, C, fade);
    D.spark(g, 0, -7, 3 + 4 * kick, L, fade);

  } else if (p.mode === 'press') {
    // 가두는 벽, 내려앉는 천장, 조이는 고리, 솟는 기둥, 쐐기, 저울의 추.
    n = [4, 5, 3, 6, 3, 2][v];
    power = v === 2 ? pulse(.14,.11) + pulse(.57,.11) : 0;
    if (v === 5) {
      h = -35 + 25 * t * t * t - 17 * out;
      b = 9 * sin(tau * t) * (1 - t);
      D.line(g, -17, h + b, 17, h - b, 2, L, fade);
    }
    for (i = 0; i < n; i++) {
      s = i % 2 ? -1 : 1;
      j = i - (n - 1) / 2;
      a = v === 0 ? i * pi / 2 : v === 2 ? i * tau / n + 2 * f :
        v === 3 ? pi : v === 4 ? j * .65 : 0;
      g.save();
      g.rotate(a);
      X = v === 1 || v === 3 ? 10 * j : v === 5 ? 34 * j : 0;
      Y = -31 + (v === 0 ? 21 : 25) * t * t * t + 6 * power - 17 * out;
      if (v === 5) Y += b * s;
      if (v === 3) Y += (i % 3) * 3;
      w = v === 1 || v === 3 ? 4 : v === 5 ? 9 : 14 - 4 * kick;
      h = v === 0 || v === 2 ? 6 : 11;
      D.line(g, X, Y - h, X, Y, w * 1.9, K, .51 * fade);
      D.line(g, X - w, Y - h, X - w, Y, 1.5, C, fade);
      D.line(g, X + w, Y - h, X + w, Y, 1, L, .8 * fade);
      D.line(g, X - w, Y, X + w, Y, 1.6, L, fade);
      gem(X, Y, 5 + power + kick, pi / 2, f * .67 + i / n, fade);
      g.restore();
    }
    D.ring(g, 0, 0, 21 - 12 * t - power * 4 + 29 * out, 1.6, C, fade);
    D.glow(g, 0, -6, 18, C, .45 * kick);

  } else if (p.mode === 'surge') {
    // 1열을 따라 퍼지는 화살, 잔상, 굴절, 여덟 물결과 바닥에서 돋는 칼날.
    g.rotate(p.angle);
    n = [3, 5, 4, 8, 6][v];
    r = Math.max(36, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = i % 2 ? -1 : 1;
      u = sat((t - i * .05) / (1 - i * .05));
      X = -r * (1 - u * (.57 + .43 * u)) + 32 * out;
      Y = j * (v === 3 ? 3 : 6) * (1 - .55 * u + .84 * out);
      if (v === 1) X -= Math.abs(j) * 8 * u;
      if (v === 4) X += 8 * j * u - 16 * out;
      b = v === 0 ? j * 10 : v === 4 ? 21 : 14 * sin(f * 10 + i * 1.6);
      U = v === 4 ? X - 14 : Math.max(-r, X - 43);
      V = v === 4 ? 23 : Y + s * 5;
      sweep(U, V, (X + U) * .5, b + Y, X, Y, v === 3 ? 3 : 6, i % 3 ? C : L, .84 * fade);
      D.spark(g, (X + U) * .5, (Y * 3 + V) * .25 + b * .5, 2, L, fade);
      if (v !== 3 || i % 2 === 0) gem(X, Y, 5 + kick + (v === 0 && !j ? 3 : 0), v === 4 ? -1.08 : -.03 * b, f + i / n, fade);
    }
    D.ring(g, 0, 0, 5 + 25 * out, 1.3, L, sat(t * 4 - 3) * fade);

  } else if (p.mode === 'eclipse') {
    // 해를 가리는 얇은 그믐달에서 불씨가 떨어지거나 칼날이 여러 방향으로 흩어진다.
    n = [3, 3, 5, 6, 4, 6][v];
    h = -21 + 7 * t * t - 5 * out;
    power = v === 0 ? pulse(.4,.09) + pulse(.52,.09) + pulse(.64,.09) : 0;
    r = 9 + 4 * t + 8 * out;
    D.glow(g, 0, h, 19, C, .57 * fade);
    D.ring(g, 0, h, r, 2, L, fade);
    sweep(-r, h, 0, h - r * 2, r, h, 3 + 13 * t, C, fade);
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      a = v === 0 ? .65 : v === 1 || v === 2 ? pi : tau * i / n + (v === 3 ? 3 : -1) * t + out;
      g.save();
      g.rotate(a);
      X = v < 3 ? j * (8 + out * 4) : 8 + out * 16;
      Y = -29 + 20 * t * t + (v === 2 ? 7 * sin(pi * t) : 0) + power * 5;
      b = v === 1 || v === 2 ? 13 * sin(i + 8 * f) : 19;
      sweep(X, Y, X + b, -4, X - 4, 22 + 8 * out, 7, i % 2 ? L : C, fade);
      gem(X, Y, 5 + power + kick, -pi / 2, f + i / n, fade);
      D.spark(g, X - 4, 22 + 8 * out, 2 + kick, L, fade);
      g.restore();
    }

  } else if (p.mode === 'fall') {
    // 두 번 낙하, 다섯 번의 정지, 밑에서 미끄러지는 한 장, 튕기는 열매, 잉크 궤적.
    n = [2, 6, 3, 1, 3][v];
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = i % 2 ? -1 : 1;
      a = v === 0 ? .65 + .35 * i : v === 1 && i < 5 ? (.6 + i * .1) / 1.55 :
          v === 2 ? [.385, .57, 1][i] : 1;
      u = sat(t / a);
      b = sat((t - a) * 4 + out);
      X = v === 1 ? (i - 2) * 11 : v === 0 ? s * (26 - 19 * u) : v === 4 ? j * 10 + 9 * sin(u * tau) : 6 * j;
      Y = -35 + 34 * u * u * u;
      if (v === 1 && i === 5) X = 0;
      if (v === 2 && i === 0) { X = -34 + 38 * u; Y = 9 - 3 * u; }
      if (v === 3) X = 7 * sin(pi * t) + 14 * out;
      Y -= (v === 3 ? 21 : 9) * sin(pi * b);
      U = v === 0 ? s * 30 : v === 2 && !i ? -36 : X + s * 4;
      V = v === 2 && !i ? 11 : -41;
      w = v === 1 && i === 5 ? 11 : v === 0 || v === 3 ? 9 : 5;
      sweep(U, V, X + 5 * s, (Y + V) / 2, X, Y, w, C, .76 * (1 - b));
      D.spark(g, U, V, 2 + u, L, 1 - b);
      gem(X, Y, w + kick, 1.5 + j * .28, f + j * .1, (1 - b * b) * (1 - .31 * u * u));
      if (u === 1) D.ring(g, X, 4, 4 + b * (12 + w), 1.4, L, 1 - b);
    }
    D.line(g, -13 - 23 * out, 7, 13 + 23 * out, 7, 1.8, C, sat(t * 2 - 1) * fade);

  } else if (p.mode === 'mirror') {
    // 세운 거울이 둘로 갈라지고, 반사된 빛이 바닥을 따라 미끄러진다.
    n = [6, 2, 3, 5][v];
    power = v === 0 ? pulse(.465,.13) : 0;
    for (i = 0; i < n; i++) {
      j = i - (n - 1) / 2;
      s = i % 2 ? -1 : 1;
      a = i * tau / n + t * pi;
      X = v === 0 ? cos(a) * (26 - 13 * t - 7 * power + 19 * out) :
        v === 1 ? s * (24 - 14 * t + 22 * out) * cos(pi * t) : j * (12 + 3 * out);
      Y = v === 0 ? sin(a) * 19 : v === 1 ? s * 11 * sin(pi * t) : 4 * cos(i + 8 * f);
      h = v === 3 ? 13 + 6 * cos(j) : 11 + 3 * power;
      w = v === 2 ? 9 * sin(a * 2) : 7 * s * (1 - t + out);
      sweep(X - w, Y - h, X - 11 * s, Y, X + w, Y + h, -18 * s, C, .83 * fade);
      D.line(g, X - w, Y - h, X + w, Y + h, 1, L, .77 * fade);
      gem(X, Y, 6 + power + kick, -pi / 2 + w * .05, f + i / n, fade);
      D.line(g, X + w, Y + h, X + w + 9 * s * out, Y + h + 5, 1.3, C, fade);
      D.spark(g, X - w, Y - h, 2.4 + power, L, fade);
    }

  } else if (p.mode === 'fork') {
    // 번개는 세 차례 꺾이고, 독은 네 곳으로 뻗으며, 풀려난 봉인은 양옆으로 갈라진다.
    n = [3, 4, 5][v];
    power = v === 0 ? pulse(.143,.11) + pulse(.571,.11) : v === 1 ? pulse(.143,.13) : 0;
    for (i = 0; i < n; i++) {
      a = v === 0 ? (i - 1) * .88 : i * tau / n + .7 * t;
      g.save();
      g.rotate(a);
      s = i % 2 ? -1 : 1;
      X = s * (6 + 5 * sin(17 * f + i));
      Y = -19 - 4 * cos(22 * f + i);
      h = -32 + (v === 2 ? 10 * t - 14 * out : 4 * power);
      U = v === 1 ? 13 * out : 3;
      V = -13 + 9 * t + 4 * power - out * 12;
      g.beginPath();
      g.moveTo(0, h);
      g.lineTo(X, Y);
      g.lineTo(-X * .6, Y + 4);
      g.lineTo(U, V);
      g.strokeStyle = C;
      g.lineWidth = 3.2 + power;
      g.stroke();
      g.strokeStyle = L;
      g.lineWidth = 1.1 + .8 * kick;
      g.stroke();
      D.line(g, X, Y, X + s * 10, Y + 8, 1, L, .81 * fade);
      D.spark(g, U, V, 3 + 2 * power, L, fade);
      gem(0, h, 5 + kick + power, pi / 2, f + i / n, fade);
      g.restore();
    }
    D.ring(g, 0, 0, 10 + 6 * power + 23 * out, 1.4, C, fade);
    D.glow(g, 0, -4, 15, L, .42 * (power + kick));
  }
  g.restore();
});

})(DS.stellar);
