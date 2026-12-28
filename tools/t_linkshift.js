// 두 번째 여진은 땅에 남고, 여섯 번 감는 사슬은 처음 걸린 적을 따라간다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'faust'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','batch','stronger','same','cancel','cut','absorb','walk','lost','dispel','reset','result','replace','expire']){
        const id=D.wiUlt('faust',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.faust,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='stronger')u.buffs.atk={p:105,t:16};
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=224;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();const hp=u.hp;check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        check(start.some(e=>e.t==='hit'&&e.id===u.id&&e.type==='burn'&&e.v===hp-u.hp),'체력 소모');
        v.handle(start);
        const a=v.skSeq[q].links,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a),n=big?6:2;
        check(a.big===big&&!a.blows.length&&steps.length===2&&D.SKFX[id].motion&&!M.worn(v,w),'시전 직후');
        check(a.times.length===n&&e.dur===(big?1.468:1.01),'길이');
        function picture(fn,visible){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===visible,'그림 '+m.t);
        }
        const frame=()=>picture(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();
        const hits=[];let granted=false,beats=0;
        for(let i=1;i<=65;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===8)u.dead=true;
          if(mode==='walk'&&i===8){
            for(const o of [u,foes[0]]){
              const b=v.vu[o.id];m.moveTo(o,o===u?1:2,1);b.x=b.tx=o.x;b.y=b.ty=o.y;
            }
          }
          const dt=i===1&&mode==='batch'?1.6:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='same'&&ev.some(e=>e.t==='buff'&&e.s==='atk')){
            u.buffs.atk={p:u.buffs.atk.p,t:6};
            ev.push({t:'atk',id:u.id,tx:u.x+1,ty:u.y},{t:'buff',id:u.id,s:'atk',p:u.buffs.atk.p});
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){
              const time=a.times[beats++];check(time<=m.t+1e-6&&m.t-time<dt+1e-6,'박자 '+beats);
            }
            if(e.t==='hit'&&e.by===u.id&&e.type!=='reflect'&&e.v>0)hits.push(e.id);
            if(e.t==='buff'&&e.s==='atk'&&e.id===u.id&&mode!=='same'){
              granted=true;
              check(beats===n&&w.attire.buff===u.buffs.atk&&e.p===(big?40:30)&&w.attire.buff.t===(big?14:12),'강화');
            }
          }
          check(a.blows.length===beats&&a.blows.flatMap(b=>b.hits.map(o=>o.id)).join()===hits.join(),'실제 명중');
          check(!!M.worn(v,w)===(granted&&!u.dead),'장비 '+m.t);
          if(a.cut)check(!v.ultDim&&!v.scenes.length&&!w.cast&&a.end==null,'중단 뒤');
          if(ev.some(e=>e.qid===q))frame();
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk,'마지막 시각');
            if(mode==='full'&&big){const p=v.scenes[0];picture(()=>p.motion(g,p,.35,v),true);}
          }
        }
        const cut=mode==='cut'||mode==='cancel';
        check(a.cut===cut&&(cut?beats<n:beats===n),'타수');
        if(mode==='full')check(hits.length===5*n,'다섯 명');
        if(mode==='absorb')check(!hits.length,'흡수');
        if(mode==='walk')check(a.blows.at(-1).hits.some(o=>o.id===foes[0].id&&o.x===40&&o.y===24)===big,'이동한 적');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'정리');
        if(granted&&!cut){
          const r=M.worn(v,w);check(r&&r.a===a,'끝난 뒤');
          function gear(step){
            picture(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,80,front,'sha_6#wi=faust,act=rest','',step,3);},true);
            return cv.toDataURL();
          }
          const rest=gear(0),walk=gear(1);
          v.handle([{t:'atk',id:u.id,tx:u.x,ty:u.y-1}]);w.lunge.t=.48;
          check((rest===gear(0))===v.calmN&&(rest===walk)===v.calmN,'걸음과 평타');
          u.veil=true;check(!M.worn(v,w),'숨음');u.veil=false;check(M.worn(v,w),'복귀');
          if(mode==='dispel')delete u.buffs.atk;
          else if(mode==='lost')u.dead=true;
          else if(mode==='result')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else u.buffs.atk.t=0;
          check(!M.worn(v,w),'장비 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','두 가지 사슬, 체력, 가호와 저장 '+report);
  await require('./skill-replay')(page,shot,L,'faust',[5,8,11,14,17,22,27,33]);
};
