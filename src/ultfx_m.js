// 명품 필살기 (m): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 그 사람의 이야기 한 장면: 잔 다르크 = 펼쳐지는 깃발, 유비 = 세 잔과 초가집,
//   존 스노우의 눈보라는 frostmantle.js에 있다. 원더우먼 = 올가미와 두 팔찌, 김리 = 구르는 도끼
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out;
// ── 함께 쓰는 붓 ──
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// 잔 다르크의 푸른 깃발과 빛의 깃발은 vowflag.js에서 두 박자에 맞춰 펼친다.

// 아서 왕의 엑스칼리버와 원탁의 맹세는 roundtable.js에서 그린다.

// 황산벌의 고리자루칼과 홀로 남은 때의 되베기는 laststand.js에서 그린다.

// 세 잔과 초가집. 문을 두드릴 때마다 받은 회복과 방어를 따로 그린다.
X.sound && X.sound('liubeiKnock', function (tone, noise) { tone(210, 120, 0.09, 'triangle', 0.24); noise(0.04, 0.16, 900, 0.8, 0, 'lowpass'); }, 1.5);
both(function (big) {
  reg('liubei', big, {
    motion: big ? '세 번 두드려 여는 봄날의 문' : '복숭아꽃 아래 세 잔의 약속',
    cast: function (c) { open(c); DS.oathGarden.start(c, big); },
    pulse: function (c) { DS.oathGarden.tap(c, false); },
    beat: function (c, i, last) { DS.oathGarden.tap(c, last); },
    cancel: function (c) { DS.oathGarden.cancel(c); }
  });
});

X.sound && X.sound('wolfHowl', function (tone, noise) { tone(330, 620, 0.22, 'triangle', 0.12); tone(620, 540, 0.4, 'triangle', 0.12, 0.2); noise(0.6, 0.08, 1100, 0.7, 0, 'bandpass'); }, 1.4);

// ───────── 이그리트 · 임금 앞의 칼 ─────────
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.4] : [0.55, 0.98];
  if (!U.combo('w_igris' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.21, desc: '직선 5칸 양쪽에서 큰 칼이 짝지어 솟으며 세 번 베고, 임금에게 바친 칼로 그 길을 내리긋는다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [2.4, 1], k: 1.08, desc: '바쳐 든 큰 칼을 내리그어 직선 5칸을 베고, 갈라진 땅이 한 번 더 터진다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
});

both(function (big) {
  var B = big ? [0.5, 0.64, 0.78, 1.42] : [0.34, 0.52, 0.94];
  U.combo('w_wonder' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '두 팔찌를 부딪쳐 퍼지는 물결로 직선 5칸을 세 번 치고, 더 크게 부딪쳐 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1.8], k: 1.17, desc: '빛나는 올가미를 던져 직선 5칸을 후려치고, 묶어서 조인 뒤 힘껏 당긴다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 팔찌로 막아 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
});

// 김리의 굴러가는 양날과 갈라진 땅은 slagaxe.js에서 실제 타격을 보고 그린다.
both(function (big) {
  var B = big ? [0.66, 0.84, 1.0, 1.62] : [0.36, 0.52, 0.68, 1.06];
  U.combo('w_gimli' + (big ? '_x' : ''), big ? { beats: B, w: [1.6, 1, 1, 3.6], k: 1.08, desc: '높이 던져져 직선 4칸에 떨어지며 도끼로 세 번 찍고, 땅이 갈라지도록 크게 내리찍는다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '도끼를 굴려 직선 4칸을 세 번 찍고, 달려들어 한 번 더 찍는다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' });
});
})();
