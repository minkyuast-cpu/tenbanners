// 돌격대 812. 연달아 지고 동료를 다시 고를 때 어느 판의 지휘와 배치를 쓰는지 확인한다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,end,parry}=require('./fiveplay')(p),check=L.assert;
  const repeat='[data-fv=repeat]',slot=i=>tap('[data-slot="'+i+'"]');
  const field='.fv-fight:not(.ghost) ', home='.fv-home:not(.ghost) ';
  const selected=()=>p.$eval(home+'[data-slot][aria-pressed=true]',k=>k.dataset.slot);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;DS.hallMock(window.db={me:'me',docs:{}});DS.hallOpen();
    window.snap=()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]);
    window.base=snap();
  });
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  await start('[data-fv=test]');await until(242);
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="4"]');
    if(k){k.click();return true;}
  });
  await end();
  check(await ev(()=>b.hash()===713723034 && b.win==='enemy'),'2대가 먼저 쓰러진 첫 판');
  await tap('[data-edit]');await slot(5);
  check(await start(repeat)==='1,5,3,12,9','2대와 3대 교환');
  await until(28);await shot('pair');
  await until(245);
  check(await p.$eval(field+'.fv-pad p',n=>n.innerText.includes('엇박 돌파 재생') &&
    n.clientHeight<parseFloat(getComputedStyle(n).lineHeight)*2),'자동으로 이어지는 엇박 예고');
  // 이번 수를 다르게 둬야 복원 뒤 어느 판의 지휘를 쓰는지 구별할 수 있다.
  await parry();await end();
  check(await ev(()=>b.hash()===2904592006 && b.win==='enemy'),'14초를 패링으로 바꿔 다시 패배');
  check(await p.$eval(field+'.fv-switch',n=>n.innerText.includes('상대 3·4대의 공격') &&
    n.innerText.includes('우리 2대 → 3대')),'두 판 모두 한 사람만 때린 상대의 표적 이동');
  await shot('loss');
  await tap('[data-lineup]');
  check(await selected()==='3','교환 전 첫 탈락자 2대 선택');
  await slot(1);
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(290);
    check(await p.$eval(home+repeat,k=>{
      const r=k.getBoundingClientRect();
      return k.firstChild.innerText==='2대 ↔ 1대' && k.innerText.includes('교환 전 지휘') &&
        r.height>=44 && r.left>=0 && r.right<=innerWidth+1 && k.clientHeight>=k.scrollHeight-1;
    }),width+' · 첫 판과 비교할 두 사람, 같은 지휘 선택');
  }
  check(await p.$eval(home+'[role=status]',n=>n.innerText.includes('재대결을 누르면 교환 전 지휘')),'일반 출전과 재대결 안내 구별');
  await shot('other');
  await tap('[data-fv=restore]');await slot(3);await slot(9);
  check(await start(repeat)==='1,9,5,12,3','다른 동료로 바꾸기');
  await until(100);
  await p.locator(field+'[data-close]').tap();
  await tap('[data-fv=restore]');await slot(3);await slot(1);
  check(await start(repeat)==='3,1,5,12,9','도중에 나가도 기준 배치 보존');
  await until(282);check(await ev(()=>!!b.queued('ally')),'원래 14초 엇박 재생');
  await end();
  check(await ev(()=>b.hash()===451317198 && b.win==='ally' && b.A.filter(u=>!u.dead).length===1 &&
    snap()===base),'2대와 1대를 바꿔 한 명 생존, 세대·점수·공개 명단 보존');
  check(await p.$eval(field+'.fv-sides',n=>n.innerText.includes('교환 전') &&
    n.innerText.includes('21,706') && n.innerText.includes('27,038') && !n.innerText.includes('3,724')),
    '교환 전의 실제 피해와 비교');
  await shot('win');await tap('[data-edit]');
  check(!await p.$(home+repeat) && !await p.$(home+'.fv-history'),'승리 뒤 비교 제안 해제');
};
