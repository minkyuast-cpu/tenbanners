// 전당에 등록한 직업과 초월 조합이 실제 연습의 조작 단추, 마나, 필살기 연출로 이어진다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,tap=async q=>{await p.locator(q).last().tap({timeout:6000});await L.sleep(220);};
  await L.sleep(850);
  await p.evaluate(()=>{
    const D=DS,R=D.sunRaid,N=D.sunNet,field=R.field;
    // 초월 필살기는 연무장과 마찬가지로 View의 ultBlast 경로에서 그린다.
    const blast=D.View.prototype.ultBlast;
    window.flashes=[];
    D.View.prototype.ultBlast=function(e,S,u){
      const result=blast.apply(this,arguments);
      if(u.id==='fighter'&&this.ultHit&&this.ultHit.id===u.id)flashes.push(e.sk);
      return result;
    };
    window.base=R.first-4000000;window.now=base;N.now=()=>now;
    R.field=cv=>{
      const b=field(cv),paint=b.paint;
      b.paint=a=>{window.viewed=a;paint(a);};return b;
    };
    window.saved=D.newSave('시연','cav');
    D.houseOpenN(saved,9);D.mercTidy(saved);saved.crest=true;
    D.persons(saved).forEach(p=>{p.who.L=100;p.who.fz=1;});D.pSync(saved);
    const cs=D.ascCands(saved);
    if(!D.ascend(saved,['cav','cle','mon'].map(k=>cs.find(c=>c.cls===k).key)))throw Error('초월');
    D.mercTidy(saved);D.pSync(saved);
    saved.hall={v:1,c:D.hallSnap(saved,'h')};
    D.ui.load=()=>saved;
    window.before=JSON.stringify(saved);
  });
  const at=async n=>{await p.evaluate(n=>window.now=base+n,n);await L.sleep(150);};
  await tap('.sr-banner');await tap('[data-practice]');
  A(await p.evaluate(()=>{
    const a=viewed.fight,h=DS.hallChampRow('me',saved.hall.c);
    const keys=[...document.querySelectorAll('.sr-drill [data-sun-skill]')];
    return a.ids.join()===['',...h.skills,h.ult].join()&&keys.map(b=>b.dataset.sunSkill).join()===a.ids.join()
      &&a.ids.filter(k=>k.startsWith('xu_')).length===3&&a.ids[1]==='zs_cavclemon'
      &&keys[0].offsetTop===keys[3].offsetTop&&keys[4].offsetTop>keys[0].offsetTop
      &&keys.every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1)
      &&document.querySelector('.sr-drill .sun-gauges').children.length===4;
  }),'전당 확정 기술과 계승기 세 개, 네 게이지');
  await shot('start');
  await tap('[data-sun-skill="zs_cavclemon"]');await at(340);
  A(await p.evaluate(()=>viewed.fight.me.mp<viewed.fight.me.mmp-20&&viewed.fight.state(1,340).cd>0&&document.querySelector('[data-heavy]').classList.contains('dim')),'성광돌파 마나·재사용');
  await tap('[data-heavy]');A(await p.evaluate(()=>!!document.querySelector('[data-heavy].booked')),'재사용 대기 중 예약');
  await tap('[data-heavy]');A(await p.evaluate(()=>!document.querySelector('.sr-drill .booked')),'두 번째 터치로 취소');
  await at(1300);await tap('[data-light]');await at(1500);
  A(await p.evaluate(()=>viewed.fight.me.gauge<100&&viewed.u.dmg>0),'평타는 행동력을 소모한다');
  await tap('[data-sun-ult]');A(await p.evaluate(()=>!!document.querySelector('[data-sun-ult].booked')),'필살기 예약');
  await p.evaluate(()=>{viewed.fight.me.uc=100;});await at(2400);
  A(await p.evaluate(()=>!document.querySelector('.sr-drill .booked')),'충전 후 한 번만 시전');
  for(let t=2450;t<4100;t+=100){
    await at(t);
    if(t===2850)await shot('lightning');
  }
  A(await p.evaluate(()=>viewed.fight.me.uc<100&&flashes.join()==='uz_cavclemon'&&!DS.skfx.stat.err),'천뢰육연각 시전과 소모');
  await tap('.sr-drill .sr-head button');
  A(await p.evaluate(()=>before===JSON.stringify(saved)),'연습으로 원본 챔프나 저장을 바꾸지 않음');
};
