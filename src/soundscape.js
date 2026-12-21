// 길 위의 소리. 노래와 별개로 효과음 설정을 따르고, 화면이 가려지면 남은 울림도 거둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.Audio || !DS.Audio.def || !DS.View || !DS.ui) return;
var A = DS.Audio, V = DS.View.prototype, voices = [], scene, nextAir = 0, nextShop = 0, nextFoot = 0, foot = 0, turn = 0;
var panels = document.getElementsByClassName('ov');

// 소리 길과 음량 점검은 전투 효과음과 같다. 예약된 뒷소리까지 한 번에 멈추려고 내 소리의 크기만 따로 쥔다.
function sound(id, play) {
  A.def(id, function (tone, noise, a, t) {
    var pitch = a && a.pitch || 1, vol = a && a.vol || 1;
    function keep(g, at, len) {
      if (!a || !a.live) return;
      if (g.context.state !== 'running') { g.disconnect(); return; }
      voices.push({ g: g, start: t + at, end: t + at + len + 0.04 });
    }
    function note(at, hz, to, len, v) {
      keep(tone(hz * pitch, to * pitch, len, 'sine', v * vol, at), at, len);
    }
    // 바람과 파도는 처음부터 크게 나지 않게 한다. 점검할 때도 같은 시간에 올라온다.
    function air(at, hz, len, v, rise) {
      var g = noise(len, v * vol, hz * pitch, 0.82, at);
      keep(g, at, len);
      if (rise) {
        var p = g.gain, start = t + at;
        p.cancelScheduledValues(0);
        p.setValueAtTime(0.0001, start);
        p.linearRampToValueAtTime(v * vol, start + rise);
        p.exponentialRampToValueAtTime(0.0001, start + len);
      }
    }
    play(note, air);
  });
}
function hush() {
  for (var i = 0; i < voices.length; i++) {
    var g = voices[i].g, t = g.context.currentTime;
    if (document.hidden || t <= voices[i].start || g.context.state !== 'running') { g.disconnect(); continue; }
    if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(t);
    else { var v = g.gain.value; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(v, t); }
    g.gain.setTargetAtTime(0, t, 0.005);
  }
  voices.length = 0;
}
document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });
window.addEventListener('pagehide', hush);

// 먼저 닿는 발과 뒤따르는 흙, 풀, 물. 발굽은 두 번 닿고 날개는 지면을 밟지 않는다.
sound('walkStone', function (n, a) { n(0, 245, 112, 0.073, 0.033); a(0, 710, 0.097, 0.14); a(0.025, 1660, 0.05, 0.043); });
sound('walkWood', function (n, a) { n(0, 235, 188, 0.12, 0.026); n(0, 458, 398, 0.089, 0.018); a(0, 970, 0.058, 0.095); });
sound('walkGrass', function (n, a) { n(0, 202, 107, 0.084, 0.025); a(0, 820, 0.104, 0.087); a(0.012, 2730, 0.135, 0.051, 0.022); });
sound('walkSand', function (n, a) { a(0, 427, 0.12, 0.105); a(0, 1740, 0.19, 0.066, 0.03); });
sound('walkSnow', function (n, a) { a(0, 608, 0.145, 0.095, 0.014); a(0.029, 2300, 0.115, 0.07); });
sound('walkWet', function (n, a) { a(0, 680, 0.17, 0.118, 0.015); n(0.01, 370, 748, 0.1, 0.022); n(0.07, 640, 910, 0.08, 0.013); });
sound('walkHoof', function (n, a) { n(0, 255, 148, 0.072, 0.034); a(0, 800, 0.06, 0.124); n(0.071, 308, 190, 0.081, 0.028); a(0.071, 770, 0.065, 0.1); });
sound('walkWing', function (n, a) { a(0, 510, 0.26, 0.084, 0.05); a(0.09, 935, 0.19, 0.038, 0.04); });

// 두세 겹만 짧게 울린다. 가게 앞에서 듣는 소리는 거리에 따라 조금씩 멀어진다.
sound('landBell', function (n) { n(0, 392, 391, 1.56, 0.013); n(0, 787, 784, 0.95, 0.007); n(0, 1175, 1172, 0.69, 0.003); });
sound('landForge', function (n, a) { a(0, 1200, 0.092, 0.083); n(0, 855, 846, 0.34, 0.017); n(0, 1476, 1472, 0.28, 0.011); a(0.39, 740, 0.12, 0.091); n(0.39, 851, 840, 0.23, 0.012); });
sound('landBird', function (n) { n(0, 1190, 1810, 0.17, 0.017); n(0.155, 1770, 1195, 0.164, 0.018); n(0.44, 1840, 1380, 0.166, 0.012); });
sound('landOwl', function (n) { n(0, 460, 398, 0.34, 0.011); n(0.34, 424, 369, 0.79, 0.012); });
sound('landWater', function (n, a) { a(0, 1080, 1.39, 0.041, 0.27); n(0.1, 480, 975, 0.1, 0.012); n(0.32, 630, 1010, 0.087, 0.01); n(0.58, 310, 592, 0.11, 0.011); });
sound('landSurf', function (n, a) { a(0, 430, 2.04, 0.083, 0.64); a(0.22, 1550, 1.64, 0.039, 0.56); a(0.91, 715, 1.24, 0.031, 0.24); });
sound('landWind', function (n, a) { a(0, 360, 1.88, 0.067, 0.51); a(0.32, 847, 1.24, 0.039, 0.36); });
sound('landEmber', function (n, a) { a(0, 273, 1.46, 0.089, 0.36); a(0.11, 1220, 0.091, 0.068); a(0.24, 2420, 0.07, 0.037); a(0.68, 1850, 0.12, 0.049); });
sound('landChill', function (n, a) { a(0, 715, 1.66, 0.05, 0.32); n(0.13, 1175, 1175, 0.85, 0.007); n(0.52, 880, 880, 1.21, 0.008); });

function ground(z, u, e) {
  var tile = z.rows[e.y] && z.rows[e.y][e.x];
  if (u.mt === 'fly') return 'walkWing';
  if (tile === 'w' || tile === '~' || tile === 's') return 'walkWet';
  if (u.mt === 'horse') return 'walkHoof';
  if (tile === '=') return 'walkWood';
  if (tile === 'i' || z.theme === 'snow') return 'walkSnow';
  if (tile === 'd' || z.theme === 'desert') return 'walkSand';
  return tile === 'r' || tile === 'h' || tile === '_' ? 'walkStone' : 'walkGrass';
}
function weather(z, u, view, passing) {
  var dark = DS.daylight && !view.calmN && !DS.fxFreeze && DS.daylight(view).night > 0.55;
  var bird = dark ? 'landOwl' : 'landBird';
  if (z.town) {
    for (var i = 0; i < z.pois.length; i++) {
      var p = z.pois[i], d = Math.abs(p.x - u.x) + Math.abs(p.y - u.y);
      if (d > (passing ? 2 : 4) || p.t !== 'shop') continue;
      if (p.kind === 'church' || (p.kind === 'forge' && !dark)) {
        return { id: p.kind === 'church' ? 'landBell' : 'landForge', vol: 1 - d * 0.09 };
      }
    }
  }
  if (passing) return null;
  if (z.theme === 'coast' || z.theme === 'isle') return { id: 'landSurf', pitch: z.theme === 'isle' ? 1.16 : 0.87 };
  for (var y = u.y - 2; y <= u.y + 2; y++) {
    var row = z.rows[y];
    if (row && row.slice(Math.max(0, u.x - 2), u.x + 3).indexOf('w') >= 0) return { id: 'landWater' };
  }
  switch (z.theme) {
    case 'styx': return { id: turn % 2 ? 'landOwl' : 'landWater', pitch: 0.76 };
    case 'nether': return { id: 'landWind', pitch: 0.69 };
    case 'blood': case 'lava': return { id: 'landEmber', pitch: z.theme === 'blood' ? 1.27 : 0.94 };
    case 'moon': case 'snow': return { id: turn % 2 ? 'landWind' : 'landChill' };
    case 'desert': return { id: 'landWind', pitch: 1.64 };
    case 'highland': case 'meadow': return { id: turn % 3 ? 'landWind' : bird, pitch: z.theme === 'highland' ? 0.82 : 1.14 };
    default: return { id: turn % 3 ? bird : z.town ? 'landBell' : 'landWind' };
  }
}

// 자유롭게 다닐 때는 들리는 무작위 발소리를 선두 한 사람의 실제 걸음으로 바꾼다. 전투는 원래대로 둔다.
function outside(s) { return s && (s.mode === 'town' || s.mode === 'zone') && !s.combat; }
var sfx = V.sfx;
V.sfx = function (id) {
  if (id === 'step' && outside(this.sim) && DS.G && this === DS.G.view && !DS.G.scn) return;
  return sfx.apply(this, arguments);
};
var pitches = [1, 0.87, 1.05, 0.95, 1.09, 0.91], waits = [9100, 12700, 8100, 10600, 14400];
function listen(now, events) {
  var g = DS.G, s = g && g.sim, z = g && g.zone, u = s && s.byId[s.leader];
  if (scene !== s) { hush(); scene = s; nextAir = now + 2400; nextShop = nextFoot = 0; }
  if (!outside(s) || !z || !u || u.dead || g.pause || g.hold || g.scn || g.ending || g.mournOn || !g.running ||
      !g.save || !g.save.opt.sfx || g.saveStale || document.hidden || (DS.cineBusy && DS.cineBusy())) {
    if (voices.length) hush();
    nextAir = Math.max(now + 2200, nextAir);
    return;
  }
  for (var i = voices.length - 1; i >= 0; i--) if (voices[i].g.context.currentTime >= voices[i].end) voices.splice(i, 1);
  var step = null;
  if (now >= nextFoot && !s.hunt && events) {
    for (var j = 0; j < events.length; j++) if (events[j].t === 'move' && events[j].id === u.id) step = events[j];
  }
  if (!step && now < nextAir && !voices.length) return;
  if (document.getElementById('s-game').hidden || (panels.length && document.querySelector('.ov:not(.ghost)'))) { hush(); nextAir = Math.max(now + 2200, nextAir); return; }
  if (step && g.view.onScreen(step.x, step.y)) {
    A.sfx(ground(z, u, step), { live: true, pitch: pitches[foot % pitches.length], vol: foot % 2 ? 0.79 : 1 });
    nextFoot = now + (u.mt === 'fly' ? 450 : 225);
    foot++;
  }
  if (now >= nextAir || (step && z.town && now >= nextShop)) {
    var q = weather(z, u, g.view, now < nextAir);
    if (!q) return;
    q.live = true;
    A.sfx(q.id, q);
    nextShop = now + (q.id === 'landForge' || q.id === 'landBell' ? 8000 : 2400);
    nextAir = now + waits[turn++ % waits.length];
  }
}
var frame = DS.fieldFrame;
DS.fieldFrame = function (now, events) {
  var r = frame && frame.apply(this, arguments);
  listen(now, events);
  return r;
};
})();
