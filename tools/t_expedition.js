'use strict';
module.exports = async function (page, shot, L) {
  const ev = f => page.evaluate(f), A = L.assert;
  await L.newGame(page,{cls:'inf'}); await L.closeAll(page);
  await ev(() => {DS.openTownWork();});
  await page.click('[data-tw="exp"]');
  const root = '.ov.xe-ov:not(.ghost) ';
  const hit = key => page.click(root+'[data-xe="'+key+'"]',{timeout:4000});
  const fits = () => ev(() => {const el=document.querySelector('.xe-ov:not(.ghost) .xe');return el && el.scrollWidth<=el.clientWidth+1 && el.clientWidth>250;});
  A(await fits(),'town entry fits');
  await L.sleep(550);
  await shot('path');
  await page.click(root+'[data-index="4"]');
  A(await ev(()=>document.querySelector('.xe-aim').textContent.includes('험한 길')),'badge clue');
  const before=await ev(()=>JSON.stringify(DS.G.save));
  await hit('easy');
  await page.click(root+'[data-ev="pause"]');
  await page.click(root+'[data-ev="speed"]');
  A(await fits(),'battle fits');
  await shot('pause');
  await page.click(root+'[data-ev="skip"]');
  await shot('camp');
  for(let i=1;i<5;i++) {
    if(await page.$(root+'.xe-end')) break;
    await hit('heal'); await hit('easy');
    await page.click(root+'[data-ev="skip"]');
  }
  A(await fits(),'end fits');
  await shot('result');
  A(await ev(()=>!!document.querySelector('.xe-badges .on') === document.querySelector('.xe-end').textContent.includes('넘었다')),'clear unlocks badge');
  A(await ev(()=>!!document.querySelector('.xe-end')),'result shown');
  // 본편은 창을 보는 동안에도 플레이 시간을 센다. 나머지는 한 칸도 바뀌면 안 된다.
  const a = JSON.parse(before), b = await ev(()=>DS.G.save);
  A(b.time>=a.time,'play time moves forward');
  b.time=a.time;
  A(JSON.stringify(b)===before,'no campaign changes');
  await hit('again'); await hit('hard'); await hit('exit'); await hit('stay');
  await hit('exit'); await page.click(root+'.xe-check [data-xe="exit"]');
  await L.closeAll(page);
  await ev(()=>{DS.arenaOpen();}); await page.click('.ar-root [data-ar="exp"]');
  A(await fits(),'arena entry fits'); await hit('exit'); await L.closeAll(page);
};
