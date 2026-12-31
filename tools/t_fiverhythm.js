// 같은 배치에서 지휘 한 수를 바꾼다. 배율은 두 편에, 지난 판 기록은 재도전에만 보인다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,parry,end,cue}=require('./fiveplay')(p);
  const clock=()=>ev(()=>{
    const h=document.querySelector('.fv-fight:not(.ghost) header');
    return [h.querySelector('strong').textContent,h.querySelector('em').textContent,
      h.scrollWidth<=h.clientWidth && h.querySelector('b').scrollWidth<=h.querySelector('b').clientWidth &&
      h.querySelector('button').getBoundingClientRect().width>=40 && h.offsetHeight>=h.querySelector('small').offsetHeight];
  });
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'trial',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await tap('[data-fv=tactics]');
  check(await start('[data-fv=test]')==='1,3,5,12,9','포격대 기본 배치');
  check(await ev(()=>{
    const h=document.querySelector('.fv-fight:not(.ghost) header'), title=h.querySelector('b');
    const name=title.lastChild, prev=name.nodeValue, height=h.offsetHeight;
    name.nodeValue='여울을건너는별';
    const visible=title.clientWidth>=title.scrollWidth && h.offsetHeight===height && h.offsetHeight<=44;
    name.nodeValue=prev;
    return visible;
  }),'320폭 일곱 글자 상대 이름과 전장 높이 유지');
  await until(162);
  check((await clock())[1]==='','예고 전에는 현재 배율만');
  await until(210);
  check(!(await cue())[0],'첫 경기에는 지난 판 기록 없음');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(260);
    const [now,rise,fits]=await clock();
    check(now==='양쪽 피해 1배' && rise.endsWith('초 뒤 2배') && fits,width+'폭에서 배율과 남은 시간, 나가기');
  }
  await until(350);
  check((await clock())[1]==='1초 뒤 2배','배율 변경 직전');
  await until(365);
  check((await clock()).join()==='양쪽 피해 2배,,true','18초부터 2배');
  await end();
  check(await ev(()=>b.win==='enemy' && b.tick===620),'포격대 자동 방어 패배');
  await start('[data-retry]');await until(217);
  const [hint,mark,inside]=await cue();
  check(hint==='지난 판 지휘 4.9초 뒤 · 우리 4대 탈락' && mark==='4대' && inside,'14초 지휘 뒤 탈락한 맹주');
  await shot('warning');
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="4"]');
    if(!k)return false;
    k.click();return true;
  });
  await until(307);
  check(!(await cue())[0] && !(await cue())[1],'지휘가 끝나면 복기와 강조를 함께 지운다');
  const gun=await end();
  check(gun.includes('패배 → 승리') && gun.includes('14초') && gun.includes('31,981') &&
    gun.includes('24초 생존　우리 1 → 5명 · 상대 4 → 2명'),'포격대 엇박 돌파로 생존 수 역전');
  await shot('offbeat');
  await tap('[data-edit]');await tap('[data-drill="1"]');
  await start('[data-fv=test]');await end();
  check(await ev(()=>b.win==='enemy' && b.tick===1071),'수비대 자동 방어 패배');
  await start('[data-retry]');await until(612);
  check((await cue())[0]==='지난 판 지휘 5.75초 뒤 · 우리 4대 탈락','34초 지휘 뒤 탈락한 맹주');
  await parry();await until(724);
  check((await clock())[0]==='양쪽 피해 3배','36초부터 3배');
  const def=await end();
  check(def.includes('패배 → 승리') && def.includes('34초') && def.includes('7,402') &&
    def.includes('44초 생존　우리 1 → 2명 · 상대 2 → 1명'),'수비대 패링으로 생존 수 역전');
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'복기 기록은 화면에만 남는다');
  await shot('parry');
  // 앞선 지휘가 달라졌다면 지난 판의 탈락자를 현재의 위험으로 짚지 않는다.
  await tap('[data-edit]');await tap('[data-drill="2"]');
  await start('[data-fv=test]');await end();
  await start('[data-retry]');await parry();await until(216);
  const [changed,outline]=await cue();
  check(!changed && !outline,'4초에 패링하면 같은 배치여도 14초 탈락 안내 없음');
};
