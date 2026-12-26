// 가방을 열어 등급별 자동 선택과 직접 판매, 잠금, 장비 상세와 소지품을 손으로 넘긴다.
'use strict';
module.exports = async (p,shot,L) => {
  const A=L.assert, ev=f=>p.evaluate(f);
  const tap=async q=>{await p.locator(q).first().tap({timeout:8000}); await L.sleep(330);};
  await L.newGame(p,{cls:'inf',name:'시험'}); await L.closeAll(p);
  await L.edit(p,function(){
    s.gold=800000; s.items.prot=5; s.tickets=3;
    s.gear={'bow.gale':2,'lance.A':3,'lance.A~hex':1,'sword.A+10':1,'sword.oath':1,'bow.A+16':1,'light.A':1};
    s.lock={'sword.oath':1,'bow.gale':1}; DS.G.quiet=true;
  });
  await ev(()=>{DS.ui.closeAll();DS.openMenu('bag');});await L.sleep(520);
  const fit=()=>ev(()=>{const box=document.querySelector('.menu .sb');return box.scrollWidth<=box.clientWidth+1&&
    [...box.querySelectorAll('.bagact button,.bagpages button,.lt2 button,.bpk button,.baghead button')].every(b=>b.scrollWidth<=b.clientWidth+1);});
  A(await fit(),'장비가 맨 위에 있고 단추가 잘리지 않음');await shot('bag');
  await tap('[data-bag-filter=leg]');
  A(await ev(()=>document.querySelectorAll('[data-loot-open]').length===2),'전설만 두 종류');
  await tap('[data-loot-bulk]');
  const ck='[data-loot-ck="bow.gale"]',lock='[data-bag-lock="bow.gale"]',sell='[data-loot-sellsel]';
  await shot('bulk');
  A(await p.locator(ck).isDisabled()&&!await p.locator(sell).count()&&await fit(),'전설은 직접 선택, 잠금 유지');
  await tap(lock);await tap(ck);await tap(lock);
  A(!await p.locator(sell).count(),'다시 잠그면 선택 해제');
  await tap(lock);await tap(ck);await shot('selected');await tap(sell);
  A(await ev(()=>document.querySelector('.mwarn').textContent.includes('2점')),'중복 전설 두 점 확인');
  await tap('.ov.modal [data-close]');A(await ev(()=>DS.G.save.gold===800000),'취소해도 그대로');
  await tap(sell);await tap('[data-loot-yes]');
  A(await ev(()=>{const s=DS.G.save;return !s.gear['bow.gale']&&s.gold===800000+DS.gear('bow.gale').sell*2&&s.gear['sword.oath']===1&&s.lock['sword.oath'];}),'고른 전설 두 점만 판매');
  await tap('[data-loot-bulk]');await tap('[data-loot-open="sword.oath"] .tx');
  A(await p.locator('[data-loot-sell]').isDisabled(),'상세 잠금');await tap('[data-loot-lock]');await shot('detail');
  await tap('[data-loot-sell]');await tap('[data-loot-yes]');
  A(await ev(()=>!DS.G.save.gear['sword.oath']),'상세에서도 한 점 판매');
  await tap('[data-bag-filter=w]');await tap('[data-loot-sort=score]');
  A(await ev(()=>[...document.querySelectorAll('[data-loot-open]')].every(r=>DS.gear(r.dataset.lootOpen).slot==='w')),'무기만');
  await tap('[data-loot-open="sword.A+10"] .tx');
  A(/45%/.test(await p.locator('[data-loot-enh]').innerText()),'+11 도전은 45%');
  await tap('[data-loot-enh]');await L.sleep(420);await shot('enh');
  A(await ev(()=>[...document.querySelectorAll('.ov')].at(-1).innerText.includes('45%')),'실제 강화창도 45%');
  await ev(()=>{DS.ui.closeAll();DS.openMenu('bag');});await L.sleep(450);
  await tap('[data-bag-page=items]');await shot('items');
  A(await ev(()=>!!document.querySelector('.irow')&&!document.querySelector('.lootbag')),'소지품');
  await tap('[data-bag-page=kits]');await shot('kits');
  A(await ev(()=>!!document.querySelector('[data-loot-dex]')&&!!document.querySelector('[data-recast]')),'도감과 제물');
};
