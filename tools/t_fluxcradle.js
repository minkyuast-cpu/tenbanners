// 손바닥 네 번과 집광판 열 번. 이동하면 빛이 끊기고, 끝까지 쏜 뒤에는 화상과 표식을 따로 걷는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','fly'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','batch','calm','lite','low','auto','preview','off','early','late','shield',
      'empty','immune','boss','resist','strong','later','move','dodge','edge','veil','dead','caster',
      'replace','clean','recast','expire','win','reset','kill','cold','detached','omitted','manual','weak','bright','split'];
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('toni',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('fly',D.WI.toni,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'toni',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(u,side>0?4:8,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0];
      if(mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        m.moveTo(u,side===1?m.w-3:2,4);m.moveTo(foe,u.x+2*side,4);
      }
      for(const o of foes){
        o.gauge=100;o.mhp=o.hp=1e5;
        if(mode==='shield')o.buffs.shd={p:1e6,t:5};
        if(mode==='immune')o.fx={immune:{mark:true}};
        if(mode==='cold')o.fx={immune:{burn:true}};
        if(mode==='boss')o.role='boss';
        if(mode==='resist')o.fx={stRes:.5};
        if(mode==='strong')o.st.mark={p:51,t:18,acc:0,by:'prior'};
      }
      if(mode==='bright'||mode==='weak')m.rand=()=>mode==='bright'?.9:.1;
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=164;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      v.skillPreview=mode==='preview';if(v.skillPreview||mode==='auto')v.lite=v.lowFx=true;
      if(mode==='manual')v.fxK=.55;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live')u.skills=[key];
      const goal={x:foe.x,y:foe.y};
      check(m.cast(u,key,goal,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.flux,fx=v.skfx.filter(p=>p.a===a);
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),burn=o=>M.worn(v,v.vu[o.id],'cinder');
      const gear=()=>M.worn(v,c.v),linked=o=>mark(o)||burn(o),w=v.vu[foe.id];
      const hits=[],plan=big?[.599,.798,.997,1.196,1.395,1.594,1.793,1.992,2.191,2.39]:[.767,1.134,1.501,1.868];
      check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo.toni,'등록');
      check(a.times.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.times[i])<.001),'타격 간격 '+a.times);
      check(a.x===goal.x*16+8&&a.y===goal.y*16+8,'가장자리 중심');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      if(mode==='bright'||mode==='weak')check(a.weak===(mode==='weak'),'남은 전지');
      check(c.S.eff[0].m===(big?2.9:2.2)&&a.heat===(big?3:2)&&a.power===(big?20:undefined),'피해, 화상, 표식');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint();
      check(!!start===(mode!=='off'),'첫 준비');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      const cancel=mode==='early'||mode==='late'||mode==='move';
      for(let j=1;j<=83;j++){
        if(j===1&&mode==='early'||j===(big?25:19)&&mode==='late')u.dead=true;
        if(j===25&&mode==='dodge')m.moveTo(foe,2,1);
        if(j===18&&mode==='move')m.moveTo(u,u.x,1);
        const dt=j===1&&mode==='batch'?2.61:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omitted'||e.t!=='status');
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))foes.forEach(o=>ev.push(
          {t:'statusEnd',s:'mark',id:o.id},{t:'statusEnd',s:'burn',id:o.id}));
        if(mode==='clean'&&ev.some(h=>h.t==='beat'&&h.last)){
          foe.busy=0;check(m.cast(foe,'cure',foe,true),'정화');ev.push(...m.drain());
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'박자 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!foes.some(linked)&&!gear()&&!a.links.length,'마지막 전 자국 없음');
        if(j===1&&start&&!a.cut&&mode!=='batch')check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          check(paint()&&paint()!==start&&a.taps.length===hits.length,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          if(big&&a.end){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.7),'식는 쇳조각');
            for(const k of ['calmN','lite','lowFx']){
              v[k]=true;
              check(!pixels(()=>{p.t=p.before+.23*p.span;M.draw(v,g,0);}),k+' 끝동작 생략');
              v[k]=false;
            }
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!v.tele['q'+c.qid],'연출 회수');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'명중한 적과 타수');
      if(cancel){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(linked)&&!paint(),'중단');
        check((mode!=='early')===!!hits.length,'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length,'끝 박자');
      if(mode==='full')check(hits.every(h=>h.length===5)&&a.links.length===(big?10:5),'다섯 명');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length)&&gear(),'피해만 막은 방패');
      if(mode==='dodge'||mode==='kill')check(hits[0].includes(foe.id)&&!hits.at(-1).includes(foe.id)&&!linked(foe),'비켜간 적');
      if(mode==='clean')check(!linked(foe),'정화한 적');
      if(mode==='empty')check(!hits.flat().length,'빈 칸');
      if(['later','omitted','empty'].includes(mode)){check(!foes.some(linked)&&!gear(),'다른 상태');continue;}
      for(const o of foes){
        const r=mark(o),z=burn(o);
        if(mode==='strong'||mode==='immune')check(!r&&z,'다른 표식');
        if(mode==='cold')check(!z&&!!r===big,'화상 면역');
        if(r)check(big&&r.a===a&&r.full===o.st.mark.t&&r.full===8*(['boss','resist'].includes(mode)?.5:1),'표식 시간');
        if(z)check(z.a===a&&z.full===o.st.burn.t&&z.full===(big?8:6)*(['boss','resist'].includes(mode)?.5:1),'화상 시간');
      }
      check(!!gear()===foes.some(linked),'연결');
      if(['full','calm','lite','low','auto','manual','preview','inherit','arena','live'].includes(mode)){
        check(gear()&&burn(foe)&&!!mark(foe)===big,'장갑과 불씨');
        foe.face=u.x<foe.x?-1:1;
        for(const z of [c.v,w]){
          z.t=.5;z.hit=z.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(z===w)M.drawTraces(g,w,v,95,78,'',pose,step,3);
            else for(const front of [false,true])M.dress(g,gear(),z,v,95,78,front,'',pose,step,3);
          });
          const sig=[art(),art('',1),art('',2)],other=z===c.v?foe:u;
          z.u.gauge=100;z.u.busy=0;m.attack(z.u,other);v.handle(m.drain());
          check(z.lunge,'평타');z.lunge.t=.5;sig.push(art('atk'));z.lunge=null;
          m.hurt(z.u,3,other,{type:'phys'});v.handle(m.drain());check(z.hit,'피격');z.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
        }
      }
      if(mode==='veil'){foe.veil=true;check(!linked(foe),'숨기');foe.veil=false;check(linked(foe),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!gear()&&burn(foe),'시전 뒤에 남은 화상');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=170;j++){
          m.tick(.05);m.drain();
          check(!!mark(foe)===!!foe.st.mark&&!!burn(foe)===!!foe.st.burn&&!!gear()===!!foe.st.burn,'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='replace'){
          o.st={burn:{...o.st.burn},mark:big?{...o.st.mark}:null};
        }else if(mode==='recast'){
          m.addStatus(o,'burn',15,7,'other');if(big)m.addStatus(o,'mark',15,60,'other');
        }else if(mode==='dead')o.dead=true;
        else{
          if(big&&mode==='split'){
            delete o.st.mark;check(!mark(o)&&burn(o)&&gear(),'표식 먼저 해제');
          }
          delete o.st.burn;
          if(big&&mode==='detached')check(!burn(o)&&mark(o)&&gear(),'화상 먼저 해제');
          delete o.st.mark;
        }
        check(!linked(o)&&!!gear()===(!u.dead&&foes.some(linked)),'한 사람씩 풀기');
      }
      check(!foes.some(linked)&&!gear(),'해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report[0]===report[1]&&report.slice(2).join()==='0,0,true','빛줄기, 화상과 표식 '+report);
  await require('./skill-replay')(page,shot,L,'toni',[5,8,10,12,14,16,18,20,22,24,25,26,28,30,32,34,36],(mark,labels)=>{
    if(mark===36)L.assert(labels[0]==='5명 · 4타씩 · 5명 화상'&&labels[1]==='5명 · 10타씩 · 5명 표식','네 번과 열 번 '+labels);
  });
};
