// 지휘 판정 직전까지 전투만 진행하고, 실제 입력과 판정은 화면에 맡긴다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, ev=(f,x)=>p.evaluate(f,x);
  const tap=sel=>p.locator('.ov:not(.ghost) '+sel).last().tap({timeout:5500});
  const start=async(sel='[data-fv=test]')=>{
    await tap(sel);
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>=6);
    return ev(()=>{
      window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      return b.A.map(u=>u.slot).join();
    });
  };
  const note=()=>ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-pad p').textContent);
  const first=async grade=>{
    if(grade!==1)await p.waitForFunction(g=>{
      const btn=document.querySelector('.fv-fight:not(.ghost) .fv-pad button.'+(g?'hit':'ready')+'[data-order="'+(g||2)+'"]');
      if(!btn)return false;
      btn.click();return true;
    },grade);
    await p.waitForFunction(()=>b.tick>80);
    return ev(()=>{
      while(!b.done && b.tick<186)b.step();
      return b.stats.ally;
    });
  };
  const end=async()=>{
    await ev(async()=>{
      while(!b.done){
        if(b.tick%200!==80){b.step();continue;}
        const t=b.tick;
        while(b.tick===t)await new Promise(requestAnimationFrame);
      }
    });
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    return ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-review')?.innerText||'');
  };
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.drillDB={me:'rematch',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=wide]');await tap('[data-fv=tactics]');
  // 8.9.0: 위인의 필살기가 새로 지어져(sk2) 이 대진의 승패가 달라졌다. 분산 진형으로 돌격대(상대 지휘 켬)와 싸우면
  //   돌파 승 · 패링 승 · 엇박 돌파 패 · 한 번 방어 패 · 실패 패. 그래서 첫 판은 돌파 대신 엇박 돌파로 지고, 패링으로 뒤집는다.
  const wide=await start(), drive=await first(4);
  check(drive.extra===7947 && drive.perfect===1,'돌격대와 첫 엇박 돌파 '+JSON.stringify(drive));
  const lost=await end();
  check(lost.includes('결정타 · 상대 5대'),'실제 첫 탈락의 결정타 '+JSON.stringify(lost));
  check(await ev(()=>b.win==='enemy'),'상대의 돌파에 엇박 돌파로 맞서면 패배');
  check(await start('[data-retry]')===wide,'분산 진형 그대로 재도전');
  check((await note()).includes('지난 판 엇박 돌파 +7,947')&&(await note()).includes('상대 돌파 예정'),'내 지난 실적과 상대 예고 '+await note());
  await shot('recall');
  const parry=await first(2);
  check(parry.blocked===21908 && parry.perfect===1,'돌파에 패링으로 맞서기');
  let text=await end();
  check(text.includes('패배 → 승리')&&text.includes('같은 진형')&&text.includes('4초')&&
    text.includes('엇박 돌파 7,947 추가 피해')&&text.includes('패링 21,908 막음'),'처음 달라진 지휘와 두 실적 '+JSON.stringify(text));
  await shot('parry');
  await tap('[data-edit]');await tap('[data-slot="0"]');await tap('[data-slot="1"]');
  check(await ev(()=>document.querySelector('[data-was="5"]').dataset.slot==='0'),'이전 자리 표시');
  await shot('move');await tap('[data-fv=restore]');
  check(await ev(()=>!document.querySelector('[data-was], [data-fv=restore]')),'이전 배치 복원');
  check(await start()===wide,'되돌린 진형 일치');
  const miss=await first(0);
  check(!miss.blocked&&!miss.perfect,'너무 일찍 누른 지휘는 방어 효과 없음');
  await end();
  check(await ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    return /^4초 지휘 · 패링 [0-9.]+초 빠름$/.test(field.querySelector('.fv-slip')?.textContent) &&
      !field.querySelector('[data-rewind]') && field.querySelector('[data-retry]').textContent==='다시 도전';
  }),'4초 실수는 간격만 알리고 처음부터 다시 싸우는 단추를 중복하지 않음');
  await tap('[data-edit]');await start();
  check((await note()).includes('지난 판 지휘 실패'),'실패를 방어로 바꾸지 않음');
  await first(1);text=await end();
  check(text.includes('지휘 실패') && text.includes('이번 판　한 번 방어'),'입력 없는 방어와 실패 구분');
  await tap('[data-edit]');await tap('[data-drill="2"]');await start();
  check(!(await note()).includes('지난 판') && (await note()).includes('상대 엇박 돌파 예정'),'새 상대의 작전만 표시');
  check(await ev(()=>!DS.G.save.five&&!Object.keys(drillDB.docs).length),'체험전 편성 및 지휘 저장 없음');
};
