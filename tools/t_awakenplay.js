// 새 저장에서 같은 맹주를 다시 만나게 한 뒤 1화의 같은 적에게 필살기 단추를 누른다.
'use strict';
module.exports=async(p,shot,L)=>{
 const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
 for (const id of ['musashi','nol']){
  if(await ev(i=>!!(DS.sk2&&DS.sk2.HERO[i]),id))continue;      // 새로 설계한 위인(sk2)은 박자가 달라 h_sk2 가 본다
  await L.newGame(p,{cls:id==='musashi'?'inf':'arc',hero:id});await L.closeAll(p);
  await ev(()=>{const s=DS.G.save;s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;s.cleared[1]=1;});
  for (const up of [false,true]){
   const key=await ev(([id,up])=>{
    const g=DS.G,s=g.save;DS.ui.closeAll();
    if(up && DS.recruitHero(s,null,{wi:id}).wi.k!=='up')throw Error('각성 실패');
    const h=s.chars[s.hero].ps;h.L=50;
    DS.pSync(s);DS.rebuildParty();DS.startScenario(DS.scn(1));g.pause=true;
    const m=g.sim,u=m.byId['c'+s.hero],v=m.live('enemy');
    m.moveTo(u,3,16);
    v.forEach((a,i)=>{a.aggro=!i;a.veil=!!i;a.busy=60;a.hp=a.mhp=50000;});
    m.moveTo(v[0],id==='nol'?6:4,16);
    u.uc=u.gauge=100;u.auto=false;u.busy=0;m.combat=true;
    g.sel=g.view.focus=g.view.sel=u.id;
    m.units.forEach(a=>g.view.vu[a.id]=g.view.mkVu(a,true));
    g.view.snap=true;g.view.tgt=null;DS.renderActs();m.drain();
    return u.ult;
   },[id,up]);
   A(key==='w_'+id+(up?'_x':''),'맹주의 필살기 '+key);
   await wait(1300);await L.closeAll(p);
   await p.tap('#acts .act.ult',{timeout:8000});await wait(220);
   // 매 박자가 끝날 때 멈춰서 기본, 각성의 타격 시점과 그림을 따로 본다.
   const frame=async ([start,end])=>ev(([start,end])=>{
    const g=DS.G,m=g.sim,u=m.byId[g.sel],v=g.view,events=[];
    if(!start){if(!u.order)throw Error('명령 누락');m.runOrder(u);}
    for(let i=start;i<end;i++){
     m.t+=1/60;m.seqTick(1/60);
     const e=m.drain();events.push(...e.filter(x=>x.t==='skill'||x.t==='hit').map(x=>[i,x.t]));
     v.frame(1/60,e);
    }
    const fx=v.skfx.find(o=>o.k==='aw_motion');
    return {own:!!DS.SKFX[u.ult].own,n:v.skfx.length,events,uc:u.uc,err:DS.skfx.stat.err,form:fx?.form,phase:fx && Math.sign(fx.t-fx.wind)};
   },[start,end]);
   const cut=id==='musashi',a=await frame([0,cut?45:24]);
   await shot(key);
   const b=cut?a:await frame([24,36]);
   if(!cut)await shot(key+'_hit');
   const log=cut?a.events:a.events.concat(b.events);
   A(log.filter(e=>e[1]==='skill').length===1 && b.uc<5 && !b.err,'한 번 눌러 한 번 소비');
   A(log.filter(e=>e[1]==='hit').map(e=>e[0]).join()===(cut?'10,25':'29'),'기존 타격 시점 유지 '+JSON.stringify(log));
   A(a.own ? !a.form && !b.form && a.n>0 : up ? (cut?a.form==='cut':a.form==='fire'&&a.phase<0&&b.phase>0) : !a.form && !b.form,'각성 끝동작 '+JSON.stringify(a));
   if(up){
    await ev(id=>{DS.wiDexOpen(id);},id);await wait(400);
    await p.tap('.widet [data-show-wi="'+id+'"]',{timeout:8000});await wait(450);
    await p.tap('.skill-room [data-sr=both]',{timeout:8000});
    await p.tap('.sg-pair [data-hold]',{timeout:8000});
    await ev(id=>{
     const o=document.querySelector('.sg-pair'),bar=o.querySelector('.sg-meter i'),step=o.querySelector('[data-step]');
     for(let i=0;i<15 && 5.5*parseFloat(bar.style.transform.slice(7))<(id==='musashi'?1.11:.72);i++)step.click();
    },id);
    A(await ev(()=>{
     const root=document.querySelector('.sg-pair'),em=root.querySelectorAll('.aw-action');
     const note=root.querySelector('.sg-detail');note.scrollTop=note.scrollHeight;
     return root.scrollTop===0 && root.scrollHeight<=root.clientHeight+1 && root.scrollWidth<=root.clientWidth+1 && em.length===1 && em[0].textContent && em[0].scrollWidth<=em[0].clientWidth+1 &&
       [...root.querySelectorAll('header,canvas,.sg-actions button:not([hidden])')].every(e=>{const r=e.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1&&r.left>=-1&&r.right<=innerWidth+1;});
    }),'두 기술 비교와 조작 영역');
    await shot(id+'_pair');await L.closeAll(p);
   }
  }
 }
};
