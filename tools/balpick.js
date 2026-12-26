// 비책(duelpick.js)의 세기 재기: 같은 병과끼리 비책만 다르게 붙여 이긴 비율을 센다. 45~55%에 들어야 한다
//   node tools/balpick.js [병과,병과…] [짝마다 판 수]      (여덟 병과를 나눠 돌려 더한다)
'use strict';
const DS = require('./load.js')(), CL = (process.argv[2] || 'inf').split(','), N = +process.argv[3] || 8, C = DS.DUELCARD, w = {}, n = {}, SP = {};
const UL = { inf: 'w_musashi', mag: 'w_merlin', arc: 'w_jumong', cav: 'w_guanyu', mar: 'w_yisunsin' }, cp = o => JSON.parse(JSON.stringify(o));
for (const c of CL) { const s = DS.newSave('시험', c); s.chars[s.hero].L = 60; DS.pSync(s); SP[c] = DS.arenaSpec(s, 'h'); if (UL[c]) { SP[c].ult = UL[c]; SP[c].ultP = SP[c].ultR = 1; } }
for (const c of CL) for (let i = 0; i < C.length; i++) for (let j = 0; j < C.length; j++) if (i !== j) for (let k = 0; k < N; k++) {
  const D = DS.arenaDuel(cp(SP[c]), cp(SP[c]), { seed: 9000 + k * 97 + i * 13 + j * 7, ctl: 1, rps: { me: 'arA' } }); D.pk.cards = [C[i], C[j], C[0]]; D.pk.pick.arA = 0; D.pk.pick.arB = 1; D.run(20000);
  n[C[i].k] = (n[C[i].k] || 0) + 1; n[C[j].k] = (n[C[j].k] || 0) + 1; const W = D.win === 'arA' ? C[i].k : C[j].k; w[W] = (w[W] || 0) + 1; }
console.log(CL.join(), JSON.stringify(C.map(c => [c.k, w[c.k] || 0, n[c.k]])));
