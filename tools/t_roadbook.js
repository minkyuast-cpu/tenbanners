// 같은 15화의 유성에서 누르기와 밀기를 이어 해 본다. TURN=90,270이면 두 번째 판에서 돌린다.
// 전투를 다시 열 수 있도록 시험 저장에 15화까지 표시하고 유성이 떨어진 뒤 결과 창을 부른다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
  const tap=async(sel)=>{await p.locator(sel).first().tap({timeout:5000});await wait(260);};
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;g.quiet=true;
    s.opt.fxq='full';s.opt.hunt=false;s.opt.cine='off';s.opt.speed=1;DS.enterZone('haemil');
    for(let i=1;i<=14;i++)DS.applyClear(s,DS.scn(i));
    DS.playQ.length=0;g.laterQ=[]; // 앞의 열네 전투를 한꺼번에 넘긴 시험용 알림
    for(const c of ['inf','mag'])if(!DS.hasClass(s,c))DS.houseOpen(s,c);
    DS.mercTidy(s);DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=51;w.exp=0;w.hp=1;}});
    DS.pSync(s);DS.ui.closeAll();s.seen.tele=1;s.seen.combat=1;s.seen.idle=1;s.seen.autoTip=1;s.news=[];s.cineQ=[];
    DS.sortieSet(s,DS.charList(s).filter(c=>['inf','mag'].includes(c.cls)).map(c=>c.id));
    DS.rebuildParty();DS.openGate(DS.scn(15));
  });
  await wait(480);await tap('#goScn');await wait(600);await L.closeAll(p);
  const place=()=>ev(()=>{
    const g=DS.G,s=g.sim;g.pause=true;g.quiet=false;s.hunt=false;
    const b=s.units.find(u=>u.role==='boss'),team=s.cmds(),v=g.view;
    if(team.length!==3||!b)throw Error(JSON.stringify([s.mode,team.length,b?.name]));
    s.units.forEach(a=>{s.unplace(a);a.veil=true;});
    // 유성의 반경과 이동 거리를 포함한 빈 자리를 찾는다.
    let center;
    for(let y=6;y<s.h-4&&!center;y++)for(let x=4;x<s.w-4;x++){
      let ok=true;
      for(let dx=-3;dx<=3;dx++)for(let dy=-3;dy<=3;dy++)if(Math.abs(dx)+Math.abs(dy)<=3&&!s.pass('foot',x+dx,y+dy))ok=false;
      if(ok&&s.pass(b.mt,x,y-4)){center=[x,y];break;}
    }
    if(!center)throw Error('no space');
    const [x,y]=center;
    [...team,b].forEach((u,i)=>{
      u.x=x+[0,-1,1,0][i];u.y=y+(u===b?-4:0);s.place(u);u.veil=false;u.aggro=true;u.order=null;
      u.auto=false;u.busy=0;u.gauge=100;u.rsv=null;u.rsvU=false;v.vu[u.id]=v.mkVu(u,true);
    });
    s.combat=true;s.t=1;DS.reelFrame(s,s.drain());s.hurt(b,5,team[0],{});s.t=2;DS.reelFrame(s,s.drain());s.t=5;g.sel=v.focus=v.sel=team[0].id;v.snap=true;v.tgt=null;
    DS.showBoss(b);DS.renderActs();
    // 같은 조건에서 두 동작만 다르게 하려고 자동으로 피할 확률은 모두 실패로 고정한다.
    s.units.forEach(k=>{if(!team.includes(k))k.busy=8;else k._dzAt=Infinity;});
    s.cast(b,'b_meteor',team[0],true);s.reDanger();DS.battleHud();
    return [DS.VERSION,b.name,b.casting?.sk,team.map(u=>[u.id,u.cls,u.x,u.y]),b.casting?.id];
  });

  const key='#sideStep:not([hidden])';
  const read=()=>ev(()=>{
    const g=DS.G,s=g.sim;
    return s.cmds().map(u=>({id:u.id,x:u.x,y:u.y,hp:u.hp,mp:u.mp,g:u.gauge,
      danger:s.dz.ally[u.y*s.w+u.x],order:u.order?.t,path:u.order?.path}));
  });

  const cd=await p.context().newCDPSession(p);
  async function touch(type,x,y){
    if(x!=null)[x,y]=await ev(([x,y])=>DS.upright.toScreen(x,y),[x,y]);
    await cd.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  }
  const lift=()=>touch('touchEnd');
  async function slide(){
    const [x,y]=await ev(key=>{const b=document.querySelector(key).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2];},key);
    await touch('touchStart',x,y);await touch('touchMove',x,y-18);await touch('touchMove',x,y-75);
    await wait(120);
    return [x,y];
  }
  const size=p.viewportSize(),angle=+process.env.TURN||0;
  for(const group of [false,true]){
    if(group){
      await tap('#goScn');await wait(750);await L.closeAll(p);
      if(angle){
        await p.setViewportSize({width:size.height,height:size.width});await ev(a=>DS.upright.fake(a),angle);await wait(750);
        A(await ev(a=>DS.upright.on()===a,angle),'가로에서도 세로로 조작');
      }
    }
    const start=await place();console.log('cast',JSON.stringify(start));
    await wait(1800);const base=await read();
    if(group){await slide();await lift();}else await tap(key);
    await wait(330);
    const orders=await read();
    A(orders.filter(a=>a.path).length===(group?3:1),'직접 내린 이동 명령 '+JSON.stringify(orders.map(a=>a.path)));
    await tap('#bPause');await p.waitForFunction(()=>!DS.G.sim.tele.length,null,{timeout:40000});
    await ev(()=>DS.G.pause=true);
    const after=await read();
    A(after.every((a,i)=>(group||i===0)?a.hp===base[i].hp:a.hp<base[i].hp),'유성 후 '+JSON.stringify(after.map((v,i)=>[v.x,v.y,v.hp-base[i].hp])));
    if(group){
      console.log('말풍선',await ev(()=>(DS.G.view.barks||[]).map(b=>b.text)));
      A(await ev(tid=>DS.reelReply(DS.G.sim,tid)==='이번엔 다 나왔어!',start[4]),'두 번째에 모두 빠져나오면 지난번을 기억');
    }
    await ev(()=>{const g=DS.G;g.save.cleared[15]=1;g.sim.win();});
    await wait(1400);await L.skipStory(p);await p.waitForSelector('.res26 [data-reel]',{timeout:15000});await ev(()=>DS.xbSkip());await wait(1050);
    const snap=()=>ev(()=>JSON.stringify(DS.G.save));
    const before=await snap();
    await tap('.res26 [data-reel]');await wait(1100);
    const selected='.reel [data-shot][aria-pressed="true"]', words=await p.locator(selected).innerText();
    A(words.includes(group?'함께 비키기':'혼자 비키기')&&words.includes(group?'3명 모두 밖으로':'2명은 안에'),'필름 '+words.replace(/\n/g,' '));
    await shot(group?'together':'single');
    await p.waitForFunction(()=>document.querySelector('.rl-live')?.textContent.includes('밖으로'),null,{timeout:18000});
    await shot(group?'clear':'left');
    A(await ev(()=>['.rl-live','.reel [data-shot]','.reel .sheet'].every(q=>[...document.querySelectorAll(q)].every(e=>e.scrollWidth<=e.clientWidth+1))),'자막과 단추 너비');
    await tap('.reel [data-close]');
    A(await snap()===before,'다시 봐도 저장 불변');
    if(group&&angle){await p.setViewportSize(size);await ev(()=>DS.upright.fake(0));await wait(720);}
    await tap('.res26:not(.ghost) .rfoot [data-close]');await L.settle(p);await L.closeAll(p);
    await ev(()=>DS.openGate(DS.scn(15)));await wait(510);
    const move=p.locator('.gate [data-gbm]').filter({hasText:'흑요석 유성'}).first();await move.tap({timeout:5000});await wait(550);
    const note=await p.locator('.gate .gb-last').innerText({timeout:4000});
    A(note.includes(group?'3명 모두':'2명이 붉은 칸'),'재도전 때 '+note);
    await shot(group?'gateClear':'gateLeft');
  }
  await cd.detach();
};
