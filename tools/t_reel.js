// 전장의 필름. 한 판을 돌려 봐도 싸움·저장·보상은 한 번뿐이다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = f => page.evaluate(f), A = L.assert, sleep = L.sleep;
  const tap = async sel => { await page.click(sel, {timeout:9000}); await sleep(260); };
  const snap = () => ev(() => {
    const s = JSON.parse(JSON.stringify(DS.G.save)), sim = DS.G.sim;
    delete s.time;
    return JSON.stringify([s, sim.t, sim.result, sim.units.map(u => [u.id,u.hp,u.dead,u.x,u.y])]);
  });
  const fit = () => ev(() => {
    const host = document.querySelector('.ov.reel:not(.ghost) .sheet');
    return host && host.scrollWidth <= host.clientWidth + 1 && [...host.querySelectorAll('button, .rl-body, .rl-chapters, .rl-foot')].every(el => {
      const r = el.getBoundingClientRect();
      return r.left >= -1 && r.right <= innerWidth+1 && el.scrollWidth <= el.clientWidth+1;
    }) && [...host.querySelectorAll('[data-rplay],[data-close],[data-rgif]')].every(b => {
      const r = b.getBoundingClientRect();
      return r.height >= 43 && r.bottom <= innerHeight+1 && document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).closest('button') === b;
    });
  });
  await L.newGame(page, {cls:'arc',name:'한하늘'}); await L.closeAll(page);
  A(await ev(() => !DS.reelLink(DS.G.save)), '처음에는 지난 판이 없다');
  // 자동 연출을 끄고 시계를 넘겨, 한 분을 넘긴 판에서 첫 공격이 빠지는지도 본다.
  await ev(() => {
    const g=DS.G,s=g.save; s.cleared[1]=1; s.opt.cine='off'; s.opt.calm=true; DS.applyCalm();
    DS.startScenario(DS.scn(1)); g.pause=true;
    const sim=g.sim, a=sim.cmds()[0], enemy=sim.live('enemy')[0];
    const tick=t=>{sim.t=t; DS.reelFrame(sim,sim.drain());};
    sim.hurt(a,24,enemy,{}); tick(1);
    for(let i=1;i<=310;i++) tick(1+i*0.2);
    sim.hurt(a,7,enemy,{}); tick(64);
    sim.heal(a,13); tick(66);
    sim.hurt(enemy,5,a,{crit:true}); tick(68);
    sim.t=70; sim.hurt(enemy,4,a,{}); sim.kill(enemy,a); sim.win();
  });
  await page.waitForSelector('.res26 [data-reel]', {timeout:15000});
  await ev(()=>DS.xbSkip()); await sleep(700);
  const before=await snap();
  await tap('.res26 [data-reel]'); await sleep(300);
  A(await fit(), '첫 화면에 닫기, 재생, 저장이 모두 보인다');
  A(await ev(()=> {
    const t=document.querySelector('.rl-chapters').innerText;
    return document.querySelectorAll('.reel [data-shot]').length===3 && t.includes('체력 +13') && t.includes('치명타 5') &&
      t.includes('처치') && !t.includes('피해 24') && document.querySelector('[data-rplay]').textContent==='재생';
  }), '지난 60초 안의 회복, 치명타, 처치만 기록하고 움직임 줄이기에서는 멈춰 연다');
  await shot('reel');
  await tap('[data-rzoom]'); await tap('[data-speed]'); await tap('[data-shot="1"]');
  A(await ev(()=>document.querySelector('[data-speed]').textContent==='0.5×' &&
    document.querySelector('.rl-live').textContent.includes('치명타 5')), '피해를 받은 사람과 치명타가 선택한 시각에 맞는다');
  await tap('[data-rfirst]');
  await page.locator('.reel input').fill('500');
  A(await ev(()=>document.querySelector('.rl-clock').textContent.startsWith('00:40') &&
    document.querySelector('[data-rplay]').textContent==='재생'), '시간 막대를 끌면 그 자리에서 멈춘다');
  A(await ev(()=>!document.querySelector('.reel [aria-pressed=true]') && document.querySelector('[data-rgif]').textContent.includes('지금')), '되감은 지점을 직접 저장할 수 있다');
  const manual=page.waitForEvent('download',{timeout:30000});
  await tap('[data-rgif]');
  // 받는 쪽이 붙이는 이름은 브라우저마다 다르다 (머리 없는 크롬은 한글 이름을 버리고 download 라고 한다). 게임이 정한 이름을 본다
  await manual;
  A(await ev(()=>document.querySelector('.reel a[download]').download.endsWith('-400.gif')), '직접 고른 시각이 그림의 이름과 맞다');
  await page.locator('.reel input').fill('350');
  A(await ev(()=>document.querySelector('.reel a').hidden), '한 번 더 되감으면 앞서 만든 그림의 받기 단추를 감춘다');
  await tap('[data-shot="2"]');
  A(await ev(()=>document.querySelector('[data-rgif]').textContent.includes('선택한')), '추천 장면을 다시 고를 수 있다');
  const download=page.waitForEvent('download',{timeout:30000});
  await tap('[data-rgif]');
  const gif=await (await download).path(), bytes=require('fs').readFileSync(gif);
  A(bytes.toString('ascii',0,6)==='GIF89a' && bytes.readUInt16LE(6)===400 && bytes.readUInt16LE(8)===440 &&
    bytes[bytes.length-1]===59 && bytes.includes(Buffer.from('NETSCAPE2.0')), '저장된 움직이는 그림을 직접 읽는다');
  A(await fit() && await snap()===before, '그림을 만들어도 전투와 저장이 그대로다');
  await shot('saved');
  await tap('[data-rgif]');
  await page.waitForFunction(()=>document.querySelector('.rl-copy img')?.naturalWidth===400);
  A(await ev(()=> {
    const img=document.querySelector('.rl-copy img'), btn=document.querySelector('.rl-copy [data-close]');
    const r=img.getBoundingClientRect(), b=btn.getBoundingClientRect();
    return img.src===document.querySelector('.reel a').href && img.naturalHeight===440 && r.height>120 &&
      r.width>120 && r.left>=0 && r.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
      document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===btn;
  }), '필름 안에서 같은 GIF를 열어 보고 돌아갈 수 있다');
  await shot('preview');
  await tap('.rl-copy [data-close]');
  A(await snap()===before && !await page.$('.rl-copy:not(.ghost)'), '그림을 닫아도 저장과 전투는 그대로다');
  await tap('[data-rzoom]');
  A(await ev(()=>document.querySelector('.reel a').hidden && !document.querySelector('.reel a').hasAttribute('href')), '화면 너비를 바꾸면 전 장면의 파일을 거둔다');
  await ev(()=>DS.lootCall([{kind:'gear',grade:5,id:'bow.gale'}],{delay:50}));
  await sleep(300);
  A(!await page.$('.lootcall'), '늦게 뜨는 전설 장비가 필름을 가리지 않는다');
  await tap('.reel [data-close]');
  await page.waitForSelector('.lootcall.lg .lccard',{timeout:4000});
  await tap('.lootcall.lg');
  await page.waitForSelector('.lootcall',{state:'detached'});
  A(await snap()===before,'필름 뒤에 획득 연출만 다시 보여 준다');
  await tap('.res26:not(.ghost) .rfoot [data-close]');
  await L.settle(page); await L.closeAll(page); await ev(()=>DS.openMenu('map')); await sleep(500);
  await tap('.menu [data-reel]');
  A(await ev(()=>!!document.querySelector('.reel .rl-chapters') && !DS.reelLink(DS.newSave('김하늘','inf'))), '지도에서 다시 열리며 다른 저장에는 보이지 않는다');
  await L.closeAll(page);
  await ev(()=>{
    DS.startScenario(DS.scn(1)); DS.G.pause=true;
    const sim=DS.G.sim, a=sim.cmds()[0], enemy=sim.live('enemy')[0];
    sim.t=4; sim.hurt(a,8,enemy,{}); sim.kill(a,enemy);
  });
  await page.waitForSelector('.lose [data-reel]', {timeout:15000});
  await tap('.lose [data-reel]'); await sleep(400);
  A(await fit() && await ev(()=>document.querySelector('.rl-chapters').innerText.includes('마지막 순간') &&
    !document.querySelector('.rl-chapters').innerText.includes('치명타 5')), '패배한 판은 승리 기록을 섞지 않는다');
  await shot('defeat');
  await tap('.reel [data-close]'); await tap('.lose [data-close]');
  A(!await page.$('.ov:not(.ghost) .result.lose'),'성당으로 갈 수 있다');
};
