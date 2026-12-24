// 같은 대기 동료를 두 번의 터치로 내보낸다. 평소와 장비 교환을 비교하고 첫 전투를 끝까지 치른다.
'use strict';
module.exports=async function (page,shot,L) {
  const A=L.assert,wait=L.sleep,ev=(f,x)=>page.evaluate(f,x);
  const armor=process.env.RELAY_ARMOR==='1', slot=armor?'a':'w';
  const key=armor?'형제':'해와 달', item=armor?'light.young':'lance.moon', prev=armor?'light.A':'bow.A';
  const tap=async q=>{
    const b=page.locator(q).first();
    await b.evaluate(e=>e.scrollIntoView({block:'center'}));
    await wait(130);await b.tap({timeout:13000});await wait(370);
  };
  await L.newGame(page,{cls:'inf'});await L.closeAll(page);
  const id=await ev(armor=>{
    const g=DS.G,s=g.save;g.quiet=true;s.opt.cine='full';s.opt.speed=2;s.opt.hunt=true;
    for (const k of ['fly','mon','arc'])DS.houseOpen(s,k,null,3);
    DS.mercTidy(s);DS.pSync(s);
    const id={};
    DS.charList(s).forEach(c=>{id[c.cls]=c.id;(c.id===s.hero?c.ps:DS.bearer(s,c)).L=14;});
    s.chars[id.inf].w=armor?'sword.A':'sword.sun';s.chars[id.inf].a='heavy.elder';
    s.chars[id.fly].w='lance.moon';s.chars[id.mon].a='light.young';
    s.chars[id.arc].w='bow.A';s.chars[id.arc].a='light.A';
    s.gear={'lance.moon':1,'bow.A':2}; s.news=[];s.cineQ=[];s.sortieNews=[];
    DS.pSync(s);DS.sortieSet(s,[id.fly,id.mon]);DS.rebuildParty();DS.ui.persist();DS.openMenu('party');
    return id;
  },armor);
  await wait(700);
  const out=armor?id.mon:id.fly, first='.hkso[data-sotg="'+id.arc+'"]', only='.swap-line [data-rest="'+out+'"]';
  const both='.swap-line [data-pass="'+(armor?1:0)+'"]';
  const snapshot=()=>ev(()=>{
    const s=DS.G.save;
    return JSON.stringify([s.party,s.sortie,s.gh,s.gear,s.gold,DS.charList(s).map(c=>[c.id,c.a,c.w])]);
  });
  const inspect=()=>ev(({id,out,slot})=>{
    const s=DS.G.save,save=DS.Save.read(localStorage.getItem(DS.Save.KEY)),m=DS.G.sim;
    return {party:s.party,pair:m.cmds().filter(u=>u.fx?.pair&&m.paired(u)).map(u=>u.cls),
      now:s.chars[id.arc][slot],rest:s.chars[out][slot],same:[out,id.arc].every(i=>s.chars[i][slot]===save.chars[i][slot]),
      bag:JSON.stringify(s.gear),other:JSON.stringify(save.gear),pop:document.querySelectorAll('.ov:not(.ghost)').length};
  },{id,out,slot});
  const original=await snapshot();
  await tap(first);
  const layout=await ev(()=>{
    const line=document.querySelector('.swap-line'),r=line.getBoundingClientRect(),m=line.closest('.menu');
    return {fit:[...line.querySelectorAll('button')].every(b=>b.clientHeight>=42&&b.scrollWidth<=b.clientWidth+1),
      top:r.top-m.querySelector('.mtabs').getBoundingClientRect().bottom,bottom:m.querySelector('.sfoot').getBoundingClientRect().top-r.bottom};
  });
  await shot('choose');
  A(layout.fit&&layout.top>=-1&&layout.bottom>=-1,'선택지와 고정 단추 사이 '+JSON.stringify(layout));
  A((await page.innerText(only)).includes(key+' 풀림') && (await page.innerText(both)).includes(key+' 유지'),'쉬는 사람에 따라 짝 안내');
  A(await snapshot()===original,'미리 보기만으로 장비와 편성이 변하지 않는다');
  await tap(only);
  const bare=await inspect();
  A(!bare.pair.length&&bare.now===prev&&bare.rest===item&&bare.same&&bare.pop===1,'일반 교체 '+JSON.stringify(bare));
  await ev(id=>{const s=DS.G.save;DS.ui.closeAll();DS.sortieSet(s,[id.fly,id.mon]);DS.rebuildParty();DS.openMenu('party');},id);
  await wait(600);await tap(first);await tap(both);
  const on=await inspect();
  A(on.pair.length===2 && on.pair.includes('inf') && on.pair.includes('arc') && on.now===item && on.rest===prev &&
    on.bag===bare.bag && on.bag===on.other && on.same && on.pop===1 && String(on.party)===String(bare.party),'장비까지 교환 '+JSON.stringify(on));
  await shot('trade');
  await L.closeAll(page);
  await ev(()=>{
    const g=DS.G;DS.startScenario(DS.scn(1));g.sim.hunt=true;g.pause=true;
    const draw=DS.relayDraw;
    window.kitFrames=0;DS.relayDraw=function(v,c){kitFrames++;return draw(v,c);};
  });
  await wait(580);await L.skipStory(page);
  await ev(()=>{DS.G.quiet=false;DS.G.pause=false;});
  await page.waitForFunction(()=>kitFrames>0 || DS.G.sim.result,null,{timeout:100000});
  await shot('light');
  await page.waitForFunction(()=>DS.G.sim.result,null,{timeout:110000});
  A(await ev(key=>DS.G.sim.result==='win'&&DS.G.sim.relayKit?.linked===key&&kitFrames>0,key),'실전에서 짝이 발동한 뒤 귀환');
  await page.waitForFunction(()=>document.querySelector('.ov.story,.kit-reply'),null,{timeout:24000});
  await L.skipStory(page,30);
  const note=page.locator('.kit-reply');
  await note.waitFor({timeout:20000});await wait(500);await note.scrollIntoViewIfNeeded();await shot('answer');
  const text=await note.innerText();
  A(text.includes(key)&&text.includes(armor?'안주머니':'시위')&&await note.evaluate(b=>b.scrollWidth<=b.clientWidth+1),'실제로 건넨 장비와 대사 '+text);
};
