// 실제 막힌 화살을 멈춰 놓고 꼬리와 방패의 순서, 자리에 따른 표시, 전투 상태를 살핀다.
module.exports = async function (page,shot,L) {
  await L.newGame(page,{cls:'arc',name:'가람'});
  await L.edit(page,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off';
  });
  await page.evaluate(function () {
    DS.HITFX.off=true;      // 여기서는 무게와 방패, 옛 꼬리만 본다. 사람마다의 평타는 t_hitfx.js 가 본다.
    DS.ui.closeAll(); DS.startScenario(DS.scn(1)); DS.G.pause=true;
  });
  await L.sleep(900); await L.closeAll(page);
  await page.evaluate(function () {
    var G=DS.G, v=G.view, sim=G.sim, a=sim.byId[G.sel], b=sim.units.find(function (u) { return u.side==='enemy' && !u.big; });
    // 화면을 저장하는 동안 기기가 늦어져도 같은 지점의 그림을 비교한다.
    DS.fxFreeze=true; v.lowFx=false; v.lite=false; v.ema=0.01;
    v.still=v.frame; v.frame=function () {};
    function place(u,x,y) { sim.moveTo(u,x,y); v.vu[u.id]=v.mkVu(u,true); }
    var x=Math.floor(sim.w/2), y=Math.floor(sim.h/2);
    place(a,x-2,y); place(b,x+2,y); a.gauge=100; b.buffs.shd={p:9999,t:5};
    sim.ev.length=0; sim.attack(a,b);
    var evs=sim.ev.splice(0);
    if (!evs.some(function(e) { return e.t==='shd'; })) throw Error(JSON.stringify(evs));
    v.handle(evs);
    if (!v.strokeFx || v.strokeFx.length!==2) throw Error('기본 공격 '+JSON.stringify([evs,v.calmN,v.lite,v.lowFx,DS.ART]));
    v.vu[a.id].lunge.t=0.33;
    v.drawFx(v.g,0.073/v.spdV);
    v.still(0,[]);
  });
  await shot('arrow');
  var results=await page.evaluate(function () {
    var G=DS.G,v=G.view,s=G.sim,a=s.byId[G.sel],b=v.strokeFx[1].owner.u,list=v.strokeFx,g=v.g;
    var checks=[], images=[], draw=g.drawImage, rand=s.rand, taken=0;
    function check(label,pass) { checks.push([label,!!pass]); }
    function state() { return JSON.stringify([s.t,a.hp,a.x,a.y,a.gauge,b.hp,b.buffs.shd.p,b.x,b.y]); }
    function frame(dt) { images=[]; v.drawFx(g,dt/v.spdV); return images; }
    s.rand=function () { taken++; return rand.apply(s,arguments); };
    g.drawImage=function (cv) {
      if (arguments.length===5 && (cv.width===96 && cv.height===32 || cv.width===40 && cv.height===72)) images.push(cv);
      return draw.apply(this,arguments);
    };
    try {
      var snap=state(), tail=frame(0)[0];
      check('활',tail && tail.width===96 && images.length===1);
      check('멈춤',frame(0)[0]===tail);
      var idx=a.y*s.w+a.x+2;
      s.dz.ally[idx]=1; check('예고',frame(0).length===0); s.dz.ally[idx]=0;
      check('방패',frame(0.035).length===1 && images[0].width===40 && list.length===1);
      var u=v.vu[a.id], old=u.skp, l=u.lunge;
      v.drawUnit(g,u);
      check('활 반동',u.skp===old && l.grip.ox < -4*Math.sin(l.t*Math.PI));
      check('그림만',state()===snap && taken===0);
    } finally { g.drawImage=draw; s.rand=rand; }
    v.still(0,[]);
    return checks;
  });
  L.assert(results.every(function (r) { return r[1]; }),JSON.stringify(results));
  await shot('guard');
  var log=await page.evaluate(function () {
    var v=DS.G.view, s=v.sim, a=s.byId[v.sel], b=v.strokeFx[0].owner.u, u=v.vu[a.id], list=v.strokeFx, checks=[];
    function attack(k) { v.handle1({t:'atk',id:a.id,kind:k,tid:b.id,tx:b.x,ty:b.y},s); }
    function check(label,pass) { checks.push([label,!!pass]); }
    v.drawFx(v.g,0.25); check('끝',!list.length);
    attack('thrust'); u.lunge.t=0.28; v.drawUnit(v.g,u); check('찌르기',u.lunge.grip.ox>1);
    attack('slash'); u.lunge.t=0.32; v.drawUnit(v.g,u); check('베기',u.lunge.grip.ox>0);
    var dx=u.lunge.grip.ox;
    v.handle1({t:'hit',id:b.id,by:a.id,v:12,crit:true,type:'phys'},s); v.drawUnit(v.g,u);
    check('치명타',u.lunge.grip.ox>dx);
    attack('slash'); v.handle1({t:'shd',id:b.id,v:2,end:true},s); check('막이 깨짐',!list.length);
    for (var i=0; i<12; i++) attack('bolt');
    check('한도',list.length===4 && list[0].kind==='bolt');
    ['calmN','lite','lowFx'].forEach(function (key) {
      v[key]=true; v.drawFx(v.g,0); attack('arrow');
      check(key,!list.length && !u.lunge.weapon); v[key]=false;
    });
    attack('arrow'); v.vu[a.id]=v.mkVu(a,true); v.drawFx(v.g,0);
    check('장면 전환',!list.length); DS.fxFreeze=false; v.frame=v.still; delete v.still;
    return checks;
  });
  L.assert(log.every(function (r) { return r[1]; }),JSON.stringify(log));
};
