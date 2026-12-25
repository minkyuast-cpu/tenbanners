// 겉옷 (stem.js): 이름과 그림만 바뀌고 싸움의 숫자는 하나도 안 바뀐다. 표를 비운 판과 채운 판을 견준다 · 말의 길이와 금지어
//   node tools/h_stem.js
let seed = 1; Math.random = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const D = require('./load.js')(), A = (c, m) => { if (!c) { console.log('FAIL ' + m); process.exitCode = 1; } else console.log('ok  ' + m); };
const cl = o => JSON.stringify(o, (k, v) => k === 'name' || k === 'sprite' || typeof v === 'function' ? undefined : v);
function fight(s) {      // 같은 씨앗으로 40초
  const b = D.buildScenario(s, 3, 'inf'), sim = new D.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: 77 + s.id, inv: {}, mode: 'scn' }), log = [], e0 = sim.emit;
  sim.emit = function (e) { log.push(cl(e)); return e0.call(this, e); };
  const sv = D.newSave('시험', 'inf'); D.charList(sv).forEach(c => { c.L = Math.min(110, s.L + 6); if (c.ps) c.ps.L = c.L; });
  D.partySpecs(sv).forEach((p, i) => { p.x = 5 + i % 3; p.y = (b.h || 20) - 3; sim.add(p); }); sim.hunt = true;
  for (let i = 0; i < 800 && !sim.result; i++) sim.update(0.05);
  return log.join('\n');
}
function all() {
  const o = {}; seed = 1;
  D.SCENARIOS.forEach(s => { [1, 3, 10].forEach(n => { const b = D.buildScenario(s, n, 'inf'); o[s.id + 'n' + n] = [s.mobs.join(), b.map.join('/'), b.units.map(cl).join('|'), cl(b.waves), s.mobs.map(t => cl(b.mk(t, { x: 1, y: 1 }))).join('|')].join('\n'); }); o[s.id + 'f'] = fight(s); });
  Object.keys(D.ZONES).forEach(z => { o['z' + z] = (D.ZONES[z].mobs || []).map(t => cl(D.fieldSpec(t, D.ZONES[z].L[1], { x: 1, y: 1, zone: z }))).join('|'); });
  return o;
}
const S = D.STEM, on = all(), keep = [Object.assign({}, S.scn), Object.assign({}, S.zone)];
[S.scn, S.zone].forEach(T => Object.keys(T).forEach(k => delete T[k])); const off = all(); Object.assign(S.scn, keep[0]); Object.assign(S.zone, keep[1]);
const diff = Object.keys(on).filter(k => on[k] !== off[k]);
A(!diff.length && Object.keys(on).length > 120, '서른두 판과 들판: 능력치 · 수 · 자리 · 사건이 겉옷을 벗긴 판과 같다 (' + Object.keys(on).length + '가지' + (diff.length ? ' · 다름 ' + diff : '') + ')');
const bad = [];
[S.scn, S.zone].forEach(T => Object.keys(T).forEach(k => Object.keys(T[k]).forEach(t => { const w = T[k][t]; if (!D.ENEMIES[t]) bad.push(k + ' ' + t); if (Array.from(w[0]).length > 9) bad.push('긴 이름 ' + w[0]); })));
D.SCENARIOS.forEach(s => { const nm = s.mobs.map(t => D.foeLook(t, s).n); if (new Set(nm).size !== nm.length) bad.push(s.id + '화 같은 이름 ' + nm); const g = S.go[s.id]; if (!g || !g.go || !g.who) bad.push(s.id + '화 목표 없음'); else { if (Array.from(g.go).length > 20) bad.push('긴 목표 ' + g.go); if (Array.from(g.say || '').length > 24) bad.push('긴 띠 ' + g.say); if (Array.from(g.who).length > 60) bad.push('긴 설명 ' + g.who); } });
Object.keys(S.field).forEach(z => S.field[z].forEach(q => { if (Array.from(q[1]).length > 34) bad.push('긴 들판 말 ' + q[1]); }));
const txt = JSON.stringify(S); if (/[—–]|위력|대장(?!간|장)/.test(txt)) bad.push('금지어');
const early = [].concat(...Object.keys(S.go).filter(n => n < 20).map(n => S.go[n].go + S.go[n].who)); if (/(^|[^여])왕[의이]|저쪽 김철수/.test(early.join(' '))) bad.push('스무 화 전에 왕을 말한다');
A(!bad.length, '이름 · 목표 · 설명 · 들판의 말이 짧고, 한 판에 같은 이름이 없다' + (bad.length ? ': ' + bad.join(' | ') : ''));
const sv = D.newSave('시험', 'inf'); A(D.stemZone('dawn', sv) !== (sv.cleared[1] = 1, D.stemZone('dawn', sv)), '본편을 깨면 들판의 말이 달라진다');
A(D.foeLook('goblin', D.scn(6)).n !== D.foeLook('goblin', D.scn(1)).n && D.foeLook('goblin', D.pit(5)).n === D.ENEMIES.goblin.name, '갱도에서는 본래 이름이다');
