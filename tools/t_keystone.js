// 예고한 칸, 각 타격 순간 실제로 남아 있는 적, 방패와 발목 돌이 따라가는 대상을 따로 잰다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('가을','mag'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','edge','flush','up','down','empty','leave','move','boss',
      'shield','immune','resist','strong','spent','partial','early','late','batch','off','calm','lite','low',
      'cleanse','again','swap','veil','dead','expire','reset','over'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('mcgonagall',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='live'||mode==='arena',v=views[+duel],s=D.skillSample('mag',D.WI.mcgonagall,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:15,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];
        m.moveTo(u,side<0?9:3,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const edge=mode==='edge'||mode==='flush',foe=foes[0];
      const aim=edge?{x:side<0?9:1,y:1}:{x:side<0&&!duel?4:6,y:4};
      if(mode==='up'||mode==='down')m.moveTo(u,aim.x,mode==='up'?6:2);
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
      if(mode==='boss')foe.role='boss';
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st.slow={p:72,t:30,by:'other'};
      foes.forEach(o=>o.gauge=mode==='spent'?0:mode==='partial'?7:70);
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='low';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=side;
      check(m.cast(u,key,aim,true),'시전');
      if(mode==='flush')m.seqFlush();
      const start=m.drain(),mark=start.find(e=>e.t==='mark');
      v.handle(start);
      const c=v.skLast[u.id],a=c.keystone,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const gear=o=>M.worn(v,v.vu[o.id],'snare'),ground=a.x+','+a.y;
      check(a.tx===aim.x&&a.ty===aim.y&&a.s===(edge?-side:side)&&a.big===big,'겨눈 칸과 진행 방향');
      check(a.first===mark.dur&&a.times.map(t=>Math.round(t*1000)).join()===(big?'598,695,793,1184':'550'),'예고 시각과 연타');
      check(fx.length===(mode==='off'?0:2)&&D.SKFX[id].motion,'그림과 동작 이름');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%4093+1);
        return sum;
      }
      const frame=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=frame(),taps=[],slow=[],drain=[],push=[];
      check(!!first===(mode!=='off'),'행진 시작');
      u.veil=true;check(!frame(),'숨은 시전자');
      if(mode==='full'){
        const p=v.scenes[0],cue=()=>pixels(()=>p.draw(g,p));
        check(!cue(),'숨은 시전자의 검광');u.veil=false;
        check(cue(),'시작 신호');
      }
      u.veil=false;
      if(mode==='flush'){
        check(a.end&&a.taps.length===(big?4:1)&&!a.end.hits.length&&!v.skSeq[c.qid],'한꺼번에 예고와 종료');
        cases++;continue;
      }
      check(v.tele['q'+c.qid]&&!gear(foe)&&!a.taps.length,'낙하 전');
      for(let i=1;i<=58;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?18:10))u.dead=true;
        if(mode==='move'&&i===6){m.moveTo(u,u.x,1);w.x=u.x;w.y=u.y;}
        if(mode==='leave'&&i===(big?14:9)){m.moveTo(foe,1,1);h.x=h.tx=1;h.y=h.ty=1;}
        const dt=mode==='batch'&&i===1?1.26:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const plan=a.times[taps.length];
            check(m.t>=plan-1e-5&&m.t<plan+dt+1e-5,'실제 타격 시각');
            taps.push({hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='status'&&e.s==='slow')slow.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)drain.push([e.id,-e.v]);
          if(e.t==='knock'){
            const z=v.vu[e.id];if(e.x!==z.tx||e.y!==z.ty)push.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
          }
        }
        if(ev.some(e=>e.last)){
          if(mode==='cleanse')ev.push({t:'cleanse',id:foe.id});
          if(mode==='again')ev.push({t:'status',s:'slow',id:foe.id});
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.skp&&!gear(foe)&&!frame(),'중단');continue;
        }
        if(i===4&&mode!=='batch'&&mode!=='off')check((frame()===first)===v.calmN,'행진과 동작 줄이기');
        if(!ev.length)continue;
        check(ground===a.x+','+a.y&&a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'제자리 타격');
        check(!!frame()===(mode!=='off'),'타격 그림');
        if(!a.end){check(!foes.some(gear)&&!a.push.length&&!a.drain.length,'방패를 내밀기 전');continue;}
        check(a.end===a.taps.at(-1),'마지막 타격');
        if(big&&['full','spent','boss'].includes(mode)){
          const p=v.scenes[0],sparks=()=>pixels(()=>p.motion(g,p,.35,v)),shine=sparks();
          check(!!shine===!!drain.length,'실제로 깎인 게이지');
          if(shine){h.x+=1;check(sparks()!==shine,'움직임을 따르는 불씨');h.x-=1;}
          u.veil=true;check(!sparks(),'숨은 시전자');u.veil=false;
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?big&&mode==='late'?3:0:big?4:1),'중단과 총 타수');
      check(!v.skSeq[c.qid]&&!v.tele['q'+c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!frame(),'그림 종료');
      check(a.taps.every((b,j)=>['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[j][k].join())),'피해와 흡수');
      check(a.drain.map(b=>[b.id,b.v]).join()===drain.join()&&a.push.map(b=>[b.id,b.dx,b.dy]).join()===push.join(),'게이지와 밀린 칸');
      if(mode==='full')check(taps.every(b=>b.hits.length===5)&&push.length===(side<0?5:4)&&drain.every(p=>p[1]===30),'다섯 명과 밀림 '+push);
      if(mode==='shield')check(taps.every(b=>b.blocks.length===5&&!b.hits.length)&&gear(foe),'흡수 뒤 둔화');
      if(mode==='spent')check(!drain.length,'빈 게이지');
      if(mode==='partial'&&big)check(drain.length===5&&drain.every(h=>h[1]===7),'남은 양만 깎임');
      if(mode==='boss'&&big)check(drain.some(h=>h[0]===foe.id&&h[1]===15)&&!push.some(p=>p[0]===foe.id),'보스의 저항');
      if(mode==='leave')check((!big||taps[0].hits.includes(foe.id))&&!taps.at(-1).hits.includes(foe.id)&&!gear(foe),'범위 이탈');
      const linked=slow.filter(id=>id!==foe.id||!['cleanse','again','strong'].includes(mode));
      check(a.bound.join()===linked.join()&&foes.every(o=>!!gear(o)===linked.includes(o.id)),'실제 둔화 대상');
      if(gear(foe)){
        const dur=(big?8:6)*(mode==='boss'?.5:mode==='resist'?.65:1);
        check(gear(foe).a===a&&Math.abs(foe.st.slow.t-dur)<1e-5,'둔화 시간');
        const feet=(step=1)=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,3));
        h.t=1;h.hit=h.lunge=null;const idle=feet();check(idle,'발목 돌');
        h.t=.5;check((feet(1)===feet(2))===v.calmN,'한 발씩');h.t=1;
        h.lunge={t:.5};check((feet()===idle)===v.calmN,'공격');h.lunge=null;
        h.hit={t:.5};check((feet()===idle)===v.calmN,'피격');h.hit=null;
        if(mode==='veil'){foe.veil=true;check(!feet(),'숨기');foe.veil=false;check(feet()===idle,'다시 보이기');}
        if(mode==='dead')foe.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='swap')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<166;j++){m.tick(.05);m.drain();check(!!gear(foe)===!!foe.st.slow,'만료 '+j);}
        }else delete foe.st.slow;
        check(!gear(foe)&&!feet(),'둔화 해제');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='132,0,0,true','돌 기사와 방패, 발목 돌과 게이지, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'mcgonagall',[5,7,9,10,11,12,13,15,17,18,20,23,26,30],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('5명 명중 · 4명 1칸 밀침')&&labels[1].includes('4타씩 · 최대 2칸 밀침'),'내려치기와 밀기');
  });
};
