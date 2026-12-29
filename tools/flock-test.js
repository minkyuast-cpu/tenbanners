// 실제 타격과 치료에 맞춰, 공격이 낮아진 손목에만 족쇄가 남는다.
'use strict';
module.exports=async(page,shot,L,hero,beats,frames)=>{
  const result=await page.evaluate(({hero,beats})=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','batch','cancel','cut',
      'blocked','boss','later','replaced','gone','expire','reset','clean','end','dead','veil'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt(hero,big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:hero,wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('fly',D.WI[hero],key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      u.hp=Math.ceil(u.mhp*.6);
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
      const c=v.skLast[u.id],a=c.motionState,parts=v.skfx.filter(p=>p.a===a);
      const taps=[],marked=[],heals=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'두 동작');
      if(hero==='sera')check(Number.isFinite(a.heart.sd),'하트의 별 위치');
      check(a.plan.length===beats[+big],'타격 수');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'바닥과 공중');
      for(let i=1;i<=80;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===5)u.dead=true;
        const dt=mode==='batch'&&i===1?2.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'){
          const late=ev.find(h=>h.t==='buff'&&h.s==='atk');
          if(late){
            const o=m.byId[late.id];o.buffs.atk={...o.buffs.atk};
            ev.push({...late});
          }
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'한 타 시각');
            taps.push({hits:[],guards:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guards.push(h.id);
          if(h.t==='heal'&&h.v>0)heals.push(h.id);
          if(h.t==='buff'&&h.s==='atk'&&h.p<0&&!marked.includes(h.id))marked.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        check(taps.length===a.beats.length&&taps.every((b,j)=>['hits','guards'].every(k=>b[k].join()===a.beats[j][k].map(o=>o.id).join())),'명중과 보호막');
        check(heals.join()===a.heals.join(),'회복 대상');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&mode!=='batch')check((layer(1)===first)===v.calmN&&(!v.calmN||!v.shake),'준비 동작');
        if(i===7||i===31||i===44){layer(0);layer(1);}
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end===a.beats.at(-1),'마지막 타격');
        if(mode==='later')marked.shift();
        for(const o of m.units)check(!!M.worn(v,v.vu[o.id],'smudge')===marked.includes(o.id),'공격 약화 대상');
        if(mode==='full'){
          check(layer(0)&&layer(1)&&heals.includes(u.id)===big,'마지막 타격과 치유');
          check(a.end.hits.length===4&&marked.length===4,'네 사람');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.35);check(x&&burst(.57)!==x,'각성 끝동작');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cut','cancel'].includes(mode);
      check(a.cut===cut&&a.beats.length===(cut?mode==='cut'?1:0:beats[+big]),'전체 박자');
      if(!cut)check(a.end.hits.length===(mode==='blocked'?0:duel?1:4),'끝 타격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      if(marked.length){
        const pal=m.byId[marked[0]],w=v.vu[pal.id];
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        const b=pal.buffs.atk;check(b.t===(big?10:9)&&b.p===(mode==='boss'?(big?-12:-10):big?-25:-20),'공격 약화');
        pal.face=-side;w.hit=null;w.t=1;const idle=trace();w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷고 공격하고 맞을 때의 손목');
        if(mode==='replaced')pal.buffs.atk={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='clean')pal.buffs={};
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else delete pal.buffs.atk;
        check(!trace(),'공격 약화 끝');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  },{hero,beats});
  L.assert(result.join()==='88,0,true',hero+' 공격 약화, 치유, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,hero,frames);
};
