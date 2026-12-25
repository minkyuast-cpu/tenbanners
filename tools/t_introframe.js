// 서막의 큰 그림을 다 넘긴 직후 싸움터의 첫 그림 한 장만 늦춘다. 지킴이가 늦은 첫 그림을 멈춘 것으로 보고 연설을 건너뛰면 안 된다 (여기만은 진짜 시계로 본다).
'use strict';
module.exports=async(p,shot,L)=>{
 await p.evaluate(()=>{
  DS.prologueForce=true;
  DS.firstRunForce=false;
  const raf=window.requestAnimationFrame.bind(window);
  window.delayed=0;
  window.requestAnimationFrame=function(cb){
   if(!window.delayed && /^(rally|battle)$/.test(DS.prologueInfo()?.ph) && cb.name==='battleTick'){
     window.delayed++;
     window.requestAnimationFrame=raf;
     return raf(()=>setTimeout(()=>raf(cb),980));
   }
   return raf(cb);
  };
 });
 await p.locator('#btnNew').click();await p.waitForSelector('.prol-name:not([hidden])');
 await p.fill('.prol-nin','여울');await p.locator('.prol-ngo').click();
 for(let i=0;i<60;i++){ if(await p.evaluate(()=>window.delayed===1)) break; await L.sleep(420); const ph=await p.evaluate(()=>DS.prologueInfo()?.ph); if(ph==='sky'||ph==='ten') await p.mouse.click(195,300); }
 await p.waitForFunction(()=>window.delayed===1&&DS.prologueInfo().frames>0,undefined,{timeout:60000});
 await L.sleep(800);
 const r=await p.evaluate(()=>{const {ph,dog,frames,err,films,arc}=DS.prologueInfo();return [ph,dog,frames,err,films.join(),arc.join()];});
 console.log('first frame',r);
 await shot('intro');
 L.assert(r[0]==='rally'&&!r[1]&&r[2]>0&&!r[3]&&r[4]==='sky,ten'&&r[5]==='rally','큰 그림 다음 첫 그림이 늦어져도 싸움터(연설)를 본다');
};
