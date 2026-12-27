// 새 저장의 한빛탑 연습만 연다. 직접 피한 후 기술 예약, 취소와 피격을 각기 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=f=>p.evaluate(f);
  await L.sleep(850);
  await ev(()=>{
    const D=DS,R=D.sunRaid,field=R.field;
    window.start=R.first-4000000;window.now=start;D.sunNet.now=()=>now;
    window.saved=D.newSave('연습','cav');D.ui.load=()=>saved;
    window.prev=JSON.stringify(saved);
    R.field=cv=>{
      const board=field(cv),paint=board.paint;
      board.paint=a=>{paint(a);window.frameData=a;};
      return board;
    };
  });
  const tap=async q=>{await p.locator(q).last().tap({timeout:7500});await L.sleep(170);};
  const at=async t=>{
    await p.evaluate(t=>window.now=start+t,t);
    await p.waitForFunction(t=>window.frameData&&frameData.time===t,t,{timeout:5000});
  };
  async function walk(x,y){
    const xy=await p.evaluate(([x,y])=>{
      const r=document.querySelector('.sr-drill canvas').getBoundingClientRect(),c=Math.min(r.width/11,r.height/14);
      return DS.upright.toScreen(r.left+r.width/2+(x-5)*c,r.top+r.height/2+(y-6.5)*c);
    },[x,y]);
    await p.touchscreen.tap(...xy);
    await L.sleep(140);
  }
  await tap('.sr-banner');await tap('[data-practice]');
  await at(2250);await shot('storm');
  await walk(4,8);await at(2620);
  A(await ev(()=>frameData.u.x===4&&frameData.evading&&frameData.fight.me.gauge<100),'행동력으로 직접 회피');
  await tap('[data-heavy]');await at(2900);await shot('ready');
  A(await ev(()=>frameData.primed&&frameData.u.dmg===0&&frameData.fight.me.mp===frameData.fight.me.mmp&&document.querySelector('[data-heavy].riposte')),'공격이 미리 나가지 않음');
  await tap('[data-heavy]');await at(3200);
  A(await ev(()=>!frameData.primed&&!document.querySelector('.sr-drill .booked')),'한 번 더 눌러 취소');
  await tap('[data-heavy]');await at(4499);
  A(await ev(()=>frameData.primed&&!frameData.u.dmg),'낙뢰 직전까지 예약 유지');
  await at(4500);await at(4630);await shot('reply');
  await at(4850);await at(5100);
  A(await ev(()=>{
    const a=frameData;
    return a.u.dmg>0&&a.u.kind===3&&a.u.tick===0&&!a.primed&&!document.querySelector('.sr-drill .booked')&&
      a.fight.pack().used===4500&&a.fight.me.mp<a.fight.me.mmp&&a.fight.me.hp===a.fight.me.mhp;
  }),'회피가 확정된 순간에만 성광돌파로 반격');
  await at(7100);await walk(4,6);await at(7400);await at(7650);
  await tap('[data-light]');await at(7850);
  A(await ev(()=>frameData.primed&&frameData.u.y===6),'다음 공격을 피하며 평타 선택');
  await walk(4,7);await at(8200);await at(9300);await at(9450);await shot('wound');
  A(await ev(()=>frameData.wound&&!frameData.primed&&!document.querySelector('.sr-drill .booked')&&frameData.fight.pack().used===4500),'위험한 칸에 돌아오면 맞고 반격 취소');
  await at(12100);await shot('blade');await at(16900);await shot('sun');
  await at(22150);await shot('eclipse');
  await walk(3,7);await at(23000);
  A(await ev(()=>frameData.p.k===4&&!DS.sunRaid.red(frameData.p,frameData.u)),'일식의 틈에 한 칸 걸어 들어감');
  await at(24310);await at(25110);await shot('leap');
  A(await ev(()=>DS.sunRaid.bossAt(0,frameData.time).leap>.99),'보스가 다리 건너로 뜀');
  await at(26000);await shot('backfire');
  A(await ev(()=>frameData.p.k===5&&DS.sunRaid.red(frameData.p,frameData.u)),'직전 안전지대에 돌아온 불길');
  await walk(4,7);await at(26600);await tap('[data-light]');await at(27890);await at(28000);
  A(await ev(()=>frameData.u.kind===3&&frameData.fight.pack().used===27890&&frameData.u.tick===5),'두 번째 길에서 나와 평타 반격');
  await tap('.sr-drill [data-close]');
  A(await ev(()=>JSON.stringify(saved)===prev),'실제 저장에 영향 없음');
  // 보병은 회피 도중 방어를 먼저 올리고 반격은 하지 않을 수도 있다.
  await L.sleep(500);
  await ev(()=>{
    const D=DS;
    window.start=now;window.frameData=null;
    window.saved=D.newSave('연습','inf');
    const h=saved.chars[saved.hero];h.L=h.ps.L=95;D.pSync(saved);
    saved.hall={v:1,c:D.hallSnap(saved,'h')};
    window.prev=JSON.stringify(saved);
  });
  await tap('[data-practice]');await at(2300);await walk(4,8);await at(2700);
  await tap('[data-sun-skill="cmd_inf"]');await at(2850);
  A(await ev(()=>frameData.evading&&!frameData.primed&&frameData.fight.pack().used===2700&&
    frameData.fight.me.mp<frameData.fight.me.mmp),'방패 올려는 회피를 기다리지 않음');
  await at(4500);await at(5500);
  A(await ev(()=>!frameData.u.dmg&&frameData.u.focus&&JSON.stringify(saved)===prev),'공격을 고르지 않으면 자동으로 때리지 않음');
  await tap('.sr-drill [data-close]');
};
