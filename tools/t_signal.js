// 1화 같은 세 적. 예약과 적을 짚는 순서, 표적 바꾸기, 취소, 가로로 돌린 화면의 터치까지.
'use strict';
module.exports = async function (p, shot, L) {
  const ev = (f,a) => p.evaluate(f,a), A = L.assert, wait = L.sleep;
  const skill = '#acts [data-sk="mag_ember"]';
  await L.newGame(p, {cls:'mag',hero:'sejong'});
  await L.closeAll(p);
  await ev(() => {
    const g=DS.G,s=g.save;
    s.opt.hunt=false; s.opt.cine='off';
    DS.startScenario(DS.scn(1)); g.pause=true;
  });
  await wait(1600); await L.closeAll(p);
  await ev(() => {
    const g=DS.G,s=g.sim,u=s.byId[g.sel];
    for (let y=Math.floor(s.h/2);y<s.h-5;y++) for (let x=4;x<s.w-5;x++) {
      if ([[0,0],[2,0],[3,0],[3,-1],[3,1],[4,0],[4,-1],[4,1],[-2,0],[-2,1]].every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))) {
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
      u.order=null; u.busy=0; u.casting=null; u.auto=true;u.rsv=null;u.rsvU=false;u.footT=0; u.gauge=100; u.mp=u.mmp; u.cd={mag_ember:3};
      s.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));
      g.view.snap=true; g.view.tgt=null; DS.renderActs();
    },loc);
    await wait(420);
  };
  const xy = (dx,dy) => ev(([dx,dy])=>{
    const g=DS.G,u=g.sim.byId[g.sel],r=g.view.cv.getBoundingClientRect(),q=g.view.screenOf(u.x+dx,u.y+dy);
    return DS.upright.toScreen(Math.round(r.left+q.x),Math.round(r.top+q.y));
  },[dx,dy]);
  const tile = async (dx,dy) => { await p.touchscreen.tap(...await xy(dx,dy)); await wait(230); };
  const size=p.viewportSize(), angle=+process.env.TURN||0;
  const reserve=async()=>{await p.locator(skill).tap();await wait(440);};
  async function match(n,side) {
    const m=await ev(()=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],o=u.order,q=g.view.signalLast;
      return {v:o?.tid,r:u.rsv,show:q?.order===o?q?.plan?.ids:null,hp:s.live('enemy').slice(0,3).map(v=>v.id)};
    });
    A(m.r==='mag_ember'&&m.v===m.hp[side]&&m.show?.includes(m.v)&&m.show.length===n,'화면에 겨눈 적과 함께 맞는 수 '+JSON.stringify(m));
  }
  async function use(expected){
    const r=await ev(()=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],o=u.order,mp=u.mp;
      const foes=s.live('enemy').slice(0,3);
      s.drain();
      u.cd.mag_ember=.04;
      s.units.forEach(v=>{if(v!==u)v.busy=3;});
      s.tick(.05);s.seqFlush();
      const events=s.drain(),k=events.find(e=>e.t==='skill'&&e.sk==='mag_ember');
      const ids=events.filter(e=>e.t==='hit').map(e=>e.id);
      if(!k)throw Error('첫 차례에 불씨를 쓰지 않았다');
      return {hits:foes.map(v=>Number(ids.includes(v.id))).join(''),used:events.filter(e=>e.t==='rsvCast').length,
        kept:o===u.order,spent:Math.round(mp-u.mp),cost:DS.skMpU(u,DS.SKILLS.mag_ember),clear:!u.rsv};
    });
    A(r.hits===expected&&r.used===1&&r.kept&&r.spent===r.cost&&r.clear,'발동 '+JSON.stringify(r));
  }
  const line=[[2,0],[3,-1],[-2,0]];
  await set(line);await tile(2,0);await reserve();
  A(await ev(()=>{const e=document.querySelector('#infoText');return e.scrollWidth<=e.clientWidth+1;}),'작은 화면에서도 안내 한 줄');
  await match(2,0);await shot('pair');await use('110');
  if(angle){
    await p.setViewportSize({width:size.height,height:size.width});await ev(a=>DS.upright.fake(a),angle);await wait(750);
    A(await ev(a=>DS.upright.on()===a,angle),'가로에서도 세로 유지');
  }
  await set(line);await reserve();await tile(-2,0);
  await match(1,2);await shot('one');await use('001');
  await set(line);await tile(-2,0);await reserve();await tile(2,0);
  await match(2,0);await reserve();
  A(await ev(()=>{const g=DS.G,s=g.sim,u=s.byId[g.sel];return !u.rsv&&u.order?.tid===s.live('enemy')[0].id;}),'예약만 취소');
  if(angle){
    await p.setViewportSize(size);await ev(()=>DS.upright.fake(0));await wait(700);
  }
  await set(line);await reserve();await tile(2,0);await match(2,0);
  // 짚은 적이 옆의 무리를 떠나면 찍어 뒀던 빈 땅에 던지지 않는다.
  await ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel],v=s.byId[u.order.tid];
    s.moveTo(v,u.x-2,u.y+1);g.view.vu[v.id]=g.view.mkVu(v,true);
  });
  await wait(400);await match(2,0);await shot('follow');await use('101');
};
