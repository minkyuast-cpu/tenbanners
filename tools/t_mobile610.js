// 작은 화면에서 직접 누르는 순서로 검사한다. 멈춘 시연이 다시 시작되지 않는지도 본다.
module.exports = async function(p,shot,L) {
  var A=L.assert;
  function key(k){return p.click('[data-sr="'+k+'"]',{timeout:5000});}
  await p.waitForSelector('#s-title:not(.tin) #btnNew');
  await shot('home');
  A(await p.evaluate(function(){      // 5.30.0: 첫 화면에 기술 구경 단추가 없다. 새로 시작 단추가 화면 안에 있다
    var r=document.querySelector('#btnNew').getBoundingClientRect();
    return r.height>=44 && r.bottom<=innerHeight && !document.querySelector('.dawn-door');
  }),'title: the start button fits and there is no showcase button');
  await p.evaluate(() => { DS.skillHall(); });
  await p.click('.sr-hold');
  var bar=p.locator('.sr-track i'), pos=await bar.getAttribute('style');
  await L.sleep(360); A(await bar.getAttribute('style')===pos,'paused');
  await p.click('.sr-hold');
  await p.waitForFunction(function(v){return document.querySelector('.sr-track i').getAttribute('style')!==v;},pos);
  await p.click('.sr-compare summary');
  A(await p.locator('.sr-compare b').innerText()==='사람이 성이다','compare both skills');
  await p.click('[data-sr=group][data-i="1"]'); await p.click('[data-sr=who][data-i=muyeong]');
  await key('awake');
  await p.selectOption('[data-sel=rival]','nol');
  await key('vs');
  A(await p.locator('.sr-orders button').count()===5,'five skills');
  A(await p.evaluate(function(){return Array.from(document.querySelectorAll('.sr-orders button')).every(function(el){
    var r=el.getBoundingClientRect();return r.bottom<=innerHeight && r.height>=44;
  });}),'skills fit');
  await key('ult'); await p.waitForSelector('[data-sr=ult][aria-pressed=true]',{timeout:2500});
  await p.locator('.sr-orders button').first().click();
  await shot('queue'); await key('fast'); await p.waitForSelector('.sr-score',{timeout:4000});
  await shot('score'); await key('vs'); await p.waitForSelector('.sr-orders button',{timeout:4000});
  A(await p.locator('.sr-orders button').count()===5,'rematch');
  await key('back'); await key('close');
};
