// 명품 필살기 (ab): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   새벽 영웅 열 명. 우리가 지은 사람들이라, 저마다의 말과 곁이야기(wi_dawn.js)에서 한 장면씩: 성돌 = 닫히는 돌문과 사람의 성, 달마루 = 달빛 말, 나래 = 깃털과 날개 달린 편지, 해솔 = 등대와 키,
//   바람결 = 풀밭과 갈라지는 돛, 노을 = 봉화와 수평선, 빛나 = 새벽 종과 깨는 마을, 온유 = 은방울꽃과 그림자 꽃밭, 별하 = 쌍둥이 별과 별고래, 무영 = 그림자 바늘과 해를 가린 손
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
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// ───────── 성돌 · 닫히는 돌문과 사람의 성 ─────────
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.4] : [0.4, 0.8];
  if (!U.combo('w_seongdol' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.25, desc: '마을 사람 다섯이 한 명씩 방패를 맞대며 둘레 2칸 적을 치고, 다 함께 발을 굴러 마지막 한 방을 날린다. 모두 더해 230%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 140%만큼 보호막을 준다.' } : { beats: B, w: [1, 1.6], k: 1.1, desc: '돌문 두 짝을 쿵, 쿵 닫아 둘레 2칸 적을 두 번 친다. 모두 더해 180%. 5초 동안 나를 노리게 하고 둘레 2칸 아군에게 공격의 100%만큼 보호막을 준다.' })) return;
  reg('seongdol', big, {
    cast: function (c) { open(c); DS.gatewatch.start(c, big); },
    pulse: function (c) { DS.gatewatch.tap(c, false); },
    beat: function (c, i, last) { DS.gatewatch.tap(c, last); },
    cancel: function (c) { DS.gatewatch.cancel(c); }
  });
});

// ───────── 달마루 · 달빛 말 ─────────
both(function (big) {
  reg('dalma', big, {
    cast: function (c) { DS.WI_FXH.con(c); DS.moonride.start(c, big); },
    pulse: function (c) { DS.moonride.step(c, false); },
    beat: function (c, i, last) { DS.moonride.step(c, last); },
    cancel: function (c) { DS.moonride.cancel(c); }
  });
});

// ───────── 나래 · 깃털과 날개 달린 편지 ─────────
both(function (big) {
  reg('narae', big, {
    cast: function (c) { open(c); DS.wingletter.start(c, big); },
    pulse: function (c) { DS.wingletter.step(c, false); },
    beat: function (c, i, last) { DS.wingletter.step(c, last); },
    cancel: function (c) { DS.wingletter.cancel(c); }
  });
});

// ───────── 해솔 · 등대와 키 ─────────
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.45] : [0.42, 0.9];
  if (!U.combo('w_haesol' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.16, desc: '큰 키를 돌려 바다를 소용돌이치게 한다. 둘레 3칸 적을 세 번 휘감고 거꾸로 꺾어 한 번 더 친다. 모두 더해 공격의 240%만큼 마법 피해. 14초 동안 젖게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } : { beats: B, w: [1, 1.7], k: 1.07, desc: '등대 불을 켜면 물이 밀려왔다 밀려간다. 둘레 3칸 적을 두 번 쳐 모두 공격의 190%만큼 마법 피해. 10초 동안 젖게 하고 한 칸 밀어낸다.' })) return;
  reg('haesol', big, {
    cast: function (c) { open(c); DS.seaStars.start(c, big, true); },
    pulse: function (c) { DS.seaStars.tap(c, false); },
    beat: function (c, i, last) { DS.seaStars.tap(c, last); },
    cancel: function (c) { DS.seaStars.cancel(c); }
  });
});

// ───────── 바람결 · 풀밭과 갈라지는 돛 ─────────
both(function (big) {
  var B = big ? [0.4, 0.56, 0.72, 1.35] : [0.38, 0.58, 0.98];
  if (!U.combo('w_baram' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.15, desc: '풀을 눕히며 직선 5칸을 세 번 찌르고, 길 끝의 큰 돛까지 가르는 창으로 한 번 더 찌른다. 모두 더해 320%. 방어를 12초 동안 30% 낮추고 9초 동안 느리게 한다. 한 칸 밀어낸다.' } : { beats: B, w: [1, 1, 2], k: 1.12, desc: '풀잎이 눕는 길을 따라 직선 5칸을 세 번 찌른다. 모두 더해 260%. 방어를 9초 동안 25% 낮추고 6초 동안 느리게 한다.' })) return;
  reg('baram', big, {
    cast: function (c) { DS.gustsail.start(open(c), big); },
    pulse: function (c) { DS.gustsail.strike(c, false); },
    beat: function (c, i, last) { DS.gustsail.strike(c, last); },
    cancel: function (c) { DS.gustsail.cancel(c); }
  });
});

// ───────── 노을 · 봉화와 수평선 ─────────
both(function (big) {
  reg('nol', big, {
    cast: function (c) { DS.sunsetbow.start(open(c), big); },
    pulse: function (c) { DS.sunsetbow.land(c, false); },
    beat: function (c, i, last) { DS.sunsetbow.land(c, last); },
    cancel: function (c) { DS.sunsetbow.cancel(c); }
  });
});

// ───────── 빛나 · 새벽 종과 깨는 마을 ─────────
X.sound && X.sound('bitnaBell', function (tone) { [[262, 0.12, 1.1], [524, 0.08, 0.9], [629, 0.05, 0.7], [786, 0.04, 0.5], [1310, 0.02, 0.3]].forEach(function (n) { tone(n[0], n[0] * 0.995, n[2], 'sine', n[1]); }); }, 1.5);
both(function (big) {
  var B = big ? [0.42, 0.64, 0.86, 1.5] : [0.42, 0.68, 1.08];
  if (!U.combo('w_bitna' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.1, desc: '온 마을이 깨도록 주먹으로 큰 종을 네 번 친다. 둘레 3칸 적에게 모두 더해 기공 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 풀고 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.08, desc: '새벽 종을 주먹으로 세 번 친다. 둘레 3칸 적에게 모두 더해 기공 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 푼다.' })) return;
  reg('bitna', big, {
    cast: function (c) { open(c); DS.dawnbell.start(c, big); },
    pulse: function (c) { DS.dawnbell.tap(c, false, true); },
    beat: function (c, i, last) { DS.dawnbell.tap(c, last, false); },
    cancel: function (c) { DS.dawnbell.cancel(c); }
  });
});

// ───────── 온유 · 은방울꽃과 그림자 꽃밭 ─────────
both(function (big) {
  reg('onyu', big, {
    cast: function (c) { open(c); DS.nightbloom.start(c, big); },
    pulse: function (c) { DS.nightbloom.tap(c, false); },
    beat: function (c, i, last) { DS.nightbloom.tap(c, last); },
    cancel: function (c) { DS.nightbloom.cancel(c); }
  });
});

// ───────── 별하 · 쌍둥이 별과 별고래 ─────────
both(function (big) {
  reg('byeol', big, {
    cast: function (c) { open(c); DS.seaStars.start(c, big, false); },
    pulse: function (c) { DS.seaStars.tap(c, false); },
    beat: function (c, i, last) { DS.seaStars.tap(c, last); },
    cancel: function (c) { DS.seaStars.cancel(c); }
  });
});

// ───────── 무영 · 그림자 바늘과 해를 가린 손 ─────────
both(function (big) {
  var B = big ? [0.6, 0.78, 0.96, 1.5] : [0.42, 0.6, 0.78, 1.2];
  if (!U.combo('w_muyeong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.06, desc: '떠오른 해를 큰 그림자 손으로 가린다. 5칸 안의 적 하나를 세 번 할퀴고 움켜쥔다. 모두 더해 마법 440%. 준 피해의 절반을 회복한다. 적 게이지를 70 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 1, 2.4], k: 1.06, desc: '5칸 안의 적 하나의 그림자를 바늘 세 개로 땅에 꿰매고, 큰 바늘을 한 번 더 꽂는다. 모두 더해 마법 360%. 준 피해의 40%를 회복한다. 적 게이지를 50 깎고 공격을 8초 동안 20% 낮춘다.' })) return;
  reg('muyeong', big, {
    cast: function (c) { open(c); DS.inkshadow.start(c, big); },
    pulse: function (c, e) { DS.inkshadow.tap(c, e.i, false, true); },
    beat: function (c, i, last) { DS.inkshadow.tap(c, i, last, false); },
    cancel: function (c) { DS.inkshadow.cancel(c); }
  });
});
})();
