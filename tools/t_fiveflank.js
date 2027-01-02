// 돌격대 812, 상대 돌파. 같은 자동 방어로 2대만 옮겨 첫 지휘 때의 포위를 비교한다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,end}=require('./fiveplay')(p), check=L.assert;
  const play='[data-fv=test]', period='[data-fv=period]';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'flank',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  check(await start(play)==='1,3,5,12,9','2대 앞줄 4칸');
  const loss=await end();
  check(loss.includes('4초 지휘 뒤 2.5초간') && loss.includes('12,402') &&
    loss.includes('18.9초 탈락 전 2.5초간') && loss.includes('상대 맹주 3명에게 직접 받은 피해 15,966') &&
    loss.includes('최다 피해 1대 7,676'),'지휘 뒤 고비와 탈락 직전의 공격자를 구분');
  await shot('before-fall');
  check(await ev(()=>b.hash()===1897920733 && b.win==='enemy' && !document.querySelector('.fv-pair')),'첫 판 패배, 비교 없음');
  await tap('[data-edit]');
  const top=()=>ev(()=>document.querySelector('.fv-home:not(.ghost) [data-slot="3"]').getBoundingClientRect().top);
  await L.sleep(360);
  const y=await top();
  await tap(period);
  check(await ev(()=>{
    const row=document.querySelector('.fv-glance'), map=row.querySelector('.fv-closeup');
    return map.textContent==='상대 진영붙은 적 3명' && row.innerText.includes('4명에게 21,706 받음') &&
      [...map.querySelectorAll('svg path[transform]')].map(e=>e.getAttribute('transform')).join()===
      'translate(17.5 10.5),translate(10.5 17.5),translate(24.5 17.5),translate(24.5 24.5)' && row.scrollWidth<=row.clientWidth;
  }) && await top()===y,'상하좌우에 남은 3명과 누적 공격자 4명 구분, 출발 칸 고정');
  await shot('corner');
  await tap(period);
  check(!await p.locator('.fv-closeup').count() && await top()===y,'탈락 직전 기록과 분리');
  await tap('[data-slot="7"]');
  check(await start(play)==='1,7,5,12,9','2대 가운데 3칸으로만 이동');
  const report=await end();
  check(report.includes('패배 → 승리') && report.includes('4명 · 21,706 → 2명 · 8,952') &&
    await ev(()=>b.hash()===1707839775 && b.win==='ally'),'같은 지휘와 전투 판정');
  for(const [width,height] of [[320,640],[390,844],[844,390]]){
    await p.setViewportSize({width,height});await L.sleep(350);
    check(await ev(()=>{
      const pair=document.querySelector('.fv-fight:not(.ghost) .fv-pair');
      const list=[...pair.querySelectorAll('.fv-closeup')];
      return pair.scrollWidth<=pair.clientWidth && pair.querySelectorAll('svg').length===2 &&
        list[0].textContent==='상대 진영붙은 적 3명' && list[1].textContent==='왼쪽 여울붙은 적 1명' &&
        list[0].getBoundingClientRect().right<=list[1].getBoundingClientRect().left;
    }),width+' · 상대 진영과 왼쪽 여울 비교');
    await shot('pair'+width);
  }
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'기기와 공개 기록에 쓰지 않음');
};
