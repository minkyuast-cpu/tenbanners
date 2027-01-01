// 첫 레이드 정산 · 들판 11단 필살기, 보호 부적, 기존 이용자 우편. 외부 계정에 쓰지 않는다.
'use strict';
module.exports=async function(page,shot,L){
  const ev=fn=>page.evaluate(fn),A=L.assert;
  const origin=new URL(page.url()).origin;
  await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  await L.newGame(page,{cls:'arc'});await L.closeAll(page);
  const gold=await ev(()=>{
    const s=DS.G.save;DS.G.quiet=true;s.ver='8.7.14';s.gold=200000;s.gotMail=(s.gotMail||[]).concat('ny2027');      // 8.9.15 새해 우편은 이미 받은 것으로 둔다 (사과 편지 하나만 본다)
    
    DS.giftMail(s);DS.showGiftMail(null);return s.gold;
  });
  await L.sleep(450);await shot('letter');
  await page.locator('[data-gmtake="sun1227sorry"]').first().click({timeout:3000});
  await L.sleep(650);
  A(await ev(()=>DS.G.save.gold)===gold+500000,'50만 골드 수령');
  await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save;s.items.prot=3;s.gear['sword.A+14']=s.gear['sword.A+15']=1;s.gold=1e8;
    DS.forgeOpen({id:'sword.A+14'});
  });
  await L.sleep(360);A(await page.locator('#protEnh').count()===1,'+15에 도전할 때는 보호 가능');
  await L.closeAll(page);await ev(()=>{DS.forgeOpen({id:'sword.A+15'});});
  await page.locator('#yesEnh').waitFor({state:'visible'});await L.sleep(700);await shot('limit');
  A(await ev(()=>!document.querySelector('#protEnh')&&document.querySelector('.enhov').textContent.includes('+16부터')),'+16 도전부터 보호 불가');
  await page.locator('#yesEnh').click();await L.sleep(350);
  A(await ev(()=>!!document.querySelector('#yesRisk')&&DS.G.save.items.prot===3),'파괴 확인 뒤에만 진행');
  await L.closeAll(page);
  await ev(()=>{
    const D=DS,s=D.G.save,h=s.chars[s.hero];
    s.opt.cine='full';s.opt.speed=1;
    for(const c of [h,h.ps])Object.assign(c,{L:110,tk:'arc+cav+fly',tz:1,fz:1,g:5});
    D.pSync(s);D.ultRevealed(s);D.stdGear(h,11);
    D.asura.grant(s);D.equip(s,h,D.asura.id);
    s.sunClaimKey='slot_local';
    D.rebuildParty();D.enterZone('starfall');
  });
  await L.sleep(3100);await L.skipStory(page,3);await L.closeAll(page);
  A(await ev(()=>{
    const D=DS,s=D.G.save,u=D.ultU(),row=D.hallChampRow('mine',D.hallSnap(s,'h'));
    if(!row||u.ult!==D.asura.sid||u.skills.includes(u.ult)||row.ult!==u.ult)return false;
    window.original=JSON.stringify(s.chars[s.hero].ps.asU||[]);
    D.sunNet.ready=()=>true;D.Online.uid='tester';
    D.sunNet.read=()=>Promise.resolve([{id:'tester',d:0,hero:{name:'별'},paid:true,settled:1,dmg:D.sunRaid.hp}]);
    D.sunNet.claim=(day,key,special)=>Promise.resolve(day===0&&key==='slot_local'&&special);
    D.sunRaid.recover(s);return true;
  }),'일반 검은 11단 필살기 한 칸만 교체');
  await page.waitForFunction(()=>DS.ultU().ult===DS.asura.trueSid,null,{timeout:5000});
  const bar='.act.ult[data-sk="asura_true"]';
  await page.waitForSelector(bar,{timeout:5000});
  A(await ev(()=>{
    const D=DS,s=D.G.save,h=s.chars[s.hero],sim=D.G.sim,u=D.ultU();
    const r=D.hallChampRow('other',D.hallSnap(s,'h')),kit=D.hallSpec(r,'test');
    if(h.w!==D.asura.trueId||D.asura.has(s)||kit.ult!==u.ult||kit.skills.includes(u.ult))return false;
    sim.hunt=false;u.busy=0;u.gauge=u.uc=100;u.mp=0;u.cd={};u.auto=false;
    const v=sim.units.find(o=>o.side==='enemy'&&!o.dead);v.hp=v.mhp=1e6;v.busy=100;
    sim.moveTo(v,u.x+1,u.y);
    window.fired=[];const emit=sim.emit;
    sim.emit=function(e){if(e.sk===D.asura.trueSid)fired.push(e.t);return emit.apply(this,arguments);};
    return true;
  }),'이어하기 보상 교체 후 전당 복원 및 장착 유지');
  await page.locator(bar).click({timeout:3500});
  await page.waitForFunction(()=>fired.includes('ult'),null,{timeout:2500});
  await page.waitForFunction(()=>{
    const name=document.querySelector('#ultcut .ucn.weapon b');
    return name&&name.clientWidth>0&&name.textContent===DS.SKILLS[DS.asura.trueSid].name&&name.scrollWidth<=name.clientWidth+1;
  },null,{timeout:3000});
  await L.sleep(350);await shot('cut');
  await page.waitForFunction(()=>fired.filter(t=>t==='beat').length===6,null,{timeout:9000});
  await shot('field');
  A(await ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero];DS.unequip(s,h,'w');DS.refreshUnits();
    return DS.ultU().ult===DS.ASC[h.tk].ul&&original===JSON.stringify(h.ps.asU||[])&&
      !DS.ascUltSk(DS.asura.trueSid)&&DS.G.save.gear[DS.asura.trueId]===1&&fired.filter(t=>t==='ult').length===1;
  }),'필살기 한 번, 6타, 해제 시 11단 필살기와 계승 보존');
};
