// 명품 필살기의 끝: 보류 명단의 거르개를 거둔다 (ultfx.js U.HOLD)
var DS = globalThis.DS = globalThis.DS || {};
if (DS.ultfx && DS.ultfx.unhold) DS.ultfx.unhold();
// 7.8.0 마법 필살기의 세기: 일꾼들이 쓰던 자(tools/skdmg.js)가 모두 보병으로 재서, 마법은 방어에 덜 깎이는데도 물리만큼 더해 두었다. 설명에 적힌 값과 같게 되돌린다 (tools/h_ultpow.js 가 지킨다)
(function () {
  var F = {w_inumaki: 0.97, w_inumaki_x: 0.97, w_tinker: 0.95, w_tinker_x: 0.95, w_frieren: 0.778, w_frieren_x: 0.751, w_harry: 0.79, w_harry_x: 0.728, w_yamamoto: 0.716, w_jogo: 0.763, w_jogo_x: 0.795, w_dio: 0.665, w_dio_x: 0.67, w_endeavor: 0.713, w_endeavor_x: 0.716, w_magneto: 0.812, w_magneto_x: 0.789, w_wanda: 0.702, w_wanda_x: 0.689, w_zhugeliang: 0.779, w_zhugeliang_x: 0.779, w_snape: 0.858, w_snape_x: 0.89, w_dracula: 0.779, w_dracula_x: 0.825};
  Object.keys(F).forEach(function (id) { var S = DS.SKILLS && DS.SKILLS[id]; if (!S || !(DS.SKFX && DS.SKFX[id] && DS.SKFX[id].own)) return; S.eff.forEach(function (e) { if (e.t === 'dmg') e.m = Math.round(e.m * F[id] * 1000) / 1000; }); });
})();
