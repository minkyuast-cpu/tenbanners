// 패배 직후 두 맹주의 자리와 14초 지휘를 독립적으로 바꾼다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,end}=require('./fiveplay')(p);
  const field='.fv-fight:not(.ghost)',again='[data-fv=repeat]',slot=i=>tap('[data-slot="'+i+'"]');
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;DS.hallMock(window.db={me:'home',docs:{}});DS.hallOpen();
    window.saved=()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]);
    window.before=saved();
  });
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  await start('[data-fv=test]');await until(242);
  await p.waitForFunction(()=>{
    const key=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="4"]');
    if(!key)return false;
    key.click();return true;
  });
  await end();
  check(await ev(()=>b.hash()===713723034 && b.win==='enemy'),'돌격대 812 · 14초 엇박으로 패배');
  await tap('[data-edit]');
  check(await ev(()=>document.querySelector('[data-slot="3"]').getAttribute('aria-pressed')==='true' &&
    document.querySelector('.fv-home:not(.ghost) footer small').textContent.includes('맞바꿔')),'2대 첫 탈락, 동료 고르기');
  await slot(0);await slot(1);await slot(3);
  check(!await p.$(again),'두 명이 옮겼지만 서로의 자리는 아님');
  await tap('[data-fv=restore]');await slot(1);await slot(9);
  check(!await p.$(again),'첫 탈락자를 그대로 두면 일반 시작만');
  await tap('[data-fv=restore]');await slot(9);await slot(3);
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(300);
    check(await p.$eval(again,k=>{
      const r=k.getBoundingClientRect();
      return k.firstChild.textContent==='2대 ↔ 5대' && r.left>=0 && r.right<=innerWidth+1 && r.height>=44 &&
        k.clientWidth>=k.scrollWidth-1 && k.clientHeight>=k.scrollHeight-1;
    }),width+'폭 교환 순서와 재대결 버튼');
  }
  await shot('swap');
  check(await start(again)==='1,9,5,12,3','2대와 5대만 교환');
  await until(113);
  check(await ev(()=>{
    const cells=[...document.querySelectorAll('.fv-fight:not(.ghost) .fv-follow')];
    return cells.length===2 && cells.every((el,i)=>{
      const m=b.A[i?4:1],life=el.querySelector('strong');
      return el.dataset.fighter===m.id && el.classList.contains('fv-partner')===!!i &&
        life.textContent===Math.ceil(100*m.hp/m.mhp)+'%' && life.clientWidth && life.clientWidth>=life.scrollWidth-1;
    });
  }),'이번 교전에서 두 맹주 모두 실제 체력 표시');
  await shot('pair');await until(285);
  check(await ev(()=>!!b.queued('ally')),'14초 엇박을 누르지 않아도 재현');
  await end();
  check(await ev(()=>b.win==='ally' && b.hash()===1815386359 && saved()===before),'다섯 세대와 개인전·모의 공개 기록 보존, 4명 생존');
  check(await p.$eval(field+' .fv-sides',grid=>{
    const a=[...grid.children];
    return a.every(c=>c.scrollWidth<=c.clientWidth+1) && a.slice(3).map(c=>c.innerText.replace(/\s+/g,' ')).join('/')===
      '2대/4명 · 21,706 18.9초 탈락/1명 · 5,224 생존/5대/1명 · 1,639 21.0초 탈락/2명 · 9,175 17.3초 탈락';
  }),'두 맹주의 첫 4초 피해와 최종 생존, 교환 전후 수치');
  await shot('result');
  await tap('[data-edit]');
  check(!await p.$(again),'승리한 뒤 이전 패배 기록으로 재생하지 않음');
};
