// 지도에 그린 땅이 실제 들판과 맞고 작은 지도와 정찰은 그대로인지 본다.
module.exports = async function (p, shot, L) {
  await L.newGame(p,{cls:'inf',name:'김가람'});
  await L.closeAll(p);
  const result = await p.evaluate(() => {
    const flat = document.createElement('canvas'), old = DS.ART;
    let areas = 0, last;
    try {
      DS.ART = 'new';
      for (const k in DS.ZONES) {
        const z = DS.buildZone(k);
        if (z.town) continue;
        flat.width = z.w; flat.height = z.h;
        const g = flat.getContext('2d');
        g.fillStyle = '#203044'; g.fillRect(0,0,z.w,z.h);
        const terrain = z.rows.join(''), c = DS.atlas(z,flat);
        if (c === flat || c === last || c !== DS.atlas(z,flat) || c.width !== 8*z.w || c.height !== 8*z.h) return '크기 또는 저장 ' + k;
        if (terrain !== z.rows.join('') || g.getImageData(0,0,1,1).data[0] !== 32) return '원본 손상 ' + k;
        const pixels = c.getContext('2d').getImageData(0,0,c.width,c.height).data;
        for (let y=0; y<z.h; y++) for (let x=0; x<z.w; x++) {
          const t = z.rows[y][x], i = ((y*8+4)*c.width+x*8+4)*4;
          if ((t === 'r' || t === '=') && (pixels[i] <= pixels[i+2] || pixels[i+3] !== 255)) return '길 ' + k;
        }
        last = c; areas++;
      }
      DS.ART = 'pixel';
      if (DS.atlas(DS.buildZone('dawn'),flat) !== flat) return '픽셀 모드';
      return areas;
    } finally { DS.ART = old; }
  });
  L.assert(result === 12, '열두 들판 지도와 픽셀 모드 ' + result);
  const use = await p.evaluate(() => {
    DS.enterZone('dawn'); DS.G.pause = true; DS.G.sim.hunt = false;
    const draw = DS.atlas;
    let count = 0;
    try {
      DS.atlas = function(z,flat) { count++; return draw(z,flat); };
      DS.miniTick();
      if (count) return false;
      document.querySelector('#mini').click();
      return count > 0;
    } finally { DS.atlas = draw; }
  });
  L.assert(use, '작은 지도는 그대로 두고 큰 지도에만 적용');
  await p.waitForSelector('[data-scout-walk]');
  await L.sleep(550);
  L.assert(await p.evaluate(() => {
    const c = document.querySelector('.fmapcv'), z = DS.G.zone;
    return c.width*z.h === c.height*z.w && c.getBoundingClientRect().right <= innerWidth && !DS.G.goal;
  }), '큰 지도 너비와 정찰');
  await shot('atlas');
};
