// 검은 관의 두 문을 잠그는 순간과 거울 두 타를 읽는다. 표식과 방어 감소는 풀리는 때가 다르다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','sha'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','batch','calm','lite','low','auto','preview','off','early','late','shield',
      'empty','immune','boss','resist','strong','later','move','dodge','edge','veil','dead','caster',
      'replace','clean','recast','expire','win','reset','kill','partial','detached','omitted','zero','weak','bright','split'];
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('nostradamus',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('sha',D.WI.nostradamus,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'nostradamus',wiShowA:big});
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
        o.gauge=mode==='zero'?0:mode==='partial'?14:100;o.mhp=o.hp=1e5;
        if(mode==='shield')o.buffs.shd={p:1e6,t:5};
        if(mode==='immune')o.fx={immune:{mark:true}};
        if(mode==='boss')o.role='boss';
        if(mode==='resist')o.fx={stRes:.5};
        if(mode==='strong')o.st.mark={p:51,t:18,acc:0,by:'prior'};
      }
      if(mode==='bright'||mode==='weak')m.rand=()=>mode==='bright'?.1:.9;
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=164;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      v.skillPreview=mode==='preview';if(v.skillPreview||mode==='auto')v.lite=v.lowFx=true;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live')u.skills=[key];
      const goal={x:foe.x,y:foe.y};
      check(m.cast(u,key,goal,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.onyx,fx=v.skfx.filter(p=>p.a===a);
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),crack=o=>M.worn(v,v.vu[o.id],'splinter');
      const gear=()=>M.worn(v,c.v),linked=o=>mark(o)||crack(o),w=v.vu[foe.id];
      const hits=[],loss=[],plan=big?[1.0404,2.01]:[1.08];
      check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo.nostradamus,'등록');
      check(a.times.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.times[i])<.001),'타격 간격 '+a.times);
      check(a.x===goal.x*16+8&&a.y===goal.y*16+8,'가장자리 중심');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      if(mode==='bright'||mode==='weak')check(a.trueGlass===(mode==='bright'),'주문의 기세');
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
      const cancel=mode==='early'||mode==='late';
      for(let j=1;j<=73;j++){
        if(j===1&&mode==='early'||j===(big?25:19)&&mode==='late')u.dead=true;
        if(j===25&&mode==='dodge')m.moveTo(foe,2,1);
        if(j===18&&mode==='move')m.moveTo(u,u.x,1);
        const dt=j===1&&mode==='batch'?2.11:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omitted'||e.t!=='status'&&e.t!=='buff');
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))foes.forEach(o=>ev.push(
          {t:'statusEnd',s:'mark',id:o.id},{t:'buffEnd',s:'def',id:o.id}));
        if(mode==='clean'&&ev.some(h=>h.t==='beat'&&h.last)){
          foe.busy=0;check(m.cast(foe,'cure',foe,true),'정화');ev.push(...m.drain());
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'박자 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!foes.some(linked)&&!gear()&&!a.links.length,'마지막 전 자국 없음');
        if(j===1&&start&&!a.cut&&mode!=='batch')check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          check(paint()&&paint()!==start&&a.taps.length===hits.length,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          if(big&&a.end){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.7),'물 위에 남은 달빛');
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
        check((mode==='late'&&big)===!!hits.length,'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length,'끝 박자');
      check(a.end.loss.map(h=>[h.id,h.n]).join()===loss.join(),'게이지');
      if(mode==='full'){
        check(hits.every(h=>h.length===5)&&loss.length===5,'다섯 명');
        check(loss.every(h=>h[1]===(big?40:30)),'깎인 양');
      }
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length),'방패');
      if(mode==='empty')check(!hits.flat().length&&!gear(),'빈 칸');
      if(mode==='move')check(a.x===goal.x*16+8&&a.y===goal.y*16+8,'시전자 이동');
      if(big&&mode==='dodge'||mode==='kill')check(hits[0].includes(foe.id)&&!linked(foe),'비켜간 적');
      if(mode==='clean')check(!mark(foe),'정화한 적');
      if(mode==='zero')check(!loss.length,'게이지 감소 없음');
      if(mode==='partial')check(loss.length&&loss.every(h=>h[1]===14),'일부 게이지');
      if(mode==='boss')check(loss.length&&loss.every(h=>h[1]===(big?20:15)),'우두머리 게이지');
      if(['later','omitted','empty'].includes(mode)){check(!foes.some(linked)&&!gear(),'다른 상태');continue;}
      for(const o of foes){
        const r=mark(o),z=crack(o);
        if(mode==='strong'||mode==='immune')check(!r&&!!z===big,'다른 표식');
        if(r)check(r.a===a&&r.full===o.st.mark.t&&r.full===(big?14:12)*(['boss','resist'].includes(mode)?.5:1),'표식 시간');
        if(z)check(big&&z.a===a&&z.full===12&&o.buffs.def.p===(mode==='boss'?-12:-25),'방어 감소');
      }
      check(!!gear()===foes.some(linked),'연결');
      if(['full','calm','lite','low','auto','preview','inherit','arena','live'].includes(mode)){
        check(gear()&&mark(foe)&&!!crack(foe)===big,'칼과 표식');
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
      if(mode==='caster'){u.dead=true;check(!gear()&&mark(foe),'시전 뒤에 남은 표식');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=290;j++){
          m.tick(.05);m.drain();
          check(!!mark(foe)===!!foe.st.mark&&!!crack(foe)===!!foe.buffs.def&&!!gear()===!!foe.st.mark,'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='replace'){
          o.st={mark:{...o.st.mark}};
          if(big)o.buffs.def={...o.buffs.def};
        }else if(mode==='recast'){
          m.addStatus(o,'mark',15,60,'other');delete o.buffs.def;
        }else if(mode==='dead')o.dead=true;
        else{
          if(big&&mode==='split'){
            delete o.st.mark;check(!mark(o)&&crack(o)&&gear(),'표식 먼저 해제');
          }
          delete o.buffs.def;
          if(mode==='detached')check(!crack(o)&&mark(o)&&gear(),'방어 먼저 해제');
          delete o.st.mark;
        }
        check(!linked(o)&&!!gear()===(!u.dead&&foes.some(linked)),'한 사람씩 풀기');
      }
      check(!foes.some(linked)&&!gear(),'해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report[0]===report[1]&&report.slice(2).join()==='0,0,true','검은 관과 거울, 표식과 방어 감소 '+report);
  await require('./skill-replay')(page,shot,L,'nostradamus',[5,8,11,13,15,16,17,19,22,24,25,26,28,31,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0]==='5명 명중 · 5명 표식'&&labels[1]==='5명 · 2타씩 · 5명 표식','한 번과 두 번 '+labels);
  });
};
