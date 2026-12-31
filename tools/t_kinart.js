// 모바일 새 판에서 출생, 가계도, 가문원과 맹주 자리를 거쳐 실제 본편 전투까지.
'use strict';
module.exports=async function(page,shot,L){
  const ev=(f,a)=>page.evaluate(f,a), check=L.assert;
  await L.newGame(page,{cls:'inf',plain:true});await L.closeAll(page);
  const kid=await L.edit(page,function(){
    var h=s.chars[s.hero], m=DS.addMerc(s,DS.heroType('arc'),3,s.hero);
    m.kn=1; DS.mercTidy(s); m.sx=h.sx==='m'?'f':'m'; h.ps.t='guard'; m.t='medic';
    if(!DS.linWed(s,{c:s.hero},{m:m.id},{anywhere:true}))throw Error('혼인');
    var old=DS.linBirthP, p;
    try {DS.linBirthP=()=>1;s.cal.t=Math.round(s.cal.t)+DS.AGE.year;p=s.lin.P[DS.linBirthYear(s)[0].a];}
    finally {DS.linBirthP=old;}
    return {id:p.id,name:DS.kinArtOf(s,p.id).name};
  });
  async function card(tag) {
    await page.waitForSelector('.ov:not(.ghost) .kin-card',{timeout:5000});
    const ok=await ev(name=>{
      const c=document.querySelector('.ov:not(.ghost) .kin-card'), b=c.getBoundingClientRect();
      c.scrollIntoView({block:'center'});
      return c.innerText.includes(name)&&c.innerText.includes('응급 처치')&&b.left>=0&&b.right<=innerWidth+1&&c.scrollWidth<=c.clientWidth+1;
    },kid.name);
    check(ok,tag+' · '+kid.name);
    await L.sleep(420); await shot(tag); await L.closeAll(page);
  }
  await page.setViewportSize({width:320,height:640});
  await ev(id=>DS.showBirth(id),kid.id); await L.sleep(1200);
  await page.locator('.cine.ck-birth').tap({timeout:5000});await card('birth');
  await ev(id=>{DS.lgCard(id);},kid.id); await card('lineage');
  await page.setViewportSize({width:390,height:844});
  const mid=await L.edit(page,function(id){
    s.lin.P[a].by=s.cal.t-16*DS.AGE.year; DS.ageCheck(s,'');
    var m=s.mercs.find(x=>x.pid===a);m.L=41;return m.id;
  },kid.id);
  await ev(id=>{DS.ui.mercInfo(id);},mid);await card('member');
  check(await L.edit(page,function(){
    if(!DS.linHandOver(s,a))return false;
    s.opt.hunt=true; DS.G.quiet=true; return !!DS.partySpecs(s)[0].kinArt;
  },mid),'맹주로 계승');
  await ev(()=>{DS.ui.closeAll();DS.startScenario(DS.scn(1));DS.G.sim.hunt=true;});
  await L.skipStory(page,3);
  await page.waitForFunction(n=>Array.from(document.querySelectorAll('.second-slot')).some(x=>x.textContent.includes(n)),kid.name,{timeout:9000});
  await L.sleep(1800);await L.closeAll(page);
  const live=await ev(()=>{
    const g=DS.G, sim=g.sim, u=sim.byId['c'+g.save.hero], v=sim.live('enemy')[0];
    g.pause=true; sim.combat=true;sim.t=Math.ceil(sim.t)+14;sim.drain();
    sim.moveTo(u,4,16);sim.moveTo(v,5,16);
    v.aggro=true; v.hp=v.mhp=50000;
    u.buffs={};      // 함께 돌려 느릴 때는 맹주가 먼저 제 기술을 써서 같은 버프가 걸려 있다. 그러면 고유기의 버프가 거절되어 발동으로 치지 않는다
    g.sel=g.view.focus=g.view.sel=u.id;
    sim.units.forEach(x=>g.view.vu[x.id]=g.view.mkVu(x,true));g.view.snap=true;
    DS.renderActs();
    for(let i=0;i<3;i++){u.gauge=100;u.busy=0;sim.attack(u,v);}
    const events=sim.drain();g.view.frame(1/60,events);
    return [events.filter(e=>e.kinArt).map(e=>e.kinArt.name),u._second.ready-sim.t];
  });
  check(live[0].length===1 && live[0][0]===kid.name && live[1]===12,'본편에서 세 번 적중 후 자동 발동 '+JSON.stringify(live));
  await shot('fight');
  await ev(()=>document.querySelector('.second-slot').click());await card('battle_skill');
  await ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero];h.ps.L=h.L=71;
    DS.pSync(s);DS.refreshUnits();DS.showPromo({id:h.id,cls:h.cls,from:7,to:8});
  });
  await page.waitForSelector('.promo .tmb',{timeout:5000});
  check(await ev(n=>{const text=document.querySelector('.promo .tmb').innerText;return text.includes(n)&&text.includes('9초');},kid.name),'개인 8단 성장 안내');
  await shot('promotion');
};
