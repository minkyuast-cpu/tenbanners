// 포격대 1016. 한 칸 옮긴 뒤 패링을 바꿔서 다시 져도 이긴 진형과 그때의 지휘를 되짚을 수 있다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,parry,cue}=require('./fiveplay')(p),check=L.assert;
  const result=async hash=>{
    await until(1800);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    check(await ev(()=>b.hash())===hash,'전투 재현 '+hash);
  };
  const slot=i=>tap('[data-slot="'+i+'"]'), play='[data-fv=test]';
  const note=async text=>{
    const line=(await cue())[3];
    check(line.includes(text) && !line.includes('지난 판') && await ev(()=>{
      const p=document.querySelector('.fv-fight:not(.ghost) .fv-pad p');
      return p.clientWidth>=p.scrollWidth && p.clientHeight<2*parseFloat(getComputedStyle(p).lineHeight);
    }),'지휘 안내 한 줄 '+line);
  };
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'sample',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await slot(3);await slot(4);
  const home=await start(play);
  await until(44);await parry();await result(710280692);
  await tap('[data-edit]');await slot(4);await slot(3);
  const next=await start(play);
  await until(15);await note('안 누르면 자동 방어');await result(257115574);
  check(next!==home && await start('[data-rewind]')===next,'옮긴 칸에서 다시 지휘');
  await until(246);await parry();await result(4112830302);
  check(await ev(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) [data-lineup]');
    return k && k.innerText.includes('이긴 배치로 돌아가기') && k.querySelectorAll('i')[4].className==='moved' &&
      k.innerText.includes('같은 진형') && !document.querySelector('.fv-fight:not(.ghost) .fv-target');
  }),'거듭 져도 앞서 이긴 배치 유지, 공격 비교는 직전 판과만');
  await shot('repeat');await tap('[data-lineup]');await shot('board');
  check(await start(play)===home,'이긴 배치 복원');
  await until(15);await note('이긴 판 4초 패링');await shot('again');
  await until(44);await parry();await until(205);await note('이긴 판 14초 방어');
  await result(710280692);
  check(await ev(()=>b.win==='ally' && !DS.G.save.five && !Object.keys(db.docs).length),'승리 재현, 저장과 등록 명단 불변');
};
