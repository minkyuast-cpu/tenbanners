// 금빛까지 남은 시간과 재도전의 두 구간. 지난 판의 세 수치는 실제 버튼 순서와 같다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,end,until}=require('./fiveplay')(p);
  const panel='.fv-fight:not(.ghost) .fv-exchange';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'clock',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await tap('[data-fv=tactics]');
  await start('[data-fv=test]');
  check(!await p.locator(panel).count(),'첫 판에 복기 없음');
  await until(45);
  check(await ev(()=>{
    const bar=document.querySelector('.fv-fight:not(.ghost) .fv-pad i');
    return b.tick<66 && bar.dataset.until===(Math.ceil((66-b.tick)/2)/10).toFixed(1)+'초' &&
      getComputedStyle(bar,'::after').content.includes(bar.dataset.until);
  }),'첫 금빛 시작은 66틱');
  await p.waitForFunction(()=>document.querySelector('.fv-pad button.hit'));
  check(!await p.locator('.fv-pad [data-until]').count(),'금빛 지휘 때 시간 표시 해제');
  await end();
  check(await ev(()=>b.win==='enemy'),'상대 지휘를 켠 포격대에 패배');
  await start('[data-retry]');
  const height=()=>ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-land').clientHeight);
  const initial=await height();
  await until(104);
  check(await ev(sel=>{
    const row=document.querySelector(sel);
    return row.closest('.fv-show') && row.firstChild.textContent.includes('지난 판 4초 ') && row.querySelector('small');
  },panel),'4초 교전 중에는 지난 판 4초의 엇박 피해를 유지');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(270);
    check(await ev(sel=>{
      const row=document.querySelector(sel), field=row.closest('.fv-fight');
      const rect=field.getBoundingClientRect(), keys=field.querySelectorAll('.fv-pad button');
      const land=field.querySelector('.fv-land canvas');
      return rect.height>rect.width && land.clientHeight>land.clientWidth &&
        [...row.children].every(x=>x.scrollWidth<=x.clientWidth) &&
        [...keys].every(k=>{
          const r=k.getBoundingClientRect();
          const point=document.elementFromPoint(r.x+r.width/2,r.bottom-3);
          return r.height>=44 && r.width>=44 && k.contains(point);
        }) &&
        [...row.querySelectorAll('b')].every((x,i)=>x.offsetLeft===keys[i].offsetLeft &&
          x.offsetWidth===keys[i].offsetWidth && keys[i].getBoundingClientRect().bottom<=rect.bottom+1);
    },panel),width+'폭 세로 전장과 버튼별 피해 정렬');
  }
  await until(223);
  check(await height()===initial,'14초 복기로 넘어가도 세로 전장 높이 유지');
  const text=await p.locator(panel+' > *').allTextContents();
  check(JSON.stringify(text)===JSON.stringify(['지난 판 14초 직후 2.5초 피해','다음 2.5초','받음 16,424','가함 37,121','가함 39,024']),
    '버튼별 두 구간 직접 피해 '+JSON.stringify(text));
  await until(246);
  // 캡처를 기다리는 사이 금빛이 지나지 않게, 입력 감시와 캡처를 같이 시작한다.
  const [hit]=await Promise.all([
    p.waitForFunction(()=>{
      const k=document.querySelector('.fv-pad button.hit[data-order="4"]');
      if(!k)return false;
      k.click();return b.tick;
    },null,{timeout:5000}),
    shot('exchange')
  ]);
  const tick=await hit.jsonValue();
  check(tick>=263 && tick<271,'두 번째 금빛 중 엇박 돌파 '+tick);
  await until(448);
  check(!await p.locator(panel).count(),'직전과 다른 지휘 뒤 과거 피해 숨김');
  const result=await end();
  check(result.includes('지난 판 18.9초에 쓰러진 4대') && result.includes('이번엔 18.9~24초에 준 피해 9,538'),
    '첫 지휘 변경 뒤 4대가 더 버틴 구간의 직접 피해');
  check(await ev(()=>b.win==='ally' && b.tick===665 && b.hash()===1493930797),'14초 엇박 돌파로 역전, 이전 판정 유지');
};
