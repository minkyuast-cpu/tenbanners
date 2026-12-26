// 격리된 전당과 가방에서 점수순, 전투력순, 실제 착용자의 장비 가치가 서로 섞이지 않는지 본다.
'use strict';
module.exports=async function(page,shot,L){
  const ev=f=>page.evaluate(f),A=L.assert;
  const tap=async s=>{await page.locator(s).last().tap({timeout:10000});await L.sleep(420);};
  await L.newGame(page,{cls:'inf'});await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save;
    DS.G.quiet=true;s.opt.hunt=false;s.opt.cine='off';
    DS.houseOpen(s,'mag',null,3);DS.mercTidy(s);DS.pSync(s);
    s.gear={'sword.A+7':1,'sword.A':1,'bow.A':1,'lance.B':1,'staff.A':1};
    s.items.prot=1;s.chars[s.hero].w='sword.A+2';DS.rebuildParty();
    const M=DS.hallMock({me:'uMe00001',docs:{}});
    for(let i=1;i<=3;i++){
      const id='uFr0000'+i,c=DS.hallSnap(s,'h');c.pow=i===1?999999:1;if(i>1){c.atk*=2;c.hp*=2;}c.name=['','솔','달','별'][i];
      M.docs[id]={v:1,fc:DS.hallCode(id),c,name:c.name,house:'',pt:1500-100*i,wl:[0,0],dr:[0,0],r:[],at:Date.now()};
    }
    DS.hallOpen('rank');
  });
  await L.sleep(680);
  const peak=await ev(()=>[...document.querySelectorAll('.hallov .hlpeak')].map(e=>[e.innerText,e.querySelector('b').innerText,e.clientWidth>=e.scrollWidth-1]));
  console.log(peak);
  A(peak.length===2&&peak.every(x=>x[2])&&+peak[1][1].replace(/\D/g,'')===await ev(()=>Math.max(...DS.hallRank(DS.G.save).list.map(x=>x.champ.pow)))&&peak[1][0].includes('외 1명')&&
     +peak[0][1].replace(/\D/g,'')===await ev(()=>Math.max(...DS.hallCands(DS.G.save).map(r=>r.pow))),'후보와 조회한 챔프의 최고 전투력, 공동 최고');
  await shot('peak');
  await L.closeAll(page);await ev(()=>DS.openMenu('bag'));await L.sleep(500);
  await tap('[data-bag-page=items]');
  A(await ev(()=>{const prices=[...document.querySelectorAll('.irow .bagprice')].map(e=>e.innerText);return prices.includes('비매품')&&prices.includes('개당 '+DS.ITEMS.herb.price+'골드');}),'소모품의 낱개 값과 비매품 구분');
  await tap('[data-bag-page=gear]');
  await tap('[data-loot-sort=score]');
  A(await ev(()=>{
    const rows=[...document.querySelectorAll('[data-loot-open]')];
    let prev=Infinity;
    return rows.length===5 && rows.every(r=>{
      const score=DS.gearScore(DS.gear(r.dataset.lootOpen)),val=r.querySelector('.gvalue');
      const ok=prev>=score&&val.innerText==='가치 '+score&&val.getBoundingClientRect().right<=innerWidth;
      prev=score;return ok;
    });
  }),'가치 표시와 좋은 순 일치');
  const up='[data-loot-open="sword.A+7"]';
  await page.locator(up).scrollIntoViewIfNeeded();await L.sleep(300);await shot('bag');await tap(up+' .gvalue');
  const cmp=await ev(()=>[...document.querySelectorAll('.ldet .lcmp .gvalue')].map(e=>e.innerText));
  console.log(cmp);
  A(cmp.length>=2&&cmp.some(s=>s.includes('+'))&&new Set(cmp).size>1,'같은 무기를 쓰는 두 병과의 가치와 증감');
  await shot('compare');await L.closeAll(page);
  const id=await ev(()=>'c'+DS.G.save.hero),sel='#chips [data-u="'+id+'"]';
  if(await ev(()=>DS.G.sel!=='c'+DS.G.save.hero))await tap(sel);
  await tap(sel);await tap('[data-gslot="w"]');
  A(await ev(()=>{
    const s=DS.G.save,ch=s.chars[s.hero],cur=DS.gear(ch.w);
    const item=id=>document.querySelector('[data-on="'+id+'"] .gvalue');
    return document.querySelector('.gpk-cur .gvalue').innerText==='가치 '+DS.gearScore(cur,ch)&&
      item('sword.A+7').querySelector('.gain')&&!!item('sword.A').querySelector('.loss')&&DS.gearValue(null,ch)===0;
  }),'무기 교체 창에서 가치 상승과 하락 구분');
  await shot('slot');
  await tap('[data-on="sword.A+7"]');
  A(await ev(()=>{const s=DS.G.save;return s.chars[s.hero].w==='sword.A+7'&&s.gear['sword.A+2']===1;}),'한 번에 장착하고 전 장비는 가방으로');
};
