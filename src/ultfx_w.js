// 두 타 이상으로 나누는 피해 보정과 시전 등록을 그림보다 먼저 준비한다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
// 연출을 옮겨도 원래의 두 타와 피해 비율은 바꾸지 않는다.
[false, true].forEach(function (big) {
  U.combo('w_nightking' + (big ? '_x' : ''), { beats: big ? [0.3, 0.9] : [0.3, 0.8], w: big ? [1, 1.4] : [1, 1.2], k: big ? 1.05 : 1.07 });
});

// 새턴의 한 번 내려치는 박자는 유지한다. 낫과 보호막은 nightfold.js 에서 그린다.
['w_saturn','w_saturn_x'].forEach(function(sid){U.combo(sid,{beats:[.92],w:[1],k:1});});

// ───────── 스네이프 · 섹튬셈프라 / 언제까지나 ─────────
// 피해 보정이 이 등록을 읽는다. 칼자국과 사슴은 silverink.js에서 타격에 맞춰 그린다.
[false, true].forEach(function(big) {
  var sid = 'w_snape' + (big ? '_x' : '');
  U.combo(sid, { beats: big ? [0.55, 0.68, 0.85] : [0.32, 0.44, 0.6], w: [1, 1, 1.4], k: big ? 1.15 : 1.2 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'snape', own: 1,
    motion: big ? '은빛 사슴이 뛰어넘고 칼날이 손목에 감기기' : '깃펜으로 그은 검은 칼자국이 발목을 붙들기',
    cast: function (c) { DS.silverInk(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});

// ───────── 드라큘라 · 피의 밤 / 영원한 밤 ─────────
// ultfx_end의 마법 피해 보정 전에 등록한다. 박쥐와 붉은 달은 batwing.js에서 그린다.
function bite(c, last) {
  var a = c.flock, hits = [];
  c.hits(function (x, y, i, u) {
    if (!u.veil) hits.push({ tid: u.id, lx: x, ly: y });
  }, 13);
  a.mark = c.V.gclk; a.fin = last;
  a.waves.push({ at: a.mark, hits: hits });
  if (hits.length) a.lit++;
}
function dracula(sid, big) {
  U.combo(sid, { beats: [0.5, 0.7, 0.9], w: [1, 1, 1.3], k: big ? 1.29 : 1.38 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'dracula', own: 1, motion: big ? '박쥐 날개로 붉은 달 감싸기' : '',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      var b = c.S.beats, end = b[b.length - 1], t = c.V.gclk;
      var a = c.flock = { big: big, waves: [], lit: 0, total: c.S.tempo.count, at: t, mark: t, fin: false, cancel: false };
      c.dim(end + 0.5).castPose('#ed1646').sfx('dark').light(c.ux, c.uy - 1, big ? 38 : 28, '#ed1646', 0.55, b[0]);
      if (!c.calm) { c.pose('rise', b[0], big ? 5 : 3); a.pose = c.v && c.v.skp; }
      c.at(0.15, function () { if (!a.cancel) c.sfx('wind'); });
      c.fx('batwing', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
      c.fx('batbite', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
    },
    pulse: function (c) { bite(c, false); },
    beat: function (c, i, last) {
      bite(c, last);
      if (!last) { c.sfx('hit').shake(0.1); return; }
      c.sfx('curse').shake(big ? 0.32 : 0.22).light(c.ux, c.uy, 54, '#ed1646', 0.7, 0.5);
    },
    cancel: function (c) {
      c.flock.cancel = true;
      if (c.v && c.v.skp === c.flock.pose) c.v.skp = null;
      if (c.V.ultDim && c.V.ultDim.id === c.u.id) c.V.ultDim = null;
    }
  });
}
dracula('w_dracula', false); dracula('w_dracula_x', true);
})();
