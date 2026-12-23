// 제목의 위인 찾기, 실제 두 전장의 재생 시각, 도감 검색과 돌아오는 자리.
'use strict';
module.exports=async function(page,shot,L) {
  const ev=f=>page.evaluate(f), A=L.assert, shelf='.sg-layer:not(.ghost) .sg-book ', pair='.sg-layer:not(.ghost) .sg-pair ';
  const tap=async s=>{await page.locator(s).first().tap({timeout:16000});await L.sleep(315);};
  const ids=async()=>page.locator(shelf+'[data-person]:visible').evaluateAll(bs=>bs.map(b=>b.dataset.person));
  const fit=async()=>ev(()=>{
    const root=document.querySelector('.sg-layer:not(.ghost) .sg-pair');
    return root.scrollWidth<=root.clientWidth+1 && Array.from(root.querySelectorAll('canvas,.sg-actions button:not([hidden])')).every(el=>{
      const r=el.getBoundingClientRect();
      return r.bottom<=innerHeight+1 && r.left>=-1 && r.right<=innerWidth+1 && r.height>=44 && el.scrollWidth<=el.clientWidth+1;
    });
  });
  await page.waitForSelector('#s-title:not(.tin) #btnNew');
  const saved=await ev(()=>JSON.stringify([DS.G.save,localStorage]));
  await ev(()=>{
    const sample=DS.skillSample;
    window.pairShots=[];
    DS.skillSample=function(cls,w,sid){
      const demo=sample.apply(this,arguments), fire=demo.cast;
      demo.cast=function(){
        const t=demo.sim.t, ok=fire();
        window.pairShots.push([sid,t,ok]); return ok;
      };
      return demo;
    };
  });
  await page.evaluate(() => { DS.skillHall(); });await tap('[data-sr=find]');
  const expected=await ev(()=>DS.WI_LIST.map(w=>w.id).sort().join());      // 5.30.0: 모든 위인을 미리 본다
  A((await ids()).sort().join()===expected,'기술 구경의 명단은 위인 모두다');
  const input=page.locator(shelf+'input');
  await input.fill('계백');
  A((await ids()).includes('gyebaek'),'아직 못 만난 위인도 이름으로 찾는다 (5.30.0: 모두 미리 본다)');
  await input.fill('<img onerror=alert(1)>');
  A(!(await ids()).length && !await page.locator(shelf+'img').count(),'빈 검색과 글자 입력');
  await tap(shelf+'.sg-empty button');
  await tap(shelf+'[data-set="1"]');
  A((await ids()).sort().join()===await ev(()=>DS.WI_SCR_IDS.slice().sort().join()),'극장에서 온 위인을 모은다');
  A(await ev(()=>Array.from(document.querySelectorAll('.sg-cohort button')).every(b=>b.scrollWidth<=b.clientWidth+1 && b.getBoundingClientRect().height>=44)),'다섯 묶음 단추가 맞는다');
  await tap(shelf+'[data-set="2"]');
  A((await ids()).sort().join()===await ev(()=>DS.WI_KR_IDS.slice().sort().join()),'우리 만화를 한 번에 모은다');
  await page.locator(shelf+'select').first().selectOption('cav');
  A((await ids()).length===3,'병과로 좁힌다');
  await tap(shelf+'.sg-query button');
  await page.locator(shelf+'select').last().selectOption('정화');
  const heal=await ids();
  A(heal.length>0 && await page.evaluate(xs=>xs.every(k=>DS.SKILLS[DS.wiUlt(k,false)].eff.some(e=>e.t==='cleanse')),heal),'기술에 실제 효과가 있어야 나온다');
  await tap(shelf+'.sg-query button');await input.fill('ㄷ ㅁ ㄹ');
  A((await ids()).includes('dalma'),'띄어 쓴 초성 검색');
  await input.fill('보름달 길');
  await tap(shelf+'[data-person=dalma]');
  await page.waitForFunction(()=>pairShots.filter(x=>/^w_dalma/.test(x[0])).length===2);
  await tap(pair+'[data-hold]');
  const fired=await ev(()=>pairShots.filter(x=>/^w_dalma/.test(x[0])));
  A(fired.every(x=>x[2] && x[1]===fired[0][1]) && fired.map(x=>x[0]).join()==='w_dalma,w_dalma_x','기본과 각성 기술이 같은 순간에 한 번씩 나간다');
  A(await fit(),'두 장면과 조작 버튼이 한 화면에 든다');
  const progress=()=>ev(()=>parseFloat(document.querySelector('.sg-layer:not(.ghost) .sg-meter i').style.transform.split('(')[1]));
  const at=await progress();
  await tap(pair+'[data-step]');
  A(Math.abs((await progress()-at)*5.5-.1)<.001,'멈춘 채로 두 장면을 함께 0.1초 넘긴다');
  await shot('basic');
  await tap(pair+'[data-close]');
  A(await input.inputValue()==='보름달 길','돌아와도 찾던 기술이 남는다');
  await tap(shelf+'.sg-query button');await tap(shelf+'[data-set="3"]');
  await shot('find');
  await tap(shelf+'[data-pin=dalma]');
  A(await page.locator(shelf+'[data-person=dalma]').isDisabled(),'한 사람을 중복해서 고를 수 없다');
  await tap(shelf+'[data-person=seongdol]');
  await tap(pair+'[data-aw]');
  await page.waitForFunction(()=>pairShots.some(x=>x[0]==='w_seongdol_x'));
  await tap(pair+'[data-hold]');
  const both=await ev(()=>pairShots.slice(-2));
  A(both.map(x=>x[0]).join()==='w_dalma_x,w_seongdol_x' && both[0][1]===both[1][1] && await fit(),'두 위인의 각성 기술을 함께 본다');
  await shot('two');
  await tap(pair+'[data-close]');await tap(shelf+'[data-unpin]');await tap(shelf+'[data-close]');await tap('[data-sr=close]');
  A(await ev(()=>!DS.G.hold && JSON.stringify([DS.G.save,localStorage]))===saved,'기술 구경은 새 저장을 만들지 않는다');
  await L.newGame(page,{name:'한솔',cls:'inf'});await L.closeAll(page);
  const snapshot=await ev(()=>{
    DS.wiDexOpen();return JSON.stringify(DS.G.save.wi);
  });
  const dex=page.locator('.widex:visible'), q=dex.locator('input');
  await q.fill('극장');
  A(await dex.locator('.wicard:visible').count()===30,'도감에서 극장으로 서른 명을 찾는다');
  await q.fill('우리 만화');
  A(await dex.locator('.wicard:visible').count()===30,'도감에서도 묶음 이름으로 찾는다');
  await q.fill('성돌');await tap('[data-wiid=seongdol]');await tap('[data-wipick]');
  await q.fill('달마루');await tap('[data-wiid=dalma]');
  A(await ev(()=>{const b=document.querySelector('.winav');return b.scrollWidth<=b.clientWidth+1;}),'도감 비교 길이 맞음');
  await tap('[data-wiboth]');await page.waitForSelector(pair+'canvas');await tap(pair+'[data-close]');
  A(await page.locator('.wipair:visible').count()===1 && await ev(()=>JSON.stringify(DS.G.save.wi))===snapshot,'도감 비교로 돌아오고 위인 기록을 보존한다');
};
