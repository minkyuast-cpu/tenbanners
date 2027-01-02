// 수비대 917. 네 수 모두 다음 판정 전에 끝나는 34초를 지나 24초와 첫 수로 돌아간다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,parry,end}=require('./fiveplay')(p), check=L.assert;
  const field='.fv-fight:not(.ghost)', keys=field+' [data-return]', panel=field+' .fv-trials';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'home',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="1"]');
  for(const slot of [1,4,5,9,5,13,12,14])await tap('[data-slot="'+slot+'"]');
  const lineup='4,3,9,14,13';
  check(await start('[data-fv=test]')===lineup,'수비대 체험 진형');
  await until(1800);await p.waitForSelector(field+' [data-rescue]');
  check(await ev(()=>b.hash()===3493804608 && b.tick===833) && !await p.$(keys),'첫 승에서 34초 한 수만 제안');
  async function from(key,sec){
    check(await start(key)===lineup,'같은 진형으로 '+sec+'초 다시 지휘');
    if(sec>4)await p.waitForFunction(s=>document.querySelector('.fv-fight:not(.ghost) .fv-resume')?.textContent.includes(s+'초 지휘 전 · '+(s-4)+'초부터'),sec);
    await until(sec*20-35);
  }
  await from('[data-rescue]',34);
  await p.waitForFunction(()=>{
    const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="3"]');
    if(!k)return false;
    k.click();return true;
  });
  await end();
  check(await ev(()=>b.hash()===3288699997 && b.tick===804) && await p.$eval(panel,k=>{
    const s=k.innerText;
    return s.includes('34초 지휘') && !s.includes('44초') && s.includes('41.6초') && s.includes('40.2초') &&
      (s.match(/승리 4명/g)||[]).length===2 && k.querySelector('[aria-current]').textContent.includes('돌파');
  }),'44초 판정 전에 끝난 두 판의 종료 시각과 최종 생존 수');
  check(await p.$eval(field+' [data-trial]',k=>k.textContent.includes('패링 / 엇박 돌파')) &&
    await p.$eval(field+' [data-retry]',k=>k.textContent==='다음 상대'),'남은 수와 다음 상대 유지');
  for(const [width,height] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width,height});await L.sleep(360);
    check(await p.$$eval(keys,buttons=>buttons.map(k=>k.dataset.return).join()==='4,14,24' &&
      buttons.every(k=>{
        const r=k.getBoundingClientRect();
        return r.left>=-1 && r.top>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1 &&
          Math.min(r.width,r.height)>=44 && k.scrollWidth<=k.clientWidth+1;
      })) && await p.$eval(panel,k=>[k,...k.children].every(e=>e.scrollWidth<=e.clientWidth+1)),
      width+' · 앞선 세 지휘의 터치 영역과 결과 비교');
    await shot('orders-'+width);
  }
  await from('[data-return="24"]',24);await parry();await end();
  check(await ev(()=>b.hash()===207057181) && await p.$eval(panel,k=>k.textContent.includes('24초 지휘') &&
    k.textContent.includes('34초 생존') && !k.textContent.includes('돌파 · 이번')) &&
    await p.$$eval(keys,buttons=>buttons.map(k=>k.dataset.return).join()==='4,14'),'24초부터 다시 겨뤄 그 수만 비교');
  await from('[data-return="4"]',4);await parry();await end();
  check(await ev(()=>b.hash()===211459228 && b.tick===642 && b.A.every(u=>!u.dead) &&
    !DS.G.save.five && !Object.keys(db.docs).length) && !await p.$(keys) &&
    await p.$eval(field+' .fv-survivors',k=>k.textContent.includes('전원 생존 성공')),'첫 수 패링으로 전원 생존, 명단과 저장 보존');
  await shot('all');
};
