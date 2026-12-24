// 경험치가 들어오는 길. 전투는 이미 몫을 나눴다. 화면은 각 사람에게 실제로 남은 양만 뒤따라간다.
(function (D) {
'use strict';
var sim, rows = {}, frame = 0;
function read(w) {
  var l = D.pL(w), cap = D.pCap(w), e = l >= cap ? 0 : +w.exp || 0;
  return { l:l, cap:cap, e:e, at:l + e / D.expNeed(l) };
}
function paint(r, at) {
  var done = at >= r.to.cap, cap = r.to.cap;
  // 레벨을 더하고 다시 빼면 정수 경계에서 30%가 29%로 깎일 수 있다.
  var f = done ? 1 : at === r.to.at ? r.to.e / D.expNeed(r.to.l) : at - Math.floor(at);
  var text = done ? (cap < 100 ? '합일' : '최고') : Math.floor(f * 100) + '%';
  r.fill.style.transform = 'scaleX(' + f + ')';
  r.rail.style.setProperty('--xp-tip', f * 100 + '%');
  if (text !== r.label.textContent) r.label.textContent = text;
}
function clean(r) {
  if (r.mote) r.mote.remove();
  r.mote = null;
}
function mount(g) {
  var m = g.sim, prev = rows, on = m && !g.stand && (m.mode === 'zone' || m.mode === 'scn') && m.expRound == null;
  var top = document.getElementById('top');
  top.classList.toggle('has-xp', !!on);
  rows = {};
  if (on) Object.keys(g.chipEls).forEach(function (id) {
    var c = g.chipEls[id], w = D.bearer(g.save, g.save.chars[c.ch], true);
    if (!w) return;
    // 들판에선 한 무리가 끝나는 순간 초상을 다시 만든다. 같은 사람에게 날아가는 빛은 이어 보낸다.
    var old = prev[id], r = rows[id] = sim === m && old && old.who === w ? old : { who:w, to:read(w) };
    var el = r.el = document.createElement('span');
    el.className = 'xp-track';
    el.innerHTML = '<b>XP</b><span class="xp-rail"><i></i></span><strong></strong><small></small>';
    c.el.appendChild(el);
    r.rail = el.children[1]; r.fill = r.rail.firstChild; r.label = el.children[2]; r.pop = el.lastChild;
    if (!r.anim) r.to = read(w);
    paint(r, r.anim ? r.anim.shown : r.to.at);
    describe(r);
  });
  Object.keys(prev).forEach(function (id) { if (prev[id] !== rows[id]) clean(prev[id]); });
  sim = on ? m : null;
}
function describe(r) {
  var a = r.to;
  r.el.parentNode.title = r.el.parentNode.getAttribute('aria-label') + ' · 경험치 ' +
    (a.l >= a.cap ? (a.cap < 100 ? '합일 대기' : '최고') : Math.floor(a.e) + ' / ' + D.expNeed(a.l));
}
function launch(r, point, now, gain) {
  var a = r.anim = { start:now, from:r.from, shown:r.from, gain:gain, flight:0 };
  if (!point) return;
  var b = r.rail.getBoundingClientRect();
  if (!b.width || b.left < 0 || b.right > innerWidth) return;
  var mote = r.mote = document.createElement('i');
  mote.className = 'xp-mote'; mote.setAttribute('aria-hidden','true');
  point.host.appendChild(mote);
  a.x = point.x; a.y = point.y;
  a.dx = b.left - point.left + b.width * (a.from % 1) - a.x;
  a.dy = b.top - point.top + b.height / 2 - a.y;
  a.bend = Math.min(76, Math.max(26, Math.abs(a.dy) / 5)) * (a.dx < 0 ? -1 : 1);
  a.flight = 420 + Math.min(115, Math.abs(a.dx) * .6);
  fly(r, a, 0);
}
// 살짝 흩어졌다가 끝으로 갈수록 빠르게 빨려 든다. 꼬리는 진행 방향을 따른다.
function fly(r, a, t) {
  var b = 4 * t * (1 - t), v = 4 - 8 * t;
  var x = a.x + a.dx*t*t + a.bend*b, y = a.y + a.dy*t*t - 18*b;
  var angle = Math.atan2(2*t*a.dy - 18*v, 2*t*a.dx + a.bend*v);
  r.mote.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + angle + 'rad) scale(' + (.62 + .5*b) + ')';
}
function tick(now) {
  frame = 0;
  var calm = D.calmFx() || sim !== D.G.sim || document.hidden, busy = false;
  Object.keys(rows).forEach(function (id) {
    var r = rows[id], a = r.anim;
    if (!a) return;
    var elapsed = Math.max(0, now - a.start), t = elapsed - a.flight;
    if (calm || t >= 1050) {
      clean(r); r.anim = null; r.el.classList.remove('arrive'); paint(r,r.to.at); return;
    }
    busy = true;
    if (t < 0) { fly(r, a, elapsed/a.flight); return; }
    if (a.hit && t > 390 && a.shown === r.to.at) return;
    if (!a.hit) {
      clean(r); a.hit = true;
      r.pop.textContent = a.gain < .1 ? '+<0.1' : '+' + (a.gain < 1 ? Math.round(a.gain*10)/10 : Math.round(a.gain));
      r.el.classList.add('arrive');
    }
    // 레벨을 넘을 때는 먼저 한 번 다 채우고 새 레벨의 남은 몫을 그린다.
    var k = Math.min(1, t / 390), end = r.to.at, next = Math.floor(a.from)+1;
    if (k === 1) a.shown = end;
    else if (end < next) a.shown = a.from + (end - a.from)*(1-Math.pow(1-k,3));
    else if (k < .52) a.shown = a.from + (next - a.from)*Math.min(.99999, k/.4);
    else a.shown = Math.floor(end) + (end%1)*(1-Math.pow((1-k)/.48,3));
    paint(r,a.shown);
  });
  if (busy) frame = requestAnimationFrame(tick);
}
function reward(g, e) {
  if (g.sim !== sim || !sim) return;
  var host = document.getElementById('s-game'), now = performance.now(), point, calm = D.calmFx() || document.hidden || host.hidden;
  if (!calm && e.x != null && e.y != null && g.view && g.view.onScreen(e.x,e.y)) {
    var pt = g.view.screenOf(e.x,e.y), cv = document.getElementById('cv').getBoundingClientRect(), h = host.getBoundingClientRect();
    point = {host:host,left:h.left,top:h.top,x:cv.left-h.left+pt.x,y:cv.top-h.top+pt.y-6};
  }
  Object.keys(rows).forEach(function (id) {
    var r = rows[id], before = r.to, to = read(r.who), a = r.anim;
    if (before.at === to.at && before.cap === to.cap) return;
    r.to = to; describe(r);
    if (calm || to.at <= before.at || before.l >= before.cap) {
      clean(r); r.anim = null; r.el.classList.remove('arrive'); paint(r,to.at); return;
    }
    var gain = to.e - before.e;
    for (var l = before.l; l < to.l; l++) gain += D.expNeed(l);
    // 몰아 잡아도 한 명에 한 줄기만. 날아오는 동안 더하고, 닿은 뒤엔 보이는 자리부터 이어 채운다.
    if (a && !a.hit && now - a.start < a.flight) { a.gain += gain; return; }
    if (a && !a.hit) { clean(r); gain += a.gain; }
    r.from = a ? a.shown : before.at;
    r.el.classList.remove('arrive');
    launch(r, point, now, gain);
    if (!frame) frame = requestAnimationFrame(tick);
  });
}
D.xpHud = { mount:mount, reward:reward };
})(DS);
