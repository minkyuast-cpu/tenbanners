// 새 적의 그림 (mon6.js): 자세마다 그림이 나온다 · 칸 밖으로 잘리지 않는다 · 무리의 테 · 왕의 얼굴 · 꿈돌이의 세 마음 · 굽는 값
//   H=844 OUT=qa_out/mon6 PAGE=../dist/test.html node tools/shot.js tools/t_mon6.js     (화가는 새 그림을 더할 때마다 돌린다)
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  const c = await ev(() => {
    const M = DS.mon6, names = Object.keys(M.MON6), bad = [], cut = [], P = ['', 'atk', 'hit', 'cast', 'die'], hash = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let h = 0; for (let i = 0; i < d.length; i += 13) h = (h * 31 + d[i]) | 0; return h; };
    const t0 = performance.now(); let n = 0;
    names.forEach(k => { const seen = {}; P.forEach(p => { let cv = null; try { cv = DS.artCanvas(k + (p === 'die' ? '~die' : ''), '', { pose: p === 'die' ? '' : p }); } catch (e) { bad.push(k + ':' + p + ' ' + e.message); return; } n++; if (!cv || cv.lw !== (M.MON6[k].lw || 16)) { bad.push(k + ':' + p); return; } seen[hash(cv)] = 1;
        if (M.MON6[k].lw === 24 || M.MON6[k].g === 'pet') return; const W = cv.width, d = cv.getContext('2d').getImageData(0, W - 1, W, 1).data; let e = 0; for (let x = 0; x < W; x++) if (d[x * 4 + 3] > 220 && d[x * 4] + d[x * 4 + 1] + d[x * 4 + 2] < 120) e++; if (e > W * 0.18) cut.push(k + ':' + p + ' ' + e); });
      if (Object.keys(seen).length < (M.MON6[k].g === 'pet' ? 1 : 4)) bad.push(k + ' 자세가 서로 같다'); });      // 소환수(sk2) 가운데 제자리 설치물은 자세를 거의 나누지 않는다: 그려지기만 하면 된다 (사라지는 모습은 틀의 가라앉는 그림이 맡는다)
    const ms = (performance.now() - t0) / n, big = {}; Object.keys(M.BIG6).forEach(k => { big[k] = P.every(p => !!M.art(k, 360, { pose: p })); });
    const u = { type: 'duskking', fw: 2, fh: 4 }, shut = DS.bigCanvas(u, {}), open = DS.bigCanvas({ type: 'duskking', fw: 2, fh: 4, faceOpen: 1 }, {});
    return { names: names.length, bad, cut, ms, big, king: shut !== open && hash(shut) !== hash(open), flip: DS.artCanvas('duskSoldier', '', { flip: true }).width, mood: new Set(['kkumdori', 'kkumdori_rage', 'kkumdori_clear'].map(k => hash(DS.artCanvas(k, '', {})))).size,
      worn: DS.ENEMIES.goblin.sprite === 'duskSoldier' && DS.ENEMIES.goblin.name === '그늘 병사', pic: /^<div class="dr-pic"/.test(DS.PIC.mon_kkumdori()), groups: names.every(k => !!M.G6[M.MON6[k].g]) };
  });
  A(!c.bad.length && c.groups, c.names + ' drawings, every pose draws and differs (' + c.bad.join(' | ') + ')');
  A(!c.cut.length, 'no body is cut flat at the bottom edge (' + c.cut.join(' | ') + ')');
  A(Object.values(c.big).every(Boolean) && c.king, 'the king has two faces: ' + JSON.stringify(c.big));
  A(c.mood === 3 && c.pic && c.worn, 'three moods, the story picture, and the first one is worn');
  A(c.ms < 60, 'one drawing bakes in ' + c.ms.toFixed(1) + ' ms');
  console.log('PASS mon6 ' + c.names + ' drawings, ' + c.ms.toFixed(1) + ' ms each');
};
