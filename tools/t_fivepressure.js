// 첫 탈락자의 고비를 찾고, 진형과 상대를 고정한 채 그때 한 번만 다르게 지휘한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, ev=(f,x)=>p.evaluate(f,x);
  const tap=sel=>p.locator('.ov:not(.ghost) '+sel).last().tap({timeout:5500});
  const start=async sel=>{
    await tap(sel);
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>0);
    return ev(()=>{
      window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      return b.A.map(u=>u.slot).join();
    });
  };
  // 지휘 처리는 화면의 실제 루프에 맡긴다. 지휘 사이에만 시간을 건너뛴다.
  const until=t=>ev(async tick=>{
    while(!b.done && b.tick<tick){
      if(b.tick%200!==80){b.step();continue;}
      const n=b.tick;
      while(n===b.tick)await new Promise(requestAnimationFrame);
    }
    await new Promise(requestAnimationFrame);
  },t);
  const parry=()=>p.waitForFunction(()=>{
    const key=document.querySelector('.fv-fight:not(.ghost) .fv-pad button.hit[data-order="2"]');
    if(!key)return false;
    key.click();return true;
  });
  const end=async()=>{
    await until(1800);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    return ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-review').innerText);
  };
  const cue=()=>ev(()=>{
    const o=document.querySelector('.fv-fight:not(.ghost)'), info=o.querySelector('.fv-land small');
    const rect=info.getBoundingClientRect(), land=o.querySelector('.fv-land').getBoundingClientRect();
    return [info.textContent,o.querySelector('.fv-mark b')?.textContent||'',
      rect.left>=land.left && rect.right<=land.right && rect.bottom<=land.bottom && rect.top>=land.top,
      o.querySelector('.fv-pad p').textContent];
  });
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'drill',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="1"]');await tap('[data-fv=tactics]');
  const home=await start('[data-fv=test]');
  await p.waitForFunction(()=>Array.from(document.querySelectorAll('.fv-strip [data-fighter]')).some(el=>{
    const width=parseFloat(el.style.getPropertyValue('--fv-loss'));
    return width>parseFloat(el.querySelector('i').style.width) && !el.classList.contains('down');
  }));
  await until(414);
  check(!(await cue())[0],'첫 판의 지휘는 미리 알려 주지 않는다');
  const lost=await end();
  check(await ev(()=>b.win==='enemy') && lost.includes('24초 지휘 뒤 2.5초간') &&
    lost.includes('5대 7회 피격 · 받은 피해 19,582') && lost.includes('결정타 · 상대 2대'),lost);
  await shot('first');
  check(await start('[data-retry]')===home,'같은 진형');
  await until(350);
  check(!(await cue())[0],'지휘 전까지 표시하지 않는다');
  await until(411);
  const [hint,who,fits,note]=await cue();
  check(hint.includes('지난 판 24초 지휘 뒤 · 5대 7회 피격') && who==='5대' && fits && note.includes('상대 패링 예정'),hint+' '+note);
  await shot('before');
  await parry();
  await until(492);
  check((await cue())[0].includes('지난 판에 받은 피해 19,582'),'지휘 중에는 과거의 피해만 표시');
  await until(539);
  const [result,marked,inside]=await cue();
  check(result.includes('5대가 받은 피해 · 19,582 → 6,337') && marked==='5대' && inside,result);
  await shot('after');
  await until(605);
  check(!(await cue())[0] && !(await cue())[1],'복기와 테두리 해제');
  const win=await end();
  check(win.includes('패배 → 승리') && win.includes('5대 생존 · 끝까지 생존') &&
    win.includes('패링 31,650 막음') && !win.includes('회 피격'),win);
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'체험전 복기 저장 없음');
  await shot('saved');
  // 포격대전에서 4대가 첫 지휘 직후 두 번 맞지만 받은 피해는 최대 체력의 2% 정도다.
  await tap('[data-edit]');await tap('[data-drill="2"]');
  await start('[data-fv=test]');
  await parry();
  const small=await end();
  check(small.includes('4대가 먼저') && !small.includes('회 피격'),'작은 연타는 강조하지 않는다 '+small);
};
