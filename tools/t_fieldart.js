// 두 판의 글꼴과 원화가 같고, 화면에서 실제로 그릴 수 있는지 확인한다.
'use strict';
const fs=require('fs'),path=require('path');
module.exports=async(page,shot,L)=>{
  const read=f=>fs.readFileSync(path.resolve(__dirname,'../../dist',f),'utf8');
  const styles=[];
  const solo=read('test.html'),web=read('web/index.html').replace(
    /<link rel="stylesheet" href="(packs\/[\w.]+\.css)"[^>]*>/g,(_,file)=>{const css=read('web/'+file);styles.push(css);return css;});
  const faces=s=>s.match(/@font-face\{[^}]+\}/g)||[];
  const pictures=s=>s.match(/--bl-[\w-]+:url\(data:image\/webp;base64,[^)]+\)/g)||[];
  const bell=styles.filter(css=>css.includes('--bl-winterbell:url('));
  L.assert(bell.length===1&&pictures(bell[0]).length===1&&!faces(bell[0]).length,'새해 첫 종 원화는 필드 그림과 글꼴을 다시 받지 않는다');
  const names=pictures(solo).map(s=>s.split(':')[0]);
  L.assert(names.length>0&&new Set(names).size===names.length&&pictures(solo).sort().join()===pictures(web).sort().join(),'전투 원화와 아이콘 '+names.length);
  L.assert(faces(solo).length>0&&faces(solo).join()===faces(web).join(),'두 판의 글꼴 원본 일치');
  const result=await page.evaluate(async names=>{
    const css=getComputedStyle(document.documentElement);
    for(const name of names){
      const img=new Image();
      img.src=css.getPropertyValue(name).trim().replace(/^url\("?|"?\)$/g,'');
      await img.decode();
      if(!img.naturalWidth||!img.naturalHeight)throw Error(name);
    }
    const fonts=Array.from(document.fonts).filter(f=>f.family.includes('TB '));
    await Promise.all(fonts.map(f=>f.load()));
    return fonts.length;
  },names);
  L.assert(result===faces(solo).length,'그림 해독과 글꼴 로드 '+result);
};
