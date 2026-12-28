// 두루마리가 뜬 틱과 실제 명중을 맞춘다. 표식과 화상은 같은 적에게 각각 다른 시각에 풀린다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const results=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','calm','lite','low','arena','live','early','late','batch','single','shield','immune',
      'strong','boss','move','lost','veil','expire','reset','dead','end','replace','cleanse','burn'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('tenten',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('arc',D.WI.tenten,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:41,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        foes[0].hp=foes[0].mhp=1e6;
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
      }
      const o=foes[0];
      if(mode==='single')foes.slice(1).forEach(h=>h.dead=true);
      if(mode==='shield')foes.forEach(h=>h.buffs.shd={p:1e6,t:20});
      if(mode==='boss')o.role='boss';
      if(mode==='strong')o.st.mark={p:90,t:40,by:'other'};
      if(mode==='immune')o.fx={immune:{mark:true}};
      if(mode==='burn')o.fx={immune:{burn:true}};
      u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;u.mp=u.mmp=999;u.cd={};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(e=>v.vu[e.id]=v.mkVu(e,true));
      m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.spindle,w=v.vu[u.id],z=v.vu[o.id],mark=h=>M.worn(v,v.vu[h.id],'seam');
      const fx=v.skfx.filter(p=>p.a===a),n=big?24:12,seen=[],marks=[];
      check(a.big===big&&a.s===(right?-1:1)&&!foes.some(mark)&&fx.length===2&&D.SKFX[id].motion,'두루마리');
      check(a.times.length===n&&Math.abs(a.times.at(-1)-(big?2.28:.436))<1e-6,'길이');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=(pixels[j]*3+pixels[j-1]*5+pixels[j-2]*7+pixels[j-3])*(j%2459+1);
        return sum;
      }
      const frame=()=>paint(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=frame();check(first,'첫 그림');
      u.veil=true;check(!frame(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=73;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===6)u.dead=true;
        if(mode==='lost'&&i===5)o.dead=true;
        if(mode==='move'&&i===5){m.moveTo(o,1,1);z.x=z.tx=1;z.y=z.ty=1;}
        const dt=mode==='batch'&&i===1?2.4:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain(),start=seen.length;
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[seen.length];check(t<=m.t+1e-6&&m.t-t<dt+1e-6,'시각 '+seen.length);
            seen.push({ids:e.ids,hits:[]});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)seen.at(-1).hits.push(e.id);
          if(e.t==='status'&&e.s==='mark')marks.push(e.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        check(seen.length===a.taps.length,'연타 수');
        for(let j=start;j<seen.length;j++){
          const b=a.taps[j];
          check(b.at===v.gclk&&b.ids.join()===seen[j].ids.join()&&b.hits.map(h=>h.id).join()===seen[j].hits.join(),'대상과 명중 '+j);
          if(mode==='move')check(b.hits.every(h=>h.x===v.vu[h.id].x*16+8&&h.y===v.vu[h.id].y*16+8),'피격 위치');
        }
        if(v.calmN&&!a.end)check(frame()===first,'움직임 줄이기');
        if(!a.end)check(!foes.some(mark),'마지막 전');
        if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!frame(),'중단');
        if(mode==='full'&&i===4){
          const before=frame();z.x++;check(before!==frame(),'겨눈 적의 걸음');z.x--;
        }
        if(!ev.some(e=>e.last))continue;
        check(a.end===a.taps.at(-1)&&a.volleys.length===4,'마지막');
        if(mode==='full'){
          check(frame(),'명중 그림');
          if(big){
            const p=v.scenes[0],tail=t=>paint(()=>p.motion(g,p,t,v));
            check(tail(.36)&&tail(.36)!==tail(.72),'꼬리표 회수');
            u.veil=true;check(!tail(.36),'숨기');u.veil=false;
          }
        }
      }
      const cut=['early','late'].includes(mode);
      check(a.cut===cut&&(cut?seen.length<n:seen.length===n),'중단과 타수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!frame(),'끝');
      if(mode==='full')check(seen.every(b=>b.hits.length===5)&&marks.length===5,'다섯 명');
      if(mode==='single')check(seen.every(b=>b.hits.length===1)&&marks.length===1,'한 명');
      // 전당에서 나눈 피해가 반올림으로 0이 되는 박자에는 맞는 빛도 없다.
      if(duel)check(seen.every(b=>b.ids.length===1&&b.ids[0]===o.id)&&seen.some(b=>b.hits.length)&&marks.length===1,'결투의 상대');
      if(mode==='shield')check(seen.every(b=>!b.hits.length)&&marks.length===5,'막힌 피해와 표식');
      if(mode==='move')check(!!mark(o)===big,'각성만 처음 맞은 적을 추적');
      for(const h of foes)check(!!mark(h)===(marks.includes(h.id)&&!(h===o&&mode==='strong')),'표식 대상 '+h.id);
      if(mark(o)){
        const b=o.st.mark,heat=a.burn[o.id];
        const gear=(step=0)=>paint(()=>M.drawTraces(g,z,v,88,72,'arc_6','',step,2));
        check(b.p===(big?25:20)&&b.t===(big?10:8)*(o.role==='boss'?.5:1),'남은 시간과 힘');
        check(!!heat===(big&&mode!=='burn')&&heat===o.st.burn,'화상');
        z.t=1;z.hit=z.lunge=null;const normal=gear();check(normal,'꼬리표');
        if(['full','calm','arena'].includes(mode)){
          z.t=.5;check((gear(1)===gear(2))===v.calmN,'두 발');z.t=1;
          z.hit={t:.5};check((normal===gear())===v.calmN,'피격');z.hit=null;
          o.busy=0;o.gauge=100;m.attack(o,u);v.handle(m.drain());
          check(z.lunge,'평타');z.lunge.t=.5;const swing=gear();z.lunge=null;check((gear()===swing)===v.calmN,'던질 때');
        }
        if(mode==='veil'){o.veil=true;check(!gear(),'숨기');o.veil=false;check(gear(),'다시 보이기');}
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='dead')o.dead=true;
        else if(mode==='replace')o.st.mark={...b};
        else if(mode==='expire'){
          m.units.forEach(e=>e.busy=1e6);
          for(let i=0;i<205;i++){
            m.tick(.05);m.drain();
            check(!!mark(o)===!!o.st.mark,'만료 '+i);
            if(big&&i===126)check(!o.st.burn&&mark(o)&&gear()!==normal,'화상만 먼저 걷힘');
          }
        }else delete o.st.mark;
        check(!mark(o)&&!gear(),'해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(results.join()==='100,0,true','두루마리, 실제 타격, 표식, 화상, 저장 '+results);
  await require('./skill-replay')(page,shot,L,'tenten',[5,7,9,12,16,22,25,27,28,31,36],(mark,labels)=>{
    if(mark===28)L.assert(labels[0].includes('5명 · 12타씩 · 5명 표식')&&labels[1].includes('5명 · 24타씩 · 5명 표식'),'네 묶음과 표식');
  });
};
