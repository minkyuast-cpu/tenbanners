// 네 손에 더 잘 맞아. 빈손 셋, 뒤에서 앞으로 물려주기, 해와 달, 갱도, 찜한 뒤의 나이.
'use strict';
module.exports = async function (page,shot,L) {
  const ev=(f,v)=>page.evaluate(f,v), A=L.assert, sleep=L.sleep;
  const click=async sel=>{await page.locator(sel).last().tap({timeout:12000});await sleep(400);};
  const fit=async sel=>A(await ev(q=>Array.from(document.querySelectorAll(q)).every(el=>{
    const b=el.getBoundingClientRect();
    return b.left>=-1&&b.right<=innerWidth+1&&b.width>=100&&b.height>=44&&el.scrollWidth<=el.clientWidth+1;
  }),sel),'작은 화면의 가로 폭과 누를 자리 '+sel);
  const setup=async k=>{
    await L.closeAll(page);
    await ev(k=>{
      const g=DS.G,s=g.save,t=s.party.map(i=>s.chars[i]);
      const list={
        one:[[null,null,null],{'staff.A+4':1}],
        pass:[['bow.A','bow.A+3','sword.A'],{'staff.A+5':1}],
        pair:[['lance.moon','staff.A','sword.sun'],{'staff.A+4':1,'bow.A+7':1}]
      }[k];
      t.forEach((ch,i)=>ch.w=list[0][i]); s.gear=list[1]; DS.rebuildParty();
      const drops=[{kind:'gear',id:Object.keys(s.gear)[0],name:DS.gear(Object.keys(s.gear)[0]).name,n:1,grade:1}];
      g.gain={exp:14,gold:0,loot:[]};g.stats={kills:{}};g.lost=[];
      if(k==='one') DS.pitRunResult({cleared:1,top:1,drops,first:[],gold:14},()=>{});
      else if(k==='pass') DS.showResult(DS.scn(1),{gold:14,items:{},tickets:0,joins:[],drops,first:false},()=>{});
      else { DS.openMenu('bag'); document.querySelector('[data-bag-page=kits]').click(); }
      if(k!=='pair')DS.xbSkip();
    },k);
    await sleep(600);
    await page.locator('[data-kit]').first().scrollIntoViewIfNeeded({timeout:8000});
    await fit('[data-kit]');
  };
  const read=()=>ev(()=>{
    const s=DS.G.save, saved=JSON.parse(localStorage.getItem(DS.Save.KEY));
    const m=new DS.Sim({map:Array(10).fill('..........'),mode:'scn',seed:34});
    const us=DS.partySpecs(s).filter(u=>u.role==='cmd').map((u,i)=>m.add({...u,x:i+1,y:4}));
    return {w:s.party.map(i=>s.chars[i].w),bag:s.gear,paired:us.filter(u=>u.fx&&u.fx.pair&&m.paired(u)).map(u=>u.cls),
      ok:s.party.every(i=>s.chars[i].w===saved.chars[i].w)&&JSON.stringify(saved.gear)===JSON.stringify(s.gear)};
  });
  await L.newGame(page,{name:'한가람',cls:'arc'});await L.closeAll(page);
  await ev(()=>{
    const g=DS.G,s=g.save;g.quiet=true;s.opt.cine='off';
    for(const c of ['mag','inf'])DS.houseOpen(s,c,null,3);
    DS.mercTidy(s);DS.pSync(s);DS.rebuildParty();
  });
  await setup('one');
  A(/1명/.test(await page.innerText('[data-kit]'))&&/법사/.test(await page.innerText('[data-kit]')),'갱도에서 지팡이는 세 명 중 한 명만 받는다');
  await click('[data-kit]');
  let r=await read();
  A(r.ok&&!r.w[0]&&r.w[1]==='staff.A+4'&&!r.w[2],'앞사람이 아닌 법사가 지팡이를 든다');
  await setup('pass');
  A(/법사 → 궁병/.test(await page.innerText('[data-kit]')),'이미 입은 장비를 누가 받는지도 미리 보인다');
  await shot('pass');
  await click('[data-kit]');
  r=await read();
  A(r.ok&&r.w.join()==='bow.A+3,staff.A+5,sword.A'&&r.bag['bow.A']===1&&Object.keys(r.bag).length===1,'한 번 눌러 둘이 바꾸고 나머지는 가방으로');
  A(/화살/.test(await page.innerText('.oft-done')),'활을 넘긴 사람의 말');
  await shot('after');
  for(const choice of [1,2]){
    await setup('pair');
    A(await page.locator('[data-kit]').count()===2&&/짝 풀고/.test(await page.innerText('[data-upg="2"]')),'세트가 풀릴 때만 대안을 나란히 보여 준다');
    const compare=await ev(()=>{
      const s=DS.G.save,c=s.chars[s.hero],atk=w=>DS.cmdSpec({...c,w},true,c.ps).atk;
      return '궁병 공격 '+atk('lance.moon')+'→'+atk('bow.A+7');
    });
    A((await page.textContent('[data-upg="2"]')).includes(compare),'짝을 풀면 달라지는 출전 수치 '+compare);
    if(choice===1){
      await page.locator('.oft').scrollIntoViewIfNeeded();
      A(await ev(()=>{
        const [a,b]=Array.from(document.querySelectorAll('.oft-pick'),el=>el.getBoundingClientRect());
        return innerWidth>innerHeight ? Math.abs(a.top-b.top)<2&&a.right<b.left : a.bottom<b.top;
      }),'세로에서는 위아래로, 가로에서는 나란히 비교한다');
      await shot('pair');
    }
    await click('[data-upg="'+choice+'"]');
    A(await page.locator('.lootbag .oft-done').count()===1&&!await page.locator('.lootbag [data-kit]').count(),'한 번 고른 뒤 같은 자리에는 교체 결과만 남는다');
    r=await read();
    A(r.ok&&r.w[1]==='staff.A+4'&&(choice===1?r.paired.sort().join()==='arc,inf'&&r.bag['bow.A+7']===1:!r.paired.length&&r.w[0]==='bow.A+7'&&r.bag['sword.sun']===1),'한 번에 실제 출전 사양과 저장 확인 '+JSON.stringify(r));
  }
  await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save;
    for(let i=0;i<2;i++)DS.recruitHero(s,null,{wi:'dalma'});
    const a=DS.wiLive(s,'dalma'); (a.lord?a.ch:a.who).by=s.cal.t-20.5*DS.AGE.year;
    DS.wiSync(s);s.wi.w=[];DS.wiDexOpen('dalma');
  });
  await sleep(550); await click('[data-wiwish="dalma"]');
  A(/20살 → 16살/.test(await page.innerText('.widex .wiwish')),'찜한 뒤에도 열여섯 살까지 남은 만큼만 보인다');
  await L.closeAll(page);await ev(()=>DS.openShop('merc'));await sleep(500);await click('[data-wishbar]');
  A(/20살 → 16살/.test(await page.innerText('[data-wishslot="0"]')),'찜 명단에도 나이 변화가 남는다');
  await fit('[data-wishslot]'); await shot('age');
};
