// 5.33.1 같은 불길에서 실제로 표적을 누르고 비킨다. 이동 비용과 다음 기본 공격, 두 갑옷의 서로 다른 자리를 확인한다.
'use strict';
module.exports=async function(page,shot,L) {
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), key='#sideStep:not([hidden])';
  for(const cfg of ['arc','heavy.bargan','heavy.wall']) {
    await L.newGame(page,{name:'한가람',cls:cfg==='arc'?'arc':'inf'});await L.closeAll(page);
    const target=await ev(cfg=>{
      const g=DS.G,s=g.save,ch=s.chars[s.hero];
      s.opt.cine='off';s.opt.hunt=false;
      if(cfg!=='arc'){
        DS.recruitHero(s,null,{wi:'bitna'});s.gear[cfg]=1;
        if(!DS.equip(s,ch,cfg))throw Error('방어구 장착');
        DS.rebuildParty();
      }
      DS.startScenario(DS.scn(1));g.pause=true;
      const sim=g.sim,u=sim.byId['c'+s.hero],foe=sim.live('enemy')[0],mate=sim.live('ally').find(a=>a.role==='cmd'&&a!==u);
      sim.units.forEach(a=>{sim.unplace(a);a.veil=true;});
      let spot;
      for(let y=3;y<sim.h-2&&!spot;y++)for(let x=3;x<sim.w-5;x++){
        let ok=true;
        for(let i=-2;i<=4;i++)for(let j=-1;j<=1;j++)if(!sim.pass(u.mt,x+i,y+j))ok=false;
        if(ok){spot=[x,y];break;}
      }
      const [x,y]=spot;
      for(const a of [u,foe,mate].filter(Boolean)){
        a.x=x+(a===u?0:a===foe?4:2);a.y=y;sim.place(a);a.veil=false;a.aggro=true;a.auto=false;
      }
      sim.combat=true;sim.hunt=false;u.gauge=100;u.busy=0;foe.rng=[1,1];foe.hp=foe.mhp=10000;
      g.view.sel=g.view.focus=g.sel=u.id;g.view.snap=true;g.view.tgt=null;
      sim.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));DS.renderActs();
      sim.hazAt(x,y,'fire',10,1,1,foe);sim.reDanger();DS.battleHud();
      return foe.id;
    },cfg);
    await L.sleep(1800);await L.closeAll(page);
    if(cfg==='arc'){
      const pt=await ev(id=>{
        const g=DS.G,v=g.view,e=g.sim.byId[id],b=v.cv.getBoundingClientRect(),t=v.screenOf(e.x,e.y);
        return [t.x+b.left,t.y+b.top];
      },target);
      await page.touchscreen.tap(...pt);
      await page.waitForFunction(id=>DS.ultU().order?.tid===id,target,{timeout:6500});
    }
    const why=cfg==='arc'?'조준 유지':cfg==='heavy.bargan'?'곁 지키기':'홀로 서기';
    await page.waitForFunction(t=>document.querySelector('#sideStep:not([hidden])')?.innerText.includes(t),why,{timeout:6500});
    const preview=await ev(()=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],el=document.getElementById('sideStep'),r=el.getBoundingClientRect();
      const bar=document.querySelector('#acts .second-strip');
      if(bar && bar.offsetWidth) {
        const label=bar.querySelector('span').getBoundingClientRect(),clock=bar.querySelector('strong').getBoundingClientRect();
        if(!label.width || !clock.width || label.right>r.left || clock.left<r.right || bar.querySelector('small').offsetWidth)
          throw Error('비키기가 2단 고유기 표시나 시계를 가린다');
      }
      const a=DS.sidePlan(s,u);
      return {fits:el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1&&r.width>=44&&r.height>=44&&
        document.elementFromPoint(r.left+r.width/2,r.top+r.height/2).closest('button')===el,
        cost:a.cost,gauge:u.gauge,len:a.path.length,safe:!s.dz.ally[a.path[0]],base:s.stepCost(u,u.y*s.w+u.x-s.w)};
    });
    A(preview.fits && preview.cost===preview.base && preview.gauge===100 && preview.safe && preview.len===1,why+' '+JSON.stringify(preview));
    await shot('step_'+cfg);await page.tap(key,{timeout:10000});
    const result=await ev(id=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],foe=s.byId[id],f=s.live('ally').find(a=>a.role==='cmd'&&a!==u);
      const before=u.gauge,order=u.order;
      s.think(u);const after=u.gauge;u.busy=0;s.think(u);s.seqFlush();
      if(f)s.calc(foe,f,1,'phys');
      return {cost:before-after,evade:!!order?.evade,d:DS.fpDist(u,foe),ally:f&&DS.fpDist(u,f),
        alone:!!(u.fx?.lone&&s.alone(u)),hit:s.ev.filter(e=>e.t==='atk'&&e.id===u.id).map(e=>e.tid),
        cover:s.ev.some(e=>e.t==='gearfx'&&e.k==='cover'&&e.tid===f?.id),paid:after-u.gauge===s.atkCost(u),done:!u.evadeAim};
    },target);
    A(result.cost===preview.cost && result.evade && result.done,why+' 미리 본 이동 비용');
    if(cfg==='arc') A(result.d===3 && result.hit.join()===target && result.paid,'세 칸에서 지정한 적에게 평타 한 발, 공격 비용 그대로');
    else if(cfg==='heavy.bargan') A(result.ally===1 && result.cover,'불목 흉갑이 실제로 곁의 동료를 보호');
    else A(result.ally===3 && result.alone && !result.cover,'마지막 성벽은 홀로 서기');
  }
};
