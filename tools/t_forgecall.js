// 말도 한 표. 같은 출전 부대의 랜스를 다른 사람에게 건네고 1화 끝까지 따라간다.
'use strict';
module.exports = async function (page,shot,L) {
  const A=L.assert, ev=(fn,arg)=>page.evaluate(fn,arg);
  const tap=async sel=>{await page.locator(sel).first().tap({timeout:16000}); await L.sleep(320);};
  let troop;
  for (const who of [1,3]) {
    await L.newGame(page,{cls:'arc'}); await L.closeAll(page);
    troop=await L.edit(page,function () {
      if (a) Object.assign(s,JSON.parse(a));
      else {
        DS.houseOpenN(s,9); DS.mercTidy(s); DS.pSync(s);
        s.gold=18000; s.gear['lance.A+2']=1;
      }
      return JSON.stringify(s);
    },troop);
    await ev(()=>{
      const f=DS.enhance;
      DS.enhance=(s,r)=>f(s,r,()=>0.15);
      DS.ui.closeAll(); DS.openMenu('bag'); DS.xbSkip();
    });
    await L.sleep(680);
    await tap('[data-loot-open="lance.A+2"] .tx'); await tap('[data-loot-enh]');
    await tap('#yesEnh');
    await page.waitForSelector('[data-fc]:enabled',{timeout:12000});
    const cards=await ev(()=>Array.from(document.querySelectorAll('[data-fc]'),b=>[b.innerText,b.scrollWidth-b.clientWidth]));
    A(cards.length===2 && cards.every(c=>c[1]<3 && /공격.*→/.test(c[0]) && c[0].includes('바로 장착')), '교체 전후 공격과 장착 ' + JSON.stringify(cards));
    const index=cards.findIndex(c=>c[0].includes(who===1?'궁병':'기병'));
    A(index>=0 && await page.locator('#againEnh:enabled').count()===1,'한 번 더와 원하는 병과 모두 선택 가능');
    A(await ev(()=>{
      const sh=document.querySelector('.enhov .sheet').getBoundingClientRect();
      return [...document.querySelectorAll('.enhov [data-fc],.enhov [data-close],#againEnh')].every(el=>{
        const b=el.getBoundingClientRect();
        return b.top>=sh.top && b.bottom<=sh.bottom+1 && b.left>=sh.left && b.right<=sh.right+1;
      });
    }),'두 사람과 한 번 더, 닫기가 스크롤 없이 보인다');
    await shot('choice'+who);
    await tap('[data-fc="'+index+'"]');
    const r=await ev(id=>{
      const s=DS.G.save, c=s.chars[id], gear='lance.A+3', old=id===1?'bow.A':'lance.A';
      const saved=DS.Save.read(localStorage.getItem(DS.Save.KEY));
      return [c.w===gear,!(s.gear[gear]>0),s.gear[old],s.gold,saved.chars[id].w===gear,
        DS.charName(c),!document.querySelector('.enhov, .ldet'),document.documentElement.scrollWidth<=innerWidth+1];
    },who);
    A(r[0] && r[1] && r[2]===1 && r[3]===15200 && r[4] && r[6] && r[7],'한 번 눌러 교체, 보관과 저장 '+JSON.stringify(r));
    await L.closeAll(page);
    await ev(()=>{
      const g=DS.G; g.quiet=true; g.save.opt.hunt=true; g.save.opt.speed=2;
      DS.startScenario(DS.scn(1)); g.sim.hunt=true; g.pause=true;
      const sim=g.sim, emit=sim.emit, draw=DS.forgeDraw;
      window.observed={hits:[],stars:0};
      sim.emit=function(e){
        if (e.t==='gearfx' && e.k==='firstHit') observed.hits.push([e.id,e.tid]);
        return emit.call(this,e);
      };
      DS.forgeDraw=function(...a){ observed.stars++; return draw(...a); };
    });
    await L.sleep(550); await L.skipStory(page,30);
    if (who===3) await tap('.chip[data-u="c3"]');
    A(await ev(id=>{
      const g=DS.G; g.quiet=false; g.pause=false;
      return g.sel==='c'+id && g.sim.forgeBook[g.sel].firstHit.fresh && g.sim.byId[g.sel].fx.firstHit>0;
    },who),'선택한 동료가 실제로 돌파를 장착');
    await page.waitForFunction(()=>observed.stars || DS.G.sim.result,null,{timeout:140000});
    await shot('combat'+who);
    await page.waitForFunction(()=>DS.G.sim.result,null,{timeout:140000});
    await page.waitForFunction(()=>document.querySelector('.ov.story,.fc-recap'),null,{timeout:20000});
    await L.skipStory(page,30); await page.waitForSelector('.fc-recap',{timeout:14000});
    await L.sleep(650);
    await page.locator('.fc-recap').scrollIntoViewIfNeeded(); await shot('win'+who);
    const out=await ev(()=>{
      const c=document.querySelector('.fc-recap');
      return {hits:observed.hits,stars:observed.stars,text:c.innerText,fit:c.scrollWidth<=c.clientWidth+2,win:DS.G.sim.result};
    });
    console.log('결산',who,JSON.stringify(out));
    A(out.win==='win' && out.fit && out.stars && out.hits.length>0 && out.hits.every(h=>h[0]==='c'+who),'사거리 표식과 발동자 확인');
    A(out.text.includes(r[5]) && out.text.includes('랜스 +3') && out.text.includes('돌파 '+out.hits.length+'회') &&
      out.text.includes(who===1?(out.hits.length>1?'내 쪽':'여기서'):'말'),'실전 기록과 대사 일치');
  }
};
