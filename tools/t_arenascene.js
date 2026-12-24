// 본편 서른 곳에서 보스가 서는 자리와 방어전 깃발을 확인한다.
module.exports=async function (p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'가람'});
  await L.edit(p,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off'; s.opt.fxq='full';
  });
  await L.closeAll(p);
  await L.sleep(2200);
  async function enter(n) {
    await p.evaluate(function (n) {
      DS.ui.closeAll(); DS.startScenario(DS.scn(n)); DS.G.pause=true; DS.G.pendBan=null; DS.G.bcast=null; DS.G.scnSaid=true; DS.G.view.pan.y=-240; DS.G.view.snap=true;
    },n);
    await L.sleep(550); await L.closeAll(p); await shot('banner'+n);
  }
  await enter(3);
  var result=await p.evaluate(function () {
    var G=DS.G, v=G.view, sim=G.sim, scene=G.scn, map=v.map, mh0=v.mh, art=DS.ART, lite=v.lowFx, quality=v.lite, calm=v.calmN;
    var out=[], g=document.createElement('canvas').getContext('2d');
    function paint() { v.drawAmbient(g,0); return v._arenaScene; }
    function skip(k) { v._arenaScene=null; if (paint()) out.push(k); }
    function state() { return JSON.stringify([sim.t,sim.units.map(function (u) { return [u.hp,u.x,u.y]; })]); }
    var before=state();
    try {
      // 기기 속도에 따라 두 값이 함께 켜질 수 있어 따로 검사하고 끝에 되돌린다.
      v.lite=false; v.lowFx=false;
      for (var n=1; n<=32; n++) {
        G.scn=DS.scn(n);
        var b=DS.buildScenario(G.scn,1,'inf');
        v.map={theme:b.theme,rows:b.map,seed:n}; v.mh=b.map.length;      // 5.34.0: 싸움터의 길이는 판마다 다르다 (긴 던전 36칸 · 마지막 싸움 20칸)
        var a=paint();
        if (!a||a.rows!==b.map||paint()!==a) out.push('지도 '+n);
      }
      v.calmN=true;
      if (!paint()||paint()!==a) out.push('멈춤');
      v.calmN=false;
      DS.ART='pixel'; skip('픽셀'); DS.ART=art;
      v.lowFx=true; skip('가볍게'); v.lowFx=false;
      v.lite=true; skip('효과 줄이기'); v.lite=false;
      G.save.opt.fxq='lite'; skip('효과 설정'); G.save.opt.fxq='full';
      G.scn={id:1,pit:1}; skip('갱도');
      G.scn={id:5,gen:true}; skip('샛길');
      G.scn=null; skip('들판');
      if (state()!==before) out.push('전투 상태');
    } finally {
      G.save.opt.fxq='full'; G.scn=scene; v.map=map; v.mh=mh0; DS.ART=art; v.lowFx=lite; v.lite=quality; v.calmN=calm; v._arenaScene=null;
    }
    return out;
  });
  L.assert(!result.length,'본편 32곳과 그림 설정, 전투 상태 '+JSON.stringify(result));
  await enter(1); await enter(17); await enter(26); await enter(30); await enter(31); await enter(32);
};
