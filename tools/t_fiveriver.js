// 같은 연습 상대에게 다시 도전하고 진형을 바꾼다. 실시간은 t_fivelive, 공개는 t_fivehall에서 검사한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, ev=(fn,arg)=>p.evaluate(fn,arg);
  const tap=sel=>p.locator('.ov:not(.ghost) '+sel).last().tap({timeout:5000});
  const ready=async()=>{
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle);
    return ev(()=>{
      window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      const initial=window.fiveStarts.get(b);
      if(!initial || initial[5]!==0)throw Error('전투 시작 틱 누락');
      return initial;
    });
  };
  // 8.9.0: 필살기가 영웅마다 새로 지어져(sk2) 이 대진들의 승패가 달라졌다. 이기는 판이어야 이어지는 흐름(다음 상대, 승리 기록)은
  //   win 을 주어 상대의 체력을 1 로 낮춰 본다. 지는 두 판과 화면의 흐름은 그대로 본다. 승패를 다시 못 박으려면 새 필살기로 대진을 골라야 한다.
  const finish=async(grade=1,win=false)=>{
    // 화면에서 입력한 지휘는 그대로 두고 남은 시간에는 같은 선택을 반복한다.
    await ev(([order,win])=>{
      if(win)b.B.forEach(u=>{if(!u.dead)u.hp=1;});
      while(!b.done){
        if(b.tick%200===80){b.guard('ally',order);b.guard('enemy',1);}
        b.step();
      }
    },[grade,win]);
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-report'));
  };
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    // 해시에 현재 틱도 들어간다. 탭 응답을 기다리는 동안 전투가 진행돼도 두 판의 0틱을 대조한다.
    const create=DS.fiveBattle;
    window.fiveStarts=new WeakMap();
    DS.fiveBattle=function(...args){
      const battle=create(...args);
      if(battle)fiveStarts.set(battle,[battle.hash(),battle.A.length,battle.B.length,
        battle.A.map(u=>u.slot),battle.B.map(u=>u.name),battle.tick]);
      return battle;
    };
    DS.G.quiet=true;DS.hallMock(window.db5={me:'river5',docs:{}});DS.hallOpen();
  });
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
  await p.waitForFunction(()=>{
    const key=document.querySelector('.fv-pad button.hit[data-order="4"]');
    if(!key)return false;
    key.click();return true;
  });
  await p.waitForFunction(()=>b.tick>=88);
  check(await ev(()=>b.queued('ally') && !b.active('ally') && document.querySelector('.fv-show .fv-clash div[data-phase="wait"] b')?.textContent==='우리 엇박 대기' &&
    document.querySelector('.fv-show .fv-clash div small').textContent.endsWith('초 뒤 돌파')),'엇박 대기');
  await shot('delayed');
  await p.waitForFunction(()=>b.tick>=134);
  check(await ev(()=>b.active('ally')?.grade===3),'패링 시간 뒤 돌파');
  await finish();
  const prev=await ev(()=>{
    const fallen=b.A.filter(u=>u.dead).sort((a,b)=>a.deadT-b.deadT)[0];
    const striker=b.B.find(u=>u.id===b.defeatedBy[fallen.id]);
    return {n:fallen.generation,slot:fallen.slot,hit:striker && [striker.generation,3-Math.floor(striker.slot/5),5-striker.slot%5],report:document.querySelector('.fv-review').innerText};
  });
  check(prev.report.includes('→')&&prev.report.includes('먼저 쓰러졌어요'),'직전 판과 비교 및 첫 탈락 표시');
  check(prev.report.includes('처음 달라진 지휘 · 4초')&&prev.report.includes('이번 판　엇박 돌파')&&
    await ev(()=>document.querySelector('.fv-turn').textContent.includes(Math.round(b.stats.ally.extra).toLocaleString('ko-KR')+' 추가 피해')),'엇박 대기 뒤의 실제 피해를 엇박으로 기록');
  await shot('compare');await tap('[data-edit]');
  check(await ev(()=>+document.querySelector('[data-slot][aria-pressed=true]').dataset.slot)===prev.slot,'첫 탈락 맹주 자동 선택');
  check(await ev(hit=>{
    const m=document.querySelector('.fv-finisher');
    return !!(hit && m && m.textContent===hit[0]+'대' && +m.style.gridRowStart===hit[1] && +m.style.gridColumnStart===hit[2]);
  },prev.hit),'결정타를 날린 상대의 출발 위치를 앞뒤와 좌우 모두 돌려서 표시');
  await shot('adjust');
  const free=await ev(()=>document.querySelector('[data-slot]:not(.fv-taken)').dataset.slot);
  await tap('[data-slot="'+free+'"]');
  check(await ev(x=>document.querySelector('[data-slot="'+x+'"]').textContent,free)===prev.n+'대','한 번 눌러 이동');
  await tap('[data-fv=test]');await ready();await finish();
  check(await ev(n=>document.querySelector('.fv-review').innerText.includes(n+'대 생존'),prev.n),'수정 뒤 같은 상대에게 생존 시간 비교');
  // 8.9.0: 숫자는 필살기에 따라 달라지므로 못 박지 않는다. 화면에 보이는 두 시간의 차이와 「더 버팀 · 일찍 탈락」의 초가 0.1초까지 맞는지 본다.
  const span=await ev(()=>{
    const t=document.querySelector('.fv-review').textContent, m=/([\d.]+)초 → ([\d.]+)초/.exec(t), d=/([\d.]+)초 (더 버팀|일찍 탈락)/.exec(t);
    return m && d ? [+m[1],+m[2],+d[1],d[2],b.win] : [t,b.win];
  });
  console.log('자리 바꾸기 전후',JSON.stringify(span));
  check(span.length===5 && Math.abs(Math.abs(span[1]-span[0])-span[2])<0.001 && (span[1]>span[0])===(span[3]==='더 버팀'),'표시된 두 시간과 그 차이가 맞는다 '+JSON.stringify(span));
  check(span[1]>span[0],'첫 탈락자 자리를 바꾸니 더 오래 버틴다');
  // 이긴 기록이 남는 흐름은 같은 상대에게 한 번 더 도전해 (상대 체력을 낮춰) 본다.
  await tap('[data-retry]');await ready();await finish(1,true);
  check(await ev(()=>b.win==='ally'),'다시 도전해 포격대전 승리');
  await shot('comeback');await tap('[data-edit]');
  check(await ev(()=>document.querySelector('[data-drill="2"]').getAttribute('aria-pressed')==='true'),'진형 수정 후 선택한 상대 유지');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('1 / 3')),'포격대전 역전도 기록');
  // 승리 기록은 창을 닫을 때까지만 남는다. 앞의 역전승과 세 상대 연전은 새 창으로 분리한다.
  await ev(()=>{DS.ui.closeAll();DS.hallOpen();});await tap('[data-hl=five]');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('0 / 3')),'새 연전에서 초기화');
  await tap('[data-drill="0"]');
  for(const [key,slots] of [['left','0,1,5,10,11'],['wide','0,2,4,10,14'],['auto','0,2,7,11,13']]){
    await tap('[data-fv="'+key+'"]');
    check(await ev(()=>Array.from(document.querySelectorAll('.fv-taken')).map(b=>b.dataset.slot).join())===slots,'배치 '+key);
  }
  await tap('[data-fv=test]');
  const changed=await ready();
  check(changed[3].join()!==start[3].join() && changed[4].join()!==start[4].join(),'추천 배치와 돌격대');
  await finish(1,true);
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다음 상대'),'진형을 바꿔 이기면 다음 상대 열림');
  check(!await p.locator('.fv-review').count(),'상대가 달라지면 비교를 지운다');
  await shot('win');await tap('[data-retry]');await ready();
  check(await ev(()=>document.querySelector('.fv-fight:not(.ghost) header b').textContent.includes('수비대')),'아직 이기지 않은 상대와 연전');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('1 / 3')),'승리한 상대만 표시');
  await finish(3,true);
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다음 상대'),'수비대를 돌파');
  await tap('[data-retry]');await ready();await finish(2,true);
  check(await ev(()=>b.win==='ally' && document.querySelector('[data-retry]').textContent==='다시 도전'),'마지막 상대를 패링으로 이기면 연전 종료');
  await p.locator('.fv-fight:not(.ghost) [data-close]').tap({timeout:5000});
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('3 / 3')&&!DS.G.save.five&&!Object.keys(db5.docs).length),'연습 승리는 이 창에만 기록');
  await tap('[data-fv=tactics]');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('0 / 3')),'상대 지휘를 켜면 승리 수 분리');
  await tap('[data-drill="1"]');await tap('[data-fv=test]');await ready();
  await p.waitForFunction(()=>document.querySelector('.fv-pad p').textContent.includes('상대 패링 예정'));
  check(await ev(()=>b.tick<80),'지휘 전에 상대 패링 예고');
  await p.waitForFunction(()=>b.tick>=82);
  check(await ev(()=>b.active('enemy')?.grade===2),'연습 상대가 실제로 패링');
  await p.locator('.fv-fight:not(.ghost) header [data-close]').tap({timeout:5000});
  await tap('[data-fv=tactics]');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('3 / 3')),'처음의 연습 기록 보존');
};
