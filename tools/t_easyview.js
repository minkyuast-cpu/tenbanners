// 실전 버튼을 눌러도 시뮬레이션은 그대로 두고 화면만 넓어지는지 본다.
module.exports=async function(page,shot,L) {
  var ev=function(f){return page.evaluate(f);}, A=L.assert;
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.edit(page,function(){
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function(k){s.seen[k]=1;});
    s.opt.hunt=false; s.opt.cine='off';s.chars[s.hero].ps.L=55;DS.pSync(s);
  });
  await ev(function(){DS.G.quiet=true;DS.ui.closeAll();DS.enterZone('dawn');});
  await L.sleep(650);await shot('field'); await L.sleep(1450);await L.closeAll(page);
  // 기기가 바쁘면 필살기 안내 창이 늦게 뜬다. 창이 다 닫힐 때까지 기다린다.
  for(var w=0;w<12;w++){await L.sleep(300);if(await ev(function(){return !!document.querySelector('.ov:not(.ghost)');}))await L.closeAll(page);else if(w>3)break;}
  async function tap(id){await page.click('#'+id,{timeout:4000});await L.sleep(180);}
  await tap('bHunt');
  await page.waitForSelector('#bWide',{timeout:3000});
  var height=await ev(function(){return document.querySelector('#bot').offsetHeight;});
  await shot('auto');
  await tap('bWide');await shot('wide');
  var data=await ev(function(){
    var bot=document.querySelector('#bot');
    return [bot.offsetHeight, DS.G.sim.hunt, document.querySelector('.arow.sk').offsetHeight,
      ['bPause','bHunt','bWide'].every(function(k){
        var b=document.getElementById(k),r=b.getBoundingClientRect();
        return r.width>=32&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1;
      }),bot.scrollWidth<=bot.clientWidth+1,DS.G.view.inset.bottom];
  });
  A(data[0]<height-35&&data[1]&&!data[2]&&data[3]&&data[4]&&data[5]===data[0], 'compact controls '+height+' '+JSON.stringify(data));
  var portrait=page.viewportSize();
  await page.setViewportSize({width:portrait.height,height:portrait.width});
  await page.waitForFunction(function(){
    return document.querySelector('.arow.sk').offsetHeight>0 && document.querySelector('#bWide').getAttribute('aria-expanded')==='true';
  },null,{timeout:3500});
  await page.setViewportSize(portrait);
  await page.waitForFunction(function(){
    return !document.querySelector('.arow.sk').offsetHeight && document.querySelector('#bWide').getAttribute('aria-expanded')==='false';
  },null,{timeout:3500});
  A(await page.locator('#bSpeed').count()===0,'배속 단추가 없다');
  await tap('bPause');
  A(await ev(function(){return DS.G.pause && document.querySelector('.arow.sk').offsetHeight>0;}),'pause restores skills');
  await tap('bPause');await tap('bWide');await tap('bHunt');
  A(await ev(function(){return !DS.G.sim.hunt&&document.querySelector('#bWide').hidden&&document.querySelector('.arow.sk').offsetHeight>0;}),'manual mode');
  await ev(function(){DS.ui.closeAll();DS.enterZone('haemil');});await L.sleep(700);await shot('town');
  A(await page.locator('.arow.tw .twt').count()===6,'all shops and the book');
};
