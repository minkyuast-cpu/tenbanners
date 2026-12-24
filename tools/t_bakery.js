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
    await see(4,false,k==='a'?'그려 준 지도':'빵 상자 사이','parcel');
    await tap('.drama .line');
    A(await ev(()=>document.querySelector('.drama .line').textContent.includes('튀김소보루')),'봉투 심부름');
    await tap('.drama .back');
    A(await ev(()=>!!document.querySelector('.drama [data-bakery=parcel]')),'앞 줄의 봉투');
    const sign=k==='a'?'arrows':'high';
    await see(29,false,k==='a'?'화살표들이':'지게에 태웠다',sign);
    await tap('.drama .line');
    A(await ev(art=>document.querySelector('.drama .line').textContent.includes('뒤에 자리')&&document.querySelector('.drama [data-bakery]').dataset.bakery===art,sign),'아빠를 부를 때도 같은 그림');
    A(before===await state(),'갈래를 읽고도 보상과 선택 그대로');
  }
  await see(7,true,'딸기시루','berry');
  await see(8,false,'망고시루','mango');
  await see(15,false,'군주 오르벨','tower');
  await see(15,false,'두 글자가','parcel');
  await see(15,true,'나도 탈 수','tower');
  await see(21,true,'밤시루','winter');
  await see(21,true,'밑에서부터','berry');
  await see(33,false,'누구 찾으시는데요','ride');
  await ev(x=>{DS.ui.closeAll();DS.G.save=JSON.parse(x);DS.chUi=false;},start);
  await see(29,false,'뒤에 자리','line');
  A(await ev(()=>DS.storyResolve(DS.scn(4).intro).filter(l=>l.t.includes('보리')).some(l=>l.t.includes('자전거를 끌고'))),'고르지 않은 저장에도 보리가 온다');
};
