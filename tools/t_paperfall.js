// 한 번 떨어진 자리와 표식, 방어 약화의 만료를 서로 분리해 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','sha'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','late','edge','flee','empty','strong','later',
      'low','lite','calm','off','boss','move','zero','expire','replace','gone','end','reset','immune','dead'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('ryuk',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'ryuk',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:inherit});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        m.moveTo(side<0?d.A:d.B,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('sha',D.WI.ryuk,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const targets=m.live(side>0?'enemy':'ally'),f=targets[0],x=mode==='edge'?(side>0?0:10):u.x+side*3,y=u.y;
      u.face=side;f.face=-side;u.busy=0;
      f.hp=f.mhp*=5;f.gauge=85;
      if(mode==='strong')f.st.mark={p:60,t:20,by:'other'};
      if(mode==='boss')f.role='boss';
      if(mode==='immune')f.fx={immune:{mark:true}};
      if(mode==='dead')f.hp=1;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,{x,y},!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.folio,w=v.vu[f.id],actor=v.vu[u.id],span=big?1.31:1.08;
      const wear=slot=>M.worn(v,w,slot);
      check(c.id===id&&a.big===big&&a.s===(mode==='edge'?-side:side)&&D.SKFX[id].motion,'기술');
      check(a.x===x*16+8&&a.y===y*16+8&&a.span===span,'낙하 지점과 시간 '+[a.x,a.y,a.span,x,y]);
      if(mode==='flee')m.moveTo(f,x+side*3,y);
      if(mode==='empty')targets.forEach(o=>o.veil=true);
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%4049+1);
        return sum;
      }
      const art=kind=>paint(()=>{for(const p of v.skfx)if(p.a===a&&(!kind||p.k===kind))D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(first||mode==='off','공책');
      let beats=0;
      for(let i=1;i<=49;i++){
        const dt=mode==='batch'&&i===1?2:.1;
        if(mode==='cancel'&&i===3||mode==='late'&&i===Math.ceil(span/.1))u.dead=true;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'&&ev.some(e=>e.t==='buff'&&e.s==='def'&&e.id===f.id)){
          f.buffs.def={...f.buffs.def};ev.push({t:'buff',id:f.id,s:'def',p:f.buffs.def.p});
        }
        v.handle(ev);v.skFrame(dt);
        if(i===2&&v.calmN)check(art()===first&&!v.shake,'동작 줄이기');
        if(a.cut)check(!art()&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!a.end,'중단');
        if(m.t<span)check(a.end==null&&!wear('seam')&&!wear('splinter'),'예고');
        if(ev.some(e=>e.qid===q&&e.last)){
          beats++;
          check(a.end===v.gclk&&m.t>=span&&m.t<span+dt,'실제 낙하');
          const hits=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).map(e=>e.id);
          check(hits.join()===a.hits.map(h=>h.id).join(),'명중 '+hits);
          if(mode==='full')check(hits.length===5&&a.tiles.length===13&&art(),'다섯 명');
          if(['edge','empty'].includes(mode))check(!hits.length,'빈 땅');
          if(mode==='flee')check(!hits.includes(f.id),'피함');
          if(mode==='full'||mode==='boss'){
            const k=mode==='boss'?.5:1;
            check(a.drain[f.id]===(big?40:30)*k,'게이지 '+a.drain[f.id]);
            check(f.st.mark.p===(big?30:25)&&f.st.mark.t===(big?14:12)*k,'표식 '+JSON.stringify(f.st.mark));
            if(big)check(f.buffs.def.p===Math.round(-25*k)&&f.buffs.def.t===12,'방어 '+JSON.stringify(f.buffs.def));
          }
          if(mode==='full'&&big){
            const p=v.scenes[0],old=p.t;
            const rain=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,1);p.t=old;});
            const r=rain(.37);check(r&&rain(.66)!==r,'먹깃');
            for(const flag of ['calmN','lowFx','lite']){
              v[flag]=true;check(!rain(.37),'간소화');v[flag]=false;
            }
            const clock=v.gclk;
            v.gclk+=1.06;const bitten=art('folioPage');
            v.lowFx=true;v.skillPreview=true;check(bitten&&art('folioPage')===bitten,'절약 전환 뒤 사과');
            v.lowFx=v.skillPreview=false;v.gclk=clock;
            u.dead=true;check(!art()&&!rain(.37)&&wear('seam'),'시전자 사망');u.dead=false;
          }
        }
      }
      check(a.cut===['cancel','late'].includes(mode)&&beats===+!a.cut,'한 번');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      const struck=!a.cut&&!['dead','edge','empty','flee'].includes(mode);
      const marked=struck&&!['strong','immune'].includes(mode),weak=struck&&big&&mode!=='later';
      check(!!wear('seam')===marked&&!!wear('splinter')===weak,'표식과 방어 약화 '+[marked,weak,!!wear('seam'),!!wear('splinter')]);
      if(marked){
        const gear=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        w.hit=null;const idle=gear();check(idle,'먹깃');
        if(['full','move','calm','low','lite'].includes(mode)){
          if(mode==='move'){
            f.gauge=100;f.busy=0;check(m.step(f,f.y*m.w+f.x-side),'실제 이동');
            v.handle(m.drain());check(!w.t&&wear('seam'),'이동 중 유지');
          }
          w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
          check(new Set([idle,walk,back,gear(0,'hit')]).size===(v.calmN?1:4),'양발과 피격');
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'평타 시작');w.lunge.t=.5;
          check((gear()===idle)===v.calmN&&wear('seam'),'평타');
        }
        f.veil=true;check(!gear(),'숨기');f.veil=false;check(gear(),'다시 나타나기');
        if(mode==='gone')w.gone=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='expire'&&big){
          f.buffs.def.t=0;check(!wear('splinter')&&wear('seam'),'남은 표식');f.st.mark.t=0;
        }else{
          if(mode==='zero')f.st.mark.p=0;
          else if(mode==='expire')f.st.mark.t=0;
          else if(mode==='replace')f.st.mark={...f.st.mark};
          else delete f.st.mark;
          check(!wear('seam')&&!!wear('splinter')===weak,'남은 방어 약화');
          if(big)f.buffs.def={...f.buffs.def};
        }
        check(!gear(),'끝난 효과');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='104,0,true','기본과 각성의 낙하, 표식, 양쪽과 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'ryuk',[5,8,11,13,15,16,17,18,20,23,26,29,32,36],(mark,labels)=>{
    labels.forEach((t,i)=>L.assert(t.includes('5명 명중 · 5명 표식')===(mark>=(i?18:16)),'예고 뒤 한 번 '+mark));
  });
};
