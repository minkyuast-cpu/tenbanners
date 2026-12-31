// 돌격대 812. 분산 진형의 맹주와 줄은 그대로 두고 좌우만 바꿔 같은 지휘를 대조한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, {ev,tap,start,until,end,cue}=require('./fiveplay')(p);
  const flip=()=>tap('[data-fv=mirror]');
  const places=()=>ev(()=>[...document.querySelectorAll('.fv-home:not(.ghost) .fv-taken')].map(el=>
    [parseInt(el.textContent),el.dataset.slot]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join());
  const scout=()=>ev(()=>document.querySelector('.fv-home:not(.ghost) .fv-scout')?.outerHTML);
  const wide='2,4,10,14,0', reversed='2,0,14,10,4';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'trial',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=wide]');await tap('[data-fv=tactics]');
  check(await start('[data-fv=test]')===wide,'체험 분산 배치');
  const loss=await end();
  check(loss.includes('2대 6회 피격 · 받은 피해 14,420') && await ev(()=>b.win==='enemy'&&b.tick===767),loss);
  await tap('[data-edit]');
  const enemy=await scout();
  check(!!enemy && await places()===wide,'기존 좌우 확인');
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});
    await L.sleep(300);
    const fit=await ev(()=>{
      const box=document.querySelector('.fv-home:not(.ghost)'), row=box.querySelector('.fv-arrange');
      const keys=[...box.querySelectorAll('.fv-layout button,[data-slot]')];
      return row.scrollWidth<=row.clientWidth && keys.length===19 &&
        keys.every(k=>k.clientWidth>=40 && k.offsetWidth>=44 && k.offsetHeight>=44 && k.scrollWidth<=k.clientWidth);
    });
    check(fit,width+'폭 한 줄 배치와 44픽셀 터치 영역');
  }
  await flip();
  check(await places()===reversed && await scout()===enemy,'가운데 칸과 상대 배치 보존');
  check(await ev(()=>document.querySelector('.fv-pick').innerText.includes('좌우 반전 · 4명 이동')),'손으로 옮긴 자리와 같은 기준');
  await shot('flip');
  await flip();
  check(await places()===wide && !await p.locator('[data-was]').count(),'두 번 반전해 원상 복구');
  await flip();await tap('[data-fv=restore]');
  check(await places()===wide,'직전 배치 복원');
  await flip();
  check(await start('[data-fv=test]')===reversed,'맹주와 시작 순서 보존');
  await until(66);
  check(await ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    const [one,two]=field.querySelectorAll('.fv-strip:not(.foe) b');
    return +one.dataset.crowd>=2 && !two.dataset.crowd && two.closest('.fv-mark') &&
      field.querySelector('.fv-land small').getBoundingClientRect().bottom<=one.getBoundingClientRect().top-26;
  }),'이번 판에 몰아맞은 1대와 지난 판 2대 구분');
  for(const [tick,value] of [[217,'759'],[418,'2,645'],[617,'1,147']]){
    await until(tick);
    const note=(await cue())[3];
    check(note.includes('지난 판 방어 '+value+' 막음'),tick+'틱에 같은 차례의 실적 '+note);
    if(tick===418)await shot('recall');
  }
  const win=await end();
  check(win.includes('패배 → 승리 · 좌우 반전 · 4명 이동 · 같은 지휘') &&
    win.includes('4초 지휘 뒤 2.5초간\n2대 받은 피해 14,420 → 5,222') && win.includes('공격한 맹주 3명 → 1명') &&
    win.includes('2대 생존 · 끝까지 생존') &&
    await ev(()=>b.tick===708 && b.A.filter(u=>!u.dead).length===4),win);
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'체험 기록과 등록 분리');
  await shot('result');
};
