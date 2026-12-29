// 실제 확인과 재시도 단추를 누른다. 추첨에만 고정값을 넘기고 결과와 저장, 중단을 확인한다.
'use strict';
module.exports = async function (page,shot,L) {
  const A=L.assert, ev=(f,arg)=>page.evaluate(f,arg);
  await L.newGame(page,{cls:'inf'}); await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save; DS.G.quiet=true; s.gold=50000000; s.items.prot=5;
    const roll=DS.enhance;
    window.calls=0;
    DS.enhance=(s,ref)=>{window.calls++;return roll(s,ref,()=>window.chance);};
  });
  async function go(id,win,hot,prot=false,calm=false) {
    const pre=await ev(({id,win,prot,calm})=>{
      const s=DS.G.save;
      DS.gfxOpt.calm=calm;window.chance=win?0:.99999;DS.ui.closeAll();
      const n=window.calls, money=s.gold, charms=s.items.prot, g=DS.gear(id), next=g.base+'+'+(g.enh+1);
      s.gear={[id]:1};const dialog=DS.forgeOpen({id});
      document.querySelector(prot?'#protEnh':'#yesEnh').click();
      const confirm=document.querySelector('#yesRisk');
      if(confirm){confirm.click();confirm.click();}
      const box=dialog.querySelector('.forge'), copy=DS.Save.load();
      return {hot:!!box.querySelector('.anvil canvas'),spent:money-s.gold===DS.enhCost(g),one:window.calls===n+1,
        count:s.items.prot===charms-(prot?1:0),saved:copy.gold===s.gold&&!!copy.gear[next]===win,
        kept:!!s.gear[id], pending:!box.classList.contains('ok')&&!box.classList.contains('fail')};
    },{id,win,prot,calm});
    A(pre.hot===hot&&pre.spent&&pre.one&&pre.count&&pre.saved&&pre.kept===(!win&&(prot||id.includes('oath')))&&pre.pending===!(calm&&hot),id+' '+JSON.stringify(pre));
  }
  await go('sword.A+3',true,false);
  await go('sword.A+5',false,false,true);
  await page.waitForSelector('.forge.kept');
  await go('sword.A+4',true,true);
  await L.sleep(770);await shot('hammer');
  await page.waitForSelector('.forge.ok #againEnh:enabled');await shot('win');
  A(await ev(()=>document.querySelector('.forge.ok .fr').textContent.includes('+5')),'50% 경계와 성공');
  A(await ev(()=>{
    const a=document.querySelector('.forge.ok .anvil');
    const b=document.querySelector('#againProt');
    return a.scrollHeight<=a.clientHeight+1&&a.scrollWidth<=a.clientWidth+1&&b.scrollWidth<=b.clientWidth+1;
  }),'장착 추천과 함께 칼 전체 표시');
  await ev(()=>{window.chance=.999;document.querySelector('#againEnh').click();document.querySelector('#yesRisk').click();});
  await page.waitForSelector('.forge.hot.fail .broken');await L.sleep(750);await shot('break');
  A(await ev(()=>{const b=document.querySelector('.forge.hot.fail');return b.scrollWidth<=b.clientWidth+1;}),'파괴 결과 너비');
  A(await ev(()=>!DS.Save.load().gear['sword.A+5']&&window.calls===4),'재시도 파괴 1회');
  await go('sword.oath+5',false,true,false,true);
  A(await ev(()=>!!document.querySelector('.ov:not(.ghost) .forge.hot.kept.quiet')&&!document.querySelector('.ov:not(.ghost) .broken')),'안 부서지는 장비는 실패에도 유지');
  await shot('kept');
  await go('sword.A+15',true,true);
  await ev(()=>DS.ui.closeAll());await L.sleep(2300);
  A(await ev(()=>window.calls===6&&!!DS.Save.load().gear['sword.A+16']&&!document.querySelector('.ov.enhov')),'도중 닫은 뒤에도 저장과 시도 수 유지');
  // 강화 연출을 건너뛰어도 복주머니의 등급과 잠금, 초기화된 단계가 저장에 남는다.
  const pouch=await ev(()=>{
    const s=DS.G.save,k=DS.bellGift.trueId;
    DS.bellGift.grant(s,true);
    window.chance=0;
    let item=k;
    for(let n=0;n<3;n++)item=DS.enhance(s,{id:item}).to.id;
    return item;
  });
  await go(pouch,false,true);
  await ev(()=>DS.ui.closeAll());await L.sleep(2300);
  A(await ev(()=>{
    const k=DS.bellGift.trueId;
    return window.calls===10&&[DS.G.save,DS.Save.load()].every(s=>s.gear[k]===1&&s.lock[k]&&!s.gear[k+'+3']&&DS.bellGift.has(s,true));
  }),'복주머니 실패 연출 도중 닫아도 같은 등급 한 벌이 +0으로 남는다');
};
