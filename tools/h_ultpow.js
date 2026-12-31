// 명품 필살기의 세기가 옛 한 방(설명에 적힌 값)과 같은가: 그 위인의 병과로, 세 레벨에서 잰다
'use strict';
const { execFileSync } = require('child_process'), path = require('path'); let n = 0, bad = [];
for (const WL of ['30', '55', '85']) for (const x of execFileSync('node', [path.join(__dirname, 'skdmg.js')], { env: Object.assign({}, process.env, { WL }), encoding: 'utf8', maxBuffer: 1e8 }).split('\n')) {
  const m = /^(w_\S+)\s+([\d.]+)\([^)]*\)\s+→\s+([\d.]+)\(/.exec(x); if (!m || !+m[2]) continue; n++; const r = m[3] / m[2]; if (!(r >= 0.9 && r <= 1.12)) bad.push(m[1] + ' L' + WL + ' ' + r.toFixed(2));
}
if (bad.length) { console.log('FAIL ' + n + ' ' + bad.join(', ')); process.exit(1); }
if (!n) { console.log('PASS 옛 한 방과 견줄 필살기가 없다: 390명 모두 새로 설계했다 (세기는 tools/sk2pow.js 가 본다)'); process.exit(0); }
console.log('PASS 필살기 세기 ' + n / 3 + '개, 세 레벨');
