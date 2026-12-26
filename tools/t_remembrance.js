// 예전의 관에 있던 기록과 깃대 추모, 저장을 다시 읽은 뒤의 영웅관 · 성당 · 가문
'use strict';
module.exports=async function(page,shot,L){
  const ev=f=>page.evaluate(f), A=L.assert;
  const tap=async sel=>{await page.locator(sel).last().tap({timeout:12000});await L.sleep(440);};
  await L.newGame(page,{cls:'inf',hero:'junghyuk'});await L.closeAll(page);
  const check=await ev(()=>{
    const d=DS, s=d.G.save;
    for(const n of ['나루','여울']){
      const p=d.linMkP(s,{k:'m',n,type:'m_sword'});
      p.st='coffin';p.d={at:'갑천',why:'전사',tm:15};
      (s.coffins ||= {have:2,list:[]}).list.push({k:'m',pid:p.id,n,lw:'같이 가자',at:'갑천',snap:{type:'m_sword',L:25,b:7}});
      if(n==='여울')s.fallen.push({n,pid:p.id,at:'갑천',type:'m_sword',g:2,L:25,b:9});
    }
    const fix=raw=>d.fixSave(JSON.parse(JSON.stringify(raw))), z=d.G.save=fix(fix(s));
    const all=d.poleData(z).flatMap(g=>g.names);
    return {names:all.map(e=>e.n),dead:all.every(e=>z.lin.P[e.pid].st==='dead'), live:z.mercs.length, gold:z.gold};
  });
  A(check.dead && check.names.filter(x=>x==='나루').length===1 && check.names.filter(x=>x==='여울').length===1,'오래된 기록 복구와 중복 방지');
  await ev(()=>{DS.openTownWork();});await L.sleep(450);await tap('[data-tw=church]');
  A(await ev(()=>!document.querySelector('[data-lgcof],[data-lgbuy],[data-cbury]') && !/빈 관|부활|다시 부름/.test(document.querySelector('#app').innerText)),'성당에 구매나 부활이 없다');
  await shot('church');await L.closeAll(page);
  await ev(()=>{DS.openLineage('tree');});await L.sleep(400);
  A((await page.locator('[data-lgtab]').allTextContents()).length===2,'가계도와 연대기만 남는다');
  await L.closeAll(page);
  await ev(()=>{DS.openTownWork();});await L.sleep(440);await tap('[data-tw=merc]');
  await tap('[data-polego]');
  const row=page.locator('.pl-n').filter({hasText:'나루'});await row.tap();
  await L.sleep(330);await tap('[data-pcall]');
  const post=await ev(()=>({text:document.querySelector('.pl-card').innerText,live:DS.G.save.mercs.length,gold:DS.G.save.gold}));
  A(post.live===check.live && check.gold===post.gold && /추모한다/.test(post.text) && /함께 싸운 7번/.test(post.text) && /같이 가자/.test(post.text),'전사자를 추모하면 마지막 말과 함께 싸운 횟수가 남고 부대와 금고는 그대로다');
  await shot('remember');await tap('[data-pback]');
  await page.locator('.pl-n').filter({hasText:'여울'}).tap();await L.sleep(330);await tap('[data-pcall]');
  A(await ev(()=>/함께 싸운 9번/.test(document.querySelector('.pl-card').innerText)),'다른 이름을 누르면 그 사람의 전투 기록으로 바뀐다');
};
