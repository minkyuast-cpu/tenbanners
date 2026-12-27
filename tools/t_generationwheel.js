// 2대 열기와 방송. 실제 공개 저장소에는 보내지 않고, 보낸 문서를 다른 접속자의 수신 경로에 그대로 넣는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,ev=(f,arg)=>p.evaluate(f,arg);
  await L.newGame(p,{cls:'inf'});await L.closeAll(p);
  const before=await ev(()=>{
    const D=DS,s=D.G.save;
    D.G.quiet=true;D.G.sim.combat=false;D.SCENARIOS.forEach(x=>s.cleared[x.id]=1);
    let seed=1;while(Math.floor(D.hash2(seed,2,3817)*10)!==6)seed++;
    s.eg.seed=seed;
    D.egOpenStart();return s.gold;
  });
  if(await p.locator('.ov.sagaov').count())await p.locator('.ov.sagaov .sg-foot [data-close]').tap();
  await p.waitForSelector('.egconf');
  const odds='3만 30% · 5만 30% · 10만 20% · 20만 20%';
  A((await p.locator('.egconf').innerText()).includes(odds),'보상 안내');
  await p.locator('.egconf > [data-close]').tap();
  await L.sleep(450);
  await ev(()=>{
    const D=DS,s=D.G.save;
    if(!D.egStart(s)) throw Error(D.egCanStart(s).why);
    s.eg.pass.f='call'; D.egPassOpen(s);
  });
  await p.waitForSelector('.luck-card',{timeout:22000});
  const saved=await ev(()=>[DS.G.save.gold,DS.Save.load().gold,DS.egClose(DS.G.save)]);
  A(saved[0]===before+400000&&saved[1]===saved[0]&&saved[2]===null,'룰렛이 도는 동안 이미 한 번 저장');
  await shot('wheel');
  await p.waitForSelector('.luck-card.won');
  await L.sleep(650);await shot('jackpot');
  A((await p.locator('.luck-tip').innerText())===odds,'실제 룰렛 확률');
  A(await ev(()=>{
    const angle=parseFloat(document.querySelector('.luck-face canvas').style.transform.slice(7));
    return DS.genWheel.last(DS.G.save).slot===10&&(angle+6*36)%360===0;
  }),'새 잭팟 칸에 멈춤');
  const win=await ev(()=>{
    const q=document.querySelector('.luck-card'),btn=q.querySelector('[data-pzgo]'),r=btn.getBoundingClientRect();
    return [q.innerText.includes('400,000'),!btn.disabled,q.scrollWidth-q.clientWidth,r.bottom<=innerHeight+1,DS.egPartyRow().includes('400,000')];
  });
  A(win[0]&&win[1]&&win[2]<3&&win[3]&&win[4],'결과, 닫기, 부대 화면 기록 '+win);
  await p.locator('.luck-card .pz-go').tap();await L.sleep(550);await L.closeAll(p);
  await ev(()=>DS.openMenu('party'));await L.sleep(480);
  A(await ev(()=>document.querySelector('.pstat').textContent.includes('400,000')),'부대의 세대 기록');
  await L.closeAll(p);await L.sleep(350);
  const quick=await ev(()=>{
    const D=DS,s=D.G.save,r=D.genWheel.last(s),n=s.gold;
    D.gfxOpt.calm=true;
    const o=D.egPeaceShow(s,r.peace,()=>{},r);
    const done=!!o.querySelector('.luck-card.won')&&!o.querySelector('.pz-go').disabled;
    o.close();D.gfxOpt.calm=false;
    const o2=D.egPeaceShow(s,r.peace,()=>{},r);
    o2.close();
    return done&&!o2.isConnected&&n===s.gold;
  });
  A(quick,'움직임 줄이기, 닫기와 재생에 추가 보상 없음');
  await L.sleep(480);
  if(!await ev(()=>DS.OnlineBE&&DS.OnlineBE.horn))return;
  const result=await ev(async()=>{
    const O=DS.Online,H=O.horn,S=DS.G.save, calls={}, bodies=[];
    H.stop();clearTimeout(O.pubT);O.pubT=null;
    const fake={
      doc(path){if(path!=='players/sender') throw Error(path);return {set(b){bodies.push(b);return Promise.resolve();}};},
      collection(k){const q={
        where(field){if(k==='players'&&field!=='x.jt')throw Error('조회');return q;},
        orderBy(){return q;},limit(){return q;},
        onSnapshot(fn){calls[k]=fn;return ()=>{delete calls[k];};}
      };return q;}
    };
    Object.assign(O,{uid:'sender',db:fake,st:'ready',canW:true,lastPubAt:0,pubErr:''});
    S.opt.hornIn=true;
    async function post(){O.lastPubAt=0;O.pubNow();await new Promise(r=>setTimeout(r,50));return bodies[bodies.length-1];}
    const body=await post();
    const r=DS.genWheel.last(S);r.slot=1;delete r.jackAt;
    const ordinary=await post();
    if(!body?.x?.jt||body.x.jg!==2||ordinary.x?.jt||ordinary.x?.jg)throw Error('공개 기록');
    O.uid='viewer';H.watch();
    if(!calls.players||!calls.horn)throw Error('듣기');
    const send=(id,d)=>calls.players({docs:[{id,data:()=>d}]});
    const bad=[{...body,x:{...body.x,jg:0}},{...body,x:{...body.x,jt:Date.now()-650000}},
      {...body,name:'<img>'},{...body,x:{...body.x,jg:'2'}},ordinary];
    bad.forEach((d,i)=>send('bad'+i,d));
    send('viewer',body);
    if(H.S.band||H.S.q.length||H.today().some(r=>!r.me))throw Error('잘못된 글 또는 자기 글');
    DS.G.sim.combat=true;
    send('sender',body);send('sender',body);
    if(H.S.band||H.S.q.length!==1)throw Error('전투 중 대기와 중복 제거');
    DS.G.sim.combat=false;H.pump();
    return [bodies.length,document.querySelector('#hornBand')?.textContent,H.S.q.length,DS.G.save.gold];
  });
  A(result[0]===2&&/경사!.*2대 잭팟.*40만 골드/.test(result[1])&&result[2]===0&&result[3]===saved[0],'첫 방송만, 추가 지급 없음 '+result);
  await L.sleep(600);await shot('news');
  await ev(()=>DS.Online.horn.stop());
};
