// 공지에서 시연한 뒤 별도로 격리된 저장에서 당첨자의 가방을 열어 본다.
'use strict';
module.exports = async function (p,shot,L) {
  const ev=f=>p.evaluate(f), A=L.assert, tap=async q=>{await p.locator(q).first().click({timeout:5000});await L.sleep(330);};
  const fit=()=>ev(()=>{const b=document.querySelector('.asura-preview');return !!b && b.clientWidth>0 && b.scrollWidth<=b.clientWidth+1;});
  await ev(()=>{DS.ui.closeAll();DS.asura.preview();});
  await L.sleep(800);
  A(await fit(),'공지 시연 폭');
  A(await ev(()=>{const b=document.querySelector('.asura-preview .bagtrade'); return b.getBoundingClientRect().bottom<=innerHeight;}),'아래 닫기까지 한 화면');
  await shot('preview');
  await tap('.asura-preview [data-replay]');
  await L.sleep(1250);await shot('gather');
  await L.sleep(570);
  await shot('impact');
  await tap('.asura-preview .nav-exit');
  A(await ev(()=>!document.querySelector('.asura-preview') && !DS.G.save),'시연 후 저장 없음');
  await ev(()=>{
    DS.G.save=DS.newSave('시험','inf');
    DS.asura.grant(DS.G.save);
    DS.G.quiet=true;
    DS.openMenu('bag');
  });
  await L.sleep(470);
  const row='[data-loot-open="sword.asura"]';
  A(await p.locator(row+' [data-bag-lock]').count()===0,'토벌 장비 잠금 해제 불가');
  await shot('bag');
  await tap('[data-loot-bulk]');
  A(await p.locator(row+' [data-loot-ck]').isDisabled(),'일괄 판매 불가');
  await tap('[data-loot-bulk]');
  await tap(row+' .tx');
  A(await p.locator('[data-loot-sell]').count()===0,'낱개 판매 불가');
  A(await ev(()=>{
    const img=document.querySelector('.ldet.asura-gear .asura-steel'),id=DS.asura.id;
    const icon=DS.iconCanvas('gear',id);
    return img&&img.complete&&img.naturalWidth>=640&&img.clientWidth>154&&
      icon.width>=128&&icon===DS.iconCanvas('gear',id+'+10')&&icon!==DS.iconCanvas('gear','sword.oath');
  }),'상세 원화와 강화 전후의 전용 검 그림');
  await shot('sword');
  await tap('[data-asura-watch]');
  A(await fit(),'장비 상세에서 기술 확인');
  await tap('.asura-preview .bagtrade [data-close]');
  A(await ev(()=>DS.G.save.gear[DS.asura.id]===1),'시연 후 한 자루 유지');
  await ev(()=>{
    DS.ui.closeAll();
    const s=DS.G.save;
    DS.equip(s,s.chars[s.hero],DS.asura.id);
    DS.charSheetOpen(s.hero);
  });
  await L.sleep(420);
  const sk='[data-pfold="csk"]';
  A(await p.locator(sk).first().evaluate(b=>b.textContent.includes('아수라파천무')),'장착 후 기술 목록');
  if (await p.locator(sk).first().getAttribute('aria-expanded')==='false') await tap(sk);
  await tap('.cs2 [data-asura-watch]');
  A(await fit(),'장착한 무기의 기술 시연');
  await tap('.asura-preview .nav-exit');
};
