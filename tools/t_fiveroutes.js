// 먼저 쓰러진 4대 대신 2대를 끌어 한 칸만 옮긴다. 연습 시드와 지휘는 그대로 둔다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,end,until}=require('./fiveplay')(p);
  const cd=await p.context().newCDPSession(p);
  const point=async i=>{
    const r=await p.locator('.fv-home:not(.ghost) [data-slot="'+i+'"]').boundingBox();
    return {x:r.x+r.width/2,y:r.y+r.height/2};
  };
  const touch=(type,pt)=>cd.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:pt?[pt]:[]});
  async function drag(from,to){
    const a=await point(from), b=await point(to);
    await touch('Start',a);
    for(let i=1;i<=5;i++)await touch('Move',{x:a.x+(b.x-a.x)*i/5,y:a.y+(b.y-a.y)*i/5});
    await p.waitForFunction(i=>document.querySelector('.fv-home:not(.ghost) .fv-drop')?.dataset.slot===String(i),to,{timeout:3000});
    return ev(()=>document.querySelector('.fv-home:not(.ghost) .fv-pick').dataset.drag);
  }
  const places=()=>ev(()=>[...document.querySelectorAll('.fv-home:not(.ghost) .fv-taken')].map(el=>
    [parseInt(el.textContent),el.dataset.slot]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join());
  const base='1,3,5,12,9', moved='1,4,5,12,9';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'routes',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');
  check(await start('[data-fv=test]')===base,'포격대 기본 배치');
  await until(53);
  check(await ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    const target=field.querySelectorAll('.foe b')[3];
    return target.dataset.assist==='2' && target.parentElement.getAttribute('aria-label').includes('우리 맹주 2명') &&
      !field.querySelector('.foe [data-crowd],.fv-strip:not(.foe) [data-assist]') &&
      getComputedStyle(target,'::before').content.includes('협공');
  }),'상대 4대에 우리 두 명 협공, 우리 피격과 구별');
  await until(94);
  check(!await p.locator('.fv-strip [data-assist]').count(),'지휘 뒤 협공 표시 해제');
  const first=await end();
  check(first.includes('결정타 · 상대 3대') && !first.includes('이번엔') && first.includes('36,649'),first);
  await tap('[data-edit]');await L.sleep(420);
  const map=()=>ev(()=>{
    const board=document.querySelector('.fv-home:not(.ghost) .fv-board');
    const cells=[...board.querySelectorAll('.fv-scout span')];
    return [board.querySelector('.fv-strike')?.innerText,cells.map(x=>x.dataset.hit||'-').join('/'),
      board.querySelector('.fv-finisher')?.textContent||'',cells.every(x=>x.scrollWidth<=x.clientWidth && x.scrollHeight<=x.clientHeight),
      board.querySelector('[data-slot="1"]').getBoundingClientRect().top];
  });
  const inspect=async y=>{
    const [title,values,last,fits,top]=await map();
    check(title==='지난 판 첫 4초 · 우리 2대\n3명에게 19,543 받음 · 9,380 줌' &&
      values==='8,355/6,235/-/-/4,953' && !last && fits && y===top,'2대에게 들어온 공격만 표시하고 칸 높이 유지');
  };
  const untouched=async()=>await places()===base && await ev(()=>!document.querySelector('.fv-drop,[data-drag]') &&
    document.querySelector('.fv-home:not(.ghost) [data-slot="12"]').getAttribute('aria-pressed')==='true');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(320);
    const original=await map();
    const period='[data-fv=period]';
    check(await ev(()=>document.querySelector('.fv-home:not(.ghost) [data-fv=period]').getBoundingClientRect().height>=44),'첫 탈락자 피해 비교 버튼');
    await tap(period);
    const early=await map();
    check(early[0].includes('우리 4대\n받은 피해 없음 · 5,081 줌') && early[1]==='-/-/-/-/-' &&
      !early[2] && early[3] && early[4]===original[4] && await untouched(),width+' · 끌지 않고 개전 피해 확인');
    await shot('early'+width);await tap(period);
    check(await untouched() && JSON.stringify(original)===JSON.stringify(await map()),width+' · 탈락 피해로 복귀');
    await shot('fall'+width);
    check((await drag(12,1))?.includes('1대와 교환') && await places()==='12,3,5,1,9',width+' · 맞바꾸기 미리 보기');
    const blank=await map();
    check(blank[0].includes('우리 4대\n받은 피해 없음 · 5,081 줌') && blank[1]==='-/-/-/-/-' && blank[4]===original[4],
      '첫 4초에 맹주에게 맞지 않은 4대, 결정타 기록과 구분');
    await shot('swap'+width);
    await touch('Cancel');
    check(await untouched() && JSON.stringify(original)===JSON.stringify(await map()),width+' · 중단하면 선택과 배치 유지');
    check((await drag(3,4))?.includes('앞줄 5칸') && await places()===moved,width+' · 다른 맹주 이동 미리 보기');
    await inspect(original[4]);
    await shot('move'+width);
    await touch('End');
    check(await places()===moved && await ev(()=>!document.querySelector('.fv-home [data-slot][aria-pressed=true]') &&
      document.querySelector('.fv-home:not(.ghost) .sr-scroll').scrollTop===0),width+' · 이동 한 번, 화면 고정');
    check(await ev(()=>{
      const panel=document.querySelector('.fv-home:not(.ghost) .sr-scroll'), box=el=>el.getBoundingClientRect();
      return [...panel.querySelectorAll('[data-drill],.fv-tactical')].every(b=>
        box(b).height>=44 && box(b).bottom<=box(panel).bottom && b.scrollWidth<=b.clientWidth);
    }),width+' · 진형 수정 뒤 상대와 지휘를 한 줄에 표시');
    await tap('[data-drill="2"]');await tap('[data-fv=place]');
    check(await ev(()=>{
      const panel=document.querySelector('.fv-home:not(.ghost)');
      return !!(panel.querySelector('.fv-strike') && panel.querySelector('[data-was="2"]') && panel.querySelector('[data-fv=restore]'));
    }),width+' · 같은 상대와 탭을 눌러도 이전 칸과 복기 유지');
    if(width!==320){
      await tap('[data-fv=restore]');check(await places()===base,'이전 배치 복원');
      await tap('[data-slot="12"]');
    }
  }
  const y=(await map())[4];
  await tap('[data-slot="4"]');
  await inspect(y);
  await tap('[data-slot="4"]');
  check((await map())[2]==='3대','선택 해제 뒤 결정타 복원');
  await drag(4,1);await touch('Move',{x:10,y:10});
  await p.waitForFunction(()=>document.querySelector('.fv-pick').dataset.drag?.includes('취소'),null,{timeout:3000});
  await L.sleep(220);await touch('End');await L.sleep(330);
  check(await places()===moved,'판 밖에서 놓으면 취소');
  check(await start('[data-fv=test]')===moved,'2대만 오른쪽 한 칸');
  check(!await p.locator('.fv-fight:not(.ghost) .fv-exchange').count(),'진형을 바꾸면 과거 피해 숨김');
  const win=await end();
  check(win.includes('패배 → 승리 · 2대 이동') && win.includes('36,649 → 4,282') &&
    win.includes('이번엔 우리 4대가 상대 3대에 결정타') && await ev(()=>b.defeatedBy[b.B[2].id]===b.A[3].id),win);
  check(await ev(()=>{
    const f=document.querySelector('.fv-fight:not(.ghost) .fv-opening');
    return b.hash()===2706139389 && f?.innerText==='첫 4초 · 공격한 맹주 수와 받은 피해\n옮긴 2대　3명 · 19,543 → 2명 · 10,985\n직접 준 피해　9,380 → 7,646\n상대 1대에게 받은 피해\n우리 2대 8,355 → 1대 8,405\n우리 1대　2명 · 10,294 → 3명 · 20,090\n상대 4대　2명 · 16,495 → 3명 · 25,180\n우리 4대 협공 합류 · 8,528 피해' &&
      f.scrollWidth<=f.clientWidth;
  }),'2대 이동 뒤 양쪽에서 받은 피해가 가장 크게 달라진 1대와 4대');
  check(!await p.locator('.fv-pair').count(),'같은 구역에서 붙은 적 수까지 같으면 두 칸 떨어진 적의 움직임으로 비교를 늘리지 않음');
  await shot('turn');
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'체험 배치와 결과를 저장하거나 공개하지 않음');
  await cd.detach();
};
