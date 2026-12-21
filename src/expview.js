// 원정 싸움은 연무장처럼 따로 그린다. 빠르게 보거나 건너뛰어도 같은 싸움을 끝까지 계산한다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var themes = ['coast', 'highland', 'moon', 'palace', 'ruins'];
var css = '.ev-fight{width:100%;max-width:370px;margin:auto;color:#edf3f8;font:600 13px/1.4 "TB Body B",sans-serif;font-variant-numeric:tabular-nums}' +
  '.ev-top{display:grid;grid-template-columns:1fr 72px 1fr;align-items:center;padding:8px 10px;background:linear-gradient(105deg,#143639,#101d2a 42%,#101d2a 58%,#3e282c);border-radius:12px 12px 0 0}' +
  '.ev-team{color:#7bdcc3}.ev-team:last-child{color:#ffa18b}.ev-team>div{display:flex;justify-content:space-between;gap:3px;align-items:center}' +
  '.ev-team:last-child>div{flex-direction:row-reverse}.ev-team span{font-size:12px;color:#eef2f6}' +
  '.ev-team i{display:block;height:6px;margin-top:5px;background:#33414c;border-radius:3px;overflow:hidden}' +
  '.ev-team i b{display:block;height:100%;background:currentColor;transform-origin:left;transition:transform .16s}.ev-team:last-child i b{transform-origin:right}' +
  '.ev-time{text-align:center;color:#ffda89;font-size:11px;line-height:1.2}.ev-clock{font-size:18px;font-weight:700}.ev-time.warn{color:#ff9c85}' +
  '.ev-track{height:3px;background:#445466}.ev-track i{display:block;height:100%;background:#ffda89;transform-origin:left}' +
  '.ev-map{position:relative;width:100%;aspect-ratio:1;overflow:hidden;border-radius:0 0 12px 12px}' +
  '.ev-map canvas{width:100%;height:100%;position:absolute;inset:0}.ev-map:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 24px #07142099;pointer-events:none}' +
  '.ev-stop{position:absolute;inset:0;display:grid;place-items:center;color:#ffda89;background:#081724a8;font-size:18px;letter-spacing:2px}' +
  '.ev-stop b{padding:8px 22px;border-block:1px solid currentColor;background:linear-gradient(90deg,transparent,#0a192ce6 25% 75%,transparent);text-shadow:0 1px 3px #000}' +
  '.ev-stop.win{color:#ffe396;font-size:23px}.ev-stop.lose{color:#ffae99;font-size:23px}' +
  '.ev-keys{display:grid;grid-template-columns:1fr .9fr 1.15fr;gap:7px;padding-top:10px}' +
  '.ev-keys button{min-height:44px;border:1px solid #435969;border-radius:10px;background:#1a3041;color:#eef6ff;font:inherit}' +
  '.ev-keys button[data-ev=speed]{color:#7bdcc3}.ev-keys button[data-ev=skip],.ev-keys button[data-ev=back]{background:#302b24;border-color:#846942;color:#ffda89}.ev-keys button:active{filter:brightness(1.4)}' +
  '.ev-keys button[data-ev=pause]:before{content:"";display:inline-block;width:3px;height:10px;border-inline:3px solid;box-sizing:content-box;margin-right:6px}' +
  '.ev-keys button[data-ev=pause][aria-pressed=true]:before{border:5px solid transparent;border-left:8px solid;width:0;height:0;margin-right:1px}' +
  '@media (max-height:490px) and (min-width:420px){.ev-fight{display:grid;grid-template-columns:minmax(0,1fr) 103px;max-width:min(100%,max(256px,100dvh - 28px))}.ev-top,.ev-track{grid-column:1/-1}.ev-top{padding:4px 8px}.ev-keys{grid-template-columns:1fr;gap:4px;padding:6px 0 0 6px}.ev-map{align-self:center}}';
function team(label) {
  return '<div class="ev-team"><div><strong>' + label + '</strong><span></span></div><i><b></b></i></div>';
}
function historyBox() {
  return '<div class="ev-history"><div><b>남은 체력</b><span>아군</span><span>적</span></div>' +
    '<svg viewBox="0 0 300 58" preserveAspectRatio="none" role="img" aria-label="싸움이 시작된 뒤 양쪽의 체력 변화">' +
    '<path d="M0 4H300M0 29H300M0 54H300M75 4V54M150 4V54M225 4V54" stroke="#ffffff24" stroke-dasharray="2 3"/>' +
    '<g fill="none" stroke-width="2.4" stroke-linejoin="round"><polyline stroke="#7bdcc3"/><polyline stroke="#ffa18b" stroke-dasharray="5 3"/></g></svg>' +
    '<div><small>시작</small><small></small></div></div>';
}
DS.expView = function (container, run, hard, done, options) {
  var fight = DS.expFight, root = document.createElement('div'), replay = !!(options && options.replay);
  var duration = replay && options.duration > 0 ? Math.min(90, options.duration) : 90;
  root.className = 'ev-fight';
  root.innerHTML = '<style>' + css + '</style><div class="ev-top">' + team('아군') + '<div class="ev-time"><div class="ev-clock"></div>' + (replay ? '총 ' + (+duration.toFixed(2)) + '초' : '90초 제한') + '</div>' + team('적') + '</div>' +
    '<div class="ev-track"><i></i></div><div class="ev-map"><canvas class="px" aria-label="원정 싸움터"></canvas><div class="ev-stop" role="status" hidden><b>잠시 멈춤</b></div></div>' +
    '<div class="ev-keys"><button data-ev="pause" aria-pressed="false">멈추기</button><button data-ev="speed">1배속</button>' +
    (replay ? '<button data-ev="back">돌아가기</button>' : '<button data-ev="skip">결과 보기</button>') + '</div>' + historyBox();
  container.appendChild(root);
  var canvas = root.querySelector('canvas'), track = root.querySelector('.ev-track i'), view, current, sim, teams;
  var clock = root.querySelector('.ev-clock'), bars = root.querySelectorAll('.ev-team i b'), counts = root.querySelectorAll('.ev-team span');
  var stop = root.querySelector('.ev-stop'), pause = root.querySelector('[data-ev=pause]'), speed = root.querySelector('[data-ev=speed]');
  var rate = 1, paused = false, closed = false, raf = 0, last, observer;
  var curves = root.querySelectorAll('.ev-history polyline'), timeEnd = root.querySelector('.ev-history small:last-child');
  var hpNow = [0,0], samples;
  function start() {
    // 다시 볼 때마다 출발 직전의 사본을 쓴다. 보상도, 고개를 넘는 처리도 하지 않는다.
    current = replay ? JSON.parse(JSON.stringify(run)) : run;
    sim = fight.start(current, hard);
    if (view) view.map = null;
    view = new DS.View(canvas);
    view.mtag = 'all';
    view.setScene(sim, { rows: DS.ARENA.map, theme: themes[current.round - 1], seed: current.seed, pois: [], decor: [] });
    // 처음 선 사람만 세어, 불러낸 병사가 사라지거나 쓰러진 사람이 목록에서 빠져도 체력의 기준이 바뀌지 않는다.
    teams = [sim.live('ally'), sim.live('enemy')];
    samples = [];
    stop.hidden = true;
    stop.className = 'ev-stop';
    stop.firstChild.textContent = '잠시 멈춤';
    pause.dataset.ev = 'pause';
    pause.textContent = '멈추기';
    paint(0, sim.drain());
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  // 같은 전투의 체력 막대에서만 읽는다. 멈춘 채 돌려 보거나 배속을 바꿔도 시간축은 게임 속 초다.
  function trace() {
    var prev = samples[samples.length-1];
    if (prev && (sim.t === prev[0] || !sim.result && sim.t - prev[0] < .24)) return;
    samples.push([sim.t, hpNow[0], hpNow[1]]);
    var span = replay ? duration : Math.max(10, Math.ceil((sim.t - .000001) / 10) * 10);
    for (var i = 0; i < 2; i++) {
      var points = '';
      for (var j = 0; j < samples.length; j++) {
        var p = samples[j];
        points += (300 * p[0] / span).toFixed(1) + ',' + (54 - p[i+1] * 50).toFixed(1) + ' ';
      }
      curves[i].setAttribute('points', points);
    }
    var label = +span.toFixed(2) + '초';
    if (timeEnd.textContent !== label) timeEnd.textContent = label;
  }
  function hud() {
    teams.forEach(function (units, i) {
      var hp = 0, max = 0, n = 0;
      units.forEach(function (u) { max += u.mhp; if (!u.dead && u.hp > 0) { hp += u.hp; n++; } });
      var p = Math.min(1, hp / Math.max(1, max)), label = n + '명 · ' + Math.ceil(p * 100) + '%';
      hpNow[i] = p;
      if (counts[i].textContent !== label) counts[i].textContent = label;
      bars[i].style.transform = 'scaleX(' + p.toFixed(3) + ')';
    });
    var t = Math.floor(sim.t + 0.000001);
    var label = sim.result ? +sim.t.toFixed(2) + '초' : Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60);
    if (clock.textContent !== label) clock.textContent = label;
    clock.parentNode.classList.toggle('warn', !replay && t >= 80);
    track.style.transform = 'scaleX(' + (sim.result && replay ? 1 : Math.min(1, sim.t / duration)).toFixed(4) + ')';
    trace();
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
    if (observer) observer.disconnect();
    root.removeEventListener('click', click);
    view.map = null;      // 아직 기다리는 둘째 지도 그리기도 멈춘다.
    root.remove();
  }
  function settle(result) {
    if (closed) return;
    if (replay) {
      stop.className = 'ev-stop ' + result;
      stop.firstChild.textContent = result === 'win' ? '승리' : '패배';
      stop.hidden = false;
      pause.dataset.ev = 'again';
      pause.textContent = '다시 보기';
      return;
    }
    close();
    fight.finish(run, sim);
    done(result, sim);
  }
  function frame(now) {
    if (closed || !root.isConnected) { close(); return; }
    var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    var result = fight.step(current, sim, dt * rate);
    paint(dt, sim.drain());
    if (result) settle(result);
    else raf = requestAnimationFrame(frame);
  }
  function click(e) {
    if (closed || !root.isConnected) return;
    var action = e.target.dataset.ev;
    if (action === 'back' && replay) { close(); done(null,sim); }
    else if (action === 'again' && replay && sim.result) start();
    else if (action === 'pause') {
      paused = !paused;
      stop.hidden = !paused;
      pause.textContent = paused ? '계속하기' : '멈추기';
      pause.setAttribute('aria-pressed', String(paused));
      if (paused) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(frame); }
    } else if (action === 'speed') {
      rate = rate === 4 ? (replay ? 0.5 : 1) : rate * 2;
      speed.textContent = rate + '배속';
    } else if (action === 'skip' && !replay) {
      var result;
      do { result = fight.step(run, sim, 0.5); sim.drain(); } while (!result);
      settle(result);
    }
  }
  root.addEventListener('click', click);
  start();
  // 멈춘 동안에는 다음 그림이 예약돼 있지 않아, 화면을 돌리면 여기서 다시 그린다.
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(function () {
      if (!closed && root.isConnected && (paused || sim.result)) paint(0, []);
    });
    observer.observe(canvas);
  }
  return close;
};
})();
