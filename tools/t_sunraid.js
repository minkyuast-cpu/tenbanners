// 격리한 저장과 전당 두 자리로 입장부터 검 수령까지. 실제 게임 서버에는 쓰지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=f=>p.evaluate(f),sleep=L.sleep;
  const tap=async q=>{await p.locator(q).last().tap({timeout:4500});await sleep(340);};
  const go=async t=>{await p.evaluate(v=>window.now=DS.sunRaid.first+v,t);await sleep(240);};
  const fit=()=>ev(()=>[...document.querySelectorAll('.sr-pop:not(.ghost) .sr-scroll,.sr-banner,.sr-details')].every(el=>el.scrollWidth<=el.clientWidth+1));
  await sleep(1300);await shot('title');await tap('.sr-banner');A(await fit(),'시작 화면과 공지');
  A(await ev(()=>document.querySelector('.sr-details').textContent.includes('21:30 대기실 · 22:00 개전')),'한국 시각 공지');
  // 8.9.24: 맨 위 공지는 판마다 바뀐다 (지금은 두 검의 기술 변경을 알린다). 추첨 전 안내 창만 본다.
  A(await ev(()=>!document.querySelector('.sr-pop').textContent.includes('真')),'추첨 전에는 일반 검만 소개');
  await shot('notice');await tap('[data-preview]');await sleep(350);await shot('weapon');
  await tap('.asura-preview .nav-exit');await tap('.sr-head [data-close]');
  await L.newGame(p,{cls:'inf',plain:true,name:'한빛'});await L.closeAll(p);
  await ev(()=>{
    const D=DS,S=D.G.save;
    D.G.quiet=true;const h=S.chars[S.hero];h.L=h.ps.L=95;D.pSync(S);
    D.hallMock({me:'testHero',docs:{}});
    S.hall={v:1,c:D.hallSnap(S,'h')};
    const docs=window.fakeDocs={testHero:{c:S.hall.c,al:'물결'}},readers=new Set();
    window.now=D.sunRaid.first-1799000;D.sunNet.now=()=>window.now;
    D.OnlineBE={ts:()=>null};
    const doc=id=>({id,data:()=>docs[id],exists:!!docs[id]});
    const snap=()=>({docs:Object.keys(docs).map(doc)});
    window.broadcast=()=>readers.forEach(cb=>cb(snap()));
    const db={doc:path=>path.split('/')[1],collection:()=>({where:()=>({
      get:async()=>snap(),onSnapshot(...args){
        const cb=args.length===3?args[1]:args[0];readers.add(cb);cb(snap());return ()=>readers.delete(cb);
      }
    })}),runTransaction:async fn=>{
      const value=await fn({get:async id=>doc(id),update(id,d){Object.assign(docs[id],d);}});
      window.broadcast();return value;
    }};
    D.Online={st:'ready',db,uid:'testHero'};D.hallOpen();
  });
  await sleep(450);await tap('.hallov .sr-entry');await tap('[data-join]');
  A(await ev(()=>!!document.querySelector('.sr-room')),'대기실 진입');
  A(await ev(()=>document.querySelector('.sr-share').textContent.includes('기여율 0.00%')),'대기실 기여 표시');
  await ev(()=>{
    const d=fakeDocs.testHero,peer=JSON.parse(JSON.stringify(d));
    const c=JSON.parse(peer.lv.sun.c);c.name='갑천';peer.al='단풍';
    Object.assign(peer.lv.sun,{x:8,y:10,c:JSON.stringify(c),ct:now,chat:'같이 피하자!'});
    fakeDocs.testPeer=peer;broadcast();
  });
  await p.fill('.sr-room input','한빛탑에서 만나요');await tap('.sr-room form button:not([data-warmup])');
  A(await ev(()=>/단풍의 갑천.*같이 피하자/.test(document.querySelector('.sr-talk').textContent)&&fakeDocs.testHero.lv.sun.chat==='한빛탑에서 만나요'),'서로의 채팅을 봄');
  async function move(x,y){
    const xy=await ev(()=>{
      const cv=document.querySelector('.sr-board canvas'),z=cv.getBoundingClientRect();
      return [z.left,z.top,z.width,z.height];
    });
    const [l,t,w,h]=xy,c=Math.min(w/11,h/14);
    const pos=await p.evaluate(([a,b])=>DS.upright.toScreen(a,b),[l+w/2+(x-5)*c,t+h/2+(y-6.5)*c]);
    await p.touchscreen.tap(...pos);
    for(let n=0;n<10;n++){await ev(()=>{window.now+=187;});await sleep(125);}
  }
  await move(0,6);await sleep(1550);await shot('lobby');
  A(await ev(()=>document.querySelector('.sr-life b').textContent.includes('밤 10시 시작')),'개전 시각');
  A(await ev(()=>fakeDocs.testHero.lv.sun.x===0&&fakeDocs.testHero.lv.sun.y===6),'탭으로 걸어서 이동');
  await tap('.sr-room [data-warmup]');
  await tap('.sr-drill [data-heavy]');
  A(await ev(()=>document.querySelector('.sr-drill [data-heavy]').classList.contains('dim')&&fakeDocs.testHero.lv.sun.dmg===0),'대기실에서 연습해도 실전 기여 없음');
  await go(3900);await shot('intro');
  A(await ev(()=>!document.querySelector('.sr-drill')&&document.querySelectorAll('.sr-room').length===1),'연습 중 개전해도 원래 방 서막으로 복귀');
  A(await ev(()=>document.querySelector('.sr-talk').hidden&&document.querySelector('.sr-fight').hidden),'서막에 채팅과 전투 버튼을 숨김');
  await go(11100);
  await ev(()=>{
    const copy=fakeDocs.testPeer;
    for(let i=0;i<9;i++){
      const id=i?'guest'+i:'testPeer';
      const d=fakeDocs[id]=JSON.parse(JSON.stringify(copy));d.al=['단풍','소나무','맑은하늘','기린','들꽃','새벽별','바다','구름','별빛'][i];
      Object.assign(d.lv.sun,{at:now,x:[0,1,3,3,4,5,7,8,9][i],y:[6,7,6,8,8,8,7,5,9][i],active:1,chat:'',ct:0});
    }
    broadcast();
  });
  await sleep(340);await shot('red');
  A(await ev(()=>document.querySelector('.sr-room .sr-head span').textContent.includes('10명')),'내 칸에 동료가 겹친 열 명의 전투');await move(3,6);await go(13600);
  await tap('[data-heavy]');await go(14400);await shot('counter');
  A(await ev(()=>document.querySelector('[data-heavy]').classList.contains('dim')),'전당 기술 재사용 금지');
  await sleep(1750);
  A(await ev(()=>fakeDocs.testHero.lv.sun.fight.mp<fakeDocs.testHero.c.mp*100&&
    document.querySelector('[data-heavy]').dataset.sunSkill===DS.sunNet.hero().skills[0]),'전당 기술과 마나 사용량 동기화');
  A(await ev(()=>fakeDocs.testHero.lv.sun.kind===3&&fakeDocs.testHero.lv.sun.dmg>0),'회피 반격과 누적 전송');
  await go(15100);await tap('[data-light]');await sleep(1700);
  A(await ev(()=>fakeDocs.testHero.lv.sun.kind===1),'직접 일반 공격');
  await go(245000);await shot('down');await sleep(1500);
  A(await ev(()=>!!fakeDocs.testHero.lv.sun.dead),'가만히 있으면 쓰러짐');
  const death=await ev(()=>{
    const v=fakeDocs.testHero.lv.sun;
    return {dmg:v.dmg,ready:v.retryAt-DS.sunRaid.first};
  });
  A(death.ready>300000&&death.dmg>0,'사망 시각 기준 재도전');
  await tap('.sr-room [data-close]');await tap('.hallov .sr-entry');await tap('[data-join]');
  await go(246000);
  A(await ev(()=>!document.querySelector('[data-return]').disabled&&document.querySelector('.sr-share').textContent.includes('100.00%')),'첫날은 재접속 후 5분을 기다리지 않고 기존 기여율 유지');
  await ev(()=>{
    const a=fakeDocs.testHero.lv.sun,b=fakeDocs.testPeer.lv.sun;
    Object.assign(b,{dmg:a.dmg*3,act:now-300,at:now});broadcast();
  });
  await sleep(350);await shot('waiting');
  A(await ev(()=>document.querySelector('.sr-share').textContent.includes('25.00%')),'대기실에서도 동료의 새 피해를 반영');
  await go(246500);await tap('[data-return]');await shot('return');
  A(await p.evaluate(n=>{
    const v=fakeDocs.testHero.lv.sun;
    return !v.dead&&v.dmg===n&&v.hp>0&&!document.querySelector('.sr-keys').hidden&&document.querySelector('.sr-share').textContent.includes('25.00%');
  },death.dmg),'첫날 즉시 내 기록 그대로 재합류');
  await tap('[data-light]');await go(247400);await sleep(1750);
  A(await p.evaluate(n=>fakeDocs.testHero.lv.sun.dmg>n,death.dmg),'복귀 후 기존 피해에 누적');
  await go(1800000);await go(1813000);await sleep(400);await shot('failNight');
  A(await ev(()=>/다시 모여요/.test(document.querySelector('.sr-pop').textContent)&&!DS.asura.has(DS.G.save)),'실패하면 보상 없음');
  await tap('.sr-pop [data-close]');await go(86400000-60000);await tap('.hallov .sr-entry');await tap('[data-join]');
  A(await ev(()=>fakeDocs.testHero.lv.sun.d===1&&fakeDocs.testHero.lv.sun.dmg===0&&!fakeDocs.testHero.lv.sun.dead),'다음 날 다시 개방');
  await go(86400000+16000);
  await ev(()=>{
    // 같은 비율의 축소 모형으로 마지막 두 타격만 전달한다.
    if(document.querySelector('.sr-life b').textContent!=='637,500 / 637,500')throw Error('다음 회차 체력');
    DS.sunRaid.hp=40000;
    const own=fakeDocs.testHero.lv.sun;
    Object.assign(own,{dmg:Math.round(DS.sunRaid.maxHp(1)*.8),act:now-1800,at:now});
    const b=fakeDocs.testPeer.lv.sun;
    Object.assign(b,{d:1,dmg:DS.sunRaid.maxHp(1)-own.dmg,act:now-500,at:now,joined:own.joined});
    // 서로 다른 두 분기에서 당첨자와 미당첨자의 수령 화면을 모두 검사한다.
    const hero=DS.sunNet.hero();
    for(let i=0;i<100;i++){
      const fixture=[{id:'testHero',hero,...own},{id:'testPeer',hero,...b}];
      if((DS.sunRaid.draw(fixture,1).winner.id==='testHero')===(innerWidth===320))break;
      own.dmg--; b.dmg++;
    }
    broadcast();
  });
  await sleep(300);await go(86400000+30000);await sleep(1700);
  await shot('wheel');await sleep(3600);
  const mine=await ev(()=>document.querySelector('[data-claim]').textContent.includes('真'));
  A(mine===await ev(()=>innerWidth===320),'기기마다 미리 정한 당첨 분기');
  A(await fit(),'전투 결과와 당첨자 안내');
  A(await ev(()=>document.querySelector('.sr-trophy').textContent.includes('真아수라파천검')),'추첨 후 특별 보상 공개');
  A(await ev(()=>[...document.querySelectorAll('.sr-list b')].some(b=>b.textContent.includes('단풍의갑천'))),'돌림판 기여 목록의 지휘관과 영웅');
  await shot('winner');await tap('.sr-trophy');await sleep(320);
  A(await ev(()=>document.querySelector('.asura-preview').textContent.includes('真아수라파천무')),'보상 시연');
  await tap('.asura-preview .nav-exit');
  await tap('[data-claim]');
  A(await ev(()=>!!fakeDocs.testHero.lv.sun.prize),'참여한 저장에 검 수령');
  A(await ev(()=>!!fakeDocs.testHero.lv.sun.claim)===mine,'당첨자만 추첨 기록');
  A(await p.evaluate(won=>[DS.G.save,DS.ui.load()].every(s=>DS.asura.has(s,won)&&!DS.asura.has(s,!won)),mine),'각자 자기 검 한 자루만 가방과 저장에 남음');
  await tap('[data-claim]');
  await go(172800000);await tap('.hallov .sr-entry');
  A(await ev(()=>document.querySelector('[data-join]').textContent.includes('결과')),'승리 후에는 다시 열리지 않음');
  A(await ev(()=>document.querySelector('.sr-details p').textContent.includes('쓰러뜨렸어요')),'종료 후 전투 합류 안내 대신 승리 기록');
  const paid=await ev(()=>JSON.stringify(fakeDocs));
  await tap('[data-practice]');
  A(await ev(()=>!!document.querySelector('.sr-drill')),'성공 뒤에도 연습 가능');
  await tap('.sr-drill [data-close]');
  A(paid===await ev(()=>JSON.stringify(fakeDocs)),'연습 후 수령 기록 유지');
  console.log('추첨 결과',mine?'나':'동료');
};
