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
    return here?.classList.contains('fv-twin') && here.textContent==='24초3 : 3방어 : 돌파' && k.closest('.fv-report').querySelector('[data-rewind] .fv-orders').textContent==='돌파 : 방어' && k.textContent==='지난 판 · 14초 한 번 방어24초로 돌아가기우리 4 : 상대 2방어 : 돌파';
  },back),'같은 시점의 두 전황과 앞선 지휘 구분');
  for(const [width,height] of [[320,640],[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(280);
    check(await ev(sel=>{
      const k=document.querySelector(sel),box=k.getBoundingClientRect(),frame=k.closest('.fv-fight').getBoundingClientRect();
      return frame.height>frame.width && box.height>=44 && box.left>=frame.left && box.right<=frame.right &&
        k.scrollWidth<=k.clientWidth && k.firstChild.scrollWidth<=k.firstChild.clientWidth &&
        [...k.children].every(el=>el.offsetWidth>=el.scrollWidth) && k.querySelector('.fv-orders').textContent==='방어 : 돌파';
    },back),width+'폭에서 지난 판을 고르는 버튼과 지휘 이름');
  }
  await shot('pick');
  // 이번 판을 먼저 시험해도 이전의 4 대 2에서 다시 지휘할 수 있다.
  check(await start('[data-return="24"]')===slots,'이번 판 24초 선택');
  const preview=async (which,n)=>{
    // .fv-resume이 붙은 직후에는 첫 화면을 그리기 전의 ‘앞선 지휘 재생 중’이 남을 수 있다.
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-resume')?.textContent.includes('초 지휘 전'));
    check(await ev(([label,score])=>{
      const f=document.querySelector('.fv-fight:not(.ghost)'),intro=f.querySelector('.fv-resume'),exchange=f.querySelector('.fv-exchange span');
      return b.tick===400 && intro.innerText.includes(label+' 24초 판정 때　우리 '+score[0]+' : 상대 '+score[1]) &&
        exchange.innerText===label+' 24초 '+score[0]+' : '+score[1]+' · 직후 2.5초 피해' &&
        intro.offsetWidth>=intro.scrollWidth && exchange.clientWidth>=exchange.scrollWidth;
    },[which,n]),which+'의 24초 판정 인원과 현재 생존을 구분');
    await shot('ready'+n);
  };
  await preview('지난 판','33');
  await until(446);await parry();await end();
  check(!await p.$('.fv-branch'),'같은 시각의 다른 경로로 돌아가기 전에는 두 경로를 비교하지 않음');
  check(await state()==='enemy,758,2088696809' && await ev(sel=>{
    const k=document.querySelector(sel), f=k?.closest('.fv-report');
    return k?.textContent==='앞선 판 · 14초 한 번 방어24초로 돌아가기우리 4 : 상대 2방어 : 돌파' &&
      f.querySelectorAll('[data-back]').length===1 && f.querySelector('[data-return="24"]').textContent==='24초3 : 3패링 : 돌파';
  },back),'3 대 3에서 패링한 뒤 패배해도 앞선 판의 4 대 2를 한 자리 유지');
  check(await ev(()=>{
    const book=document.querySelector('.fv-fight:not(.ghost) .fv-trials');
    return book?.firstElementChild.textContent.includes('24초 지휘 → 34초 생존') &&
      book.querySelector('[aria-current]')?.textContent.startsWith('패링') &&
      book.children[3].textContent==='돌파미기록';
  }),'14초에 쓴 돌파를 24초 선택지에 섞지 않음');
  await shot('fork');
  check(await start('[data-back]')===slots,'같은 편성과 배치');
  await preview('앞선 판','42');
  await until(446);await parry();
  await until(519);
  check(!await p.$('.fv-safe'),'지난 탈락 시각 전에는 생존을 알리지 않음');
  await until(535);
  check(await ev(()=>{
    const f=document.querySelector('.fv-fight:not(.ghost)');
    return f.querySelector('.fv-safe b')?.textContent==='4대' && f.querySelector('.fv-land small').textContent==='4대가 더 버티며 2,119 피해를 줬어요';
  }),'26.3초를 넘긴 4대가 버티는 동안만 표시');
  await shot('hold');
  await until(579);
  check(!await p.$('.fv-safe'),'4대가 쓰러지면 생존 표시 해제');
  const report=await end();
  check(!await p.$('.fv-fight:not(.ghost) .fv-trials'),'14초 선택이 다른 경로에 직전 판의 지휘 비교를 옮기지 않음');
  check(await state()==='ally,802,2065637561' && report.includes('처음 달라진 지휘 · 24초') &&
    report.includes('앞선 판　한 번 방어 3,801 막음') && report.includes('이번 판　패링 22,367 막음') &&
    !await p.$('.fv-opening') &&
    !await p.$(back),'지난 판 4초 패링과 14초 방어를 되살려 24초 패링으로 역전');
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'연습은 세대 기록과 등록 명단을 바꾸지 않음');
  check(await ev(()=>{
    const card=document.querySelector('.fv-fight:not(.ghost) .fv-branch');
    return card?.querySelector('b').textContent==='같은 24초 패링 · 상대 돌파' &&
      [...card.querySelectorAll('div')].map(row=>[...row.children].map(el=>el.textContent).join('|')).join('/')===
        '직전 14초 돌파|3 : 3|6,821 막음/이번 14초 방어|4 : 2|22,367 막음' &&
      card.querySelector('small').textContent==='26.5~29초 직접 준 피해　0 → 20,564' &&
      [...card.querySelectorAll('*')].every(x=>x.scrollWidth<=x.clientWidth);
  }),'직전 3대3과 복귀한 4대2의 동일 패링, 이어진 직접 피해를 별도 비교');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(280);
    check(await ev(()=>{
      const card=document.querySelector('.fv-fight:not(.ghost) .fv-branch');
      return card.clientWidth>=card.scrollWidth && [...card.querySelectorAll('div,small')].every(row=>
        row.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(row).lineHeight)));
    }),width+'폭에서 두 지휘와 피해 비교가 한 줄씩 맞음');
  }
  await shot('win');
};
