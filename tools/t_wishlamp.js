// 회복이 비어도 상태를 풀 수 있다. 보호막이 깨진 동료에게는 마지막 꽃잎도 남지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'genie'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','healthy','clean','empty','batch','far','broken']){
        const id=D.wiUlt('genie',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mon',D.WI.genie,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const friends=m.live('ally'),patient=friends.find(o=>o!==u);
        if(mode==='healthy'||mode==='empty')friends.forEach(o=>o.hp=o.mhp);
        if(mode==='empty')friends.forEach(o=>o.gauge=100);
        if(mode!=='clean'&&mode!=='empty')patient.st.slow={t:5};
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:34,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:right?-23:0,y:0};
        v.onScreen=(x,y)=>mode!=='far'||x!==u.x||y!==u.y;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].lamp,fx=v.skfx.find(f=>f.a===a);
        check(fx&&a.big===big&&a.count===(big?3:2)&&D.SKFX[id].motion,'등불');
        const heals=[],clean=[],gains=[],guards=[];
        function compare(events){
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))heals.push([]);
            if(e.t==='heal'&&e.v>0&&!e.drain)heals[heals.length-1].push(e.id);
            if(e.t==='cleanse')clean.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v>0)gains.push({id:e.id,n:e.v});
            if(e.t==='buff'&&e.s==='shd'&&e.p>0)guards.push(e.id);
          }
          check(JSON.stringify(heals)===JSON.stringify(a.pulses.map(b=>b.heals)),'회복 흐름 '+heals.length);
          check(clean.join()===a.clean.join()&&JSON.stringify(gains)===JSON.stringify(a.gains),'해제와 게이지');
          check(guards.join()===a.guards.map(h=>h.id).join(),'보호막');
        }
        compare(start);
        check(heals.length===1&&heals[0].length===(['healthy','empty'].includes(mode)?0:2),'첫 회복');
        check(clean.length===(['clean','empty'].includes(mode)?0:1)&&!patient.st.slow,'첫 해제');
        check(guards.length===(big?3:0)&&a.guards.every(h=>h.shield===m.byId[h.id].buffs.shd),'첫 보호막');
        if(mode==='empty')check(!gains.length,'가득 찬 게이지');
        if(mode==='full')check(gains.length===2&&gains.every(h=>h.n===(big?25:20)),'게이지 상한');
        if(mode==='broken')friends.forEach(o=>delete o.buffs.shd);
        const visible=()=>g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          D.skfx.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(visible()===!a.cut,'등불과 중단 '+m.t);
        }
        draw();
        let pending=[];
        for(let i=1;i<=72;i++){
          if(mode==='cancel'&&i===2)u.dead=true;
          m.t=i*.05;m.seqTick(.05);pending.push(...m.drain());
          if(mode==='batch'&&i%6)continue;
          const events=pending;pending=[];
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
          if(!events.length)continue;
          compare(events);draw();
          if(events.some(e=>e.t==='beat'&&e.qid===q)&&big&&['broken','full'].includes(mode)){
            const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(visible()===(mode==='full'),'남은 보호막만');
          }
        }
        check(heals.length===(mode==='cancel'?1:big?3:2),'박자 수');
        check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='48,0,true','회복, 해제, 게이지, 보호막, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'genie',[5,7,11,13,16,19,22],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('2회')&&labels[1].includes('3회')&&labels[1].includes('3명 보호막'),'기본과 각성 '+labels);
  });
};
