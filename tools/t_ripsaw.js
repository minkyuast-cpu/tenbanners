// 실제 열 번과 서른 번의 타격, 마지막 돌진과 보호막이 있는 동안의 바퀴만 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'denji'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','shield','strong','break','replace','same','expire','veil','fallen','reset','result']){
        const id=D.wiUlt('denji',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('cav',D.WI.denji,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),friend=m.live('ally').find(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='strong')u.buffs.shd={p:900,t:7};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:7});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],coat=w.attire={test:true};
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].ripsaw,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.end==null&&steps.length===2&&D.SKFX[id].motion,'시동과 날');
        check(Math.abs(e.dur-(big?1.38:.4))<1e-6&&a.len===80,'다섯 칸');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
          return g.getImageData(62,46,52,52).data.join(',');
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!w.vow,'보호막 전');
        let beats=0;
        for(let i=1;i<=67;i++){
          if(mode==='cancel'&&i===5)u.dead=true;
          const dt=i===1&&mode==='batch'?1.7:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          if(mode==='same'&&events.some(e=>e.t==='buff'&&e.s==='shd')){
            u.buffs.shd={...u.buffs.shd};events.push({t:'buff',id:u.id,s:'shd',p:u.buffs.shd.p});
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.vow,'중단 뒤');frame();
          }
          const taps=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(!taps.length)continue;
          beats+=taps.length;frame();
          const from=events.lastIndexOf(taps.at(-1));
          const hits=events.slice(from).filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys').map(e=>e.id);
          check(beats===a.teeth&&hits.join()===a.bite.hits.join(),'맞은 적');
          if(mode==='shield')check(!hits.length,'적이 모두 막음');
          if(!taps.at(-1).last){check(a.end==null&&!w.vow,'마지막에만 보호막');continue;}
          check(a.end===v.gclk&&w.attire===coat&&!v.vu[friend.id].vow,'끝과 동료');
          const dash=events.find(h=>h.t==='leap'&&h.id===u.id&&h.dash);
          check((dash?[dash.x,dash.y].join():'')===(a.dash||[]).join(),'진짜 착지');
          if(mode==='same'){check(!w.vow,'같은 힘으로 덮어씀');continue;}
          const r=M.worn(v,w,'vow');
          check(r&&w.traces&&r.a===a&&r.shd===u.buffs.shd&&r.shd.t===(big?12:10),'방패 주인');
          if(mode==='strong')check(r.full===900,'더 두꺼운 보호막');
          if(mode==='full'&&!enemy){
            check(hits.length===3&&a.taunt.length===3&&a.dash.join()==='5,4','도발과 짧은 돌진');
            check(a.bite.pushed.join()===(big?foes[2].id:''),'실제로 밀린 적');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.44,v);
              draw(finish,true);u.veil=true;draw(finish,false);u.veil=false;
            }
          }
        }
        check(a.cut===(mode==='cancel')&&(a.cut?beats>0&&beats<10:beats===(big?30:10)),'중단과 타수');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(w.vow){
          const r=w.vow,wear=()=>draw(()=>M.drawTraces(g,w,v,88,72,'cav_6','',0,1),true);
          if(mode==='full'||mode==='calm'){
            w.t=1;const idle=wear();w.t=.5;check((idle===wear())===(mode==='calm'),'걸음');
            w.t=1;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
            check(w.lunge,'일반 공격');w.lunge.t=.5;
            const attack=wear();w.lunge=null;const guard=wear();
            check((guard===attack)===(mode==='calm'),'공격');
            const before=u.hp;
            m.hurt(u,Math.floor(r.full*.7),foes[0],{type:'phys'});v.handle(m.drain());
            const block=wear();
            check(before===u.hp&&guard!==block&&r.block===v.gclk&&r.shd.p<r.full,'막음과 남은 보호막');
            delete r.block;check((block===wear())===(mode==='calm'),'막을 때 번쩍임');
          }
          if(mode==='break'){
            m.hurt(u,r.full*2,foes[0],{type:'phys'});v.handle(m.drain());check(r.shd.p===0,'보호막 소진');
          }else if(mode==='reset')v.skReset();
          else if(mode==='result')m.result='win';
          else if(mode==='replace')u.buffs.shd={...r.shd};
          else if(mode==='expire')r.shd.t=0;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else delete u.buffs.shd;
          check(!M.worn(v,w,'vow'),'보호막 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='68,0,true','두 진영의 연타와 톱바퀴 방패, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'denji',[5,7,10,13,17,19,22,26,32],(mark,labels)=>{
    if(mark===26)L.assert(labels[0].includes('3명 · 10타씩 · 1명 보호막')&&labels[1].includes('3명 · 30타씩 · 1칸 밀침'),'세 명에게 10타와 30타');
  });
};
