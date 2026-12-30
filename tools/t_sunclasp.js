// 금빛 장갑 한 방과 검은 해 여섯 타. 마지막에 밀린 길과 게이지 조각은 실제 사건이 있을 때만 나타난다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','mag'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','weak','bright','wall','boss','shield','empty','partial','off','calm','low','lite',
      'manual','batch','first','late','dead','track','veil','vertical','omit','over','reset'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('sentry',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const s=D.skillSample('mag',D.WI.sentry,key,true);
      let m=s.sim,u=m.byId[m.heroId],f=m.live('enemy')[0];
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'sentry',wiShowA:big});
        const duel=D.arenaDuel(spec,spec,{seed:52,hall:true,hpk:5,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;f=side>0?duel.B:duel.A;
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='wall')m.moveTo(m.live(f.side).find(o=>o!==f),f.x+side,f.y);
      if(mode==='vertical')m.moveTo(f,u.x,u.y+side);
      if(mode==='weak'||mode==='bright')m.rand=()=>mode==='weak'?.83:.1;
      Object.assign(u,{face:side,busy:0,uc:100,gauge:100,mp:999,mmp:999,cd:{}});
      if(mode==='live')u.skills=[key];
      f.mhp=f.hp=1e6;f.gauge=mode==='empty'?0:mode==='partial'?13:100;
      if(mode==='boss')f.role='boss';
      if(mode==='shield')f.buffs.shd={p:1e6,t:10};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:44,pois:[],decor:[]});
      v.sim=m;v.skReset();v.tele={};v.vu={};v.ultDim=null;v.shake=v.time=0;v.sfxT={};v.sfx=()=>{};
      v.W=cv.width=224;v.H=cv.height=160;v.spd=v.k=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,f,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.solar,fx=v.skfx.filter(p=>p.a===a),w=v.vu[f.id];
      const plan=big?[89,178,267,356,445,890]:[450],taps=[],push=[],frames=[];
      check(c.id===base&&a===c.motionState&&a.big===big&&a.target===f.id&&D.SKFX[base].motion,'전용 등록');
      check(D.WI_VFX.doom_sentry.cast===D.SKFX[base].cast&&X.KINDS[D.WI_DOOM_FX.kinds.sentry],'전용 그림');
      check(plan.join()===a.times.map(t=>Math.round(t*1000)).join(),'타격 시각');
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'2.093,3.139':'3.8'),'피해');
      if(mode==='weak'||mode==='bright')check(a.bright===(mode==='bright'),'해의 밝기');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const d=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<d.length;i+=4)sum+=(d[i]+d[i+1]+d[i+3])*(i%1997+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=draw(),cancel=['first','late','dead'].includes(mode);
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'첫 장면');
      u.veil=true;check(!draw(),'시전자 숨기기');u.veil=false;
      let loss=0;
      for(let j=1;j<=50;j++){
        if(j===1&&mode==='first'||j===7&&mode==='late')u.dead=true;
        if(j===6&&mode==='dead')f.dead=true;
        if(j===2&&mode==='track'){
          m.moveTo(f,f.x,f.y-2);w.y=w.ty=f.y;
        }
        const dt=mode==='batch'&&j===1?1.2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='gauge'&&e.t!=='knock');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=plan[taps.length]/1000;
            check(t<=m.t+1e-6&&m.t<t+dt+.00001&&e.ids.join()===f.id,'박자와 적');
            taps.push({hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='knock'&&e.id===f.id&&(e.x!==w.tx||e.y!==w.ty))push.push([e.id,(e.x-w.tx)*16,(e.y-w.ty)*16]);
          if(e.t==='gauge'&&e.by===u.id&&e.id===f.id)loss-=e.v;
        }
        v.handle(ev);v.skFrame(v.gdt);
        check(!M.worn(v,c.v)&&!w.traces,'남는 강화나 상태 없음');
        if(j===1&&!cancel&&start&&mode!=='batch')check((draw()===start)===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,i)=>['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[i][k].join())),'방패와 명중');
        if(mode==='full')frames.push(draw());
        if(!a.end){
          check(!loss&&!push.length&&!a.taps.some(b=>b.loss||b.push.length),'마지막 전');
          if(a.cut)check(!draw()&&!v.scenes.length&&!v.ultDim&&!c.v.skp&&!c.v.cast,'시전 중단');
          continue;
        }
        const end=a.end;
        check(end.at===v.gclk&&end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join()&&(end.loss||0)===loss,'밀린 길과 게이지');
        if(mode==='track')check(end.y===w.y*16+6&&end.y!==a.ty,'움직인 적');
        if(v.calmN)check(!v.scenes.length&&!v.shake&&draw(),'동작 줄이기');
        if(mode==='over'){m.result='win';check(!draw(),'전투 끝');}
        if(mode==='reset'){v.skReset();check(!v.skfx.length&&!v.scenes.length,'초기화');}
        if(mode==='veil'){f.veil=true;check(!draw(),'적 숨기기');f.veil=false;}
        if(mode==='full'){
          const clk=v.gclk;v.gclk+=.19;
          // 몸이 반만 밀렸을 때와 마지막 칸에서 그림이 다르고, 그 뒤로는 길이 늘어나지 않는다.
          const origin=w.x,d=end.push[0].dx/16;
          w.x=origin+d*.5;const half=draw();
          w.x=origin+d;const recoil=draw();
          check(half&&recoil&&half!==recoil,'몸이 밀리는 중');
          if(big){
            end.loss=0;check(draw()!==recoil,'빠진 게이지 조각');
            end.loss=loss;
          }else{
            w.x=origin+d*1.5;check(draw()===recoil,'밀린 길의 끝');
            w.x=origin+d;
          }
          v.lowFx=v.lite=true;check(draw()!==recoil,'자동 절약');
          v.skillPreview=true;check(draw()===recoil,'기술 구경');
          v.fxK=.55;check(draw()!==recoil,'직접 줄이기');
          w.x=origin;v.gclk=clk;v.fxK=1;v.lowFx=v.lite=v.skillPreview=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.7),'해의 테두리가 떨어짐');
          }
        }
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'그림 회수');
      if(cancel){
        check(a.cut&&!a.end&&!loss&&!push.length&&!!taps.length===(big&&mode!=='first'),'중단 타수');continue;
      }
      check(!a.cut&&a.end&&taps.length===plan.length,'끝 박자');
      if(mode==='full'){
        check(frames.every(Boolean)&&new Set(frames).size===plan.length,'박자마다 바뀌는 장갑');
        check(push.length===1&&push[0][1]===side*(big?48:32),'밀린 칸');
        u.busy=0;u.gauge=100;m.attack(u,f);v.handle(m.drain());
        check(c.v.lunge&&!M.worn(v,c.v)&&!draw()&&a.taps.length===plan.length,'다음 평타');
      }
      if(mode==='shield')check(taps.every(b=>b.blocks.length&&!b.hits.length),'피해 흡수');
      if(['wall','boss','omit'].includes(mode))check(!push.length,'밀 수 없는 자리');
      check(loss===(!big||['empty','omit'].includes(mode)?0:mode==='partial'?13:mode==='boss'?20:40),'실제 감소량 '+loss);
    }
    return [count,modes.length*4,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report[0]===report[1]&&report.slice(2).join()==='0,0,true','해와 장갑 '+report);
  await require('./skill-replay')(page,shot,L,'sentry',[5,6,7,8,9,11,13,14,16,19,24],(n,t)=>{
    if(n===19)L.assert(t[0]==='1명 명중 · 2칸 밀침'&&t[1]==='6연타 · 3칸 밀침','금빛 주먹과 검은 해 '+t);
  });
};
