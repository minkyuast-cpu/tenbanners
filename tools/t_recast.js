// 5.44.1 가방의 잠긴 전설을 한 번만 풀어 세 점을 고르고, 취소와 저장 뒤를 확인한다.
'use strict';
module.exports=async function(page,shot,L){
  const ev=(f,a)=>page.evaluate(f,a), A=L.assert, root='.rc-ov:not(.ghost) ';
  const tap=async sel=>{
    const el=page.locator(sel).first();
    await el.scrollIntoViewIfNeeded({timeout:5000});
    await L.sleep(190);
    if(await ev(()=>navigator.maxTouchPoints))await el.tap({timeout:5000});else await el.click({timeout:5000});
    await L.sleep(220);
  };
  const fits=async()=>ev(root=>[...document.querySelectorAll(root+'.rc, '+root+'.rc-list, '+root+'button')].every(e=>{
    const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+2&&
       (e.tagName!=='BUTTON'||r.height>=44&&r.width>=44)&&(e.closest('.rc-list')||r.bottom<=innerHeight+1);
  }),root);
  await L.newGame(page,{cls:'inf',name:'나루'});await L.closeAll(page);
  const ids=await ev(()=>{
    const s=DS.G.save;
    DS.G.quiet=true;
    const z=DS.legDex(s).filter(x=>x.kind==='zone'),w=z.filter(x=>DS.gear(x.id).slot==='w').map(x=>x.id),a=z.filter(x=>DS.gear(x.id).slot==='a').map(x=>x.id);
    [w[0],w[0],w[0],a[0],a[1],a[2],w[3]+'+6'].forEach(id=>DS.lootPut(s,id,{at:'들판'}));
    Object.keys(s.gear).forEach(id=>s.lock[id]=1); // 직접 잠근 장비만 이번 제물로 허용한다.
    DS.ui.persist();DS.openMenu('bag'); document.querySelector('[data-bag-page=kits]').click();
    return [w[0],a[0]];
  });
  await L.sleep(480);await shot('bag');
  A(await ev(()=>document.querySelector('[data-recast]').getBoundingClientRect().width>=178),'entry is visible in the bag');
  await tap('[data-recast]');await shot('locked');
  A(await fits(),'scrollable inventory and accessible action strip');
  const pick=i=>tap(root+'[data-pick="'+i+'"]');
  await pick(0);await pick(0);await pick(0);await pick(1);await pick(1);
  A(await fits()&&await page.locator(root+'.rc-tray strong').innerText()==='전설 장비','two weapons and an armor allow both slots');
  await tap(root+'[data-review]');await shot('mixed');await tap(root+'[data-edit]');
  await tap(root+'[data-remove="2"]');await pick(0);
  A(await fits()&&await page.locator(root+'.rc-tray strong').innerText()==='전설 무기','three copies guarantee weapon');
  await shot('weapons');await tap(root+'[data-review]');await tap(root+'header [data-close]');
  A(await ev(ids=>ids.every(id=>DS.G.save.lock[id])&&DS.G.save.gear[ids[0]]===3,ids),'cancel keeps count and lock');
  await tap('[data-recast]');await pick(0);await pick(0);await pick(0);await pick(0);
  await tap(root+'[data-review]');await shot('confirm');
  A(await fits(),'all choices visible on confirmation');
  await tap(root+'[data-offer]');
  A(await fits()&&await page.locator(root+'.rc-prize').count()===1,'result fits');
  await shot('prize');
  await tap(root+'footer [data-close]');
  A(await ev(ids=>{
    const s=DS.G.save,t=DS.Save.read(DS.Save.raw());
    return [s,t].every(x=>{
      const won=Object.keys(x.gear).filter(k=>x.gh[k]&&x.gh[k].at==='전설 제물');
      return won.length===1&&x.gear[won[0]]===1&&!x.lock[won[0]]&&DS.gear(won[0]).slot==='w'&&x.gear[ids[1]]===1&&
        !x.gear[ids[0]]&&DS.legFound(x,ids[0])===1&&x.offered.length===1;
    });
  },ids),'paid once, different unlocked weapon, untouched armor and old discovery survive reload');
};
