// 따끄쎄이버 — 새 적의 그림 · 화가 나: 성심기사단  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 12: soldier archer orc rockOrc pirate darkKnight darkPriest cultist emberSeer boomer magma mimic
//   보스 9: grok pippin hagen kardan roen morga apostle · 큰 몸 bargan(2×2) tormak(1×2)
//   들판 2: fb_ash fb_windy
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;

// ───────── 이 무리가 함께 쓰는 손 ─────────

// ───────── 졸개 ─────────
//   add('knight_soldier', { g: 'knight', draw: function (g, pose, step) { if (pose === 'die') {…} … }, glow: function (g, pose) {…}, lite: function (g, pose) {…} });
//   wear('soldier', { sprite: 'knight_soldier', old: 'soldier' });

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
//   boss('grok', { draw: function (g, pose, step, on) { …몸… on(22, 34, 0.7); …머리… } });
})();
