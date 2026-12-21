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
  A(await fits() && await ev(() => {
    const keys = [...document.querySelectorAll('.ev-keys button')];
    return keys.map(b => b.dataset.ev).join() === 'pause,skip' && keys[0].getAttribute('aria-pressed') === 'true' &&
      keys.every(b => b.clientHeight >= 42 && b.scrollWidth <= b.clientWidth + 1);
  }),'paused battle has only pause and skip, both fit');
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
  // 5.4.0: 본편에는 기록과 보상만 남는다. 큰길 다섯 번이면 깃발 5개, 문양마다 모집권 한 장.
  const per = await ev(()=>DS.expFlagGold(DS.G.save)), won = await ev(()=>document.querySelector('.xe-end').textContent.includes('넘었다'));
  const bits = n => [0,1,2,3,4].filter(i=>n>>i&1).length;
  A(b.exp5 && b.exp5.f>=0 && b.exp5.f<=5 && b.gold-a.gold===b.exp5.f*per,'gold for each flag: '+JSON.stringify(b.exp5)+' '+(b.gold-a.gold)+' / '+per);
  A((b.tickets||0)-(a.tickets||0)===bits(b.exp5.b) && (won ? b.exp5.b&1 : !b.exp5.b),'one ticket for each new crest: '+b.exp5.b);
  A(await ev(()=>document.querySelectorAll('.xe-badges .on').length)===bits(b.exp5.b),'crests shown from the save');
  const settle = await ev(()=>{
    var s=JSON.parse(JSON.stringify(DS.G.save)), d=s.exp5.d, g0=s.gold, t0=s.tickets||0, o=[];
    o.push(DS.expSettle(s,d,s.exp5.f,s.exp5.b).gold);            // 같은 기록: 0
    o.push(DS.expSettle(s,d,10,31).gold/DS.expFlagGold(s));      // 열 깃발까지 남은 만큼
    o.push(DS.expSettle(s,d,10,31).gold + DS.expSettle(s,d,10,31).tk);      // 되풀이: 0
    o.push(DS.expSettle(s,d-1,10,0).gold);                       // 시계를 뒤로: 0
    o.push(DS.expSettle(s,d+1,3,0).gold/DS.expFlagGold(s));      // 다음 날: 다시 3
    o.push(s.exp5.b, s.exp5.f, s.exp5.d-d);
    var bad={exp5:{d:'x',f:99,b:-4}}; DS.expFix(bad); o.push(JSON.stringify(bad.exp5));
    var arr={exp5:[1]}; DS.expFix(arr); o.push('exp5' in arr);
    return o;
  });
  A(JSON.stringify(settle)===JSON.stringify([0,10-b.exp5.f,0,0,3,31,3,1,'{"d":0,"f":10,"b":0}',false]),'settle rules: '+JSON.stringify(settle));
  b.gold=a.gold; b.tickets=a.tickets; delete b.exp5;
  A(JSON.stringify(b)===before,'nothing else in the campaign changes');
  await hit('again'); await hit('hard'); await hit('exit'); await hit('stay');
  await hit('exit'); await page.click(root+'.xe-check [data-xe="exit"]');
  await L.closeAll(page);
  await ev(()=>{DS.arenaOpen();}); await page.click('.ar-root [data-ar="exp"]');
  A(await fits(),'arena entry fits'); await hit('exit'); await L.closeAll(page);
};
