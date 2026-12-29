// 명품 필살기 (ac): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이름난 이들의 얼굴과 몸은 그리지 않는다. 물건과 그림자와 장면으로 알아보게 한다: 도깨비 = 첫눈을 부르는 북과 불꽃 부채, 해원맥 = 명부와 붉은 패, 덕춘 = lotusfold.js,
//   고니 = 화투 한 장, 하니 = 운동화와 결승선, 기영이 = rubberstep.js, 링크 = clockshaft.js
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

     // 달리는 길 (칸, 쓴 이가 원점)


// ───────── 도깨비 · 회복이 커질 때마다 북을 치고 부채를 편다 ─────────
both(function (big) {
  reg('dokkaebi', big, {
    motion: big ? '부채를 펴서 도깨비불 날리기' : '방망이로 북을 쳐 첫눈 부르기',
    cast: function (c) { open(c); DS.clubFire.start(c, big); },
    pulse: function (c) { DS.clubFire.tap(c, false); },
    beat: function (c, i, last) { DS.clubFire.tap(c, last); },
    cancel: function (c) { DS.clubFire.cancel(c); }
  });
});

// ───────── 해원맥 · 명부와 붉은 패, 저승 칼바람 ─────────
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.28] : [0.52, 0.92];
  U.combo('w_haewonmaek' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.17, desc: '6칸 안의 적 하나를 검은 칼바람에 가둬 세 번 베고, 크게 한 번 더 벤다. 모두 더해 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } : { beats: B, w: [1, 1.8], k: 1.03, desc: '명부에 이름이 오른 6칸 안의 적 하나를 붉은 패로 묶고 벤다. 모두 더해 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 데려갈 사람은 꼭 데려간다.' });
});

// 패의 피해 배분. 날아가는 그림은 moondeal.js에서 그린다.
both(function (big) {
  var B = big ? [0.36, 0.52, 0.68, 1.42] : [0.34, 0.56, 0.9];
  U.combo('w_goni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.15, desc: '직선 6칸에 패를 세 번 뿌리고, 마지막 한 장을 뒤집어 크게 날린다. 모두 더해 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } : { beats: B, w: [1, 1, 1.8], k: 1.12, desc: '화투를 곧게 세 번 날려 직선 6칸에 모두 더해 270%. 두 칸 밀어낸다. 손이 눈보다 빠르다.' });
});

// 아귀는 밑장을 잡는 그림을 bottomdeal.js에서 따로 그린다.
both(function (big) {
  var B = big ? [0.5, 0.74, 1.3] : [0.46, 0.7, 1.12];
  if (!U.combo('w_agwi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 3], k: 1.04, desc: '밑에서 빠지는 패를 노려보다 큰 손으로 덮친다. 5칸 안의 적 하나에게 모두 더해 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 2], k: 1.04, desc: '판 너머로 지켜본다. 5칸 안의 적 하나에게 싸늘한 눈길을 세 번 보내 모두 더해 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 가슴에 찬 바람이 분다.' })) return;
});
})();
