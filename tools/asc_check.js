// 11단(초월) 내용 검사: node tools/asc_check.js [src/asc_data_a.js ...] (없으면 넷 다)
//   칸 · 길이 · 금지 글자 · 역할 순열 · 겹치는 이름을 센다. 문제가 없으면 'OK n' 을 찍는다.
'use strict';
var path = require('path'), fs = require('fs');
var R = {}, dup = [];
global.DS = { ascAdd: function (k, e) { if (R[k]) dup.push(k); R[k] = e; } };
var files = process.argv.slice(2); if (!files.length) files = ['a', 'b', 'c', 'd'].map(function (x) { return 'src/asc_data_' + x + '.js'; }).filter(function (f) { return fs.existsSync(path.resolve(__dirname, '..', f)); });
files.forEach(function (f) { require(path.resolve(__dirname, '..', f)); });
var C = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
var TEN = ['불괴왕', '뇌제', '용황', '해신', '창성', '천궁성', '천무신', '광명성자', '천원현자', '불사왕'];
var LEAN = ['hp', 'atk', 'def', 'mag', 'res'];
var bad = [], seen = { t: {}, sk: {}, ul: {} };
function len(s) { return Array.from(String(s || '')).length; }
function txt(k, f, s, lo, hi) {
  if (typeof s !== 'string') { bad.push(k + ' ' + f + ': 없음'); return; }
  var n = len(s); if (n < lo || n > hi) bad.push(k + ' ' + f + ': 길이 ' + n + ' (' + lo + '~' + hi + ') 「' + s + '」');
  if (/[—–]/.test(s)) bad.push(k + ' ' + f + ': 긴 줄표 「' + s + '」');
  if (/위력/.test(s)) bad.push(k + ' ' + f + ': 「위력」 금지');
  if (/[<>&"]/.test(s)) bad.push(k + ' ' + f + ': 꺾쇠 · & · 큰따옴표 금지');
}
Object.keys(R).forEach(function (k) {
  var e = R[k], cs = k.split('+');
  if (cs.length !== 3 || cs.some(function (c) { return C.indexOf(c) < 0; }) || cs.slice().sort().join('+') !== k) bad.push(k + ': 열쇠가 틀렸다 (병과 셋을 영문 순으로)');
  txt(k, 't', e.t, 2, 6); if (e.t && !/^[가-힣]+$/.test(e.t)) bad.push(k + ' t: 한글만 「' + e.t + '」');
  if (TEN.indexOf(e.t) >= 0) bad.push(k + ' t: 10단 이름과 같다');
  txt(k, 'fl', e.fl, 6, 40); txt(k, 'sk', e.sk, 2, 10); txt(k, 'ul', e.ul, 2, 10); txt(k, 'ulfl', e.ulfl, 4, 30); txt(k, 'say', e.say, 4, 30);
  if (!Array.isArray(e.role) || e.role.length !== 3 || e.role.slice().sort().join('+') !== k) bad.push(k + ' role: 세 병과의 순열이어야 한다 ' + JSON.stringify(e.role));
  if (LEAN.indexOf(e.lean) < 0) bad.push(k + ' lean: ' + LEAN.join('|') + ' 가운데 하나');
  ['t', 'sk', 'ul'].forEach(function (f) { var v = e[f]; if (!v) return; if (seen[f][v]) bad.push(k + ' ' + f + ': 「' + v + '」 이 ' + seen[f][v] + ' 와 겹친다'); else seen[f][v] = k; });
  if (e.sk && e.sk === e.ul) bad.push(k + ': 기술과 필살기 이름이 같다');
});

// 2.28.2 모습 · 기술 그림: lk { k, head, body, wpn, sh, wing, cape, scarf, a, q, m, b, Y, mc, mm, horn } · fx / ufx · ic / uic
var FX = 'slash buffRed buffBlue thunder wind arrow water dark thrust buffGold arrowRain heal holy fire meteor poison chi fist kick palm shield guard cover charge quake dive hook brace mark ward sanct frost curse healDark'.split(' ');
var IC = 'shieldbash bulwark cover charge hoof hunt dive gust hook wave pin skewer brace mark retreat lamp ward haste sanct flame frost bolt meteor drain skull hex plague volley star sun horn fist'.split(' ');
var HEADS = 'helm plume darkhood hood wizhat bald band knot circlet mitre tricorn goblin skull orc crown tiara veil horned mask bandage'.split(' ');
var BODIES = 'armor robe tunic gi bones'.split(' ');
var WPNS = 'sword bow staff cross trident club axe gsword spear halberd lbow orb mace wand sstaff kunai gaunt fists beads'.split(' ');
var KINDS = ['human', 'horse', 'peg', 'dragon', 'hawk'];
var HEX = /^#[0-9a-f]{6}$/;
function lkCheck(k, e) {
  ['fx', 'ufx'].forEach(function (f) { if (FX.indexOf(e[f]) < 0) bad.push(k + ' ' + f + ': ' + FX.join('|') + ' 가운데 하나 「' + e[f] + '」'); });
  ['ic', 'uic'].forEach(function (f) { if (IC.indexOf(e[f]) < 0) bad.push(k + ' ' + f + ': ' + IC.join('|') + ' 가운데 하나 「' + e[f] + '」'); });
  var L = e.lk; if (!L || typeof L !== 'object') { bad.push(k + ' lk: 없음'); return; }
  if (KINDS.indexOf(L.k) < 0) bad.push(k + ' lk.k: ' + KINDS.join('|'));
  if (L.k === 'horse' && k.split('+').indexOf('cav') < 0) bad.push(k + ' lk.k: horse 는 기병(cav)이 낀 짝만');
  if (/^(peg|dragon|hawk)$/.test(L.k) && k.split('+').indexOf('fly') < 0) bad.push(k + ' lk.k: ' + L.k + ' 는 비병(fly)이 낀 짝만');
  if (HEADS.indexOf(L.head) < 0) bad.push(k + ' lk.head: ' + HEADS.join('|'));
  if (BODIES.indexOf(L.body) < 0) bad.push(k + ' lk.body: ' + BODIES.join('|'));
  if (WPNS.indexOf(L.wpn) < 0) bad.push(k + ' lk.wpn: ' + WPNS.join('|'));
  ['sh', 'cape', 'scarf', 'horn'].forEach(function (f) { if (L[f] != null && L[f] !== 0 && L[f] !== 1) bad.push(k + ' lk.' + f + ': 0 | 1'); });
  if (L.wing != null && [0, 1, 2].indexOf(L.wing) < 0) bad.push(k + ' lk.wing: 0 | 1 | 2');
  ['a', 'q', 'm', 'b', 'Y'].forEach(function (f) { if (!HEX.test(L[f] || '')) bad.push(k + ' lk.' + f + ': #rrggbb (소문자)'); });
  if (L.k !== 'human') ['mc', 'mm'].forEach(function (f) { if (!HEX.test(L[f] || '')) bad.push(k + ' lk.' + f + ': 탈것 빛 #rrggbb'); });
}
Object.keys(R).forEach(function (k) { lkCheck(k, R[k]); });
dup.forEach(function (k) { bad.push(k + ': 두 번 적었다'); });
if (bad.length) { console.log(bad.join('\n')); console.log('FAIL ' + bad.length); process.exit(1); }
console.log('OK ' + Object.keys(R).length);
