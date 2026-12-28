// 두 축이 도는 동안 판정은 넷 또는 열여섯. 멀리서 비킨 공격에는 되치기 칼을 뻗지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'grievous'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','batch','cancel','cut','move','empty','shield','near','pair','mix','block','replace','same','dead','end','expire','veil','reset']){
        const id=D.wiUlt('grievous',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const sample=D.skillSample('cav',D.WI.grievous,key,true),sim=sample.sim,u=sim.byId[sim.heroId];
        const foes=sim.live('enemy'),near=foes[0],far=foes[3],uses=big?4:3;
        if(right)sim.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        if(mode==='shield')near.buffs.shd={p:1e6,t:8};
        if(!v.map)v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
        v.sim=sim;v.skReset();v.vu={};v.time=0;v.ultDim=null;
        for(const field of ['parts','rings','shapes','floats','lights','lines','projs'])v[field]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        sim.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        sim.drain();v.skClock();check(sample.cast(),'시전');v.handle(sim.drain());
        const w=v.vu[u.id],c=v.skLast[u.id],q=c.qid,a=c.ratchet,times=M.beatTimes(c.S);
        const parts=v.skfx.filter(p=>p.a===a);
        check(a.big===big&&!a.n&&!a.end&&a.s===u.face&&parts.length===2&&D.SKFX[id].motion,'준비');
        check(times.length===(big?16:4)&&a.span===(big?.968:.292),'연타 수와 시간');
        function tick(dt){
          sim.t+=dt;sim.seqTick(dt);v.time=sim.t;v.skClock();
          const ev=sim.drain();
          if(mode==='same'&&ev.some(e=>e.t==='wiMark'&&e.k==='dodge')){
            u._wDg={...u._wDg};ev.push({t:'wiMark',id:near.id,k:'dodge',ids:[u.id]});
          }
          v.handle(ev);v.skFrame(dt);return ev;
        }
        function draw(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
          return sum;
        }
        function wear(pose){
          const r=M.worn(v,w);
          return r?draw(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,72,front,'cav_6',pose||'',0,1);}):0;
        }
        const layer=index=>draw(()=>{const p=parts[index];D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        check(layer(0)&&!layer(1)&&!wear(),'시전 전 칼날과 바닥');
        let taps=0,marks=0,hits=0;
        if(mode==='empty')foes.forEach(o=>{sim.unplace(o);o.dead=true;});
        for(let i=0;i<110&&!a.cut&&a.end==null;i++){
          if(mode==='cancel'||mode==='cut'&&taps)u.dead=true;
          if(mode==='move'&&taps===1)sim.moveTo(near,9,1);
          const ev=tick(mode==='batch'?1.05:.01);
          const ids=[];
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){
              ids.length=0;
              if(mode!=='batch')check(Math.abs(sim.t-times[taps])<.01001,'박자 '+taps);
              taps++;
            }
            if(e.t==='hit'&&e.by===u.id&&e.v>0){hits++;ids.push(e.id);}
            if(e.t==='wiMark'&&e.k==='dodge'&&e.id===u.id)marks++;
          }
          check(a.n===taps,'타수');
          if(ev.length&&!a.cut)check(ids.join()===a.hits.map(h=>h.id).join(),'실제 맞은 적 '+taps);
          if(!marks)check(!wear()&&!a.guard,'연타 중 회피 없음');
        }
        const cut=mode==='cancel'||mode==='cut',empty=mode==='empty';
        check(a.cut===cut&&!!layer(0)!==cut&&!!layer(1)===(!cut&&!empty),'베기와 자국');
        if(cut)check(!v.ultDim&&!w.cast&&!v.scenes.length&&!a.end&&!marks,'중단');
        else{
          const total=empty?0:mode==='shield'?2*taps:mode==='move'?2*taps+1:3*taps;
          check(taps===times.length&&hits===total&&a.end===v.gclk&&marks===1,'마지막 타격 '+hits);
          if(mode==='same')check(!wear(),'같은 묶음에서 바뀐 회피');
          else check(a.guard===u._wDg&&a.left===uses&&wear(),'실제 횟수');
          if(mode==='full'&&big){
            const p=v.scenes[0],end=()=>draw(()=>p.motion(g,p,.5,v));
            check(end(),'칼날 모으기');u.veil=true;check(!end()&&!layer(0)&&!wear(),'숨은 무기');u.veil=false;
          }
        }
        for(let i=0;i<14;i++)tick(.2);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'끝동작 종료');
        if(!cut&&mode!=='same'){
          const b=a.guard;
          check(b.n===uses&&b.ctr===(big?1:.8)&&Math.abs(b.t-a.end-(big?14:12))<.001,'회피 시간과 반격');
          if(right&&!near.dead){sim.moveTo(near,4,4);v.vu[near.id].x=4;}
          w.t=1;const idle=wear();w.t=.5;const walk=wear();w.t=1;
          w.hit={t:.5};const hit=wear();w.hit=null;
          check(idle&&walk&&hit&&new Set([idle,walk,hit]).size===(v.calmN?1:3),'걷기와 피격');
          if(['full','inherit','calm','near','pair','mix','block'].includes(mode)){
            u.busy=0;sim.attack(u,near);v.handle(sim.drain());check(w.lunge,'평타');
            w.lunge.t=.5;check((idle===wear())===v.calmN,'평타 칼');w.lunge=null;
            v.handle([{t:'miss',id:u.id,by:near.id},{t:'hit',by:u.id,id:near.id,v:1}]);
            check(!a.turn&&a.left===uses,'우연한 빗나감');
            sim.moveTo(far,9,1);v.vu[far.id].x=9;v.vu[far.id].y=1;
            const strike=o=>sim.hurt(u,12,o,{type:'phys'});
            if(mode==='mix'){
              sim.emit({t:'miss',id:u.id,by:far.id});strike(near);tick(.02);
              check(!a.turn&&a.left===uses-1,'다른 회피와 섞임');
            }else if(mode==='pair'){
              strike(far);strike(near);tick(.02);
              check(a.turn.back&&a.turn.id===near.id&&a.left===uses-2,'동시 회피');
            }else if(mode==='block'){
              near.buffs.shd={p:1e6,t:6};strike(near);tick(.02);
              check(!a.turn.back&&a.left===uses-1,'막힌 반격');
            }else{
              const hp=u.hp;
              for(let j=0;j<uses;j++){
                const back=j>0||mode==='near';strike(back?near:far);const ev=tick(.04);
                check(a.turn.back===back&&u.hp===hp&&a.left===b.n&&b.n===uses-1-j,'남은 회피 '+j);
                check(ev.some(h=>h.t==='hit'&&h.id===near.id&&h.by===u.id)===back,'실제 반격');
                tick(.11);check(!!wear()===(!!b.n||!v.calmN),'마지막 반격');
              }
              tick(.22);check(!wear(),'회피 소진');
            }
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u._wDg={...b};
          else if(mode==='expire')sim.t=b.t;
          else if(mode==='dead')u.dead=true;
          else if(mode==='end')sim.result='win';
          else if(mode==='veil')u.veil=true;
          else delete u._wDg;
          check(!wear(),'남은 칼 해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='88,0,true','연타와 반격, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'grievous',[5,6,8,10,12,14,15,17,19,22,28],(mark,labels)=>{
    if(mark===17)L.assert(labels[0].includes('4타씩')&&labels[1].includes('16타씩'),'네 타와 열여섯 타');
  });
};
