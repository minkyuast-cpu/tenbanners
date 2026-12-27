// 실제 파일을 풀어 탭, 홈 화면, 설치 안내에 쓰는 크기와 그림을 확인한다. 기기에 설치하지 않는다.
'use strict';
module.exports=async (page,shot,L)=>{
  const A=L.assert;
  const report=await page.evaluate(async()=>{
    const links=sel=>[...document.querySelectorAll(sel)].map(l=>({size:l.sizes.value,url:l.href}));
    const manifest=document.querySelector('link[rel=manifest]');
    const list=links('link[rel=icon]');
    if(manifest){
      list.push(...links('link[rel=apple-touch-icon]'));
      const m=await (await fetch(manifest.href)).json();
      for(const i of m.icons) list.push({url:new URL(i.src,manifest.href).href,size:i.sizes,mask:i.purpose==='maskable'});
    }
    return Promise.all(list.map(async ({url,size,mask})=>{
      const img=new Image();img.src=url;await img.decode();
      const w=img.naturalWidth,h=img.naturalHeight;
      if(size!==w+'x'+h)throw Error('그림 크기 '+size+' / '+w+'x'+h);
      return {id:w+(mask?'m':''),url};
    }));
  });
  const web=await page.locator('link[rel=manifest]').count();
  const sizes=report.map(x=>x.id).sort().join(',');
  if(!web){
    A(sizes==='16' && report[0].url.startsWith('data:image/png;base64,'),'단독판은 탭 그림을 품는다');
    return;
  }
  A(sizes==='16,180,192,32,512,512m' && new Set(report.map(x=>x.url)).size===6,'웹판 탭과 홈 화면 '+sizes);
  // 설치를 지원하지 않는 환경으로 새로 열어 수동 안내를 살핀다.
  await page.addInitScript(()=>{
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();e.stopImmediatePropagation();});
    Object.defineProperty(navigator,'userAgent',{value:'Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1'});
  });
  await page.reload();
  await page.locator('#s-title [data-phone=home]').tap();
  const icon=page.locator('.phone-help:not(.ghost) .ph-icon img');
  await icon.waitFor({state:'visible'});
  const preview=await icon.evaluate(async img=>{await img.decode();return [img.currentSrc,img.width,img.height];});
  A(preview[0]===report.find(x=>x.id==='192').url && preview[1]===48 && preview[2]===48,'설치 안내와 앱의 그림이 같다');
  await L.sleep(440);await shot('install');
};
