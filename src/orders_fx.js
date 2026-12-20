// 호령은 멀리 있는 아군에게도 걸린다. 외치는 사람 위에 병과를 알아볼 수 있는 신호를 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx;
var art = {
  cmd_inf:['#8bd9ff','M-11 -8L0 -12L11 -8L9 4L0 12L-9 4ZM0 -9V8M-8 -3H8'],
  cmd_cav:['#ffc468','M-10 9L-6 0L-9 -4L-4 -10L4 -7L6 -11L10 2L6 4L2 0L4 8ZM-9 -6L-13 0M-7 3L-13 6'],
  cmd_fly:['#affcff','M0 8L-6 5L-14 -8L-4 -4L0 2L4 -4L14 -8L6 5ZM-11 -1L-5 1M11 -1L5 1'],
  cmd_mar:['#58e4ee','M-2 -10H2V-6H-2ZM0 -6V10M-6 -4H6M-10 1Q0 19 10 1M-10 6V1H-5M10 6V1H5'],
  cmd_pike:['#d9ffa1','M-7 9V-7L-9 -3H-5L-7 -7M0 11V-12L-3 -6H3L0 -12M7 9V-7L5 -3H9L7 -7'],
  charisma:['#ffdca4','M-8 -11Q8 0 -8 11L-3 0ZM-12 0H12L8 -3M12 0L8 3'],
  cmd_cle:['#ffbc8c','M-8 4Q-6 -2 -6 -4Q0 -16 6 -4L8 4L11 6H-11ZM-2 9Q0 13 2 9M0 -10V-13'],
  cmd_mon:['#ffe990','M0 10Q-16 1 -12 -5L-5 -1Q-4 -7 0 -11Q4 -7 5 -1L12 -5Q16 1 0 10ZM-5 -1L0 8L5 -1'],
  cmd_mag:['#aabaff','M0 -12L9 0L0 12L-9 0ZM0 -12L3 0L0 12L-3 0ZM-9 0H9'],
  cmd_sha:['#ff7894','M0 -12C-4 -6 -9 -1 -8 4Q0 17 8 4C9 -1 4 -6 0 -12ZM-5 2Q0 8 5 2L0 -1Z']
};
var paths = {};
X.kind('orderMark',{L:1, draw:function (g,p,f,time,v,x,y) {
  var a = art[p.order], path = paths[p.order] || (paths[p.order] = new Path2D(a[1]));
  g.save(); g.translate(x,y-18-10*Math.min(1,f*3)); g.globalAlpha = X.env(f,.14,.25);
  g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#11192b'; g.stroke(path);
  g.fillStyle = '#19233ded'; g.fill(path); g.lineWidth = 1.35; g.strokeStyle = a[0]; g.stroke(path);
  g.restore();
}});
Object.keys(art).forEach(function (id) {
  var spec = DS.SKFX[id], cast = spec.cast;
  spec.cast = function (c) {
    if (cast) cast.apply(this,arguments);
    if (!c.calm && !c.lite && typeof Path2D !== 'undefined' && c.sn < c.B.shapes) c.fx('orderMark',{x:c.ux,y:c.uy,dur:.85,order:id});
  };
});
})();
