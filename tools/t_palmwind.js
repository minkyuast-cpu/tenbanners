// 실제 도감의 두 전장을 멈추고 같은 박자에서 기본과 각성을 비교한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'ali'});await L.closeAll(page);
  await page.waitForFunction(()=>!!DS.blImg('fx-palmwind'),null,{timeout:12000});
  // 자동 절약은 마지막 타격에서만 윤곽을 남긴다. 직접 고른 설정과 중복 재생은 그대로 막는다.
  const lite=await page.evaluate(()=>{
    const cv=document.createElement('canvas');cv.width=160;cv.height=90;
    const g=cv.getContext('2d'),draw=DS.skfx.KINDS.pwBlow.draw;
    function ink(holy,opts){
      const v={lowFx:true,lite:true,fxK:1,...opts};
      g.clearRect(0,0,160,90);
      draw(g,{big:true,last:true,qid:2,angle:0,holy,dur:.89},.8,0,v,66,45);
      if(!g.getTransform().isIdentity || g.globalAlpha!==1)throw Error('그림 상태');
      return g.getImageData(0,0,160,90).data.some(x=>x);
    }
    return [false,true].every(h=>ink(h,{})&&!ink(h,{calmN:true})&&!ink(h,{fxK:.55})&&
      !ink(h,{skillPreview:true,scenes:[{qid:2,landed:true}]}));
  });
  L.assert(lite,'자동 절약과 직접 고른 간소화 구분');
  for(const id of ['ali','saita']){
    await page.evaluate(id=>{
      DS.skillPair(id);
      document.querySelector('.sg-pair [data-hold]').click();
    },id);
    await L.sleep(350);
    const run=dt=>page.evaluate(n=>{
      const r=document.querySelector('.sg-pair'),step=r.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {lines:[...r.querySelectorAll('small')].map(x=>x.innerText),
        fit:r.scrollWidth<=r.clientWidth+1 && r.scrollHeight<=r.clientHeight+1,
        text:r.querySelector('.sg-detail').innerText,errors:DS.skfx.stat.err};
    },dt);
    const ready=await run(15);
    await shot(id+'_ready');
    const strike=await run(id==='ali'?4:1);
    await shot(id+'_strike');
    const tail=await run(5);
    await shot(id+'_tail');
    console.log(id,ready.lines,strike.lines,tail.lines);
    const [basic,awake]=tail.lines;
    if(id==='ali'){
      L.assert(basic.includes('3연타') && awake.includes('100연타') && !ready.lines[1].includes('100연타') && strike.lines[1].includes('100연타'),'연타가 끝나는 순간');
      L.assert(tail.text.includes('연꽃'),'도감의 백식관음 설명');
    }else{
      L.assert(ready.lines[0].includes('명중')&&!ready.lines[1].includes('명중')&&strike.lines[1].includes('1명 명중'),'힘 모으는 시간');
      L.assert(basic.includes('2칸 밀침') && awake.includes('3칸 밀침') && tail.text.includes('구름'),'밀침과 구름');
    }
    L.assert([ready,strike,tail].every(f=>f.fit&&!f.errors),'화면 넘침과 그리기 오류 없음');
    await page.locator('.sg-pair [data-close]').tap();
    await L.sleep(300);
  }
};
