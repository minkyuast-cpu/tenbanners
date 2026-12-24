// 서막의 그림을 한 장으로 본다 (prologue.js): 열 선대의 다치기 전과 다친 뒤, 맺음의 노인과 서막의 맹주.
//   OUT=<폴더> PAGE=../dist/test.html node tools/shot.js tools/prolsheet.js
//   싸움터에서 보이는 크기(한 칸 17 · 26 · 44px, 화소 배율 2)로 그린 뒤 여섯 배로 키운다 (이웃 화소 그대로). 파일: founders_far_x6 · founders_x6 · founders_close_x3 · founders_poses_x4 · lord_x6 · faces_x3
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const out = await page.evaluate(() => {
    const LINE = ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'arc', 'mag', 'sha'];
    const B = new DS.PrologueBattle(false, '[시험]', true);
    const spr = (n, o) => DS.spriteCanvas(n, null, Object.assign({ hd: 1 }, o || {}));
    const rows = LINE.map(c => ({ c, a: DS.unitSpriteName(B.anc[c]), b: DS.prologueWoundName(c) }));
    // cells: [[그림 이름, 옵션] …] 을 한 줄에, 한 칸 px 화소로 그리고 z 배로 키운다
    function sheet(lines, px, z, bg) {
      const n = Math.max.apply(null, lines.map(l => l.length)), pad = Math.round(px * 0.3), cw = px + pad * 2, ch = Math.round(px * 1.25) + pad;
      const s = document.createElement('canvas'); s.width = cw * n; s.height = ch * lines.length; const g = s.getContext('2d');
      g.fillStyle = bg || '#2c2444'; g.fillRect(0, 0, s.width, s.height);
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      lines.forEach((l, y) => l.forEach((q, x) => {
        if (!q) return; const cv = spr(q[0], q[1]), w = px * (cv.lw || 16) / 16;
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x * cw + cw / 2, y * ch + ch - pad * 0.6, px * 0.4, px * 0.12, 0, 0, 6.3); g.fill();
        g.drawImage(cv, x * cw + (cw - w) / 2, y * ch + ch - pad * 0.6 - w * 0.94, w, w);
      }));
      const o = document.createElement('canvas'); o.width = s.width * z; o.height = s.height * z; const og = o.getContext('2d'); og.imageSmoothingEnabled = false; og.drawImage(s, 0, 0, o.width, o.height);
      return o.toDataURL('image/png');
    }
    const two = [rows.map(r => [r.a]), rows.map(r => [r.b])];
    const res = { names: rows };
    res.founders_far_x6 = sheet(two, 34, 6);
    res.founders_x6 = sheet(two, 52, 6);
    res.founders_close_x3 = sheet(two, 88, 3);
    res.founders_poses_x4 = sheet(rows.map(r => [[r.b], [r.b, { flip: true }], [r.b, { step: 1 }], [r.b, { step: 2 }], [r.b, { pose: 'atk' }], [r.b, { pose: 'hit' }], [r.b, { pose: 'cast' }], [r.a], [r.a, { pose: 'atk' }]]), 52, 4);
    res.lord_x6 = sheet([[['elder_mundong'], [DS.PROLOGUE_LORD], null, ['elder_mundong', { pose: 'atk' }], [DS.PROLOGUE_LORD, { pose: 'atk' }], [DS.PROLOGUE_LORD, { step: 1 }], [DS.PROLOGUE_LORD, { flip: true }]]], 52, 6);
    res.lord_far_x6 = sheet([[['elder_mundong'], [DS.PROLOGUE_LORD], [rows[3].a], [rows[0].a], [DS.lookName('inf', 6)]]], 34, 6);
    // 말 상자의 얼굴 (가슴 위 큰 그림)
    const names = ['elder_mundong', DS.PROLOGUE_LORD].concat(rows.map(r => r.b));
    const fc = document.createElement('canvas'); fc.width = 150 * names.length; fc.height = 150; const fg = fc.getContext('2d'); fg.fillStyle = '#241c3a'; fg.fillRect(0, 0, fc.width, 150);
    names.forEach((n, i) => { let b = null; try { b = DS.artCanvas(n, null, { bust: 1 }); } catch (e) {} if (b) fg.drawImage(b, i * 150 + 3, 3, 144, 144); });
    const fo = document.createElement('canvas'); fo.width = fc.width * 2; fo.height = 300; const fog = fo.getContext('2d'); fog.imageSmoothingEnabled = false; fog.drawImage(fc, 0, 0, fo.width, 300);
    res.faces_x2 = fo.toDataURL('image/png');
    return res;
  });
  console.log(JSON.stringify(out.names));
  for (const k in out) { if (k === 'names') continue; const f = path.join(env.OUT, k + '.png'); fs.writeFileSync(f, Buffer.from(out[k].split(',')[1], 'base64')); console.log('wrote ' + f); }
  console.log('PASS prolsheet');
};
