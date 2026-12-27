// 별도 보상을 받은 저장으로만 상세와 기술 시연을 연다. 유저의 전당이나 저장소에는 연결하지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=f=>p.evaluate(f),A=L.assert,click=async q=>{await p.locator(q).first().click({timeout:4500});await L.sleep(300);};
  const ok=()=>ev(()=>{const b=document.querySelector('.asura-preview');return b&&b.textContent.includes('真아수라파천무')&&b.textContent.includes('아수라파천무 피해의 1.5배')&&b.scrollWidth<=b.clientWidth+1;});
  A(await ev(()=>{
    DS.ui.closeAll();
    const s=DS.G.save=DS.newSave('시연','inf'),R=DS.asura;

    if(DS.legDex(s).some(x=>x.id===R.trueId))return false;
    DS.G.quiet=true;
    if(!R.grant(s,true)||R.grant(s)||R.has(s))return false;
    DS.openMenu('bag');
    const icon=id=>DS.iconCanvas('gear',id);
    return icon(R.trueId).width===160&&icon(R.trueId)===icon(R.trueId+'+10')&&icon(R.id).toDataURL()!==icon(R.trueId).toDataURL()&&R.panel()!==R.panel(true);
  }),'미발견 도감 제외 · 두 검 그림 구별');
  await L.sleep(400);await shot('winner');
  await click('[data-loot-open="sword.trueasura"] .tx');
  A(await ev(()=>{const img=document.querySelector('.ldet.asura-gear .asura-steel');return img&&img.complete&&img.naturalWidth===960&&!document.querySelector('[data-loot-sell]');}),'상세 원화와 판매 방지');
  await shot('sword');
  await click('[data-asura-watch]');
  A(await ok(),'상세에서 시연');
  await L.sleep(520);await shot('rise');
  await L.sleep(740);await shot('rise_full');
  await L.sleep(425);await shot('tide');
  await click('.asura-preview .nav-exit');
  await ev(()=>{DS.ui.closeAll();const s=DS.G.save;DS.equip(s,s.chars[s.hero],DS.asura.trueId);DS.charSheetOpen(s.hero);});
  await L.sleep(400);
  const q='[data-pfold="csk"]';
  A(await p.locator(q).first().evaluate(b=>b.textContent.includes('真아수라파천무')),'장착한 가문의 기술 칸');
  if(await p.locator(q).first().getAttribute('aria-expanded')==='false')await click(q);
  await click('.cs2 [data-asura-watch]');
  A(await ok(),'장착 후에도 같은 시연');
  await click('.asura-preview .nav-exit');
};
