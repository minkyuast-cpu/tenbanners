// 같은 포격대, 같은 지휘. 첫 탈락자 한 명만 옮겨 같은 50틱을 비교한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, {ev,tap,start,until,end,cue}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'drill',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');
  check(await start('[data-fv=test]')==='1,3,5,12,9','다섯 세대의 원래 자리');
  const loss=await end();
  check(loss.includes('결정타 · 상대 3대') && loss.includes('가운데 다리 · 탈락 전 2.5초간') &&
    loss.includes('상대 맹주 4명에게 직접 받은 피해 36,649'),loss);
  await shot('loss');
  await tap('[data-edit]');
  const board=()=>ev(()=>{
    const o=document.querySelector('.fv-home:not(.ghost)');
    const cells=[...o.querySelectorAll('.fv-scout span')];
    return [cells.map(e=>e.dataset.hit||'-').join('/'),o.querySelector('.fv-finisher')?.textContent,
      cells.every(e=>e.scrollWidth<=e.clientWidth && e.scrollHeight<=e.clientHeight),
      o.querySelector('[data-slot="12"]').getAttribute('aria-pressed')];
  });
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});
    await ev(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const [by,finisher,fits,picked]=await board();
    check(by==='5,264/9,161/3,699/18,525/-' && finisher==='3대' && fits && picked==='true',
      width+' · 결정타와 가장 큰 피해 구분 '+by+' '+finisher+' '+fits+' '+picked);
    await shot('board'+width);
  }
  await tap('[data-slot="10"]');
  check(await start('[data-fv=test]')==='1,3,5,10,9','4대만 뒷줄 왼쪽으로');
  await until(355);
  check(!(await cue())[0],'이전 탈락 시각 전에는 숨김');
  await until(393);
  const [hint,who,inside]=await cue();
  check(hint.includes('4대 생존 · 공격한 맹주 4명 → 1명') && who==='4대' && inside,hint+' '+who);
  await shot('saved');
  await until(450);
  check(!(await cue())[0] && !(await cue())[1],'다음 지휘 전에 해제');
  const win=await end();
  check(win.includes('패배 → 승리 · 4대 이동') && win.includes('4명 → 1명') && win.includes('36,649 → 4,679'),win);
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'체험전 기록은 메모리에만');
  await shot('won');
  await tap('[data-edit]');
  check(!await p.locator('.fv-home:not(.ghost) [data-hit]').count(),'이긴 뒤에는 지난 패배 자료 해제');
};
