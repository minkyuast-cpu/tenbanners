// 15화 오르벨의 유성. 화면을 직접 눌러 혼자 피하고, 밀어 함께 피하고, 손을 되돌려 취소한다.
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
    s.combat=true;s.t=5;g.sel=v.focus=v.sel=team[0].id;v.snap=true;v.tgt=null;
    DS.showBoss(b);DS.renderActs();s.cast(b,'b_meteor',team[0],true);s.reDanger();DS.battleHud();
    return [DS.VERSION,b.name,b.casting?.sk,team.map(u=>[u.id,u.cls,u.x,u.y])];
  });
  const start=await place();console.log('cast',JSON.stringify(start));
  const key='#sideStep:not([hidden])';
  const read=()=>ev(()=>{
    const g=DS.G,s=g.sim;
    return s.cmds().map(u=>({id:u.id,x:u.x,y:u.y,hp:u.hp,mp:u.mp,g:u.gauge,
      danger:s.dz.ally[u.y*s.w+u.x],order:u.order?.t,path:u.order?.path}));
  });
  const markers=()=>ev(()=>document.querySelectorAll('#chips .step-preview').length);
  const cd=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  const lift=()=>touch('touchEnd');
  async function slide(){
    const b=await p.locator(key).boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;
    await touch('touchStart',x,y);await touch('touchMove',x,y-18);await touch('touchMove',x,y-75);
    await wait(120);
    return [x,y];
  }
  async function reset(){
    await ev(()=>{
      const g=DS.G,s=g.sim;
      s.cmds().forEach(u=>s.setOrder(u.id,null));g.view.sideCall=null;DS.battleHud();
    });
    await wait(250);
  }
  async function label(n){
    const a=await p.locator(key).evaluate(el=>{
      const r=el.getBoundingClientRect();
      return {ok:r.x>=0 && r.right<=innerWidth+1 && r.height>=43 && r.bottom<=innerHeight+1 &&
        el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1,
        text:el.innerText.replace(/\n/g,' '),w:r.width,h:r.height};
    });
    A(a.ok && a.text.includes(n),JSON.stringify(a));
  }
  await wait(1800);await label('셋이');await shot('warning');
  const base=await read();
  A(start[2]==='b_meteor' && base.every(u=>u.danger && !u.order),'세 명 모두 같은 유성에 노출');
  await tap(key);
  const solo=await read();
  A(solo[0].path?.length===3 && !solo[1].order && !solo[2].order,'한 번 누르면 한 명');
  await reset();
  const [x,y]=await slide();await touch('touchMove',x,y);await wait(100);await label('취소');await lift();await wait(200);
  A(await markers()===0 && JSON.stringify(await read())===JSON.stringify(base),'손을 되돌리면 취소');
  await slide();await touch('touchCancel');await wait(200);
  A(await markers()===0 && JSON.stringify(await read())===JSON.stringify(base),'터치 중단');
  // 손가락을 올려 둔 사이 다른 명령이 들어오면 낡은 미리 보기로 어느 누구도 보내지 않는다.
  await slide();
  await ev(()=>{
    const s=DS.G.sim,v=s.cmds()[2];
    s.setOrder(v.id,{t:'attack',tid:s.units.find(u=>u.role==='boss').id});DS.battleHud();
  });
  await lift();await wait(250);
  const stale=await read();
  A(!stale[0].order && !stale[1].order && stale[2].order==='attack' && await markers()===0,'달라진 길 취소');
  await label('둘이');await slide();A(await markers()===2,'먼저 명령한 한 명 제외');await lift();await wait(250);
  const pair=await read();
  A(pair[0].path && pair[1].path && pair[2].order==='attack','둘만 비키고 표적 유지');
  await reset();await wait(900);
  const plan=await ev(()=>{
    const g=DS.G,s=g.sim;
    return DS.sideGroup(s,s.byId[g.sel]).moves.map(a=>({id:a.u.id,x:a.x,y:a.y,path:a.path,cost:a.cost}));
  });
  console.log('preview',JSON.stringify(plan));
  await slide();await label('놓으면 이동');await shot('preview');
  A(await markers()===3 && JSON.stringify(await read())===JSON.stringify(base),'미리 보기 동안 명령과 비용 그대로');
  await lift();await wait(250);
  const orders=await read();
  A(await markers()===0 && orders.every((v,i)=>v.id===plan[i].id && String(v.path)===String(plan[i].path)),'세 명 모두 살펴본 길로');
  await ev(()=>{
    const g=DS.G,view=g.view,fn=view.handle1;g.pause=false;
    window.escapeResult={};
    view.handle1=function(e,s){
      const r=fn.apply(this,arguments);
      if(e.t==='castEnd' && !e.cancel)window.escapeResult={
        done:!this.sideCall,ring:this.stepRing?.moves.length,
        light:!!(this.lowFx || this.lite || this.calmN || DS.fxFreeze || DS.ART==='pixel')
      };
      return r;
    };
  });
  await p.waitForFunction(()=>!DS.G.sim.tele.length,null,{timeout:45000});
  await wait(180);await ev(()=>{DS.G.pause=true;});
  const end=await read(),out=await ev(()=>window.escapeResult);
  console.log('landed',JSON.stringify(end),out);
  A(out.done && end.every((v,i)=>v.hp===base[i].hp && v.x===plan[i].x && v.y===plan[i].y && !v.danger),'오르벨의 유성이 실제로 떨어진 뒤 모두 무사');
  A(out.light?!out.ring:out.ring===3,'연출 설정과 도착 인원 확인');
  await shot('after');await cd.detach();
};
