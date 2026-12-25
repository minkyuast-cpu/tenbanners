// 새 위인 100명: docs/hero100/<병과>.js (설계) → src/h1_data.js (게임 자료). 손으로 고치지 말고 설계를 고친 뒤 다시 돌린다.
//   node tools/h1gen.js          만든다
//   node tools/h1gen.js check    소스가 설계와 같은지 본다
'use strict';
const fs = require('fs'), path = require('path');
const CLS = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'], D = path.join(__dirname, '..', 'docs', 'hero100');
const OUT = path.join(__dirname, '..', 'src', 'h1_data.js');
const heroes = [];
CLS.forEach(c => require(path.join(D, c + '.js')).forEach(h => {
  const set = h.set === '이야기 · 드라마' || Array.isArray(h.set) ? '칠왕국' : h.set, sk = Object.assign({}, h.sk);
  heroes.push({ id: h.id, cls: c, n: h.n, t: h.t, at: h.at, set: set, sx: h.sex || h.sx, sk: sk, con: [h.con.base || h.con.k, h.con.up, h.con.down, h.con.d], se: [h.second.name || h.second.n, h.second.when, h.second.aim, h.second.act], st: h.stat, q: h.q, lw: h.lw, ep: h.ep, an: h.an, tpl: h.tpl });
}));
const js = `// 새 위인 100명 (병과마다 열 명). tools/h1gen.js 가 docs/hero100 의 설계에서 만든다. 손으로 고치지 않는다.
//   기술의 숫자는 같은 병과의 지금 영웅(tpl)의 것 그대로다. 그림은 h1_<병과>_art.js, 필살기 연출은 h1_<병과>_fx.js.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
var L = [
${heroes.map(h => JSON.stringify(h)).join(',\n')}
];
DS.H1 = {}; DS.H1_IDS = [];
var list = L.map(function (h) {
  var key = 'par' + h.id; h.sk.fl = h.q; CON['pH' + h.id] = mood(h.con[0], h.con[1], h.con[2]);
  DS.H1[h.id] = { second: h.se, stat: h.st, tpl: h.tpl }; DS.H1_IDS.push(h.id);
  // 옷 색과 머리 색은 그림 파일(DS.h1Look)이 정한다
  return { id: h.id, cls: h.cls, n: h.n, t: h.t, at: h.at, era: { rg: '어느 채널', age: '만화방 시절', set: [h.set] },
    look: { hat: key, back: key, prop: key, front: key, sx: h.sx, hair: '#4a3a34', px: '#5a5a66', pal: { a: '#5a5a66', A: '#3c3c48', b: '#d8d2c4', q: '#5a5a66', Q: '#3c3c48', m: '#d8d2c4' } },
    sk: h.sk, con: { k: 'pH' + h.id, d: h.con[3] }, q: h.q, lw: h.lw, ep: h.ep, an: h.an };
});
// 그림 파일이 부른다: 머리 색, 옷의 큰 색, 그늘 색, 곁들임 색
DS.h1Look = function (id, hair, a, A, b) { var w = DS.WI[id], l = w && w.look; if (!l) return; l.hair = hair; l.px = a; l.pal = { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' }; };
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.H1_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();
`;
if (process.argv[2] === 'check') { const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === js; console.log(ok ? 'OK ' + heroes.length : 'DIFF'); process.exit(ok ? 0 : 1); }
fs.writeFileSync(OUT, js); console.log('사람 ' + heroes.length + ' · ' + js.length + '자');
