// 마을 일에서 기술을 보고 돌아와도 가게를 다시 찾을 수 있어야 한다.
module.exports = async function(page,shot,L) {
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.closeAll(page);
  await page.evaluate(function(){DS.G.quiet=true;DS.G.save.items.herb=0;DS.G.save.tickets=12;DS.enterZone('haemil');});
  await page.waitForSelector('.twt[data-twd="item"].hot');
  await L.sleep(1200);
  await L.closeAll(page);
  await shot('dock');
  await page.click('.twt[data-twd="more"]',{timeout:5000});
  await page.waitForSelector('.twork [data-tw="skills"]',{timeout:5000});
  await L.sleep(400);
  await shot('menu');
  L.assert(await page.evaluate(function(){
    return ['merc','item','church'].every(function(k){
      var a=document.querySelector('[data-twd="'+k+'"] .twtb'), b=document.querySelector('[data-tw="'+k+'"] .twbd');
      return (a&&a.textContent)===(b&&b.textContent);
    }) && Array.from(document.querySelectorAll('.twork .twrow')).every(function(b){
      var n=b.querySelector('.tx b'), r=b.getBoundingClientRect();
      return n.scrollWidth<=n.clientWidth+1&&r.height>=44&&r.left>=0&&r.right<=innerWidth;
    });
  }), 'shop badges and labels');
  await page.click('[data-tw="skills"]');
  await page.click('.skill-room [data-sr="close"]',{timeout:5000});
  await page.click('.twork [data-tw="forge"]',{timeout:5000});
  await L.sleep(400);
  L.assert(await page.evaluate(function(){return /대장간/.test(Array.from(document.querySelectorAll('.ov .sh h3')).pop().textContent);}), 'skills return to town shops');
};
