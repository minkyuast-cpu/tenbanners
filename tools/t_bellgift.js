// 가짜 시계와 전당으로만 확인한다. 실제 계정에 접속하지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=f=>p.evaluate(f),sleep=L.sleep;
  const tap=async q=>{await p.locator(q).last().tap({timeout:12000});await sleep(400);};
  const wait=f=>p.waitForFunction(f,null,{timeout:18000});
  await L.newGame(p,{cls:'inf',plain:true,name:'한빛'});await L.closeAll(p);
  await ev(()=>{
    const D=DS,S=D.G.save;
    D.G.quiet=true;const h=S.chars[S.hero];h.L=h.ps.L=95;D.pSync(S);
    D.hallMock({me:'testHero',docs:{}});
    S.hall={v:1,c:D.hallSnap(S,'h')};
    const docs=window.fakeDocs={testHero:{c:S.hall.c,al:'물결'}},readers=new Set();
    window.now=D.sunRaid.first+D.sunRaid.day*D.sunRaid.bell.day-1800001;
    D.bellNet.now=D.sunNet.now=()=>window.now;
    D.OnlineBE={ts:()=>null};
    const doc=id=>({id,data:()=>docs[id],exists:!!docs[id]});
    const snap=()=>({docs:Object.keys(docs).map(doc)});
    window.broadcast=()=>readers.forEach(cb=>cb(snap()));
    const db={doc:path=>path.split('/')[1],collection:()=>({where:()=>({
      get:async()=>snap(),onSnapshot(...args){
        const cb=args.length===3?args[1]:args[0];readers.add(cb);cb(snap());return ()=>readers.delete(cb);
      }
    })}),runTransaction:async fn=>{
      const value=await fn({get:async id=>doc(id),update(id,d){Object.assign(docs[id],d);}});
      window.broadcast();return value;
    }};
    D.Online={st:'ready',db,uid:'testHero'};D.hallOpen();
  });
  await tap('.hallov [data-bellnotice]');
  A(await ev(()=>document.querySelector('[data-belljoin]').disabled&&!fakeDocs.testHero.lv),'개방 1ms 전에는 입장과 쓰기 없음');
  await ev(()=>{window.now++;});
  await wait(()=>!document.querySelector('[data-belljoin]').disabled);
  await tap('[data-belljoin]');
  await wait(()=>document.querySelector('.bell-room .sr-share:not([hidden])'));
  A(await ev(()=>!!fakeDocs.testHero.lv.bell&&!fakeDocs.testHero.lv.sun),'개방 시각 대기실, 앞선 토벌과 분리');
  await shot('lobby');
  await tap('[data-warmup]');
  await ev(()=>{window.now+=72000;});
  await wait(()=>document.querySelector('.sr-drill [data-retry]'));
  A(await ev(()=>!document.querySelector('.sr-drill').textContent.includes('늑대')),'대기실 연습에서 마지막 막 비공개');
  await tap('.sr-drill [data-close]');await tap('.bell-room [data-close]');
  await ev(()=>{
    const R=DS.sunRaid,r=fakeDocs.testHero.lv.bell,go=R.first+R.day*R.bell.day+R.intro;
    window.now=go+900000;
    Object.assign(r,{dmg:R.maxHp(r.d),late:100000,act:now,at:now,stop:now,win:1});
    window.now+=13000;
  });
  await tap('.hallov [data-bellnotice]');await tap('[data-belljoin]');
  await wait(()=>document.querySelector('[data-claim]:enabled'));
  await shot('wheel');
  await tap('[data-claim]');
  await wait(()=>document.querySelector('[data-claim]').textContent==='닫기');
  A(await ev(()=>[DS.ui.load(),DS.G.save].every(s=>DS.bellGift.has(s,true)&&!DS.bellGift.has(s))&&!!fakeDocs.testHero.lv.bell.claim),'추첨 1등은 저장과 가방에 真 한 벌만');
  await tap('[data-claim]');
  await ev(()=>{
    const s=DS.G.save,o=DS.ui.overlay(DS.lootUI.bag(s),'modal');
    DS.lootUI.bind(o,()=>{});
    o.querySelector('[data-loot-open="heavy.truepouch"]').click();
  });
  await wait(()=>document.querySelector('.gear-detail'));
  A(await ev(()=>document.querySelector('.gear-detail').textContent.includes('사냥 골드 3배')&&!document.querySelector('.gear-detail [data-loot-sell]')),'전용 갑옷 상세');
  await sleep(650);
  A(await ev(()=>{
    const gear=document.querySelector('.gear-detail'),opts=gear.querySelector('.pouch-opts');
    return gear.querySelectorAll('.pouch-opts').length===1&&opts.querySelector('.pouch-gain').textContent.includes('사냥 골드 3배')&&
      opts.querySelector('.pouch-loss').textContent.includes('착용자 최대 HP −90%')&&opts.scrollWidth<=opts.clientWidth+1;
  }),'실제 수령한 갑옷 상세에 두 옵션을 함께 한 번만 표시');
  await shot('gift');await L.closeAll(p);
  await ev(()=>{DS.G.save.items.prot=3;DS.G.save.gold=1e7;DS.forgeOpen({id:'heavy.truepouch'});});
  await sleep(600);await shot('risk');
  A(await ev(()=>!document.querySelector('#protEnh')&&document.querySelector('#yesEnh')&&['20,000골드','80%','3배 → 4배','보호 부적 불가','강화 단계만 +0'].every(x=>document.querySelector('.enhov').textContent.includes(x))),'첫 강화부터 부적 없이 +0 안내');
  await L.closeAll(p);
  // 실제 당첨품을 +3으로 만든 뒤 +4 확률 경계에서 실패시킨다. 확정된 결과를 표시하고 재도전하는 경로까지 검사한다.
  await ev(()=>{
    const s=DS.G.save;
    let item=DS.bellGift.trueId;
    for(let i=0;i<3;i++)item=DS.enhance(s,{id:item},()=>0).to.id;
    const enhance=DS.enhance;
    DS.enhance=(s,ref)=>enhance(s,ref,()=>.5);
    DS.forgeOpen({id:item});
  });
  A(await ev(()=>document.querySelector('#yesEnh').textContent.includes('50,000골드')),'+4 도전 비용');
  await tap('#yesEnh');
  A(await ev(()=>document.querySelector('#yesRisk').textContent.includes('50,000골드')),'+4 확인 비용');
  A(await ev(()=>!(/부서|파괴/.test(document.querySelector('.enhov').textContent))&&document.querySelector('.enhwarn').textContent.includes('3배')),'장비를 잃는 경고 없이 기본 배율 안내');
  await tap('#yesRisk');await wait(()=>document.querySelector('#againEnh:enabled'));
  await shot('reset');
  A(await ev(()=>{
    const k=DS.bellGift.trueId,b=document.querySelector('.enhov');
    return [DS.G.save,DS.ui.load()].every(s=>s.gold===1e7-140000&&s.gear[k]===1&&s.lock[k]&&!s.gear[k+'+3']&&s.items.prot===3)&&
      b.querySelector('.fr').textContent.includes('+0')&&!b.querySelector('.broken')&&['80%','20,000골드'].every(t=>b.querySelector('#againEnh').textContent.includes(t));
  }),'실패 후 가방, 잠금, 저장, +1 재도전');
  await tap('#againEnh');await tap('#yesRisk');await wait(()=>document.querySelector('#againEnh:enabled'));
  A(await ev(()=>DS.G.save.gold===1e7-160000&&document.querySelector('#againEnh').textContent.includes('30,000골드')&&DS.G.save.gear[DS.bellGift.trueId+'+1']===1&&!DS.G.save.gear[DS.bellGift.trueId]),'같은 창에서 다시 강화');
};
