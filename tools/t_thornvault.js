// 채찍의 첫 묶음, 누각의 마지막 타격, 몸에 붙은 두 약화의 수명을 실제 전투와 맞춰 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('나루','sha');
    const before=JSON.stringify(D.G.save);
    let n=0;const errors=new Set();
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','batch','off','calm','lite','low','duel','early','late','edge','move','dodge','empty',
      'shield','boss','resist','immune','strong','clean','later','dead','veil','replace','recast','expire','reset',
      'end','live','manual','partial','dry','kill','caster','omit','refresh','double','undo'
    ]){
      try{
      const id=D.wiUlt('phantom',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('sha',D.WI.phantom,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'||mode==='live'){
        const d=D.arenaDuel(u,u,{live:mode==='live',seed:517});m=d.sim;
        u=side===1?d.A:d.B;f=side===1?d.B:d.A;foes=[f];m.moveTo(f,u.x+side,u.y);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        for(const o of m.units){o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);}
      }
      if(mode==='empty'||mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i>=4?i+2:i+1,1));
        if(mode==='edge'){m.moveTo(u,side===1?m.w-2:1,5);m.moveTo(f,u.x+side,5);}
      }
      for(const o of foes){
        o.hp=o.mhp=1e6;o.gauge=mode==='dry'?0:mode==='partial'?11:100;
        if(mode==='immune')o.fx={immune:{slow:1}};
        if(mode==='shield')o.buffs.shd={p:1e6,t:10};
        if(mode==='boss')o.role='boss';
        if(mode==='strong')o.st.slow={t:15,p:2,by:'other'};
        if(mode==='resist')o.fx={stRes:.25};
      }
      if(mode==='kill')f.hp=1;
      f.face=-side;u.face=side;u.busy=0;u.gauge=u.uc=100;u.mp=u.mmp=999;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:35,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=v.shake=0;v.tele={};v.ultDim=null;v.sfxT={};
      v.W=cv.width=216;v.H=cv.height=162;v.cam={x:0,y:0};v.k=v.spd=1;
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite';
      v.calmN=mode==='calm';v.liveDuel=mode==='live';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const inherited=mode==='inherit';if(inherited)u.skills=[key];
      m.drain();v.skClock();check(m.cast(u,key,null,!inherited),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.thornvault,times=M.beatTimes(c.S),actor=v.vu[u.id],victim=v.vu[f.id];
      const gear=()=>M.worn(v,actor),tie=o=>M.worn(v,v.vu[o.id],'snare'),split=o=>M.worn(v,v.vu[o.id],'splinter');
      const marked=o=>tie(o)||split(o),fx=v.skfx.filter(p=>p.a===a),hits=[],slow=[],loss=[],def=[],blocks=[],frames=[];
      check(c.id===id&&D.SKFX[id].motion&&a.big===big&&a.s===side,'시전 정보');
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'1,1.8':'0.8,1.4'),'피해');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'143,285,428,571,713,856':'505,1010'),'박자');
      check(fx.length===(mode==='off'?0:2),'조각 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<rgba.length;j+=4)sum+=(rgba[j]+rgba[j-1])*(j%701+1);
        return sum;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const intro=paint(0);check(!!intro===(mode!=='off'),'첫 준비');
      u.veil=true;check(!paint(0)&&!paint(1),'숨은 시전자');u.veil=false;
      const cancel=['early','late','undo'].includes(mode),origin=[u.x,u.y];
      for(let j=1;j<=80;j++){
        if(j===1&&mode==='early'||j===13&&mode==='late')u.dead=true;
        if(j===13&&mode==='undo')m.seqClear();
        if(j===13&&mode==='dodge')m.moveTo(f,2,1);
        if(j===13&&mode==='move')m.moveTo(u,1,1);
        const dt=mode==='batch'&&j===1?1.9:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(h=>mode!=='omit'||!['status','buff'].includes(h.t));
        if(ev.some(h=>h.t==='beat'&&!h.last)&&mode==='clean'){
          f.busy=0;check(m.cast(f,'cure',f,true),'정화');ev.push(...m.drain());
          check(ev.some(h=>h.t==='cleanse'&&h.id===f.id),'정화 사건');
        }
        for(const h of ev.slice()){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(times[hits.length]-m.t)<.05001,'타격 시각');
            hits.push([]);blocks.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          if(h.t==='shd'&&h.v>0)blocks.at(-1).push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)loss.push([h.id,-h.v]);
          if(h.t==='status'&&h.s==='slow'){
            if(mode==='later')ev.push({t:'statusEnd',id:h.id,s:'slow'});
            else if(mode!=='strong'&&!m.byId[h.id].dead&&(mode!=='clean'||h.id!==f.id))slow.push(h.id);
            if(mode==='double')ev.splice(ev.indexOf(h)+1,0,{...h});
          }
          if(h.t==='buff'&&h.s==='def'){
            if(mode==='refresh')ev.push({t:'buffEnd',id:h.id,s:'def'});
            else def.push(h.id);
            if(mode==='double')ev.splice(ev.indexOf(h)+1,0,{...h});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut)check(!v.ultDim&&!v.scenes.length&&!actor.skp&&!paint(0)&&!paint(1),'중단과 회수');
        if(!a.snag)check(!gear()&&!foes.some(marked)&&!a.drain.length,'첫 묶음 전');
        if(!a.end)check(!foes.some(split),'끝 타격 전');
        if(!a.cut&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          if(mode==='full'){
            frames.push(paint(1));check(frames.at(-1)&&a.taps.length===hits.length,'매 타격과 채찍');
          }
          check(!!gear()===foes.some(marked),'두 묶음 사이 장비');
          check(foes.every(o=>!!tie(o)===slow.includes(o.id)&&!!split(o)===def.includes(o.id)),'효과 시작');
        }
        if(j===2&&!cancel&&intro&&mode!=='batch')check((intro===paint(0))===v.calmN,'동작 줄이기');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&a.x===(big?u.x:origin[0])*16+8&&a.y===(big?u.y:origin[1])*16+6,'끝 박자와 중심');
        if(v.calmN)check(!v.shake&&!v.scenes.length&&paint(0)===intro,'흔들림 줄이기');
        if(mode==='full'){
          check(paint(0)&&paint(1)&&new Set(frames).size===times.length,'채찍과 누각');
          const clock=v.gclk;v.gclk+=.17;const spread=paint(1);
          v.lite=v.lowFx=true;check(paint(1)!==spread,'자동 절약');
          v.skillPreview=true;check(paint(1)===spread,'두 기술 구경');
          v.fxK=.55;check(paint(1)!==spread,'직접 줄인 효과');
          v.fxK=1;v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),early=tail(.26);
            check(early&&early!==tail(.64),'떨어지는 등불');
            const signs=foes.map(o=>v.vu[o.id].splinter);
            foes.forEach(o=>v.vu[o.id].splinter=null);check(!tail(.26),'방어가 떨어진 적이 없을 때');
            foes.forEach((o,i)=>v.vu[o.id].splinter=signs[i]);
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.26),'여운 절약');v[k]=false;}
          }
        }
      }
      n++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()&&b.blocks.map(h=>h.id).join()===blocks[i].join()),'명중한 적과 타수');
      if(cancel){
        check(!a.end&&(mode!=='early')===!!a.taps.length,'끊긴 박자');
        check(!!gear()===(mode==='undo')&&!!tie(f)===(mode!=='early')&&!split(f),'먼저 걸린 둔화만 유지');continue;
      }
      check(a.end&&a.taps.length===(big?6:2),'총 타수');
      check(a.drain.map(h=>[h.id,h.n]).join()===loss.join(),'게이지 감소');
      if(mode==='double')check(a.links.length===slow.length+def.length,'중복 장비');
      if(mode==='partial')check(loss.length&&loss.every(([,n])=>n===11),'남은 게이지만 깎음');
      if(mode==='dry')check(!loss.length,'게이지가 비어 있음');
      if(mode==='kill')check(f.dead&&!marked(f)&&hits[0].includes(f.id)&&!hits.at(-1).includes(f.id),'첫 타에 쓰러진 적');
      if(mode==='move')check(big?!hits.at(-1).includes(f.id):hits.at(-1).includes(f.id),'떠난 뒤의 범위');
      if(['shield','empty'].includes(mode))check(!hits.flat().length,'보호막과 빈 곳');
      if(mode==='dodge')check(hits[0].includes(f.id)&&!hits.at(-1).includes(f.id)&&tie(f)&&!split(f),'비킨 적');
      if(mode==='clean')check(!tie(f)&&split(f),'첫 묶음에 정화한 적');
      if(mode==='full')check(slow.length===5&&def.length===5&&loss.every(([,n])=>n===(big?40:30)),'다섯 적');
      check(!!gear()===foes.some(marked),'남아 있는 한 사람');
      if(!gear())continue;
      for(const o of foes){
        if(tie(o))check(tie(o).full===(big?12:10)*(mode==='boss'?.5:mode==='resist'?.75:1),'둔화 지속 시간');
        if(split(o))check(split(o).full===(big?10:8)&&o.buffs.def.p===(mode==='boss'?(big?-12:-10):big?-25:-20),'방어 감소');
      }
      if(['full','calm','lite','low','duel','inherit','live','manual'].includes(mode)){
        for(const w of [actor,victim]){
          w.t=.5;w.hit=w.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(w===victim)M.drawTraces(g,w,v,95,78,'',pose,step,3);
            else for(const front of [false,true])M.dress(g,gear(),w,v,95,78,front,'',pose,step,3);
          });
          const sig=[art()],other=w===actor?f:u;
          if(mode==='full'){
            const o=w.u;o.busy=0;o.gauge=100;
            const j=o.y*m.w+o.x,k=[j+m.w,j-m.w,j-side,j+side].find(k=>!m.occ[k]&&m.pass(o.mt,k%m.w,Math.floor(k/m.w)));
            check(k!=null&&m.step(o,k),'실제 걸음');v.handle(m.drain());check(!w.t,'걷는 중');
          }
          w.t=.5;sig.push(art('',1),art('',2));
          w.u.gauge=100;w.u.busy=0;m.attack(w.u,other);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;sig.push(art('atk'));w.lunge=null;
          m.hurt(w.u,3,other,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
        }
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<250;j++){
          m.tick(.05);m.drain();
          check(!!gear()===!!(f.st.slow||f.buffs.def)&&!!tie(f)===!!f.st.slow&&!!split(f)===!!f.buffs.def,'실제 만료');
        }
      }else if(mode==='reset')v.skReset();
      else if(mode==='end')m.result='win';
      else{
        if(mode==='veil'){f.veil=true;u.veil=true;check(!marked(f)&&!gear(),'숨기');f.veil=u.veil=false;check(marked(f)&&gear(),'다시 등장');}
        if(mode==='caster'){u.dead=true;check(!gear()&&tie(f)&&split(f),'떠난 시전자');}
        for(const o of foes){
          if(mode==='replace'){o.st={slow:{...o.st.slow}};o.buffs.def={...o.buffs.def};}
          else if(mode==='recast'){m.addStatus(o,'slow',12,0,'later');o.buffs.def={...o.buffs.def};}
          else if(mode==='dead')o.dead=true;
          else{o.st={};delete o.buffs.def;}
          check(!marked(o)&&!!gear()===(!u.dead&&foes.some(marked)),'한 사람씩 풀기');
        }
      }
      check(!gear()&&!foes.some(marked),'끝난 장비 회수');
      }catch(e){errors.add(e.message);}
    }
    if(errors.size)throw Error([...errors].join(' / '));
    return [n,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(result.join()==='152,0,0,true','가시 채찍과 천장, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'phantom',[5,6,8,9,10,11,12,14,15,16,18,20,22],(mark,labels)=>{
    if(mark===16)L.assert(labels[0]==='5명 · 2타씩 · 5명 둔화'&&labels[1]==='5명 · 6타씩 · 5명 둔화','도감과 판정 '+labels);
  });
};
