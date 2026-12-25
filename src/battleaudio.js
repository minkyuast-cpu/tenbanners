// 전장의 소리. 시위와 화살이 닿는 때는 그림의 시간을 따른다. 혼전에는 한 번에 한 타격만 남긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.Audio || !DS.Audio.def || !DS.View || !DS.ui) return;
var A = DS.Audio, V = DS.View.prototype, voices = [], scene;
var levels = { Edge: 1.5, Pike: 1.37, Fist: 1.24, Arrow: 1.46, Bolt: 1.36, Guard: 1.34, Crit: 1.44 };
function contact(kind, view) {
  if (kind !== 'Arrow' && kind !== 'Bolt') return 0.02;
  return (kind === 'Arrow' ? 0.1 : 0.14) / (view && view.spdV || 1) + Math.max(0, view && view.stop || 0);
}
Object.keys(levels).forEach(function (id) {
  A.def('strike' + id, function (tone, noise, a, t) {
    var k = a && a.pitch || 1, v = a && a.vol || 1, kind = a && a.kind || id;
    var at = a && a.at || contact(kind);
    function track(g, dur, delay) {
      if (!a || !a.live) return;
      if (g.context.state !== 'running') { g.disconnect(); return; }
      voices.push({ g: g, end: t + delay + dur + 0.03 });
    }
    function note(hz, to, len, vol, delay, type) {
      track(tone(hz * k, to * k, len, type || 'sine', vol * v, delay), len, delay);
    }
    function air(hz, len, vol, delay) {
      track(noise(len, vol * v, hz * k, 0.86, delay), len, delay);
    }
    // 날아가는 동안에는 가벼운 소리만. 막힘과 치명타도 누가 쏘았는지 들리게 한다.
    if (kind === 'Arrow') {
      note(435, 180, 0.14, 0.065, 0, 'triangle');
      air(3100, 0.18, 0.068, 0.007);
    } else if (kind === 'Bolt') {
      note(460, 1280, 0.23, 0.053, 0);
      note(705, 1520, 0.19, 0.032, 0.038);
    } else air(kind === 'Pike' ? 1800 : 970, 0.09, 0.06, 0);
    // 작은 스피커에도 닿는 소리가 남게 낮은 울림 위로 짧은 나무·쇠·가죽 소리를 얹는다.
    switch (id) {
      case 'Edge':
        air(2750, 0.075, 0.17, at);
        note(330, 98, 0.145, 0.096, at, 'triangle');
        note(1390, 1020, 0.19, 0.046, at + 0.006);
        break;
      case 'Pike':
        air(1900, 0.046, 0.13, at);
        note(612, 360, 0.08, 0.115, at, 'triangle');
        note(285, 144, 0.136, 0.083, at + 0.013);
        break;
      case 'Fist':
        air(1140, 0.11, 0.17, at);
        note(228, 60, 0.198, 0.115, at, 'triangle');
        note(484, 120, 0.086, 0.06, at + 0.006);
        break;
      case 'Arrow':
        air(1540, 0.065, 0.145, at);
        note(335, 130, 0.158, 0.098, at, 'triangle');
        note(795, 510, 0.078, 0.066, at + 0.009);
        break;
      case 'Bolt':
        air(2100, 0.105, 0.133, at);
        note(443, 111, 0.146, 0.097, at);
        note(886, 904, 0.21, 0.042, at + 0.009);
        break;
      case 'Guard':
        air(2100, 0.045, 0.16, at);
        note(402, 390, 0.16, 0.102, at, 'triangle');
        note(916, 908, 0.28, 0.057, at + 0.003);
        note(1528, 1514, 0.19, 0.043, at + 0.009);
        break;
      case 'Crit':
        air(2530, 0.087, 0.2, at);
        note(290, 64, 0.24, 0.124, at, 'triangle');
        note(790, 782, 0.19, 0.064, at + 0.009);
        note(1175, 1175, 0.27, 0.048, at + 0.045);
        break;
    }
  }, levels[id]);
});
function quiet() {
  var g = DS.G;
  return !g || !g.running || g.pause || g.hold || g.ending || g.mournOn || g.saveStale ||
    !g.save || !g.save.opt.sfx || document.hidden || (DS.cineBusy && DS.cineBusy());
}
// 다른 파일의 싸움 소리도 멈춤과 함께 끊기게 맡긴다 (hitfx.js)
DS.battleVoice = function (g, end) {
  if (!g) return;
  if (g.context.state !== 'running') { g.disconnect(); return; }
  voices.push({ g: g, end: end });
};
function hush() {
  while (voices.length) voices.pop().g.disconnect();
  scene = null;
}
document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });
var frame = DS.fieldFrame;
DS.fieldFrame = function () {
  var r = frame && frame.apply(this, arguments);
  if (voices.length) {
    if (quiet() || scene !== DS.G.sim) hush();
    else while (voices.length && voices[0].g.context.currentTime >= voices[0].end) voices.shift();
  }
  if (!voices.length) scene = null;
  return r;
};

// 동시 공격은 고른 가문과 큰 타격부터. 보스의 예고와 보호막이 깨지는 소리가 나오면 자리를 비운다.
var turns = [1, 0.95, 1.025, 0.97, 1.045], handle = V.handle, one = V.handle1, sfx = V.sfx;
V.handle = function () {
  var s = this.sim, g = DS.G;
  if (!g || this !== g.view || !s || s !== g.sim || s.expRound || (s.mode !== 'zone' && s.mode !== 'scn')) return handle.apply(this, arguments);
  var m = this.strikeMix = {}, r;
  try { r = handle.apply(this, arguments); } finally { this.strikeMix = null; }
  if (m.warn) this.strikeAfter = this.time + 0.22;
  var b = m.best;
  if (b && !(this.time < this.strikeAfter) && !quiet()) {
    if (s !== scene) { hush(); scene = s; }
    var i = this.strikeTurn || 0, at = contact(b.kind, this);
    this.strikeTurn = (i + 1) % turns.length;
    this.strikeAfter = this.time + at + (b.focus ? 0.085 : 0.125);
    sfx.call(this, 'strike' + b.id, { kind: b.kind, at: at, live: true, vol: b.focus ? 1 : 0.68, pitch: turns[i] * b.pitch });
    if (b.hf) sfx.call(this, b.hf, { live: true });      // 그 사람 평타의 제 소리 한 겹 (hitfx.js). 총과 활은 쏘는 때의 소리라 곧바로 난다. 멈추거나 화면을 가리면 함께 멎는다
  }
  return r;
};
function pick(v, m, id, pitch) {
  var a = m.atk, focus = a.id === v.sel || a.tid === v.sel;
  var rank = (focus ? 4 : 0) + (id === 'Crit' ? 3 : id === 'Guard' ? 2 : a.id === v.sel ? 1 : 0);
  if (!m.best || rank > m.best.rank) m.best = { id: id, rank: rank, focus: focus, kind: m.kind, pitch: pitch, hf: m.hf };
}
V.handle1 = function (e, s) {
  var m = this.strikeMix;
  if (m) {
    m.event = e;
    if (e.t === 'atk' || e.t === 'ctr') {
      var u = s.byId[e.id];
      m.atk = e; m.hf = null;
      m.kind = e.kind === 'bolt' ? 'Bolt' : e.kind === 'arrow' ? 'Arrow' : e.kind === 'thrust' ? 'Pike' :
        e.t === 'ctr' || (u && u.cls === 'cle') ? 'Fist' : 'Edge';
    } else if (e.t === 'skill') m.atk = null;
    else if (e.t === 'shd' && m.atk && e.id === m.atk.tid) {
      var target = s.byId[e.id];
      if (target && this.onScreen(target.x, target.y)) pick(this, m, 'Guard', 1);
    }
  }
  return one.apply(this, arguments);
};
// 그림이 실제로 낸 공격음과 그 짝인 피해음만 한 소리로 묶는다. 기술과 빗나감은 그대로 둔다.
V.sfx = function (id, arg) {
  var m = this.strikeMix, e = m && m.event;
  if (e) {
    if (id === 'warn' || id === 'warnBig' || id === 'phase' || id === 'shdBreak') m.warn = true;
    if (m.atk === e && (id === 'magic' || id === 'arrow' || id === 'slash' || id === 'punch')) return;
    if (m.atk && e.t === 'hit' && m.atk.id === e.by && m.atk.tid === e.id && e.type !== 'poison' && e.type !== 'burn' && (id === 'hit' || id === 'crit')) {
      pick(this, m, e.crit ? 'Crit' : m.kind, arg || 1);
      return;
    }
  }
  return sfx.apply(this, arguments);
};
})();
