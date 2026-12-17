// 따끄쎄이버 — 5.0.0 「입체 세계」 검사: 고급 차림에서는 지도를 3D 로 렌더한 땅 무늬와 조각으로 굽고, 예전 그림에서는 옛 지도 그대로다.
//   H=844 OUT=qa_out/w3500 node tools/shot.js tools/t_w3500.js
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'mag', name: '연기' });
  await ev(() => { DS.G.save.opt.cine = 'off'; });
  await L.sleep(1800);
  const info = () => ev(() => { const v = DS.G.view, m = v.map, c = v.maps[0]; return { w3: !!c._w3, w: c.width, h: c.height, cols: m.rows[0].length, rows: m.rows.length, theme: m.theme, same: v.maps[1] === v.maps[0], two: !!v.maps[1] }; });
  // ① 마을: 3D 지도 (칸마다 32px 보다 곱다), 모자란 그림 없음
  let c = await info();
  A(c.w3 && c.w === c.cols * 64 && c.h === c.rows * 64, 'the town map is baked by the 3D world renderer at 64 px per tile (' + JSON.stringify(c) + ')');
  await shot('town');
  await L.sleep(2600); c = await info();
  A(c.two && c.same, 'the second water frame reuses the first canvas (no second big bitmap) (' + JSON.stringify(c) + ')');
  // ② 모든 들판과 시나리오: 그림이 하나도 모자라지 않고, 굽는 데 오류가 없고, 그림 한 장이 너무 크지 않다. 칸 배열은 건드리지 않는다
  await ev(() => new Promise(r => { const n = (DS.BLN || []).filter(x => /^(tx|sp)_/.test(x)).map(x => x.replace(/_/g, '-')); if (DS.blWhen(n, r)) r(); }));      // 세계 그림이 다 읽힌 뒤에
  c = await ev(() => {
    const out = { zones: 0, scns: 0, miss: [], err: [], big: [], changed: [] };
    const one = (name, m) => { try { const before = JSON.stringify(m.rows), ms = DS.w3Miss(m); if (ms.length) out.miss.push(name + ':' + ms.slice(0, 3).join(',')); const cv = DS.w3Paint(m, 0); if (!cv || !cv._w3) out.err.push(name + ':not baked'); else if (cv.width * cv.height > 9.6e6) out.big.push(name + ':' + cv.width + 'x' + cv.height); if (JSON.stringify(m.rows) !== before) out.changed.push(name); } catch (e) { out.err.push(name + ':' + String(e).slice(0, 80)); } };
    Object.keys(DS.ZONES).forEach(z => { one('zone ' + z, DS.buildZone(z)); out.zones++; });
    for (let i = 1; i <= 30; i++) { const s = DS.scn(i); if (!s) continue; const b = DS.buildScenario(s, 3, 'mag'), m = b && Array.isArray(b.map) ? { rows: b.map, theme: b.theme || s.theme, seed: b.seed } : null; if (!m) { out.err.push('scn ' + i + ':no map'); continue; } one('scn ' + i, m); out.scns++; }
    DS.w3Flush();
    return out;
  });
  A(c.zones >= 13 && c.scns === 30 && !c.miss.length && !c.err.length && !c.big.length && !c.changed.length, 'all ' + c.zones + ' zones and ' + c.scns + ' scenario maps bake in 3D with no missing art, no error, bounded size, tiles untouched (' + JSON.stringify([c.miss, c.err, c.big, c.changed]) + ')');
  // 계절: 가을 풀밭은 봄보다 누렇고(붉은 기가 는다), 겨울 풀밭은 서리로 밝다 (그 땅의 빛깔로 물들이므로 계절도 따라온다)
  c = await ev(() => {
    const avg = (se) => { const m = DS.buildZone('haemil'); m.season = se; const cv = DS.w3Paint(m, 0), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 64) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } return [Math.round(r / n), Math.round(gg / n), Math.round(b / n)]; };
    const o = { spring: avg(0), autumn: avg(2), winter: avg(3) }; DS.w3Flush(); return o;
  });
  A(c.autumn[0] > c.spring[0] + 8 && c.winter[2] > c.spring[2] + 25, 'seasons recolour the 3D map: autumn is warmer, winter is frosted (' + JSON.stringify(c) + ')');
  // ③ 들판과 싸움터의 화면
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('dawn'); }); await L.sleep(2200);
  c = await info();
  A(c.w3 && c.w * c.h <= 9.6e6, 'a big field zone is 3D and its bitmap stays bounded (' + JSON.stringify(c) + ')');
  await shot('field');
  // ④ 예전 그림: 옛 지도 그대로 (칸마다 32px 픽셀 그림), 다시 고급으로 돌리면 3D
  await ev(() => DS.setLux(false)); await L.sleep(1800);
  c = await info();
  A(!c.w3 && c.w === c.cols * 32 && c.h === c.rows * 32, 'with the old look the map is the old pixel map (' + JSON.stringify(c) + ')');
  await shot('field_old');
  await ev(() => DS.setLux(true)); await L.sleep(1800);
  c = await info();
  A(c.w3, 'switching back to the premium look bakes the 3D map again');
  // ⑤ 끄는 스위치: DS.W3 = false 면 고급 차림에서도 옛 지도
  await ev(() => { DS.W3 = false; DS.luxViewFlush(); }); await L.sleep(1500);
  c = await info();
  A(!c.w3, 'DS.W3 = false falls back to the old painter');
  await ev(() => { DS.W3 = undefined; DS.luxViewFlush(); }); await L.sleep(1200);
  console.log('w3500 done');
};
