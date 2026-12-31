// 같은 연습 상대에게 다시 도전하고 진형을 바꾼다. 실시간은 t_fivelive, 공개는 t_fivehall에서 검사한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, ev=(fn,arg)=>p.evaluate(fn,arg);
  const tap=sel=>p.locator('.ov:not(.ghost) '+sel).last().tap({timeout:5000});
  const ready=async()=>{
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle);
    return ev(()=>{
      window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      return [b.hash(),b.A.length,b.B.length,b.A.map(u=>u.slot),b.B.map(u=>u.name)];
    });
  };
  const finish=async(grade=1)=>{
    // 화면에서 입력한 지휘는 그대로 두고 남은 시간에는 같은 선택을 반복한다.
    await ev(order=>{
      while(!b.done){
        if(b.tick%200===80){b.guard('ally',order);b.guard('enemy',1);}
        b.step();
      }
    },grade);
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-report'));
  };
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db5={me:'river5',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');
  await p.setViewportSize({width:320,height:640});await L.sleep(460);
  await shot('drills');
  check(await p.locator('.fv-drills [data-drill]').count()===3,'첫 세대도 세 상대 중 선택');
  await tap('[data-drill="2"]');await tap('[data-fv=test]');
  const start=await ready();
  check(start[1]===5&&start[2]===5,'포격대 다섯 명');
  await p.waitForFunction(()=>{
    const key=document.querySelector('.fv-pad button.hit[data-order="3"]');
    if(!key)return false;
    key.click();return true;
  });
  await p.waitForFunction(()=>b.tick>=93);
  check(await ev(()=>b.active('ally')?.grade===3 && b.stats.ally.extra>0 && b.stats.ally.perfect===1),'돌파로 직접 피해 증가');
  await shot('drive');
  await p.waitForFunction(()=>b.tick>130);
  check(await ev(()=>!b.active('ally')&&!document.querySelector('.fv-strip [data-stance="3"]')),'2.5초 뒤 돌파 해제');
  await p.waitForFunction(()=>b.tick>=245);
  check(await ev(()=>document.querySelector('.fv-pad').style.getPropertyValue('--zone')!==(22*100/36+'%')),'두 번째 지휘의 다른 금빛 구간');
  await finish();await shot('report');
  check(await ev(()=>document.querySelector('.fv-score').innerText.includes(Math.round(b.stats.ally.extra).toLocaleString('ko-KR'))),'실제 추가 피해 표시');
  check(await ev(()=>b.win==='enemy' && document.querySelector('[data-retry]').textContent==='다시 도전'),'한 번의 돌파로 못 이긴 대진');
  await tap('[data-retry]');
  check(JSON.stringify(await ready())===JSON.stringify(start),'상대, 진형, 시작 순서까지 같은 재도전');
  await finish();
  await tap('[data-edit]');
  check(await ev(()=>document.querySelector('[data-drill="2"]').getAttribute('aria-pressed')==='true'),'진형 수정 후 선택한 상대 유지');
  await tap('[data-drill="0"]');
  for(const [key,slots] of [['left','0,1,5,10,11'],['wide','0,2,4,10,14'],['auto','0,2,7,11,13']]){
    await tap('[data-fv="'+key+'"]');
    check(await ev(()=>Array.from(document.querySelectorAll('.fv-taken')).map(b=>b.dataset.slot).join())===slots,'배치 '+key);
  }
  await tap('[data-fv=test]');
  const changed=await ready();
  check(changed[3].join()!==start[3].join() && changed[4].join()!==start[4].join(),'추천 배치와 돌격대');
  await finish();
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다음 상대'),'진형을 바꿔 이기면 다음 상대 열림');
  await shot('win');await tap('[data-retry]');await ready();
  check(await ev(()=>document.querySelector('.fv-fight:not(.ghost) header b').textContent.includes('수비대')),'아직 이기지 않은 상대와 연전');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('1 / 3')),'승리한 상대만 표시');
  await finish(3);
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다음 상대'),'수비대를 돌파');
  await tap('[data-retry]');await ready();await finish(2);
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다시 도전'),'마지막 상대를 패링으로 이기면 연전 종료');
  await p.locator('.fv-fight:not(.ghost) [data-close]').tap({timeout:5000});
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('3 / 3')&&!DS.G.save.five&&!Object.keys(db5.docs).length),'연습 승리는 이 창에만 기록');
};
