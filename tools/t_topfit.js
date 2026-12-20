// 320 너비에서도 이름과 나이, 목표를 가리지 않고 전투에 들어가야 한다.
module.exports = async function (page, shot, L) {
  async function check(name, party) {
    await page.evaluate(function () { return document.fonts.ready.then(function () {}); });
    await L.sleep(400);
    var p = await page.evaluate(function () {
      var q = document.querySelector('#quest'), txt = q.querySelector('span'), btn = q.querySelector('b');
      var size = function (e) { return e.getBoundingClientRect(); };
      var touch = ['#bMenu','#bMap','#quest'].every(function (sel) {
        var r = size(document.querySelector(sel));
        return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth;
      });
      var cards = Array.from(document.querySelectorAll('#chips .chip'));
      return {
        touch:touch, n:cards.length, w:txt.clientWidth, line:txt.clientHeight, need:txt.scrollHeight,
        goal:txt.scrollWidth <= txt.clientWidth+1 && txt.scrollHeight <= txt.clientHeight+1 && size(txt).right <= size(btn).left+1,
        names:cards.every(function (c) {
          var b = c.querySelector('.cn b'), age = c.querySelector('.agc'), lv = c.querySelector('.lv');
          return c.clientHeight >= 44 && b.clientWidth+1 >= b.scrollWidth && (!age || size(age).left+1 >= size(lv).right);
        }),
        bars:Math.min.apply(null,cards.map(function (c) { return c.querySelector('.bars').clientWidth; }))
      };
    });
    await shot(name);
    L.assert(p.n === party && p.touch && p.names && p.goal && p.bars >= 20, name+' '+JSON.stringify(p));
  }
  await L.newGame(page,{cls:'inf',name:'김한울'});
  await L.closeAll(page);
  await page.evaluate(function () { DS.G.quiet=true; DS.G.save.tickets=12; DS.enterZone('haemil'); });
  await L.sleep(1200); await L.closeAll(page); await check('town',1);
  await L.edit(page,function () {
    for(var i=1;i<=13;i++) DS.applyClear(s,DS.scn(i));
    DS.houseOpenN(s,3); DS.mercTidy(s);
    DS.charList(s).forEach(function (c) {
      var b=c.id===s.hero?c.ps:DS.bearer(s,c); if(b) b.L=30;
    });
    DS.pSync(s); s.opt.cine='off';
  });
  await page.evaluate(function () { DS.G.quiet=true; DS.ui.closeAll(); DS.enterZone('haemil'); });
  await L.sleep(1000); await L.closeAll(page); await check('full',3);
  await page.evaluate(function () { DS.G.quiet=true; DS.ui.closeAll(); DS.startScenario(DS.scn(14)); });
  await L.sleep(1500); await L.skipStory(page); await L.sleep(1800); await check('battle',3);
};
