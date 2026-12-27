// 연습의 시계만 멈춘다. 보스와 바닥은 화면에서 누르고, 기술은 손가락으로 끌어 실제 판정을 받는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=(f,a)=>p.evaluate(f,a),cd=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  const tap=q=>p.locator(q).last().tap({timeout:7500});
  const wait=(f,a)=>p.waitForFunction(f,a,{timeout:5000});
  await L.sleep(850);
  await ev(()=>{
    const D=DS,R=D.sunRaid,field=R.field;
    window.base=R.first-4000000;window.now=base;D.sunNet.now=()=>now;
    window.saved=D.newSave('연습','cav');D.ui.load=()=>saved;
    window.before=JSON.stringify(saved);
    R.field=cv=>{
      const board=field(cv),paint=board.paint;
      board.paint=a=>{paint(a);window.viewed=a;};
      return board;
    };
  });
  async function at(t){
    await ev(t=>window.now=base+t,t);
    await wait(t=>window.viewed&&viewed.time===t,t);
  }
  const point=(x,y)=>ev(([x,y])=>{
    const r=document.querySelector('.sr-drill canvas').getBoundingClientRect(),c=Math.min(r.width/11,r.height/14);
    if(x==null){
      const b=DS.sunRaid.bossAt(viewed.u.d,viewed.time);
      x=b.x;y=b.y-1.6;
    }
    return DS.upright.toScreen(r.left+r.width/2+(x-5)*c,r.top+r.height/2+(y-6.5)*c);
  },[x,y]);
  const press=async(x,y)=>p.touchscreen.tap(...await point(x,y));
  async function drag(){
    const b=await p.locator('.sr-drill [data-heavy]').boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;
    await touch('touchStart',x,y);await touch('touchMove',x,y-22);
    await touch('touchMove',...await point());
    await wait(()=>viewed.aim&&viewed.aim.on);
    A(await ev(()=>viewed.aim.slot===1&&!viewed.aim.self&&viewed.radius===viewed.fight.state(1,viewed.time).radius&&
      viewed.radius>viewed.fight.state(0,viewed.time).radius&&!!document.querySelector('[data-heavy].aiming')),'성광돌파의 긴 사거리로 조준');
  }
  await tap('.sr-banner');await tap('[data-practice]');await L.sleep(350);await at(20);
  A(await ev(()=>[...document.querySelectorAll('.sr-drill [data-sun-skill]')].every(b=>
    b.querySelector('.sun-sock .ic')&&b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1&&
    b.getBoundingClientRect().bottom<=innerHeight+1)),'모든 기술의 문양과 이름, 비용이 화면 안에 들어옴');
  await press(4,12);await wait(()=>viewed.u.y===9);
  for(const t of [240,460,680,900])await at(t);
  A(await ev(()=>viewed.u.x===4&&viewed.u.y===12&&viewed.fight.state(0,viewed.time).far&&!viewed.fight.state(1,viewed.time).far),'평타보다 긴 기술만 닿는 칸');
  await drag();await shot('aim');
  await touch('touchMove',...await point(0,12));await wait(()=>viewed.aim&&!viewed.aim.on);
  await touch('touchEnd');await at(930);
  A(await ev(()=>!viewed.aim&&!viewed.target&&!viewed.fight.pack().used&&viewed.fight.me.mp===viewed.fight.me.mmp&&
    !document.querySelector('.sr-drill .booked')),'다른 칸에서 놓으면 이동도 시전도 하지 않음');
  await tap('[data-light]');await at(1120);
  A(await ev(()=>viewed.u.y===12&&!viewed.target&&!!document.querySelector('[data-light].booked')),'단추만 누르면 제자리에서 예약');
  await press();await wait(()=>viewed.u.y===11);
  A(await ev(()=>viewed.u.x===5&&viewed.target.y===10&&!!document.querySelector('[data-light].booked')),'보스를 찍으면 사거리까지 접근');
  await shot('chase');
  await press(4,12);await at(1360);await at(1650);
  A(await ev(()=>viewed.u.x===4&&viewed.u.y===12&&!viewed.target&&!document.querySelector('.sr-drill .booked')),'바닥으로 방향을 바꾸면 추격과 예약 취소');
  await at(2200);await press();await at(2600);await at(4499);
  A(await ev(()=>!DS.sunRaid.red(viewed.p,viewed.u)&&DS.sunRaid.red(viewed.p,{x:5,y:11})&&viewed.u.x===4&&viewed.u.y===12&&
    !viewed.target&&!viewed.u.dmg&&!!document.querySelector('[data-light].booked')),'다음 칸이 붉으면 안전한 칸에서 기다림');
  await shot('wait');
  for(const t of [4500,4700,4900,5150])await at(t);
  A(await ev(()=>viewed.u.x===5&&viewed.u.y===9&&!viewed.target&&viewed.u.dmg>0&&viewed.fight.me.hp===viewed.fight.me.mhp&&
    !document.querySelector('.sr-drill .booked')&&viewed.fight.pack().used===4900),'위험이 사라지면 한 번만 쫓아가 사거리 끝에서 평타');
  await at(6200);
  A(await ev(()=>viewed.u.y===9&&viewed.fight.pack().used===4900),'공격 뒤 보스가 움직여도 추가 추격 없음');
  await drag();await touch('touchEnd');await at(6510);await shot('cast');
  A(await ev(()=>{
    const a=viewed,f=a.fight,b=document.querySelector('[data-heavy]');
    return !a.aim&&f.pack().slot===1&&f.pack().used===6200&&f.me.mp<f.me.mmp&&f.state(1,a.time).cd>0&&
      b.querySelector('.sun-sock i').textContent&&!document.querySelector('.sr-drill .booked,.sr-drill .aiming');
  }),'놓을 때 한 번만 시전하고 재사용 시간을 표시하며 중복 예약 없음');
  // 마우스는 길게 끈 뒤에도 click을 보내므로 그 한 번 때문에 예약이 사라지지 않아야 한다.
  const b=await p.locator('.sr-drill [data-heavy]').boundingBox();
  await ev(()=>{
    window.clicks=0;
    document.querySelector('.sr-drill [data-heavy]').addEventListener('click',()=>clicks++,true);
  });
  await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
  await p.mouse.move(...await point());await wait(()=>viewed.aim&&viewed.aim.on);
  await p.mouse.up();await at(6600);
  A(await ev(()=>clicks===1&&!!document.querySelector('[data-heavy].booked')&&viewed.fight.pack().used===6200),'끌기 직후의 클릭은 무시하고 재사용 예약 유지');
  await tap('[data-heavy]');await at(6700);
  A(await ev(()=>!document.querySelector('.sr-drill .booked')),'다음 손가락 터치로 예약 취소');
  await tap('.sr-drill [data-close]');
  A(await ev(()=>JSON.stringify(saved)===before),'연습 전후 저장 일치');
};
