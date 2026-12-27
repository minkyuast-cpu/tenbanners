// 기존 방에 다시 들어올 때만 확인한다. 실제 계정·저장소에 접속하지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=fn=>p.evaluate(fn),tap=sel=>p.locator(sel).last().tap({timeout:6000});
  await L.newGame(p,{cls:'inf',name:'한빛',plain:true});await L.closeAll(p);
  await ev(()=>{
    const D=DS,R=D.sunRaid,s=D.G.save;
    D.G.quiet=true;D.hallMock({me:'testHero',docs:{}});
    s.hall={v:1,c:D.hallSnap(s,'h')};
    window.now=R.first+1200000;D.sunNet.now=()=>now;
    D.Online={st:'ready',db:{},uid:'testHero'};
    const hero=D.hallChampRow('testHero',s.hall.c),at=now-R.first-R.intro;
    const me={hero,id:'testHero',d:0,hp:0,dead:true,retryAt:now+299000,joined:R.first,at:now,dmg:20000,...R.spawn(0,at)};
    const peer={...me,id:'other',dmg:R.boltBase-me.dmg};
    const list=[me,peer];D.sunNet.read=async()=>list;
    D.sunNet.join=async(d,pos,receive)=>{
      window.hit=n=>{peer.dmg+=n;receive(list);};
      return {me,send:async()=>true,close:()=>{}};
    };
    D.hallOpen();
  });
  await tap('.hallov .sr-entry');await tap('[data-join]');
  await p.waitForSelector('.sr-return:not([hidden])');
  const check=()=>ev(()=>[document.querySelector('.sr-life b').textContent,document.querySelector('.sr-life i').style.width,document.querySelector('.sr-share').textContent,document.querySelector('[data-return]').disabled]);
  const hp=await check();
  await shot('strike');
  L.assert(hp[0]==='212,500 / 4,250,000'&&hp[1]==='5%'&&!hp[3],'5%에서 바로 재합류 가능 '+JSON.stringify(hp));
  L.assert(hp[2].includes(await ev(()=>(2000000/DS.sunRaid.boltBase).toFixed(2)+'%')),'기여도에 불벼락 제외');
  await ev(()=>{hit(0);hit(123);hit(0);});
  await p.waitForFunction(()=>document.querySelector('.sr-life b').textContent.startsWith('212,377'));
  await ev(()=>hit(212376));
  await p.waitForFunction(()=>document.querySelector('.sr-life b').textContent.startsWith('1 /'));
  await ev(()=>hit(1));
  await p.waitForFunction(()=>document.querySelector('.sr-alert').textContent.includes('토벌 성공'));
  L.assert((await check())[0].startsWith('0 /'),'마지막 한 타로 토벌 성공');
};
