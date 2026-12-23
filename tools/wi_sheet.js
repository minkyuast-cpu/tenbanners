// 전민 — 위인 모습 한 장: 고른 위인들의 보통 모습과 각성한 모습을 크게, 그리고 싸움터 크기로 작게 나란히 찍는다.
//   IDS="kimyusin,yisunsin" OUT=<폴더> PAGE=<…/dist/test.html> W=1200 H=900 DSF=1 node tools/shot.js tools/wi_sheet.js
//   IDS  위인 id 들 (쉼표). pack:wi_data 처럼 쓰면 그 묶음(src/<이름>.js)에서 처음 나온 위인 모두 · cls:inf 면 그 병과 모두
//   PX   큰 그림의 배율 (기본 7) · COLS 한 줄의 사람 수 (기본 6)
// 돌려주는 것: <OUT>/wi_sheet_<n>.png (한 장에 COLS×3 명) 과 한 줄 요약
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const E = process.env; let ids = String(E.IDS || '').split(',').map(s => s.trim()).filter(Boolean);
  const all = await page.evaluate(() => DS.WI_LIST.map(w => ({ id: w.id, cls: w.cls })));
  let out = [];
  ids.forEach(t => {
    if (t.indexOf('pack:') === 0) { const src = fs.readFileSync(path.join(__dirname, '..', 'src', t.slice(5) + '.js'), 'utf8'); all.forEach(w => { if (new RegExp('[\\s{,]' + w.id + ':\\s*\\{|id:\\s*\'' + w.id + '\'').test(src)) out.push(w.id); }); }
    else if (t.indexOf('cls:') === 0) all.forEach(w => { if (w.cls === t.slice(4)) out.push(w.id); });
    else out.push(t);
  });
  out = out.filter((x, i) => out.indexOf(x) === i && all.some(w => w.id === x));
  if (!out.length) throw new Error('no hero ids (IDS=...)');
  const PX = +E.PX || 7, COLS = +E.COLS || 6, per = COLS * 3;
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  for (let i = 0, n = 1; i < out.length; i += per, n++) {
    await page.evaluate(([list, px, cols]) => {
      const U = DS.ui, old = document.getElementById('wiSheet'); if (old) old.remove();
      const d = document.createElement('div'); d.id = 'wiSheet';
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#3a4a3c;display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:6px;padding:8px;overflow:hidden;font:12px sans-serif;color:#fff';
      const look = (w, aw, p) => { const nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); return U.sprTag(DS.wiDressAdd(nm, w.id, aw), '', p); };
      d.innerHTML = list.map(id => { const w = DS.WI[id]; return '<div style="background:#26302a;border-radius:6px;padding:4px;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0"><div style="display:flex;align-items:flex-end;gap:4px">' + look(w, false, px) + look(w, true, px) + '</div><div style="display:flex;align-items:flex-end;gap:10px;background:#7da06a;padding:2px 8px;border-radius:4px">' + look(w, false, 2) + look(w, true, 2) + '</div><b style="white-space:nowrap;overflow:hidden;max-width:100%">' + w.n + ' · ' + id + '</b></div>'; }).join('');
      document.body.appendChild(d); U.hydrate(d);
    }, [out.slice(i, i + per), PX, COLS]);
    await L.sleep(500);
    const f = path.join(env.OUT, 'wi_sheet_' + n + '.png'); await page.screenshot({ path: f }); console.log('sheet ' + f + ' : ' + out.slice(i, i + per).join(' '));
  }
  console.log('PASS wi_sheet ' + out.length + ' heroes');
};
