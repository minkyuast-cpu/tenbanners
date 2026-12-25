// 새 위인의 능력치를 「특색 한 줄이 같은 병과의 누구와도 안 겹치게」 조금씩 옮긴다. 다른 기준(곱 1.00, 병과 평균, 전투력 6%)도 함께 지킨다.
//   node tools/h1stat.js        바꿀 줄을 보인다        node tools/h1stat.js write   docs/hero100 의 stat 을 고친다 (그 뒤 h1gen)
'use strict';
const fs = require('fs'), path = require('path'), D = require('./load.js')(), CLS = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
const line = (id, st) => { const o = D.WI_STAT[id]; D.WI_STAT[id] = st; const t = D.wiTrait(id); D.WI_STAT[id] = o; return t; };
const base = {}; const pw = (w, st) => { const o = D.WI_STAT[w.id]; D.WI_STAT[w.id] = st; const r = [55, 95].map(Lv => { const ch = { id: 9000, cls: w.cls, L: Lv }; D.stdGear(ch, D.tierOfL(Lv)); const k = w.cls + Lv; base[k] = base[k] || D.power(D.cmdSpec(ch, false, { g: 5, L: Lv })); return D.power(D.cmdSpec(ch, false, { wi: w.id, wa: 1, g: 5, L: Lv })) / base[k]; }); D.WI_STAT[w.id] = o; return r; };
const LO = [80, 80, 80, 80, 92], HI = [125, 125, 125, 125, 108]; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const prod = s => s.reduce((a, x) => a * x / 100, 1), out = {};
const okSt = s => s.every((x, i) => x >= LO[i] && x <= HI[i]) && Math.abs(prod(s) - 1) <= 0.0095;
CLS.forEach(c => {
  const all = D.WI_LIST.filter(w => w.cls === c), news = all.filter(w => D.H1[w.id]), seen = {}; all.forEach(w => { if (!D.H1[w.id]) seen[D.wiTrait(w.id)] = w.id; });
  const sum = [0, 0, 0, 0, 0]; all.forEach(w => D.WI_STAT[w.id].forEach((x, i) => sum[i] += x));
  news.forEach(w => {
    const st0 = D.WI_STAT[w.id].slice(); let best = null, bs = 1e9;
    const sc = st => { const t = line(w.id, st); if (seen[t] || t === '두루 고르다') return 1e9; const vals = st.map((x, i) => (x - 100) * (i === 4 ? 2 : 1)); if (Math.max(...vals) < 3 || Math.min(...vals) > -3) return 1e9;
      let s = st.reduce((a, x, i) => a + Math.abs(x - st0[i]) * (i === 4 ? 1.6 : 1), 0); sum.forEach((x, i) => { const m = (x - st0[i] + st[i]) / all.length - 100; if (Math.abs(m) > 1.2) s += 40 * (Math.abs(m) - 1.2); }); return s; };
    const cand = [st0]; for (let k = 0; k < 40000; k++) { const s = st0.map((x, i) => x + Math.round((rnd() + rnd() - 1) * (i === 4 ? 7 : 15))); cand.push(s); }
    for (const s of cand) { if (!okSt(s)) continue; const v = sc(s); if (v >= bs) continue; const p = pw(w, s); if (p.some(x => x < 0.95 || x > 1.05)) continue; best = s; bs = v; if (!v) break; }
    if (!best) { console.log('못 찾음', w.id); best = st0; }
    st0.forEach((x, i) => sum[i] += best[i] - x); D.WI_STAT[w.id] = best; seen[D.wiTrait(w.id)] = w.id;
    if (best.join() !== st0.join()) { out[w.id] = best; console.log(c, w.id, st0.join(' '), '→', best.join(' '), D.wiTrait(w.id)); }
  });
  console.log(c, '평균', sum.map(x => (x / all.length).toFixed(2)).join(' '));
});
if (process.argv[2] === 'write') CLS.filter(c => !process.argv[3] || process.argv[3].split(',').includes(c)).forEach(c => { const f = path.join(__dirname, '..', 'docs', 'hero100', c + '.js'); let s = fs.readFileSync(f, 'utf8'); require(f).forEach(h => { if (!out[h.id]) return; const a = s.search(new RegExp("id['\"]?\\s*:\\s*['\"]" + h.id + "['\"]\\s*,\\s*['\"]?cls")); if (a < 0) throw Error('자리 ' + h.id); const t = s.slice(a), m = /(['"]?stat['"]?\s*:\s*)\[[^\]]*\]/.exec(t); s = s.slice(0, a + m.index) + m[1] + '[' + out[h.id].join(', ') + ']' + t.slice(m.index + m[0].length); }); fs.writeFileSync(f, s); });
