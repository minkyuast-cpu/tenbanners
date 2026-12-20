// 원정 싸움은 연무장처럼 따로 그린다. 빠르게 보거나 건너뛰어도 같은 싸움을 끝까지 계산한다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var themes = ['coast', 'highland', 'moon', 'palace', 'ruins'];
var css = '.ev-fight{width:100%;max-width:370px;margin:auto;color:#edf3f8;font:600 13px/1.4 "TB Body B",sans-serif;font-variant-numeric:tabular-nums}' +
  '.ev-top{display:grid;grid-template-columns:1fr 60px 1fr;align-items:center;padding:10px 8px;background:#111e2a;border-radius:12px 12px 0 0}' +
  '.ev-team{color:#7bdcc3}.ev-team:last-child{color:#ffa18b}.ev-team>div{display:flex;justify-content:space-between;gap:3px;align-items:center}' +
  '.ev-team:last-child>div{flex-direction:row-reverse}.ev-team span{font-size:12px;color:#eef2f6}' +
  '.ev-team i{display:block;height:6px;margin-top:5px;background:#33414c;border-radius:3px;overflow:hidden}' +
  '.ev-team i b{display:block;height:100%;background:currentColor;transform-origin:left;transition:transform .16s}.ev-team:last-child i b{transform-origin:right}' +
  '.ev-clock{text-align:center;color:#ffda89;font-size:16px}.ev-map{position:relative;width:100%;aspect-ratio:1;overflow:hidden;border-radius:0 0 12px 12px}' +
  '.ev-map canvas{width:100%;height:100%;position:absolute;inset:0}.ev-map:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 24px #07142099;pointer-events:none}' +
  '.ev-stop{position:absolute;inset:0;display:grid;place-items:center;color:#ffda89;background:#081724a8;font-size:18px;letter-spacing:2px}' +
  '.ev-keys{display:grid;grid-template-columns:1fr .9fr 1.15fr;gap:7px;padding-top:10px}' +
  '.ev-keys button{min-height:44px;border:1px solid #435969;border-radius:10px;background:#1a3041;color:#eef6ff;font:inherit}' +
  '.ev-keys button[data-ev=speed]{color:#7bdcc3}.ev-keys button[data-ev=skip]{background:#302b24;border-color:#846942;color:#ffda89}.ev-keys button:active{filter:brightness(1.4)}';
function team(label) {
  return '<div class="ev-team"><div><strong>' + label + '</strong><span></span></div><i><b></b></i></div>';
}
DS.expView = function (container, run, hard, done) {
  var fight = DS.expFight, sim = fight.start(run, hard), root = document.createElement('div');
  root.className = 'ev-fight';
  root.innerHTML = '<style>' + css + '</style><div class="ev-top">' + team('아군') + '<div class="ev-clock"></div>' + team('적') + '</div>' +
    '<div class="ev-map"><canvas class="px" aria-label="원정 싸움터"></canvas><div class="ev-stop" hidden>잠시 멈춤</div></div>' +
    '<div class="ev-keys"><button data-ev="pause">멈추기</button><button data-ev="speed">1배속</button><button data-ev="skip">결과 보기</button></div>';
  container.appendChild(root);
  var canvas = root.querySelector('canvas'), view = new DS.View(canvas);
  view.mtag = 'all';
  view.setScene(sim, { rows: DS.ARENA.map, theme: themes[run.round - 1], seed: run.seed, pois: [], decor: [] });
  var clock = root.querySelector('.ev-clock'), bars = root.querySelectorAll('.ev-team i b'), counts = root.querySelectorAll('.ev-team span');
  var stop = root.querySelector('.ev-stop'), pause = root.querySelector('[data-ev=pause]'), speed = root.querySelector('[data-ev=speed]');
  var rate = 1, paused = false, closed = false, raf = 0, last = performance.now();
  // 처음 선 사람만 세어, 불러낸 병사가 사라지거나 쓰러진 사람이 목록에서 빠져도 체력의 기준이 바뀌지 않는다.
  var teams = [sim.live('ally'), sim.live('enemy')];
  function hud() {
    teams.forEach(function (units, i) {
      var hp = 0, max = 0, n = 0;
      units.forEach(function (u) { max += u.mhp; if (!u.dead && u.hp > 0) { hp += u.hp; n++; } });
      var p = Math.min(1, hp / Math.max(1, max)), label = n + '명 · ' + Math.ceil(p * 100) + '%';
      if (counts[i].textContent !== label) counts[i].textContent = label;
      bars[i].style.transform = 'scaleX(' + p.toFixed(3) + ')';
    });
    var t = Math.floor(sim.t), label = Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60);
    if (clock.textContent !== label) clock.textContent = label;
  }
  function paint(dt, events) {
    // 네모난 창 가운데에 두 줄이 만나도록 남는 숲을 위아래로 나누어 둔다.
    if (view.W !== canvas.clientWidth || view.H !== canvas.clientHeight) view.resize();
    if (view.snap) { view.k = view.k0 = view.W / (16 * view.mw); view.cam.y = (view.mh * 16 - view.H / view.k) / 2; }
    var prev = DS.spdOf;
    DS.spdOf = function () { return rate; };
    try { view.frame(dt, events); } finally { DS.spdOf = prev; }
    hud();
  }
  function close() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(raf);
    root.removeEventListener('click', click);
    view.map = null;      // 아직 기다리는 둘째 지도 그리기도 멈춘다.
    root.remove();
  }
  function settle(result) {
    if (closed) return;
    close();
    fight.finish(run, sim);
    done(result, sim);
  }
  function frame(now) {
    if (closed || !root.isConnected) { close(); return; }
    var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    var result = fight.step(run, sim, dt * rate);
    paint(dt, sim.drain());
    if (result) settle(result);
    else raf = requestAnimationFrame(frame);
  }
  function click(e) {
    if (closed || !root.isConnected) return;
    var action = e.target.dataset.ev;
    if (action === 'pause') {
      paused = !paused;
      stop.hidden = !paused;
      pause.textContent = paused ? '계속하기' : '멈추기';
      if (paused) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(frame); }
    } else if (action === 'speed') {
      rate = rate === 4 ? 1 : rate * 2;
      speed.textContent = rate + '배속';
    } else if (action === 'skip') {
      var result;
      do { result = fight.step(run, sim, 0.5); sim.drain(); } while (!result);
      settle(result);
    }
  }
  root.addEventListener('click', click);
  paint(0, sim.drain());
  raf = requestAnimationFrame(frame);
  return close;
};
})();
