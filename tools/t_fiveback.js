// 앞서 본 4 대 2와 새로 본 3 대 3 중 어느 전투를 이어 갈지 직접 고른다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,parry,end}=require('./fiveplay')(p);
  const back='.fv-fight:not(.ghost) [data-back]';
  const state=()=>ev(()=>[b.win,b.tick,b.hash()].join());
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'back',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  const slots=await start('[data-fv=test]');
  await until(44);await parry();await end();
  check(await state()==='enemy,932,392946968' && !await p.$(back),'첫 패배에 이전 판 없음');
  await start('[data-return="14"]');await until(245);
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) .hit[data-order="3"]');
    if(!k)return false;
    k.click();return true;
  });
  await end();
  check(await state()==='enemy,758,1827190495' && await ev(sel=>{
    const k=document.querySelector(sel), here=k?.closest('.fv-report').querySelector('[data-return="24"]');
    return here?.textContent==='24초3 : 3방어 : 돌파' && k.closest('.fv-report').querySelector('[data-rewind] .fv-orders').textContent==='돌파 : 방어' && k.textContent==='지난 판 · 14초 한 번 방어24초로 돌아가기우리 4 : 상대 2';
  },back),'같은 시점의 두 전황과 앞선 지휘 구분');
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(280);
    check(await ev(sel=>{
      const k=document.querySelector(sel),box=k.getBoundingClientRect(),frame=k.closest('.fv-fight').getBoundingClientRect();
      return frame.height>frame.width && box.height>=44 && box.left>=frame.left && box.right<=frame.right &&
        k.scrollWidth<=k.clientWidth && k.firstChild.scrollWidth<=k.firstChild.clientWidth;
    },back),width+'폭에서 지난 판을 고르는 버튼과 지휘 이름');
  }
  await shot('pick');
  // 이번 판을 먼저 시험해도 이전의 4 대 2에서 다시 지휘할 수 있다.
  check(await start('[data-return="24"]')===slots,'이번 판 24초 선택');
  await until(446);await parry();await end();
  check(await state()==='enemy,758,2088696809' && await ev(sel=>{
    const k=document.querySelector(sel), f=k?.closest('.fv-report');
    return k?.textContent==='앞선 판 · 14초 한 번 방어24초로 돌아가기우리 4 : 상대 2' &&
      f.querySelectorAll('[data-back]').length===1 && f.querySelector('[data-return="24"]').textContent==='24초3 : 3패링 : 돌파';
  },back),'3 대 3에서 패링한 뒤 패배해도 앞선 판의 4 대 2를 한 자리 유지');
  await shot('fork');
  check(await start('[data-back]')===slots,'같은 편성과 배치');
  await until(446);await parry();
  const report=await end();
  check(await state()==='ally,802,2065637561' && report.includes('처음 달라진 지휘 · 24초') &&
    report.includes('앞선 판　한 번 방어 3,801 막음') && report.includes('이번 판　패링 22,367 막음') &&
    !await p.$('.fv-opening') &&
    !await p.$(back),'지난 판 4초 패링과 14초 방어를 되살려 24초 패링으로 역전');
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'연습은 세대 기록과 등록 명단을 바꾸지 않음');
  await shot('win');
};
