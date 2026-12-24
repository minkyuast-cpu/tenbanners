// 28번 손님. 앞 줄, 두 가지 위임, 선택 기록 없는 저장, 회관의 저녁.
'use strict';
const A=require('node:assert/strict');
module.exports=async(p,shot,L)=>{
  const ev=(fn,arg)=>p.evaluate(fn,arg), wait=L.sleep;
  const tap=async selector=>{
    const el=p.locator(selector).last();
    if(await ev(()=>navigator.maxTouchPoints)) await el.tap({timeout:9000});
    else await el.click({timeout:9000});
    await wait(560);
  };
  await L.newGame(p,{cls:'inf'});await L.closeAll(p);
  const start=await ev(()=>{DS.chUi=true;DS.G.quiet=true;return JSON.stringify(DS.G.save);});
  const read=async(id,after,art,match,tag)=>{
    const state=await ev(([id,after,art])=>{
      DS.ui.closeAll();const sc=id===33?null:DS.scn(id);
      const lines=sc?(after?sc.outro:sc.intro):DS.LORE.ending;
      DS.ui.story(lines,null,sc?sc.name:'엔딩');
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      for(let i=0;i<80&&o.isConnected;i++){
        const a=o.querySelector('[data-bakery]');
        if(a?.dataset.bakery===art){
          const line=o.querySelector('.line'),box=line.getBoundingClientRect(),svg=a.ownerSVGElement;
          const room=svg.getBoundingClientRect(),labels=[...a.querySelectorAll('text')];
          return {text:line.textContent,step:i+1,fit:box.left>=0&&box.right<=innerWidth+1&&
            box.bottom<=innerHeight+1&&box.top>=o.querySelector('.skip').getBoundingClientRect().bottom&&
            labels.every(t=>{const r=t.getBoundingClientRect();return r.left>=room.left&&r.right<=room.right+1&&r.bottom<=room.bottom+1;}),
            lamps:a.querySelectorAll('[data-lamp="on"]').length,rings:a.querySelectorAll('[data-ring]').length,n:DS.storyResolve(lines).length,labels:labels.map(t=>t.textContent)};
        }
        o.click();
      }
      return null;
    },[id,after,art]);
    console.log(id,art,JSON.stringify(state));A.ok(state?.fit);A.match(state.text,match);
    if(art==='lock')A.equal(state.rings,10);
    await wait(540);await shot(tag||art);return state;
  };
  // 지도에서 이미 깬 장면을 여는 길도 누른다.
  await ev(()=>{DS.G.save.cleared[1]=1;DS.storybook();});
  await wait(500);await tap('[data-recall="1"]');
  await tap('.drama .line');await tap('.drama .line');
  A.match(await p.locator('.drama .line').last().textContent(),/전투민족.*전민동/);
  await shot('mill');await tap('.drama .line');
  A.match(await p.locator('.drama .line').last().textContent(),/당기시오/);
  await read(1,true,'ticket',/28번/);
  await read(4,true,'ticket',/해준/,'boat');
  await read(9,false,'lostShoe',/운동화 한 짝/);
  await read(32,true,'tiedPair',/새 운동화/,'newPair');
  await read(33,false,'tiedPair',/누나의 운동화/,'sister');
  await read(15,false,'lock',/한빛탑/,'tower');
  const vig=await read(18,true,'vigil',/전민동 회관/);
  A.equal(vig.lamps,1);
  const meet=await read(24,false,'welcome',/회관 창/);
  A.equal(meet.lamps,8);
  const first=await read(33,false,'breakfast',/당기시오/);
  A.equal(first.lamps,8);
  await read(22,false,'reverse',/대피 완료/);
  await tap('.drama .back');
  A.equal(await ev(()=>document.querySelector('.drama [data-bakery]')?.dataset.bakery),'ticket');
  await tap('.drama .line');
  A.equal(await ev(()=>document.querySelector('.drama [data-bakery]')?.dataset.bakery),'reverse');
  const snapshot=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.items,s.gold,s.party,s.cleared,s.gear,s.tickets]);});
  for(const k of ['a','b']){
    await ev(x=>{DS.ui.closeAll();DS.G.save=JSON.parse(x);DS.chOpen(24,DS.scn(24),()=>{});},start);
    await wait(550);await tap('.chov [data-ch='+k+']');
    A.equal(await ev(()=>DS.chPick(DS.G.save,24)),k);
    const before=await snapshot(),solo=k==='a',art=solo?'rub':'panes';
    const a=await read(25,true,solo?'frost':'windows',solo?/발판/:/창에/);
    const b=await read(29,true,art,solo?/살려 줘/:/두 번/);
    A.equal(b.labels.filter(t=>t==='28').length,solo?1:2);
    if(solo) {
      await read(29,true,'torn',/기사단/);
      await read(29,false,'reverse',/엄마/,'mom');
      await tap('.drama .line');
      A.match(await p.locator('.drama .line').last().textContent(),/성심당/);
      await shot('confession');
    }
    const c=await read(32,false,'lock',/한빛탑.*28번/,'lock'+k);
    const d=await read(32,true,solo?'palm':'lastLight',/일곱 살/,'found'+k);
    await read(32,true,'freed',/종이배/,'freed'+k);
    const e=await read(33,false,solo?'steps':'mail',solo?/발판/:/열두 장/,'letter'+k);
    A.deepEqual([a.n,b.n,c.n,d.n,e.n],[12,10,19,24,47]);
    A.equal(await snapshot(),before);
  }
  await ev(x=>{DS.ui.closeAll();DS.G.save=JSON.parse(x);DS.chUi=false;},start);
  await read(32,true,'ticket',/28번 표 속 이름/,'old');
};
