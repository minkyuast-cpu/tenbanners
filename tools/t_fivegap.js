// 포격대 1016. 첫 지휘 직후에는 모두 5:5, 이후 양쪽이 방어하면 24초에 차이가 난다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,parry,end}=require('./fiveplay')(p);
  const fight='.fv-fight:not(.ghost)', panel=fight+' .fv-trials';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'drill',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await tap('[data-fv=tactics]');
  const saved=()=>ev(()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]));
  const initial=await saved();
  await start('[data-fv=test]');await until(44);await parry();await end();
  check(await ev(()=>b.hash()===2603201934) && !await p.$(panel),'첫 판 패링');
  await start('[data-retry]');await until(44);
  const drive=grade=>p.waitForFunction(g=>{
    const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="'+g+'"]');
    if(!k)return false;
    k.click();return true;
  },grade);
  await drive(3);
  await end();
  check(await ev(()=>b.hash()===2188603903),'첫 지휘만 돌파로 바꿔 승리');
  const scores=()=>p.$eval(panel,e=>[e.firstElementChild.textContent,...Array.from(e.children).slice(1).map(k=>k.lastElementChild.textContent)]);
  const [label,...row]=await scores();
  check(label.includes('14초 생존') && label.includes('모두 5 : 5') && label.includes('24초 생존') &&
    row.join()==='미기록,2 : 4,5 : 3,미기록','실제 차이가 난 시각 '+label+' '+row);
  check(await p.$eval(fight+' [data-retry]',e=>e.textContent==='다음 상대'),'승리 후 다음 상대 유지');
  check(await p.$eval(fight+' [data-trial]',e=>e.innerText.includes('자동 방어 / 엇박 돌파')),'누르지 않아도 되는 방어와 미기록 수 구분');
  for(const [width,height] of [[320,640],[390,844],[844,390]]){
    await p.setViewportSize({width,height});await L.sleep(300);
    await p.locator(panel).scrollIntoViewIfNeeded();
    check(await p.$eval(panel,e=>{
      const key=e.nextElementSibling, rect=key.getBoundingClientRect();
      return key.hasAttribute('data-trial') && rect.height>=44 && rect.left>=0 && rect.right<=innerWidth+1 &&
        [e,key,...e.children].every(k=>k.scrollWidth<=k.clientWidth+1);
    }),'지휘 비교와 복귀 버튼 폭 '+width);
    await shot('gap'+width);
  }
  await p.setViewportSize({width:320,height:640});await L.sleep(300);
  check(await start('[data-trial]')==='1,3,5,12,9','승리한 바로 그 대진');
  await end();
  check(await ev(()=>b.hash()===2085064990),'포격대 기본 방어 판정');
  const third=await scores();
  check(third.slice(1).join()==='1 : 4,2 : 4,5 : 3,미기록' && !await p.$(fight+' [data-trial]'),'승리 뒤에도 세 수가 이어짐 '+third);
  await start('[data-retry]');await until(44);await drive(4);await until(245);await parry();await end();
  const mixed=await scores();
  check(mixed[0].includes('14초 지휘가 달라 이후 비교 제외') && !mixed[0].includes('24초') && mixed.slice(1).join()==='5 : 5,5 : 5,5 : 5,5 : 5','두 번째 지휘가 다르면 첫 시점까지만 비교 '+mixed);
  // 수비대 917은 두 번째 확인 때에도 5대4로 같고, 세 번째 확인 때에야 차이가 난다.
  await tap('footer [data-close]');await L.sleep(410);await tap('[data-drill="1"]');
  await start('[data-fv=test]');await until(44);await parry();await end();
  check(await ev(()=>b.hash()===2263702204) && !await p.$(panel),'다른 대진에 기록을 넘기지 않음');
  await start('[data-retry]');await until(44);await drive(4);await end();
  const late=await scores();
  check(await ev(()=>b.hash()===4271343539) && late[0].includes('34초 생존') &&
    late.slice(1).join()==='미기록,2 : 2,미기록,4 : 2','두 시점이 같은 수비대의 세 번째 비교 '+late);
  await shot('late');
  check(await saved()===initial,'등록 진형과 기록, 점수, 모의 명단 유지');
};
