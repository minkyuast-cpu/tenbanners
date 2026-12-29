// 불꽃의 연성 · 대령의 불꽃. 피해, 화상, 실제로 밀린 사람은 서로 다르다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=JSON.stringify(D.G.save);
    let runs=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of [
      'full','inherit','lite','low','still','off','batch','cancel','break','shield','immune','exit',
      'strong','late','same','boss','resist','clean','expire','replace','dead','veil','result','reset'
    ]){
      const base=D.wiUlt('mustang',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const s=D.skillSample('fly',D.WI.mustang,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
      if(enemy){
        m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=-1;
      }
      const first=foes[0];
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:4});
      if(mode==='immune')first.fx={...first.fx,immune:{burn:1}};
      if(mode==='strong')first.st.burn={p:7,t:13,acc:1,by:'prior'};
      if(mode==='boss')first.role='boss';
      if(mode==='resist')first.fx={...first.fx,stRes:.5};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;v.spd=v.k=1;
      v.W=cv.width=176;v.H=cv.height=144;v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.calmN=mode==='still';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.flint,fx=v.skfx.filter(e=>e.a===a),burn=o=>M.worn(v,v.vu[o.id],'cinder');
      check(D.SKFX[base].motion&&a.big===big&&a.s===(enemy?-1:1),'방향');
      check(a.plan.length===(big?11:6)&&a.plan.at(-1)===(big?1.5:.856),'마지막 박자');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;
        for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1049+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of fx)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const start=frame();check(!!start===(mode!=='off')&&!foes.some(burn),'장갑과 빈 옷');
      const hits=[],pushed=[];
      for(let i=1;i<=64;i++){
        if(i===1&&mode==='cancel'||i===11&&mode==='break')u.dead=true;
        if(i===8&&mode==='exit')m.moveTo(first,1,1);
        const dt=i===1&&mode==='batch'?1.65:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        if(ev.some(e=>e.last)){
          // 한 칸 옮기는 도중에 밀려도 이전 도착 칸과 견준다.
          if(mode==='full')v.vu[first.id].x-=.38;
          if(mode==='late')ev.push({t:'cleanse',id:first.id});
          if(mode==='same')ev.push({t:'status',s:'burn',id:first.id});
        }
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid){
            check(e.ids&&e.ids.length&&Math.abs(m.t-a.plan[hits.length])<(mode==='batch'?2:.051),'실제 박자와 표적');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='knock'){
            const w=v.vu[e.id];
            if(w.tx!==e.x||w.ty!==e.y)pushed.push(e.id);
          }
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        check(a.taps.length===hits.length,'누락 없이 같은 타수');
        if(!a.end)check(!foes.some(burn),'마지막 전 화상 없음');
        if(i===4&&start&&!a.cut&&mode!=='batch')check(frame()&&frame()!==start,'손끝과 불씨');
        if(ev.some(e=>e.last)){
          check(a.end.at===v.gclk&&!!frame()===(mode!=='off'),'끝의 불길');
          check(!burn(u)&&!m.units.some(o=>o.side===u.side&&burn(o)),'동료에게 옮지 않음');
          if(mode==='full'){
            check(pushed.length===(big?4:0)&&!pushed.includes(first.id),'막힌 한 사람');
            if(big){
              const p=v.scenes[0],finish=()=>paint(()=>p.motion(g,p,.41,v));
              check(finish(),'밀림');
              foes.forEach(o=>o.veil=true);check(!finish(),'숨은 적');foes.forEach(o=>o.veil=false);
            }
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!frame(),'끝동작 종료');
      check(a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'맞은 사람');
      if(mode==='cancel'||mode==='break'){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(burn),'중단');
        check((mode==='break')===!!hits.length,'첫 타 전후');continue;
      }
      check(a.end&&hits.length===(big?11:6)&&a.pushed.map(z=>z.id).join()===pushed.join(),'밀침');
      if(mode==='shield')check(!hits.flat().length,'피해 전부 막음');
      if(mode==='full')check(hits.flat().length===(big?55:30),'다섯 명');
      const miss=['exit','immune','strong','late','same'].includes(mode);
      for(const o of foes){
        const r=burn(o);check(!!r===(o!==first||!miss),'실제 화상 '+o.id);
        if(!r)continue;
        const half=o===first&&(mode==='boss'||mode==='resist'),st=o.st.burn;
        check(r.a===a&&st.t===(big?10:8)*(half?.5:1)&&st.p===(big?4:3)&&r.full===st.t,'시간과 세기');
      }
      const o=foes[1],w=v.vu[o.id],st=o.st.burn;
      if(['full','still','low','lite','inherit'].includes(mode)){
        const draw=step=>paint(()=>M.drawTraces(g,w,v,80,76,'','',step,1));
        w.hit=null;const idle=draw(0);
        check(idle&&(draw(1)===draw(2))===v.calmN,'걸을 때 옷자락');
        o.gauge=100;m.attack(o,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const swing=draw(0);w.lunge=null;
        check((swing===draw(0))===v.calmN,'공격할 때 불티');
        st.t=.3;check(draw(0)!==idle,'약해지는 불씨');
        u.dead=true;check(burn(o),'시전자가 쓰러진 뒤에도 화상은 남는다');
      }
      if(mode==='veil'){o.veil=true;check(!burn(o),'은신');o.veil=false;check(burn(o),'은신 해제');}
      if(mode==='result')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire')st.t=0;
      else if(mode==='replace')o.st.burn={...st};
      else if(mode==='dead')o.dead=true;
      else delete o.st.burn;
      check(!burn(o),'종료');
      if(mode!=='result'&&mode!=='reset')check(burn(foes[2]),'다른 사람의 불씨 유지');
    }
    return [runs,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,0,true','손끝 불씨 · 밀침 · 양쪽 · 저장 '+result);
  await require('./skill-replay')(page,shot,L,'mustang',[4,5,6,7,8,10,12,13,15,16,18,20,22,24,27,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0]==='5명 · 6타씩 · 5명 화상'&&labels[1]==='5명 · 11타씩 · 4명 1칸 밀침','화상과 밀린 적 수');
  });
};
