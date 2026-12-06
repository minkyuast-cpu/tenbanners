// 2.22.0 「희귀」 등급을 없앤다 (사용자 결정: 아예 없앤다).
//   등급 번호(1 일반 · 2 고급 · 4 영웅 · 5 전설)는 그대로 두고 3 만 비운다 — 번호를 당기면 저장 · 표 · 화면의 비교가 모두 흔들린다.
//   ① 옛 저장의 희귀는 모두 영웅으로 (아무도 내려가지 않는다) ② 1세 맹주 · 아홉 집의 고정 등급도 영웅
//   ③ 아이의 잠재력이 가운데(3)로 나오면 고급이나 영웅 반반 (평균은 그대로) ④ 숨질 때의 단으로 정하던 돌아올 등급: 4단은 고급, 5 · 6단은 영웅
//   ⑤ 어디에 3 이 남아 있어도 영웅으로 보이고 영웅으로 센다 (DS.GRADES[3] · 배율표 3 칸을 영웅과 같게)
(function () {
'use strict';
var G = DS.GRADES;
if (G && G[4]) G[3] = { name: G[4].name, mul: G[4].mul, p: 0, col: G[4].col, gone: 1 };
if (DS.BN && DS.BN.gmul) DS.BN.gmul[3] = DS.BN.gmul[4];
if (DS.gradeVars) DS.gradeVars();
DS.CAST_G = 4;
DS.noRareG = function (g) { return Math.round(+g) === 3 ? 4 : g; };
var gn0 = DS.gradeNum;
if (gn0) DS.gradeNum = function (g) { var n = gn0(g); return n === 3 ? 4 : n; };
var rr0 = DS.RET_RG;
if (rr0) DS.RET_RG = function (tier) { var g = rr0(tier); return g === 3 ? (tier <= 4 ? 2 : 4) : g; };
var po0 = DS.potOf;
if (po0) DS.potOf = function (s, sp, r, hi) { var p = po0.apply(this, arguments); return p === 3 ? (((+r || 0) * 997) % 1 < 0.5 ? 2 : 4) : p; };      // 2.25.0: 받은 굴림에서 정한다 (공용 Math.random 이면 같은 판이 다르게 흘렀다)
var am0 = DS.addMerc;
if (am0) DS.addMerc = function (save, type, g, owner) { return am0.call(this, save, type, Math.round(+g) === 3 ? 4 : g, owner); };
// 옛 저장 한 번: 사람 기록의 등급 칸 (돌려주는 것: 고친 것이 있나)
DS.noRare = function (s) {
  if (!s || typeof s !== 'object') return false;
  var n = 0, fx = function (o, k) { if (o && typeof o === 'object' && Math.round(+o[k]) === 3) { o[k] = 4; n++; } };
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) { fx(m, 'g'); });
  var C = s.chars && typeof s.chars === 'object' ? s.chars : {}, k;
  for (k in C) if (Object.prototype.hasOwnProperty.call(C, k) && C[k]) fx(C[k].ps, 'g');
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { fx(f, 'g'); });
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {};
  for (k in P) if (Object.prototype.hasOwnProperty.call(P, k) && P[k]) { var p = P[k]; fx(p, 'g'); fx(p, 'rg'); fx(p.snap, 'g'); fx(p.ya, 'g'); fx(p.sn, 'g'); }
  return n > 0;
};
})();
