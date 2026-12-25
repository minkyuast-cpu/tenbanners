// 적의 그림을 한 장으로 본다 (졸개 · 보스). 옛 그림과 새 그림(mon6.js)을 같은 틀에 놓고 견준다.
//   OUT=<폴더> PAGE=../dist/test.html node tools/shot.js tools/monsheet.js
//   MODE=now  : DS.ENEMIES · DS.BOSSES 에 지금 걸린 그림 전부 (mon_now_mobs_*.png · mon_now_boss_*.png)
//   MODE=one  : KEYS=soldier,duskking 처럼 고른 열쇠의 자세 전부 (서기 · 걷기 둘 · 공격 · 맞음 · 시전 · 뒤집기 · 흰 번쩍임)
//   MODE=far  : KEYS 의 그림을 싸움터 크기(한 칸 17 · 26 · 44px)로 땅 빛깔 여덟 위에 놓는다 (헷갈리는지 · 묻히는지 보는 장)
//   SPR=이름|팔레트,… 를 주면 표에 아직 걸리지 않은 그림 이름도 본다
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const mode = process.env.MODE || 'now', keys = (process.env.KEYS || '').split(',').filter(Boolean), sprs = (process.env.SPR || '').split(',').filter(Boolean), pre = process.env.PRE || 'mon_now';
  const out = await page.evaluate(async ({ mode, keys, sprs }) => {
    try { await document.fonts.load('16px TBBodyB'); } catch (e) {}
    const FF = getComputedStyle(document.body).fontFamily, EN = DS.ENEMIES, BO = DS.BOSSES, res = {};
    const info = k => { const B = BO[k], e = B || EN[k]; if (!e && DS.mon6 && DS.mon6.BIG6[k]) return { k, name: k, spr: k, pal: '', big6: 1, sz: [2, 4] }; if (!e) { const q = k.split('|'); return { k, name: k, spr: q[0], pal: q[1] || '' }; } return { k, name: e.name, spr: e.sprite, pal: e.pal || '', sz: e.sz, boss: !!B }; };
    const get = (I, o) => I.big6 ? (o && o.tint ? DS.spriteCanvas('b_dusk', '', { hd: 1, tint: o.tint }) : DS.mon6.art(I.k, 360, o)) : I.sz && DS.bigCanvas && DS.bigCanvas({ type: I.k, fw: I.sz[0], fh: I.sz[1] }, o || {}) || DS.spriteCanvas(I.spr, I.pal, Object.assign({ hd: 1 }, o || {}));
    const mk = (w, h, bg) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg || '#e9e4d8'; g.fillRect(0, 0, w, h); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; return [c, g]; };
    const put = (g, cv, cx, by, s) => { const w = (cv.lw || 16) * s, h = (cv.lh || cv.lw || 16) * s; g.drawImage(cv, cx - w / 2, by - h, w, h); return h; };
    const txt = (g, t, x, y, px, col) => { g.font = px + 'px ' + FF; g.textAlign = 'center'; g.fillStyle = col || '#2a2430'; g.fillText(t, x, y); };
    if (mode === 'now') {
      const mobs = Object.keys(EN).map(info), CW = 200, CH = 190;
      for (let p = 0; p * 24 < mobs.length; p++) { const l = mobs.slice(p * 24, p * 24 + 24), [c, g] = mk(CW * 6, CH * Math.ceil(l.length / 6)); l.forEach((I, i) => { const x = (i % 6) * CW, y = (i / 6 | 0) * CH; g.strokeStyle = '#cfc7b6'; g.strokeRect(x + .5, y + .5, CW, CH); const cv = get(I); put(g, cv, x + 76, y + 140, 7); g.fillStyle = '#4a4558'; g.fillRect(x + 142, y + 84, 50, 56); put(g, cv, x + 167, y + 136, 2.4); txt(g, I.name, x + CW / 2, y + 160, 15); txt(g, I.k, x + CW / 2, y + 178, 12, '#7a7280'); }); res['mobs_' + (p + 1)] = c.toDataURL(); }
      const bs = Object.keys(BO).map(info), BW = 260, BH = 270;
      for (let p = 0; p * 20 < bs.length; p++) { const l = bs.slice(p * 20, p * 20 + 20), [c, g] = mk(BW * 5, BH * Math.ceil(l.length / 5)); l.forEach((I, i) => { const x = (i % 5) * BW, y = (i / 5 | 0) * BH; g.strokeStyle = '#cfc7b6'; g.strokeRect(x + .5, y + .5, BW, BH); const cv = get(I), s = Math.min(240 / (cv.lw || 24), 205 / (cv.lh || cv.lw || 24)); put(g, cv, x + BW / 2, y + 218, Math.min(s, 7)); txt(g, I.name + (I.sz ? '  ' + I.sz.join('×') : ''), x + BW / 2, y + 240, 15); txt(g, I.k, x + BW / 2, y + 258, 12, '#7a7280'); }); res['boss_' + (p + 1)] = c.toDataURL(); }
      return res;
    }
    const list = keys.concat(sprs).map(info);
    if (mode === 'one') {
      const P = [['서기', {}], ['걷기 1', { step: 1 }], ['걷기 2', { step: 2 }], ['공격', { pose: 'atk' }], ['맞음', { pose: 'hit' }], ['시전', { pose: 'cast' }], ['뒤집기', { flip: true }], ['번쩍', { tint: '#ffffff' }]];
      let H = 0; const rows = list.map(I => { const cv = get(I), tall = (cv.lh || cv.lw) > 30, s = tall ? 4 : (cv.lw > 20 ? 7 : 9), h = (cv.lh || cv.lw) * s + 44; H += h; return { I, s, h, w: Math.max(170, cv.lw * s + 12) }; });
      const [c, g] = mk(Math.max.apply(null, rows.map(r => r.w * P.length)), H, '#54506a'); let y = 0;
      rows.forEach(r => { P.forEach((p, i) => { put(g, get(r.I, p[1]), r.w * (i + .5), y + r.h - 34, r.s); txt(g, i ? p[0] : r.I.name, r.w * (i + .5), y + r.h - 12, 15, '#f4eee0'); }); y += r.h; });
      res.poses = c.toDataURL(); return res;
    }
    if (mode === 'far') {
      const BG = [['풀밭', '#7fa05a'], ['돌길', '#9a9488'], ['모래', '#cfa062'], ['물가', '#5f9fb4'], ['검은 물', '#2e3a44'], ['보라 돌', '#3c3258'], ['핏빛', '#6a3634'], ['용암', '#3a2320'], ['눈', '#dce6ee']];
      [[17, 6], [26, 5], [44, 3]].forEach(([px, z]) => {
        const cw = Math.round(px * 1.5), big = list.some(I => I.sz), ch = Math.round(px * (big ? 5.4 : 1.7)), wid = list.map(I => cw + (I.sz ? (I.sz[0] - 1) * px + px * .5 : 0)), W = wid.reduce((a, b) => a + b, 0), [c, g] = mk(W, ch * BG.length);
        BG.forEach((b, j) => { g.fillStyle = b[1]; g.fillRect(0, j * ch, W, ch); let x = 0; list.forEach((I, i) => { const cv = get(I), rim = j >= 4 && j < 8 && !I.sz ? get(I, { rim: j >= 6 ? 'e' : 'd' }) : cv; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x + wid[i] / 2, (j + 1) * ch - px * .22, px * .38, px * .13, 0, 0, 7); g.fill(); put(g, rim, x + wid[i] / 2, (j + 1) * ch - px * .14, px / 16); x += wid[i]; }); });
        const o = document.createElement('canvas'); o.width = c.width * z; o.height = c.height * z; const og = o.getContext('2d'); og.imageSmoothingEnabled = false; og.drawImage(c, 0, 0, o.width, o.height); res['far' + px] = o.toDataURL();
      });
      return res;
    }
    return res;
  }, { mode, keys, sprs });
  for (const k in out) { const f = path.join(env.OUT, pre + '_' + k + '.png'); fs.writeFileSync(f, Buffer.from(out[k].split(',')[1], 'base64')); console.log('wrote ' + f); }
  console.log('PASS monsheet');
};
