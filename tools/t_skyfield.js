// 격리한 저장. 천마의 온라인 계승은 두 번째 구역부터 모의 구독으로만 확인한다.
'use strict';
module.exports = async function (p,shot,L) {
  const wait = f => p.waitForFunction(f,null,{timeout:14000});
  const settled = () => p.evaluate(async()=>{
    const sheet=document.querySelector('.sky-card .sheet');
    if (!sheet) throw Error('천마 창 없음');
    await Promise.all(sheet.getAnimations().map(a=>a.finished));
  });
  const press = sel => p.locator(sel).first().click({timeout:5500});
  // 다른 프로세스에서 누름을 마치고 왕복하는 동안 첫 장면이 이미 지날 수 있다.
  // 실제 첫 프레임과 잠금 해제 프레임을 화면 시계로 기록한다.
  const watchSkip=()=>p.evaluate(()=>{
    const state=window.riteLock={};
    const observer=new MutationObserver(()=>{
      const btn=document.querySelector('.sky-rite:is([data-mercy],[data-rite]) [data-close]');
      if(!btn) return;
      if(state.first==null) {state.first=document.timeline.currentTime;state.disabled=btn.disabled;}
      if(!btn.disabled) {state.ms=document.timeline.currentTime-state.first;observer.disconnect();}
    });
    observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-mercy','data-rite','disabled']});
  });
  const audible=await p.evaluate(async()=>{
    const b=await DS.Audio.probe([['skyHail',0],['skyBow',1.4]],{secs:3.2,sr:16000});
    const d=b.getChannelData(0);
    return [[.18,.3],[.63,.77],[1.58,1.7],[1.9,2.1],[2.42,2.53]].every(([lo,hi])=>{
      const q=d.slice(lo*b.sampleRate,hi*b.sampleRate);
      return q.every(v=>Number.isFinite(v)&&Math.abs(v)<1) && q.some(v=>Math.abs(v)>.01);
    });
  });
  L.assert(audible,'첫 함성과 마지막 함성의 두 음절과 세 음절');
  await L.newGame(p,{name:'솔바람',cls:'inf',plain:true}); await L.closeAll(p);
  await p.evaluate(()=>{
    const D=DS,G=D.G,s=G.save,h=s.chars[s.hero];
    h.L=h.ps.L=110; h.ps.tz=h.ps.fz=1; h.ps.tk=D.ascKey(['inf','cav','mag']);
    D.stdGear(h,11); h.a+='+15'; h.w+='+15'; D.pSync(s); D.ultRevealed(s); s.ally='바람숲';
    D.enterZone('starfall','beyond'); G.pause=false;
  });
  // 11단 저장은 5단 필살기 안내를 이미 확인했다. 기기마다 다른 안내 지연에 기대지 않는다.
  await wait(()=>DS.G.sim.sky.u.y<28);
  await shot('walk');
  await press('#skyTrail'); await settled();
  L.assert(await p.isVisible('[data-sky-start]'),'천마 맞서기');
  L.assert(await p.evaluate(()=>DS.G.sim.sky.u.mhp===310000 && DS.G.sim.sky.state.gen===1 &&
    document.querySelector('.sky-card').textContent.includes('33초')),'초대 천마의 체력과 도전 시간');
  L.assert(await p.evaluate(()=>{
    const a=DS.skyArt,u=DS.G.sim.sky.u,b=a.effigy(u);
    const ctx=b.getContext('2d'), c=document.querySelector('.sky-card canvas');
    // 전대 천마가 사라질 때 4줄씩 40조각으로 나눈다. 손끝, 왼쪽 머리채, 옷단도 남아야 한다.
    const filled=(x,y,w,h)=>ctx.getImageData(x,y,w,h).data.some((v,i)=>i%4===3 && v>180);
    return !u.skyHero && b===a.effigy(u) && b.width===160 && b.height===160 &&
      filled(110,0,14,10) && filled(0,25,20,65) && filled(48,140,44,16) &&
      c && c.toDataURL()===a.portrait(u).toDataURL();
  }),'이천상 전용 초상과 승계 직전 전신');
  L.assert(await p.evaluate(()=>{
    const c=document.createElement('canvas'); c.width=c.height=128;
    const g=c.getContext('2d'), sim=DS.G.sim;
    function pose(time,calmN,casting,flash) {
      const v={u:{...sim.sky.u,casting},alpha:1,t:1,flash};
      g.clearRect(0,0,128,128);
      DS.skyArt.body({sim,time,calmN,lite:true},g,v,64,96,0,0,-1);
      return c.toDataURL();
    }
    const hand={sk:'sky_grip',t:.01,dur:1};
    return pose(0,false)!==pose(0,false,hand) && pose(0,false,hand)!==pose(0,false,hand,1) &&
      pose(0,true)===pose(1,true,hand,1);
  }),'시전과 피격은 자세에 반영하고 움직임 줄이기는 고정한다');
  await shot('face');
  await press('[data-sky-start]');
  await wait(()=>DS.G.sim.sky.engaged && DS.G.sim.tele.some(t=>t.u.sky));
  L.assert(await p.evaluate(()=>{
    const m=DS.G.sim, town=DS.G.save.town, why=DS.warpWhy(town);
    return why.includes('천마') && DS.travelHeld() && DS.warpTo(town)===why && DS.G.sim===m;
  }),'천마와 결투 중에는 지도로 이탈 불가');
  await shot('warning');
  await wait(()=>DS.G.sim.sky.u.hp<DS.G.sim.sky.u.mhp);
  await shot('battle');
  const low=()=>p.evaluate(()=>{
    const m=DS.G.sim,u=m.byId[m.leader]; u.hp=Math.floor(.3*u.mhp);
    DS.skyField.tick(m);
  });
  await low(); await wait(()=>document.querySelector('[data-sky-stay]')); await settled();
  await shot('low');
  const t = await p.evaluate(()=>DS.G.sim.t);
  await L.sleep(300); L.assert(t===await p.evaluate(()=>DS.G.sim.t),'질문 중 전투 정지');
  await p.evaluate(()=>{ DS.G.pause=true; });
  await press('[data-sky-stay]');
  await p.evaluate(()=>{
    const m=DS.G.sim, u=m.byId[m.leader]; u.hp=u.mhp*.75; DS.skyField.tick(m);
  });
  await low(); await wait(()=>document.querySelector('[data-sky-beg]'));
  await p.setViewportSize({width:320,height:630}); await settled(); await L.sleep(250);
  L.assert(await p.evaluate(()=>{
    const b=document.querySelector('[data-sky-beg]'), r=b.getBoundingClientRect();
    return b.textContent==='살려달라고 빌기' && b.scrollWidth<=b.clientWidth && r.right<=innerWidth && r.height>=42 && !document.querySelector('[data-sky-flee]');
  }),'320 폭에서도 빌기와 계속 싸우기만 선택할 수 있다');
  await shot('low320');
  const left=await p.evaluate(()=>DS.G.sim.byId[DS.G.sim.leader].hp);
  await watchSkip(); await press('[data-sky-beg]');
  // 화면 저장이 끝날 때는 이미 들판일 수 있다. 각 장면이 실제로 열린 프레임에서 검사한다.
  const stage=async (kind,k,timeout)=>{
    const state=await p.waitForFunction(sel=>{
      if (!document.querySelector(sel)) return;
      const g=DS.G, m=g.sim, r=g.save.skyLocal||{};
      return {time:m.t, hold:g.hold, busy:DS.cineBusy(), hp:m.byId[m.leader].hp, gen:r.gen, wins:r.wins};
    },'.sky-rite[data-'+kind+'="'+k+'"]',{timeout});
    try { return await state.jsonValue(); } finally { await state.dispose(); }
  };
  const mercy=k=>stage('mercy',k,7000), ritual=k=>stage('rite',k,10000);
  await mercy(0);
  L.assert(await p.evaluate(()=>window.riteLock.disabled),'연타로 자비 장면을 넘기지 않는다');
  L.assert(await p.evaluate(()=>DS.cineBusy() && !DS.skyField.beg(DS.G.sim)),'연출 중 중복 항복 차단');
  await L.sleep(530); await shot('pardon320');
  await p.setViewportSize({width:390,height:844}); await L.sleep(320); await shot('pardon');
  for(const [k,name] of [[1,'hail'],[2,'taunt'],[3,'kneel'],[4,'release']]) {
    const at=await mercy(k);
    L.assert(at.hold && at.busy && at.hp===left && at.wins===1,name+' · 연출 중 남은 체력과 승수 유지');
    await L.sleep(k===3 ? 720 : k===4 ? 890 : 370); await shot(name);
  }
  L.assert(await p.evaluate(()=>window.riteLock.ms>=800),'자비 연출 시작 뒤 800ms 동안 연타 방지');
  await wait(()=>!DS.cineBusy() && !DS.G.hold);
  L.assert(await p.evaluate(()=>!DS.travelHeld() && !DS.warpWhy(DS.G.save.town)),'천마의 자비로 귀환한 뒤 지도 이동 가능');
  L.assert(await p.evaluate(()=>{
    const m=DS.G.sim, u=m.byId[m.leader], r=DS.fieldSafeSpot(m);
    return !m.sky.engaged && !m.sky.u && !m.sky.ask && u.hp>0 && u.hp<u.mhp*.4 && DS.fpTile(r.x,r.y,u)===0;
  }),'1분 안 재질문과 남은 체력으로 귀환');
  await p.evaluate(()=>{
    const m=DS.G.sim,a=m.sky, u=m.byId[m.leader];
    DS.G.pause=false; u.hp=u.mhp; a.due=m.t; DS.skyField.tick(m);
    DS.skyField.start(m);
  });
  await wait(()=>DS.G.sim.sky.engaged);
  await p.evaluate(()=>{
    const m=DS.G.sim,a=m.sky,u=m.byId[m.leader];
    DS.syncVitals(); // 앞서 항복한 때의 체력 대신 지금 결투에 들어간 맹주의 체력을 복원한다.
    window.firstHouse=JSON.stringify(DS.G.save); window.firstYear=DS.calNow(DS.G.save).yr;
    m.hurt(a.u,a.u.mhp*5,u,{});
    if (a.u.hp!==DS.skyField.floor(a.u)) throw Error('호신강기 마무리 보호');
    a.u.skyOpen=m.t+DS.skyField.GAP;
    m.hurt(a.u,a.u.mhp*3,u,{});
  });
  const started = await p.evaluate(()=>DS.G.sim.t);
  for (const [k,scene] of [[1,'left'],[2,'right'],[3,'bow'],[4,'throne']]) {
    const at=await ritual(k);
    L.assert(at.time===started && at.hold>0 && at.gen===2,scene+' · 계승부터 저장하고 들판은 멈춘다');
    await L.sleep(k===3 ? 680 : 200);
    await shot(scene);
  }
  for (const [k,scene] of [[5,'eclipse'],[6,'heaven'],[7,'century']]) {
    const at=await ritual(k);
    L.assert(at.busy && at.hold && at.time===started && at.gen===2,scene+' · 즉위식에 이어 들판 정지');
    await L.sleep(k===5 ? 1110 : 650); await shot(scene);
  }
  const nextHouse=async gen=>{
    await wait(()=>!DS.cineBusy() && !DS.G.hold && DS.G.zone.town);
    L.assert(await p.evaluate(n=>{
      const s=DS.G.save;
      return !s.skyEnding && DS.egGen(s)===2 && DS.calNow(s).yr===window.firstYear+100 &&
        s.eg.throne.gen===n && s.skyLocal.gen===2 && s.chars[s.hero].L===1 && DS.G.sim.mode==='town';
    },gen),'100년 뒤 다음 맹주, 본래 마을에서 한 번만 시작');
  };
  // 후계자의 레벨과 무기는 다르다. 처음과 같은 11단 대진으로 분신 능력치를 대조한다.
  const revisit=()=>p.evaluate(()=>{
    const G=DS.G,local=G.save.skyLocal;
    G.sim=null; G.save=JSON.parse(window.firstHouse); G.save.skyLocal=local;
    G.pause=false; DS.enterZone('starfall','beyond');
    const me=G.sim.byId[G.sim.leader];
    if(me.hp<me.mhp*.95) throw Error('다시 꾸린 대진의 맹주 체력');
  });
  await nextHouse(2); await shot('new-house'); await revisit();
  await wait(()=>DS.G.sim.sky.u && DS.G.sim.sky.u.skyHero && !document.querySelector('.sky-rite'));
  L.assert(await p.evaluate(()=>{
    const m=DS.G.sim,a=m.sky, u=m.byId[m.leader], b=a.u;
    return b.mhp===100*u.mhp && b.atk===Math.round(1.5*u.atk) && b.ult===u.ult && a.state.gen===2 && b.skyHero.own==='바람숲';
  }),'2대 천마 · 분신과 출신');
  L.assert(await p.evaluate(()=>{
    const a=DS.skyArt, u=DS.G.sim.sky.u;
    return a.effigy(u).toDataURL()!==a.effigy({}).toDataURL() &&
      a.portrait(u).toDataURL()!==a.portrait({}).toDataURL();
  }),'후대의 전신과 초상은 이천상과 구별된다');
  await L.sleep(380); await shot('heir');
  await p.setViewportSize({width:320,height:630});
  await p.emulateMedia({reducedMotion:'reduce'}); await L.sleep(340);
  await press('#skyTrail'); await L.sleep(500);
  L.assert(await p.evaluate(()=>{
    const b=document.querySelector('[data-sky-start]').getBoundingClientRect();
    const t=document.querySelector('.sky-tip').getBoundingClientRect();
    return t.height>0 && t.bottom<=b.top && b.height>=42 && b.bottom<=innerHeight && b.left>=0 && b.right<=innerWidth;
  }),'320 폭에서 스크롤 없이 맞선다');
  await shot('narrow');
  await p.setViewportSize({width:844,height:390}); await L.sleep(350); await shot('wide');
  L.assert(await p.evaluate(()=>{
    const r=document.querySelector('#app').getBoundingClientRect();
    const b=document.querySelector('[data-sky-start]').getBoundingClientRect();
    return r.height>r.width && b.left>=r.left-1 && b.right<=r.right+1 && b.bottom<=innerHeight+1;
  }),'회전해도 세로 구도 안에 도전 버튼');
  await watchSkip(); await press('.sky-replay'); await ritual(0);
  L.assert(await p.evaluate(()=>window.riteLock.disabled),'첫 화면 연타 보호');
  await ritual(1);
  L.assert(await p.evaluate(()=>window.riteLock.ms>=800),'다시 보기 시작 뒤 800ms 동안 연타 방지');
  await press('.sky-rite [data-close]');
  await wait(()=>!DS.G.hold && !DS.cineBusy() && DS.G.save.skyLocal.gen===2);
  await L.closeAll(p);
  await p.setViewportSize({width:390,height:844});
  await p.evaluate(()=>{
    const D=DS,h=D.G.save.skyLocal.hero;
    window.skyMock={unsub:0, current:{gen:2,key:'a',hero:h,wins:7}};
    const k=window.skyMock;
    Object.assign(D.skyWorld,{
      ready:()=>true,watch(f){k.sync=f;f(k.current);return ()=>{k.unsub++;};},
      begin:()=>Promise.resolve(k.current),
      finish:(ticket,n,hero)=>{
        if(ticket!==k.current || n!==0 || !hero) throw new Error('정산');
        k.sync({gen:4,key:'c',hero:h,wins:1});
        return Promise.resolve({status:'stale',state:{gen:3,key:'b',hero,wins:0}});
      }
    });
    // 순행 거리와 기술 선택이 화면 캡처 소요 시간에 따라 달라지지 않게 맞선다.
    D.enterZone('starfall','beyond'); D.G.pause=true;
    D.G.sim.rand=D.rng(123);
  });
  await wait(()=>DS.G.sim.sky.u && DS.G.sim.sky.remote);
  await press('#skyTrail'); await settled();
  L.assert(await p.evaluate(()=>{
    const k=window.skyMock;
    k.sync({...k.current,wins:8});
    return document.querySelector('[data-sky-record]').textContent==='8승';
  }),'다른 접속자의 항복이 열린 도전 창에도 반영된다');
  await shot('shared');
  // 승수 동기화를 기다리는 동안에도 첫 예고를 놓치지 않는다. 화면의 비키기만 누른다.
  await p.evaluate(()=>{
    const m=DS.G.sim,k=window.skyMock;
    requestAnimationFrame(function dodge(){
      if (DS.G.sim!==m || !m.sky.u) return;
      const b=m.sky.u,c=b.casting,btn=document.querySelector('#sideStep');
      if (b.skyOpen>m.t) return;
      if (c && DS.SKILLS[c.sk].sky && k.last!==c && btn && !btn.hidden && c.dur-c.t>=.1) {
        btn.click();
        k.last=c; k.steps=(k.steps||0)+1;
      }
      requestAnimationFrame(dodge);
    });
  });
  await press('[data-sky-start]');
  await wait(()=>DS.G.sim.sky.engaged);
  L.assert(await p.evaluate(()=>{
    const k=window.skyMock, a=DS.G.sim.sky, before=a.u;
    k.sync({...k.current,wins:9});
    return a.engaged && a.u===before && a.state.wins===9 && document.querySelector('#boss b').textContent.startsWith('9승') && document.querySelector('#boss b').offsetWidth>0;
  }),'다른 결투의 결과는 보스 막대에도 반영되고 내 결투는 이어진다');
  await wait(()=>window.skyMock.steps>0 && DS.G.sim.sky.u.skyOpen>DS.G.sim.t);
  L.assert(await p.evaluate(()=>window.skyMock.steps>0 && DS.G.sim.sky.u.skyOpen>DS.G.sim.t),'비키기 후 마지막 타격 밖에서 빈틈이 열린다');
  await shot('gap');
  await p.evaluate(()=>{
    const m=DS.G.sim;
    m.hurt(m.sky.u,m.sky.u.mhp*2,m.byId[m.leader],{});
  });
  await wait(()=>DS.G.sim.sky.u && DS.G.sim.sky.state.gen===4);
  L.assert(!await p.isVisible('.sky-rite'),'이미 주인이 바뀌면 내 즉위식을 열지 않는다');
  // 비키기 후에는 새 천마가 일곱 칸 밖에 있을 수 있다. 추적만 시작한 채 처치를 흉내 내지 않는다.
  const reengage=async()=>{
    L.assert(await p.evaluate(()=>{
      const m=DS.G.sim;
      return DS.skyField.start(m,m.sky.state);
    }),'다음 천마 추적');
    await wait(()=>DS.G.sim.sky.engaged);
  };
  await reengage();
  await p.evaluate(()=>{
    const a=DS.G.sim.sky;
    window.skyMock.sync({gen:5,key:'d',hero:a.state.hero,wins:0});
  });
  L.assert(await p.evaluate(()=>{
    const m=DS.G.sim,a=m.sky;
    return a.state.gen===5 && !a.engaged && m.units.filter(u=>u.sky&&!u.dead).length===1 && DS.G.save.skyLocal.gen===2;
  }),'전투 도중과 정산 도중 다른 접속자의 승계');
  await reengage();
  await p.evaluate(()=>{
    const D=DS, m=D.G.sim;
    D.skyWorld.finish=(ticket,n,h)=>Promise.resolve({status:'won',state:{gen:6,key:'e',hero:h,wins:0}});
    D.gfxOpt.calm=true;
    m.kill(m.sky.u,m.byId[m.leader]);
  });
  await ritual(0); await L.sleep(360);
  L.assert(await p.evaluate(()=>DS.G.sim.sky.state.gen===6 && DS.cineBusy() && DS.ui.calm()),'공유 승계 확정 뒤에만 즉위식, 움직임 줄이기');
  await p.evaluate(()=>window.skyMock.sync({gen:7,key:'f',hero:DS.G.sim.sky.state.hero,wins:0}));
  await ritual(1);
  L.assert(await p.evaluate(()=>DS.G.sim.sky.state.gen===7 && document.querySelector('.sky-rite canvas').ariaLabel.includes('제6대')),'다음 승계가 앞선 즉위식을 닫지 않는다');
  await press('.sky-rite [data-close]');
  await nextHouse(6);
  await p.evaluate(()=>{window.skyMock.current={gen:7,key:'f',hero:DS.G.save.skyLocal.hero,wins:0};});
  await revisit(); await wait(()=>DS.G.sim.sky.u && DS.G.sim.sky.state.gen===7);
  L.assert(await p.evaluate(()=>{
    const D=DS,a=D.G.sim.sky,k=window.skyMock;
    D.skyWorld.watch=()=>{k.watches=(k.watches||0)+1;return ()=>{k.unsub++;};};
    a.error=true; a.check=0;
    for (let i=0;i<20;i++) D.skyField.frame(D.G.sim,performance.now());
    return k.watches===1 && k.unsub===2 && D.G.save.skyLocal.gen===2;
  }),'승계 건너뛰기, 로컬 기록 분리, 재연결 도중 구독 한 번');
  await reengage();
  await p.evaluate(()=>{
    const m=DS.G.sim;
    DS.skyWorld.finish=(ticket,n,hero)=>new Promise(ok=>{
      window.skyMock.done=()=>ok({status:'won',state:{gen:8,key:'g',hero,wins:0}});
    });
    m.kill(m.sky.u,m.byId[m.leader]);
    DS.enterZone('dawn');
  });
  await wait(()=>window.skyMock.unsub===3 && !document.querySelector('#skyTrail'));
  await p.evaluate(()=>window.skyMock.done());
  await ritual(1);
  L.assert(await p.evaluate(()=>document.querySelector('.sky-rite canvas').ariaLabel.includes('제8대')),'다른 들판에서 늦게 받은 승계');
  await press('.sky-rite [data-close]');
  await nextHouse(8); await revisit();
  // 공유 천마에게 항복한 뒤 같은 대에서 다른 결투도 끝난다. 연출 중의 갱신은 의식을 다시 열지 않는다.
  await p.evaluate(()=>{
    const D=DS,k=window.skyMock;
    k.count=0; k.current={gen:8,key:'g',hero:D.G.save.skyLocal.hero,wins:21};
    D.skyWorld.watch=f=>{k.sync=f; f(k.current); return ()=>{};};
    D.skyWorld.finish=(ticket,n,h)=>{
      if (ticket!==k.current || n!==1 || h) throw Error('공유 항복 정산');
      k.count++;
      k.sync({...ticket,wins:23});
      return Promise.resolve({status:'lost',state:{...ticket,wins:22}});
    };
    D.enterZone('starfall','beyond'); D.G.pause=false;
  });
  await wait(()=>DS.G.sim.sky.u && DS.G.sim.sky.remote);
  await press('#skyTrail'); await press('[data-sky-start]');
  await wait(()=>DS.G.sim.sky.engaged); await low();
  await wait(()=>document.querySelector('[data-sky-beg]'));
  await p.evaluate(()=>window.skyMock.sync({...window.skyMock.current,wins:22}));
  L.assert(await p.textContent('[data-sky-record]')==='22승','체력 경고에서도 최신 승수');
  await p.setViewportSize({width:844,height:390}); await L.sleep(320);
  await press('[data-sky-beg]'); await mercy(1);
  await shot('mercy-wide');
  L.assert(await p.evaluate(()=>{
    const r=document.querySelector('.sky-rite canvas').getBoundingClientRect();
    return r.height>r.width && r.bottom<=innerHeight+1 && DS.ui.calm() && DS.G.sim.sky.state.wins===23;
  }),'가로 회전과 움직임 줄이기, 최신 승수 유지');
  await press('.sky-rite [data-close]');
  await wait(()=>!DS.G.hold && !DS.cineBusy() && document.querySelector('#skyTrail').textContent.includes('23승'));
  L.assert(await p.evaluate(()=>window.skyMock.count===1 && DS.G.save.skyLocal.gen===2),'건너뛰어도 공유 결과는 한 번만 전송');
  await p.evaluate(()=>{
    DS.skyWorld.ready=()=>false; DS.skyWorld.canRead=()=>true;
    window.skyMock.current={...window.skyMock.current,wins:23};
  });
  await wait(()=>DS.G.sim.sky.readOnly && DS.G.sim.sky.u);
  await press('#skyTrail'); await settled();
  L.assert(await p.evaluate(()=>document.querySelector('.sky-tip').textContent.includes('연습') &&
    document.querySelector('[data-sky-record]').textContent==='23승'),'읽기 전용도 같은 천마와 승수를 본다');
  await press('[data-sky-start]'); await wait(()=>DS.G.sim.sky.engaged);
  await low(); await press('[data-sky-beg]'); await mercy(1); await press('.sky-rite [data-close]');
  L.assert(await p.evaluate(()=>window.skyMock.count===1 && DS.G.save.skyLocal.gen===2 && DS.G.sim.sky.state.wins===23),'연습은 공개 기록과 별도');
};
