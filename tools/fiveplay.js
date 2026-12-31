// 모바일 복기 시험 공용. 전투를 시작하고 지휘 시각과 결과 화면을 기다린다.
'use strict';
module.exports=function(p){
  const ev=(f,x)=>p.evaluate(f,x);
  const tap=sel=>p.locator('.ov:not(.ghost) '+sel).last().tap({timeout:5500});
  const start=async sel=>{
    await tap(sel);
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>0);
    return ev(()=>{
      window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      return b.A.map(u=>u.slot).join();
    });
  };
  // 지휘 처리는 화면의 실제 루프에 맡긴다. 지휘 사이에만 시간을 건너뛴다.
  const until=t=>ev(async tick=>{
    while(!b.done && b.tick<tick){
      if(b.tick%200!==80){b.step();continue;}
      const n=b.tick;
      while(n===b.tick)await new Promise(requestAnimationFrame);
    }
    await new Promise(requestAnimationFrame);
  },t);
  const parry=()=>p.waitForFunction(()=>{
    const key=document.querySelector('.fv-fight:not(.ghost) .fv-pad button.hit[data-order="2"]');
    if(!key)return false;
    key.click();return true;
  });
  const end=async()=>{
    await until(1800);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    return ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-review').innerText);
  };
  const cue=()=>ev(()=>{
    const o=document.querySelector('.fv-fight:not(.ghost)'), info=o.querySelector('.fv-land small');
    const rect=info.getBoundingClientRect(), land=o.querySelector('.fv-land').getBoundingClientRect();
    return [info.textContent,o.querySelector('.fv-mark b')?.textContent||'',
      rect.left>=land.left && rect.right<=land.right && rect.bottom<=land.bottom && rect.top>=land.top,
      o.querySelector('.fv-pad p').textContent];
  });
  return {ev,tap,start,until,parry,end,cue};
};
