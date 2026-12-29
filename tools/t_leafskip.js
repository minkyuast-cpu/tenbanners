// 출발한 화살을 한 타씩 세고 발목에 감긴 줄기와 어깨에 박힌 잎깃이 따로 풀리는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','batch','cancel','cut',
      'blocked','boss','later','immune','strong','missing','cleanMark','replaced','gone','expire','reset','clean','end','dead','veil'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('legolas',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'legolas',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('arc',D.WI.legolas,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='immune')for(const o of foes)o.fx={...o.fx,immune:{slow:1}};
      if(mode==='strong')for(const o of foes)o.st.mark={t:24,p:40,by:'other'};
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.leaf,parts=v.skfx.filter(p=>p.a===a);
      const taps=[],mark=[],slow=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'두 동작');
      check(a.plan.length===(big?12:6),'타격 수');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'첫 시위와 발밑');
      if(mode==='missing')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      let mid;
      for(let i=1;i<=58;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===4)u.dead=true;
        const dt=mode==='batch'&&i===1?2.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'){
          const late=ev.find(h=>h.t==='status'&&h.s==='slow');
          if(late)ev.push({...late});
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'한 타 시각');
            taps.push({hits:[],guards:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guards.push(h.id);
          if(h.t==='status'&&h.s==='slow'&&!slow.includes(h.id))slow.push(h.id);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong')mark.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        check(taps.length===a.taps.length&&taps.every((b,j)=>['hits','guards'].every(k=>b[k].join()===a.taps[j][k].map(o=>o.id).join())),'명중과 보호막');
        if(!a.end)check(!a.mark.length&&!a.slow.length,'둔화와 표식은 마지막에만');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&mode!=='batch')check((layer(1)===first)===v.calmN&&(!v.calmN||!v.shake),'활시위 당기기');
        if(big&&['full','still','small','auto'].includes(mode)){
          if(i===6)mid=layer(0);
          if(i===17)check(!!mid&&(mid===layer(0))===v.calmN,'발과 방패가 함께 이동');
        }
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end===a.taps.at(-1),'마지막 타격');
        if(mode==='later')slow.shift();
        check(slow.join()===a.slow.join()&&mark.join()===a.mark.join(),'실제 둔화와 표식');
        for(const o of m.units){
          check(!!M.worn(v,v.vu[o.id],'snare')===slow.includes(o.id),'발목');
          check(!!M.worn(v,v.vu[o.id],'seam')===mark.includes(o.id),'어깨');
        }
        if(mode==='full'){
          check(layer(0)&&layer(1)&&a.end.hits.length===(big?5:4),'네 사람과 다섯 사람');
          check(slow.length===(big?5:4)&&mark.length===(big?5:0),'둔화와 표식 수');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.35);check(x&&burst(.57)!==x,'떨어지는 잎깃');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cut','cancel'].includes(mode);
      check(a.cut===cut&&a.taps.length===(cut?mode==='cut'?big?1:2:0:big?12:6),'전체 박자');
      if(!cut)check(a.end.hits.length===(mode==='blocked'||mode==='missing'?0:duel?1:big?5:4),'끝 타격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      if(slow.length||mark.length){
        const pal=m.byId[slow[0]||mark[0]],w=v.vu[pal.id];
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        const b=pal.st.slow,z=pal.st.mark,d=mode==='boss'?.5:1;
        if(b&&!duel)check(b.t===(big?8:6)*d&&b.p===0,'둔화 시간');
        if(big&&!duel&&mode!=='strong')check(z.t===8*d&&z.p===20,'표식 시간과 힘');
        pal.face=-side;w.hit=null;w.t=1;const idle=trace();w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷고 공격하고 맞을 때의 화살깃');
        if(mode==='replaced'){pal.st.slow={...b};if(z)pal.st.mark={...z};}
        else if(mode==='expire'){b.t=0;if(z)z.t=0;}
        else if(mode==='gone')w.gone=true;
        else if(mode==='clean')pal.st={};
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='cleanMark'){
          delete pal.st.mark;check(trace()&&M.worn(v,w,'snare')&&!w.seam,'둔화만 남기기');delete pal.st.slow;
        }else{
          delete pal.st.slow;check(!!trace()===mark.includes(pal.id)&&!w.snare,'표식만 남기기');delete pal.st.mark;
        }
        check(!trace(),'두 효과 종료');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='104,0,true','연사, 방패, 둔화와 표식, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'legolas',[4,5,6,7,8,10,12,13,15,17,18,19,21,24]);
};
