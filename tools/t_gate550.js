// 입구에서 본 그림과 실제 싸움의 칸, 다시 도전할 때의 내기 보상을 맞춰 본다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert;
  await L.newGame(page, {cls:'inf', name:'시험'});
  await L.closeAll(page);
  const all = await page.evaluate(() => {
    const d=DS, g=d.G, invalid=[], tests=[];
    const scs = d.SCENARIOS;
    const get = () => JSON.stringify([g.save.gold,g.save.items,g.save.cleared,g.save.tac,g.save.party]);
    const old=get();
    for(const sc of scs) {
      const b=d.BOSSES[sc.boss], tbl=document.createElement('dl');
      tbl.innerHTML=d.gateBrief(b);
      const count=body=>body ? body.skills.length + (body.enr ? body.enr.add.length : 0) : 0;
      const btns=tbl.querySelectorAll('[data-gbm]');
      if(btns.length!==count(b)+count(b && d.BOSSES[b.phase2])) invalid.push(sc.id);
      for (const btn of btns) {
        d.gateRead(btn,b);
        const box=tbl.querySelector('.gbdetail');
        if(box.hidden || !box.textContent || /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(box.innerHTML)) invalid.push(sc.id);
        tests.push(btn.textContent);
        d.gateRead(btn,b);
        if(!box.hidden || btn.getAttribute('aria-expanded')!=='false') invalid.push(sc.id);
      }
    }
    return {n:scs.length,tests:tests.length,invalid,same:old===get()};
  });
  A(all.n===32 && all.tests>75 && !all.invalid.length && all.same,'서른두 판의 보스 기술 '+all.tests+'개, 열기와 닫기, 저장 불변 '+JSON.stringify(all.invalid));
  const open = id => page.evaluate(n=>{DS.ui.closeAll();DS.openGate(DS.scn(n));},id);
  const gate = '.ov:not(.ghost) .gate';
  const tap = i => page.click(gate+' [data-gbm="'+i+'"]');
  const read = () => page.evaluate(()=>{
    const root = document.querySelector('.ov:not(.ghost) .gate'), box=root.querySelector('.gbdetail');
    return {hidden:box.hidden,txt:box.innerText,hits:box.querySelectorAll('.hit').length,foe:box.querySelectorAll('.foe').length,
      active:root.querySelectorAll('.gbmoves [aria-expanded=true]').length,
      fits:root.scrollWidth<=root.clientWidth+1 && [...root.querySelectorAll('.gbmoves button,.gbdetail,.gbgold,.gbland')].every(el=>el.scrollWidth<=el.clientWidth+1)};
  });
  await open(28); await tap(0);
  var p=await read();
  A(p.active===1 && !p.hidden && p.foe===8 && p.hits===16 && p.txt.includes('1.8초') && p.fits, '큰 몸 앞 부채꼴과 예고 시간 '+JSON.stringify(p));
  await shot('breath');
  await tap(4); p=await read();
  A(p.active===1 && p.hits===72 && p.foe===8 && p.txt.includes('격노') && p.fits,'격노 뒤 얼음 시대 '+JSON.stringify(p));
  await tap(4); A((await read()).hidden, '같은 기술을 다시 누르면 닫힌다');
  await open(32); await tap(2); p=await read();      // 7.6.0 32화의 새 마지막 싸움
  A(p.active===1 && p.txt.includes('가로 한 줄') && p.hits>=13 && p.fits,'가로 한 줄을 쓰는 어스름의 왕 '+JSON.stringify(p));
  await shot('last');
  await open(2); await tap(0); p=await read();
  A(p.txt.includes('적 모두') && p.txt.includes('공격 +25%') && !p.hits && p.fits,'공격하는 기술과 적을 돕는 기술 구별');
  for (const again of [false,true]) {
    const result=await page.evaluate(again=>{
      const sc=DS.scn(2), s=DS.G.save, was=s.cleared[2];
      if(again) s.cleared[2]=1;
      DS.ui.closeAll(); DS.openGate(sc);
      const el=document.querySelector('.ov:not(.ghost) .tacc.b'), gold=el.querySelector('.gbgold');
      const ok=gold.innerText==='+'+DS.ui.fmtN(DS.tacBonus(sc,el.dataset.tac,!again))+'골드';
      if(was===undefined) delete s.cleared[2]; else s.cleared[2]=was;
      return ok;
    },again);
    A(result,again?'재도전 내기 보너스':'첫 도전 내기 보너스');
  }
};
