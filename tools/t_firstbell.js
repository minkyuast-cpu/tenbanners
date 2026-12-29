// 격리한 단독 연습. 320, 390, 가로에서 첫 타격부터 마지막까지.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=f=>p.evaluate(f);
  await L.sleep(1100);
  if(process.env.TURN){await ev(()=>DS.upright.fake(90));await p.setViewportSize({width:844,height:390});await L.sleep(500);A(await ev(()=>DS.upright.on()===90&&innerWidth===390),'가로에서 세로 유지');}
  await ev(()=>{
    const R=DS.sunRaid,field=R.field,paint=DS.paintMap;
    const art=R.bell.art,boss=art.boss;
    art.boss=function(...args){window.paintedPhase=args[3];return boss.apply(this,args);};
    window.floors=[];
    DS.paintMap=function(m,...args){
      if(m.rows.length===17&&m.rows[0].length===17)floors.push(m.theme);
      return paint.call(this,m,...args);
    };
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
  const art=await ev(async()=>{
    const D=DS,A=D.sunRaid.bell.art;
    await new Promise(resolve=>{if(D.blWhen(['winterbell'],resolve))resolve();});
    const src=D.blImg('winterbell'),cv=document.createElement('canvas');
    cv.width=cv.height=360;
    const g=cv.getContext('2d',{willReadFrequently:true});
    function frame(phase,elapsed,t,calm){
      g.clearRect(0,0,360,360);g.save();g.translate(180,265);
      A.boss(g,31,t,phase,elapsed,t%1,t%1,t%1,Math.sin(t),calm,0);
      if(!g.imageSmoothingEnabled||g.globalAlpha!==1||g.getTransform().e!==180)throw Error('관절 좌표 복원');
      g.restore();
      const d=g.getImageData(0,0,360,360).data;
      let n=0,col=new Set(),hash=0;
      for(let i=3;i<d.length;i+=4)if(d[i]>50){
        n++;col.add((d[i-3]<<16)|(d[i-2]<<8)|d[i-1]);hash=(hash*31+d[i-2]+i)|0;
      }
      if(n<3700||col.size<320)throw Error('원화 누락 '+[phase,elapsed,n,col.size]);
      if(phase===1&&col.size>2100)throw Error('첫 막의 도트 명암과 테두리 확인 '+col.size);
      return hash;
    }
    const states=[frame(1,0,0),frame(1,0,.7),frame(3,0,.7),frame(4,490,.3),frame(4,997,.4),frame(4,2500,.4)];
    return src.width===src.height&&src.width>=600&&new Set(states).size===states.length&&
      frame(1,0,0,true)===frame(1,0,.7,true)&&frame(4,500,0,true)===frame(4,2300,.64,true);
  });
  A(art,'방울과 앞발, 눈, 마지막 막 전환과 동작 줄이기');
  const wishes=await ev(()=>{
    const cv=document.createElement('canvas'),art=DS.sunRaid.bell.art;
    cv.width=320;cv.height=640;
    const g=cv.getContext('2d',{willReadFrequently:true});
    function intro(t,calm){
      const labels=[];
      art.intro(g,320,640,t,calm,(_,text)=>labels.push(text));
      const data=g.getImageData(0,0,320,640).data;
      let left=0,right=0,hash=0;
      for(let i=0;i<data.length;i+=4){
        const x=i/4%320,y=i/1280|0;
        hash=(hash*31+data[i]+data[i+1])|0;
        if(y>290&&y<380&&data[i]>162&&data[i+1]<87&&data[i+2]<88){
          if(x>35&&x<110)left++;
          if(x>210&&x<285)right++;
        }
      }
      return {left,right,hash,lines:labels.join(' ')};
    }
    const first=intro(0,false),end=intro(2.4,false),still=intro(0,true);
    return end.lines.includes('붉은 양의 해')&&end.lines.includes('소원 끈')&&
      end.left>first.left+100&&end.right>first.right+100&&still.left>100&&still.right>100&&
      still.hash===intro(3.6,true).hash&&g.getTransform().isIdentity;
  });
  A(wishes,'두 뿔에 소원 끈이 감기고 동작 줄이기에서는 완성된 모습 유지');
  await ev(()=>window.now=3600);
  await p.waitForFunction(()=>view.intro&&view.time===3600);
  await shot('wishes');
  await go(10);await p.tap('[data-light]');await go(930);
  A(await ev(()=>view.peers.length===2&&view.u.dmg>0&&view.fight.pack().hits.length),'직접 평타, 연습 동료 둘');
  await go(3100);await fit();await shot('charge');
  A(await ev(()=>floors.join(',')==='snow'),'설원은 전투 시작 때 한 번만 생성');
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
  A(await ev(()=>paintedPhase===4),'전투가 끝난 결과 화면에서도 마지막 막의 모습 유지');
  await p.tap('[data-retry]');await L.sleep(410);
  A(await ev(()=>document.querySelectorAll('.sr-room:not(.ghost)').length===1&&!document.querySelector('.sr-head').textContent.includes('늑대')),'새 연습에서 정체 숨김');
};
