// 새 세대 기록이 없는 체험, 실제 맹주 편성, 공개판과 내 변경의 분리, 등록전과 해제.
'use strict';
module.exports=async function(p,shot,L){
  const A=L.assert, ev=(fn,arg)=>p.evaluate(fn,arg);
  const ui=sel=>p.locator('.ov:not(.ghost) '+sel).last();
  const tap=sel=>ui(sel).tap({timeout:5000});
  const fv=k=>tap('[data-fv="'+k+'"]'), gen=g=>tap('[data-gen="'+g+'"]'), slot=i=>tap('[data-slot="'+i+'"]');
  const team=()=>ev(()=>DS.fiveTeam(DS.G.save).map(x=>[x.g,x.p]));
  const open=async()=>{await ev(()=>{DS.hallOpen();});await tap('[data-hl=five]');};
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db5={me:'first5',docs:{}});});
  await open();
  A(await ui('[data-fv=test]').innerText()==='5 대 5 체험전'&&!(await ui('[data-fv=publish]').count()),'첫 세대는 연습만 가능');
  await fv('test');
  await ev(()=>{
    window.guardNotes=[];
    const note=document.querySelector('.fv-pad p');
    new MutationObserver(()=>guardNotes.push(note.textContent)).observe(note,{childList:true});
  });
  await p.waitForFunction(()=>document.querySelector('.fv-fight')?.five?.battle.tick>0);
  A(await ev(()=>document.querySelector('.fv-fight').five.battle.sim.units.length===10),'양쪽 다섯 명씩 출전');
  await p.waitForFunction(()=>{
    const b=document.querySelector('.fv-pad button.ready');
    if(!b)return false;
    b.click();b.click();
    return true;
  });
  A(await ev(()=>document.querySelector('.fv-pad p').textContent.includes('타이밍을 놓쳤어요 · 금빛보다 빨랐어요')),'너무 일찍 누르면 실패하고 연타 불가');
  await p.waitForFunction(()=>document.querySelector('.fv-fight').five.battle.tick>81);
  A(await ev(()=>document.querySelector('.fv-show .fv-clash div').textContent==='우리 지휘 실패방어 없음' &&
    guardNotes.length>0 && !guardNotes.some(t=>/패링까지 -/.test(t))),'패링이 끝날 때 음수 없이 판정으로 전환');
  await ev(()=>DS.ui.closeAll());
  await L.sleep(450);
  A(await ev(()=>!DS.G.save.five&&!Object.keys(db5.docs).length),'체험 기록을 저장하거나 등록하지 않음');
  await ev(()=>{
    const D=DS,s=D.G.save;
    s.eg.gen=7;
    const book=['inf','arc','mag','cav','cle','mon'].map((cls,j)=>{
      const v=D.newSave('연습',cls);D.wiStart(v,cls,()=>.13);
      const h=v.chars[v.hero];h.L=h.ps.L=80;D.stdGear(h,8);
      return {g:j+1,c:D.hallSnap(v,'h')};
    });
    s.five={v:1,book,team:[]};
    window.base5=JSON.stringify([s.chars,s.hero,s.hall.pt,s.eg]);
  });
  await open();
  const mirrorOff=()=>ui('[data-fv=mirror]').isDisabled();
  const previewSize=()=>p.locator('.fv-home:not(.ghost) .fv-scout span').count();
  A(await previewSize()===0,'빈 진형에는 연습 상대 없음');
  A(await mirrorOff(),'빈 진형은 반전할 수 없음');
  await gen(1);await slot(2);
  A(await previewSize()===1,'한 명을 놓으면 상대도 한 명');
  A(await mirrorOff(),'가운데 열만 차 있으면 그대로 유지');
  await slot(2);await slot(3);await gen(3);await slot(6);
  await fv('mirror');
  A(await previewSize()===2,'두 명만 출전하면 상대도 두 명');
  A(JSON.stringify(await team())==='[[1,1],[3,8]]','두 명만 좌우로, 나머지 맹주는 대기');
  await fv('mirror');
  A(JSON.stringify(await team())==='[[1,3],[3,6]]','반전 두 번으로 맹주 순서와 칸 복원');
  await slot(3);await slot(6);
  A(JSON.stringify(await team())==='[[3,3],[1,6]]','두 자리 교환');
  await slot(6);await slot(10);
  A(JSON.stringify(await team())==='[[3,3],[1,10]]','앞뒤 이동');
  await slot(3);await fv('out');A((await team()).length===1,'편성에서 빼기');
  await fv('auto');
  const a=await team(), g=[1,2,3,4,5,6].find(id=>!a.some(m=>m[0]===id));
  A(a.length===5&&a.some(m=>m[0]===1),'추천 배치가 이미 뽑은 맹주 보존');
  await gen(g);await slot(9);
  A(JSON.stringify(await team())===JSON.stringify(a),'여섯 명 등록 거절');
  await slot(2);
  A((await team()).length===5&&(await team()).some(m=>m[0]===g&&m[1]===2),'여섯 번째 맹주로 교체');
  async function size(w,h,k){
    await p.setViewportSize({width:w,height:h});await L.sleep(560);
    const fit=await ev(()=>{
      const app=document.querySelector('#app').getBoundingClientRect();
      const box=document.querySelector('.fv-fight:not(.ghost)')||document.querySelector('.fv-home:not(.ghost)');
      const foot=box.querySelector('.fv-pad button,footer button').getBoundingClientRect();
      const sheet=box.querySelector('.sheet'), cv=box.querySelector('.fv-land canvas')?.getBoundingClientRect();
      return [app.width,app.height,sheet.scrollWidth-sheet.clientWidth,foot.bottom-app.bottom,cv?.width,cv?.height];
    });
    if(k==='team')A(await ev(()=>{
      const home=document.querySelector('.fv-home:not(.ghost)');
      const sc=home.querySelector('.sr-scroll'), plan=home.querySelector('[data-plan]'), order=home.querySelector('.fv-tactical');
      return sc.scrollTop===0 && order.getBoundingClientRect().bottom<=sc.getBoundingClientRect().bottom &&
        order.getBoundingClientRect().bottom<plan.getBoundingClientRect().top;
    }),'출전 다섯 명과 연습 지휘를 처음부터 한 화면에 '+w);
    console.log(k,w,fit);
    A(fit[0]<fit[1]&&fit[2]<3&&fit[3]<1&&(!fit[4]||fit[5]>240),'세로 구도와 아래 버튼 '+k+' '+w);
    await shot(k+w);
  }
  await size(320,640,'team');await size(844,390,'team');await size(390,844,'team');
  await tap('[data-plan="3"]');
  await fv('publish');await p.waitForFunction(()=>db5.docs[db5.me]?.lv?.five?.team.length===5);
  const published=await ev(()=>JSON.stringify(db5.docs[db5.me].lv.five));
  await ev(()=>{db5.docs.rival5={v:1,name:'햇살',al:'햇살',lv:JSON.parse(JSON.stringify(db5.docs[db5.me].lv))};});
  await fv('place');await tap('[data-plan="2"]');
  A(await ev(()=>db5.docs[db5.me].lv.five.plan===3&&document.querySelector('[data-fv=publish]').textContent==='다시 등록'),'다시 등록하기 전에는 공개 작전을 유지');
  const beforeFlip=JSON.stringify(await team());
  await fv('mirror');
  A(JSON.stringify(await team())!==beforeFlip && await ev(()=>JSON.stringify(db5.docs[db5.me].lv.five))===published,
    '반전해도 등록한 진형과 작전 보존');
  await fv('mirror');
  A(JSON.stringify(await team())===beforeFlip,'등록전 내 편성 원복');
  await slot(2);await slot(7);
  A(await ev(()=>DS.G.save.five.team.some(m=>m.p===7)&&db5.docs[db5.me].lv.five.team.some(m=>m.p===2)),'직접 다시 등록할 때까지 공개판 유지');
  await fv('find');await fv('refresh');await shot('roster');await fv('vs-0');
  const initial=()=>ev(()=>document.querySelector('.fv-fight:not(.ghost)').five.battle.hash());
  const duel=await initial();
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>=1);
  await p.waitForFunction(()=>{
    const b=document.querySelector('.fv-pad button.hit');
    if(!b)return false;
    b.click();b.click();return true;
  },null,{timeout:17000});
  A(await ev(()=>document.querySelector('.fv-pad p').textContent.includes('정확')),'금빛 칸에 맞춘 패링');
  await shot('parry');
  await p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)').five.battle.tick>81);
  A(await ev(()=>{const b=document.querySelector('.fv-fight:not(.ghost)').five.battle;return b.active('ally')?.grade===2&&b.active('enemy')?.grade===3;}),'등록한 돌파에 직접 패링으로 대응');
  await shot('counter');
  await size(844,390,'fight');await size(320,640,'fight');await size(390,844,'fight');
  await ev(()=>{
    const b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
    b.B.forEach(u=>{if(!u.dead)b.sim.kill(u);});
  });
  await tap('[data-edit]');
  await size(320,640,'rematch');
  const home=await team();
  const moveTo=async i=>{
    const r=await ui('[data-slot="'+i+'"]').boundingBox();
    await p.mouse.move(r.x+r.width/2,r.y+r.height/2,{steps:4});
  };
  await moveTo(7);await p.mouse.down();await moveTo(0);
  A(JSON.stringify(await team())===JSON.stringify(home),'끌고 있는 동안 편성 저장 안 함');
  await p.mouse.up();
  const swapped=home.map(([g,i])=>[g,i===0?7:i===7?0:i]).sort((a,b)=>a[1]-b[1]);
  A(JSON.stringify(await team())===JSON.stringify(swapped) && await ev(()=>JSON.stringify(db5.docs[db5.me].lv.five))===published,
    '놓으면 두 맹주만 맞바꾸고 등록 내용은 그대로');
  await fv('restore');
  A(JSON.stringify(await team())===JSON.stringify(home),'끌어서 교환한 뒤에도 등록전 배치 복원');
  await slot(7);await slot(3);
  A(await p.locator('.fv-home:not(.ghost) [data-was]').count()===1 && await ui('[data-was]').getAttribute('data-slot')==='7','비운 뒤에만 지난 판 자리 표시');
  await fv('restore');
  A(JSON.stringify(await team())===JSON.stringify(home),'등록전 직전 배치로 기기 편성 복원');
  await slot(7);await slot(0);
  A(await ev(()=>Array.from(document.querySelectorAll('.fv-home:not(.ghost) [data-was].fv-taken'),m=>m.dataset.slot).join()==='0,7'),'두 맹주의 맞바꾼 자리도 표시');
  await fv('restore');
  A(JSON.stringify(await team())===JSON.stringify(home) && await ev(()=>JSON.stringify(db5.docs[db5.me].lv.five))===published,'진형을 돌려도 등록한 진형 보존');
  // 두 번 맞바꿔서 대진을 원래대로 돌린다. 공개 문서는 이 사이 달라져도 쓰던 상대를 지킨다.
  await slot(7); await slot(2); await slot(2); await slot(7);
  await ev(()=>{delete db5.docs.rival5.lv.five;});
  await fv('retry');
  A(await initial()===duel,'등록전 진형 수정 뒤에도 같은 상대와 같은 순서로 시작');
  await L.sleep(410);await p.locator('.fv-fight:not(.ghost) [data-close]').tap({timeout:5000});
  await fv('remove');
  await p.waitForFunction(()=>!db5.docs[db5.me]?.lv?.five);
  A((await team()).length===5&&await ev(()=>{const s=DS.G.save;return base5===JSON.stringify([s.chars,s.hero,s.hall.pt,s.eg]);}),'등록만 해제하고 맹주, 편성, 세대, 개인전 점수 보존');
};
