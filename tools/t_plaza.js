// 전당 위 중앙광장. 간판, 원형 객석, 메뉴 검색이 같은 연무장을 연다.
'use strict';
module.exports=async (p,shot,L)=>{
  const ev=(f,v)=>p.evaluate(f,v),wait=L.sleep,A=L.assert;
  const tap=async s=>{await p.locator(s).last().tap({timeout:7000});await wait(480);};
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await L.edit(p,function(){DS.houseOpenN(s,3);s.opt.hunt=false;s.opt.speed=2;});
  const title='.ov.arena:not(.ghost) .ar-head';
  const check=async()=>{
    await p.waitForSelector(title,{timeout:9000});await wait(420);
    const t=await p.locator(title).last().textContent();
    A(t.includes('연무장')&&t.includes('엑스포아파트 중앙광장'),'광장에서 연무장 열기 '+t);
    A(await ev(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll('.ov.arena:not(.ghost)').length===1),'한 번에 한 창만');
  };
  for(const sign of [true,false]){
    await ev(()=>{DS.ui.closeAll();DS.G.quiet=true;DS.enterZone('haemil',null,{x:8,y:6});});
    await wait(2000);await L.closeAll(p);await wait(620);
    const xy=await ev(sign=>{
      const g=DS.G,v=g.view,ps=g.zone.pois,cv=v.cv.getBoundingClientRect();
      const a=ps.find(p=>p.kind==='arena'),hall=ps.find(p=>p.kind==='hall');
      if(!a||a.t!=='shop'||ps.some(p=>p.t==='arena')||hall.x!==a.x||hall.y<=a.y)return null;
      const b=sign?v.shopSigns.find(z=>z.poi.kind==='arena'):v.screenOf(a.bx+1,a.by);
      return b&&[cv.left+b.x,cv.top+b.y,a.label,a.sub];
    },sign);
    A(xy&&xy[2]==='중앙광장'&&xy[3]==='연무장','전당 위 광장 '+JSON.stringify(xy));
    await shot(sign?'plaza':'seats');await p.touchscreen.tap(xy[0],xy[1]);await check();
    A(await ev(()=>{const g=DS.G,a=g.zone.pois.find(p=>p.kind==='arena'),u=g.sim.byId[g.sel];return u.x===a.x&&u.y===a.y;}),'광장 입구까지 이동');
    await shot(sign?'duel':'pick');await tap(title+' [data-ar=x]');
  }
  await ev(()=>DS.openTownWork());await wait(480);await tap('.twork .findgo');
  for(const q of ['콜로세움','엑스포아파트','연무장','중앙광장']){
    await p.locator('.findmenu input').fill(q);
    A(await p.locator('.findmenu [data-place=arena]').isVisible(),q+' 검색');
  }
  await tap('.findmenu [data-place=arena]');await check();
};
