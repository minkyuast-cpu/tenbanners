// 돌격대의 마지막 맞대결을 두고도 5 대 5였던 앞 지휘를 골라 바꿀 수 있다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,parry,end}=require('./fiveplay')(p);
  const pick='[data-return="14"]';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'choice',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  const home=await start('[data-fv=test]');
  await until(44);await parry();
  const atTen=()=>ev(()=>{
    while(b.tick<200)b.step();
    return [b.tick,b.hash(),b.stats.ally.blocked,b.stats.ally.perfect,...b.A.map(u=>u.hp),...b.B.map(u=>u.hp)].join();
  });
  await until(130);
  const state=await atTen();
  await end();
  const outcome=await ev(()=>[b.win,b.tick,b.hash(),...b.B.map(u=>u.hp)].join());
  check(await ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    const choices=[...field.querySelectorAll('[data-return]')];
    return b.win==='enemy' && field.querySelector('[data-rewind]').textContent==='44초 다시 지휘마지막 맞대결방어 : 돌파' &&
      choices.map(k=>[k.dataset.return,k.querySelector('strong').textContent,k.querySelector('em').textContent].join()).join('|')==='14,5,5|24,4,2|34,1,2';
  }),'추천, 처음부터 다시 도전과 겹치지 않는 각 지휘 직전의 생존 수');
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(280);
    check(await ev(()=>{
      const box=document.querySelector('.fv-fight:not(.ghost) .fv-points');
      const field=box.closest('.fv-fight').getBoundingClientRect();
      return field.height>field.width && box.firstChild.scrollWidth<=box.clientWidth &&
        [...box.querySelectorAll('button')].every(k=>k.offsetWidth>=44 && k.offsetHeight>=44 &&
          k.scrollWidth<=k.clientWidth && k.getAttribute('aria-label').includes('다시 지휘'));
    }),width+'폭에서 지휘 선택과 진영별 숫자');
  }
  await shot('choices');
  check(await start(pick)===home,'다른 시점에서도 출전 명단과 배치 유지');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-exchange'));
  check(await atTen()===state,'4초 패링과 양쪽 체력까지 10초의 전투 재현');
  await end();
  check(await ev(()=>[b.win,b.tick,b.hash(),...b.B.map(u=>u.hp)].join())===outcome,'같은 지휘면 마지막 결과도 일치');
  await start(pick);await until(245);await parry();
  const win=await end();
  check(await ev(()=>b.win==='ally' && b.stats.ally.perfect===2) && win.includes('패배 → 승리') &&
    win.includes('처음 달라진 지휘 · 14초') && win.includes('이번 판　패링'),'14초 패링 한 수로 역전');
  check(await ev(()=>!document.querySelector('.fv-fight:not(.ghost) .fv-points') &&
    !DS.G.save.five && !Object.keys(db.docs).length),'승리 시 시점 선택 없음, 저장과 모의 전당 분리');
  await shot('turn');

  // 탈락자 없이 시간으로 진 판. 4초부터 84초까지 아홉 기회를 모두 본 경우다.
  await L.closeAll(p);
  await ev(()=>{
    const s=DS.newSave('연습','inf');
    DS.wiStart(s,'inf',()=>.13);
    const team=[{g:1,p:1,c:DS.hallSnap(s,'h')}];
    window.clockTeam=team;
    window.b=DS.fiveField(team,team,{foe:'연습',seed:812,practice:true}).battle;
    b.A[0].busy=b.B[0].busy=120;
    b.A[0].hp=Math.floor(b.A[0].mhp*.5);
  });
  await p.waitForFunction(()=>b.tick>0);
  await end();
  check(await ev(()=>{
    const f=document.querySelector('.fv-fight:not(.ghost)'), list=f.querySelector('.fv-points');
    const hp=Math.round(b.decision.ally.hp/1000)/10;
    return f.querySelector('.fv-report p').innerText.includes('생존　우리 1명 : 상대 1명\n체력 비율 합　우리 '+hp+'% : 상대 100%') && b.how==='time' && b.win==='enemy' && b.A[0].hp>0 && list &&
      [...list.querySelectorAll('button')].map(k=>k.dataset.return).join()==='14,24,34,44,54,64,74' &&
      [...list.querySelectorAll('.fv-orders')].every(k=>k.textContent==='방어 : 방어' && k.scrollWidth<=k.clientWidth) &&
      list.scrollWidth<=list.clientWidth && f.querySelector('[data-rewind]').textContent.includes('84초');
  }),'탈락 없는 시간 패배도 첫 지휘와 마지막 추천을 뺀 일곱 번만 표시');
  await shot('time');

  // 손님은 위 진영을 우리로 본다. 생존 수 우선과 동수일 때만 필요한 소수점도 확인한다.
  for(const more of [false,true]){
    await L.closeAll(p);
    await ev(extra=>{
      const other=extra?clockTeam.concat({g:2,p:3,c:clockTeam[0].c}):clockTeam;
      window.b=DS.fiveField(other,clockTeam,{foe:'연습',seed:812,guest:true}).battle;
      b.max=.05;
      b.A.forEach(u=>{u.hp=extra?1:999999;u.mhp=1000000;});
    },more);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    check(await ev(extra=>{
      const f=document.querySelector('.fv-fight:not(.ghost)'),t=f.querySelector('.fv-report p').innerText;
      return !f.querySelector('[data-back],[data-return]') && (extra?
        b.win==='ally' && t.includes('생존　우리 1명 : 상대 2명') && !t.includes('체력'):
        b.win==='enemy' && t.includes('체력 비율 합　우리 100% : 상대 99.9999%'));
    },more),more?'생존 수가 다르면 체력 합 생략':'손님 시점의 체력 합은 근소한 차이도 표시');
  }
};
