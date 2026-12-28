// 이그리트가 칼을 내리고 한 명씩 보호막을 잃을 때까지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'igris'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','shield','strong','reach','break','reset','replace','expire','veil','fallen','empty','win']){
        const id=D.wiUlt('igris',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.igris,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),friend=m.live('ally').find(o=>o!==u);
        if(mode==='reach')m.moveTo(friend,1,3);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')friend.buffs.shd={p:900,t:7};
        if(mode==='shield')foes[1].buffs.shd={p:1e6,t:7};
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],f=v.vu[friend.id],coat=f.attire={test:true};
        m.drain();v.skClock();check(s.cast(),'첫 시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.oath,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.end==null&&steps.length===2&&D.SKFX[id].motion,'큰 칼');
        check(a.drop===(big?6:0)&&Math.abs(a.times[a.drop]-(big?1.4:.171))<1e-6,'내려칠 시각');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
          return sum;
        }
        const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        check(frame()&&!w.vow&&!f.vow,'방패 전 예고');
        const hits=[],kept=[];
        for(let i=1;i<=66;i++){
          if(mode==='cancel'&&i===4)u.dead=true;
          const dt=i===1&&mode==='batch'?1.6:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(a.cut&&ev.length)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.vow&&!f.vow&&!frame(),'중단');
          for(const h of ev){
            if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse'))hits.push([]);
            if(h.t==='hit'&&h.by===u.id&&h.type==='phys'&&h.v>0)hits.at(-1).push(h.id);
            if(h.t==='buff'&&h.s==='shd'&&h.p>0)kept.push(h.id);
          }
          if(!ev.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.beats.map(b=>b.hits.map(h=>h.id))),'명중 순서');
          if(!a.end)check(!kept.length&&!w.vow&&!f.vow,'마지막 타격 전');
          if(!ev.some(h=>h.qid===q&&h.last))continue;
          check(a.end.at===v.gclk&&a.end===a.beats.at(-1)&&frame(),'마무리');
          check(f.attire===coat&&kept.join()===a.allies.join()&&w.vow,'보호 대상');
          if(mode==='reach')check(!!f.vow===big,'세 칸');
          if(mode==='empty')check(!hits.flat().length,'빈 자리');
          if(mode==='strong')check(f.vow.full===900,'더 큰 보호막');
          if(mode==='shield')check(hits.every(h=>!h.includes(foes[1].id)),'막힌 자리');
          if(mode==='full')check(hits.every(h=>h.length===5)&&kept.length===3,'다섯 적과 세 아군');
        }
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(mode==='cancel')check(a.cut&&!a.end,'시전 중단');
        else{
          check(hits.length===(big?7:4)&&a.end&&w.vow.shd.t===(big?12:10),'실제 타수와 보호 시간');
          const wear=()=>paint(()=>M.drawTraces(g,w,v,88,72,'inf_6','',0,1));
          w.lunge=null;w.t=1;const idle=wear();w.t=.5;const walk=wear();
          w.t=1;u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const thrust=wear();w.lunge=null;
          check(idle&&walk&&thrust&&new Set([idle,walk,thrust]).size===(v.calmN?1:3),'서기, 걷기, 찌르기');
          const before=u.hp,r=w.vow;
          m.hurt(u,16,foes[0],{type:'phys'});v.handle(m.drain());
          check(before===u.hp&&r.block===v.gclk&&r.shd.p<r.full&&wear()!==idle,'막음');
          if(mode==='break'){m.hurt(u,r.full*2,foes[0],{type:'phys'});v.handle(m.drain());}
          else if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.shd={...r.shd};
          else if(mode==='expire')r.shd.t=0;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else if(mode==='win')m.result='win';
          else delete u.buffs.shd;
          check(!M.worn(v,w,'vow'),'어깨 갑옷 해제');
          if(mode!=='win'&&mode!=='reset'&&kept.includes(friend.id))check(M.worn(v,f,'vow'),'동료 보호 유지');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','칼과 어깨 갑옷, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'igris',[5,8,11,14,18,22,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('4타씩')&&labels[1].includes('7타씩')&&labels.every(s=>s.includes('3명 보호막')),'네 번과 일곱 번');
  });
};
