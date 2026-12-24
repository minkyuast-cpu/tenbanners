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
    out.N = DS.SCENARIOS.length; for (let i = 1; i <= out.N; i++) { const s = DS.scn(i); if (!s) continue; const b = DS.buildScenario(s, 3, 'mag'), m = b && Array.isArray(b.map) ? { rows: b.map, theme: b.theme || s.theme, seed: b.seed } : null; if (!m) { out.err.push('scn ' + i + ':no map'); continue; } one('scn ' + i, m); out.scns++; }
    DS.w3Flush();
    return out;
  });
  A(c.zones >= 13 && c.scns === c.N && c.N >= 30 && !c.miss.length && !c.err.length && !c.big.length && !c.changed.length, 'all ' + c.zones + ' zones and ' + c.scns + ' scenario maps bake in 3D with no missing art, no error, bounded size, tiles untouched (' + JSON.stringify([c.miss, c.err, c.big, c.changed]) + ')');
  // 계절: 가을 풀밭은 봄보다 누렇고(붉은 기가 는다), 겨울 풀밭은 서리로 밝다 (그 땅의 빛깔로 물들이므로 계절도 따라온다)
  c = await ev(() => {
    const avg = (se) => { const m = DS.buildZone('haemil'); m.season = se; const cv = DS.w3Paint(m, 0), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 64) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } return [Math.round(r / n), Math.round(gg / n), Math.round(b / n)]; };
    const o = { spring: avg(0), autumn: avg(2), winter: avg(3) }; DS.w3Flush(); return o;
  });
  A(c.autumn[0] > c.spring[0] + 8 && c.winter[2] > c.spring[2] + 25, 'seasons recolour the 3D map: autumn is warmer, winter is frosted (' + JSON.stringify(c) + ')');
  // 검토 뒤 손본 것들: 실내 지도의 횃불 빛 · 하늘 · 다리 · 이름표 자리 · 키 큰 것의 가림 · 낱칸 민가
  c = await ev(() => {
    const scnMap = (id) => { const s = DS.scn(id), b = DS.buildScenario(s, 3, 'mag'); return { rows: b.map, theme: b.theme || s.theme, seed: b.seed }; };
    const px = (cv, x, y) => Array.from(cv.getContext('2d').getImageData(Math.round(x), Math.round(y), 1, 1).data);
    const o = {};
    // 실내: 횃불 밑 바닥이 횃불 없는 곳보다 붉고 밝다
    let m = scnMap(19), cv = DS.w3Paint(m, 0), S = cv.width / m.rows[0].length, lights = DS.w3T.staticLights(m).filter(l => l.torch);
    o.torches = lights.length;
    if (lights.length) { const l = lights[0], lit = px(cv, l.x * S, (l.y + 0.2) * S); let far = null; for (let y = 2; y < m.rows.length - 2 && !far; y++) for (let x = 2; x < m.rows[0].length - 2; x++) if (m.rows[y][x] === '_' && lights.every(q => Math.hypot(q.x - x - 0.5, q.y - y - 0.5) > 4.5)) { far = px(cv, (x + 0.5) * S, (y + 0.5) * S); break; } o.lit = lit; o.far = far; }
    // 하늘: 빈 곳이 검지 않고 하늘빛
    m = scnMap(17); cv = DS.w3Paint(m, 0); S = cv.width / m.rows[0].length; o.sky = null;
    for (let y = 0; y < m.rows.length && !o.sky; y++) for (let x = 0; x < m.rows[0].length; x++) if (DS.TILE_CH[m.rows[y][x]] === 'void' && (y === 0 || DS.TILE_CH[m.rows[y - 1][x]] === 'void')) { o.sky = px(cv, (x + 0.5) * S, (y + 0.5) * S); break; }
    // 다리: 다리 그림 없이도(손으로 그린다) 다리 칸이 나무빛
    m = scnMap(8); cv = DS.w3Paint(m, 0); S = cv.width / m.rows[0].length; o.bridge = null; o.brNeed = DS.w3Miss(m).length;
    for (let y = 0; y < m.rows.length && !o.bridge; y++) for (let x = 0; x < m.rows[0].length; x++) if (DS.TILE_CH[m.rows[y][x]] === 'bridge') { o.bridge = px(cv, (x + 0.5) * S, (y + 0.5) * S); break; }
    o.brArt = (DS.BLN || []).filter(n => /bridge/.test(n)).length;
    // 낱칸 민가: 민가 칸마다 무언가 그려져 있다 (맨땅 빛이 아니다)
    m = scnMap(1); cv = DS.w3Paint(m, 0); S = cv.width / m.rows[0].length; o.house = 0; o.bare = 0;
    const g0 = px(cv, 4, 4);
    for (let y = 0; y < m.rows.length; y++) for (let x = 0; x < m.rows[0].length; x++) if (m.rows[y][x] === 'H') { o.house++; const p = px(cv, (x + 0.5) * S, (y + 0.45) * S); if (Math.abs(p[0] - g0[0]) + Math.abs(p[1] - g0[1]) + Math.abs(p[2] - g0[2]) < 40 && p[1] > p[0] + 20) o.bare++; }
    // 이름표: 명소가 있는 입구는 이름표가 예전(−2.9칸)보다 위로
    o.ly = DS.w3LmLy({ icon: 'fort', y: 15 }); o.lyNone = DS.w3LmLy({ icon: 'nope', y: 15 });
    // 키 큰 것: 숲 칸을 물으면 그림자 뺀 그림이 온다, 평지는 없다
    m = DS.buildZone('dawn'); cv = DS.w3Paint(m, 0); let ft = null, pl = null;
    for (let y = 0; y < m.rows.length && !(ft && pl); y++) for (let x = 0; x < m.rows[0].length; x++) { const k = DS.TILE_CH[m.rows[y][x]]; if (k === 'forest' && !ft) ft = [x, y]; if (k === 'plain' && !pl) pl = [x, y]; }
    const ta = DS.w3TallAt(cv, ft[0], ft[1]); o.tall = !!(ta && ta.cv && ta.w > 0); o.tallPlain = !!DS.w3TallAt(cv, pl[0], pl[1]);
    DS.w3Flush(); return o;
  });
  A(c.torches > 0 && c.lit && c.far && c.lit[0] > c.far[0] + 12 && c.lit[0] - c.lit[2] > c.far[0] - c.far[2], 'indoor maps have torches and the floor under a torch is warmer and brighter (' + JSON.stringify([c.torches, c.lit, c.far]) + ')');
  A(c.sky && c.sky[2] > 150 && c.sky[2] > c.sky[0] + 30, 'the void on the sky map is sky, not black (' + JSON.stringify(c.sky) + ')');
  A(c.bridge && c.bridge[0] > c.bridge[2] + 40 && c.brNeed === 0 && c.brArt === 0, 'bridges are drawn as wooden decks with no bridge sprite needed (' + JSON.stringify([c.bridge, c.brNeed, c.brArt]) + ')');
  A(c.house > 0 && c.bare === 0, 'every house tile on a battle map shows a building, no bare ground (' + c.house + ' tiles, bare ' + c.bare + ')');
  A(c.ly < 15 - 2.9 && c.lyNone === null, 'a gate with a landmark gets its label above the landmark (' + c.ly + ')');
  A(c.tall && !c.tallPlain, 'tall things (trees) can be drawn over a unit standing behind them, plain ground has none');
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
