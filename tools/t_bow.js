// 실전의 같은 자리에서 필살기만 누른 경우와 먼저 적을 찍은 경우를 비교한다.
'use strict';
module.exports = async function(page,shot,L) {
  const ev=f=>page.evaluate(f), A=L.assert, ult='#acts .act.ult';
  const tap=async sel=>{await page.locator(sel).first().tap({timeout:14000});await L.sleep(350);};
  await L.newGame(page,{name:'한가람',cls:'arc'});
  await L.closeAll(page);
  await ev(()=>DS.wiDexOpen('jumong'));
  await page.waitForSelector('.widet .wi-ride');
  A(await ev(()=>{
    const p=document.querySelector('.widet .wi-ride');
    return /빈 줄/.test(p.innerText) && p.scrollWidth<=p.clientWidth+1 && !!document.querySelector('[data-show-wi=jumong]');
  }), '만나기 전 주몽의 조준 요령과 기술 구경');
  await L.closeAll(page);
  // 같은 시나리오를 멈춘 채 적만 옮긴다. 매번 실제 명령과 피해 사건을 모두 확인한다.
  await ev(()=>{
    const g=DS.G,s=g.save;
    s.chars[s.hero].ps.L=60; DS.pSync(s); s.cleared[1]=1; s.opt.cine='off'; s.opt.hunt=false;
    DS.startScenario(DS.scn(1)); g.pause=true;
    const sim=g.sim,u=sim.byId['c'+s.hero];
    let spot;
    for(let y=3;y<sim.h-3 && !spot;y++) for(let x=2;x<sim.w-4;x++) {
      let ok=true;
      for(let i=-1;i<=3;i++)for(let j=-2;j<=2;j++)if(!sim.pass('foot',x+i,y+j)||sim.occ[(y+j)*sim.w+x+i])ok=false;
      if(ok){spot=[x,y];break;}
    }
    if(!spot)throw Error('궁병 시험 자리 없음');
    sim.moveTo(u,...spot);
    g.sel=g.view.focus=g.view.sel=u.id;
    sim.live('enemy').forEach(v=>{v.hp=v.mhp=1000000;});
  });
  await L.sleep(3000);
  const set=async(id,loc)=>{
    await page.evaluate(({id,loc})=>{
      const g=DS.G,sim=g.sim,u=DS.ultU(),foes=sim.live('enemy');
      foes.forEach((v,i)=>{
        v.aggro=i<loc.length; v.veil=!v.aggro; v.role='mon'; delete v.st.mark;
      });
      loc.forEach(([dx,dy,tag],i)=>{
        const f=foes[i];
        sim.moveTo(f,u.x+dx,u.y+dy);
        if(tag==='mark') f.st.mark={t:10,p:20};
        if(tag==='boss') f.role='boss';
      });
      u.order=null; u.casting=null; u.busy=0; u.uc=u.gauge=100; u.ult=id; u.auto=false; u.cd={};
      sim.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));
      g.view.snap=true; g.view.tgt=null; DS.renderActs();
    },{id,loc});
    await L.sleep(480);
  };
  const preview=async()=>ev(()=>{
    const g=DS.G,ids=g.sim.live('enemy').map(e=>e.id);
    return (g.view.bow||[]).map(id=>ids.indexOf(id)).sort().join(',');
  });
  const pick=async index=>{
    const pos=await page.evaluate(i=>{
      const g=DS.G,v=g.view,e=g.sim.live('enemy')[i],r=v.cv.getBoundingClientRect(),p=v.screenOf(e.x,e.y);
      return {x:p.x+r.left,y:p.y+r.top,id:e.id};
    },index);
    await page.touchscreen.tap(pos.x,pos.y);
    await page.waitForFunction(id=>DS.ultU().order?.tid===id,pos.id,{timeout:5500});
    await L.sleep(380);
  };
  const fire=async(want,msg)=>{
    A(await preview()===want,msg+' 예고 '+want);
    await tap(ult);
    const r=await ev(()=>{
      const sim=DS.G.sim,u=DS.ultU(),o=u.order;
      if(!o || o.t!=='skill')return null;
      const n=u.ultN||0, start=sim.ev.length, ids=sim.live('enemy').map(v=>v.id);
      sim.runOrder(u);const spent=u.uc;sim.seqFlush();
      const log=sim.ev.slice(start), hits=log.filter(e=>e.t==='hit' && e.v>0).map(e=>ids.indexOf(e.id));
      return {hit:[...new Set(hits)].sort().join(','),count:u.ultN-n,spent,uc:u.uc,x:o.x-u.x,y:o.y-u.y,
        weak:log.some(e=>e.t==='weak'&&e.k==='mark')};
    });
    A(r && r.count===1 && r.uc<100 && r.hit===want,msg+' 실제 피해 '+JSON.stringify(r));
    return r;
  };
  await set('u_oneshot',[[1,0],[3,0]]);
  await fire('1','바로 옆 적을 건너뛰고 뒤의 적');
  const marks=[[2,0,'boss'],[3,0,'mark']];
  await set('u_oneshot',marks);
  A((await fire('1','표식에 맞물린 한 발')).weak,'표식의 기존 추가 피해 발동');
  await set('u_oneshot',marks);
  await pick(0);
  await shot('pick');
  A(!(await fire('0','표식 대신 직접 찍은 보스')).weak,'찍은 적에게만 명중');
  await set('w_jumong',[[1,1],[2,-1]]);
  await tap(ult);
  A(await ev(()=> !DS.ultU().order && DS.ultU().uc===100),'대각선뿐이면 헛쏘지 않는다');
  await shot('empty');
  await ev(()=>{DS.ultU().auto=true;});
  await tap(ult);
  A(await ev(()=>DS.ultU().rsvU),'자동은 기존 예약');
  await tap(ult);
  A(await ev(()=>!DS.ultU().rsvU),'한 번 더 눌러 예약 취소');
  await set('ux_oneshot',marks);
  A((await fire('1','8단 일격필살')).weak,'윗길도 표식 우선');
  const lines=[[2,0],[3,0],[0,1]];
  await set('w_jumong',lines);
  await fire('0,1','주몽이 두 명을 관통');
  await set('w_jumong',lines);
  await pick(2);
  await fire('2','같은 자리에서 한 명뿐인 세로줄을 직접 지정');
  await set('w_jumong_x',lines);
  await pick(2);
  await fire('2','각성 후에도 찍은 세로줄 우선');
  await set('u_deluge',[[2,-2],[2,2],[3,0]]);
  await shot('gap');
  const rain=await fire('0,1,2','세 적 사이의 빈터에 폭우');
  A(rain.x===2 && rain.y===0,'사거리 안의 유일한 세 명 자리');
  await set('ux_deluge',[[2,-2],[2,2],[3,0]]);
  await fire('0,1,2','8단 하늘 가르는 비');
  await page.waitForFunction(()=>!DS.G.view.bow,null,{timeout:5000});
  A(await ev(()=>{
    const g=DS.G,u=DS.ultU(),sim=g.sim,v=sim.live('enemy')[0];
    sim.unplace(v); v.fw=v.fh=2; sim.place(v); v.role='boss';
    const p=DS.bowPlan(sim,u,DS.SKILLS.w_jangyeongsil_x);
    return p.ids.length===3 && new Set(p.ids).size===3 && !DS.bowPlan(sim,u,DS.SKILLS.w_lubu) &&
      !DS.bowPlan(sim,{...u,arena:true},DS.SKILLS.u_deluge);
  }),'큰 보스는 한 번만 세고 기병과 결투는 그대로');
};
