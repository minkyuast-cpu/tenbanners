// 세대가 바뀔 때 한 번. 저장에 이미 있는 씨앗과 새 세대 번호로 열 칸 중 하나를 고른다.
// 평화의 창을 다시 열거나 결과를 그리다가 게임을 꺼도 새로 뽑지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// 저장된 칸 번호의 값은 바꾸지 않는다. 8.7.23의 6번은 여전히 3만이고 새 20만 칸은 10번이다.
var cells = [20, 3, 5, 3, 10, 5, 3, 10, 3, 5, 20];
var wheel = [0, 1, 2, 3, 4, 5, 10, 7, 8, 9], step = 360 / wheel.length;
var counts = {};
wheel.forEach(function (id) { var n = cells[id]; counts[n] = (counts[n] || 0) + 1; });
var odds = Object.keys(counts).map(function (n) {
  return n + '만 ' + counts[n] * 100 / wheel.length + '%';
}).join(' · ');
function amount(g, i) {
  return Number.isSafeInteger(g) && g >= 2 && Number.isInteger(i) && i >= 0 && i < cells.length &&
    Number.isSafeInteger(g * 200000) ? g * cells[i] * 10000 : 0;
}
function last(s) {
  var e = s && s.eg, r = e && e.roll && e.roll[e.roll.length - 1];
  return r && r.g === e.gen && amount(r.g, r.slot) ? r : null;
}
function reward(s, r) {
  var e = s.eg;
  if (e.roll.some(function (x) { return x.g === r.g; })) return;
  var i = wheel[Math.floor(DS.hash2(e.seed, r.g, 3817) * wheel.length)], n = amount(r.g, i);
  if (!n || !Number.isSafeInteger(s.gold + n)) return;
  r.slot = i;
  s.gold += n;
  if (cells[i] === 20) r.jackAt = Date.now();
}
function tidy(r) {
  if (!amount(r.g, r.slot)) delete r.slot;
  if (cells[r.slot] !== 20 || !Number.isSafeInteger(r.jackAt) || r.jackAt < 1600000000000 || r.jackAt > Date.now() + 60000) delete r.jackAt;
}
function fmt(n) { return n.toLocaleString('ko-KR'); }
function caption(r) { return (cells[r.slot] === 20 ? '잭팟' : '새 출발') + ' +' + fmt(amount(r.g, r.slot)) + '골드'; }
DS.genWheel = { reward: reward, last: last, tidy: tidy, caption: caption, amount: amount, odds: odds };
if (typeof document === 'undefined') return;

// 바퀴와 고정된 테두리를 한 번씩만 그린다. 회전할 때에는 아래 판의 각도만 바꾼다.
var tau = 2 * Math.PI;
function paint(canvas, rim) {
  var c = canvas.getContext('2d');
  canvas.width = canvas.height = 720;
  c.scale(2, 2); c.translate(180, 180);
  function grad(y, h, a) {
    var p = c.createLinearGradient(0, y, 0, y + h);
    a.forEach(function (v, i) { p.addColorStop(i / (a.length - 1), v); }); return p;
  }
  function disk(x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, tau); c.fillStyle = col; c.fill(); }
  function path(a, col, edge) {
    c.beginPath();
    for (var i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.closePath(); c.fillStyle = col; c.fill();
    if (edge) { c.strokeStyle = edge; c.lineWidth = 1.2; c.stroke(); }
  }
  function ring(r, w, col) { c.beginPath(); c.arc(0, 0, r, 0, tau); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  var metal = grad(-167,334,['#fff7ba','#c47729','#ffdc82','#945122','#ffe397']);
  var brass = grad(-44,88,['#fffed5','#ffc660','#8f3f12','#ffe7a1']);
  var i;
  if (rim) {
    ring(157, 20, '#472d20'); ring(156, 18, metal); ring(156, 11, '#563522');
    ring(156, 8, '#192234'); ring(146, 2, '#ffe6a4'); ring(166, 1.5, '#ffdf8b');
    for (i = 0; i < 60; i++) {
      c.rotate(tau / 60);
      if (i % 6 === 5) path([-6,-156,0,-161,6,-156,0,-151], '#ffa326','#fff5ab');
      else disk(0,-156,1.8,'#ffe2a3');
    }
    // 구멍 뚫린 엽전과 나침반 모양의 축
    for (i = 0; i < 8; i++) {
      path([-11,-38,0,-63,11,-38,0,-31], brass, '#743613');
      path([-4,-41,0,-54,4,-41,0,-39], '#714023');
      c.rotate(tau / 8);
    }
    disk(0,0,46,'#422921'); ring(41,7,brass); disk(0,0,37,'#0c2334');
    ring(32,1.5,'#ffc665');
    for (i = 0; i < 4; i++) {
      path([0,-28,11,-14,0,-18,-11,-14], '#ffc265','#fff2b5');
      c.rotate(tau / 4);
    }
    path([-13,-13,13,-13,13,13,-13,13], brass,'#fff0a3');
    c.fillStyle = '#143144'; c.fillRect(-8,-8,16,16);
    path([-21,-167,0,-177,21,-167,0,-126], grad(-177,51,['#ffffdd','#ffc44a','#b3420d']),'#ffecb0');
    path([-11,-162,0,-170,11,-162,0,-140], '#a31528','#7e300c');
    disk(0,-160,5,'#ff6041'); disk(-1,-162,2,'#ffefaa');
    return;
  }
  var palette = {
    3: ['#325179','#132644','#587aa0'], 5: ['#177468','#10363a','#47b99e'],
    10: ['#784d9c','#321e53','#df9fea'], 20: ['#e24d24','#7b1021','#ffcb61']
  };
  wheel.forEach(function (id) {
    var n = cells[id], p = palette[n], half = tau / wheel.length / 2;
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,149,-Math.PI/2-half,-Math.PI/2+half);
    c.closePath(); c.fillStyle = grad(-146,111,[p[0],p[1],p[0]]); c.fill();
    c.strokeStyle = '#edb960'; c.lineWidth = 1.7; c.stroke();
    path([0,-138,7,-131,0,-124,-7,-131],p[2],'#ffe2a0');
    path([0,-85,7,-76,0,-64,-7,-76],p[2]);
    c.font = '900 23px sans-serif'; c.textAlign = 'center';
    c.fillStyle = '#120f21'; c.fillText(n+'만',0,-95);
    c.fillStyle = n === 20 ? '#fff9ad' : '#fff4db'; c.fillText(n+'만',0,-97);
    c.rotate(tau/wheel.length);
  });
}
// 같은 평화 창에서 이어지고, 처음 정해 둔 금액 외에는 어떤 값도 바꾸지 않는다.
DS.genWheel.show = function (o, r, calm) {
  var win = cells[r.slot] === 20, go = o.querySelector('.pz-go'), old = o.querySelector('.peace');
  var el = document.createElement('div');
  el.className = 'result luck-card' + (win ? ' jackpot' : '');
  el.innerHTML = '<p class="luck-eye">제' + r.g + '대</p><h2>새 출발의 룰렛</h2>' +
    '<div class="luck-face" aria-hidden="true"><span class="luck-disc"><canvas></canvas><canvas></canvas></span></div>' +
    '<div class="luck-pay" role="status"><p>세대 수 × 당첨 금액</p><b>행운을 빌어요</b></div>' +
    '<p class="luck-tip">' + odds + '</p>';
  var layer = el.querySelectorAll('canvas'), face = el.querySelector('.luck-face'), pay = el.querySelector('.luck-pay');
  paint(layer[0], false); paint(layer[1], true);
  old.parentNode.insertBefore(el, old); el.appendChild(go);
  old.hidden = true;
  // 연출을 줄여도 지난 세대의 변화와 보상은 둘 다 읽을 수 있다.
  if (calm) { old.hidden = false; el.appendChild(old); }
  var position = wheel.indexOf(r.slot);
  if (position < 0) position = wheel.findIndex(function (id) { return cells[id] === cells[r.slot]; });
  var finish = 360 * 5 - position * step, since = performance.now(), frame = 0, then = -1, landed = false;
  function stop() {
    if (landed) return;
    landed = true; cancelAnimationFrame(frame);
    layer[0].style.transform = 'rotate(' + finish + 'deg)';
    pay.firstElementChild.textContent = (win ? '잭팟!  ' : '') + r.g + ' × ' + cells[r.slot] + '만 골드';
    pay.lastElementChild.textContent = '+' + fmt(amount(r.g, r.slot)) + ' 골드';
    el.classList.add('won');
    DS.ui.A(win ? 'level' : 'coin');
  }
  function spin() {
    if (!o.isConnected || landed) return;
    var t = (performance.now() - since) / 3650;
    if (t >= 1) { stop(); return; }
    var angle = finish * (1 - Math.pow(1 - t, 3)), key = Math.round(angle / step);
    if (key !== then && (t > .52 || key % 4 === 0)) { DS.ui.A('tap'); then = key; }
    layer[0].style.transform = 'rotate(' + angle + 'deg)';
    frame = requestAnimationFrame(spin);
  }
  face.addEventListener('click', stop);
  if (calm) stop(); else spin();
  return function () {
    cancelAnimationFrame(frame);
    if (!landed) DS.ui.toast(caption(r));
  };
};
})();
