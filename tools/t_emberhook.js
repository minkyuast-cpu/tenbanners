// 발톱이 맞은 적, 턱에 물려 밀려난 적, 어깨에 찍힌 표식과 화상을 각각 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','pike'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','far','batch','cancel','cut',
      'blocked','boss','later','immune','strong','missing','cleanMark','replaced','gone','expire','reset','clean','end','dead','veil'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('sabo',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'sabo',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('pike',D.WI.sabo,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='immune')for(const o of foes)o.fx={...o.fx,immune:{burn:1}};
      if(mode==='strong')for(const o of foes)o.st.mark={t:24,p:40,by:'other'};
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=(x,y)=>mode!=='off'&&(mode!=='far'||x===u.x&&y===u.y);v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.hook,parts=v.skfx.filter(p=>p.a===a);
      const taps=[],mark=[],burn=[],push=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'두 동작');
      check(a.plan.length===(big?13:8),'타격 수');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'첫 불손과 발밑');
      if(mode==='missing')foes.forEach((o,i)=>m.moveTo(o,i+1,1));

      for(let i=1;i<=58;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===7)u.dead=true;
        const dt=mode==='batch'&&i===1?2.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'){
          const late=ev.find(h=>h.t==='status'&&h.s==='burn');
          if(late)ev.push({...late});
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'한 타 시각');
            taps.push({hits:[],guards:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guards.push(h.id);
          if(h.t==='status'&&h.s==='burn'&&!burn.includes(h.id))burn.push(h.id);
          if(h.t==='knock'&&!h.pull&&(v.vu[h.id].tx!==h.x||v.vu[h.id].ty!==h.y))push.push(h.id);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong')mark.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        check(taps.length===a.taps.length&&taps.every((b,j)=>['hits','guards'].every(k=>b[k].join()===a.taps[j][k].map(o=>o.id||o).join())),'명중과 보호막');
        if(mode==='far'&&!a.end&&taps.length)check(layer(1)&&layer(1)!==first,'화면 밖을 향해 뻗는 손');
        if(!a.end)check(!a.mark.length&&!a.burn.length,'화상과 표식은 마지막에만');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&mode!=='batch')check((layer(1)===first)===v.calmN&&(!v.calmN||!v.shake),'불손 뻗기');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end===a.taps.at(-1),'마지막 타격');
        if(mode==='later')burn.shift();
        check(a.push.map(o=>o.id).join()===push.join()&&a.push.every(o=>Math.abs(o.dx)+Math.abs(o.dy)===16),'실제로 밀린 한 칸');
        if(!big||mode==='boss')check(!a.push.length,'밀리지 않음');
        check(burn.join()===a.burn.join()&&mark.join()===a.mark.join(),'실제 화상과 표식');
        for(const o of m.units){
          check(!!M.worn(v,v.vu[o.id],'cinder')===burn.includes(o.id),'발목');
          check(!!M.worn(v,v.vu[o.id],'seam')===mark.includes(o.id),'어깨');
        }
        if(mode==='full'){
          check(layer(0)&&layer(1)&&a.end.hits.length===3,'세 사람 '+a.end.hits.length);
          check(burn.length===3&&mark.length===3,'화상과 표식 수');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.35);check(x&&burst(.57)!==x,'떨어지는 용 비늘');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cut','cancel'].includes(mode);
      check(a.cut===cut&&a.taps.length===(cut?mode==='cut'?big?3:2:0:big?13:8),'전체 박자 '+a.taps.length);
      if(!cut)check(a.end.hits.length===(mode==='blocked'||mode==='missing'?0:duel?1:3),'끝 타격 '+a.end.hits.length);
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      if(burn.length||mark.length){
        const pal=m.byId[burn[0]||mark[0]],w=v.vu[pal.id];
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        const b=pal.st.burn,z=pal.st.mark,d=mode==='boss'?.5:1;
        if(b&&!duel)check(b.t===(big?8:6)*d&&b.p===(big?3:2),'화상 시간');
        if(!duel&&mode!=='strong')check(z.t===(big?10:8)*d&&z.p===(big?25:20),'표식 시간과 힘');
        pal.face=-side;w.hit=null;w.t=1;const idle=trace();w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷고 공격하고 맞을 때의 불씨와 표식');
        if(mode==='replaced'){pal.st.burn={...b};if(z)pal.st.mark={...z};}
        else if(mode==='expire'){b.t=0;if(z)z.t=0;}
        else if(mode==='gone')w.gone=true;
        else if(mode==='clean')pal.st={};
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='cleanMark'){
          delete pal.st.mark;check(trace()&&M.worn(v,w,'cinder')&&!w.seam,'화상만 남기기');delete pal.st.burn;
        }else{
          delete pal.st.burn;check(!!trace()===mark.includes(pal.id)&&!w.cinder,'표식만 남기기');delete pal.st.mark;
        }
        check(!trace(),'두 효과 종료');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='108,0,true','불손, 물기, 화상과 표식, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'sabo',[4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,21,24,28]);
};
