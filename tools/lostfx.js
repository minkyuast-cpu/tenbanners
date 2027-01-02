// 부르는데 그림이 없는 조각을 찾는다: 영웅 파일에 c.fx('이름', …) 은 있는데 그 이름이 등록되지 않은 것.
//   없는 조각은 오류 없이 그냥 안 그려져서 다른 검사가 모두 PASS 로 지나간다 (8.9.67: 레오니다스 · 아킬레우스의 끝 장면이 사라졌다).
//   node tools/lostfx.js [파일 이름 앞부분=sk2_]      이름을 이어 붙여 만드는 것 ('a' + k) 은 보지 못한다
'use strict';
const fs = require('fs'), path = require('path'), src = path.join(__dirname, '..', 'src'), pre = process.argv[2] || 'sk2_', D = require('./load')({ checkKinds: true });
const K = new Set(Object.keys(D.skfx.KINDS)); let m, bad = 0, n = 0;
{ const t = fs.readFileSync(path.join(src, 'skfx.js'), 'utf8'), r = /case '(\w+)'/g; while (m = r.exec(t)) K.add(m[1]); }      // 엔진의 공용 조각 (orb, shock …)
for (const f of fs.readdirSync(src).filter(x => x.startsWith(pre) && /\.js$/.test(x))) fs.readFileSync(path.join(src, f), 'utf8').split('\n').forEach((l, i) => { const r = /\.fx\(\s*'(\w+)'\s*[,)]/g; while (m = r.exec(l)) { n++; if (!K.has(m[1])) { bad++; console.log(f + ':' + (i + 1) + ' ' + m[1]); } } });
console.log((bad ? 'FAIL' : 'PASS') + ' 그림 없는 조각 ' + bad + ' · 부르는 곳 ' + n); process.exit(bad ? 1 : 0);
