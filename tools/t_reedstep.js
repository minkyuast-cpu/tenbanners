// 발차기 뒤 남은 회피는 실제 비켜낸 횟수만큼 줄어든다. 곁에서 공격한 적만 지팡이로 되친다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'shifu'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','batch','move','shield','wall','early','mix','pair','blocked','reset','replace','same','expire','veil','fallen','win']){
        const id=D.wiUlt('shifu',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.shifu,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),foe=foes[0],far=foes[1],uses=big?3:2;
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,7,4);u.face=-1;
        }
        if(mode==='shield')foe.buffs.shd={p:1e6,t:6};
        if(mode==='wall')m.moveTo(far,right?4:6,4);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],target=v.vu[foe.id];
        m.drain();v.skClock();check(s.cast(),'첫 시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.reed,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.end&&steps.length===2&&a.s===(right?-1:1)&&D.SKFX[id].motion,'준비와 방향');
        check(a.plan.length===(big?20:10)&&a.plan.at(-1)===(big?.58:.74),'타수와 마지막 타격');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
          return sum;
        }
        const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        const wear=()=>paint(()=>{
          const r=M.worn(v,w);
          if(r)for(const front of [false,true])M.dress(g,r,w,v,88,72,front,'cle_6','',0,1);
        });
        const tick=dt=>{
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain();
          if(mode==='same'&&ev.some(e=>e.t==='wiMark'&&e.k==='dodge')){
            u._wDg={...u._wDg};ev.push({t:'wiMark',id:foe.id,k:'dodge',ids:[u.id]});
          }
          v.handle(ev);v.skFrame(dt);return ev;
        };
        check(frame()&&!wear(),'미리 걸린 회피');
        const taps=[];
        let marks=0;
        for(let i=1;i<=60;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===7)u.dead=true;
          if(mode==='early'&&i===7)foe.dead=true;
          if(mode==='move'&&i===7){
            const before=frame();m.moveTo(foe,5,1);target.y=target.ty=1;
            check(frame()!==before,'적의 새 위치');
          }
          const ev=tick(i===1&&mode==='batch'?1.1:.05);
          if(a.cut&&ev.length){
            check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!frame(),'시전 중단');
            check(!!wear()===(mode==='early'),'이미 얻은 회피');
          }
          for(const h of ev){
            if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse'))taps.push([h.i,h.ids[0],false]);
            if(h.t==='hit'&&h.by===u.id&&h.type==='phys'&&h.v>0)taps.at(-1)[2]=true;
            if(h.t==='wiMark'&&h.id===u.id&&h.k==='dodge')marks++;
          }
          if(!ev.length||a.cut)continue;
          check(JSON.stringify(taps)===JSON.stringify(a.taps.map(b=>[b.group,b.id,b.hit])),'타격과 시각');
          if(mode==='same')check(!wear(),'같은 묶음에서 바뀐 회피');
          else if(!marks)check(!wear()&&!a.guard,'첫 발차기 전');
          else check(a.guard===u._wDg&&a.guard.n===uses&&Math.abs(a.guard.t-a.taps[big?3:1].at-(big?10:8))<.001&&wear(),'실제로 남은 회피');
          if(!a.end)continue;
          check(a.end.at===v.gclk&&a.end===a.taps.at(-1)&&frame(),'마무리');
          if(mode==='wall')check(!a.push,'앞이 막힌 적');
          if(mode==='full'){
            check(a.push.dx===(right?-16:16)*(big?3:2)&&!a.push.dy,'실제로 밀린 거리');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.52,v);
              check(paint(finish),'마지막 꽃잎');u.veil=true;check(!paint(finish),'은신');u.veil=false;
            }
          }
        }
        const cut=['cancel','cut','early'].includes(mode);
        check(a.cut===cut&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(!cut){
          check(taps.length===a.plan.length&&a.end&&marks===1,'열 번과 스무 번');
          check(taps.filter(c=>c[2]).length===(mode==='shield'?0:a.plan.length),'막힘과 명중');
        }
        if(!cut&&mode!=='same'){
          const b=u._wDg;
          check(wear()&&a.left===uses&&b.ctr===(big?.8:.6),'회피와 반격 배율');
          w.t=1;const idle=wear();w.t=.5;const walk=wear();
          w.t=1;u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const thrust=wear();w.lunge=null;
          check(idle&&walk&&thrust&&new Set([idle,walk,thrust]).size===(v.calmN?1:3),'서기와 걷기, 찌르기');
          m.moveTo(foe,right?6:4,4);target.x=foe.x;target.y=foe.y;m.moveTo(far,1,1);
          if(mode==='full'||mode==='calm'||mode==='inherit'){
            const hp=u.hp;
            v.handle([{t:'miss',id:u.id,by:foe.id},{t:'hit',id:foe.id,by:u.id,v:1}]);
            check(!a.turn&&a.left===uses,'우연히 빗나감');
            m.hurt(u,12,far,{type:'phys'});tick(.04);
            check(!a.turn.back&&a.left===uses-1&&wear()!==idle&&u.hp===hp,'먼 공격은 비키기만');
            for(let j=1;j<uses;j++){
              m.hurt(u,12,foe,{type:'phys'});const ev=tick(.06);
              check(ev.some(h=>h.t==='hit'&&h.by===u.id&&h.id===foe.id)&&a.turn.back&&a.turn.id===foe.id&&u.hp===hp,'실제 반격');
              check(a.left===uses-j-1&&b.n===a.left,'남은 꽃잎');
              tick(.1);if(!v.calmN)check(wear(),'되치기');
            }
            tick(.23);check(!wear(),'마지막 비키기 뒤');
          }else if(mode==='mix'){
            m.emit({t:'miss',id:u.id,by:far.id});m.hurt(u,12,foe,{type:'phys'});tick(.02);
            check(!a.turn&&a.left===uses-1,'다른 회피와 섞인 경우');
          }else if(mode==='pair'){
            m.hurt(u,12,far,{type:'phys'});m.hurt(u,12,foe,{type:'phys'});tick(.02);
            check(a.turn.back&&a.turn.id===foe.id&&a.left===uses-2,'한꺼번에 비키기');
          }else if(mode==='blocked'){
            foe.buffs.shd={p:1e6,t:5};m.hurt(u,12,foe,{type:'phys'});tick(.05);
            check(!a.turn.back&&a.left===uses-1,'반격이 막힘');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u._wDg={...b};
          else if(mode==='expire')m.t=b.t;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else if(mode==='win')m.result='win';
          else delete u._wDg;
          check(!wear(),'회피 자세 해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='88,0,true','발차기와 회피, 지팡이와 양쪽, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'shifu',[5,7,9,11,13,16,20,24,31],(mark,labels)=>{
    if(mark===24)L.assert(labels[0].includes('10연타 · 2칸 밀침')&&labels[1].includes('20연타 · 3칸 밀침'),'열 타와 스무 타');
  });
};
