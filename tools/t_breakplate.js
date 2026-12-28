// 실제로 밀려난 적의 거리와, 도발만 또는 방어만 남을 때 갑옷 모양을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','mar');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','calm','lite','low','batch','early','late','empty','shield','boss','strong',
      'same','steal','move','away','walk','gear','replace','dead','reset','over','expire','kill'];
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt('reiner',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const s=D.skillSample('mar',D.WI.reiner,id,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='kill')foes.slice(1).forEach(o=>o.hp=1);
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='strong')u.buffs.def={p:65,t:14};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.plate,wear=()=>M.worn(v,w),fx=v.skfx.filter(z=>z.a===a);
      check(D.SKFX[key].motion&&a.big===big&&fx.length===2&&!wear(),'준비');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=scene(),hits=[],push=[],calls=[];
      check(first,'첫 장면');u.veil=true;check(!scene(),'은신');u.veil=false;
      for(let i=1;i<=56;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===11)u.dead=true;
        if(mode==='move'&&i===8)m.moveTo(u,1,2);
        if(mode==='away'&&i===8)m.moveTo(foes[0],2,2);
        if(mode==='walk'&&i===8)foes.forEach(o=>v.vu[o.id].x+=.27);
        const dt=i===1&&mode==='batch'?1.65:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='same'&&big&&ev.some(e=>e.last))ev.push({t:'buff',s:'def',p:30,id:u.id});
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!wear()&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(!a.end){check(!wear()&&scene()&&((scene()===first)===v.calmN),'발 구르기');continue;}
        check(!!scene()===!v.calmN,'마지막 장면');
        check(a.end===a.taps.at(-1)&&a.end.push.map(z=>z.id).join()===push.join(),'실제 밀림');
        check(a.calls.map(z=>z.id).join()===calls.join(),'실제 도발');
        const armor=big&&mode!=='strong'&&mode!=='same';
        check(!!a.armor===armor&&!!wear()===(armor||calls.length>0),'도발과 갑옷');
        if(armor)check(a.armor===u.buffs.def&&a.armor.p===30&&a.armor.t===10,'방어 강화');
        if(mode==='boss')check(!push.length&&a.calls.length===5&&a.calls.every(z=>z.until===m.t+(big?3:2.5)),'보스');
        if(mode==='full'||mode==='walk'){
          check(push.length===(enemy?5:4)&&a.end.push.every(z=>Math.hypot(z.dx,z.dy)===(big?32:16)),'밀린 거리');
          check(a.calls.length===5&&a.calls.every(z=>z.until===m.t+(big?6:5)),'도발 시간');
        }
        if(mode==='move')check(a.end.x===24&&a.end.y===46&&!a.calls.length,'시전자 이동');
        if(big&&(mode==='full'||mode==='arena')){
          const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.46,v));
          const lock=tail();w.x+=.6;check(lock&&tail()!==lock,'덧판이 어깨를 따라감');w.x-=.6;
          u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!scene(),'효과 종료');
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:4:big?9:6),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===hits[j].join()),'타격 대상');
      if(mode==='full'||mode==='arena'||mode==='inherit')check(hits.every(l=>l.length===(mode==='arena'?1:5)),'전원 명중');
      if(mode==='full')check(a.taps.map(b=>Math.round(b.at*20)).join()===(big?'3,6,8,10,12,13,14,16,29':'4,6,9,10,12,12'),'박자');
      if(mode==='shield'||mode==='empty')check(!hits.flat().length,'막힌 타격');
      if(mode==='away')check(hits[0].length===5&&hits.at(-1).length===4,'범위 이탈');
      if(mode==='kill')check(a.calls.length===1&&a.calls[0].id===foes[0].id,'쓰러진 상대');
      if(wear()){
        const paint=(step=0,pose='')=>pixels(()=>[false,true].forEach(f=>M.dress(g,wear(),w,v,94,72,f,'mar_6',pose,step,3)));
        w.hit=w.lunge=null;
        const idle=paint();check(idle,'갑옷 입기');
        check((paint(1)===paint(2))===v.calmN,'걷기');
        w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
        if(['full','calm','arena'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((paint()===idle)===v.calmN&&paint(0,'atk'),'갑옷으로 밀기');w.lunge=null;
        }
        u.veil=true;check(!wear(),'숨기');u.veil=false;check(wear(),'은신 해제');
        if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='steal'){
          foes.forEach(o=>o.hate='other');check(!!wear()===big&&(!big||paint()!==idle),'방어만 유지');delete u.buffs.def;
        }else if(mode==='replace'){
          u.buffs.def={...u.buffs.def};foes.forEach(o=>o.hateT++);
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<205;i++){
            m.tick(.05);m.drain();
            check(!!wear()===(!!u.buffs.def||foes.some(o=>o.hate===u.id&&o.hateT>m.t)),'만료 '+i);
          }
        }else{
          delete u.buffs.def;
          if(mode==='full')check(wear()&&((paint()!==idle)===big),'도발만 유지');
          foes.forEach(o=>o.dead=true);
        }
        check(!wear(),'갑옷 벗기');
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,0,true','갑옷과 도발, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'reiner',[5,7,9,11,13,15,17,19,21,24,29,33],(mark,labels)=>{
    if(mark===21)L.assert(labels[0].includes('6타씩 · 4명 1칸 밀침')&&labels[1].includes('9타씩 · 4명 2칸 밀침'),'연타와 밀림');
  });
};
