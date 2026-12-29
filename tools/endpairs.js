// 각성 끝동작의 짝(움직임/소품) 가운데 이미 쓰인 것과 겹침을 본다.   node tools/endpairs.js        겹침만
//   node tools/endpairs.js free split     그 움직임에서 아직 아무도 안 쓴 소품
'use strict';
const fs = require('fs'), path = require('path'), S = path.join(__dirname, '..', 'src'), used = {}, text = {}, P = new Set(), Q = new Set(); let bad = 0;
const put = (id, p, q, t) => { P.add(p); Q.add(q); const k = p + '/' + q; if (used[k]) { bad++; console.log('짝 겹침', k, used[k], id); } else used[k] = id; if (text[t]) { bad++; console.log('말 겹침', t, text[t], id); } else text[t] = id; };
const c = fs.readFileSync(path.join(S, 'cadence.js'), 'utf8');
for (const m of c.matchAll(/^set\('([^']+)','([^']+)','([^']+)','([^']+)'/gm)) put(m[1], m[2], m[3], m[4]);
for (const m of c.matchAll(/^art\('([^']+)'/gm)) Q.add(m[1]);
fs.readdirSync(S).filter(f => /^h1_\w+_fx\.js$/.test(f)).forEach(f => { const s = fs.readFileSync(path.join(S, f), 'utf8'), a = s.indexOf('OWN_END = {'); if (a < 0) { console.log('끝동작 없음', f); return; } const b = s.slice(a, s.indexOf('};', a)); for (const m of b.matchAll(/(\w+):\s*\['([^']+)',\s*'([^']+)',\s*'([^']+)'\]/g)) { if (!P.has(m[2]) || !Q.has(m[3])) { bad++; console.log('없는 이름', f, m[1], m[2], m[3]); } put(m[1], m[2], m[3], m[4]); } });
if (process.argv[2] === 'free') console.log([...Q].filter(q => !used[process.argv[3] + '/' + q]).join(' '));
console.log((bad ? 'BAD ' + bad : 'OK') + ' · 쓴 짝 ' + Object.keys(used).length);
if (bad) process.exitCode = 1;
