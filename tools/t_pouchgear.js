// 가방에 강화한 두 종류를 함께 넣어 상세와 장착 직전의 수치를 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,tap=async q=>{await p.locator(q).first().tap({timeout:8000});await L.sleep(480);};
  await L.newGame(p,{cls:'inf',plain:true,name:'첫눈'});await L.closeAll(p);
  await L.edit(p,function(){
    DS.G.quiet=true;
    s.gear={'heavy.pouch+3':1,'heavy.truepouch+8':1};
  });
  await p.evaluate(()=>{DS.ui.closeAll();DS.openMenu('bag');});await L.sleep(550);
  await shot('bag');
  for(const [id,gold] of [['heavy.pouch+3',5],['heavy.truepouch+8',11]]){
    const row='[data-loot-open="'+id+'"]';
    A(await p.locator(row).evaluate((e,n)=>{
      const chips=[...e.querySelectorAll('.sch')];
      return e.scrollWidth<=e.clientWidth+1&&chips.some(c=>c.matches('.up')&&c.textContent==='사냥 골드'+n+'배')&&
        chips.some(c=>c.matches('.dn')&&c.textContent==='최대 HP−90%')&&!e.textContent.includes('방어구 HP');
    },gold),'가방의 강화 배율과 HP 감소');
    const check=async sel=>A(await p.locator(sel).evaluate((e,n)=>{
      const opts=e.querySelector('.pouch-opts');
      return e.querySelectorAll('.pouch-opts').length===1&&opts.textContent.includes('사냥 골드 '+n+'배')&&
        opts.textContent.includes('착용자 최대 HP −90% (10%만 남음)')&&!e.textContent.includes('방어구 HP')&&
        opts.scrollWidth<=opts.clientWidth+1;
    },gold),'강화한 갑옷의 두 옵션을 한곳에 표시');
    await tap(row+' .tx');await check('.gear-detail');await shot('detail'+gold);
    await tap('.gear-detail [data-close]');
    await tap('[data-wearpick="'+id+'"]');await check('.row .tx:has(.pouch-opts)');await shot('wear'+gold);
    await tap('[data-wear]');
    A(await p.evaluate(key=>{const s=DS.G.save;return s.chars[s.hero].a===key;},id),'같은 장비 장착');
  }
};
