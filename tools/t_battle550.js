// 실제 기술이 예고된 칸과 시계를 견준다. 그림을 여러 번 그려도 전투 시계는 움직이지 않는다.
module.exports = async function (page,shot,L) {
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.edit(page,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off';
  });
  await page.evaluate(function () {
    var G=DS.G;
    DS.ui.closeAll(); DS.startScenario(DS.scn(3)); G.pause=true;
  });
  await L.sleep(900); await L.closeAll(page);
  var log=await page.evaluate(function () {
    var G=DS.G, v=G.view, sim=G.sim, hero=sim.byId[G.sel], foe=sim.units.filter(function (u) { return u.side==='enemy'; })[0];
    var dial=v.dangerDial, out=[], seen;
    function test(label,frac,soon) {
      seen=[];
      var before=JSON.stringify([sim.t,sim.tele[0].t,hero.hp,hero.x,hero.y]);
      v.drawFx(v.g,0);
      var after=JSON.stringify([sim.t,sim.tele[0].t,hero.hp,hero.x,hero.y]);
      out.push({k:label,seen:seen,ok:before===after && (frac===null ? !seen.length :
        seen.length===1 && Math.abs(seen[0][0]-frac)<0.001 && seen[0][1]===soon)});
    }
    v.dangerDial=function (g,vv,f,s) {
      if (vv.u===hero) seen.push([f,s]);
      return dial.apply(this,arguments);
    };
    try {
      sim.cast(foe,'bb_meteor',null,true);
      var p=sim.tele[0]; p.t=p.dur*0.75;
      test('시전',0.75,false); test('멈춤',0.75,false);
      var q={u:foe,side:'enemy',dz:true,d0:0.9,at:[0.1],t:0.8,tiles:[[hero.x,hero.y]]};
      sim.sq.push(q); sim.reDanger(); test('먼저 떨어지는 낙하',0.2,true);
      q.side='ally'; test('아군은 제외',0.75,false);
      sim.sq.pop(); sim.reDanger();
      hero.x+=1; test('칸 벗어남',null); hero.x-=1;
      hero.dead=true; test('쓰러짐',null); hero.dead=false;
      sim.expRound=1; test('원정은 제외',null); delete sim.expRound;
      sim.mode='zone'; test('들판',0.75,false); sim.mode='scn';
      p.t=p.dur*0.15; test('마지막 반초',0.15,true);
      p.t=p.dur*0.65;
    } finally { v.dangerDial=dial; }
    return out;
  });
  log.forEach(function (r) { L.assert(r.ok,JSON.stringify(r)); });
  await L.sleep(400); await shot('warning');
  await page.evaluate(function () { DS.G.sim.tele[0].t=0.25; DS.setLux(false); });
  await L.sleep(400); await shot('soon');
};
