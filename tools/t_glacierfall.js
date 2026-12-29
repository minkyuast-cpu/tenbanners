// 빙하가 닿은 순간과 그때 젖고 느려진 적. 눈앞에서 사라지거나 이동해도 다른 사람에게 옮기지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('여울','mar');
    const before=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','duel','low','lite','calm','off','batch','empty','cancel','step','move','dodge',
      'boss','immune','dry','shield','lowGauge','zero','clean','recast','replace','veil','death','expire','win','reset'
    ]){
      const base=D.wiUlt('dooly',big),id=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,s)=>{if(!ok)throw Error([id,side,mode,s].join(' '));};
      const sample=D.skillSample('mar',D.WI.dooly,id,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'){
        const d=D.arenaDuel(u,u,{live:1,seed:317});m=d.sim;
        u=side>0?d.A:d.B;f=side>0?d.B:d.A;foes=[f];m.moveTo(f,u.x+side,u.y);
      }else if(side<0){
        m.units.forEach(q=>m.unplace(q));
        m.units.forEach(q=>{q.x=m.w-1-q.x;q.side=q.side==='ally'?'enemy':'ally';m.place(q);});
      }
      if(mode==='boss')f.role='boss';
      if(mode==='immune')f.fx={immune:{slow:1}};
      if(mode==='dry')foes.forEach(o=>o.fx={immune:{wet:1}});
      if(mode==='shield')f.buffs.shd={p:1e6,t:20};
      f.gauge=mode==='zero'?0:mode==='lowGauge'?8:75;
      f.hp=f.mhp=1e6;f.face=-side;u.face=side;u.gauge=u.uc=100;u.busy=0;u.mp=u.mmp=999;
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=v.shake=0;v.ultDim=null;v.tele={};v.sfxT={};
      v.W=cv.width=224;v.H=cv.height=176;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,id,{x:f.x,y:f.y},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.glacier,w=v.vu[f.id],caster=v.vu[u.id];
      const wear=()=>M.worn(v,caster),wet=()=>M.worn(v,w,'spray'),slow=()=>M.worn(v,w,'snare');
      const times=M.beatTimes(c.S).map(t=>t+.5),hits=[],chips=[];
      check(c.id===base&&a.big===big&&a.wait===times[0]&&D.SKFX[base].motion,'예고와 기술');
      check(a.x===f.x*16+8&&a.y===f.y*16+8,'겨눈 칸');
      const fx=v.skfx.filter(p=>p.a===a);
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'빛과 물');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let h=0;for(let i=3;i<rgba.length;i+=4)h+=(rgba[i]+rgba[i-1]+rgba[i-2])*(i%1777+1);
        return h;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const intro=paint(0);check(!!intro===(mode!=='off'),'첫 물빛');
      u.veil=true;check(!paint(0)&&!paint(1),'시전자 숨기');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,u.x-side*2,1+i));
      const cancel=mode==='cancel'||big&&mode==='step';
      for(let j=1;j<=80;j++){
        if(j===4&&mode==='cancel'||j===15&&big&&mode==='step')u.dead=true;
        if(j===15&&mode==='move')m.moveTo(u,u.x,1);
        if(j===15&&mode==='dodge')m.moveTo(f,u.x,1);
        const dt=mode==='batch'&&j===1?2.1:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        if(mode==='clean'&&ev.some(h=>h.last)){
          f.busy=0;check(m.cast(f,'cure',f,true),'정화');ev.push(...m.drain());
          check(ev.some(h=>h.t==='cleanse'&&h.id===f.id),'정화 사건');
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-times[hits.length])<.05001,'실제 박자');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)chips.push({id:h.id,lost:-h.v});
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(j===2&&intro&&mode!=='batch')check((intro===paint(0))===v.calmN,'준비 동작');
        if(!a.end)check(!wear()&&!wet()&&!slow()&&!a.chips.length,'상태가 걸리기 전');
        if(a.cut)check(!paint(0)&&!paint(1)&&!v.scenes.length&&!v.ultDim&&!caster.skp,'중단');
        if(!ev.some(h=>h.qid===c.qid&&h.last))continue;
        check(a.end.at===v.gclk,'마지막 타격');
        if(v.calmN)check(!paint(1)&&!v.shake&&!v.scenes.length,'움직임 줄이기');
        if(mode==='full'){
          check(paint(0)&&paint(1),'물과 얼음');
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),end=tail(.24);
            check(end&&end!==tail(.62),'흩어지는 파편');
            const lost=a.chips;a.chips=[];check(end!==tail(.24),'게이지 조각');a.chips=lost;
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.24),'파편 절약');v[k]=false;}
          }
        }
      }
      n++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'매 박자마다 맞은 적');
      if(cancel){check(!a.end&&hits.length===(mode==='step'?1:0),'끊긴 박자');continue;}
      check(hits.length===(big?3:1)&&a.end,'시전 횟수');
      check(JSON.stringify(chips)===JSON.stringify(a.chips)&&a.end.drain===chips.reduce((n,h)=>n+h.lost,0),'게이지 손실');
      if(mode==='empty'){check(!hits.flat().length&&!a.wet.length&&!a.slow.length&&!wear(),'빈 땅');continue;}
      if(mode==='dodge'&&big){check(hits[0].includes(f.id)&&!hits[1].includes(f.id)&&!wet()&&!slow(),'첫 타 뒤 비키기');continue;}
      check((chips.find(h=>h.id===f.id)?.lost||0)===(!big||mode==='zero'?0:mode==='lowGauge'?8:mode==='boss'?15:30),'깎인 양');
      if(mode==='clean'){check(!wet()&&!slow(),'정화된 적');continue;}
      check(!!wet()===(mode!=='dry')&&!!wear()===!!wet()&&!!slow()===(mode!=='immune'),'젖음과 느려짐');
      const k=mode==='boss'?.5:1;
      if(slow())check(slow().full===(big?8:6)*k,'둔화 시간');
      if(wet())check(f.st.wet.t===(big?14:10)*k,'젖은 시간');
      if(['full','calm','lite','low','duel'].includes(mode)){
        for(const z of [caster,w]){
          z.t=.5;z.hit=z.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(z===w)M.drawTraces(g,w,v,95,78,'',pose,step,3);
            else for(const front of [false,true])M.dress(g,wear(),z,v,95,78,front,'',pose,step,3);
          });
          const sig=[art(),art('',1),art('',2)],opp=z===caster?f:u;
          z.u.gauge=100;z.u.busy=0;m.attack(z.u,opp);v.handle(m.drain());check(z.lunge,'평타');
          z.lunge.t=.5;sig.push(art('atk'));z.lunge=null;
          m.hurt(z.u,3,opp,{type:'phys'});v.handle(m.drain());check(z.hit,'피격');z.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'걸음과 평타, 피격 '+sig);
        }
      }
      if(mode==='expire'){
        m.units.forEach(q=>q.busy=1e6);
        for(let j=0;j<290;j++){
          m.tick(.05);m.drain();
          check(!!wear()===!!f.st.wet&&!!wet()===!!f.st.wet&&!!slow()===!!f.st.slow,'따로 만료');
        }
      }else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='veil'){f.veil=true;check(!wet()&&!slow(),'적 숨기');f.veil=false;check(wet()&&slow(),'다시 등장');}
        for(const o of foes){
          if(mode==='replace')o.st={wet:{...o.st.wet},slow:{...o.st.slow}};
          else if(mode==='death')o.dead=true;
          else if(mode==='recast'){m.addStatus(o,'wet',18,0,'later');m.addStatus(o,'slow',18,0,'later');}
          else o.st={};
        }
      }
      check(!wear()&&!wet()&&!slow(),'흔적 회수');
    }
    return [n,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(summary.join()==='108,0,0,true','빙하와 물기, 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'dooly',[7,9,11,15,18,21,25,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0]==='5명 명중 · 5명 젖음'&&labels[1]==='5명 · 3타씩 · 5명 젖음','도감과 판정 '+labels);
  });
};
