// 저장이나 로그인 없이 손으로 피하고 반격한다. 연습 타격은 전당과 추첨에 닿을 수 없다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert, sleep=L.sleep, ev=f=>p.evaluate(f);
  const press=async q=>{await p.locator(q).last().tap({timeout:4500});await sleep(350);};
  const at=async t=>{
    await p.evaluate(t=>window.now=base+t,t);
    await p.waitForFunction(t=>{
      const retry=document.querySelector('.sr-drill [data-retry]');
      return t>=30000 ? retry&&!retry.hidden : window.last&&last.time===t;
    },t,{timeout:4500});
  };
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
      const g=cv.getContext('2d'),arc=g.arc;
      g.arc=function(x,y,r){
        const c=Math.min(cv.clientWidth/11,cv.clientHeight/14);
        if(Math.abs(r-c*.53)<.01)window.artX=x/c-.5;
        if(Math.abs(r-c*4)<.01)window.ringX=x/c-.5;
        return arc.apply(this,arguments);
      };
      b.paint=a=>{window.last=a;paint(a);};return b;
    };
  });
  await press('.sr-banner');await press('[data-practice]');
  A(await ev(()=>last.drill&&last.battle&&!last.peers.length&&last.u.y===8&&document.querySelector('.sr-drill header b').textContent.includes('어스름')),'비로그인 단독 연습');
  await at(2100);await shot('warning');
  A(await ev(()=>DS.sunRaid.red(last.p,last.u)&&last.p.push===2),'첫 낙뢰 경고');
  await at(4620);await shot('push');
  await at(5180);
  A(await ev(()=>last.u.hp===DS.sunRaid.stats(last.u.hero).hp-508&&last.u.y===10),'낙뢰 한 번에 두 칸 밀림');
  A(await ev(()=>last.fight.state(0,last.time).far&&document.querySelector('[data-light].dim')&&
    last.fight.state(1,last.time).ready&&!document.querySelector('[data-heavy].dim')),'평타는 닿지 않아도 긴 기술은 닿음');
  await move(5,8);await at(5440);await at(5650);
  await press('[data-light]');
  A(await ev(()=>last.u.y===8&&last.u.kind===1&&last.u.dmg>0),'금빛 원 안으로 돌아가 공격');
  await press('.sr-drill .sr-head button');await press('[data-practice]');
  await ev(()=>{window.base=now;});
  await at(2120);await move(4,8);await at(2200);
  A(await ev(()=>last.u.x===4&&last.fight.me.gauge<100&&artX>4&&artX<5),'이동 비용과 두 칸 사이 보행 프레임');
  await at(2410);A(await ev(()=>Math.abs(artX-4)<.01),'한 칸 도착');
  await at(4590);
  A(await ev(()=>last.u.focus===1&&last.u.dmg===0&&last.u.hp===DS.sunRaid.stats(last.u.hero).hp),'다시 시작해 직접 회피');
  await press('[data-heavy]');await at(4730);await shot('counter');
  A(await ev(()=>last.u.kind===3&&last.u.dmg>0&&last.fight.state(1,4730).cd>0&&document.querySelector('[data-heavy]').classList.contains('dim')),'반격과 재사용 시간');
  await at(6000);await shot('advance');
  A(await ev(()=>ringX>2&&ringX<5),'보스가 이동하는 동안 사거리 원도 이동');
  for(let i=1;i<6;i++){
    // 다섯째와 여섯째가 이어지는 박자와 화면에 표시되는 실제 피격 시각을 따른다.
    const {at:cue,hit}=await p.evaluate(i=>DS.sunRaid.pattern(last.u.d,i),i);
    await at(cue+100);
    if(i===1){await shot('second');A(await ev(()=>Math.abs(ringX-2)<.01),'경고에 맞춰 보스가 멈춤');}
    const safe=await ev(()=>{
      const cells=[],u=last.u,b=DS.sunRaid.bossAt(u.d,last.time);
      for(let y=4;y<14;y++)for(let x=0;x<11;x++)if((y>=b.y||Math.abs(x-b.x)>1.5)&&!DS.sunRaid.red(last.p,{x,y}))
        cells.push([x,y,last.p.i,Math.hypot(x-u.x,y-u.y)]);
      return cells.sort((a,b)=>a[3]-b[3])[0];
    });
    A(safe[2]===i,'실전과 같은 공격 '+(i+1));
    await move(...safe);
    for(let j=1;j<=9;j++)await at(cue+100+180*j);
    await at(hit+100);
    A(await ev(()=>!DS.sunRaid.red(last.p,last.u)&&last.u.hp===DS.sunRaid.stats(last.u.hero).hp),'안전한 칸에서 무피해');
  }
  await at(30100);await shot('done');
  A(await ev(()=>!!document.querySelector('.sr-drill [data-retry]')&&document.querySelector('.sr-drill .sr-alert').textContent.includes('완료')),'30초 뒤 종료');
  await press('[data-retry]');
  A(await ev(()=>last.u.hp>0&&last.u.dmg===0&&!last.u.dead&&last.u.tick===-1),'재시작 초기화');
  await ev(()=>window.now=DS.sunRaid.first);await sleep(890);
  A(await ev(()=>!document.querySelector('.sr-drill')&&document.querySelector('[data-practice]').hidden&&sent===0&&JSON.stringify(DS.G.save)===prior),'개전 시각 연습 자동 종료 · 저장과 전당과 보상 무변경');
};
