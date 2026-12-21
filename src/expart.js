// 원정길은 같은 날 같은 고개라면 다시 열어도 별과 바위가 제자리에 있게 그린다.
// 전투 난수와 섞이지 않게 그림 안에서만 쓸 씨앗을 둔다.
var DS = globalThis.DS = globalThis.DS || {};
DS.expArt = function (stage, seed, scene) {
  'use strict';
  var n = Math.max(1, Math.min(5, stage | 0)), s = (seed | 0) + n * 7937;
  function rand(m) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return Math.floor(s / 4294967296 * m); }
  var p = [
    '6b4069 fb8864 ffdf91 ae5360 632f4b 291e36 140f22 fff6bd',
    '1d2357 9d6795 fda580 735284 3e3365 211e45 100e28 ffebbd',
    '080f32 233e78 8bbfe2 34518a 1d3162 101c3e 080e21 e2faff',
    '101a36 24536a 83dccd 2a6473 153d54 102338 081221 dcffea',
    '527fa3 fbb89e fff1af b07579 605175 303250 181a33 fffed4'
  ][n - 1].split(' ').map(function (c) { return '#' + c; });
  var camp = scene === 'camp', win = scene === 'win' && n === 5;
  var id = 'exp' + n + '_' + (s >>> 0) + (camp ? 'c' : win ? 'w' : 'r'), x = [122, 192, 135, 221, 175][n-1], y = [53, 37, 30, 42, 57][n-1];
  var h = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" viewBox="0 0 360 150" style="display:block;pointer-events:none">';
  function path(d, c, a) { h += '<path fill="' + c + '"' + (a ? ' opacity="' + a + '"' : '') + ' d="' + d + '"/>'; }
  function dot(cx, cy, r, c) { h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>'; }
  function group(tx, ty, k) { h += '<g transform="translate(' + tx + ' ' + ty + ') scale(' + k + ')">'; }
  function paint(key) { return 'url(#' + id + key + ')'; }
  function gradient(key, a, b, c) {
    h += '<linearGradient id="' + id + key + '" x2="0" y2="1"><stop stop-color="' + a + '"/><stop offset=".63" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
  }
  h += '<defs>';
  // 한 장의 그림 안에서만 움직인다. 조용한 차림에서는 불과 별이 멈춘 채로 보인다.
  h += '<style>@keyframes xeWater{to{transform:translateX(5px);opacity:.35}}' +
    '@keyframes xeFlame{to{transform:scale(.94,1.16) skewX(-5deg)}}' +
    '@keyframes xeSparks{to{transform:translate(5px,-16px);opacity:0}}' +
    '@keyframes xeBloom{0%,60%{transform:scale(.12);opacity:0}68%{opacity:1}92%,100%{transform:scale(1.12);opacity:0}}' +
    '@media(prefers-reduced-motion:no-preference){' +
    'html:not(.calm) .xe-art .xe-water{animation:xeWater 2.8s ease-in-out infinite alternate}' +
    'html:not(.calm) .xe-art .xe-flame{animation:xeFlame .45s ease-in-out infinite alternate}' +
    'html:not(.calm) .xe-art .xe-sparks{animation:xeSparks 1.6s ease-out infinite}' +
    'html:not(.calm) .xe-art .xe-bloom{animation:xeBloom 4.8s ease-out infinite}}' +
    '</style>';
  gradient('sky', p[0], p[1], p[2]);
  gradient('lake', p[2], p[3], p[4]);
  h += '<radialGradient id="' + id + 'halo"><stop stop-color="' + p[7] + '"/><stop offset=".4" stop-opacity=".32" stop-color="' + p[2] + '"/><stop offset="1" stop-opacity="0" stop-color="' + p[2] + '"/></radialGradient>';
  if (camp) h += '<radialGradient id="' + id + 'fire"><stop stop-color="#ffd275"/><stop offset=".36" stop-color="#ff8e42" stop-opacity=".63"/><stop offset="1" stop-color="#ff5020" stop-opacity="0"/></radialGradient>';
  h += '</defs>';
  path('M0 0H360V97H0Z', paint('sky'));
  var i, a, d;
  if (n >= 2 && n <= 4) {
    d = '';
    for (i = 0; i < n * 16; i++) d += 'M' + rand(360) + ' ' + rand(50) + 'h.8v.8h-.8Z';
    path(d, p[7], .75);
    for (i = 0; i < 4; i++) path('M' + rand(360) + ' ' + rand(38) + 'l.4 2 1.6.4-1.6.4-.4 2-.4-2-1.6-.4 1.6-.4Z', p[7]);
  }
  dot(x, y, 79, paint('halo'));
  dot(x, y, 17, p[7]);
  if (win) {
    // 두 꽃을 서로 다른 때에 터뜨려 가운데 해가 가리지 않게 한다.
    function bloom(bx, by, size, colour, delay) {
      group(bx, by, size);
      h += '<g class="xe-bloom" style="animation-delay:' + delay + 's">';
      for (var j = 0; j < 12; j++) {
        h += '<g transform="rotate(' + j*30 + ')">';
        path('M0-6L-1-14 0-18 1-14Z', j%2 ? colour : '#fff6c7');
        dot(0, j%2 ? -21 : -24, 1, colour);
        h += '</g>';
      }
      h += '</g></g>';
    }
    bloom(91, 30, 1, '#ffe48a', -3.6);
    bloom(265, 23, .77, '#fff3ed', -1.2);
  }
  for (i = 0; i < 9; i++) {
    group(rand(360), 13 + rand(47), .5 + rand(11) / 10);
    path('M-56 0L-11-2 3-4 28-4 14-3 55-2 8 0Z', p[7], .21);
    h += '</g>';
  }
  // 작은 화면 폭에 맞춰 능선의 큰 굴곡은 남기고 작은 골짜기만 흩는다.
  function ridge(heights, c, light) {
    var w = 360 / (heights.length - 1), line = '', shade = '';
    for (var k = 0; k < heights.length - 1; k++) {
      var u = Math.round(k * w), v = heights[k], r = heights[k+1];
      line += 'L' + u + ' ' + v;
      for (var t = 1; t < 6; t++) line += ' ' + Math.round(u + w*t/6) + ' ' + Math.round(v + (r-v)*t/6 + rand(7) - 3);
      if (v < r) shade += 'M' + u + ' ' + v + 'l4 11 -1 -5 10 19 -2 -7 9 10Z';
    }
    path('M0 150' + line + 'L360 ' + heights[heights.length-1] + 'V150Z', c);
    if (light) path(shade, p[2], .14);
  }
  ridge([41, 53, 33+rand(18), 69, 51+rand(16), 76, 52+rand(13), 66, 35+rand(16), 55, 28], p[3], true);
  path('M0 58L149 79 360 54V101H0Z', p[2], .26);
  ridge([57, 48, 80, 63, 82, 89, 75, 86, 63, 37, 71], p[4], true);
  path('M0 78L124 87 278 75 212 83 360 78V99H0Z', p[2], .31);
  path('M0 96H360V150H0Z', paint('lake'));
  d = '';
  for (i = 0; i < 65; i++) {
    a = 97 + rand(51);
    d += 'M' + (x + rand(a-80) - Math.round((a-80)/2) - 8) + ' ' + a + 'l' + (3+rand(22)) + ' .3 -12 .6Z';
  }
  path(d, p[7], .62);
  group(x, 0, 1);
  h += '<g class="xe-water">';
  path('M-19 98h27l-8 1h-11ZM-11 103h30l-12 1h-23ZM-25 108h26l-7 1h-10ZM3 111h21l-16 1Z', p[7], .93);
  h += '</g></g>';
  path('M0 69L44 80 53 79 92 94 128 98 64 99 94 104 127 106H0ZM360 62L282 84 247 85 207 96 287 98 243 101H360Z', p[5]);
  // 누각은 물가에서 시작해 마지막 고개에서 가장 가까이 보인다.
  function tower(tx, ty, k, floors) {
    group(tx, ty, k);
    path('M-22 0L-18-10H18L22 0H4V-4A4 4 0 0 0-4-4V0Z', p[5]);
    for (var t = 0; t < floors; t++) {
      group(0, -10 - t * 10, 1 - t * .1);
      path('M-14 0V-9H14V0ZM-23-12Q-15-8-7-15H7Q15-8 23-12L18-8Q0-5-18-8Z', p[5]);
      path('M-20-9Q0-6 20-9Q0-4-20-9ZM-11-6h3v4h-3ZM-6-6h3v4h-3ZM3-6h3v4h-3ZM8-6h3v4h-3Z', '#ffcc79');
      h += '</g>';
    }
    h += '</g>';
  }
  group(n === 4 || n === 2 ? 108 : 229, 96, [.61,.74,.87,1,1.12][n-1]);
  path('M-72 2L-34-5 -20-12 16-13 38-6 63 1Z', p[5]);
  tower(0, -9, 1, n < 3 ? 2 : 3);
  tower(-32, -3, .52, 1);
  tower(32, -3, .52, 1);
  h += '</g>';
  for (i = 0; i < 5; i++) {
    group((x > 164 ? x-65 : x+36) + i*8, y-6+rand(12), .45 + rand(6)/10);
    path('M-6-3Q-2-3 0 0Q1-4 6-4Q2-3 0 2Q-3-2-6-3', p[5]);
    h += '</g>';
  }
  path('M0 92L43 100 56 114 85 116 102 126 146 131 122 134 143 140 165 150H0ZM360 83L311 97 293 113 255 116 237 127 215 130 231 135 187 150H360Z', p[6]);
  path('M0 92L43 100 56 114 39 103 25 102ZM85 116L102 126 146 131 91 128 98 126ZM255 116L293 113 257 119 237 127ZM215 130L231 135 187 150 223 135Z', p[2], .28);
  function pine(tx, ty, k) {
    group(tx, ty, k);
    path('M-8 1L-3-11 3-25 0-39 9-51 10-60 11-49 4-38 7-27 21-34 28-43 23-33 6-22 1-6 7 1ZM3-27L-14-33 -19-42 -12-35 4-30Z',p[6]);
    for (var t = 0; t < 4; t++) {
      group([10,-15,27,1][t], [-58,-40,-40,-30][t], [1,.84,.82,.69][t]);
      path('M-24 1L-17-3 -20-3 -10-7 -12-8 -3-9 4-14 4-12 12-10 10-9 20-6 17-5 25-1 13-2 15 0 7-1 9 1 1 0 -7 2 -6 0Z', p[6]);
      h += '</g>';
    }
    h += '</g>';
  }
  pine(65, 119, .47);
  pine(16, 111, 1.39);
  pine(349, 104, .78);
  function flag(tx, ty, k) {
    group(tx, ty, k);
    path('M-2 2V-78L0-86 2-78V2Z',p[6]);
    path('M-2-73C-19-76-26-60-46-69L-35-60-45-53Q-37-50-24-55L-32-51Q-25-50-16-55L-2-56Z','#ae3041');
    path('M-2-72Q-12-73-23-68L-13-70-7-70-2-69ZM-2-56L-14-55-2-58ZM-12-68L-8-64-12-59-16-63ZM-2-78H2V-75H-2Z','#ffcb75');
    h += '</g>';
  }
  flag(328, 108, .61);
  if (!camp) flag(307, 120, 1.1);
  else {
    // 강가에 낮은 터를 만들고, 불 쪽 천과 그늘 쪽 천의 빛을 나눈다.
    path('M188 150L204 130 222 119 246 114 304 109 349 121 360 150Z', p[6]);
    path('M198 137L215 123 254 115 317 113 300 122 244 125Z', '#ae5340', .5);
    group(235, 120, 1);
    h += '<ellipse rx="52" ry="13" fill="' + paint('fire') + '"/></g>';
    path('M242 117L263 84 290 82 319 114 286 119Z', '#713448');
    path('M263 84L290 82 319 114 286 119Z', '#ae5042');
    path('M263 84L290 82 294 86 272 88 286 119Z', '#e28a56');
    path('M242 117L263 84 286 119Z', '#ffc26e');
    path('M251 117L263 91 276 118Z', p[6]);
    path('M251 117L263 91 259 111 265 113 271 108 276 118Z', '#f78939');
    path('M237 119L265 80 240 117ZM261 80L286 118 288 119Z', '#fff0b3');
    path('M268 90L278 91 302 115 299 116ZM282 90L288 89 313 114 311 114Z', '#713448', .56);
    path('M241 117L258 114 282 118 316 113 312 116 284 121Z', '#4c2032', .67);
    dot(234, 113, 28, paint('fire'));
    group(234, 120, 1);
    path('M-10 1L-9-2 9 2 8 5ZM-9 3L8-3 10 0 -8 6Z', '#662634');
    path('M-10 1L-9-2 0 1ZM-9 3L8-3 8-1Z', '#ffbd6f');
    h += '<g class="xe-flame">';
    path('M-8-4Q-9-8-6-13L-4-9Q0-12-1-20Q7-13 4-7L8-11Q10-5 6-1Q0 3-8-4Z', '#ff682e');
    path('M-6-3L-4-8 -2-6 1-14 3-6 5-8Q8 2-6-3Z', '#ffda4f');
    path('M-3-2L0-8 3-3Q2 1-3-2Z', '#fffbdc');
    h += '</g><g class="xe-sparks">';
    dot(-5,-16,1,'#ffca60'); dot(4,-19,.9,'#fff3c3'); dot(0,-24,.7,'#fff3c3');
    h += '</g></g>';
  }
  return h + '</svg>';
};
