// 돌격대 812. 2대를 7번 칸에 둔 첫 승에서 14초의 지휘 하나만 바꾼다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,end}=require('./fiveplay')(p), check=L.assert;
  const field='.fv-fight:not(.ghost)', goal=field+' [data-rescue]', panel=field+' .fv-survivors';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'home',docs:{}});DS.hallOpen();});
  const save=()=>ev(()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]));
  const initial=await save();
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  await tap('[data-slot="3"]');await tap('[data-slot="7"]');
  check(await start('[data-fv=test]')==='1,7,5,12,9','2대만 옮긴 진형');
  await until(1800);await p.waitForSelector(goal);
  check(await ev(()=>b.hash()===1707839775 && b.tick===785 && b.win==='ally') &&
    await p.$eval(goal,k=>k.textContent.includes('첫 탈락 3대 · 19.6초') && k.textContent.includes('14초 다시 지휘')) &&
    !await p.$(panel),'첫 승, 3대가 쓰러지기 전의 지휘');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(330);
    check(await p.$eval(goal,k=>{
      const r=k.getBoundingClientRect(), children=Array.from(k.children,x=>x.getBoundingClientRect());
      return r.height>=44 && r.left>=0 && r.right<=innerWidth+1 && r.bottom<=innerHeight &&
        k.scrollWidth<=k.clientWidth+1 && children[0].right<=children[1].left && children[2].right<=children[3].left;
    }),width+' · 목표와 재지휘를 한 번에 누름');
    await shot('offer-'+width);
  }
  async function order(key,grade,hash){
    check(await start(key)==='1,7,5,12,9','같은 진형으로 복귀');
    // 앞선 지휘는 여러 프레임에 나눠 처리한다. 0보다 큰 첫 틱은 재생 시작점이 아니다.
    const ready=await p.waitForFunction(()=>{
      const note=document.querySelector('.fv-fight:not(.ghost) .fv-resume')?.textContent;
      if(note?.includes('14초 지휘 전 · 10초부터') || b.tick>200)return [b.tick,note];
    });
    const [tick,note]=await ready.jsonValue();
    check(tick===200 && note.includes('14초 지휘 전 · 10초부터'),'같은 대진의 10초부터 재생 '+tick+' '+note);
    await until(245);
    await p.waitForFunction(g=>{
      const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="'+g+'"]');
      if(!k)return false;
      k.click();return true;
    },grade);
    await end();
    check(await ev(h=>b.hash()===h,hash),'14초 지휘 '+grade+'의 전투 결과');
    return p.$eval(panel,k=>k.textContent);
  }
  const tied=await order('[data-rescue]',4,3332192);
  check(tied.includes('최고 2명 → 이번 2명') && !tied.includes('성공') &&
    await p.$(field+' [data-trial]') && !await p.$(goal),'엇박 승리, 목표 유지와 미기록 수 우선');
  check(await p.$$eval(field+' [data-return]',keys=>keys.length===1 && keys[0].dataset.return==='4') &&
    await p.$eval(field+' .fv-trials',k=>(k.innerText.match(/승리 2명/g)||[]).length===2),'생존 동률일 때 첫 수를 한 번만 표시');
  await shot('same');
  const better=await order('[data-trial]',3,899362351);
  check(better.includes('성공') && better.includes('최고 2명 → 이번 3명') &&
    await p.$eval(panel+' .fv-saved',k=>k.textContent==='3대구출' && getComputedStyle(k).display==='block') &&
    await p.$eval(field+' [data-retry]',k=>k.textContent==='다음 상대'),'돌파 승리, 추가 생존자와 다음 상대 유지');
  check(!await p.$(field+' [data-return]') && await p.$eval(field+' .fv-trials',k=>
    k.innerText.includes('승리 3명') && (k.innerText.match(/승리 2명/g)||[]).length===2),'최고 기록을 넘으면 앞선 지휘 제안 없이 세 판의 결과 비교');
  await shot('more');
  const lost=await order('[data-trial]',2,939156699);
  check(lost.includes('최고 3명 → 이번 0명') && lost.includes('4명 이상') &&
    !await p.$(goal) && await p.$(field+' [data-rewind]'),'패링 패배, 최고 기록 유지와 패배 복기');
  check(await p.$eval(field+' .fv-trials',k=>k.innerText.includes('패배 0명') && k.innerText.includes('승리 3명') &&
    (k.innerText.match(/승리 2명/g)||[]).length===2),'네 수의 승패와 실제 생존 인원 보존');
  await shot('loss');
  await tap('[data-edit]');
  check(await ev(()=>document.querySelector('.fv-drills small').textContent.includes('1 / 3')),'승리 기록 보존');
  await start('[data-fv=test]');await until(1800);await p.waitForSelector(field+' .fv-report');
  check(!await p.$(panel) && await save()===initial,'진형 화면을 거쳐 시작하면 도전 종료, 저장과 명단 유지');
};
