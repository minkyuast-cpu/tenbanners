// 따끄쎄이버 — 새 적의 그림 · 화가 라: 다른 시간에서 떨어진 것들 · 별지기의 파수꾼  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 17: golem lizard toad scorpion boar salamander sandworm ashGiant crab iceGolem iceThorn · harpy gust frostWisp stormcaller spring goldSlime
//   보스 7: heron volko tombbeast sluice · 큰 몸 twinsnake(2×1) warden(2×2) shara(2×2)
//   들판 4: fb_stone fb_isle fb_desert fb_beyond
//   17화 옷: at('frostWisp', [17], { sprite: 'star_frostWisp_dim', name: '꺼진 등불' }) · 파수꾼의 몸은 N.dream.make({…}, 'grin' | 'clear' | 'dim') (mon6dream.js · 가족의 그림과 똑같은 빛깔은 쓰지 않는다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;

// ───────── 이 무리가 함께 쓰는 손 ─────────

// ───────── 졸개 ─────────
//   add('lost_golem', { g: 'lost', draw: function (g, pose, step) { if (pose === 'die') {…} … }, glow: function (g, pose) {…}, lite: function (g, pose) {…} });
//   wear('golem', { sprite: 'lost_golem', old: 'golem' });

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
//   boss('heron', { draw: function (g, pose, step, on) { …몸… on(22, 34, 0.7); …머리… } });
})();
