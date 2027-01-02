// 돌격대 812. 진형과 상대 작전을 두고 첫 지휘만 바꿔 본다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, {ev,tap,start,parry,end,cue,until}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'trial',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');
  // 창이 올라오는 중에 자동 스크롤이 끼어들지 않도록, 다 열린 첫 화면의 좌표를 직접 누른다.
  await ev(async()=>{
    const sheet=document.querySelector('.fv-home:not(.ghost) .sheet');
    await Promise.all(sheet.getAnimations().map(a=>a.finished));
  });
  for(const key of ['wide','tactics']){
    const btn=p.locator('.fv-home:not(.ghost) [data-fv='+key+']');
    const r=await btn.boundingBox();
    await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
  }
  check(await ev(()=>document.querySelector('.fv-home:not(.ghost) .sr-scroll').scrollTop===0),'첫 화면에서 스크롤 없이 분산과 상대 지휘 선택');
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(300);
    const ok=await ev(()=>{
      const board=document.querySelector('.fv-home:not(.ghost) .fv-board');
      const cells=[...board.querySelectorAll('.fv-scout span')];
      return board.querySelector('.fv-preview').textContent==='돌격대 · 4초 돌파' &&
        cells.map(c=>c.textContent).join()==='1대 기병,2대 비병,3대 해병,4대 보병,5대 궁병' &&
        cells.map(c=>c.style.gridRowStart+'/'+c.style.gridColumnStart).join()==='3/5,3/1,2/3,2/4,1/2' &&
        cells.every(c=>c.scrollWidth<=c.clientWidth && c.scrollHeight<=c.clientHeight);
    });
    check(ok,width+'폭 상대 배치와 병과');
  }
  check(await ev(()=>{
    const panel=document.querySelector('.fv-home:not(.ghost) .sr-scroll'), rect=el=>el.getBoundingClientRect();
    return rect(panel.querySelector('.fv-layout')).top>=rect(panel).top &&
      rect(panel.querySelector('.fv-tactical')).bottom<=rect(panel).bottom;
  }),'320에서 배치와 상대 지휘를 한 화면에 표시');
  await shot('opening');
  for(const [i,plan] of [[1,'수비대 · 4초 패링'],[2,'포격대 · 4초 엇박 돌파'],[0,'돌격대 · 4초 돌파']]){
    await tap('[data-drill="'+i+'"]');
    check(await ev(()=>document.querySelector('.fv-preview').innerText)===plan,plan);
  }
  await tap('[data-fv=tactics]');
  check(await ev(()=>document.querySelector('.fv-preview').innerText)==='돌격대 · 4초 자동 방어','지휘 끔');
  await tap('[data-fv=tactics]');
  const battle='[data-fv=test]';
  const places=await start(battle);
  const phases=await ev(()=>new Promise(resolve=>{
    const field=document.querySelector('.fv-fight:not(.ghost)'), cells=field.querySelectorAll('.fv-strip:not(.foe) b');
    const pad=field.querySelector('.fv-pad'), note=pad.querySelector('p'), seen=[];
    function sample(){
      if(b.tick>=80){resolve(seen);return;}
      if(b.tick>=44)seen[b.tick-44]=[note.textContent,pad.querySelectorAll('button.hit').length,
        pad.classList.contains('fv-miss'),note.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(note).lineHeight)),
        Array.from(cells,c=>c.dataset.crowd||'-').join(),!!field.querySelector('.foe [data-crowd]')];
      requestAnimationFrame(sample);
    }
    sample();
  }));
  const found=new Set();
  phases.forEach((s,i)=>{
    if(!s)return;
    const gold=i>=22 && i<30, miss=i<13 || i>=35;
    const expected=gold?'지금 지휘!':!miss?(i<22?'지금은 한 번 방어':'금빛 지남 · 한 번 방어'):i<13?'금빛까지 기다려요':'늦었어요';
    check(!s[5] && (!gold || s[4]==='2,3,-,-,-'),'피격 표시 '+i+'칸 '+s);
    found.add(expected);
    check(s[0]===expected+' · 상대 돌파 예정' && s[1]===(gold?3:0) && s[2]===miss && s[3],i+'칸 '+s);
  });
  for(const action of ['금빛까지 기다려요','지금은 한 번 방어','지금 지휘!','금빛 지남 · 한 번 방어'])check(found.has(action),action);
  await p.waitForFunction(()=>b.tick>=103);
  check(!await p.locator('.fv-strip [data-crowd]').count(),'지휘 뒤 집중 표시 해제');
  check(await ev(()=>{
    const [us,foe]=document.querySelectorAll('.fv-show .fv-clash div');
    return us.textContent==='우리 한 번 방어 종료926 막음' && foe.firstChild.textContent==='상대 돌파' &&
      foe.dataset.phase==='strike';
  }),'자동 방어 실적의 주체');
  const lost=await end();
  check(lost.includes('결정타 · 상대 1대') && lost.includes('상대 맹주 3명 · 최다 피해 3대 6,673'),lost);
  await tap('[data-edit]');
  const info=await ev(()=>[...document.querySelectorAll('.fv-home:not(.ghost) .fv-scout span')].map(el=>
    [parseInt(el.textContent),el.dataset.hit||'-',el.classList.contains('fv-finisher')]).sort((a,b)=>a[0]-b[0]));
  check(info.map(r=>r[1]).join('/')==='3,047/-/6,673/4,700/-' &&
    info.filter(r=>r[2]).map(r=>r[0]).join()==='1','4초 피격과 22.9초 결정타 분리 '+JSON.stringify(info));
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(300);
    check(await ev(()=>{
      const panel=document.querySelector('.fv-home:not(.ghost) .sr-scroll');
      const area=panel.getBoundingClientRect();
      return !panel.scrollTop && [...panel.querySelectorAll('[data-slot],[data-drill],.fv-tactical')].every(el=>{
        const r=el.getBoundingClientRect();
        return r.height>=44 && r.top>=area.top && r.bottom<=area.bottom && el.scrollWidth<=el.clientWidth &&
          el.contains(document.elementFromPoint(r.left+r.width/2,r.bottom-3));
      });
    }),width+'폭에서 세 줄의 피해를 보며 스크롤 없이 배치와 지휘 버튼 아래까지 누를 수 있음');
  }
  await shot('attackers');
  check(await start(battle)===places,'같은 자리');
  await parry();
  const won=await end();
  check(won.includes('패배 → 승리 · 같은 진형') && won.includes('이번 판　패링 21,908 막음') &&
    won.includes('2대 생존 시간 · 1.8초 더 버팀') &&
    won.includes('2대 받은 피해 14,420 → 4,326') && won.includes('공격한 맹주 3명 → 3명'),won);
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'화면에만 남긴 복기');
  await shot('compare');
  // 금빛을 지나 푸른 구간에서 엇박을 누르면 한 번 방어만 예약된다.
  await tap('[data-edit]');await start(battle);
  await p.waitForFunction(()=>{
    if(b.tick<74)return false;
    document.querySelector('.fv-fight:not(.ghost) [data-order="4"]').click();
    return true;
  });
  check((await cue())[3]==='한 번 방어 준비 · 금빛보다 늦었어요','금빛을 지난 푸른 구간');
  await p.waitForFunction(()=>b.tick>80);
  check(await ev(()=>b.stats.ally.perfect===0 && !b.queued('ally')),'엇박 돌파 예약 없음');
  await until(244);
  check(await ev(()=>{
    const key=document.querySelector('.fv-fight:not(.ghost) [data-order="2"]');
    const p=b.tick-244;
    key.click();
    return p>=0 && p<13 && key.classList.contains('fv-offset') &&
      key.lastChild.textContent===(19-p)/20+'초 빠름' && key.scrollWidth<=key.clientWidth+1;
  }),'너무 이른 실패는 금빛 첫 틱까지 남은 시간을 표시');
};
