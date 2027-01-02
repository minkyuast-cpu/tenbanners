// 돌격대전에서 14초 엇박을 유지하고 첫 탈락자의 자리만 바꾼다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,parry,end}=require('./fiveplay')(p),check=L.assert;
  const field='.fv-fight:not(.ghost)', repeat='[data-fv=repeat]',slot=i=>tap('[data-slot="'+i+'"]');
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;DS.hallMock(window.db={me:'home',docs:{}});DS.hallOpen();
    window.saved=()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]);
    window.before=saved();
  });
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');await slot(3);await slot(7);
  await start('[data-fv=test]');await until(1800);await p.waitForSelector(field+' [data-rescue]');
  check(await ev(()=>b.hash()===1707839775) && await p.$eval(field+' [data-edit]',e=>e.innerText==='진형 수정'),'첫 승에는 일반 편성');
  await start('[data-rescue]');await until(245);
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) .hit[data-order="4"]');
    if(!k)return false;k.click();return true;
  });
  await end();
  check(await ev(()=>b.hash()===3332192) && await p.$eval(field+' [data-edit]',e=>e.innerText==='3대 이동'),'14초 엇박 돌파로 다시 두 명 생존');
  await tap('[data-edit]');
  check(await ev(()=>document.querySelector('[data-slot="5"]').getAttribute('aria-pressed')==='true' &&
    document.querySelector('.fv-history').innerText.includes('우리 3대')) && !await p.$(repeat),'첫 탈락자의 지난 4초와 자리');
  await slot(7);check(!await p.$(repeat),'맞교환 제외');
  await tap('[data-fv=restore]');await slot(5);await slot(13);
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(350);
    check(await p.$eval(repeat,k=>{
      const r=k.getBoundingClientRect();
      return r.height>=44 && r.left>=0 && r.right<=innerWidth+1 && k.scrollHeight<=k.clientHeight+1 && k.scrollWidth<=k.clientWidth+1;
    }),width+' · 지난 지휘로 재대결 버튼');
  }
  await shot('move');
  await start(repeat);
  await ev(()=>{
    const guard=b.guard;
    window.orders=[];
    b.guard=function(side,grade,hits){
      if(side==='ally')orders.push(grade);
      return guard(side,grade,hits);
    };
  });
  await until(45);await parry();await until(284);
  check(await ev(()=>b.stats.ally.perfect===1 && orders.join()==='2,1' && !b.queued('ally')),
    '4초에 직접 패링하면 14초에는 지난 엇박 대신 자동 방어');
  await p.locator(field+' [data-close]').tap();
  check(await ev(()=>saved()===before && !!document.querySelector('.fv-home:not(.ghost) [data-fv=repeat]')),
    '끝나기 전 나가면 도전 기록 유지');
  check(await start(repeat)==='1,7,13,12,9','빈칸 한 자리만 변경');
  await until(240);
  check(await ev(()=>{
    const f=document.querySelector('.fv-fight:not(.ghost)'),el=f.querySelector('.fv-follow');
    const u=b.A.find(m=>m.generation===3),hp=Math.ceil(100*u.hp/u.mhp)+'%',life=el.querySelector('strong');
    return f.querySelectorAll('.fv-follow').length===1 && el.dataset.fighter===u.id && life.textContent===hp &&
      el.getAttribute('aria-label').includes('체력 '+hp) && life.clientWidth && life.scrollWidth<=life.clientWidth+1 &&
      f.querySelector('.fv-pad p').textContent.includes('엇박 돌파');
  }),'3대의 현재 체력과 14초 엇박 예고');
  await shot('follow');await end();
  check(await ev(()=>b.hash()===234262876 && b.tick===637 && b.win==='ally' && saved()===before) &&
    await p.$eval(field+' .fv-shift',e=>e.innerText.includes('19.6초 탈락 → 끝까지 생존') && e.innerText.includes('2명 → 5명 · 전원 생존')) &&
    !await p.$(field+' .fv-survivors'),'재입력 없이 다섯 명 생존, 종전 기록과 별도 비교');
  await shot('all');
  await tap('[data-edit]');check(!await p.$(repeat) && !await p.$('.fv-history'),'전원 생존 뒤 이동 제안 종료');
};
