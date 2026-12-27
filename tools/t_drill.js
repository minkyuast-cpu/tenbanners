// 저장이나 로그인 없이 손으로 피하고 반격한다. 연습 타격은 전당과 추첨에 닿을 수 없다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert, sleep=L.sleep, ev=f=>p.evaluate(f);
  const press=async q=>{await p.locator(q).last().tap({timeout:4500});await sleep(350);};
  const at=async t=>{await p.evaluate(t=>window.now=base+t,t);await sleep(145);};
  const move=async(x,y)=>{
    const xy=await p.evaluate(([x,y])=>{
      const cv=document.querySelector('.sr-drill canvas'),box=cv.getBoundingClientRect();
      const c=Math.min(box.width/11,box.height/14);
      return DS.upright.toScreen(box.left+box.width/2+(x-5)*c,box.top+box.height/2+(y-6.5)*c);
    },[x,y]);
    await p.touchscreen.tap(...xy);await sleep(100);
  };
  await sleep(900);
  await ev(()=>{
    const D=DS,N=D.sunNet,R=D.sunRaid;
    window.base=R.first-2400000;window.now=base;N.now=()=>now;
    window.prior=JSON.stringify(D.G.save);window.sent=0;
    function forbidden(){window.sent++;throw Error('연습이 실전 기록에 접근');}
    N.join=N.claim=R.draw=D.asura.grant=forbidden;
    const field=R.field;
    R.field=cv=>{
      const b=field(cv),paint=b.paint;
      b.paint=a=>{window.last=a;paint(a);};return b;
    };
  });
  await press('.sr-banner');await press('[data-practice]');
  A(await ev(()=>last.drill&&last.battle&&!last.peers.length&&last.u.y===8&&document.querySelector('.sr-drill header b').textContent.includes('어스름')),'비로그인 단독 연습');
  await at(2100);await shot('warning');
  A(await ev(()=>DS.sunRaid.red(last.p,last.u)&&last.p.push===2),'첫 낙뢰 경고');
  await at(4620);await shot('push');
  await at(5180);
  A(await ev(()=>last.u.hp===DS.sunRaid.stats(last.u.hero).hp-508&&last.u.y===10&&document.querySelector('[data-heavy]').disabled),'두 칸 밀려 사거리 밖');
  await move(5,8);await at(5440);await at(5650);
  await press('[data-light]');
  A(await ev(()=>last.u.y===8&&last.u.kind===1&&last.u.dmg>0),'금색 선으로 돌아가 공격');
  await press('.sr-drill .sr-head button');await press('[data-practice]');
  await ev(()=>{window.base=now;});
  await at(2120);await move(4,8);await at(2410);await at(4590);
  A(await ev(()=>last.u.focus===1&&last.u.dmg===0&&last.u.hp===DS.sunRaid.stats(last.u.hero).hp),'다시 시작해 직접 회피');
  await press('[data-heavy]');await at(4730);await shot('counter');
  A(await ev(()=>last.u.kind===3&&last.u.dmg>0&&document.querySelector('[data-heavy]').disabled),'반격과 재사용 시간');
  for(let i=1;i<6;i++){
    await at(2100+4800*i);
    const safe=await ev(()=>{
      for(let y=4;y<=8;y++)for(let x=1;x<10;x++)if(!DS.sunRaid.red(last.p,{x,y}))return [x,y,last.p.i];
    });
    A(safe[2]===i,'실전과 같은 공격 '+(i+1));
    await move(...safe);
    for(let j=1;j<=9;j++)await at(2100+4800*i+155*j);
    await at(4600+4800*i);
    A(await ev(()=>!DS.sunRaid.red(last.p,last.u)&&last.u.hp===DS.sunRaid.stats(last.u.hero).hp),'안전한 칸에서 무피해');
  }
  await at(30100);await shot('done');
  A(await ev(()=>!!document.querySelector('.sr-drill [data-retry]')&&document.querySelector('.sr-drill .sr-alert').textContent.includes('완료')),'30초 뒤 종료');
  await press('[data-retry]');
  A(await ev(()=>last.u.hp>0&&last.u.dmg===0&&!last.u.dead&&last.u.tick===-1),'재시작 초기화');
  await ev(()=>window.now=DS.sunRaid.first);await sleep(890);
  A(await ev(()=>!document.querySelector('.sr-drill')&&document.querySelector('[data-practice]').hidden&&sent===0&&JSON.stringify(DS.G.save)===prior),'개전 시각 연습 자동 종료 · 저장과 전당과 보상 무변경');
};
