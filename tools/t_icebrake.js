// 얼음이 깨지는 순간의 네 칸과 실제 공격 약화, 동료의 회복을 따로 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'hitsugaya'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','cancel','cut','batch','shield','move','reach','healthy','replace','same','clean','expire','death','veil','reset','exit']){
        const id=D.wiUlt('hitsugaya',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.hitsugaya,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),allies=m.live('ally').filter(w=>w!==u);
        if(enemy){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,6);u.face=-1;
        }
        if(mode==='reach')m.moveTo(allies[0],1,1);
        if(mode==='healthy')allies.forEach(w=>w.hp=w.mhp);
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:7});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].iceBrake,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.end&&steps.length===2&&D.SKFX[id].motion&&a.sign===(enemy?-1:1),'시작과 방향');
        check(a.plan.length===(big?8:4)&&a.tiles.length===4&&Math.abs(a.span-(big?1.85:.684))<1e-6,'타수와 네 칸');
        const chosen=foes.filter(o=>a.tiles.some(t=>o.x===t[0]&&o.y===t[1]));
        const frozen=o=>M.worn(v,v.vu[o.id],'smudge');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;
          for(let j=3;j<data.length;j+=4)sum+=data[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!foes.some(frozen),'약화 전');
        let beats=0;
        for(let i=1;i<=76;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===7)u.dead=true;
          if(mode==='move'&&i===6)m.moveTo(chosen[0],1,2);
          const dt=i===1&&mode==='batch'?1.9:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          if(mode==='same'&&events.some(e=>e.t==='buff'&&e.s==='atk')){
            const o=chosen[0];o.buffs.atk={...o.buffs.atk};
            events.push({t:'buff',id:o.id,s:'atk',p:o.buffs.atk.p});
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(!a.end&&!v.ultDim&&!v.scenes.length&&!v.vu[u.id].cast&&!foes.some(frozen),'중단 뒤');frame();
          }
          const taps=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(!taps.length)continue;
          beats+=taps.length;frame();
          const from=events.lastIndexOf(taps.at(-1));
          const hits=events.slice(from).filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic').map(e=>e.id);
          check(beats===a.count&&hits.join()===a.strike.hits.join(),'매번 맞은 적');
          if(mode==='shield')check(!hits.length,'모두 방어');
          if(!taps.at(-1).last){check(!a.end&&!foes.some(frozen)&&!a.cooled.length,'마지막에만 약화와 회복');continue;}
          check(a.end.at===v.gclk&&!frozen(u)&&!allies.some(frozen),'끝과 동료');
          const heals=events.filter(e=>e.t==='heal'&&e.v>0).map(e=>e.id);
          check(a.cooled.join()===heals.join(),'실제 회복');
          if(mode==='healthy')check(!a.cooled.length,'회복할 동료가 없음');
          if(mode==='reach')check(!a.cooled.includes(allies[0].id),'세 칸 밖');
          const less=mode==='same'||mode==='move';
          check(a.bound.length===(less?3:4)&&(!less||!frozen(chosen[0])),'마지막에 약해진 사람');
          for(const o of foes){
            const r=frozen(o);
            check(!!r===a.bound.includes(o.id),'약화 주인');
            if(r)check(r.a===a&&o.buffs.atk.t===(big?10:9)&&o.buffs.atk.p===(big?-25:-20),'공격 약화');
          }
          if(mode==='full'&&!enemy){
            check(hits.length===4&&heals.length===(big?2:0),'표본의 명중과 회복');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.4,v);
              draw(finish,true);[...foes,...allies].forEach(o=>o.veil=true);
              draw(finish,false);[...foes,...allies].forEach(o=>o.veil=false);
            }
          }
        }
        const cut=mode==='cancel'||mode==='cut';
        check(a.cut===cut&&(cut?beats<a.plan.length:beats===a.plan.length),'중단과 타수');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(!cut){
          const o=m.byId[a.bound[0]],w=v.vu[o.id],sign=o.buffs.atk;
          const wear=()=>draw(()=>M.drawTraces(g,w,v,88,72,'','',0,1),true);
          if(mode==='full'||mode==='calm'){
            w.hit=null;w.t=1;const idle=wear();w.t=.5;check((idle===wear())===(mode==='calm'),'서리가 떨어지는 걸음');
            w.t=1;o.gauge=100;m.attack(o,u);v.handle(m.drain());
            check(w.lunge,'일반 공격');w.lunge.t=.5;
            const attack=wear();w.lunge=null;check((wear()===attack)===(mode==='calm'),'칼날을 따라감');
            sign.t=.7;check(wear()!==idle,'서리가 녹음');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='exit')m.result='win';
          else if(mode==='replace')o.buffs.atk={...sign};
          else if(mode==='expire')sign.t=0;
          else if(mode==='death')o.dead=true;
          else if(mode==='veil')o.veil=true;
          else delete o.buffs.atk;
          check(!frozen(o),'약화 종료');
          if(mode!=='reset'&&mode!=='exit')check(frozen(m.byId[a.bound[1]]),'다른 적의 얼음 유지');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','얼음 칼날, 네 칸과 동료 회복, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hitsugaya',[5,8,11,14,18,22,25,28,32],(mark,labels)=>{
    if(mark===28)L.assert(labels[0].includes('4명 · 4타씩 · 4명 공격 약화')&&labels[1].includes('2명 회복 · 4명 공격 약화'),'네 명의 공격 약화와 두 동료 회복');
  });
};
