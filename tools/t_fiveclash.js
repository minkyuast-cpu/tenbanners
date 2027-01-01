// 포격대 1016. 패링이 끝난 뒤 상대의 엇박을 맞는 구간과 재도전의 두 피해 수치.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,end,until,parry}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'drill',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await tap('[data-fv=tactics]');
  const slots=await start('[data-fv=test]');
  const settled='.fv-fight:not(.ghost) .fv-show .fv-clash';
  const phase=()=>ev(sel=>{
    const panel=document.querySelector(sel);
    if(!panel)return [];
    const [us,them]=panel.children;
    return [us,them].map(el=>[el.dataset.phase,el.firstChild.textContent,el.lastChild.textContent,
      +el.style.getPropertyValue('--left'),el.offsetWidth>0&&el.scrollWidth<=el.clientWidth]);
  },settled);
  const best=()=>ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    return [...field.querySelectorAll('b[data-best]')].map(el=>{
      const span=el.closest('[data-fighter]'),id=span.dataset.fighter,u=b.sim.byId[id];
      const g=b.active(u.side), n=g.by[id], num=n.toLocaleString('ko-KR');
      return [id,g.grade,el.dataset.best===(g.grade===2?'막음 ':'추가 ')+num && span.getAttribute('aria-label').includes(num) &&
        !u.dead && n===Math.max(...Object.values(g.by)) && Object.values(g.by).reduce((x,y)=>x+y,0)===g.total];
    });
  });
  await until(44);
  check(!await p.locator(settled).count(),'입력 전 상대 실적 없음');
  await parry();
  await until(94);
  const a=await phase();
  check(a[0][0]==='guard' && a[0][1]==='우리 패링' && a[1][0]==='wait' && a[1][1]==='상대 엇박 대기' &&
    a[0][3]===a[1][3] && a[0][3]>0 && a[1][3]<1 && a[1][2].endsWith('초 뒤 돌파') && a.every(r=>r[4]),
    '패링과 엇박 대기 시간이 함께 줄어듦');
  const mark=await best();
  check(mark.length===1 && mark[0][0].startsWith('fiveA') && mark[0][1]===2 && mark[0][2],
    '우리 패링 최다 실적만 표시, 상대 대기 중에는 숨김');
  await shot('wait');
  await until(141);
  const b0=await phase();
  check(b0[0][0]==='end' && b0[0][1]==='우리 패링 종료' && b0[0][2]==='13,078 막음' && b0[0][3]===0 &&
    b0[1][0]==='strike' && b0[1][1]==='상대 엇박 돌파' && b0[1][3]>0 && b0[1][3]<1 && b0.every(r=>r[4]),
    '패링 종료 후에는 엇박 돌파만 활성');
  await until(149);
  const strike=await best();
  check(strike.length===1 && strike[0][0].startsWith('fiveB') && strike[0][1]===3 && strike[0][2],
    '패링이 끝난 뒤 상대 돌파의 최다 실적만 표시');
  await shot('late');
  await until(182);
  check(!await p.locator(settled+',.fv-strip [data-best]').count(),'다음 지휘의 시간 막대로 복귀');
  const loss=await end();
  check(await ev(()=>b.win==='enemy'&&b.tick===639&&b.hash()===2603201934) &&
    loss.includes('4초 지휘 · 패링 중 → 상대 엇박 때') && loss.includes('5,606 → 23,829'),
    '직접 받은 피해를 두 구간으로 구분');
  await shot('loss');
  check(await start('[data-retry]')===slots,'같은 진형으로 상대의 엇박 대기에 돌파');
  check(await ev(()=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad');
    return pad.querySelector('.fv-exchange small').textContent==='상대 엇박 때 23,829 받음' &&
      [...pad.querySelectorAll('.fv-exchange b')].map(x=>x.textContent).join('/')==='받음 5,606/가함 13,637/가함 6,981';
  }),'재도전에서 패링 이후 받은 피해까지 표시');
  await p.waitForFunction(()=>{
    const key=document.querySelector('.fv-pad button.hit[data-order="3"]');
    if(!key)return false;
    key.click();return true;
  });
  await until(145);
  check(!await p.locator('.fv-exchange').count() && (await phase())[0][2]==='9,394 추가 피해',
    '첫 지휘를 다르게 고르면 그 뒤의 기록은 감춤');
  await until(215);
  check(await ev(()=>!document.querySelector('.fv-fight:not(.ghost) .fv-pad p').textContent.includes('지난 판')),
    '다른 지휘를 한 뒤에는 직전 방어 수치도 감춤');
  const win=await end();
  check(await ev(()=>b.win==='ally'&&b.tick===791&&b.hash()===2188603903) &&
    win.includes('처음 달라진 지휘 · 4초') && !await p.locator('.fv-counter').count(),
    '상대 대기에 돌파한 승리와 기존 판정 유지');
  check(await ev(()=>!DS.G.save.five&&!Object.keys(db.docs).length),'모의 대전 기록 격리');
  await shot('win');
};
