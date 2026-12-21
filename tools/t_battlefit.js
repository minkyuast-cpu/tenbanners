// 출전 뒤 효과와 물건이 늘어나도 각 단추와 지휘 판이 제자리를 지켜야 한다.
module.exports = async function (page,shot,L) {
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.edit(page,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.cine='off'; s.chars[s.hero].ps.L=55;
    DS.houseOpenN(s,3,4); DS.pSync(s);
  });
  await page.evaluate(function () {
    DS.G.quiet=true; DS.ui.closeAll(); DS.startScenario(DS.scn(3));
    DS.G.sim.units.forEach(function (u) { u.hp=u.mhp=1e7; });
  });
  await L.sleep(1400); await L.closeAll(page);
  await page.tap('#bHunt');
  var portrait=await page.evaluate(function () { return matchMedia('(orientation: portrait)').matches; });
  if (portrait) await page.waitForSelector('#bWide');
  await page.evaluate(function () {
    var u=DS.G.sim.byId[DS.G.sel];
    u.buffs.def={p:10,t:90}; u.buffs.atk={p:10,t:90};
  });
  await L.sleep(1400);
  async function fit(n) {
    var m=await page.evaluate(function () {
      var info=document.querySelector('#infoText'), bot=document.querySelector('#bot');
      var items=Array.from(bot.querySelectorAll('.act.item')), sys=Array.from(bot.querySelectorAll('#sys > button:not([hidden])'));
      var btn=items.concat(sys), wide=bot.querySelector('#bWide');
      if (!wide.hidden) btn.push(wide);
      return {count:items.length,controls:sys.map(function (e) { return e.id; }).join(','),fx:document.querySelector('#infoFx').clientWidth,
        label:info.textContent,width:info.clientWidth,full:info.scrollHeight<=info.clientHeight+1 && info.scrollWidth<=info.clientWidth+1,
        fits:bot.scrollWidth<=bot.clientWidth+1 && btn.every(function (el) {
          var r=el.getBoundingClientRect();
          var action=sys.indexOf(el)>=0;
          return r.left>=0 && r.right<=innerWidth && r.width>=(action ? 44 : 36) && r.height>=(action ? 44 : 40) && el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        })};
    });
    await shot('items'+n);
    L.assert(m.count===n && m.controls==='bHunt,bPause' && m.fx>0 && m.width>=70 && m.full && m.fits,'controls '+JSON.stringify(m));
  }
  await fit(4);
  await page.evaluate(function () { DS.G.save.items.smoke=DS.G.save.items.camp=2; });
  await page.waitForSelector('.act.item.x4');
  if (portrait) await page.tap('#bWide');
  await L.sleep(350);
  await fit(5);
  await page.evaluate(function () { DS.ui.toast('출전',4000); });
  await page.tap('#selCtx'); await L.sleep(300);
  async function gap() {
    return page.evaluate(function () {
      var t=document.querySelector('#toast'), box=t.getBoundingClientRect(), pop=document.querySelector('#selPop').getBoundingClientRect();
      return t.classList.contains('on') && box.top>=0 && pop.height>0 && pop.top-box.bottom>=4;
    });
  }
  await shot('command'); L.assert(await gap(),'no overlap on opening');
  await page.evaluate(function () { DS.ui.toast('출전',3500); }); await L.sleep(300);
  L.assert(await gap(),'no overlap on new toast'); await page.tap('#spX');
  await page.tap('.act.item.x4'); await L.sleep(300);
  L.assert(await page.evaluate(function () {
    return document.querySelector('.arow.it.tray').offsetHeight>0 && document.querySelector('.arow.sk').offsetHeight>0;
  }),'tray restores skills');
};
