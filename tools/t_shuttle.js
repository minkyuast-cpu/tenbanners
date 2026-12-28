// 실이 닿는 곳마다 둔화와 갑옷의 실밥은 따로 남는다. 달아난 적과 중간에 끊긴 시전도 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'doflamingo'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','cut','flee','empty','batch','immune','spent','cleanse','reset']){
        const id=D.wiUlt('doflamingo',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.doflamingo,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.loom,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion&&a.s===(right?-1:1),'북과 색실');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,0));
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
        if(mode==='spent')foes.forEach(o=>o.gauge=0);
        const first=render(true),hits=[],loss=[],slow=[],torn=[],delay=mode==='batch'?1.4:0;
        for(let i=1;i<=55;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===(big?13:5))u.dead=true;
          if(mode==='flee'&&i===(big?13:5))m.moveTo(foes[0],0,0);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.at(-1).push(e.id);
            if(e.t==='status'&&e.s==='slow')slow.push(e.id);
            if(e.t==='buff'&&e.s==='def'&&e.p<0)torn.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
          }
          if(i===1&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(!events.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(loss.join()===a.taps.flatMap(b=>b.loss.map(h=>[h.id,h.n])).join(),'게이지');
          check(torn.join()===a.torn.join()&&slow.join()===a.slow.join(),'방어와 둔화');
          if(a.cut)check(!a.end&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(a.cut||a.end||mode==='full')render(!a.cut);
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
            if(big&&mode==='full'){
              const p=v.scenes[0];
              draw(()=>p.motion(g,p,.28,v),true);
              foes.forEach(o=>o.veil=true);draw(()=>p.motion(g,p,.28,v),false);
              foes.forEach(o=>o.veil=false);
            }
          }
        }
        const cut=mode==='cancel'||mode==='cut';
        check(cut===a.cut&&(cut||hits.length===(big?10:5)),'연타 '+hits.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        render(false);
        check((!loss.length)===(['cancel','empty','spent'].includes(mode)),'게이지 유무');
        check((!slow.length)===(['cancel','empty','immune'].includes(mode)),'둔화 유무');
        check((!torn.length)===(cut||mode==='empty'),'방어 약화 유무');
        for(const foe of foes){
          const w=v.vu[foe.id],splinter=()=>M.worn(v,w,'splinter'),snare=()=>M.worn(v,w,'snare');
          check(!!snare()===slow.includes(foe.id)&&!!splinter()===torn.includes(foe.id),'담당 표식');
          if(snare())check(snare().a===a&&foe.st.slow.t===(big?12:10),'둔화 시간');
          if(splinter())check(splinter().a===a&&foe.buffs.def.p===(big?-25:-20)&&foe.buffs.def.t===(big?10:8),'방어 약화 시간');
          if(w===v.vu[foes[0].id]){
            if(mode==='flee')check(snare()&&!splinter(),'먼저 벗어난 적');
            for(const r of [snare(),splinter()])if(r){
              const wear=q=>draw(()=>{w.hit={t:q};M.dress(g,r,w,v,88,72,true,'','',q,1);},true);
              check((wear(0)===wear(.5))===v.calmN,'실밥과 발걸음');
            }
          }
          if(mode==='cleanse'){delete foe.st.slow;check(!snare()&&splinter(),'먼저 풀린 둔화');}
          if(mode!=='reset'){
            if(foe.buffs.def)foe.buffs.def={...foe.buffs.def};
            if(foe.st.slow)foe.st.slow.t=0;
            check(!snare()&&!splinter(),'동일 수치로 바뀐 강화와 만료');
          }
        }
        if(mode==='reset'){
          v.skReset();
          check(foes.every(o=>!M.worn(v,v.vu[o.id],'splinter')&&!M.worn(v,v.vu[o.id],'snare')),'새 장면');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='56,0,true','새장과 오색실, 두 상태, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'doflamingo',[5,7,9,12,16,18,21,27],(mark,labels)=>{
    if(mark===18)L.assert(labels[0].includes('5타씩')&&labels[1].includes('10타씩')&&labels.every(t=>t.includes('5명 둔화')),'다섯 명에게 닿은 실');
  });
};
