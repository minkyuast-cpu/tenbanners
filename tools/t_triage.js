// 같은 7화에서 등불을 어디에 돌릴지, 전투 뒤 누가 답했는지 휴대폰 조작으로 비교한다.
'use strict';
module.exports=async function (p,shot,L) {
  const A=L.assert,ev=(f,a)=>p.evaluate(f,a),wait=L.sleep;
  const tap=async sel=>{await p.locator(sel).first().tap({timeout:6800});await wait(350);};
  const client=await p.context().newCDPSession(p);
  async function touch(type,x,y) {
    await client.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  }
  async function mid(sel) {
    const r=await p.locator(sel).first().boundingBox();
    return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)];
  }
  await L.newGame(p,{cls:'mon',hero:'heojun'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;
    for(const wi of ['seosan','dracula']) DS.recruitHero(s,null,{wi});
    DS.wiSync(s);
    for(let i=1;i<=6;i++)DS.applyClear(s,DS.scn(i));
    DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=33;w.exp=0;}});
    DS.mercTidy(s);DS.pSync(s);DS.rebuildParty();s.cleared[7]=1;s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;
    DS.startScenario(DS.scn(7));g.pause=true;
  });
  await wait(1800);await L.closeAll(p);
  const party=await ev(()=>{
    const g=DS.G,s=g.sim,cmd=s.cmds(),foes=s.live('enemy');
    g.pause=true;g.quiet=false;
    foes.forEach((v,i)=>{v.aggro=i<2;v.veil=!v.aggro;v.busy=50;});
    const spots=[[0,0],[-1,0],[1,0],[-1,-1],[2,-1]];
    for(let y=10;y<s.h-4;y++)for(let x=3;x<s.w-4;x++)if(spots.every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))){
      [...cmd,...foes.slice(0,2)].forEach((v,i)=>{
        s.moveTo(v,x+spots[i][0],y+spots[i][1]);
        if(i>2)v.hp=v.mhp=5000;
        g.view.vu[v.id]=g.view.mkVu(v,true);
      });
      s.t=1;DS.reelFrame(s,s.drain());return [...cmd,...foes.slice(0,2)].map(v=>v.name);
    }
    throw Error('맞붙을 자리 없음');
  });
  A(party.join(' ').includes('허준 서산대사 드라큘라 '+await ev(()=>DS.foeLook('skelGuard',DS.scn(7)).n+' '+DS.foeLook('darkMage',DS.scn(7)).n)),'7화 '+party);
  const skill=id=>'#acts [data-sk="'+id+'"]';
  async function place(who,injured,retaliate) {
    await ev(([i,k,back])=>{
      const g=DS.G,s=g.sim,us=s.cmds(),[v,w]=s.foes(us[i]);
      DS.duetStart(s,g.scn);
      for(const a of us) {
        a.hp=a===us[k]?Math.round(.38*a.mhp):a.mhp;
        a.auto=false;a.gauge=100;a.busy=0;a.cd={};a.order=null;a.buffs={};a.mp=a.mmp;a.st={};
      }
      v.st={};w.st=i===2?{poison:{t:4,p:1}}:{};
      s._hv=(s._hv||0)+1; s.t+=2.5;
      if(back)s.hurt(us[k],3,w,{type:'phys'});
      DS.select(us[i].id);g.view.snap=true;g.view.tgt=null;DS.reelFrame(s,s.drain());
    },[who,injured,retaliate]);
    await wait(450);
  }
  async function preview(why) {
    const q=await ev(()=>{
      const g=DS.G,a=g.aim?.help,bar=document.querySelector('.triage'),chip=document.querySelector('.chip.giving');
      if(!a||!bar||!chip)return {};
      const r=bar.getBoundingClientRect(),t=document.getElementById('trioBtn')?.getBoundingClientRect();
      const fit=r.left>=0&&r.right<=innerWidth&&r.top>0&&r.bottom<=innerHeight&&(!t||r.right<=t.left||r.bottom<=t.top||r.top>=t.bottom);
      return {why:a.why,txt:bar.innerText,fit,chip:chip.dataset.u,aid:a.aid,tid:a.tid,still:g.pause&&!g.sim.byId[g.sel].order};
    });
    A(q.fit&&q.still&&q.chip===q.aid&&q.why===why,'지원 예고 '+JSON.stringify(q));return q;
  }
  async function drag(id,cancel) {
    const [x,y]=await mid(skill(id));
    await touch('touchStart',x,y);await touch('touchMove',x,y-22);
    await touch('touchMove',...await mid('.chip[data-u="c2"]'));await wait(290);
    await preview('되갚기');
    await touch(cancel?'touchCancel':'touchEnd');await wait(310);
  }
  async function cast(k) {
    const r=await ev(()=>{
      const g=DS.G,s=g.sim,u=s.byId[g.sel],o=u.order,p=s.cmds().find(v=>v.hp<v.mhp);
      if(!o||!p)return null;
      const cost=DS.skMpU(u,DS.SKILLS[o.id]),mp=u.mp,hp=p.hp,at=[u.x,u.y].join();
      s.t+=.25;s.runOrder(u);s.seqFlush();const log=s.drain();DS.reelFrame(s,log);
      return {k:s.duet.best?.k,tid:o.tid,skill:o.id,mp:mp-u.mp,cost,gain:(p.buffs.shd?.p||0)+p.hp-hp,
        clean:g.pause&&!g.aim&&!u.order&&!document.querySelector('.triage,.giving')&&at===[u.x,u.y].join(),
        n:log.filter(e=>e.t==='skill'&&e.id===u.id).length,hits:log.filter(e=>e.t==='hit'&&e.by===u.id&&e.id===o.tid).length};
    });
    A(r&&r.clean&&r.k===k&&r.mp===r.cost&&r.n===1&&r.gain>0&&r.hits===(k==='pulse'?3:1),'응답 '+JSON.stringify(r));return r;
  }
  await place(0,1,false);await tap(skill('mon_smite'));
  const first=await preview('신성 ×1.5');await shot('lamp');await tap('.chip.giving');
  const lamp=await cast('lamp');A(first.tid===lamp.tid,'망자에게 등불을 쏜다');
  await place(1,0,false);await tap(skill('cle_combo'));await preview('세 번');await tap('.chip.giving');await cast('pulse');
  await place(2,1,false);await tap(skill('sha_drain'));await preview('중독 ×1.25');await shot('thread');await tap('.chip.giving');await cast('thread');
  await place(0,1,true);await drag('mon_smite',true);
  A(await ev(()=>!DS.G.aim&&!DS.G.sim.byId[DS.G.sel].order&&!document.querySelector('.triage,.giving')),'손을 떼기 전에 취소');
  await drag('mon_smite',false);
  const answer=await cast('answer');
  A(lamp.tid!==answer.tid&&lamp.mp===answer.mp&&lamp.gain===answer.gain,'같은 마나와 보호막, 공격한 적은 다르다');
  await ev(()=>{ const g=DS.G,s=g.sim;s.t+=.5;DS.reelFrame(s,s.drain());s.t+=3;s.win(); });
  await p.waitForSelector('.res26 [data-reel]',{timeout:15000});await ev(()=>DS.xbSkip());await wait(840);
  A(await ev(()=>document.querySelector('[data-reel]').innerText.includes('내 이름을 부르면')),'마지막 지원의 두 사람');
  await shot('answer');await tap('.res26 [data-reel]');await wait(700);
  A(await ev(()=>{const el=document.querySelector('.reel .rl-chapters');return /허준\s+›\s+서산대사/.test(el.innerText)&&!el.innerText.includes('undefined');}),'다시 본 장면에 지원한 둘');
  await tap('.reel [data-close]');
  A(await ev(()=>{const s=DS.Save.load(),sc=DS.scn(8);if(!DS.duetGate(s,sc).includes('속으로만'))return false;
    s.opt.bark=false;return !DS.duetGate(s,sc); }),'저장 복원과 말풍선 끄기');
  await L.closeAll(p);await ev(()=>DS.openGate(DS.scn(8)));await wait(580);
  await p.locator('.duet-walk').scrollIntoViewIfNeeded({timeout:5000});await wait(300);
  A(await ev(()=>{const el=document.querySelector('.duet-walk');return el.innerText.includes('관세음 다음')&&el.scrollWidth<=el.clientWidth+1;}),'다음 전투 입구의 뒷이야기');
  await shot('next');
};
