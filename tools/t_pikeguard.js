// 실제로 관통한 대상, 도발된 대상, 발을 디딘 칸이 각각 다를 수 있다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'okoye'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','wall','shield','strong','near','left','up','down','reset','replace','expire','veil']){
        const id=D.wiUlt('okoye',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('pike',D.WI.okoye,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally').filter(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='left')m.moveTo(u,9,4);
        if(mode==='up')m.moveTo(u,4,7);
        if(mode==='down')m.moveTo(u,4,1);
        if(mode==='wall'){m.moveTo(ally[0],9,4);m.moveTo(ally[1],10,4);}
        if(mode==='near')m.moveTo(foes[4],3,5);
        if(mode==='strong')u.buffs.def={p:140,t:7};
        if(mode==='shield')foes[1].buffs.shd={p:1e6,t:7};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].pikeGuard,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&steps.length===2&&D.SKFX[id].motion,'창과 불꽃');
        check(e.dur===(big?.79:.06)&&a.times.length===(big?4:1),'시작과 끝');
        if(mode==='left')check(a.s===-1&&a.angle===0,'왼쪽');
        if(mode==='up'||mode==='down')check(a.angle===(mode==='up'?-1:1)*Math.PI/2,'세로');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
          return data.reduce((sum,n)=>sum+n,0);
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!M.worn(v,w),'방어 전');
        let hits=0,beats=0;
        for(let i=1;i<=50;i++){
          if(mode==='cancel'&&i===(big?6:1))u.dead=true;
          const dt=i===1&&mode==='batch'?1.04:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          const taps=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(a.cut)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast,'중단 뒤');
          if(!taps.length){if(a.cut&&events.length)frame();continue;}
          beats+=taps.length;
          hits+=events.filter(ev=>ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect').length;
          check(beats===a.taps.length&&hits===a.taps.reduce((n,p)=>n+p.hits.length,0),'박자와 명중');
          frame();
          const last=taps.some(ev=>ev.last);
          check(!!a.end===last&&!!a.land===last,'마무리 박자');
          if(!last){check(!a.def&&!a.call.length&&!M.worn(v,w),'준비 중');continue;}
          const jump=events.find(o=>o.t==='leap'&&o.id===u.id&&o.dash);
          const taunt=events.find(o=>o.t==='taunt'&&o.id===u.id);
          check(a.land.join()===[u.x*16+8,u.y*16+8].join(),'실제 도착');
          check((taunt?taunt.ids:[]).join()===a.call.join(),'도발');
          check(!!a.def===(mode!=='strong')&&!!M.worn(v,w)===!!a.def,'실제 방어');
          if(mode==='near')check(a.call.includes(foes[4].id)&&a.call.length===(big?4:3),'줄 밖 도발');
          if(mode==='wall')check(!jump,'빈칸 없음');
          if(mode==='shield')check(hits===beats*4,'보호막');
          if(mode==='full'){
            check(jump&&a.def.p===(big?60:40)&&a.def.t===(big?12:10)&&hits===beats*5,'방어 수치와 타수');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.37,v);
              draw(finish,true);u.veil=true;draw(finish,false);u.veil=false;
            }
          }
        }
        check(a.cut===(mode==='cancel')&&beats===(a.cut?big?2:0:big?4:1),'중단과 타수 '+beats);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'여운 종료');
        if(a.def){
          const r=M.worn(v,w);check(r&&r.a===a&&r.buff===a.def,'남은 방어');
          if(mode==='full'||mode==='calm'){
            const wear=front=>draw(()=>M.dress(g,r,w,v,88,72,front,'pike_6','',0,1),true);
            w.t=1;wear(false);const idle=wear(true);
            w.t=.5;check((idle===wear(true))===(mode==='calm'),'걸음');
            w.t=1;u.gauge=100;
            const foe=foes[4];m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'일반 공격');w.lunge.t=.5;
            const thrust=wear(true);w.lunge=null;const guard=wear(true);
            check((guard===thrust)===(mode==='calm'),'찌르기');
            m.hurt(u,10,foe,{type:'phys'});v.handle(m.drain());
            check(w.hit,'피격');w.hit.t=.5;
            check((guard===wear(true))===(mode==='calm'),'막기');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.def={...a.def};
          else if(mode==='expire')a.def.t=0;
          else if(mode==='veil')u.veil=true;
          else delete u.buffs.def;
          check(!M.worn(v,w),'착용 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','양쪽 돌진, 도발과 방어, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'okoye',[5,6,7,8,9,10,11,12,13,14,15,16,18,20,23,29],(mark,labels)=>{
    if(mark===14)L.assert(labels[0].includes('1명 방어 강화')&&labels[1].includes('4타씩 · 1명 방어 강화'),'방어와 네 번 찌르기');
  });
};
