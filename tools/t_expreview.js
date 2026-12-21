// 출발 화면과 실제 무리를 맞춰 보고, 건너뛴 싸움을 여러 번 봐도 보상과 다음 선택은 그대로인지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  const main = '.xe-ov:not(.ghost):not(.xe-review) ', review = '.xe-review:not(.ghost) ';
  const tap = sel => page.click(sel, { timeout: 6000 });
  const key = k => tap(main + '[data-xe="' + k + '"]');
  const play = k => tap(review + '[data-ev="' + k + '"]');
  const fits = () => ev(() => [...document.querySelectorAll('.xe-ov:not(.ghost) .xe, .xe-road, .xe-gift, .ev-top, .xe-log')].every(el =>
    el.scrollWidth <= el.clientWidth + 1 && !/NaN|undefined|\[object Object\]/.test(el.innerText)));
  const record = () => ev(() => {
    const s = JSON.parse(JSON.stringify(DS.G.save)); delete s.time;
    return JSON.stringify([s,DS.G.hold,document.querySelector('.xe-ov:not(.ghost) .xe').innerText]);
  });
  await L.newGame(page,{cls:'inf',name:'김가람'});
  await L.closeAll(page);
  const model = await ev(() => {
    const F = DS.expFight, s = DS.newSave('김하늘','inf');
    for (let i=1;i<=20;i++) s.mercs.push({id:i,o:s.hero,type:'m_sword',g:3,L:1,kn:1});
    const r = F.create(s,20261221);
    for (let round=1;round<=5;round++) for (const hard of [false,true]) {
      r.round = round;
      const before = JSON.stringify(r), p = F.preview(r,hard);
      if (before !== JSON.stringify(r)) return false;
      const enemies = F.start(JSON.parse(before),hard).live('enemy');
      if (p.count !== enemies.length || p.lineup.some((e,i) => e.key !== enemies[i].type || e.name !== enemies[i].name || e.boss !== (enemies[i].role === 'boss'))) return false;
    }
    r.state = 'camp'; r.party[1].hp = r.party[2].hp = 0; r.party[0].hp--;
    const before = JSON.stringify(r), plan = F.restPlan(r);
    return before === JSON.stringify(r) && plan.revive === 1 && plan.hp[2] === 0 &&
      plan.gain === Math.ceil(r.party[1].mhp/2)+1 && F.boon(r,'heal') && r.party.every((u,i)=>u.hp===plan.hp[i]);
  });
  A(model,'both paths match all waves with 17 allies, rest heals once and revives the first fallen ally');
  const amount = await ev(() => {
    // 하루 최고가 하나일 때 큰길은 보상이 없고 험한 길은 한 깃발만 더 준다.
    const d=new Date(Date.now()+32400000), s=DS.G.save;
    s.exp5={d:d.getUTCFullYear()*10000+(d.getUTCMonth()+1)*100+d.getUTCDate(),f:1,b:0};
    DS.expOpen(); return DS.expFlagGold(s);
  });
  A(await fits() && (await page.locator(main+'.xe-pay').allTextContents()).join('/') === '추가 골드 없음/승리 시 +'+amount+'골드','preview only the extra flags');
  A(await page.locator(main+'[data-xe=hard] .xe-enemy').count() === 2,'two kinds of enemies on the hard path');
  await tap(main+'[data-index="4"]');
  // 기기마다 그림 속도가 달라 한 프레임에서 게임 시간과 그림 시간을 비교한다.
  await ev(() => {
    const f = DS.expFight, v = DS.View.prototype, step = f.step, frame = v.frame;
    let elapsed;
    window.tempo = { battle:[], review:[] };
    f.step = function (run, sim, dt) { elapsed = dt; return step.apply(this,arguments); };
    v.frame = function (dt) {
      const result = frame.apply(this,arguments);
      if (dt > 0 && this.sim && this.sim.expRound) {
        const key = document.querySelector('.xe-review:not(.ghost)') ? 'review' : 'battle';
        tempo[key].push(Math.abs(elapsed / dt - 1.5) < 1e-6 && this.spd === 1.5);
      }
      return result;
    };
    window.restoreTempo = () => { f.step = step; v.frame = frame; };
  });
  await key('easy');
  await page.waitForFunction(() => tempo.battle.length > 0);
  await tap(main+'[data-ev=skip]');
  await page.waitForSelector(main+'.xe-clear');
  A(await fits() && await ev(()=>!!document.querySelector('.xe-flame') && document.querySelector('.xe-aim').innerText.includes('다음 도전')),'camp and missed crest');
  await page.emulateMedia({reducedMotion:'reduce'});
  A(await ev(()=>getComputedStyle(document.querySelector('.xe-flame')).animationName==='none'),'reduced motion at camp');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const first = await record(), size = page.viewportSize();
  await key('replay'); await play('pause');
  const frozen = await page.getAttribute(review+'.ev-track i','style');
  await page.setViewportSize({width:size.height,height:size.width});
  await L.sleep(280);
  A(frozen===await page.getAttribute(review+'.ev-track i','style') && await fits(),'paused during rotation');
  await shot('rotate');
  await page.setViewportSize(size);
  A(await ev(() => {
    const keys = [...document.querySelectorAll('.xe-review:not(.ghost) .ev-keys button')];
    return keys.map(b => b.dataset.ev).join() === 'pause,back' && Math.abs(keys[0].clientWidth - keys[1].clientWidth) <= 1;
  }), 'only pause and back share the replay controls');
  await play('pause');
  await page.waitForSelector(review+'.ev-stop.win',{timeout:65000});
  A(await ev(() => {
    restoreTempo();
    return [tempo.battle,tempo.review].every(group => group.length && group.every(Boolean));
  }),'battle and replay simulation and visuals all run at 1.5x');
  A(await ev(()=>[...document.querySelectorAll('.xe-review .ev-history polyline')].every(p=>p.points.length>2)),'both health curves drawn');
  await shot('replay');
  await play('again'); await play('back');
  A(first===await record(),'restart and leave without extra rewards or a new choice');
  for (let i=1;i<5;i++) {
    if (await page.$(main+'.xe-end')) break;
    await key('heal'); await key('easy'); await tap(main+'[data-ev=skip]');
  }
  A(await fits() && await page.locator(main+'.xe-log').count()>=2,'rounds available from results');
  const final = await record();
  await tap(main+'.xe-log[data-round="1"]');
  await page.waitForSelector(review+'[data-ev=back]');
  await page.waitForFunction(()=>document.querySelector('.xe-review:not(.ghost) h3').innerText.includes('노을 나루'));
  await play('back');
  A(final===await record(),'first round reviewed from results, campaign and loot unchanged');
  await key('again');
  A(await page.locator(main+'[data-xe=replay]').count()===0,'new run clears old records');
  await key('exit');
};
