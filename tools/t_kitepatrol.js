// 정찰기 한 대와 두 대의 타수, 실제로 걸린 표식과 그동안 켜진 손목 조종기를 함께 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','fly');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','arena','batch','boss','shield','immune','strong','early','late','lost','move','follow','reset','over','dead','replace','expire','veil','cleanse','power']){
        const id=D.wiUlt('joaquin',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample(mode==='inherit'?'mag':'fly',D.WI.joaquin,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(foes[0],4,4);
        }
        const foe=foes[0];
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        if(mode==='strong')foe.st.mark={p:70,t:40,by:'other'};
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.patrol,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const rig=()=>M.worn(v,w),seam=o=>M.worn(v,v.vu[o.id],'seam');
        check(a.big===big&&a.s===(right?-1:1)&&!rig()&&!seam(foe)&&fx.length===1,'출격');
        check(a.times.length===(big?7:4)&&Math.abs(a.times.at(-1)-(big?.94:.512))<1e-6&&D.SKFX[id].motion,'타수와 길이');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render(),taps=[],marks=[],gains=[];
        check(first,'정찰기');u.veil=true;check(!render(),'시전자 숨기기');u.veil=false;
        for(let i=1;i<=64;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===9)u.dead=true;
          if(mode==='lost'&&i===9)foe.dead=true;
          if(mode==='move'&&i===8){m.moveTo(u,5,6);w.y=u.y;}
          const dt=i===1&&mode==='batch'?1.1:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0)taps.at(-1).push(e.id);
            if(e.t==='status'&&e.s==='mark')marks.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v>0)gains.push(e.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(v.calmN&&!a.end)check(render()===first,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!rig()&&!v.ultDim&&!w.cast&&!v.scenes.length&&!render(),'중단');
          check(a.shots.length===taps.length,'연타 '+i);
          if(!ev.length||a.cut)continue;
          const b=a.shots.at(-1);
          if(b)check(b.at===v.gclk&&m.t>=a.times[taps.length-1]-1e-6,'판정 시각');
          if(mode==='follow'&&b){
            const target=v.vu[b.hits[0]],before=render(),x=target.x;
            target.x=2;check(render()!==before,'빛줄기가 맞은 사람을 따라감');target.x=x;
          }
          if(!a.end){check(!rig()&&!seam(foe)&&render(),'마지막 타격 전');continue;}
          check(a.end===b,'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(!!rig()&&rig().a===a&&!!seam(foe)&&seam(foe).a===a,'표식과 조종기');
            const h=v.vu[foe.id],paint=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'','',step,2));
            h.t=.5;check(paint(1)&&paint(1)!==paint(2),'걸쇠와 발걸음');
            if(big){
              const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.35,v)),'착지와 회수');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.35,v)),'숨은 시전자');u.veil=false;
            }
          }
        }
        const cut=['early','late'].includes(mode);
        check(cut===a.cut&&taps.length===(cut?mode==='early'?0:big?4:2:big?7:4),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        check(a.shots.every((b,j)=>b.hits.join()===taps[j].join())&&a.gains.join()===gains.join(),'타격과 게이지');
        if(mode==='shield')check(a.shots.every(b=>!b.hits.length)&&a.marks.length===4,'보호막과 표식');
        if(mode==='immune')check(!rig()&&!a.marks.length,'면역');
        if(mode==='full')check(a.shots.every(b=>b.hits.length===4)&&!!a.landing===big,'넷에게 쏘고 착지');
        for(const o of foes){
          check(!!seam(o)===(marks.includes(o.id)&&!(o===foe&&mode==='strong')),'표식 대상 '+o.id);
          if(seam(o))check(o.st.mark.p===(big?30:25)&&o.st.mark.t===(big?12:10)*(o.role==='boss'?.5:1),'표식 시간');
        }
        if(rig()){
          const paint=(step=0,pose='')=>pixels(()=>M.dress(g,rig(),w,v,88,72,true,'fly_6',pose,step,2));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'조종기 그림');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
          w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
          if(['full','arena','calm'].includes(mode)){
            u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'평타');w.lunge.t=.5;
            check((paint()===idle)===v.calmN&&paint(0,'atk'),'평타에 맞춘 조종기');w.lunge=null;
          }
          u.veil=true;check(!rig(),'숨기');u.veil=false;check(rig(),'다시 보이기');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead'){u.dead=true;check(!rig()&&seam(foe),'주인이 죽어도 표식 유지');foes.forEach(o=>o.dead=true);}
        else if(mode==='replace')foes.forEach(o=>o.st.mark={...o.st.mark});
        else if(mode==='power')foes.forEach(o=>{if(o.st.mark)o.st.mark.p++;});
        else if(mode==='veil'){u.veil=true;foes.forEach(o=>o.veil=true);}
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=243;j++){
            m.tick(.05);m.drain();
            check(!!rig()===foes.some(o=>o.st.mark)&&!!seam(foe)===!!foe.st.mark,'각각 만료 '+j);
          }
        }else{
          if(mode==='cleanse'){delete foe.st.mark;check(!seam(foe)&&rig(),'마지막 표식까지 유지');}
          foes.forEach(o=>delete o.st.mark);
        }
        check(!rig()&&!foes.some(seam),'표식과 조종기 걷기');count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,true','양쪽과 표식, 조종기, 게이지, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'joaquin',[4,5,6,7,8,9,10,11,12,13,14,16,18,22,26,30],(mark,labels)=>{
    if(mark===14)L.assert(labels[0].includes('4명 · 4타씩 · 4명 표식')&&labels[1].includes('4명 · 7타씩 · 4명 표식'),'네 명에게 네 타와 일곱 타');
  });
};
