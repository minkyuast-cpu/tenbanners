// 내 진형과 겨룬 뒤 우리 쪽만 바꿔 본다. 연습용 상대는 공개·저장하지 않는다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,end,until}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    const D=DS,s=D.G.save;
    D.G.quiet=true;
    D.hallMock(window.sparDB={me:'spar',docs:{}});
    s.eg.gen=100;
    const book=['inf','cav','arc','mag','cle','mon'].map((k,i)=>{
      const v=D.newSave('연습',k);D.wiStart(v,k,()=>.13);
      const h=v.chars[v.hero];h.L=h.ps.L=80;D.stdGear(h,8);
      return {g:i===5?99:i+1,c:D.hallSnap(v,'h')};
    });
    s.five={v:1,book,team:[]};
    if(!D.fiveSet(s,[1,3,5,12,9].map((p,i)=>({g:i+1,p}))))throw Error('편성 실패');
    D.hallOpen();s.hall.pt=137;
    window.sparSave=()=>JSON.stringify([s.five.book,s.chars,s.hero,s.hall.pt,s.eg,sparDB.docs]);
    window.sparBase=sparSave();
  });
  await tap('[data-hl=five]');await tap('[data-drill="-1"]');
  const title=()=>ev(()=>document.querySelector('.fv-home:not(.ghost) .fv-preview')?.textContent);
  const rival=()=>ev(()=>b.B.map(u=>u.slot).join());
  const fixed='3,1,9,12,5';
  check(await title()==='맞은편 진형 · 4초 자동 방어','현재 배치와 작전 미리 보기');
  await ev(()=>{
    const r=Math.random;
    try{
      Math.random=()=>19.5/2147483646;
      document.querySelector('.fv-home:not(.ghost) [data-fv=test]').click();
    }finally{Math.random=r;}
  });
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>0);
  await ev(()=>{window.b=document.querySelector('.fv-fight:not(.ghost)').five.battle;});
  await end();
  check(await rival()===fixed && await ev(()=>b.win==='enemy' && b.hash()===3242738102),'첫 대련에서 좌우를 맞춰 패배');
  await tap('[data-edit]');await tap('[data-fv=mirror]');
  await tap('[data-drill="-1"]');await tap('[data-fv=place]');
  check(await ev(()=>document.querySelectorAll('.fv-home:not(.ghost) [data-was]').length===4),'같은 버튼을 다시 눌러도 반전과 기록 유지');
  await shot('spar');
  await tap('[data-plan="3"]');
  check(await start('[data-fv=retry]')===fixed && await rival()===fixed,'등록 작전 변경 뒤에도 상대 고정, 우리만 반전');
  const note=await end();
  check(note.includes('패배 → 승리 · 좌우 반전') && !note.includes('초에 쓰러진') &&
    await ev(()=>b.win==='ally' && b.hash()===2986078447 && !b.stats.enemy.perfect),'시드와 상대 지휘를 고정해 역전');
  await shot('sparWin');
  await tap('[data-edit]');await tap('[data-gen="99"]');await tap('[data-slot="3"]');
  check(await title()==='이전 진형 · 4초 자동 방어' && await ev(()=>{
    const panel=document.querySelector('.fv-home:not(.ghost)');
    return panel.querySelector('.fv-scout').textContent.includes('1대') && !panel.querySelector('[data-was]');
  }),'교체 뒤 이전 상대만 표시하고 자리 비교 해제');
  await start('[data-fv=retry]');
  check(await rival()===fixed && await ev(()=>b.B[0].generation===1 && b.A.some(u=>u.generation===99)),'상대 편성 고정');
  await until(1800);await tap('[data-edit]');
  await start('[data-fv=test]');await until(100);
  check(await ev(()=>b.B.some(u=>u.generation===99 && u.slot===1) && b.stats.enemy.perfect===1),'새 연습에는 새 편성과 작전 반영');
  await p.locator('.fv-fight:not(.ghost) [data-close]').tap();
  check(await ev(()=>{
    const cells=[...document.querySelectorAll('.fv-home:not(.ghost) .fv-scout span')];
    return cells.some(el=>el.textContent.startsWith('99대 ')) &&
      cells.every(el=>el.scrollHeight<=el.clientHeight && el.scrollWidth<=el.clientWidth);
  }),'새 연습을 중단하면 두 자리 대수와 병과까지 현재 배치에 표시');
  check(await ev(()=>sparBase===sparSave() && Object.keys(DS.G.save.five).sort().join()==='book,team,v'),'개인전과 세대 기록 보존, 편성만 저장');
};
