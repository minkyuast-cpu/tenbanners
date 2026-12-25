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
        gap:(()=>{const g=x.querySelector('.hkg').getBoundingClientRect(),q=n.getBoundingClientRect();return Math.max(g.left-q.right,q.left-g.right,g.top-q.bottom,q.top-g.bottom);})()};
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
  // 5.71.0: 맹주 한 칸 아래 아홉 병과가 늘 같은 차례로. 칸에서 바로 대표 영웅을 바꾼다
  const grid=await ev(()=>[...document.querySelectorAll('.menu .hk9 > .hk')].map(x=>x.querySelector('.hkh small').textContent));
  // 6.0.4 부대 진형: 맹주는 가운데 큰 칸, 아래 아홉 칸은 셋씩 세 줄이고 크기가 모두 같다
  const form=await ev(()=>{const R=x=>{const r=x.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)},l=R(document.querySelector('.menu .hk.lord')),g=R(document.querySelector('.menu .hk9')),c=[...document.querySelectorAll('.menu .hk9 > .hk')].map(R),u=i=>new Set(c.map(x=>x[i])).size;return {mid:Math.abs(l[0]+l[2]/2-g[0]-g[2]/2)<=2,big:l[2]>c[0][2]*1.5&&l[1]+l[3]<=c[0][1],n:c.length,col:u(0),row:u(1),w:Math.max(...c.map(x=>x[2]))-Math.min(...c.map(x=>x[2])),h:Math.max(...c.map(x=>x[3]))-Math.min(...c.map(x=>x[3]))}});
  A(form.mid&&form.big&&form.n===9&&form.col===3&&form.row===3&&form.w<=1&&form.h<=1,'맹주 하나 아래 셋씩 세 줄, 같은 크기 '+JSON.stringify(form));
  A(grid.length===9 && JSON.stringify(grid)===JSON.stringify(await ev(()=>Object.keys(DS.CLASSES).filter(k=>!DS.CLASSES[k].master&&k!==DS.G.save.chars[DS.G.save.hero].cls).map(k=>DS.CLASSES[k].name))),'아홉 병과가 정해진 차례 '+grid.join(' '));
  const rep=await ev(()=>{const s=DS.G.save,ch=DS.charList(s).find(c=>c.id!==s.hero&&DS.bearer(s,c)),w=Object.values(DS.WI).find(w=>w.cls===ch.cls&&!DS.wiLive(s,w.id));DS.recruitHero(s,Math.random,{wi:w.id});
    document.querySelector('.ov.menu').draw();const m=DS.sbOf(s,ch.id).find(m=>m.wi===w.id);return {ch:ch.id,m:m&&m.id,was:DS.bearer(s,ch).id,on:DS.sortieOn(s,ch.id)};});
  A(rep.m,'막사에 같은 병과가 있으면 '+JSON.stringify(rep));
  await tap('[data-rep="'+rep.ch+'"]'); await page.waitForSelector('.repov .repc.on'); await shot('rep');
  await tap('.repov [data-repset="'+rep.m+'"]'); await L.sleep(500);
  A(await ev(r=>{const s=DS.G.save;return DS.bearer(s,s.chars[r.ch]).id===r.m&&DS.sbOf(s,r.ch).some(m=>m.id===r.was)&&DS.sortieOn(s,r.ch)===r.on&&!document.querySelector('.repov:not(.ghost)');},rep),'한 번에 대표가 바뀌고 물러난 이는 막사로, 출전은 그대로');
  await tap('[data-tab=people]');await tap('[data-ph="'+ids.fly+'"]');
  A(await ev(()=>document.querySelector('.phs [aria-current] span').textContent==='비병' &&
    document.querySelector('.ppl .phn').textContent==='비병' && document.querySelectorAll('.ppl[data-pp]').length===1),'인물에서 병과로 찾기');
  await shot('filter');
};
