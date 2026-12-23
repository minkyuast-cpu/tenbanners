// 작은 화면에서 배치를 번갈아 보고, 실제 전투 단추를 눌러 한 번만 쓴다.
'use strict';
module.exports = async function(page,shot,L) {
  const ev=f=>page.evaluate(f), A=L.assert;
  const tap=async selector=>{await page.locator(selector).first().tap({timeout:14000});await L.sleep(310);};
  await page.waitForSelector('#s-title:not(.tin) #btnNew');
  const saved=await ev(()=>JSON.stringify(localStorage));
  await page.evaluate(() => { DS.skillHall(); }); await tap('[data-sr="who"][data-i="dalma"]');
  await page.waitForSelector('.skill-room[data-ride="save"]');
  A(await ev(()=>{
    const root=document.querySelector('.skill-room');
    return root.scrollWidth<=root.clientWidth+1 && root.querySelector('.sr-quote').textContent.includes('구출') &&
    Array.from(root.querySelectorAll('[data-sr="form"]')).every(b=>b.getBoundingClientRect().height>=44 && b.scrollWidth<=b.clientWidth+1);
  }), '기병 전법 두 단추가 잘리지 않는다');
  await shot('save');
  await tap('[data-sr="form"][data-i="0"]');await L.sleep(900);
  A(await ev(()=>!document.querySelector('.skill-room').dataset.ride && !!document.querySelector('[data-sr="form"][data-i="0"][aria-pressed=true]')),'배치를 바꾸면 원래 직선 돌진을 본다');
  await tap('[data-sr="form"][data-i="1"]');await tap('[data-sr="awake"]');
  await page.waitForSelector('.skill-room[data-ride="save"][data-skill="w_dalma_x"]');
  await tap('[data-sr="close"]');
  A(await ev(()=>JSON.stringify(localStorage))===saved, '기술을 구경해도 저장한 판은 그대로다');
  await L.newGame(page,{name:'한하늘',cls:'cav'});await L.closeAll(page);
  await ev(()=>{
    DS.wiDexOpen();
  });
  const dex=page.locator('.widex:visible'), find=dex.locator('input');
  await find.fill('기병 전법');
  A(await dex.locator('.wicard:visible').count() === await ev(()=>DS.WI_LIST.filter(w=>DS.SKILLS[DS.wiUlt(w.id,false)].ride).length),'기병 전법을 검색해 전부 찾는다');
  await find.fill('전법 구출');
  await tap('.widex [data-wiid="dalma"]');
  await page.waitForSelector('.widet .wi-ride');
  A(await ev(()=>document.querySelector('.widet .wi-ride').innerText.includes('동료')), '도감에 발동 조건이 있다');
  await tap('[data-wipick]');
  await find.fill('기병 전법');
  await tap('.widex [data-wiid="lubu"]');
  A(await ev(()=>['기병 전법','구출','포위'].every(t=>document.querySelector('.wipair').innerText.includes(t))),'두 위인의 전법을 나란히 본다');
  await L.closeAll(page);
  await ev(()=>{
    var g=DS.G,s=g.save;s.chars[s.hero].ps.L=60;DS.pSync(s);s.cleared[1]=1;s.opt.cine='off';s.opt.hunt=false;DS.startScenario(DS.scn(1));g.pause=true;
    var sim=g.sim, u=sim.byId['c'+s.hero], foes=sim.live('enemy');
    // 실제 지도 안쪽 빈 곳을 고른다.
    var spot;
    for (let y=3;y<sim.h-3 && !spot;y++) for (let x=2;x<sim.w-4;x++) {
      let ok=true;
      for(let i=-1;i<=3;i++)for(let j=-2;j<=2;j++)if(!sim.pass('horse',x+i,y+j)||sim.occ[(y+j)*sim.w+x+i])ok=false;
      if(ok){spot=[x,y];break;}
    }
    if(!spot)throw Error('기병 시험 자리 없음');
    const [x,y]=spot;
    sim.moveTo(u,x,y);sim.moveTo(foes[0],x+2,y);sim.moveTo(foes[1],x+2,y+1);
    u.ult='w_lubu';u.uc=u.gauge=100;u.auto=false;u.busy=0;g.sel=u.id;
    DS.renderActs();
  });
  await page.waitForFunction(()=>document.querySelector('#acts .ult .ulab')?.textContent==='포위',{},{timeout:8000});
  await shot('ready');
  await tap('#acts .act.ult');
  A(await ev(()=>{
    const u=DS.ultU(), o=u.order;
    return o && o.t==='skill' && o.id==='w_lubu' && o.x===u.x+1 && o.y===u.y ||
      u.uc<100 && u.ultN===1;
  }), '기병 필살기를 한 번 눌러 포위 방향으로 지시한다');
};
