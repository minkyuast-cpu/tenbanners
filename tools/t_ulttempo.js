// 새 저장 1화에서 필살기를 한 번 눌러 100타를 확인하고, 기존 도감의 같은 자리에서 다른 기술을 비교한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a), tap=async s=>{await p.locator(s).first().tap({timeout:12000});await L.sleep(350);};
  await L.newGame(p,{cls:'cle',hero:'luffy'});await L.closeAll(p);
  const key=await ev(()=>{
    const g=DS.G,s=g.save;s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;s.cleared[1]=1;
    if(DS.recruitHero(s,null,{wi:'luffy'}).wi.k!=='up')throw Error('각성');
    s.chars[s.hero].ps.L=55;
    DS.pSync(s);DS.rebuildParty();DS.startScenario(DS.scn(1));g.pause=true;
    const m=g.sim,u=m.byId['c'+s.hero],foes=m.live('enemy');
    m.moveTo(u,3,16);
    foes.forEach((v,i)=>{v.aggro=!i;v.veil=!!i;v.busy=60;v.hp=v.mhp=50000;});
    m.moveTo(foes[0],5,16);
    u.uc=u.gauge=100;u.auto=false;u.busy=0;m.combat=true;
    g.sel=g.view.focus=g.view.sel=u.id;
    m.units.forEach(a=>g.view.vu[a.id]=g.view.mkVu(a,true));
    g.view.snap=true;g.view.tgt=null;DS.renderActs();m.drain();
    return u.ult;
  });
  L.assert(key==='w_luffy_x',key);await L.sleep(1200);await L.closeAll(p);
  await tap('#acts .act.ult');
  const result=await ev(()=>{
    const g=DS.G,m=g.sim,u=m.byId[g.sel],v=g.view,hits=[];
    const target=m.live('enemy')[0],start=target.hp;
    m.runOrder(u);
    for(let i=0;i<73;i++){
      m.t+=1/60;m.seqTick(1/60);
      const e=m.drain();
      hits.push(...e.filter(x=>x.t==='hit' && x.by===u.id && x.id===target.id));
      v.frame(1/60,e);
    }
    const floats=v.floats.filter(f=>f.series && f.victim===target.id);
    return {ver:DS.VERSION,n:hits.length,total:hits.at(-1)?.sum,hp:start-target.hp,uc:u.uc,
      numbers:floats.map(f=>[f.strikes,f.text]),error:DS.skfx.stat.err};
  });
  // sk2: 루피는 조각 나눔 없이 다섯 묶음 박자를 그대로 친다 (100타 → 5타)
  //   묶은 숫자(series)는 조각 나눔이 있는 기술만 띄우므로 여기서는 타수와 실제 피해만 본다
  L.assert(result.n===5 && result.hp>0 && result.uc<5 && !result.error && !result.numbers.length,'실전 '+JSON.stringify(result));
  await shot('strike');
  await ev(()=>DS.wiDexOpen('luffy'));await L.sleep(500);
  await tap('.widet [data-show-wi=luffy]');await tap('.skill-room [data-sr=both]');
  await tap('.sg-pair [data-close]');      // 루피의 나란히 보기는 닫고 남은 이를 차례로 연다
  for(const id of await ev(L=>L.filter(i=>!(DS.sk2&&DS.sk2.HERO[i])),['saita','toni','heojun'])) {      // 새로 설계한 위인(sk2)은 박자 틀을 쓰지 않는다
    {await ev(id=>{DS.skillPair(id);},id);await L.sleep(500);}
    await tap('.sg-pair [data-hold]');
    const stats=await ev(id=>{
      const r=document.querySelector('.sg-pair'),bar=r.querySelector('.sg-meter i'),step=r.querySelector('[data-step]');
      const read=()=>[...r.querySelectorAll('.sg-fields small')].map(x=>x.innerText);
      const advance=t=>{for(let i=0;i<39&&5.5*parseFloat(bar.style.transform.slice(7))<t;i++)step.click();};
      advance(id==='toni'?1.7:1.21);const before=read();
      advance(id==='toni'?2.95:id==='heojun'?2.45:1.66);
      return {before,after:read(),fit:r.scrollWidth<=r.clientWidth+1 && r.scrollHeight<=r.clientHeight+1,desc:r.querySelector('.sg-detail').innerText};
    },id);
    const [first,last]=stats.after;
    const good=id==='luffy'?first.includes('20연타')&&last.includes('100연타'):
      id==='saita'?last.includes('1명 명중') && !stats.before[1].includes('명중'):
      id==='toni'?last.includes('10타') && stats.before[1]!==last: first.includes('회복') && last.includes('회복');
    L.assert(good && stats.fit, id+' '+JSON.stringify([stats.before,stats.after,stats.fit]));
    await shot(id);await tap('.sg-pair [data-close]');
  }
};
