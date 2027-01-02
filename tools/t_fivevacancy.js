// 812 돌격대. 먼저 쓰러진 2대만 빈칸으로 옮기고 지휘를 고정한다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,end}=require('./fiveplay')(p),check=L.assert;
  const home='.fv-home:not(.ghost) ', field='.fv-fight:not(.ghost) ';
  const slot=i=>tap('[data-slot="'+i+'"]'),repeat='[data-fv=repeat]';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;DS.hallMock(window.db={me:'home',docs:{}});DS.hallOpen();
    window.snap=()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]);
    window.base=snap();
  });
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  await start('[data-fv=test]');await until(242);
  await p.waitForFunction(()=>{
    const key=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="4"]');
    if(!key)return false;
    key.click();return true;
  });
  await end();
  check(await ev(()=>b.hash()===713723034 && b.win==='enemy'),'14초 엇박, 2대가 먼저 탈락');
  await tap('[data-edit]');
  check(await p.$eval(home+'[role=status]',k=>k.innerText.includes('빈칸') &&
    k.clientWidth+1>=k.scrollWidth),'빈칸 안내');
  await slot(3);await slot(1);await slot(0);
  check(!await p.$(home+repeat),'다른 맹주의 이동에는 지휘 재생 없음');
  await tap('[data-fv=restore]');await slot(3);await slot(4);
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(320);
    check(await p.$eval(home+repeat,k=>{
      const r=k.getBoundingClientRect();
      return k.innerText.includes('2대 · 앞줄 5칸') && k.innerText.includes('지난 지휘') &&
        r.left>=0 && r.right<=innerWidth+1 && r.height>=44 && r.bottom<=innerHeight+1 &&
        k.scrollWidth<=k.clientWidth+1 && k.scrollHeight<=k.clientHeight+1;
    }),width+' 재대결 버튼');
  }
  await shot('front');
  check(await start(repeat)==='1,4,5,12,9','앞줄 끝으로 이동');
  await until(40);
  await p.waitForFunction(()=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad');
    if(!pad.querySelector('p').innerText.includes('누르면 방어'))return false;
    pad.querySelector('[data-order="2"]').click();
    return pad.querySelector('p').innerText.includes('재생 종료') && pad.innerText.includes('한 번 방어');
  });
  await until(285);
  check(await ev(()=>!b.queued('ally')),'직접 지휘하면 이후 14초 엇박도 재생하지 않음');
  await p.locator(field+'[data-close]').tap();
  await start(repeat);await until(108);
  check(await p.$$eval(field+'.fv-follow',a=>a.length===1 && a[0].dataset.fighter===b.A[1].id),'2대만 따라가기');
  await until(242);
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-pad p').innerText.includes('누르면 실패 · 엇박 돌파 재생'));
  await until(285);
  check(await ev(()=>!!b.queued('ally')),'직접 누르지 않으면 엇박 돌파 예약');
  await end();
  check(await ev(()=>b.hash()===2400459742 && b.win==='enemy'),'같은 지휘, 34.9초 패배');
  await tap('[data-lineup]');
  check(await p.$(home+'[data-slot="3"][aria-pressed=true]'),'이동 전 2대 다시 선택');
  await slot(11);
  check(await p.$eval(home+repeat,n=>n.innerText.includes('이동 전 지휘')),'처음 패배한 판에서 다시 시작');
  await shot('back');
  check(await start(repeat)==='1,11,5,12,9','뒷줄 둘째 칸으로 이동');
  const text=await end();
  check(await ev(()=>b.hash()===1894823933 && b.win==='ally' && b.A.filter(u=>!u.dead).length===3 &&
    snap()===base),'34초 승리, 세대·명단·개인전 점수 보존');
  check(text.includes('이동 전 패배 → 승리') && text.includes('21,706') &&
    text.includes('2,503') && text.includes('끝까지 생존'),'이동 전부터 2대의 피해와 생존 비교');
  await shot('win');
};
