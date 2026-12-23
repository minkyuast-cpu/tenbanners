// 메뉴 찾기에 등록된 32곳을 모두 열어 본다. 확인만 하고 저장이나 도전은 누르지 않는다.
'use strict';
module.exports = async function(page,shot,L) {
  await L.newGame(page, { cls: 'inf', name: '김해밀' });
  await L.closeAll(page);
  await page.evaluate(() => {
    DS.G.quiet = true;
    const s = DS.G.save; s.opt.cine = 'off'; s.news = []; s.cineQ = []; s.cleared[3] = 1;
    DS.enterZone('haemil');
  });
  await L.sleep(500); await L.closeAll(page);
  const results = await page.evaluate(() => {
    const ids = ['mon','leg','wi','nem','trio','forge','merc','item','blades','church','skills','wed','wk','mus','hall','tree','saga','exp','ferry','notes','party','bar','bag','people','online','map','help','opt','o2','o3','o4','o5'];
    const top = () => [...document.querySelectorAll('#app .ov:not(.ghost)')].pop();
    const log = [];
    for(const id of ids) {
      DS.ui.closeAll();
      const m=DS.openMenu('party');
      m.querySelector('.findgo').click();
      const b=top().querySelector('[data-place="'+id+'"]');
      if(!b || b.disabled) { log.push([id,'missing']); continue; }
      b.click();
      const t=top();
      if (!t) { log.push([id,'empty']); continue; }
      const tab=t.querySelector('.mtabs [aria-current]'), nm=t.querySelector('.sh h3');
      if (tab) log.push([id,tab.dataset.tab,Math.round(t.querySelector('.sb').scrollTop)]);
      else log.push([id,t.dxKey || (nm && nm.innerText) || t.className]);
    }
    DS.ui.closeAll();
    return log;
  });
  console.log(JSON.stringify(results));
  for(const [id,where,y] of results){
    if(['mon','leg','wi','nem','trio','party','bag','people','online','map','help','opt'].includes(id)) L.assert(id===where,'opens '+id);
    else if(/^o[2-5]$/.test(id)) L.assert(where==='opt' && y>0,'scrolls settings '+id);
    else if(id==='bar') L.assert(where==='party' && y>0,'scrolls party to barracks');
    else L.assert(!['missing','empty','party','메뉴 찾기'].includes(where),'opens '+id+' '+where);
  }
};
