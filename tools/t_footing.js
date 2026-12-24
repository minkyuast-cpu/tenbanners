// 같은 1화에서 적을 한 번 짚는다. 평지의 두 각도, 5화 고지, 전장의 필름을 휴대폰으로 확인한다.
'use strict';
module.exports=async function(page,shot,L) {
  const ev=(fn,arg)=>page.evaluate(fn,arg), A=L.assert, wait=L.sleep;
  const start=async inf=>{
    await L.newGame(page,inf?{cls:'inf',hero:'kimyusin'}:{cls:'arc',hero:'jumong'});
    await L.closeAll(page);
    await ev(inf=>{
      const g=DS.G,s=g.save;
      if(inf)DS.houseOpen(s,'mag',null,3);
      s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;
      DS.mercTidy(s);s.chars[s.hero].ps.L=15;
      for(let n=1;n<=5;n++)s.cleared[n]=1;
      DS.pSync(s);DS.rebuildParty();
    },inf);
  };
  const set=async k=>{
    await ev(k=>{
      const g=DS.G,s=g.save,inf=k==='cover'||k==='lone', hill=k==='hill';
      DS.ui.closeAll();
      if(inf)s.chars[s.hero].a=k==='cover'?'heavy.bargan':'heavy.wall';
      else s.chars[s.hero].w=hill||k==='plain'?'bow.A':'bow.pierce';
      DS.startScenario(DS.scn(hill?5:1));g.pause=true;
      const m=g.sim,u=m.byId['c'+s.hero],v=m.live('enemy');
      const put=(a,x,y)=>{if(m.occ[y*m.w+x])throw Error('시험 자리 겹침');m.moveTo(a,x,y);};
      put(u,...(hill?[9,17]:[3,16]));
      if(inf)put(m.cmds()[1],3,14);
      put(v[0],...(hill?[11,13]:inf?[4,15]:[5,13]));
      if(!hill&&!inf)put(v[1],6,13);
      v.forEach(a=>{a.hp=a.mhp=50000;});
      u.gauge=100;u.busy=0;u.auto=false;m.combat=true;
      g.sel=g.view.focus=g.view.sel=u.id;
      m.units.forEach(a=>g.view.vu[a.id]=g.view.mkVu(a,true));
      g.view.snap=true;g.view.tgt=null;DS.renderActs();
      m.t=3;DS.reelFrame(m,m.drain());
    },k);
    await wait(1140);
  };
  const tap=async i=>{
    const get=()=>ev(i=>{
      const g=DS.G,v=g.view,a=g.sim.live('enemy')[i],r=v.cv.getBoundingClientRect(),p=v.screenOf(a.x,a.y);
      const x=p.x+r.left,y=p.y+r.top;
      return {x,y,id:a.id,ok:document.elementFromPoint(x,y)===v.cv};
    },i);
    let b=await get();
    if(!b.ok){
      await ev(i=>{const g=DS.G,v=g.view,a=g.sim.live('enemy')[i],u=g.sim.byId[g.sel];v.pan.y=(a.y-u.y)*16;v.snap=true;},i);
      await wait(510);b=await get();
    }
    A(b.ok,'적이 손에 닿는다 '+JSON.stringify(b));
    await page.touchscreen.tap(b.x,b.y);await wait(360);
    return ev(id=>{
      const g=DS.G,m=g.sim,u=m.byId[g.sel],o=u.order;
      if(!o||!o.footing||o.tid!==id||g.view.tgt!==id||!g.pause||u.gauge!==100)return '명령 없음';
      return DS.footPlan(m,u,m.byId[id])?.k||'plain';
    },b.id);
  };
  const fire=()=>ev(()=>{
    const g=DS.G,m=g.sim,u=m.byId[g.sel], at=m.ev.length, path=[];
    for(let i=0;i<4;i++){
      u.gauge=100;u.busy=0;m.runOrder(u);m.t+=.3;
      path.push([u.x,u.y,Math.round((100-u.gauge)*10)/10]);
      if(m.ev.slice(at).some(e=>e.t==='atk'))break;
    }
    const hits=m.ev.slice(at).filter(e=>e.t==='hit');
    return {path,hits:hits.map(e=>e.v),k:hits[0]?.foot?.k||'plain',extra:hits[0]?.foot?.extra,alone:m.alone(u)};
  });
  await start(false);
  for(const k of ['plain','hill','pierce']){
    await set(k);
    if(k==='pierce'){
      A(await tap(1)==='plain','뒤쪽을 먼저 겨누면 앞 적을 관통하지 않는다');
      await wait(300);
    }
    const choice=await tap(0);
    A(choice===k,'정지 중의 예상 '+k+' → '+choice);
    if(k==='pierce')A(await ev(()=>{
      const g=DS.G,v=g.view,r=v.cv.getBoundingClientRect(),box=document.querySelector('#msn');
      if(innerHeight>460||!box||box.hidden)return true;
      const target=g.sim.byId[v.tgt],pt=v.screenOf(target.x,target.y),a=box.getBoundingClientRect();
      return a.right<r.left+pt.x-7*v.k || a.bottom<r.top+pt.y-7*v.k;
    }),'훈수와 앞 적은 겹치지 않는다');
    await shot(k);
    const r=await fire(),step=k==='hill'?[10,17,19.2]:k==='pierce'?[3,15,12]:[4,16,12];
    A(r.path.length===2 && r.path[0].join()===step.join() && r.path[1][2]===40 && r.k===k &&
      (k==='pierce'?r.extra===r.hits[1]&&r.extra===Math.round(r.hits[0]*.6):r.hits.length===1||(r.hits.length===2&&r.hits[1]<r.hits[0])),'한 걸음과 실제 피해 '+JSON.stringify(r));      // 5.54.0 부터 2단 고유기가 기본 공격에 작은 뒤따름 타격을 붙일 수 있다 (화살은 여전히 한 발)
    await wait(430);
  }
  A(await ev(()=>DS.G.view.footLast?.hit.foot.k==='pierce'),'관통 확인');await shot('double');
  await ev(()=>{
    const m=DS.G.sim;m.t+=.9;DS.reelFrame(m,m.drain());
    DS.reelFinish(document.createElement('div'),m,false);DS.reelOpen();
  });
  await wait(480);
  A(await ev(()=>{
    const el=document.querySelector('.reel [data-shot]');
    return el&&el.innerText.includes('한 발에 둘')&&el.innerText.includes('+')&&el.scrollWidth<=el.clientWidth+1;
  }),'필름에 남은 두 명의 피해');await shot('film');
  await ev(()=>localStorage.clear());await page.reload();await page.waitForSelector('#btnNew');
  await start(true);
  for(const k of ['cover','lone']){
    await set(k);
    A(await tap(0)===k,'같은 적과 동료, 방어구 '+k);await shot(k);
    const r=await fire();
    A(r.k===k&&r.path.length===2&&r.path[0].join()===(k==='lone'?'4,16,12':'3,15,12')&&r.alone===(k==='lone'),'자리와 장비 효과 '+JSON.stringify(r));
  }
};
