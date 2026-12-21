// 불비 아래에서 직접 누른 한 걸음만 실행하는지 확인한다.
module.exports = async function (p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'가람'});
  await L.edit(p,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off';
  });
  await p.evaluate(function () {
    DS.ui.closeAll(); DS.startScenario(DS.scn(3)); DS.G.pause=true;
  });
  await L.sleep(1100); await L.closeAll(p);
  var key='#sideStep:not([hidden])';
  var before=await p.evaluate(function () {
    var G=DS.G,s=G.sim,u=s.byId[G.sel],foe=s.units.find(function (v) { return v.side==='enemy'; });
    s.cast(foe,'bb_meteor',null,true); s.reDanger();
    var a=DS.sidePlan(s,u);
    return {x:u.x,y:u.y,t:s.t,g:u.gauge,path:a && a.path,tx:a && a.x,ty:a && a.y};
  });
  L.assert(before.path && before.path.length===1,'불비 옆 칸 '+JSON.stringify(before));
  await p.waitForSelector(key,{timeout:5000});
  var checks=await p.evaluate(function () {
    var G=DS.G,s=G.sim,u=s.byId[G.sel],out=[],a=DS.sidePlan(s,u),j=a.path[0],z=s.dz.ally;
    function check(pass,k) { if (!pass) out.push(k); }
    function plan() { return DS.sidePlan(s,u); }
    check(!u.order,'미리 보기');
    var prev=s.occ[j],order=u.order,zone=G.zone,mode=s.mode;
    s.occ[j]=s.units[0]; document.getElementById('sideStep').click();
    check(u.order===order && (!plan() || plan().path.indexOf(j)<0),'누르기 직전 길이 막힘'); s.occ[j]=prev;
    s.mode='zone'; G.zone={pois:[{t:'exit',tiles:[[a.x,a.y]]}]};
    check(!plan() || plan().path.indexOf(j)<0,'출구'); G.zone=zone; s.mode=mode;
    s.expRound=1; check(!plan(),'원정'); delete s.expRound;
    s.mode='duel'; check(!plan(),'결투'); s.mode=mode;
    G.aim={}; check(!plan(),'조준'); G.aim=null;
    u.casting=true; check(!plan(),'시전'); u.casting=false;
    u.order={t:'skill'}; check(!plan(),'기술 예약'); u.order=order;
    var o={t:'move',evade:true,x:a.x,y:a.y,path:a.path.slice()};
    u.order=o; z[j]=1; s.runOrder(u); check(!u.order,'도착할 칸도 위험해짐');
    s.reDanger(); u.order=o; s.occ[j]=s.units[0]; s.runOrder(u); check(!u.order,'명령 뒤에 길이 막힘'); s.occ[j]=prev;
    var h=u.y*s.w+u.x;
    [h-1,h+1,h-s.w,h+s.w].forEach(function (k) { z[k]=1; });
    var b=plan();
    check(b && b.path.length===2 && z[b.path[0]] && !z[b.path[1]],'여러 칸에 걸친 위험');
    z.fill(1); check(!plan(),'갈 곳이 없음'); s.reDanger();
    u.order=order;
    return out;
  });
  L.assert(!checks.length,JSON.stringify(checks));
  await p.waitForSelector(key,{timeout:5000});
  async function layout() {
    var size=await p.evaluate(function () {
      var b=document.getElementById('sideStep'),r=b.getBoundingClientRect(),c=document.getElementById('selCtx').getBoundingClientRect();
      var w=document.querySelector('#info .tick').getBoundingClientRect(), acts=document.getElementById('acts').getBoundingClientRect();
      return [r.width,r.height,r.left>=c.right-1 && r.right<=w.left+1,b.scrollWidth<=b.clientWidth+1,
        !acts.width || r.bottom<=acts.top+1,document.elementFromPoint(r.x+r.width/2,r.y+4).closest('button')===b];
    });
    L.assert(size[0]>=44 && size[1]>=44 && size.slice(2).every(Boolean),'누를 자리 '+JSON.stringify(size));
  }
  await layout(); await shot('warning');
  await p.evaluate(function () {
    var G=DS.G; G.beatT=performance.now()+20000; G.pause=false; G.sim.hunt=true; G.sim.byId[G.sel].auto=true; DS.battleHud();
  });
  await L.sleep(400); await layout(); await shot('auto');
  await p.evaluate(function () {
    var G=DS.G; G.pause=true; G.sim.hunt=false; G.sim.byId[G.sel].auto=false; DS.battleHud();
  });
  await p.tap(key);
  var after=await p.evaluate(function () {
    var G=DS.G,s=G.sim,u=s.byId[G.sel],o=u.order;
    return {x:u.x,y:u.y,t:s.t,g:u.gauge,path:o && o.path,tx:o && o.x,ty:o && o.y,pause:G.pause};
  });
  L.assert(after.pause,'직접 멈춘 채로 이동 예약'); delete after.pause;
  L.assert(JSON.stringify(after)===JSON.stringify(before),'게이지와 전투 시각 유지 '+JSON.stringify(after));
  var result=await p.evaluate(function () {
    var G=DS.G,s=G.sim,u=s.byId[G.sel];
    // 처음 맞닥뜨리기 전에는 걸음이 공짜다. 적이 다가온 싸움처럼 한 걸음에 게이지가 들도록 한다.
    var x=u.x,y=u.y,o=u.order,combat=s.combat,range=DS.BAL.engR;
    s.combat=true; DS.BAL.engR=0; u.gauge=0;
    var cost=s.stepCost(u,o.path[0]);
    s.runOrder(u);
    var wait=cost>0 && u.order===o && o.path.length===1 && u.x===x && u.y===y && u.gauge===0;
    DS.BAL.engR=range; s.combat=combat; u.gauge=100; G.beatT=0; G.beatArm=false; G.pause=false;
    return wait;
  });
  L.assert(result,'게이지 부족 시 대기');
  await p.waitForFunction(function (b) {
    var G=DS.G,s=G.sim,u=s.byId[G.sel];
    return u.x===b.tx && u.y===b.ty && !s.dz.ally[u.y*s.w+u.x] && document.getElementById('sideStep').hidden;
  },before,{timeout:5000});
  await shot('moved');
};
