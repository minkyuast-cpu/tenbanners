// 창은 붙든 자리에, 은빛 선은 피해가 들어간 자리에, 매듭은 실제 공격 강화에 따라붙는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'lancelot'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','wall','shield','strong','boss','left','up','down','reset','replace','expire','veil']){
        const id=D.wiUlt('lancelot',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('pike',D.WI.lancelot,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally').filter(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='left')m.moveTo(u,9,4);
        if(mode==='up')m.moveTo(u,4,7);
        if(mode==='down')m.moveTo(u,4,1);
        if(mode==='wall'){m.moveTo(ally[0],9,4);m.moveTo(ally[1],10,4);}
        if(mode==='boss')foes[4].role='boss';
        if(mode==='strong')u.buffs.atk={p:140,t:7};
        if(mode==='shield')foes[1].buffs.shd={p:1e6,t:7};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].reedpoint,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.beats.length&&steps.length===2&&D.SKFX[id].motion,'창과 창 자국');
        check(e.dur===(big?.364:.08)&&a.times.length===(big?8:1),'시작과 끝');
        if(mode==='left')check(Math.abs(a.angle)===Math.PI,'왼쪽');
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
        frame();check(!M.worn(v,w),'공격 강화 전');
        let hits=0,beats=0;
        for(let i=1;i<=60;i++){
          if(mode==='cancel'&&i===(big?5:1))u.dead=true;
          const dt=i===1&&mode==='batch'?1.04:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          const beatsList=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(a.cut)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast,'중단 뒤');
          if(!beatsList.length){if(a.cut&&events.length)frame();continue;}
          beats+=beatsList.length;
          hits+=events.filter(ev=>ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect').length;
          check(beats===a.beats.length&&hits===a.beats.reduce((n,p)=>n+p.hits.length,0),'박자와 명중');
          frame();
          const last=beatsList.some(ev=>ev.last);
          check(!!a.end===last&&!!a.land===last,'마무리 박자');
          if(!last){check(!a.pins.length&&!M.worn(v,w),'준비 중');continue;}
          const jump=events.find(o=>o.t==='leap'&&o.id===u.id&&o.dash);
          const held=events.filter(o=>o.t==='wiHold'&&o.by===u.id);
          check(a.land.join()===[u.x*16+8,u.y*16+8].join(),'실제 도착');
          check(held.map(o=>o.id).join()===a.pins.map(o=>o.id).join(),'발 묶기');
          check(!!M.worn(v,w)===(mode!=='strong'),'실제 공격 강화');
          if(mode==='boss')check(Math.abs(foes[4]._wHoldT-m.t-(big?1:.75))<1e-6,'우두머리 붙들기');
          if(mode==='wall')check(!jump,'빈칸 없음');
          if(mode==='shield')check(hits===beats*4,'보호막');
          if(mode==='full'){
            check(jump&&u.buffs.atk.p===(big?30:20)&&u.buffs.atk.t===(big?14:12)&&hits===beats*5,'공격 강화 수치와 타수');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.37,v);
              draw(finish,true);
            }
          }
        }
        check(a.cut===(mode==='cancel')&&beats===(a.cut?big?4:0:big?8:1),'중단과 타수 '+beats);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'여운 종료');
        if(!a.cut&&mode!=='strong'){
          const buff=u.buffs.atk;
          const r=M.worn(v,w);check(r&&r.a===a&&r.buff===buff,'남은 공격 강화');
          if(mode==='full'||mode==='calm'){
            const wear=front=>draw(()=>M.dress(g,r,w,v,88,72,front,'pike_6','',0,1),true);
            w.t=1;wear(false);const idle=wear(true);
            w.t=.5;check((idle===wear(true))===(mode==='calm'),'걸음');
            w.t=1;u.gauge=100;
            const foe=foes[4];m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'일반 공격');w.lunge.t=.5;
            const thrust=wear(true);w.lunge=null;const guard=wear(true);
            check((guard===thrust)===(mode==='calm'),'찌르기');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.atk={...buff};
          else if(mode==='expire')buff.t=0;
          else if(mode==='veil')u.veil=true;
          else delete u.buffs.atk;
          check(!M.worn(v,w),'착용 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','양쪽 돌진, 발 묶기와 공격 강화, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'lancelot',[5,7,10,14,17,24,32],(mark,labels)=>{
    if(mark===17)L.assert(labels[0].includes('5명 명중 · 1명 공격 강화')&&labels[1].includes('5명 · 8타씩 · 1명 공격 강화'),'강화와 여덟 번 찌르기');
  });
};
