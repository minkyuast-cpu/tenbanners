// 시나리오 2 뒤의 같은 새벽 들판에서 수배 두 건을 번갈아 읽는다.
'use strict';
module.exports = async function (page,shot,L) {
  const ev=(f,a)=>page.evaluate(f,a), A=L.assert;
  const tap=async sel=>{ await page.locator(sel).first().tap({timeout:15000}); await L.sleep(330); };
  const wait=fn=>page.waitForFunction(fn,null,{timeout:30000});
  await L.newGame(page,{cls:'arc',hero:'jumong'}); await L.closeAll(page);
  await L.edit(page,function(){
    s.cleared[1]=s.cleared[2]=1; s.visited.dawn=true;
    const h=s.chars[s.hero]; h.ps.L=12; DS.stdGear(h,1); s.opt.cine='off'; s.opt.speed=2;
    s.bty={n:0,seq:1,list:[]}; DS.bountyState(s,()=>.91);
  });
  await ev(()=>{DS.G.quiet=true; DS.ui.closeAll(); DS.enterZone('dawn','haemil');});
  await L.sleep(1450); await L.closeAll(page);
  const open=async id=>{
    await ev(()=>DS.openMenu('party')); await L.sleep(530);
    if (!await page.locator('[data-bty]').count()) await tap('[data-pfold=bty]');
    const sel='[data-bty="'+id+'"]';
    await page.locator(sel).scrollIntoViewIfNeeded();
    A(await ev(()=>[...document.querySelectorAll('.bty .row.bt')].every(r=>{
      const b=r.querySelector('button'), box=b.getBoundingClientRect();
      return r.scrollWidth<=r.clientWidth+1 && box.width>=44 && box.height>=44 && box.right<=innerWidth;
    })),'수배 전단 너비와 단추 크기');
    if (id===1) {
      A(await ev(()=>document.querySelectorAll('.bty .btArt').length===2 && document.querySelector('.bty').textContent.includes('양치기')),'적 두 종류와 사연');
      await shot('board');
    }
    await tap(sel);
  };
  await open(1);
  A(await ev(()=>!DS.G.sim.hunt && DS.G.sim.warrant.t==='wolf' && document.querySelector('#bHunt b').textContent==='추적 사냥'),'직접 켜기 전에는 길 안내만');
  await shot('guide');
  await ev(()=>{
    const s=DS.G.sim, pick=s.huntPick;
    window.tracks=[];
    s.huntPick=function(u){
      const a=pick.apply(this,arguments);
      if (a && a.warrant && !tracks.some(t=>t.id===a.warrant)) {
        const v=s.byId[a.tid];
        tracks.push({id:a.warrant,type:v.type,elite:v.elite,steps:a.path.length});
        DS.G.pause=true;
      }
      return a;
    };
  });
  await tap('#quest'); await wait(()=>window.tracks.length===1);
  A(await ev(()=>tracks[0].type==='wolf' && DS.G.sim.hunt && DS.G.pause),'목표 줄 한 번으로 늑대 추적');
  await L.sleep(450); await shot('wolf');
  await tap('#quest');
  A(await ev(()=>{ const g=DS.G;return !g.hunt && !g.sim.warrant && g.sim.hunt && !g.sim.byId[g.sim.leader].trail; }),'안내만 꺼도 사냥은 계속된다');
  await tap('#bHunt');
  await open(2);
  A(await ev(()=>!DS.G.sim.hunt && DS.G.sim.warrant.k==='elite' && document.querySelector('#quest')._guide.t==='spot'),'수동 길 안내도 남는다');
  await tap('#bHunt'); await ev(()=>{DS.G.pause=false;});
  await wait(()=>window.tracks.length===2);
  A(await ev(()=>tracks[1].type==='harpy' && tracks[1].elite===2 && DS.G.pause),'정예 본인을 추적');
  console.log('실제 길',await ev(()=>[DS.VERSION,...tracks]));
  await L.sleep(450);
  A(await ev(()=>{
    const t=document.querySelector('#quest.tracking > span');
    return t && t.innerText.includes(DS.ENEMIES.harpy.name) && t.innerText.includes('0/1') &&
      t.scrollHeight<=t.clientHeight+1 && t.scrollWidth<=t.clientWidth+1;
  }),'정예 이름과 진행도 표시');
  await shot('harpy');
  // 들판의 전투와 보상 처리를 끝까지 기다린다. 적을 옮기거나 처치 결과를 주입하지 않는다.
  await ev(()=>{DS.G.pause=false;});
  await page.waitForFunction(()=>document.querySelector('.lootcall.letter .btReply'),null,{timeout:125000});
  A(await ev(()=>{const g=DS.G;return !g.hunt && !g.sim.warrant && g.sim.hunt && g.save.bty.n===1 &&
    document.querySelector('.lootcall.letter').textContent.includes('우체부') && document.querySelector('#bHunt b').textContent==='전체 자동';}),'답장과 일반 사냥 복귀');
  await L.sleep(500);
  A(await ev(()=>{
    const note=document.querySelector('.lootcall.letter .btReply'), box=note.getBoundingClientRect();
    return box.bottom<=innerHeight && box.top>=0 && box.left>=0 && box.right<=innerWidth &&
      note.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2)) && note.innerText.includes('골드');
  }),'장비 뒤에 가리지 않는 답장과 현상금');
  await shot('letter');
  await page.waitForFunction(()=>!document.querySelector('.lootcall'));
  await open(3);
  A(await ev(()=>DS.G.hunt.id===3 && !DS.G.sim.warrant && DS.G.sim.hunt),'출몰은 원래 사냥');
  console.log('전단과 답장 확인');
};
