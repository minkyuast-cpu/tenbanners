// 격리한 단독 연습. 320, 390, 가로에서 첫 타격부터 마지막까지.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=f=>p.evaluate(f);
  await L.sleep(1100);
  if(process.env.TURN){await ev(()=>DS.upright.fake(90));await p.setViewportSize({width:844,height:390});await L.sleep(500);A(await ev(()=>DS.upright.on()===90&&innerWidth===390),'가로에서 세로 유지');}
  await ev(()=>{
    const R=DS.sunRaid,field=R.field;
    window.now=0;
    DS.sunNet.now=()=>window.now;
    R.field=cv=>{
      const scene=field(cv),paint=scene.paint;
      scene.paint=a=>{window.view=a;paint(a);};
      return scene;
    };
    window.oldSave=JSON.stringify(localStorage);
    R.bell.practice(document.body);
  });
  const go=async t=>{
    await p.evaluate(t=>window.now=t+4200,t);
    await p.waitForFunction(t=>window.view&&view.time===t||document.querySelector('[data-retry]'),t,{timeout:5000});
  };
  const fit=async()=>A(await ev(()=>{
    const el=document.querySelector('.sr-room .sheet'),cv=el.querySelector('canvas');
    return el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1&&cv.clientWidth>0&&cv.clientHeight>0;
  }),'조작부와 전장 크기');
  await L.sleep(400);await shot('intro');await fit();
  await go(10);await p.tap('[data-light]');await go(930);
  A(await ev(()=>view.peers.length===2&&view.u.dmg>0&&view.fight.pack().hits.length),'직접 평타, 연습 동료 둘');
  await go(3100);await fit();await shot('charge');
  A(await ev(()=>view.p.move===0&&DS.sunRaid.red(view.p,view.u)),'돌진 경고');
  const q=await ev(()=>{
    const cv=document.querySelector('.sr-room canvas'),r=cv.getBoundingClientRect(),c=Math.min(cv.clientWidth/11,cv.clientHeight/14);
    const x=8.5*c+(cv.clientWidth-c*11)/2,y=8.5*c+(cv.clientHeight-c*14)/2;
    return DS.upright.toScreen(r.left+x,r.top+y);
  });
  await p.touchscreen.tap(...q);
  for(const t of [3380,3630,3900,4620])await go(t);
  A(await ev(()=>view.u.x===8&&view.u.focus===1),'직접 이동해 회피와 반격 준비');
  for(let t=5000;t<78600;t+=500){
    await go(t);
    if(await ev(()=>!!document.querySelector('[data-retry]')))break;
    if(await ev(()=>view.time<view.u.course.reveal&&document.querySelector('.sr-room').textContent.includes('늑대')))throw Error('정체가 일찍 보임');
    if(t===20000||t===39500||t===27500||t===58500){
      const detail=await ev(()=>{
        const {time:t,p,u:{course:c}}=view,phase=c.phase(t),a=DS.sunRaid.bell.art;
        const sky=a.weather(t,phase,c,p,false),lite=a.weather(t,phase,c,p,true);
        return {phase,eye:sky.eye,rain:sky.rain,change:sky.change,lite:lite.rain||lite.rift};
      });
      A(!detail.lite&&(t===27500?detail.rain:t===58500?detail.change&&detail.phase===4:detail.eye>.9),'산양 눈과 별똥별, 마지막 탈과 간소화 '+t);
    }
    if([20000,22000,27500,28000,37500,39500,42000,57000,58000,58500,59000,61200,70000].includes(t))await shot(String(t));
    if(t===37500)A(await ev(()=>view.p.freeze),'얼음 숨');
    if(t===58000)A(await ev(()=>document.querySelector('.sr-head').textContent.includes('늑대')),'마지막 막에만 공개');
    if(t%2500===0)await ev(()=>document.querySelector('[data-light]').click());
  }
  await go(78700);await fit();await shot('result');
  A(await ev(()=>document.querySelector('[data-retry]')&&oldSave===JSON.stringify(localStorage)),'연습 종료, 저장 그대로');
  await p.tap('[data-retry]');await L.sleep(410);
  A(await ev(()=>document.querySelectorAll('.sr-room:not(.ghost)').length===1&&!document.querySelector('.sr-head').textContent.includes('늑대')),'새 연습에서 정체 숨김');
};
