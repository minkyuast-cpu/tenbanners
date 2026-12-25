// 서로 다른 두 파일이 같은 DS.이름 = function 을 새로 정하면서 앞의 것을 부르지 않으면(감싸지 않으면) 하나가 사라진다.
//   6.1.0 에서 구경하기의 DS.watchStart 가 17화 손바닥 시계의 것을 덮을 뻔했다.   node tools/dupname.js   (새 겹침이 있으면 1 로 끝난다)
'use strict';
const fs = require('fs'), path = require('path'), S = path.join(__dirname, '..', 'src'), at = {};
const b = fs.readFileSync(path.join(__dirname, '..', 'build.js'), 'utf8'), ord = JSON.parse(/const ORDER = (\[[^\]]+\])/.exec(b)[1].replace(/'/g, '"')).concat(['phone', 'online_fb', 'online', 'watch', 'migrate']);
ord.forEach(f => { const p = path.join(S, f + '.js'); if (!fs.existsSync(p)) return; const s = fs.readFileSync(p, 'utf8'); const seen = {}; for (const m of s.matchAll(/(?:^|[;{}\s])DS\.(\w+)\s*=\s*function/g)) { const k = m[1]; if (seen[k]) continue; seen[k] = 1; const before = s.slice(0, m.index + m[0].length); const wraps = new RegExp('=\\s*DS\\.' + k + '\\b(?!\\s*=)|DS\\.' + k + '\\.apply|DS\\.' + k + '\\b\\s*[,;)]').test(before); (at[k] = at[k] || []).push([f, wraps]); } });
const OK = new Set(['gearScore'].concat((process.env.DUPOK || '').split(',')))      // gearScore: loot.js 가 일부러 새로 정한다
; let bad = 0;
Object.keys(at).forEach(k => { const l = at[k]; if (l.length < 2 || OK.has(k)) return; const over = l.slice(1).filter(x => !x[1]); if (over.length) { bad++; console.log(k, l.map(x => x[0] + (x[1] ? '(감쌈)' : '')).join(' → ')); } });
console.log(bad ? '겹침 ' + bad : 'OK'); process.exitCode = bad ? 1 : 0;
