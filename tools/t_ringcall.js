// 맹주가 직접 약초를 쓰는 갈래, 동료들이 잡은 뒤 맹주가 마지막 차례를 맡는 갈래. WATCH=turn 이면 뒤쪽도 끝까지 싸운다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f,x) => page.evaluate(f,x), wait = f => page.waitForFunction(f, null, { timeout:30000 });
  await L.newGame(page, { cls:'inf' });
  await L.edit(page, function () {
    s.gold=300000; DS.houseOpenN(s,4); DS.mercTidy(s);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s,c); if (b) { b.L=45; b.exp=0; } });
    DS.pSync(s); s.items.herb=8; s.opt.cine='off';
    for (var i=1;i<=3;i++) DS.applyClear(s,DS.scn(i));
  });
  await L.closeAll(page);
  const checks = await ev(() => {
    const s = JSON.parse(JSON.stringify(DS.G.save));
    const coach = (id,key) => DS.msnCoach(s,DS.scn(id),key);
    const ret = [coach(4,'hp50').who === DS.CAST_NAME.cle, !coach(4,'allkill').cls];
    for (let i=4;i<20;i++) s.cleared[i]=1;
    ret.push(new Set(DS.MSN_KEYS.map(k=>coach(20,k).cls)).size === 10);
    s.cleared[20]=1;
    ret.push(coach(21,'hp50').air, coach(31,'hp50').air, coach(32,'hp50').cls === 'cle');
    const m={key:'herohp', heroId:'a', cmds:['a','b'], kills:{}}, sim={byId:{a:{id:'a',hp:699,mhp:1000},b:{id:'b',hp:500,mhp:1000}}};
    ret.push(DS.msnNow(m,sim).c==='mend' && !DS.msnJudge(m,sim));
    sim.byId.a.hp=700;
    ret.push(DS.msnNow(m,sim).c==='on' && DS.msnJudge(m,sim));
    m.key='hp50'; ret.push(DS.msnJudge(m,sim));
    sim.byId.b.dead=true; ret.push(DS.msnNow(m,sim).c==='miss' && !DS.msnJudge(m,sim));
    m.key='fast'; m.n=60; sim.t=60;
    ret.push(DS.msnNow(m,sim).c==='on' && DS.msnJudge(m,sim));
    m.key='allkill'; m.kills.a=2;
    ret.push(DS.msnNow(m,sim).c==='miss' && !DS.msnJudge(m,sim));
    return ret;
  });
  A(checks.every(Boolean), '고리 열 사람, 빈 방과 방송, 체력과 시간 경계, 사망 '+JSON.stringify(checks));
  const turn=process.env.WATCH==='turn';
  await ev(mode=>{
    const g=DS.G,s=g.save;
    DS.ui.closeAll(); g.quiet=true; s.opt.hunt=true; s.opt.speed=2;
    DS.startScenario(DS.scn(4)); g.sim.hunt=true;
    window.__watchMode=mode;
  },turn);
  await wait(()=>DS.msnCur() && DS.G.sim.t>0);
  const who = await ev(()=>{
    const m=DS.msnCur(), h=m.sim.byId[m.heroId];
    DS.G.pause=true;
    if (window.__watchMode) {
      // 앞의 두 가주가 먼저 잡아 둔 싸움 막바지. 마지막 한 명의 순서만 달리한다.
      m.kills={}; m.cmds.filter(id=>id!==h.id).forEach(id=>{m.kills[id]=1;});
      DS.msnForce('allkill');
    } else {
      h.hp=Math.floor(.47*h.mhp); h.gauge=100;
      DS.msnForce('hp50');
    }
    return m.coach.who;
  });
  await shot('request');
  await wait(()=>document.querySelector('#msn.pill') && document.querySelector('#chips .chip[data-msn="'+(window.__watchMode?'turn':'mend')+'"]'));
  const start = await ev(()=>{
    const m=DS.msnCur(), t=document.querySelector('#msn'), el=DS.G.chipEls[m.heroId].el;
    const hp=el.querySelector('i.hp'), line=getComputedStyle(hp,'::before');
    return [t.innerText, el.dataset.msn, el.dataset.goal, t.offsetWidth>=t.scrollWidth, DS.G.save.items.herb, line.width==='2px' && Math.abs(parseFloat(line.left)+1-hp.clientWidth/2)<1];
  });
  A(start[3] && (turn ? start[1]==='turn' && /맹주 차례/.test(start[0]) : start[1]==='mend' && start[2]==='50%' && start[5] && /회복 필요/.test(start[0])), '지금 도울 사람 '+start);
  await shot('cue');
  if (!turn) {
    await ev(()=>{DS.G.pause=false;});
    await page.click('#acts [data-it="herb"]');
    await wait(()=>{const m=DS.msnCur();return m && m.back===m.heroId && !document.querySelector('#chips [data-msn="mend"]');});
    A(await ev(n=>DS.G.save.items.herb===n-1,start[4]),'한 번 눌러 회복, 테만 사라진다');
    await shot('saved');
  }
  // 이동은 같은 엔진의 시간을 앞당긴다. 판정과 보상, 맺음과 결과 창은 그대로 통과한다.
  await ev(()=>{DS.G.pause=false;const sim=DS.G.sim;for(let i=0;i<7000 && !sim.result;i++)sim.tick(.05);});
  await wait(()=>DS.G.sim && DS.G.sim.result);
  A(await ev(()=>DS.G.sim.result==='win'),'엑스포다리 승리');
  for(let i=0;i<45 && !await ev(()=>!!document.querySelector('.msnres'));i++){await L.skipStory(page,3);await L.sleep(250);}
  const end=await ev(()=>{const r=document.querySelector('.msnres');return r && [r.innerText, r.querySelector('b').innerText, r.classList.contains('ok'),DS.G.save.msn.ok[4],r.scrollWidth<=r.clientWidth];});
  A(end && end[1]===who && end[2] && end[3]===1 && end[4] && (turn ? /맹주까지/.test(end[0]) : /다시 절반/.test(end[0])), '처음 말을 건 사람이 실제 행동에 답한다 '+end);
  await shot('reply');
};
