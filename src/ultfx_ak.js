// 명품 필살기 (ak): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이름난 이들의 얼굴과 몸은 그리지 않는다. 물건과 그림자와 장면으로: 훈이 = 쇠 발과 날아가는 두 주먹, 도우너 = 나는 바이올린과 시간 굴, 크롱 = 꼬리와 발자국, 희동이 = toysplash.js, 또치 = 긴 다리와 서커스 천막,
//   차현수 = 날 선 날개 하나, 박형석 = mirrorfist.js, 한수영 = 펜과 검은 불꽃(quill.js), 한대위 = 물을 뿜는 해태 석상, 영희 = 무궁화와 달고나
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function both(fn) { fn(false); fn(true); }

// ───────── 훈이 · 쇠 발과 날아가는 두 주먹 ─────────
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 1.42] : [0.4, 0.66, 1.12];
  if (!U.combo('w_hooni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.17, desc: '로켓 주먹 둘이 둘레를 돌며 2칸 적을 세 번 치고, 한가운데에서 맞부딪쳐 터진다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.14, desc: '쇠 장화로 두 번 구르고 크게 돌려 찬다. 둘레 2칸 적에게 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.' })) return;
});

// 도우너의 바이올린과 모래시계는 timebow.js에서 실제 박자에 맞춰 그린다.
// ───────── 크롱 · 꼬리와 발자국 ─────────
both(function (big) {
  var B = big ? [0.36, 0.56, 0.76, 1.34] : [0.36, 0.82];
  if (!U.combo('w_crong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.2], k: 1.18, desc: '쿵, 쿵, 쿵 발을 구르고 꼬리를 한 바퀴 크게 휘두른다. 둘레 2칸 적에게 모두 더해 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } : { beats: B, w: [1, 1.5], k: 1.08, desc: '꼬리를 두 번 휘둘러 둘레 2칸 적에게 모두 더해 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.' })) return;
});

// ───────── 또치 · 긴 다리와 서커스 천막 ─────────
var TT = { skin: '#f0a878', dark: '#6a2c22', feather: '#f4f0f8', shade: '#b9a8d0', plum: '#4a3266', red: '#e2343e', white: '#fff8ea', gold: '#ffcf3c', gold2: '#c8841c', blue: '#4a8cf0', pale: '#fff6d0', pink: '#ff9ab8' };
function leg(g, L, bend) {      // 타조 다리: 허벅지 깃, 긴 정강이, 두 발가락 (뿌리가 원점, 발이 +x)
  var kx = L * 0.46, ky = -bend * 16; g.lineCap = 'round'; g.lineJoin = 'round'; [[TT.dark, 8.6], [TT.skin, 5.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(0, 0); g.lineTo(kx, ky); g.lineTo(L, 0); g.stroke(); g.lineWidth = C[1] * 0.9; g.beginPath(); g.moveTo(L, 0); g.lineTo(L + 13, -7); g.moveTo(L, 0); g.lineTo(L + 14, 5); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; ball(g, TT.dark, kx, ky, 6); ball(g, TT.skin, kx, ky, 4.4); for (var i = 0; i < 5; i++) at(g, 4 + i * 3, ky * (i / 14), -0.9 + i * 0.4, 1, function () { ball(g, TT.plum, 4, 0, 13, 6.4); ball(g, i % 2 ? TT.shade : TT.feather, 4, -0.6, 11.6, 5); });
}
// 다리를 뻗는 때와 천막, 공은 starball.js에서 실제 타격을 따라간다.
X.kind('tto_leg', { L: 0, draw: function (g, p) { leg(g, p.len, p.bend); } });
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 1.36] : [0.36, 0.56, 0.96];
  if (!U.combo('w_ttochi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.2], k: 1.12, desc: '천막에 불이 켜지면 긴 다리로 둘레 2칸 적을 세 번 차고, 큰 별이 뜨게 한 번 더 찬다. 모두 더해 기공 260%, 두 칸 밀어내고 6초 동안 느리게 한다. 둘레 3칸 아군은 게이지 +35.' } : { beats: B, w: [1, 1, 1.8], k: 1.1, desc: '긴 다리로 세 번 걷어차 둘레 2칸 적에게 모두 더해 기공 200%, 한 칸 밀어낸다. 잘난 척에 힘이 나서 둘레 2칸 아군은 게이지 +25.' })) return;
});

// 차현수가 팔을 펴고 고치를 깨는 동작은 quillarm.js에서 실제 타격 순서로 그린다.
both(function (big) {
  var B = big ? [0.44, 0.64, 0.84, 1.44] : [0.42, 0.62, 1.04];
  U.combo('w_hyunsu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.21, desc: '날개로 몸을 감싸 버틴다. 안의 빛이 세 번 뛰며 둘레 2칸 적을 베고, 날개를 활짝 열어 한 번 더 찌른다. 모두 더해 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.9], k: 1.18, desc: '한쪽 팔이 날 선 날개로 바뀌어 둘레 2칸 적을 세 번 휩쓴다. 모두 더해 220%. 두 칸 밀어내고 게이지를 30 깎는다.' });
});

// ───────── 한수영 · 펜과 검은 불꽃 ─────────
both(function (big) {
  var B = big ? [0.44, 0.62, 0.8, 1.36] : [0.46, 0.62, 0.78, 1.16];
  U.combo('w_sooyoung' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.07, desc: '3칸 안의 적 하나를 원고지로 에워싸 세 번 태우고, 큰 펜을 꽂아 검은 불기둥을 올린다. 모두 더해 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다. 다 쓰면 자리를 옮긴다.' } : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '펜이 둘로 나뉘어 3칸 안의 적 하나를 양쪽에서 번갈아 세 번 긋고, 함께 엇갈려 긋는다. 모두 더해 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.' });
});

// ───────── 한대위 · 물을 뿜는 해태 석상 ─────────
// 세 번 솟는 샘과 아홉 번 부서지는 파도는 tidegate.js에서 타격을 따라간다.
both(function (big) {
  var B = big ? [0.46, 0.66, 0.86, 1.46] : [0.46, 0.68, 1.02];
  U.combo('w_daewi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.15, desc: '큰 해태가 물을 세 번 뿜고, 하늘로 솟은 물기둥이 큰 물결로 무너진다. 둘레 3칸 적에게 모두 더해 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 씻고 게이지 +25.' } : { beats: B, w: [1, 1, 1.5], k: 1.13, desc: '해태를 불러 둘레 3칸에 물을 세 번 쏟는다. 적에게 모두 더해 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 물로 씻어 푼다.' });
});

// ───────── 영희 · 무궁화와 달고나 ─────────
// 꽃가지와 설탕 조각은 sugarcut.js에서 실제 여섯 발과 아홉 타에 맞춘다.
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.42] : [0.42, 0.76, 1.16];
  U.combo('w_youngi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.31, desc: '큰 달고나를 바늘로 세 번 찌르고, 쩍 갈라 조각을 튀긴다. 둘레 3칸 적에게 모두 더해 220%, 게이지를 60 깎고 9초 동안 느리게 한다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하필 우산이다.' } : { beats: B, w: [1, 1, 1.8], k: 1.27, desc: '꽃이 필 때마다 붉은 빛이 둘레 3칸 적을 겨눈다. 세 번에 모두 더해 170%, 게이지를 45 깎고 7초 동안 느리게 한다. 움직인 사람은 탈락.' });
});
})();
