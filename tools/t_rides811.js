// 실제로 도감과 전투가 사용하는 그림에서 날틀, 직접 비행, 기마와 도보를 확인한다.
'use strict';
module.exports = async (page, shot, L) => {
  const r = await page.evaluate(() => {
    const rows = Object.values(DS.WI).filter(w => ['fly','cav'].includes(w.cls));
    const bare = [], missing = [];
    for (const w of rows) {
      if (!DS.WI_MOUNT[w.id]) bare.push(w.id);
      for (const tier of [1,6,11]) {
        const nm = DS.wiDressAdd(DS.dressName(DS.lookName(w.cls,tier),{x:w.look && w.look.sx==='f'?'f':'m'}),w.id,tier===11);
        const cv = DS.heroPlate(nm,64), frame = DS.artCanvas(nm,'',{pose:'atk',step:1});
        if (!cv || !frame || !frame.width || !cv.getContext('2d').getImageData(0,0,64,64).data.some(v=>v)) missing.push(nm);
      }
    }
    return {n: rows.length,bare,missing};
  });
  L.assert(r.n >= 78 && !r.missing.length, '1·6·11단 도감과 공격 그림 '+JSON.stringify(r));
  L.assert(['gwanggaeto','lubu','daenerys'].every(id=>r.bare.includes(id))&&
    ['hani','donkey','aladdin','davinci','jeongpyeonggu','taku'].every(id=>!r.bare.includes(id)), '기수와 전용 이동 수단 분리');
};
