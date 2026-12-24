// 13화에서 같은 갈림을 두 번 재현한다. 카드 선택, 입장, 주몽의 한 발는 실제 게임에 맡긴다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
  const tap=async sel=>{
    const e=p.locator(sel).first();
    if(await ev(()=>navigator.maxTouchPoints>0))await e.tap({timeout:12000});else await e.click({timeout:12000});
    await wait(390);
  };
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;
    s.opt.hunt=false;s.opt.cine='off';s.opt.speed=1;g.quiet=true;DS.enterZone('haemil');
    for(let i=1;i<=13;i++)DS.applyClear(s,DS.scn(i));
    for(const wi of ['seongdol','dalma'])DS.recruitHero(s,null,{wi});
    DS.wiSync(s);DS.mercTidy(s);
    DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=45;w.exp=0;w.hp=1;}});
    DS.pSync(s);DS.rebuildParty();DS.ui.closeAll();
    let n=0;while(n<1000&&DS.tacOffer(s,DS.scn(13),n).slice(0,2).sort().join()!=='swift,wall')n++;
    s.tac={n:{13:n},bw:0};
  });
  for(const k of ['swift','wall']){
    await ev(()=>{const g=DS.G;g.quiet=true;DS.ui.closeAll();DS.openGate(DS.scn(13));});
    await wait(650);await tap('[data-tactics]');await tap('[data-tac='+k+']');await shot(k);
    const info=await ev(()=>{
      const box=document.querySelector('.sb.gate').getBoundingClientRect();
      return {tip:document.querySelector('.aimtip').textContent,
        fit:[...document.querySelectorAll('.tacc,.tacc .tkd,.tacsel,.supper')].every(e=>{
          const r=e.getBoundingClientRect();
          return e.scrollWidth<=e.clientWidth+1 && r.left>=0 && r.right<=innerWidth+1 && r.top>=box.top-1 && r.bottom<=box.bottom+1;
        }),count:document.querySelectorAll('.tacc.on').length};
    });
    A(info.fit&&info.count===1&&info.tip.includes(k==='swift'?'체력':'동료'),'카드와 식당 쪽지 '+JSON.stringify(info));
    await tap('#goScn');await wait(400);await L.closeAll(p);
    const result=await ev(()=>{
      const g=DS.G,s=g.sim;g.pause=true;g.quiet=false;
      const u=s.cmds().find(c=>c.hero),a=s.cmds().find(c=>c.name==='성돌'),f=s.live('enemy').slice(0,2);
      s.live('enemy').forEach((v,i)=>{v.veil=i>=2;v.aggro=i<2;v.busy=60;});
      const spots=[[0,0],[1,-1],[-2,0],[0,-2]];
      for(let y=Math.floor(s.h/2);y<s.h-4;y++)for(let x=4;x<s.w-4;x++)if(spots.every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))){
        [u,a,...f].forEach((v,i)=>{s.moveTo(v,x+spots[i][0],y+spots[i][1]);g.view.vu[v.id]=g.view.mkVu(v,true);});
        s.t=5;s.combat=true;
        f[0].hp=f[0].mhp=9000;f[1].hp=1200;f[1].mhp=6000;
        s.hurt(a,22,f[0],{});u.skills.forEach(id=>u.cd[id]=30);u.gauge=100;u.auto=true;u.busy=0;
        s.drain();s.aiCmd(u);
        const attacks=s.ev.filter(v=>v.t==='atk'&&v.id===u.id),call=s.ev.find(v=>v.t==='tacShot');
        const hit=attacks[0]&&s.byId[attacks[0].tid];
        return {v:DS.VERSION,key:s.tacKey,actor:u.name,target:hit&&hit.name,index:f.indexOf(hit),signal:call&&call.tid===hit.id,
          one:attacks.length===1&&s.tacAim.shots===1,turn:s.tacAim.turns};
      }
      throw Error('빈 자리 없음');
    });
    A(result.one&&result.signal&&result.turn===(k==='wall'?1:0)&&result.key===k&&result.index===(k==='swift'?1:0),'한 발 '+JSON.stringify(result));
    await wait(190);await shot(k+'-fight');
    await ev(()=>{DS.G.quiet=true;DS.enterZone('haemil');DS.ui.closeAll();});
  }
};
