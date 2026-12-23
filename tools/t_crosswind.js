// 같은 세 명을 놓고 터치와 끌기, 조준 중 이동과 발동 직전 이동을 따로 확인한다.
'use strict';
module.exports = async function (p, shot, L) {
  const ev = (f,a) => p.evaluate(f,a), A = L.assert, wait = L.sleep;
  const skill = '#acts [data-sk="mag_ember"]', ult = '#acts [data-sk="w_sejong"]';
  await L.newGame(p, {cls:'mag',hero:'sejong'});
  await L.closeAll(p);
  await ev(()=>DS.wiDexOpen('sejong'));
  await p.waitForSelector('.widet .wi-ride',{timeout:5000});
  A(await ev(()=>{
    const q=document.querySelector('.widet .wi-ride');
    return /점 하나/.test(q.innerText) && q.scrollWidth<=q.clientWidth+1;
  }),'도감의 세종대왕 조준 대사');
  await L.closeAll(p);
  await ev(() => {
    const g=DS.G,s=g.save;
    s.opt.hunt=false; s.opt.cine='off';
    DS.startScenario(DS.scn(1)); g.pause=true;
  });
  await wait(1600); await L.closeAll(p);
  await ev(() => {
    const g=DS.G,s=g.sim,u=s.byId[g.sel];
    for (let y=5;y<s.h-5;y++) for (let x=2;x<s.w-5;x++) {
      if ([[0,0],[2,0],[3,0],[3,-1],[3,1],[4,0],[4,-1],[4,1],[-2,0]].every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))) {
        s.moveTo(u,x,y); return;
      }
    }
    throw Error('조준할 자리가 없다');
  });
  const set = async (loc=[[3,0],[4,-1],[4,1]]) => {
    await ev(loc=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],foes=s.live('enemy');
      foes.forEach((v,i)=>{
        v.aggro=i<loc.length; v.veil=!v.aggro;
        if (v.aggro) { s.moveTo(v,u.x+loc[i][0],u.y+loc[i][1]); v.hp=v.mhp=10000; v.st={}; }
      });
      u.order=null; u.busy=0; u.casting=null; u.auto=false; u.gauge=100; u.mp=u.mmp; u.cd={};
      s.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));
      g.view.snap=true; g.view.tgt=null; DS.renderActs();
    },loc);
    await wait(420);
  };
  const xy = (dx,dy) => ev(([dx,dy])=>{
    const g=DS.G,u=g.sim.byId[g.sel],r=g.view.cv.getBoundingClientRect(),q=g.view.screenOf(u.x+dx,u.y+dy);
    return [Math.round(r.left+q.x),Math.round(r.top+q.y)];
  },[dx,dy]);
  const tile = async (dx,dy) => { await p.touchscreen.tap(...await xy(dx,dy)); await wait(230); };
  const info = () => ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel],a=g.view.aim && g.view.aim.wind,el=document.getElementById('infoText');
    return {aim:!!g.aim,lock:a&&a.mark,n:a&&a.ids.length,x:a&&a.x-u.x,y:a&&a.y-u.y,
      o:u.order,text:el.innerText,fit:el.scrollWidth<=el.clientWidth+1};
  });
  const move = async (dx,dy) => {
    await ev(([dx,dy])=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],v=s.live('enemy')[0];
      s.moveTo(v,u.x+dx,u.y+dy); g.view.vu[v.id]=g.view.mkVu(v,true);
    },[dx,dy]); await wait(300);
  };
  const fire = async (want,why) => {
    const r = await ev(()=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],o=u.order;
      if (!o || o.t!=='skill') return null;
      const e=s.live('enemy'),m=u.mp,n=s.ev.length,cost=DS.skMpU(u,DS.SKILLS[o.id]);
      s.runOrder(u); s.seqFlush();
      const log=s.ev.slice(n),hits=log.filter(t=>t.t==='hit' && t.v>0).map(t=>e.findIndex(v=>v.id===t.id));
      return {cost,spent:m-u.mp,hit:[...new Set(hits)].sort().join(','),used:log.filter(t=>t.t==='skill').length,order:!!u.order};
    });
    A(r && r.hit===want && r.spent===(want?r.cost:0) && r.used===(want?1:0) && !r.order,why+' '+JSON.stringify(r));
  };
  await set();
  await p.tap(skill); await tile(3,0);
  let a=await info();
  A(a.lock && a.n===3 && a.x===4 && a.y===0 && !a.o && a.fit,'세 적 사이의 빈 칸 '+JSON.stringify(a));
  await shot('mark');
  await move(3,-1); a=await info();
  A(a.lock && a.n===2 && a.fit,'움직인 적과 그 옆 한 명 '+JSON.stringify(a));
  await tile(3,0); await fire('0,1','처음 찍은 자리로 확정');
  await set(); await p.tap(skill); await tile(3,0); await move(3,1); await tile(3,1);
  await move(3,0); await fire('0,1,2','옮겨 간 적으로 확정하고 발동 전 다시 모임');
  await set(); await p.tap(skill); await tile(3,-1); await move(3,1); a=await info();
  A(!a.lock && a.n===1 && a.x===3 && a.y===-1 && a.fit,'길목 고정 '+JSON.stringify(a));
  await shot('ground'); await tile(3,-1); await fire('1','빈 땅은 자리를 지킨다');
  await set(); await p.tap(skill); await tile(3,0); await tile(3,0);
  await ev(()=>{DS.G.sim.live('enemy')[0].veil=true;});
  await fire('','표적이 사라지면 마나와 재사용을 아낀다');
  await set();
  const c=await p.context().newCDPSession(p);
  async function finger(type,x,y) {
    await c.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  }
  async function drag() {
    const box=await p.locator(skill).boundingBox(),x=Math.round(box.x+box.width/2),y=Math.round(box.y+box.height/2);
    await finger('touchStart',x,y);await finger('touchMove',x,y-22);
    const pt=await xy(3,0);
    await finger('touchMove',...pt);await wait(260);
    const a=await info();
    A(a.aim && a.n===3 && a.fit && !a.o,'끌어서 세 명 미리 보기 '+JSON.stringify(a));
    return [x,y];
  }
  const back=await drag(); await finger('touchMove',...back); await finger('touchEnd'); await wait(300);
  a=await info(); A(!a.aim&&!a.o,'단추에 돌아와 취소 '+JSON.stringify(a));
  await drag(); await shot('drag'); await finger('touchEnd'); await wait(300);
  await fire('0,1,2','한 번 끌어 세 명을 맞힌다');
  await set();
  await drag(); await move(3,1); await finger('touchEnd'); await wait(250);
  await fire('0,2','손을 멈춘 동안에도 겨눈 적을 놓치지 않는다');
  await set(); await drag(); await finger('touchCancel'); await wait(250);
  a=await info(); A(!a.aim && !a.o,'기기에서 끊긴 손짓은 취소');
  async function edge() {
    const b=await p.locator(skill).boundingBox(),x=Math.round(b.x+b.width/2),y=Math.round(b.y+b.height/2);
    await finger('touchStart',x,y);await finger('touchMove',x,y-22);
    await finger('touchMove',...await xy(4,-1));await wait(300);
    const v=await info();await finger('touchEnd');await wait(250);return v;
  }
  await set([[4,0],[3,-1],[3,0]]);
  a=await edge();
  A(a.lock && a.n===3 && a.x===3 && a.y===0,'끌 때만 한 칸 지난 적 보정 '+JSON.stringify(a));
  await fire('0,1,2','사거리 안쪽으로 옮겨 쏜다');
  await set([[2,0],[-2,0],[3,1]]);
  await edge();a=await info();
  A(!a.aim && !a.o,'바로 옆에 적이 없으면 따라가지 않는다');
  await set();
  await c.detach();
  const checks=await ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel],foes=s.live('enemy'),v=foes[0],r=[];
    const test=(ok,msg)=>{if(!ok)r.push(msg);};
    const plan=id=>DS.windPlan(s,u,DS.SKILLS[id],v);
    const old=s.ev.length,mp=u.mp;
    foes[1].aggro=foes[2].aggro=false;
    test(plan('mag_ember').ids.length===1,'쉬던 무리');
    foes[1].aggro=foes[2].aggro=true;
    const ring=plan('zs_cavinfsha'), cross=plan('zs_arccavpike');
    test(ring && ring.ids.includes(v.id) && DS.fpTile(ring.x,ring.y,v)>=2,'고리 안쪽');
    test(cross && cross.ids.length===1 && cross.x===u.x+3,'십자의 사거리 3칸');
    const longer=plan('uz_arcflypike');
    test(longer && longer.ids.length===3 && longer.x===u.x+4,'십자의 사거리 4칸');
    test(!plan('i_salve')&&!plan('sha_drain'),'다른 대상');
    u.arena=1; test(!plan('mag_ember'),'결투'); delete u.arena;
    s.unplace(v); v.fw=2; v.fh=1; s.place(v);
    const big=plan('mag_ember');
    test(big && big.ids.length===3 && new Set(big.ids).size===3,'큰 몸은 한 번');
    s.unplace(v); delete v.fw;delete v.fh;s.place(v);
    s.moveTo(v,u.x+1,u.y);
    const meteor=plan('mag_meteor');
    test(meteor && DS.fpTile(meteor.x,meteor.y,u)>=2 && meteor.ids.includes(v.id),'가까운 적은 가장자리');
    test(!u.order && u.mp===mp && s.ev.length===old,'미리 보기');
    return r;
  });
  A(!checks.length,'교전 · 큰 몸 · 고리 · 십자 · 최소 거리 · 결투 '+JSON.stringify(checks));
  // 바로 쓰면 여럿, 따로 짚으면 외따로 선 적. 실제 표식과 피해를 확인한다.
  for (const focus of [false,true]) {
    await set([[3,0],[4,-1],[4,1],[-2,0]]);
    await ev(()=>{
      const g=DS.G,u=g.sim.byId[g.sel]; u.ult='w_sejong';u.uc=100; DS.renderActs();
    });
    await wait(450);
    if (focus) await tile(-2,0);
    const n=await p.locator(ult+' .ulab').innerText();
    A(n===(focus?'1명':'3명'),'훈민정음 단추의 예상 '+n);
    await shot(focus?'chosen':'group');
    await p.tap(ult); await wait(220);
    await fire(focus?'3':'0,1,2',focus?'먼저 누른 적':'바로 눌러 무리');
    A(await ev(()=>DS.ultU().uc<100),'필살 게이지 사용');
  }
};
