// 돌격대 812. 같은 시각이어도 지휘가 다르면 비교하지 않는다. 엇박의 실적은 발동 뒤에 쌓인다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,parry,end}=require('./fiveplay')(p);
  const card='.fv-fight:not(.ghost) .fv-branch';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'branch',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=tactics]');
  await start('[data-fv=test]');
  await until(44);await parry();await end();
  const initial=await ev(()=>b.hash());
  async function choose(sec,order){
    await until(sec*20-35);
    await p.waitForFunction(n=>{
      const k=document.querySelector('.fv-fight:not(.ghost) .hit[data-order="'+n+'"]');
      if(!k)return false;
      k.click();return true;
    },order);
  }
  async function split(order){
    await start('[data-return="14"]');
    await choose(14,3);await choose(24,order);await end();
    check(await ev(()=>b.hash())===(order===3?892135455:2102369812) && !await p.$(card),'14초 돌파 뒤 '+(order===3?'돌파':'엇박 돌파'));
    await start('[data-back]');
    await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost) .fv-resume')?.textContent);
  }
  await split(3);
  await end();
  check(await ev(()=>b.hash())===initial && !await p.$(card),'24초 자동 방어로 되돌리면 직전 돌파와 비교하지 않음');
  await split(4);
  await choose(24,4);await end();
  const text=await p.locator(card).innerText();
  check(await ev(()=>b.hash()===3217881878 && b.win==='ally') &&
    ['같은 24초 엇박 돌파 · 상대 돌파','3,519 추가','10,121 추가','26.5~29초 직접 준 피해','8,537 → 22,773'].every(s=>text.includes(s)),
    '엇박 돌파의 추가 피해와 발동 중 직접 준 피해 구분');
  check(!await p.$('[data-back]') && await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'복귀 기록과 저장 분리');
  await shot('late');
};
