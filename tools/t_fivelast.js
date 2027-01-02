// 돌격대 812. 같은 두 맹주가 다시 남았을 때만 직전 판의 마지막 지휘를 떠올린다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,end,cue}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'trial',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');
  for(const key of ['left','mirror','tactics'])await tap('[data-fv='+key+']');
  const order=g=>p.waitForFunction(grade=>{
    const key=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="'+grade+'"]');
    if(!key)return false;
    key.click();return true;
  },g);
  const readable=()=>ev(()=>{
    const strips=[...document.querySelectorAll('.fv-fight:not(.ghost) .fv-strip.fv-solo')];
    return strips.length===2 && strips.every(s=>{
      const live=s.querySelector('span:not(.down)'), u=b.sim.byId[live.dataset.fighter];
      const hp=live.querySelector('strong'), charge=live.querySelector('small');
      return s.querySelectorAll('.down').length===4 && !u.dead &&
        live.getAttribute('aria-label').includes(hp.innerText) && hp.innerText==='체력 '+Math.ceil(100*u.hp/u.mhp)+'%' && hp.offsetWidth>0 &&
        (!u.ult || (charge.innerText==='필살 '+Math.floor(u.uc)+'%' && charge.offsetWidth>0)) &&
        live.scrollWidth<=live.clientWidth && s.scrollWidth<=s.clientWidth;
    });
  });
  const begin=async button=>{
    check(await start(button)==='4,3,14,13,9','집중 후 좌우 반전 유지');
    await order(4);
    await until(804);
    check(!(await cue())[0].includes('생존'),'상대가 둘 이상 남으면 맞대결 안내 없음');
    await until(826);
    check(await readable(),'각 진영의 마지막 한 명 체력과 충전량을 전투에서 읽기');
  };
  await begin('[data-fv=test]');
  check(!(await cue())[0],'첫 경기에는 이전 기록 없음');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(260);
    check(await readable() && await ev(()=>{
      const field=document.querySelector('.fv-fight:not(.ghost)');
      const frame=field.getBoundingClientRect(), pad=field.querySelector('.fv-pad').getBoundingClientRect();
      return frame.height>frame.width && pad.bottom<=frame.bottom+1;
    }),width+'폭 마지막 맹주와 세로 전장, 지휘 버튼');
  }
  const loss=await end();
  const left=await ev(()=>b.B.filter(u=>!u.dead).map(u=>[u.generation,Math.ceil(u.hp*100/u.mhp)]));
  check(left.length===1 && await ev(()=>b.win==='enemy'),'상대 한 명 생존');
  const [[g,hp]]=left;
  check(loss.includes('상대 '+g+'대 남은 체력 '+hp+'% · 44초 한 번 방어') && loss.includes('먼저 쓰러졌어요'),'마지막 지휘와 첫 탈락을 함께 복기');
  await shot('loss');
  const previous=await ev(()=>[b.hash(),b.stats.ally.extra,b.tick,b.win,...b.B.map(u=>u.hp)].join());
  check(await ev(()=>document.querySelector('[data-rewind]')?.textContent==='44초 다시 지휘마지막 맞대결방어 : 돌파'),'첫 탈락보다 마지막 맞대결 우선');
  await start('[data-rewind]');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.view.map);
  check(!await p.locator('.fv-fight:not(.ghost) .fv-exchange').count(),'44초부터 45.2초까지는 두 구간을 못 봤으므로 교전 합계 없음');
  check(await ev(()=>b.tick===800 && b.stats.ally.perfect===1),'4초 엇박 돌파를 재현하고 40초부터 재개');
  await until(826);
  check(await readable() && (await cue())[0].includes('지난 판 44초'),'되돌린 전장에서 맞대결 복기');
  const again=await end();
  check(previous===await ev(()=>[b.hash(),b.stats.ally.extra,b.tick,b.win,...b.B.map(u=>u.hp)].join()) &&
    again.includes('상대 '+g+'대 체력 '+hp+'% → '+hp+'%') && again.includes('패배 → 패배'),'지휘를 바꾸지 않으면 승패와 남은 체력까지 같음');
  await begin('[data-retry]');
  const [note,mark,inside]=await cue();
  check(note==='지난 판 44초 한 번 방어 · 상대 '+g+'대 '+hp+'% 생존' && !mark && inside,'지난 맞대결을 지휘 전에 표시');
  await shot('duel');
  await order(3);
  await until(881);
  check(!(await cue())[0],'지휘 직후 지난 판 안내 제거');
  const win=await end();
  check(win.includes('처음 달라진 지휘 · 44초') && win.includes('상대 '+g+'대 '+hp+'% → 탈락') && win.includes('패배 → 승리'),'44초 돌파 한 번으로 역전');
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'연습 기록과 상대 명단 분리');
  await shot('win');
  const table=()=>ev(()=>[...document.querySelectorAll('.fv-fight:not(.ghost) .fv-trials>div>div')].map(x=>x.textContent).join());
  const ours=await ev(()=>{const u=b.A.find(x=>!x.dead);return {hp:u.hp,mhp:u.mhp};});
  const winHP='우리 '+Math.ceil(100*ours.hp/ours.mhp)+'%', lossHP='상대 '+hp+'%';
  check(await table()===[lossHP,'미기록',winHP,'미기록'].join() && await ev(()=>{
    const panel=document.querySelector('.fv-fight:not(.ghost) .fv-trials');
    return panel.innerText.includes('44초 맞대결 · 우리 3대 : 상대 5대') &&
      !panel.innerText.includes('54초') && panel.querySelector('[aria-current]').textContent.startsWith('돌파');
  }),'다음 지휘 전에 끝난 맞대결은 실제 승자와 남은 체력으로 비교');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(260);
    check(await ev(()=>{
      const o=document.querySelector('.fv-fight:not(.ghost)'), key=o.querySelector('[data-trial]');
      return key && key.textContent.includes('44초 다시 지휘') && key.textContent.includes('패링 / 엇박 돌파') &&
        key.getBoundingClientRect().bottom<=o.querySelector('footer').getBoundingClientRect().top+1 &&
        [key,...o.querySelectorAll('.fv-trials div')].every(el=>el.scrollWidth<=el.clientWidth+1);
    }),width+'폭에서 맞대결 네 칸과 다시 지휘 버튼');
  }
  await start('[data-trial]');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.view.map);
  check(await ev(()=>b.tick===800 && b.stats.ally.perfect===1),'이긴 뒤에도 같은 맞대결로 돌아간다');
  await until(826);await order(2);await end();
  check(await table()===[lossHP,lossHP,winHP,'미기록'].join() && await ev(()=>b.win==='enemy'),'패링 패배 뒤에도 돌파 승리 기록 유지');
  await start('[data-rewind]');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.view.map);
  await until(826);await order(4);
  const late=await end();
  check(late.includes('이번 판　엇박 돌파 · 발동 전 종료') && !late.includes('엇박 돌파 0 추가 피해'),'엇박 대기 중 종료는 발동 후 추가 피해가 없었던 판과 구분');
  check(await table()===[lossHP,lossHP,winHP,lossHP].join() && await ev(()=>b.win==='enemy'),'네 수를 같은 맹주와 같은 상대 지휘로 비교');
  await shot('choices');

  // 수비대 917. 같은 상대 팀이라도 다른 맹주끼리의 잔여 체력을 증감으로 표시하지 않는다.
  await L.closeAll(p);await ev(()=>DS.hallOpen());
  await tap('[data-hl=five]');await tap('[data-drill="1"]');
  await start('[data-fv=test]');await order(3);
  const first=await end();
  check(!await table(),'다른 상대와는 비교하지 않음');
  check(first.includes('상대 3대 남은 체력'),'수비대 첫 생존자');
  await tap('[data-edit]');await tap('[data-fv=auto]');
  await start('[data-fv=test]');await order(3);
  await until(826);
  check(await readable() && !(await cue())[0].includes('상대 3대'),'다른 두 맹주에게 지난 맞대결 안내 없음');
  const changed=await end();
  check(changed.includes('상대 5대 남은 체력') && !changed.includes('% → '),'상대가 바뀌면 체력 비교 생략');

  await tap('[data-edit]');
  for(const k of ['wide','mirror','tactics'])await tap('[data-fv='+k+']');
  const leftHP=()=>ev(()=>{
    const rival=b.B.filter(u=>!u.dead);
    return rival.length===1 && Math.ceil(rival[0].hp*100/rival[0].mhp);
  });
  await start('[data-fv=test]');await order(2);await end();
  const before=await leftHP();
  await start('[data-retry]');await order(4);
  const repeat=await end(), after=await leftHP();
  check(before && after && repeat.includes('상대 5대 체력 '+before+'% → '+after+'%'),'같은 생존자의 두 판 체력');
  check(await ev(()=>{
    const row=document.querySelector('.fv-fight:not(.ghost) .fv-review>div:not(.fv-turn)');
    return row && row.scrollWidth<=row.clientWidth && row.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(row).lineHeight));
  }),'320폭에서 체력 비교와 마지막 지휘 한 줄');
  await shot('repeat');
};
