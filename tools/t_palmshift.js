// 손뼉을 맞댄 순간과 엇갈린 주먹, 실제 느려진 적과 손목 띠의 수명을 함께 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','mar');
    const before=JSON.stringify(D.G.save);
    if(['todo_clap','todo_swap','todo_flash','wi_jjk_todo'].some(k=>X.KINDS[k]))throw Error('예전 그림');
    let n=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','auto','inherit','batch','off','calm','lite','low','duel','live','manual','early','late','edge','move','dodge','empty',
      'shield','boss','resist','immune','strong','clean','later','dead','veil','replace','recast','expire','reset','end'
    ]){
      const id=D.wiUlt('todo',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('mar',D.WI.todo,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'||mode==='live'){
        const d=D.arenaDuel(u,u,{live:mode==='live',seed:517});m=d.sim;
        u=side===1?d.A:d.B;f=side===1?d.B:d.A;foes=[f];m.moveTo(f,u.x+side,u.y);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        for(const o of m.units){o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);}
      }
      if(mode==='empty'||mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='edge'){m.moveTo(u,side===1?m.w-2:1,4);m.moveTo(f,u.x+side,4);}
      }
      for(const o of foes){
        o.hp=o.mhp=1e6;
        if(mode==='immune')o.fx={immune:{slow:1}};
        if(mode==='shield')o.buffs.shd={p:1e6,t:10};
        if(mode==='boss')o.role='boss';
        if(mode==='strong')o.st.slow={t:15,p:2,by:'other'};
        if(mode==='resist')o.fx={stRes:.25};
      }
      f.face=-side;u.face=side;u.busy=0;u.gauge=u.uc=100;u.mp=u.mmp=999;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:35,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=v.shake=0;v.tele={};v.ultDim=null;v.sfxT={};
      v.W=cv.width=216;v.H=cv.height=162;v.cam={x:0,y:0};v.k=v.spd=1;
      v.liveDuel=mode==='live';v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite'||v.lowFx;v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.palmshift,times=M.beatTimes(c.S),actor=v.vu[u.id],victim=v.vu[f.id];
      const gear=()=>M.worn(v,actor),tie=o=>M.worn(v,v.vu[o.id],'snare');
      const fx=v.skfx.filter(p=>p.a===a),hits=[],push=[],slow=[];
      check(c.id===id&&D.SKFX[id].motion&&a.big===big&&a.s===side,'시전 정보');
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'0.825,0.825,1.65':'1.097,1.341'),'피해');
      check(a.times.map(x=>Math.round(x*1000)).join()===(big?'150,300,440,580,950':'171,342,513,684'),'박자');
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'조각 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<rgba.length;j+=4)sum+=(rgba[j]+rgba[j-1])*(j%701+1);
        return sum;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const intro=paint(+v.calmN);check(!!intro===(mode!=='off'),'손바닥');
      u.veil=true;check(!paint(0)&&!paint(1),'숨은 시전자');u.veil=false;
      const cancel=['early','late'].includes(mode),frames=[];
      for(let j=1;j<=65;j++){
        if(j===1&&mode==='early'||j===8&&mode==='late')u.dead=true;
        if(j===8&&mode==='dodge')m.moveTo(f,2,1);
        if(j===8&&mode==='move')m.moveTo(u,1,1);
        const dt=mode==='batch'&&j===1?1.9:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(ev.some(h=>h.last)&&big&&mode==='clean'){
          f.busy=0;check(m.cast(f,'cure',f,true),'정화');ev.push(...m.drain());
          check(ev.some(h=>h.t==='cleanse'&&h.id===f.id),'정화 사건');
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(times[hits.length]-m.t)<.05001,'타격 시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          const w=v.vu[h.id];
          if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))push.push([h.id,(h.x-w.tx)*16,(h.y-w.ty)*16]);
          if(h.t==='status'&&h.s==='slow'&&mode!=='strong'){
            slow.push(h.id);
            if(mode==='later')ev.push({t:'statusEnd',id:h.id,s:'slow'});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut)check(!v.ultDim&&!v.scenes.length&&!actor.skp&&!paint(0)&&!paint(1),'중단과 회수');
        if(!a.end)check(!gear()&&!foes.some(tie)&&!a.taps.some(b=>b.push.length),'끝 타격 전');
        if(mode==='full'&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          frames.push(paint(0));
          check(paint(1)&&a.taps.length===hits.length,'박자별 불꽃');
        }
        if(j===2&&!cancel&&intro&&mode!=='batch')check((intro===paint(+v.calmN))===v.calmN,'동작 줄이기');
        if(mode==='calm'&&!a.end)check(intro===paint(1),'손뼉을 친 뒤에도 정지');
        if(mode==='full'){
          const clap=a.taps.filter(b=>b.main&&b!==a.end).at(-1);
          check(a.clap===clap,'실제 손뼉');
        }
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&a.x===u.x*16+8&&a.y===u.y*16+6,'끝 박자와 중심');
        if(v.calmN)check(!v.shake&&!v.scenes.length&&!paint(0),'흔들림 줄이기');
        if(mode==='full'){
          const full=paint(0);check(full&&paint(1),'지면과 주먹');
          v.lite=v.lowFx=true;check(paint(0)!==full,'자동 절약');
          v.skillPreview=true;check(paint(0)===full,'기술 구경');
          v.skillPreview=v.lowFx=v.lite=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),early=tail(.26);
            check(early&&early!==tail(.64),'타올랐다 사라지는 불꽃');
            u.dead=true;check(!tail(.26)&&!paint(0)&&!paint(1),'쓰러진 뒤 회수');u.dead=false;
            m.result='win';check(!tail(.26)&&!paint(0)&&!paint(1),'승리 뒤 회수');m.result=null;
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.26),'여운 절약');v[k]=false;}
          }
        }
      }
      n++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'명중한 적과 타수');
      if(cancel){check(!a.end&&(mode!=='early')===!!a.taps.length,'끊긴 박자');continue;}
      check(a.end&&a.taps.length===(big?5:4),'총 타수');
      check(a.end.push.map(o=>[o.id,o.dx,o.dy]).join()===push.join(),'실제 밀린 거리');
      if(mode==='full'&&side===1)check(push.length===4&&push.every(([id,x,y])=>Math.abs(x)+Math.abs(y)===(big?32:16)),'기본과 각성 밀기');
      if(['edge','boss','empty'].includes(mode))check(!a.end.push.length,'막힌 길과 보스');
      if(['shield','empty'].includes(mode))check(!hits.flat().length,'보호막과 빈 곳');
      if(mode==='move')check(!hits.at(-1).length,'떠난 뒤 빈자리');
      if(mode==='full')check(frames.every(Boolean)&&new Set(frames).size===hits.length,'쥔 손의 위치');
      if(mode==='shield')check(a.taps.every(b=>b.blocks.length===5),'모두 막힘');
      if(mode==='dodge')check(hits[0].includes(f.id)&&!hits.at(-1).includes(f.id)&&!tie(f),'비킨 적');
      if(mode==='clean')check(!tie(f),'정화한 적');
      if(mode==='later')check(!a.slow.length&&!gear(),'한 묶음 안에서 풀린 둔화');
      check(!!gear()===foes.some(tie),'남아 있는 한 사람');
      if(!big||['empty','later','strong','immune','move'].includes(mode)){
        check(!gear()&&!a.slow.length,'둔화와 주먹 없음');continue;
      }
      if(mode!=='clean')check(slow.join()===a.slow.join(),'실제로 느려진 적');
      if(!gear())continue;
      for(const o of foes)if(tie(o))check(tie(o).full===(mode==='boss'?3:mode==='resist'?4.5:6),'둔화 지속 시간');
      if(['full','auto','calm','lite','low','duel','live','manual','inherit'].includes(mode)){
        for(const w of [actor,victim]){
          w.t=.5;w.hit=w.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(w===victim)M.drawTraces(g,w,v,95,78,'',pose,step,3);
            else for(const front of [false,true])M.dress(g,gear(),w,v,95,78,front,'',pose,step,3);
          });
          const sig=[art(),art('',1),art('',2)],other=w===actor?f:u;
          w.u.gauge=100;w.u.busy=0;m.attack(w.u,other);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;sig.push(art('atk'));w.lunge=null;
          m.hurt(w.u,3,other,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
        }
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<122;j++){
          m.tick(.05);m.drain();
          check(!!gear()===!!f.st.slow&&!!tie(f)===!!f.st.slow,'실제 만료');
        }
      }else if(mode==='reset')v.skReset();
      else if(mode==='end')m.result='win';
      else{
        if(mode==='veil'){f.veil=true;u.veil=true;check(!tie(f)&&!gear(),'숨기');f.veil=u.veil=false;check(tie(f)&&gear(),'다시 등장');}
        for(const o of foes){
          if(mode==='replace')o.st={slow:{...o.st.slow}};
          else if(mode==='recast')m.addStatus(o,'slow',12,0,'later');
          else if(mode==='dead')o.dead=true;
          else o.st={};
          check(!tie(o)&&!!gear()===foes.some(tie),'한 사람씩 풀기');
        }
      }
      check(!gear()&&!foes.some(tie),'끝난 둔화와 주먹 회수');
    }
    return [n,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(result.join()==='124,0,0,true','손뼉과 엇갈린 주먹, 발목과 손목, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'todo',[5,6,7,8,9,10,11,12,13,14,16,19,23,29],(mark,labels)=>{
    if(mark===23)L.assert(labels[0]==='5명 · 4타씩 · 4명 1칸 밀침'&&labels[1]==='5명 · 5타씩 · 4명 2칸 밀침','도감과 판정 '+labels);
  });
};
