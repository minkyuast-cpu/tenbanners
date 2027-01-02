// 포격대 1016. 같은 경기의 14초 지휘에서 금빛을 한 칸 놓친 뒤 그 지휘만 고친다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,end,cue}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'clock',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await tap('[data-fv=tactics]');
  const same=await start('[data-fv=test]');
  const snapshot=async()=>{
    await until(245);
    return ev(()=>{
      while(b.tick<255)b.step();
      return [b.tick,b.hash(),b.stats.ally.blocked,...b.A.map(u=>u.hp),...b.B.map(u=>u.hp)].join();
    });
  };
  const before=await snapshot();
  await ev(()=>{
    while(b.tick<271)b.step();
    document.querySelector('.fv-fight:not(.ghost) [data-order="4"]').click();
  });
  check((await cue())[3]==='한 번 방어 준비 · 금빛보다 늦었어요','금빛 직후의 엇박은 한 번 방어');
  const feedback=()=>ev(()=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad'), key=pad.querySelector('.fv-offset');
    return key && key.dataset.order==='4' && key.lastChild.textContent==='0.05초 늦음' &&
      key.scrollWidth<=key.clientWidth+1 && !pad.querySelector('.chosen') && pad.querySelectorAll('.fv-offset').length===1;
  });
  check(await feedback(),'누른 엇박에만 마지막 유효 틱과의 간격 표시');
  await until(282);
  check(await feedback() && await ev(()=>document.querySelector('.fv-clash b').textContent.includes('한 번 방어')),'실제 방어 판정과 늦은 입력 분리');
  await shot('late');
  await until(350);
  check(await ev(()=>!document.querySelector('.fv-offset') && document.querySelector('.fv-pad [data-order="4"] small').textContent==='2.5초 뒤 돌파'),'교전 뒤 원래 설명 복원');
  await end();
  const retry='.fv-fight:not(.ghost) [data-rewind]';
  check(await ev(sel=>{
    const key=document.querySelector(sel);
    return b.hash()===2085064990 && b.win==='enemy' && key.textContent==='14초 다시 지휘엇박 돌파 0.05초 늦음방어 : 방어' &&
      key.scrollWidth<=key.clientWidth && key.offsetHeight>=44;
  },retry),'320폭에서 지난 입력과 마지막 금빛 간격');
  await shot('missed');
  check(await start('[data-rewind]')===same,'진형 유지');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-exchange'));
  check(await ev(()=>b.tick===200 && b.hash()===1378641559),'10초 시점에서 시작');
  check(await snapshot()===before,'앞선 피격과 양쪽 맹주, 지휘 판정 일치');
  check(await ev(()=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad.fv-prior.open');
    return pad && pad.style.getPropertyValue('--prior')==='75%';
  }),'지난 입력은 36칸 중 27칸 위치');
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) .fv-pad button.hit[data-order="4"]');
    if(!k)return false;
    k.click();return true;
  });
  check(!await p.locator('.fv-offset').count(),'금빛에 성공하면 오차 없음');
  const win=await end();
  check(await ev(()=>b.hash()===1493930797 && b.win==='ally') && win.includes('처음 달라진 지휘 · 14초') &&
    win.includes('18.9~24초에 준 피해 9,538'),'처음부터 엇박 돌파로 이긴 판과 결과 및 4대의 추가 활약 일치');
  check(!await p.locator(retry).count() && await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'승리 시 재지휘 없음 · 저장과 공개 문서 분리');
  await shot('rally');

  // 공격이 닿지 않은 채 한 번 방어가 끝나는 때와 마지막 지휘 뒤의 시간만 분리해서 본다.
  await L.closeAll(p);
  await ev(()=>{
    const s=DS.newSave('연습','inf');
    DS.wiStart(s,'inf',()=>.13);
    const team=[{g:1,p:1,c:DS.hallSnap(s,'h')}];
    window.b=DS.fiveField(team,team,{foe:'연습',seed:1016,plan:4,practice:true}).battle;
    b.A[0].busy=b.B[0].busy=100;
  });
  await p.waitForFunction(()=>b.tick>0);
  await until(552);
  check(await ev(()=>{
    const [us,foe]=document.querySelectorAll('.fv-show .fv-clash div');
    return !b.active('ally') && b.active('enemy')?.grade===3 && us.textContent==='우리 한 번 방어 종료0 막음' &&
      foe.firstChild.textContent==='상대 엇박 돌파' && foe.dataset.phase==='strike';
  }),'엇박 돌파 중 쓰지 못한 방어 만료');
  await until(1783);
  check((await cue())[3].includes('마지막 지휘 끝') && await ev(()=>
    !b.done && document.querySelector('.fv-fight:not(.ghost) .fv-pad i em').style.width==='0%'),
    '시간 종료 직전에 없는 다음 지휘를 예고하지 않음');
};
