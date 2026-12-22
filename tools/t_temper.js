// 5.19.0 장비 두 칸. 표시한 강화 효과가 출전 부대에 같은 값으로 붙는지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = f => page.evaluate(f), A = L.assert;
  const tap = s => page.locator(s).first().click({timeout:10000});
  const see = async tag => { await L.sleep(490); await shot(tag); };
  const close = async () => { await L.closeAll(page); await L.sleep(310); };
  const bad = await ev(() => {
    const s = DS.newSave('우리','arc'), c = s.chars[s.hero], bad = [];
    const tiers = [3,6,9,12,20];
    const groups = [[['sword','lance'],'firstHit',0.08],[['bow','fist'],'critTwin',0.10],[['staff','wand'],'mpRefund',0.06],
      [['gi','heavy'],'shieldLow',0.04],[['light','robe'],'fightGauge',6]];
    for (const [cats,key,delta] of groups) for (const cat of cats) for (let n=0;n<=20;n++) {
      const id = cat+'.A'+(n ? '+'+n : ''), g = DS.gear(id), tier = tiers.filter(i => n>=i).length;
      c.w = c.a = null; c[g.slot] = id;
      const fx = DS.partySpecs(s)[0].fx||{}, live = DS.temper(g,false,c.cls), next = DS.temper(g,true,c.cls);
      const want = tier * delta * (DS.gearFits(c.cls,g) ? 1 : 0.5);
      if ((fx[key]||0) !== want || (live ? live.v : 0) !== want || (next && next.at)!==(tiers[tier]||null) ||
        (live && (live.at!==tiers[tier-1] || live.key!==key || !live.text))) bad.push(id);
    }
    const g = DS.gear('bow.scale+3'), e = g.fx.eng;
    if (!e.pierce || !e.killBlast || e.critTwin!==0.10 || DS.gear('bow.scale').fx.eng.critTwin) bad.push('legend');
    c.w=g.id; c.a='light.A+6';
    const t=DS.Save.read(JSON.stringify(s)), u=DS.partySpecs(t)[0];
    if(u.fx.fightGauge!==12 || u.fx.critTwin!==0.10 || u.fx.pierce!==e.pierce) bad.push('reload');
    return bad;
  });
  A(!bad.length,'열 계열의 +0~20 효과, 병과 절반, 전설 고유 효과와 저장 호환 '+bad.join());
  await L.newGame(page,{name:'김여름',cls:'arc'}); await close();
  await ev(()=>{const s=DS.G.save; DS.G.quiet=true;s.gear['bow.A+2']=1;s.gold=500000;DS.charSheetOpen(s.hero);});
  await see('slots');
  A(await ev(()=>[...document.querySelectorAll('.ov:not(.ghost) [data-gslot]')].map(x=>x.dataset.gslot).join()==='w,a'), '무기와 방어구만 보인다');
  await tap('[data-gslot="w"]'); await see('pick');
  A(await ev(()=>document.querySelectorAll('.ov:not(.ghost)').length===2), '무기 고르기');
  await close(); await ev(()=>DS.openMenu('bag'));
  await tap('[data-loot-open="bow.A+2"] .tx'); await see('detail');
  A(await ev(()=>{const b=document.querySelector('.gear-grain.next');return b && /궁병/.test(b.textContent)&&b.scrollWidth<=b.clientWidth+1;}),'활 추천 병과와 다음 효과');
  await tap('[data-loot-enh]'); await see('forge');
  A(await ev(()=>{const e=document.querySelector('.enhq .gear-grain.next'); return e && /성공하면.*\+3 두 발/.test(e.textContent) &&
    /10%/.test(e.textContent) && e.scrollWidth<=e.clientWidth+1 && !!document.querySelector('#yesEnh:not([disabled])');}),'강화 전에 성공할 때 얻을 수치가 보인다');
};
