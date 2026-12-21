// 같은 시나리오에서 이긴 뒤와 전멸한 뒤를 보며, 경험치와 보상은 손대지 않는지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, run = f => page.evaluate(f);
  const base = '.ov:not(.ghost) .fr55';
  const tap = key => page.click(base+' '+key, {timeout:5000});
  const fits = () => run(() => {
    const box = document.querySelector('.ov:not(.ghost) .fr55');
    return box && [box, ...box.querySelectorAll('.fr-row,.fr-keys button,.fr-total')].every(el=>el.scrollWidth<=el.clientWidth+1) &&
      [...box.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=44);
  });
  const save = () => run(() => { const s=JSON.parse(JSON.stringify(DS.G.save)); delete s.time; return JSON.stringify(s); });
  await L.newGame(page,{cls:'inf',name:'김가람'}); await L.closeAll(page);
  await run(() => {
    const s=DS.G.save;
    s.cleared[1]=1; s.opt.cine='off'; s.opt.hunt=true;
    for (const kind of ['m_sword','m_archer']) { const m=DS.addMerc(s,kind,2,s.hero); m.kn=1; m.L=3; }
    DS.startScenario(DS.scn(1)); DS.G.pause=true;
    const sim=DS.G.sim, a=sim.cmds()[0], b=sim.live('ally').find(u=>u.role==='merc'), e=sim.live('enemy')[0];
    sim.hurt(a,11,e,{}); sim.heal(a,5); sim.hurt(e,4,a,{}); sim.hurt(e,6,b,{}); sim.kill(e,b); sim.win();
  });
  await page.waitForSelector(base+' summary',{timeout:10000});
  await run(()=>DS.xbSkip());
  A(await run(()=>document.querySelectorAll('.fr55').length===1 && !document.querySelector('.fr55').open),'starts folded');
  const before=await save();
  await tap('summary');
  await page.waitForSelector(base+' .fr-row');
  A(await fits() && await run(()=>document.querySelector('.fr-pct').textContent==='60%' && !!document.querySelector('.fr-foe')),'damage ranking, incoming threat, tap targets');
  await page.waitForTimeout(1200); await shot('winning');
  for (const [i,total] of [10,1,11,5].entries()) {
    await tap('[data-fr="'+i+'"]');
    A(await page.innerText(base+' .fr-total b')===String(total),'stat '+i+' = '+total);
  }
  await tap('summary');
  A(await save()===before,'all tabs leave the campaign unchanged');
  await page.click('.ov.res26:not(.ghost) .rfoot [data-close]');
  await L.settle(page);
  await L.closeAll(page);
  await run(()=>{
    DS.startScenario(DS.scn(1)); DS.G.pause=true;
    const sim=DS.G.sim, a=sim.cmds()[0], e=sim.live('enemy')[0];
    sim.hurt(a,9,e,{}); sim.kill(a,e);
  });
  await page.waitForSelector('.result.lose .fr55 summary',{timeout:10000});
  await tap('summary'); await page.waitForSelector(base+' .fr-row');
  A(await fits() && await page.innerText(base+' .fr-total b')==='9' && !await page.$(base+' .fr-foe'),'lost battle resets totals and keeps one threat line');
  await tap('[data-fr="3"]');
  A(await page.innerText(base+' .fr-total b')==='0' && !(await L.badText(page,base)).length,'empty healing tab');
  await shot('lost');
  await tap('summary');
  await page.click('.result.lose [data-close]',{timeout:4000});
  A(!await page.$('.ov:not(.ghost) .result.lose'),'church still reachable');
};
