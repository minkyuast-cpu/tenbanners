// 전민동, 성심기사단과 한빛탑. 3화 양쪽을 직접 고르고 같은 봉투가 어디로 가는지 다시 읽는다.
'use strict';
module.exports=async function(p,shot,L){
  const A=L.assert, ev=(f,a)=>p.evaluate(f,a), wait=L.sleep;
  const tap=async s=>{await p.locator(s).last().tap({timeout:12000});await wait(400);};
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  const start=await ev(()=>{DS.G.quiet=true;DS.chUi=true;return JSON.stringify(DS.G.save);});
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.tickets,s.gold,s.cleared,s.items,s.wtk,s.gear,s.party]);});
  async function see(id,after,word,art){
    const t=await ev(([id,after,word])=>{
      DS.ui.closeAll();const sc=id===33?null:DS.scn(id);
      DS.ui.story(sc?(after?sc.outro:sc.intro):DS.LORE.ending,null,sc?sc.name:'엔딩',{shot:{id,after}});
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      for(let j=0;j<85&&o.isConnected;j++){
        const text=o.querySelector('.line').textContent;
        if(text.includes(word)){
          const r=o.querySelector('.line').getBoundingClientRect(),q=o.querySelector('[data-bakery]');
          return [text,q&&!q.querySelector('[transform*="<"]')&&q.dataset.bakery,r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.top>o.querySelector('.skip').getBoundingClientRect().bottom];
        }
        o.click();
      }
      return [];
    },[id,after,word]);
    A(t[1]===art&&t[2],id+'화 '+word+' '+JSON.stringify(t));
    await wait(400);await shot(id+'_'+art);
  }
  await see(1,true,'성심기사단에서 온 보리','line');
  for(const k of ['a','b']){
    await ev(x=>{DS.ui.closeAll();DS.G.save=JSON.parse(x);DS.chOpen(3,DS.scn(3),()=>{});},start);
    await wait(520);await tap('.chov [data-ch='+k+']');
    A(await ev(x=>DS.chPick(DS.G.save,3)===x,k),'3화에서 '+k+' 선택');
    const before=await state();
    const four=await ev(()=>DS.storyResolve(DS.scn(4).outro).map(x=>x.t).join(' '));
    A(four.includes(k==='a'?'고갯길의 등을':'휘파람을 두 번'),'바르간이 손을 찾는 신호');
    await see(4,true,'빵 봉투가 똑똑','parcel');
    await tap('.drama .line');
    A(await ev(()=>document.querySelector('.drama .line').textContent.includes('계족산 울림 바위')),'봉투 심부름');
    await tap('.drama .back');
    A(await ev(()=>!!document.querySelector('.drama [data-bakery=parcel]')),'앞 줄의 봉투');
    await see(6,true,k==='a'?'불이 보였다':'후우우',k==='a'?'litKitchen':'breath');
    const trace=await ev(()=>{const s={...DS.G.save,cleared:{6:1}};return DS.storyTrail(s,7).before;});
    A(trace.includes(k==='a'?'부엌 창':'휘파람'),'사당 입구에서 기억하는 약속');
    const sign=k==='a'?'arrows':'high';
    await see(29,false,k==='a'?'화살표가 전부':'지게에 태웠다',sign);
    await tap('.drama .line');
    A(await ev(()=>document.querySelector('.drama .line').textContent.includes('해준이 목소리')&&document.querySelector('.drama [data-bakery]').dataset.bakery==='line'),'두 길이 보리의 팻말 아래에서 만난다');
    A(before===await state(),'갈래를 읽고도 보상과 선택 그대로');
  }
  await see(5,false,'해준아, 누나야','address');
  await see(5,true,'답장이야','replies');
  await see(5,true,'누나한테','pebble');
  await see(5,true,'코로 숨','voices');
  await see(6,true,'짧은 건','twoSpoons');
  await see(6,true,'보따리를 풀었다','thirdSpoon');
  await see(7,false,'종이 두 번','firstBell');
  await see(7,false,'저녁 먹을 때는','otherBell');
  await see(7,true,'붉은 실이 풀렸다','bellDusk');
  await see(7,true,'딸기시루','berry');
  await see(8,false,'망고시루','mango');
  await see(8,false,'빨간 배가 걸렸다','snag');
  await see(8,true,'빨간 배에 탄','lastBoat');
  await see(8,true,'국을 따라','soup');
  await see(15,false,'두 손으로 탑을','tower');
  await see(15,false,'「아빠」라고 쓴','parcel');
  await see(15,true,'내 자리도 있니','tower');
  await see(21,true,'밤시루','winter');
  await see(21,true,'아래부터','berry');
  await see(33,false,'휘어진 바큇살','ride');
  await ev(x=>{DS.ui.closeAll();DS.G.save=JSON.parse(x);DS.chUi=false;},start);
  await see(29,false,'해준이 목소리','line');
  A(await ev(()=>DS.storyResolve(DS.scn(4).outro).filter(l=>l.t.includes('보리')).some(l=>l.t.includes('자전거를 세웠다'))),'고르지 않은 저장에도 보리가 온다');
};
