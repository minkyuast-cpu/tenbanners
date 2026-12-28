// 적은 둘레 두 칸, 아군은 각성하면 세 칸까지 닿는다. 걸음과 피격은 보호막 주인에게서 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'sam'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','edge','shield','strong','reach','break','reset','replace','expire','veil','fallen','empty']){
        const id=D.wiUlt('sam',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.sam,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally').filter(o=>o!==u),friend=ally[0];
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='edge')m.moveTo(u,enemy?1:9,4);
        if(mode==='reach')m.moveTo(friend,1,3);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')friend.buffs.shd={p:900,t:7};
        if(mode==='shield')foes[1].buffs.shd={p:1e6,t:7};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],f=v.vu[friend.id],coat=f.attire={test:true};
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].skySpar,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.end==null&&steps.length===2&&D.SKFX[id].motion,'하강과 여파');
        check(Math.abs(e.dur-(big?1.55:.45))<1e-6&&Math.abs(a.times[0]-(big?.446:.45))<1e-6,'시작과 끝');
        if(mode==='edge')check(a.s===(enemy?1:-1),'가장자리');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
          return g.getImageData(64,46,48,52).data.join(',');
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!w.vow&&!f.vow,'보호막 전');
        let beats=0;
        for(let i=1;i<=66;i++){
          if(mode==='cancel'&&i===(big?16:4))u.dead=true;
          const dt=i===1&&mode==='batch'?1.7:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.vow&&!f.vow,'중단 뒤');
            frame();
          }
          const taps=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(!taps.length)continue;
          beats+=taps.length;frame();
          const hits=events.filter(ev=>ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type==='phys').map(e=>e.id);
          const guards=events.filter(e=>e.t==='buff'&&e.s==='shd'&&e.p>0).map(e=>e.id);
          const landed=a.beats.slice(-taps.length).flatMap(p=>p.hits.map(h=>h.id));
          check(beats===a.beats.length&&hits.join()===landed.join(),'매번 맞은 적');
          if(!taps.some(ev=>ev.last)){
            check(!guards.length&&!a.end&&!f.vow&&!w.vow,'마지막에만 보호막');continue;
          }
          check(a.end===a.beats[beats-1]&&a.end.at===v.gclk,'착지 시각');
          check(a.allies.join()===guards.join()&&f.attire===coat,'아군과 기존 옷');
          for(const id of guards){
            const actor=v.vu[id],r=M.worn(v,actor,'vow');
            check(r&&actor.traces&&r.a===a&&r.shd===actor.u.buffs.shd&&r.shd.t===(big?12:10),'방패 주인');
          }
          if(mode==='empty')check(!hits.length,'적 없는 자리');
          if(mode==='strong')check(f.vow.full===900,'더 두꺼운 보호막');
          if(mode==='reach')check(!!f.vow===big&&guards.length===(big?3:2),'세 칸 거리');
          if(mode==='shield')check(hits.length===4,'막음');
          if(mode==='full'){
            check(hits.length===5&&guards.length===3&&w.vow,'적과 동료');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.44,v);
              draw(finish,true);[u,...ally].forEach(o=>o.veil=true);
              draw(finish,false);[u,...ally].forEach(o=>o.veil=false);
            }
          }
        }
        check(a.cut===(mode==='cancel')&&beats===(a.cut?big?1:0:big?3:1),'중단과 타수');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(f.vow){
          const r=f.vow,wear=()=>draw(()=>M.drawTraces(g,f,v,88,72,'fly_6','',0,1),true);
          if(mode==='full'||mode==='calm'){
            f.t=1;const idle=wear();f.t=.5;check((idle===wear())===(mode==='calm'),'걸음');
            f.t=1;friend.gauge=100;m.attack(friend,foes[0]);v.handle(m.drain());
            check(f.lunge,'일반 공격');f.lunge.t=.5;
            const attack=wear();f.lunge=null;const guard=wear();
            check((guard===attack)===(mode==='calm'),'공격');
            const before=friend.hp;
            m.hurt(friend,16,foes[0],{type:'phys'});v.handle(m.drain());
            check(before===friend.hp&&guard!==wear()&&r.block===v.gclk&&r.shd.p<r.full,'막음과 남은 보호막');
          }
          if(mode==='break'){
            m.hurt(friend,r.full*2,foes[0],{type:'phys'});v.handle(m.drain());check(r.shd.p===0,'보호막 소진');
          }
          else if(mode==='reset')v.skReset();
          else if(mode==='replace')friend.buffs.shd={...r.shd};
          else if(mode==='expire')r.shd.t=0;
          else if(mode==='fallen')friend.dead=true;
          else if(mode==='veil')friend.veil=true;
          else delete friend.buffs.shd;
          check(!M.worn(v,f,'vow'),'동료 한 명 보호막 종료');
          if(mode!=='reset')check(M.worn(v,w,'vow'),'쓴 사람 보호막 유지');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','양쪽 착지와 아군 보호막, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sam',[5,8,9,12,15,18,20,24,28,32],(mark,labels)=>{
    if(mark===24)L.assert(labels[0].includes('5명 명중 · 4명 1칸 밀침')&&labels[1].includes('5명 · 3타씩 · 최대 2칸 밀침'),'한 번과 여진 세 번');
  });
};
