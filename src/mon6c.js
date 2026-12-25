// 따끄쎄이버 — 새 적의 그림 · 화가 다: 꺼진 세계의 잔상 · 긴 몸  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 9: skeleton skelArcher skelGuard ghost banshee mummy boneCaller mistFake sandMage · 갈아입는 옷 3: echo_darkPriest echo_soldier echo_darkKnight
//   보스 6: basil ilva · 큰 몸 king(1×2) · 긴 몸 bonewyrm glacia ignar(4×2)
//   들판 3: fb_coast fb_end fb_starfall
//   옷: at('darkPriest', [14, 15, 'mire'], { sprite: 'echo_darkPriest', name: '끊긴 의원' }) · at('soldier', [16], { sprite: 'echo_soldier', name: '끊긴 문지기' }) · at('archer', [16], { sprite: 'echo_skelArcher', name: '끊긴 활잡이' }) · at('darkKnight', [16, 'mire'], { sprite: 'echo_darkKnight', name: '끊긴 말잡이' })
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;

// ───────── 이 무리가 함께 쓰는 손 ─────────

// ───────── 졸개 ─────────
//   add('echo_skeleton', { g: 'echo', draw: function (g, pose, step) { if (pose === 'die') {…} … }, glow: function (g, pose) {…}, lite: function (g, pose) {…} });
//   wear('skeleton', { sprite: 'echo_skeleton', old: 'skeleton' });

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
//   boss('basil', { draw: function (g, pose, step, on) { …몸… on(22, 34, 0.7); …머리… } });
})();
