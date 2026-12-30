// 명품 필살기 (f): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   사교 다섯은 어둠의 결이 서로 다르다: 검은 불(이타치) · 운석(마다라) · 베는 선(스쿠나) · 멈춘 시간(디오) · 깨지는 허상(아이젠).
//   레골라스의 활과 방패는 leafskip.js로 옮겼다. 빛의 화살과 소나기는 prismbow.js에서 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', out = U.out, frame = U.frame;
// 공용 등록
function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
// 검은 불과 달은 emberfall.js에서 그린다. 박자는 ulttempo.js가 나눈다.
X.def('w_narutto', { beats: [0.46] });
X.def('w_narutto_x', { beats: [0.62] });
X.sound && X.sound('nar_fire', function (tone, noise) { noise(0.38, 0.22, 380, 0.6, 0, 'lowpass'); tone(110, 55, 0.36, 'sawtooth', 0.08); }, 1.5);

// 마다라의 두 낙하와 표식은 starfault.js에서 함께 그린다.

// ───────── 료멘스쿠나 · 손가락을 삼킨다 / 복마어주자: 베는 선 ─────────
var SU = { core: '#16060a', red: '#e8243a', pale: '#fff0f0', glow: '#5a0a18' };
// 사당: 쓴 이의 뒤로 휜 처마 두 겹, 기둥, 이빨 같은 문이 땅에서 솟는다 (땅 층이라 사람들 뒤에 선다)
X.kind('jekyll_shrine', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.35), a = f > 0.85 ? (1 - f) / 0.15 : 1, k = p.sz, i;
  frame(g, x - 6 * k, y + 6, 0, function () {
    g.scale(k, k * up); g.translate(0, 0);
    function body(m, col, al) {
      g.globalAlpha = a * al; g.fillStyle = col; g.beginPath();
      g.moveTo(-34 - m, 0); g.lineTo(-34 - m, -40); g.lineTo(-46 - m, -42); g.quadraticCurveTo(-30, -50 - m, -20, -54 - m); g.lineTo(-24, -60 - m); g.quadraticCurveTo(0, -78 - m, 24, -60 - m); g.lineTo(20, -54 - m); g.quadraticCurveTo(30, -50 - m, 46 + m, -42); g.lineTo(34 + m, -40); g.lineTo(34 + m, 0);
      for (i = 6; i >= 0; i--) { g.lineTo(-18 + i * 6 + 3, i % 2 ? -14 : -4); }      // 아래로 드러난 이빨 문
      g.closePath(); g.fill();
    }
    body(3, SU.glow, 0.45); body(1.2, SU.red, 0.95); body(0, SU.core, 1);
    g.globalAlpha = a; g.fillStyle = SU.red; for (i = -1; i <= 1; i += 2) { g.fillRect(i * 26 - 1.5, -38, 3, 38); } g.fillRect(-40, -43, 80, 1.6); g.fillRect(-22, -57, 44, 1.4);
    g.fillStyle = SU.pale; for (i = 0; i < 7; i++) g.fillRect(-18 + i * 6 + 2, i % 2 ? -22 : -30, 1.6, i % 2 ? 6 : 8);      // 위 이빨
  });
  g.globalAlpha = 1;
} });
// 비처럼 쏟아지는 베는 줄: 위에서 비스듬히 내리꽂혀 땅에 닿으면 붉게 식는다
X.kind('jekyll_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? (p.n >> 1) : p.n, i;
  for (i = 0; i < n; i++) {
    var t0 = hs(i, p.sd) * 0.7, q = (f - t0) / 0.3; if (q <= 0 || q >= 1) continue;
    var cx = x + (hs(i + 20, p.sd) - 0.5) * p.R * 2.2, cy = y - 4 + (hs(i + 30, p.sd) - 0.5) * p.R, fall = (1 - out(q * 2.2)) * 50, L = 22 + hs(i + 9, p.sd) * 16;
    frame(g, cx + fall * 0.45, cy - fall, -1.1 + (hs(i + 50, p.sd) - 0.5) * 0.5, function () { U.slit(g, L, max(0.5, 2.4 * (1 - q)), SU.core, q < 0.35 ? W : SU.red, SU.glow, 1 - q * q); });
  }
  g.globalAlpha = 1;
} });
X.sound && X.sound('suk_cut', function (tone, noise) { noise(0.06, 0.24, 6200, 0.9, 0, 'highpass'); noise(0.06, 0.2, 4200, 0.9, 0.05, 'highpass'); noise(0.06, 0.2, 5200, 0.9, 0.1, 'highpass'); }, 1.4);
function sukuna(sid, big) {
  // inkfang에서 첫 자세와 마지막 교차 베기만 이어 쓴다.
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'jekyll', function (c) { c.dim(B[1] + 0.9).castPose(SU.red).sfx('dark'); }, function (c) {
    var L = big ? 96 : 70, w = big ? 4.4 : 3.2;      // 마지막 X: 맞는 박자에 크게 엇갈린 두 줄
    c.hits(function (x, y, k, u) { if (k > 1) return; [PI / 4, -PI / 4].forEach(function (a) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: a, len: L * (k ? 0.6 : 1), w: w, core: SU.core, c: SU.red, dur: 0.45 }); }); }, 2);
    c.boom('yoruCut').shake(big ? 0.42 : 0.28).stop(big ? 0.08 : 0.05).light(c.ux, c.uy, 40, SU.red, 0.7, 0.4);
    c.fx('crack', { x: c.ux + c.dx, y: c.uy + c.dy + 0.2, r: big ? 32 : 22, n: 8, c: SU.red, dur: 2.4 });
    c.hits(function (x, y) { c.spray(x, y - 0.3, [SU.core, SU.red, SU.pale], big ? 6 : 4, hs(x * 7 + y, 3) * PI * 2, 1.4, { spd: 90, up: 12, life: 0.4, size: 2 }); }, 6);
    if (big) c.flash(SU.pale, 0.08).wash(SU.glow, 0.08, 0.6);
  });
}
sukuna('w_jekyll', false); sukuna('w_jekyll_x', true);

// 시곗바늘과 굴대는 hourpress.js에서 그린다.
function dio(sid, big) {
  if (!DS.SKILLS[sid]) return;
  var B = big ? [0.6, 0.7, 0.8, 0.9, 1.0, 1.55] : [0.55, 0.67, 0.79, 0.91, 1.25];
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2], k: big ? 1.9 : 1.98,
    desc: big ? '시간을 멈추고 둘레 3칸 적을 다섯 번 친 뒤 쇠 굴대로 한 번 더. 모두 마법 260%. 끝에 게이지를 55 깎고 8초 동안 표식(피해 20% 더). 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.'
      : '시간을 멈추고 둘레 3칸 적을 칼로 네 번, 시간이 다시 흐를 때 한 번 더. 모두 마법 200%. 끝에 게이지를 40 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  // 마법 피해 보정은 ultfx_end.js에서 이 등록을 읽는다.
  X.reg(sid,{guest:'dio',tier:big?5:4,own:1,
    motion:big?'시계탑의 굴대를 감아 올려 내리찍기':'멈춘 시계의 초침을 뽑아 던지기',
    cast:function(c){DS.hourPress(c,big);},cancel:function(c){DS.ultMotion.cancelCast(c);}
  });
}
dio('w_dio', false); dio('w_dio_x', true);

// 큰 원은 갈고리가 돌아오는 순간에도 쓴다. 손과 날의 움직임은 vise.js에서 그린다.
var VA = { red: '#ff2a3a', core: '#fff0f0', glow: '#7a0a14' };
// 어둠 속에서 붉은 칼이 크게 원을 그린다: 두꺼운 초승달 띠가 돌아간다
X.kind('vader_arc', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), sw = out(f / 0.5) * p.sw, a = f > 0.6 ? (1 - f) / 0.4 : 1, i, n = 18, R = p.r, cx = t[0], cy = t[1] - 8;
  function band(r0, r1, col, al) { g.globalAlpha = a * al; g.fillStyle = col; g.beginPath(); for (i = 0; i <= n; i++) { var an = p.a0 + sw * i / n, th = sin(PI * i / n); g[i ? 'lineTo' : 'moveTo'](cx + cos(an) * (r1 + th * 2), cy + sin(an) * (r1 + th * 2) * 0.6); } for (i = n; i >= 0; i--) { var an2 = p.a0 + sw * i / n, th2 = sin(PI * i / n); g.lineTo(cx + cos(an2) * (r0 - th2 * p.w), cy + sin(an2) * (r0 - th2 * p.w) * 0.6); } g.closePath(); g.fill(); }
  band(R - 2, R + 4, VA.glow, 0.5); band(R - 1, R + 1.6, VA.red, 1); band(R - 0.2, R + 0.6, VA.core, 1);
  g.globalAlpha = 1;
} });
X.sound && X.sound('vad_hum', function (tone, noise) { tone(92, 88, 0.4, 'sawtooth', 0.07); tone(184, 176, 0.4, 'square', 0.025); }, 1.4);

// 거울이 깨지는 소리. 관의 두 문과 빛을 비추는 칼은 onyxvault.js에서 그린다.
X.sound && X.sound('aiz_glass', function (tone, noise) { noise(0.22, 0.2, 6800, 0.7, 0, 'highpass'); tone(1480, 1200, 0.18, 'triangle', 0.03); }, 1.3);

// 주몽의 활시위와 화살은 한 시계로 묶는다. 열 칸의 숫자도 화살촉과 함께 간다.
[false,true].forEach(function(big){
  var id=DS.wiUlt('jumong',big);
  if(!DS.SKILLS[id])return;
  reg(id,big,'jumong',function(c){DS.sunstring.start(c,big);},function(c){DS.sunstring.loose(c);});
  DS.SKFX[id].motion=big?'해를 걸어 한 줄에 표식 남기기':'한 발로 열 칸 꿰뚫기';
  DS.SKFX[id].numberDelay=function(v,from){return DS.sunstring.delay(v,from);};
  DS.SKFX[id].cancel=function(c){DS.sunstring.cancel(c);};
});
})();
