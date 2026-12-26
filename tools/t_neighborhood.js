// 전민동 두 가게를 다른 순서로 방문. 창이 다시 그려지거나 뒤로 나와도 꽃수레가 사라지지 않는다.
'use strict';
module.exports = async (p,shot,L) => {
  const A=L.assert, wait=L.sleep, ev=(fn,v)=>p.evaluate(fn,v), tap=async s=>{
    await p.locator(s).last().tap({timeout:7000}); await wait(460);
  };
  const shop=k=>'.ov:not(.ghost)[data-street="'+k+'"]', park=shop('blades');
  const legible=()=>ev(()=>[...document.querySelectorAll('.ov:not(.ghost) .sb,.ov:not(.ghost) .sh,.twrow .tx b,.ov:not(.ghost) .f26keep')].every(b=>b.scrollWidth<=b.clientWidth+1));
  const here=async(k,re)=>{const o=p.locator(shop(k));await o.waitFor({timeout:18000});
    const text=await o.locator(' .f26keep').innerText(); A(re.test(text)&&await legible(),text.replace(/\n/g,' '));};
  const enter=async pos=>{
    await ev(x=>{const g=DS.G;g.quiet=true;g.save.opt.hunt=false;DS.ui.closeAll();DS.enterZone('haemil',null,x);},pos);
    await wait(2700);await L.closeAll(p);await wait(550);
  };
  await L.newGame(p,{cls:'inf',hero:'kimyusin'}); await L.closeAll(p);
  console.log(await ev(()=>DS.VERSION));
  const held=()=>ev(()=>JSON.stringify([DS.G.save.gold,DS.G.save.blades,DS.G.save.gear,DS.G.save.items]));
  const orig=await held();
  const night=()=>ev(()=>document.querySelector('[data-street=item] .street-board .unlit')?.textContent);
  for(const k of ['item','forge']){
    const herbs=k==='item';
    await enter({x:herbs?12:5,y:6});
    await tap('[data-twd="'+k+'"]');
    await here(k,herbs?/깻잎을/:/한쪽만/); if(herbs) A(await night()==='아','첫 가게의 꺼진 글자');
    await shot(k);
    if(!herbs) await tap(shop(k)+' [data-fghelp]');
    await tap(shop(k)+' [data-park]');
    await here('blades',herbs?/깻잎 꽃다발/:/끼익/);
    A(await p.locator(park+' [data-bpull]').count()===2,'공원에서 한 자루와 열 자루');
    await shot(k+'_park');
    await tap(park+' [data-close]');
    await here(k,herbs?/상추/:/양쪽 다/);
    if(!herbs) A(await p.locator(shop(k)+' .fgrule').count()===1,'대장간의 펼친 설명 유지');
    await shot(k+'_return');await tap(shop(k)+' [data-close]');
    A(orig===await held()&&await ev(()=>DS.G.hold===0&&DS.cartAtPark()),'두 번 눌러 다녀옴, 구매도 뽑기도 없음');
  }
  await enter({x:14,y:7});
  await tap('[data-twd=more]');
  A(await ev(()=>['엑스포코아','잡화점','대화공단','대장간','근린공원','칼 뽑기'].every(x=>document.querySelector('.twork').innerText.includes(x)))&&await legible(),'마을 일의 지명과 용도');
  await shot('town');await tap('.twork .findgo');
  for(const [q,k] of [['대장간','forge'],['대화공단','forge'],['잡화점','item'],['엑스포코아','item'],['칼무덤','blades'],['근린공원','blades']]){
    await p.locator('.findmenu input').fill(q);
    A(await p.locator('.findmenu [data-place='+k+']').isVisible(),q+' 검색');
  }
  await tap('.findmenu [data-place=blades]');
  await here('blades',/산책은 공짜/);await L.closeAll(p);await wait(580);
  A(!await ev(()=>DS.cartAtPark()),'다른 나들이에선 공원부터 가도 된다');
  // 화면 가장자리의 간판도 그림 밖의 길을 가리키지 않게 한다.
  const wide=await ev(()=>innerWidth>innerHeight);
  if(!wide){
    for(const k of ['item','forge','blades']){
      await enter({x:k==='forge'?8:14,y:6});
      const pt=await ev(k=>{const v=DS.G.view,b=v.shopSigns.find(e=>e.poi.kind===k),r=v.cv.getBoundingClientRect();
        return b&&[r.left+b.x,r.top+b.y,b.poi.label,b.poi.sub];},k);
      A(pt&&!!pt[3],k+' 실제 간판 '+JSON.stringify(pt));
      await shot(k+'_street'); await p.touchscreen.tap(pt[0],pt[1]);
      await p.locator(shop(k)).waitFor({timeout:22000});
      A(await ev(k=>{const g=DS.G,u=g.sim.byId[g.sel],p=g.zone.pois.find(p=>p.kind===k);return u.x===p.x&&u.y===p.y;},k),'간판을 누르면 문에 도착 '+k);
      await L.closeAll(p);
    }
  }
  A(await ev(()=>{
    const s=JSON.parse(JSON.stringify(DS.G.save));s.gold=10000;s.blades={n:9,p:9};
    const drop=DS.bladesPull(s,1,DS.rng(159)).list[0],r=DS.ghOf(s,drop.id);
    if(drop.k!=='leg'||s.gold!==0||s.blades.p!==0||r.at!=='근린공원'||s.lock[drop.id])return false;
    r.at='칼무덤';return DS.ghShort(s,drop.id).includes('근린공원')&&r.at==='칼무덤';
  }),'사본에서 열 번째 전설 확정, 값과 잠금 해제, 옛 내력 원본 보존');
  const lights=await ev(()=>['river','below','dawn'].map(k=>{
    const e=document.createElement('div');e.innerHTML=DS.daejeonArt(k);
    return [...e.querySelectorAll('[data-expo] text')].filter(t=>t.getAttribute('fill')==='#fff6c5').map(t=>t.textContent).join('');
  }));
  A(lights[0]==='엑스포코아'&&lights[2]==='엑스포코아','강가의 간판 '+lights.join(' / '));
  await enter({x:14,y:6});
  await tap('[data-twd=item]');
  const gold=await ev(()=>DS.G.save.gold),count=await ev(()=>DS.G.save.items.herb);
  await tap(shop('item')+' [data-it=herb][data-n="1"]');
  A(await ev(([n,c])=>DS.G.save.items.herb===n+1&&DS.G.save.gold===c-DS.ITEMS.herb.price,[count,gold]),'약초 한 묶음 값과 보유량');
  await tap(shop('item')+' [data-park]');await tap(park+' [data-close]');
  A(await ev(n=>DS.G.save.items.herb===n+1,count),'공원에서 돌아와도 구매한 약초 보존');
  await L.closeAll(p);
  await ev(()=>{DS.G.save.cleared[32]=true;DS.openShop('item');});
  A(!await night(),'엔딩 뒤 동네 간판이 모두 켜짐');
  await ev(()=>{DS.ui.closeAll();DS.ui.story(DS.LORE.ending,null,'엔딩');});
  await wait(850);await shot('dawn');
};
