// 제목에서 시작해도 본편의 저장과 진행을 만들지 않는다.
module.exports = async function (page, shot, L) {
  var A = L.assert, ev = function (f) { return page.evaluate(f); };
  function click(k,i) { return page.click('[data-sr="'+k+'"]'+(i == null ? '' : '[data-i="'+i+'"]'),{timeout:5000}); }
  await page.waitForSelector('#btnNew');
  var before = await ev(function () { return JSON.stringify([DS.G.save,localStorage]); });
  await page.evaluate(() => { DS.skillHall(); });
  A(await ev(function () { return DS.WI_DAWN_IDS.length===10 && DS.WI_LIST.length=== 390 && document.querySelector('.skill-room').dataset.skill==='w_seongdol'; }), 'roster and title');
  for(var i=0;i<3;i++) {
    await click('group',i);
    await click('awake');
    await L.sleep(1000);
    A(await ev(function () { var r=document.querySelector('.skill-room');return r.scrollWidth<=r.clientWidth+1 && /_x$/.test(r.dataset.skill) && r.querySelector('canvas.sr-cv').width>0; }), 'group '+i);
    await shot('group'+i);
  }
  await click('who','nol'); await click('slow'); await click('play');
  await page.selectOption('[data-sel=rival]','narae');
  await click('vs');
  await click('ult');
  await L.sleep(420);
  A(await ev(function () { return document.querySelector('[data-sr=auto]').textContent==='직접'; }),'manual');
  await page.click('canvas.sr-cv',{position:{x:100,y:120}});
  await click('order',0); await click('auto'); await L.sleep(430);
  await shot('duel');
  await click('fast');
  await page.waitForSelector('[data-sr=vs]',{timeout:5000});
  A(await ev(function () { return /승리/.test(document.querySelector('.sr-quote').textContent); }),'duel completed');
  await shot('winner');
  await click('back'); await click('group',3);
  var n=await ev(function () {
    var choose=document.querySelector('[data-sel=cls]'), seen={};
    Array.from(choose.options).forEach(function(o){
      var a=document.querySelector('[data-sel=cls]');a.value=o.value;a.dispatchEvent(new Event('change',{bubbles:true}));
      var s=document.querySelector('[data-sel=sk]');
      Array.from(s.options).forEach(function(q){var b=document.querySelector('[data-sel=sk]');b.value=q.value;b.dispatchEvent(new Event('change',{bubbles:true}));seen[document.querySelector('.skill-room').dataset.skill]=1;});
    });
    return Object.keys(seen).length;
  });
  A(n===142,'class preview '+n);
  await click('close');
  A(await ev(function(){return JSON.stringify([DS.G.save,localStorage]);})===before,'no save changes');
  var r=await ev(function(){
    var ids=DS.WI_DAWN_IDS, count=0,casts=0, kinds={};
    ids.forEach(function(a){
      [false,true].forEach(function(aw){
        var sid=DS.wiUlt(a,aw), t=DS.skillSample(DS.WI[a].cls,DS.WI[a],sid);
        if(!(DS.sk2&&DS.sk2.HERO[a]))kinds[DS.SKILLS[sid].vfx]=1;
        if(t.cast() && DS.SKFX[sid].tier===(aw?5:4)) casts++;
        ids.forEach(function(b){if(a!==b){var d=DS.dawnDuel(a,b,aw);d.run();if(d.done&&d.win)count++;}});
      });
    });
    return [count,casts,Object.keys(kinds).length+ids.filter(function(a){return DS.sk2&&DS.sk2.HERO[a];}).length,DS.skfx.stat.err];
  });
  A(r.join('/')==='180/20/10/0', 'duels, casts, motifs, errors '+r.join('/'));
};
