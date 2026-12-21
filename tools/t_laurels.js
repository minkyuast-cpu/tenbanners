// 같은 보상으로 들판과 바닷가를 비교하고 별이 모자라거나 픽셀 모드면 본래 그림인지 확인한다.
'use strict';
module.exports = async function(page,shot,L) {
  const A=L.assert, run=fn=>page.evaluate(fn), base='.ov.res26:not(.ghost) .result.rsplit';
  await L.newGame(page,{cls:'inf',name:'김가람'}); await L.closeAll(page);
  const check=async(id,mode)=>{
    await page.evaluate(({id,mode})=>{
      const g=DS.G;
      g.save.opt.cine='off'; g.gain={exp:501,gold:0,loot:[]}; g.stats={kills:{}};
      g.lost=mode==='loss'?[{n:'다래',type:'m_sword'}]:[];
      if(mode==='pixel') DS.setArt('pixel');
      window.left=false;
      DS.showResult(DS.scn(id),{gold:15830,items:{herb:3},tickets:id===8?1:0,crest:id===8,joins:[],drops:[],first:true},()=>{window.left=true;});
      DS.xbSkip();
      if(mode==='volcano') DS.ui.toast('낮은 레벨로 이겼다. 골드 +1,235, 강화 보호 부적 1개',5500);
    },{id,mode});
    await page.waitForSelector(base+' .rfoot [data-close]',{timeout:3500});
    const before=await run(()=>DS.G.save.gold);
    await page.waitForFunction(sel=>document.querySelector(sel+' .rw [data-cu]').textContent==='+15,830',base,{timeout:4000});
    await page.waitForTimeout(1250);
    const result=await page.$eval(base,box=>{
      const art=box.querySelector('.victory-art'), button=box.querySelector('.rfoot [data-close]').getBoundingClientRect(), amount=box.querySelector('.rw [data-cu]');
      const header=box.querySelector('.rhead').getBoundingClientRect();
      return {motion:getComputedStyle(box.querySelector('.rw .slot'),'::after').animationName,sky:art&&art.getContext('2d').getImageData(16,24,1,1).data.join(','),
        title:box.querySelector('.rn').textContent,stars:box.querySelectorAll('.rstars .st:not(.off)').length,
        fits:box.querySelector('.strl').getBoundingClientRect().top >= header.bottom && [...box.querySelectorAll('.rbody,.rw,.rfoot')].every(el=>el.scrollWidth<=el.clientWidth+1) &&
          [...box.querySelectorAll('.rhead h2,.rhead .rn,.rhead .rstars')].every(el=>{
            const r=el.getBoundingClientRect();
            return r.bottom<=header.bottom+1 && r.left>=0 && r.right<=innerWidth;
          }),
        button:button.height>=44&&button.bottom<=innerHeight+1,
        amount:amount.textContent,slots:box.querySelectorAll('.rw .slot').length, gold:DS.G.save.gold};
    });
    await shot(mode);
    if(mode==='volcano') A(await run(()=>document.getElementById('toast').getBoundingClientRect().bottom<=document.querySelector('.ov.res26:not(.ghost) .rstars').getBoundingClientRect().top),'award message stays clear of stars');
    if(mode!=='dawn') A(result.motion==='none','respects reduced motion');
    A(result.stars===(mode==='loss'?2:3) && !!result.sky===(mode!=='loss'&&mode!=='pixel'),'earned stars and scene '+mode);
    A(result.fits && result.button && result.title.includes('시나리오 '+id),'fits '+mode);
    A(result.gold===before && result.amount==='+15,830' && result.slots===(id===8?4:2),'reward values '+mode);
    await page.click(base+' .rfoot [data-close]',{timeout:3000});
    await page.waitForFunction(()=>window.left,null,{timeout:3500});
    await L.closeAll(page);
    return result.sky;
  };
  const a=await check(1,'dawn');
  await page.emulateMedia({reducedMotion:'reduce'});
  const b=await check(8,'sea');
  A(a!==b,'the scenery changes');
  await check(29,'volcano'); await check(28,'snow');
  await check(2,'loss'); await check(4,'pixel');
};
