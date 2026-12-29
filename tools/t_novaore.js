// 네 번과 아홉 번의 실제 명중, 마지막에 생기는 화상과 표식이 각각 풀리는 순서를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];

    const modes=['full','inherit','duel','live','auto','lite','calm','cancel','cut','move','flee','batch','boss',
      'empty','block','strong','immune','unmarked','owner','replace','same','expire','clean','dead','veil','off','reset','end'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('carol',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel],off=mode==='off';
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'carol',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,{x:right?4:7,y:4},mode!=='live');
      }else{
        const s=D.skillSample('fly',D.WI.carol,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
          cast=()=>{u.busy=0;return m.cast(u,id,{x:4,y:4},true);};
        }
      }
      const foes=m.live(right?'ally':'enemy'),target=foes[0],side=right?-1:1;
      u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(cast(),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.nova,w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S).map(t=>t+.4);
      check(a.big===big&&a.s===side&&D.SKFX[key].motion&&fx.length===(off?0:2),'준비');
      check(a.x===(right?4:duel?7:6)*16+8&&a.y===72&&a.times.join()===plan.join(),'중심 칸과 낙하 시간');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const layer=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const gear=(pose='',step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
      const first=layer();
      check(!!first!==off&&!gear(),'시전 직후');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='strong')foes.forEach(o=>o.st.burn={t:20,p:5,by:'other'});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{burn:true}});
      if(mode==='unmarked')foes.forEach(o=>o.fx={immune:{mark:true}});
      const taps=[],burns=[],marks=[];
      for(let i=1;i<=88;i++){
        if(mode==='cancel'&&i===3||mode==='cut'&&i===26)u.dead=true;
        if(mode==='flee'&&i===25)m.moveTo(target,1,1);
        if(mode==='move'&&i===21)m.moveTo(u,2,2);
        const dt=i===1&&mode==='batch'?3:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'status',id:target.id,s:'burn'});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-plan[taps.length])<.05001,'판정 시각');
            taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='phys')taps.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='burn'&&mode!=='strong'&&!(mode==='same'&&h.id===target.id))burns.push(h.id);
          if(h.t==='status'&&h.s==='mark')marks.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        if(i===5&&first&&!a.cut&&mode!=='batch')check((layer()===first)===v.calmN,'움직임 줄이기');
        if(!ev.length)continue;
        check(taps.length===a.taps.length&&taps.every((b,j)=>b.join()===a.taps[j].hits.join()),'긁힌 적만 반응');
        check(burns.join()===a.burn.join()&&marks.join()===a.mark.join(),'화상과 표식');
        if(a.cut)check(!layer()&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!v.scenes.length,'시전 중단');
        if(!a.end){check(!gear()&&!burns.length&&!marks.length,'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&!!layer()!==off,'마지막 폭발');
        for(const o of foes){
          check(!!M.worn(v,v.vu[o.id],'cinder')===burns.includes(o.id),'화상 발뒤꿈치');
          check(!!M.worn(v,v.vu[o.id],'seam')===marks.includes(o.id),'표식 손목');
        }
        if(mode==='full'&&big){
          const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
          const full=finish(.41);check(full&&full!==finish(.68),'튕겨 나가는 파편');
          target.veil=true;check(full!==finish(.41),'숨은 적');target.veil=false;
          u.veil=true;check(!finish(.41)&&!layer(),'숨은 시전자');u.veil=false;
        }
      }
      const cut=['move','cancel','cut'].includes(mode),num=duel?1:mode==='empty'?0:mode==='flee'?4:5;
      const stop=mode==='move'?1:mode==='cut'?1.25:mode==='cancel'?.1:4;
      check(a.cut===cut&&taps.length===plan.filter(t=>t<=stop).length,'채널링 횟수 '+taps.length);
      check(burns.length===(cut||mode==='strong'||mode==='immune'?0:num-(mode==='same'?1:0)),'화상 수');
      check(marks.length===(!big||cut||mode==='unmarked'?0:num),'표식 수');
      if(!cut)check(taps.at(-1).length===(mode==='block'?0:num)&&taps.length===(big?9:4),'네 번과 아홉 번');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'효과 끝');
      const factor=mode==='boss'?.5:1;
      if(burns.includes(target.id))check(target.st.burn.p===(big?3:2)&&target.st.burn.t===(big?8:6)*factor,'화상 시간');
      if(marks.includes(target.id))check(target.st.mark.p===20&&target.st.mark.t===8*factor,'표식 시간');
      if(burns.includes(target.id)||marks.includes(target.id)){
        target.face=-side;w.t=1;w.hit=w.lunge=null;
        const idle=gear(),left=gear('',1),rightStep=gear('',2);
        target.busy=0;target.gauge=100;m.attack(target,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const swing=gear('atk');w.lunge=null;
        m.hurt(target,3,u,{type:'phys'});v.handle(m.drain());
        if(w.hit)w.hit.t=.5;
        const hit=gear('hit');w.hit=null;
        if(mode!=='block')check(idle&&new Set([idle,hit,swing,left,rightStep]).size===(v.calmN?1:5),'걷기와 평타, 피격');
        if(mode==='veil'){target.veil=true;check(!gear(),'숨기');target.veil=false;check(gear(),'은신 해제');}
        if(mode==='clean')target.st={};
        else if(mode==='dead')target.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(['owner','replace','expire'].includes(mode)){
          for(const k in target.st){
            if(mode==='owner')target.st[k].by='other';
            if(mode==='replace')target.st[k]={...target.st[k]};
            if(mode==='expire')target.st[k].t=0;
          }
        }else{
          delete target.st.burn;check(!!gear()===marks.includes(target.id),'화상만 해제');
          delete target.st.mark;
        }
        check(!gear(),'자국 사라짐');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='112,0,0,true','별돌과 연타, 표식, 화상, 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'carol',[5,7,10,12,14,17,20,23,25,28,30,33,38],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('4타씩 · 5명 화상')&&labels[1].includes('7타씩'),'네 번째에만 먼저 화상');
    if(mark===28)L.assert(labels[1].includes('9타씩 · 5명 표식'),'아홉 번째에 표식');
  });
};
