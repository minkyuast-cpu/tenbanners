// 처음 세 장을 자동으로 읽은 직후 전투 그림 한 장만 늦춘다. 글을 읽은 12초는 멈춘 시간이 아니다.
'use strict';
module.exports=async(p,shot,L)=>{
 await p.evaluate(()=>{
  DS.prologueForce=true;
  DS.firstRunForce=false;
  const raf=window.requestAnimationFrame.bind(window);
  window.delayed=0;
  window.requestAnimationFrame=function(cb){
   if(!window.delayed && DS.prologueInfo()?.ph==='battle' && cb.name==='battleTick'){
     window.delayed++;
     window.requestAnimationFrame=raf;
     return raf(()=>setTimeout(()=>raf(cb),980));
   }
   return raf(cb);
  };
 });
 await p.locator('#btnNew').click();await p.waitForSelector('.prol-name:not([hidden])');
 await p.fill('.prol-nin','여울');await p.locator('.prol-ngo').click();
 await p.waitForFunction(()=>window.delayed===1,undefined,{timeout:25000});
 await L.sleep(1820);
 const r=await p.evaluate(()=>{const {ph,dog,frames,err,cards}=DS.prologueInfo();return [ph,dog,frames,err,cards.length];});
 console.log('first frame',r);
 await shot('intro');
 L.assert(r[0]==='battle'&&!r[1]&&r[2]>0&&!r[3]&&r[4]===3,'서막 글 장면 다음 첫 그림이 늦어져도 전투를 본다');
};
