// 5.33.1 병과 이름과 한 줄 편성. 같은 세 사람에서 교체할 사람만 달리 골라 두 삼합을 실제 결과와 대조한다.
'use strict';
module.exports=async function(page,shot,L) {
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), tap=async sel=>{
    const el=page.locator(sel).first();
    await el.evaluate(n=>n.scrollIntoView({block:'center'}));
    await L.sleep(200);
    if(await ev(()=>navigator.maxTouchPoints>0)) await el.tap({timeout:7000});
    else await el.click({timeout:7000});
    await L.sleep(180);
  };
  await page.click('#btnNew');await page.waitForSelector('#ghName');await L.sleep(360);
  await page.fill('#ghName','솔바람');
  const lines=await ev(()=>Array.from(document.querySelectorAll('.ncard'),n=>{
    n.click();
    const d=document.querySelector('.ndet'),c=DS.CLASSES[n.dataset.c],r=n.getBoundingClientRect();
    if(!n.matches('[aria-pressed=true]') || !d.querySelector('.camp-sky canvas') || !d.innerText.includes(c.name) ||
        /솔바람|가문|연맹/.test(d.innerText) || /모집권\s*\d+장/.test(d.innerText) || !d.innerText.includes('영웅관') || r.width<44 || r.height<44 || n.scrollWidth>n.clientWidth+1) return '';
    return d.querySelector('.ndh small').innerText;
  }));
  A(lines.length===10 && new Set(lines).size===10 && lines.every(Boolean),'열 병과가 각자 말하고 연맹 이름은 따로');
  await tap('.ncard[data-c=arc]');await shot('start');
  await L.newGame(page,{cls:'cav',name:'한가람'});await L.closeAll(page);
  const ids=await ev(()=>{
    const s=DS.G.save;
    s.opt.cine='off';
    for(const k of ['inf','fly','arc']) DS.houseOpen(s,k,null,3);
    DS.mercTidy(s);DS.pSync(s);
    const ids={};DS.charList(s).forEach(c=>ids[c.cls]=c.id);
    DS.bearer(s,s.chars[ids.arc]).n='김가나다라마바사아자';
    DS.sortieSet(s,[ids.inf,ids.fly]);DS.rebuildParty();DS.ui.persist();
    DS.openMenu('party');return ids;
  });
  const btn=k=>'.hkso[data-sotg="'+ids[k]+'"]';
  const read=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.sortie,s.party,s.trio,s.sortieGap,s.gold,s.tickets])});
  await page.waitForSelector('.menu .hk9 .hgh');
  await ev(async()=>{await document.fonts.ready;await Promise.allSettled(document.querySelector('.menu .sheet').getAnimations().map(x=>x.finished));});
  await L.sleep(320);
  const dims=await ev(()=>{
    const o=document.querySelector('.menu'), cells=[...o.querySelectorAll('.hgh')];
    return {menu:o.scrollWidth<=innerWidth+1,cells:cells.map(x=>{
      const n=x.querySelector('.hkn'),b=x.querySelector('.hkso'),r=b.getBoundingClientRect();
      return {cls:x.querySelector('.hkh small').textContent===DS.CLASSES[DS.G.save.chars[x.dataset.ch].cls].name,
        w:r.width,h:r.height,dx:n.scrollWidth-n.clientWidth,dy:n.scrollHeight-n.clientHeight,overflow:x.scrollWidth-x.clientWidth,
        gap:x.querySelector('.hkg').getBoundingClientRect().left-n.getBoundingClientRect().right};
    })};
  });
  A(dims.menu && dims.cells.length===4 && dims.cells.every(x=>x.cls && x.w>=44 && x.h>=44 && x.dx<=1 && x.dy<=1 && x.overflow<=1 && x.gap>=-1),
    '네 병과와 긴 이름, 동료별 44px 단추 '+JSON.stringify(dims));
  await shot('party');
  const before=await read();
  await tap(btn('arc'));
  A(await read()===before,'미리 보기만으로 출전이나 삼합 기록이 바뀌지 않는다');
  const choices=await ev(()=>[...document.querySelectorAll('.swap-line button')].map(b=>({
    out:+b.dataset.rest,desc:b.querySelector('strong').innerText, hint:b.querySelector('small')?.innerText, fits:b.scrollWidth<=b.clientWidth+1
  })));
  A(choices.length===2 && choices.every(x=>x.fits&&x.hint) && choices[0].desc!==choices[1].desc,'다른 두 삼합과 효과가 보인다 '+JSON.stringify(choices));
  const bounds=await ev(()=>{
    const rect=sel=>document.querySelector(sel).getBoundingClientRect();
    const r=rect('.swap-line');
    return [r.top-rect('.menu .mtabs').bottom,rect('.menu .sfoot').top-r.bottom];
  });
  await shot('preview');
  A(bounds.every(n=>n>=-1),'교체 미리 보기는 고정 탭과 하단 단추 사이 '+bounds.join(', '));
  await tap(btn('arc'));A(await read()===before && !await page.$('.swap-line'),'취소해도 명단 그대로');
  for(const choice of choices){
    await tap(btn('arc'));await tap('.swap-line [data-rest="'+choice.out+'"]');
    const out=await ev(()=>{
      const s=DS.G.save,t=DS.trioOfSave(s),i=DS.trioInfo(t.key,t.st);
      return {team:s.party,desc:i.title+' · '+t.st+'단계',hint:i.pas[0],pop:document.querySelectorAll('.ov:not(.ghost)').length};
    });
    A(out.team.length===3 && out.team.includes(ids.arc) && out.team.includes(ids.cav) && !out.team.includes(choice.out) &&
      out.desc===choice.desc && out.hint===choice.hint && out.pop===1,'두 번으로 교체하고 실제 삼합 확인 '+out.desc);
    await tap(btn('arc'));await tap(btn(choice.out===ids.inf?'inf':'fly'));
    A(await ev(ids=>DS.G.save.party.length===3 && !DS.G.save.party.includes(ids.arc),ids),'쉬기부터 눌러도 두 번으로 원래 편성');
  }
  await tap('[data-tab=people]');await tap('[data-ph="'+ids.fly+'"]');
  A(await ev(()=>document.querySelector('.phs [aria-current] span').textContent==='비병' &&
    document.querySelector('.ppl .phn').textContent==='비병' && document.querySelectorAll('.ppl[data-pp]').length===1),'인물에서 병과로 찾기');
  await shot('filter');
};
