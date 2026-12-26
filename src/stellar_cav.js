(function (A) {
'use strict';
// 기병. 길게 남는 잔광은 달린 방향으로, 발굽과 포탄은 땅을 기준으로 그린다.
A.register('cav', {
  gwanggaeto:   ['hoof',    'scale',   '#ff7724', '#fff1a0', 0],
  napoleon:     ['lob',     'flame',   '#ff4b17', '#fff3ad', 0],
  alexander:    ['lance',   'spike',   '#ff9827', '#fffbbb', 0],
  gwakjaeu:     ['guard',   'petal',   '#f6203d', '#ffda86', 0],
  lubu:         ['lance',   'blade',   '#eb133e', '#ffce70', 1],
  hannibal:     ['bolt',    'claw',    '#2094ff', '#d5ffff', 0],
  gangkamchan:  ['surge',   'tide',    '#127fe9', '#7effed', 0],
  ondal:        ['lance',   'scale',   '#e0762b', '#fff7ae', 2],
  donquixote:   ['lance',   'blade',   '#d62c5f', '#fcff9e', 3],
  mulan:        ['surge',   'petal',   '#649bfa', '#ffebff', 1],
  dalma:        ['surge',   'halo',    '#8878ff', '#fff7c2', 2],
  taku:         ['bend',    'tide',    '#25bde3', '#ffedb1', 0],
  skat:         ['lob',     'ward',    '#eb414e', '#caffff', 2],
  jjangi:       ['lance',   'prism',   '#3981ff', '#fffc8f', 4],
  cassie:       ['lob',     'prism',   '#9f52f5', '#ffe5ff', 3],
  dpool:        ['relay',   'blade',   '#ff284b', '#ffd9ac', 0],
  walker:       ['guard',   'ward',    '#4479ef', '#ffe3c5', 1],
  minato:       ['relay',   'halo',    '#ffaf03', '#fffca1', 1],
  maitogai:     ['bend',    'flame',   '#ff281b', '#ffca67', 1],
  buggy:        ['lob',     'star',    '#fb387f', '#ffe559', 1],
  zenitsu:      ['bolt',    'blade',   '#ffac03', '#ffffb6', 2],
  yoruichi:     ['relay',   'chime',   '#9d39ff', '#ffe999', 2],
  denji:        ['guard',   'claw',    '#fb4417', '#ffef60', 2],
  hani:         ['bend',    'feather', '#ed3a78', '#ffdb90', 2],
  rak:          ['lance',   'spike',   '#de6127', '#ffd484', 5],
  kiyoung:      ['bend',    'leaf',    '#ffb61d', '#e9ff7e', 3],
  flash:        ['relay',   'flame',   '#ff3b15', '#ffef65', 3],
  woody:        ['bend',    'rune',    '#c58823', '#bcff71', 4],
  donkey:       ['surge',   'leaf',    '#87be36', '#ffed98', 3],
  eomer:        ['hoof',    'feather', '#ecaa38', '#efffff', 1],
  drogo:        ['lob',     'claw',    '#bd3c24', '#ffd994', 4],
  valkyrie:     ['lance',   'feather', '#54acff', '#fff6bd', 6],
  mumen:        ['guard',   'halo',    '#41bc62', '#fffeb4', 3],
  iida:         ['surge',   'spike',   '#306aff', '#97faff', 4],
  quicksilver:  ['relay',   'feather', '#5ba5f6', '#f5ffff', 4],
  dash:         ['bend',    'arrow',   '#ff6831', '#fffa7d', 5],
  jessie:       ['surge',   'chime',   '#e65028', '#fff379', 5],
  grievous:     ['guard',   'blade',   '#15d4a3', '#aeedff', 4],
  kakashi:      ['bolt',    'spike',   '#9637fe', '#f9cfff', 1]
}, function (g, p, f, x, y, D) {
  var mode = p.mode, v = p.v, c = p.hue, l = p.light;
  var pi = Math.PI, tau = 2 * pi, sin = Math.sin, cos = Math.cos, abs = Math.abs, sat = D.sat;
  var t = sat(f / p.hit), q = sat((f - p.hit) / (1 - p.hit)), out = q * (2 - q);
  var fade = 1 - q * q, strike = sat(1 - (1 - t) * 6 - 2.2 * q);
  var len = Math.max(31, Math.sqrt(p.dx * p.dx + p.dy * p.dy));
  var X, Y, u, w, i, a, b, r, n, s, h, k, ox, oy, d, z;
  function gem(X, Y, radius, angle, turn, alpha) {
    D.gem(g, p.model, X, Y, radius, angle, turn, c, l, alpha);
  }
  function curve(X, Y, cx, cy, ex, ey, width, color, alpha) {
    g.save();
    g.lineWidth = width;
    g.strokeStyle = color;
    g.globalAlpha *= alpha;
    g.beginPath();
    g.moveTo(X, Y);
    g.quadraticCurveTo(cx, cy, ex, ey);
    g.stroke();
    g.restore();
  }
  function ripple(X, Y, radius, width, color, alpha, aspect) {
    g.save();
    g.translate(X, Y);
    if (aspect > 1) {
      g.scale(1 / aspect, 1);
      radius *= aspect;
    } else g.scale(1, aspect);
    D.ring(g, 0, 0, radius, width, color, alpha);
    g.restore();
  }
  function bend(u) {
    // 안쪽으로 기울기, 크게 휘기, 마지막 곡선, 도약, 물결, 짧은 보폭.
    if (v === 0) return 16 * sin(u * pi) * sin(u * pi * 1.5);
    if (v === 1) return -25 * sin(pi * u * u);
    if (v === 2) return -17 * sin(tau * u);
    if (v === 3) return -15 * abs(sin(tau * u));
    if (v === 4) return 10 * sin(2 * tau * u);
    return 5 * sin(3 * tau * u);
  }
  g.save();
  g.translate(x, y);
  if (mode !== 'lob' && mode !== 'hoof') g.rotate(p.angle);
  if (strike) D.glow(g, 0, 0, 19, c, .52 * strike);
  if (mode === 'hoof') {
    // 마지막 박자까지 울림을 겹쳐 땅이 넓어지는 느낌을 준다.
    n = v ? 3 : 4;
    for (i = 0; i < n; i++) {
      u = (t - (v ? (.38 + .16 * i) / 1.36 : (.34 + .16 * i) / 1.4)) * (v ? 3.3 : 4.7);
      s = i % 2 ? 1 : -1;
      if (u > -.55 && u < 1) {
        X = v ? 38 * u : s * (10 + i * 3);
        Y = v ? 11 * (i - 1) : (i - 1) * 5;
        if (v) curve(X - 20, Y - 6, X - 9, Y + 1, X, Y, 2.2, l, 1 - abs(u));
        gem(X, Y + Math.min(0, u) * 43, 6, v ? -.25 : pi / 2, u, 1 - abs(u));
        if (u > 0) ripple(X, Y, 3 + 17 * u, 2, c, 1 - u, .48);
      }
    }
    r = 12 + 13 * t + 15 * out;
    ripple(0, 3, r, 1.6, c, .8 * fade, .62);
    ripple(0, 3, r - 3, 1, l, .62 * fade, .62);
    for (i = 0; i < 4; i++) {
      a = pi * (.25 + i * .5) + t * 1.9;
      X = cos(a) * r; Y = 3 + sin(a) * r * .62;
      h = 20 * sin(pi * sat((t - .55) / .45)) + 11 * sin(pi * q);
      D.line(g, X, Y, X, Y - h, 1.6, l, .7 * fade);
      gem(X, Y - h, 4 + t * 2, v ? -.7 : a, f + i / 4, fade);
    }
    if (q) ripple(0, 3, 9 + 31 * out, 3 - 2 * q, l, fade, .65);
  } else if (mode === 'lob') {
    // 지면의 그림자는 그대로 두고, 포물선의 높이만큼 탄두와 가른다.
    u = t * (.6 + .4 * t);
    X = -len * cos(p.angle) * (1 - u);
    Y = -len * sin(p.angle) * (1 - u);
    h = v === 1 ? 23 * abs(sin(tau * u)) : (v === 2 ? 9 : 29) * sin(pi * u);
    r = v === 2 ? 2 + 10 * sat((t - .72) * 4) : 6 + 3 * t;
    ripple(X, Y + 4, r + 2 + 27 * out, 1.8, c, .8 * fade, .46);
    n = v === 4 ? 3 : v === 3 ? 4 : 2;
    for (i = 0; i < n; i++) {
      a = tau * (i / n + (v === 4 ? 2.5 : .65) * t);
      b = v === 3 ? 16 : 6;
      ox = X + cos(a) * b * sin(pi * t);
      oy = Y - h + sin(a) * b * sin(pi * t);
      curve(ox - 18 * cos(p.angle), oy - 14 * sin(p.angle) + 15 * cos(pi * u),
        X - 5 * cos(p.angle) - 9 * sin(a), Y - h + 11 * cos(a), ox, oy,
        2, i ? c : l, .72 * (1 - out));
      if (v >= 3 && !q) gem(ox, oy, 3.7, a, t, .8 * sat(5 * (1 - t)));
    }
    gem(X, Y - h, r, p.angle + pi * t, f * 1.4, .94 * (1 - out));
    if (q) for (i = 0; i < 10; i++) {
      a = tau * i / 10 + v;
      X = cos(a) * (9 + 29 * out);
      Y = sin(a) * (5 + 15 * out) - (16 + 11 * (i % 3)) * sin(pi * q) + 8 * q;
      D.line(g, X - 5 * cos(a), Y + 7 * cos(pi * q), X, Y, 1.4, c, fade);
      if (i % 2) gem(X, Y, 4.8 - 1.7 * q, a + q * pi, q + i / 5, fade);
      else D.spark(g, X, Y, 2.5, l, fade);
    }
  } else if (mode === 'lance') {
    // 쐐기 대열. 앞의 세 찌르기는 번갈아 사선으로 들어와 마지막 긴 창에 모인다.
    n = v === 6 ? 7 : (v === 1 || v === 3 ? 3 : 5);
    for (i = 0; i < n; i++) {
      s = i - (n - 1) / 2;
      a = s * (v === 1 ? 1.05 : v === 5 ? .48 : .24);
      u = t * t;
      if (v === 0 && i < 3) {
        w = (t - (.36 + i * .18) / 1.3) * 6;
        u = Math.max(u, sat(1 - abs(w)));
      }
      k = v === 3 ? (1 - u) * (s + 1.6) : 0;
      h = v === 4 ? 0 : (v === 6 ? 6 : 3) * abs(s);
      X = -len * (1 - u) - h + cos(a) * out * 32;
      Y = s * (4 + (1 - u) * (v === 2 ? 10 : 5)) + 16 * sin(k) + sin(a) * out * 26;
      if (v === 5) Y += sin(pi * u) * (i % 2 ? 8 : -8);
      b = a * out + k;
      d = 11 + (s ? 7 : 17) * t;
      ox = X - d * cos(b); oy = Y - d * sin(b);
      D.line(g, ox, oy, X, Y, v === 4 ? 4.3 : 3, c, .49 * fade);
      D.line(g, ox, oy, X, Y, s ? 1 : 1.7, l, .87 * fade);
      gem(X, Y, (s ? 5 : 9) + strike, b, f * .8 + i / n, fade);
      if (q) D.spark(g, X + 4 * cos(b), Y + 4 * sin(b), 2.1, l, fade);
    }
    if (strike) {
      curve(-9, -23, 21, 0, -9, 23, 3.4, c, .8 * strike);
      curve(-7, -22, 22, 0, -7, 22, 1.2, l, strike);
    }
  } else if (mode === 'guard') {
    // 맞기 전에는 회전, 맞은 뒤에는 바깥을 향해 펼치고 다시 몸 가까이로 접는다.
    n = v === 2 ? 6 : v === 3 ? 2 : 4;
    X = v === 0 || v === 4 ? 0 : -len * (1 - t * t);
    r = 13 + 6 * sin(pi * t) + 16 * sin(pi * out);
    for (i = 0; i < n; i++) {
      a = tau * (i / n + (v === 0 ? -1 : 1) * (t * (.65 + .18 * v) + .4 * out));
      if (v === 1) a = .68 * (i - 1.5) + .5 * sin(t * tau);
      u = v === 3 ? .8 : 1;
      ox = X + r * cos(a); oy = r * sin(a) * u;
      s = v === 0 ? -1 : 1;
      b = a - (v === 3 ? 1.6 : .86) * s;
      h = r + (v === 0 ? 14 : 6);
      curve(X + r * cos(b), r * sin(b) * u, X + h * cos(b + .28 * s),
        h * sin(b + .28 * s) * u, ox, oy, 3.2, c, .66 * fade);
      curve(X + r * cos(b), r * sin(b) * u, X + (h - 2) * cos(b + .28 * s),
        (h - 2) * sin(b + .28 * s) * u, ox, oy, 1, l, fade);
      gem(ox, oy, v === 3 ? 9 : 6.5, a + s * (1 - strike) * 1.2, f + i / n, fade);
      if (v === 3) D.ring(g, ox, oy, 10, 1.1, l, fade);
      else D.spark(g, X + (r + 7) * cos(a), (r + 7) * sin(a), 2, l, fade);
    }
    D.ring(g, X, 0, r - 4, 1.4, l, .55 * fade);
  } else if (mode === 'surge') {
    // 물결과 눈보라는 두 차례 지나간다. 뒤따르는 동심파는 보폭에 맞춰 벌어진다.
    n = v === 2 ? 3 : v === 5 ? 5 : 4;
    for (i = 0; i < n; i++) {
      u = t;
      if (v <= 1 && i % 2) u = t * (v ? .7 / .15 : .7 / .2);
      w = sat(1 - Math.max(0, u - 1) * .65) * fade;
      if (!w) continue;
      s = i % 2 ? -1 : 1;
      b = i - (n - 1) / 2;
      X = len * (Math.min(1, u) - 1) + 20 * (u - Math.min(1, u)) + 23 * out - i * 6;
      Y = v === 3 ? 7 * sin(tau * u + i) : v === 1 ? 8 * b : 0;
      r = v === 2 ? 14 : (v === 4 ? 6 : 10) + i * 2 + 9 * out;
      h = v === 2 ? .95 : v === 4 ? .24 : .45;
      ripple(X, Y, r * h, 1.9, c, w, 1 / h);
      ripple(X + 1, Y, r * h, .9, l, .8 * w, 1 / h);
      a = s * (tau * f + i * 1.9);
      ox = X + r * h * cos(a); oy = Y + r * sin(a);
      gem(ox, oy, v === 2 ? 7 : 5, a, f + i / n, w);
      curve(ox - 16, oy - s * (v === 0 ? 15 : 4), ox - 8, oy + s * 6, ox, oy, 1.4, l, .75 * w);
      D.spark(g, X - r * h * cos(a), Y - r * sin(a), 2.4, l, w);
    }
  } else if (mode === 'bend') {
    // 달리는 궤도 위에 시간차를 둔 잔상을 얹어 구부러진 곳에서도 머리와 꼬리가 붙게 한다.
    u = t * (.55 + .45 * t) + .48 * out;
    d = Math.min(len, 57);
    for (i = 0; i <= 12; i++) {
      w = Math.max(0, u - i * .054);
      X = (w - 1) * d;
      Y = bend(w);
      if (i && X !== ox) {
        h = (1 - i / 14) * fade;
        D.line(g, ox, oy, X, Y, 1 + 4 * h, c, .76 * h);
        D.line(g, ox, oy, X, Y, 1.3, l, h);
      }
      ox = X; oy = Y;
    }
    for (i = 4; i >= 0; i--) {
      w = u - i * .103;
      if (w < 0) continue;
      X = (w - 1) * d; Y = bend(w);
      a = Math.atan2(bend(w + .01) - bend(w - .01), .02 * d);
      gem(X, Y, 8.6 - i * 1.18, a, f + i * .2, fade * (1 - i * .15));
      s = i % 2 ? -1 : 1;
      D.spark(g, X - s * 7 * sin(a), Y + s * 7 * cos(a), 2, l, fade);
    }
  } else if (mode === 'bolt') {
    // 뒷쪽으로 감아 들어간 뒤 역방향으로 방전한다. 직선은 여섯 번 꺾는다.
    u = v === 2 ? t : sat(t / .72);
    X = -len + (len + (v === 2 ? 0 : 21)) * u;
    Y = v === 2 ? 0 : (v ? 24 : -19) * sin(pi * u);
    k = v === 2 ? 1 : sat((t - .72) / .28);
    if (v === 2) X += 22 * out;
    n = v === 2 ? 6 : 9;
    for (i = 0; i <= n; i++) {
      a = i / n;
      s = i % 2 ? 1 : -1;
      b = -len + (X + len) * a;
      h = Y * a + (i && i < n ? s * (5 + 4 * sin(17 * f + i)) : 0);
      if (v !== 2) h += (v ? 22 : -20) * sin(pi * a) * u * (1 - k);
      if (i) {
        D.line(g, ox, oy, b, h, 3.6, c, .7 * fade);
        D.line(g, ox, oy, b, h, 1.1, l, fade);
        if (i % 2) D.line(g, b, h, b - 6, h + 9 * s, 1, l, .85 * fade);
        if (v === 2 || i === n || i === 4) gem(b, h, i === n ? 8 : 4, Math.atan2(h - oy, b - ox), f + a, fade * (v !== 2 && i === n ? 1 - k : 1));
      }
      ox = b; oy = h;
    }
    if (v !== 2 && k) {
      b = X - 21 * k - 22 * out;
      D.line(g, X, 0, b, 0, 3.6, c, .74 * fade);
      D.line(g, X, 0, b, 0, 1.1, l, fade);
      gem(b, 0, 8, pi, f, k * fade);
    }
    if (strike || q) {
      D.line(g, 20, -22, -18, 22, 3.2, l, .72 * fade * (strike + q * .45));
      D.ring(g, 0, 0, 9 + 27 * out, 1.6, c, fade * (strike + q * .45));
    }
  } else if (mode === 'relay') {
    // 네 곳을 거친 빛이 중심으로 회수된 뒤 표식만 꽃처럼 남는다.
    ox = -len; oy = 0;
    for (i = 0; i <= 4; i++) {
      a = v * .64 + i * (v === 0 || v === 3 ? 2.6 : pi / 2) + q * (v === 1 ? 3 : .6);
      r = i === 4 ? 0 : (22 + (i % 2) * 7) * (1 - .59 * sat((t - .6) / .4)) + out * 20;
      X = r * cos(a); Y = r * sin(a) * (v === 4 ? .52 : .86);
      b = v === 1 ? (.24 + .11 * i) / 1.2 : v === 2 ? (.28 + .13 * i) / 1.22 : (i + 1) * .18;
      if (i === 4) b = 1;
      w = sat((t - b) / (i === 4 ? .32 : .16) + 1);
      h = v === 1 ? 13 : v === 4 ? -16 : 0;
      d = ox + (X - ox) * w - h * sin(pi * w);
      z = oy + (Y - oy) * w + h * sin(pi * w);
      if (w) {
        curve(ox, oy, (ox + d) / 2 - h * w, (oy + z) / 2 + h * w, d, z, 2.7, c, .64 * (1 - out));
        D.line(g, ox, oy, d, z, 1, l, .83 * (1 - out));
        gem(d, z, i === 4 ? 7 : 5, a + pi / 2, f + i * .2, sat(w * 4) * (i === 4 ? 1 - out : fade));
      }
      if (i < 4) {
        D.ring(g, X, Y, 3 + 4 * w + (v === 2 ? 8 : 2) * out, 1.1, l, (.32 + .5 * w) * fade);
        D.spark(g, X, Y, 1.8 + strike, l, fade);
      }
      ox = X; oy = Y;
    }
  }
  g.restore();
});

})(DS.stellar);
