// 보스의 체력과 맞선 뒤의 기술. 작은 화면에서도 물러날 자리를 남겨 둔다.
module.exports = async function (page,shot,L) {
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.edit(page,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off'; s.opt.fxq='full';
  });
  async function check(field) {
    var log = await page.evaluate(function (field) {
      var b=document.querySelector('#boss'), back=document.querySelector(field ? '#fbFlee' : '#quest.retreat');
      var bar=b.querySelector('.bbar'), chip=bar.querySelector('.bmChip'), label=b.querySelector('.bmHp');
      var button=back.getBoundingClientRect(), name=b.querySelector('b'), move=b.querySelector('.bmMove'), time=b.querySelector('.bmTime');
      var ok=[name,move,time,label,bar].every(function (e) {
        var r=e.getBoundingClientRect();
        return r.width>0 && r.right<=button.left && e.scrollWidth<=e.clientWidth+1;
      });
      return {field:field,h:b.offsetHeight,ok:ok,chip:chip.style.width,name:name.textContent,move:move.textContent,time:time.textContent,hp:label.textContent};
    },field);
    L.assert(log.ok && log.h===44 && log.hp==='72%' && log.move==='바위 던지기' && log.time.trim()==='1.6초' && log.chip==='100%', JSON.stringify(log));
    await shot(field ? 'field' : 'cast');
  }
  async function damage() {
    await page.evaluate(function () {
      var G=DS.G,sim=G.sim,b=sim.byId[G.bossId];
      G.pause=true; b.hp=b.mhp*0.72;
      G.bcast={tid:1,name:DS.SKILLS.b_boulder.name,dur:2.2,t0:sim.t-0.6};
    });
    await L.sleep(400);
  }
  await page.evaluate(function () {
    var G=DS.G;
    DS.ui.closeAll(); DS.startScenario(DS.scn(3)); G.pause=true;
    DS.showBoss(G.sim.units.filter(function (u) { return u.role==='boss'; })[0]);
  });
  await L.sleep(950); await L.closeAll(page);
  await damage(); await check(false);
  var state = await page.evaluate(function () {
    var G=DS.G,sim=G.sim,b=sim.byId[G.bossId],chip=document.querySelector('#boss .bmChip');
    var a=[];
    function sample() { DS.bossMeter(); a.push(parseFloat(chip.style.width)); }
    sim.t+=0.4; sample(); sample();
    sim.t+=0.3; sample();
    b.hp=b.mhp*0.8; sample();
    G.save.opt.fxq='lite'; b.hp=b.mhp*0.6; sample(); G.save.opt.fxq='full';
    return a;
  });
  L.assert(JSON.stringify(state)==='[86,86,72,80,60]', 'damage fades on battle clock, pause, healing, lite '+JSON.stringify(state));
  await page.evaluate(function () {
    DS.G.pause=false; DS.ui.closeAll(); DS.G.quiet=true; DS.playQ.length=0; DS.enterZone('dawn',null);
  });
  await L.sleep(1400); await L.skipStory(page,4); await L.closeAll(page);
  await page.evaluate(function () {
    var G=DS.G,sim=G.sim;
    DS.fieldForce('boss'); var B=sim.fld.boss;
    DS.fieldTeleport(sim,B.u.x+6,B.u.y); G.view.snap=true;
  });
  await page.waitForSelector('#fbGo',{timeout:7500}); await L.sleep(650);
  await page.evaluate(function () { document.getElementById('fbGo').click(); DS.G.pause=true; });
  await L.sleep(450); await damage(); await check(true);
};
