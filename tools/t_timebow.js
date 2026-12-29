// 네 줄을 켜는 순서와 실제로 찬 게이지, 남아 있는 표식과 활, 시간 이동을 함께 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('가을','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','far','batch','cancel','cut','blocked','boss',
      'later','immune','strong','missing','resist','replaced','gone','expire','reset','clean','end','dead','veil','sealed','partial','cap','source','cross'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('douner',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec={...D.arenaSpec(save,'h'),ult:id,wiShow:'douner',wiShowA:big};
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('fly',D.WI.douner,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='immune')foes.forEach(o=>o.fx={...o.fx,immune:{mark:1}});
      if(mode==='strong')foes.forEach(o=>o.st.mark={t:24,p:40,by:'other'});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      m.units.forEach(o=>{o.face=o.side===u.side?side:-side;o.gauge=mode==='cap'?100:mode==='partial'?94:20;});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=(x,y)=>mode!=='off'&&(mode!=='far'||x===u.x&&y===u.y);v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.timebow,parts=v.skfx.filter(p=>p.a===a),taps=[],mark=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&D.SKFX[id].guest==='douner','기술 동작');
      check(a.plan.length===(big?4:1)&&a.plan.at(-1)===(big?.684:.09),'활을 켜는 박자');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===(big&&!!first),'바이올린과 각성 시계');
      if(mode==='missing')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='sealed')m.pass=()=>false;
      for(let i=1;i<=42;i++){
        if(mode==='cancel'&&i===1||big&&mode==='cut'&&i===5)u.dead=true;
        const dt=mode==='batch'&&i===1?.8:.05,w=v.vu[u.id],x=w.x,y=w.y;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain(),jump=ev.find(h=>h.t==='blink'&&h.id===u.id);
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'박자');
            taps.push({hits:[],guards:[],gains:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guards.push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)taps.at(-1).gains.push([h.id,h.v]);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong'&&mode!=='later')mark.push(h.id);
        }
        if(mode==='later'&&ev.some(e=>e.last))foes.forEach(o=>ev.push({t:'status',s:'mark',id:o.id}));
        if(mode==='cross'&&ev.some(e=>e.last)){
          const n=ev.findIndex(e=>e.last)+1;
          ev.splice(n,0,{t:'gauge',id:u.id,by:foes[0].id,v:12});
          ev.push({t:'gauge',id:u.id,by:u.id,v:12});
        }
        v.handle(ev);v.skFrame(dt);
        check(a.taps.length===taps.length&&taps.every((b,j)=>b.gains.join()===a.taps[j].gains.map(o=>[o.id,o.n]).join()&&
          ['hits','guards'].every(k=>b[k].join()===a.taps[j][k].map(o=>o.id).join())),'명중, 막힘과 게이지');
        if(!a.end)check(!a.jump&&!a.mark.length,'마지막에만 이동과 표식');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&!taps.length)check((layer(1)===first)===v.calmN,'활을 긋는 손');
        if(!ev.some(e=>e.qid===c.qid&&e.last))continue;
        check(!!jump===!!a.jump&&a.end===a.taps.at(-1),'순간 이동 판정');
        if(jump)check([a.end.x,a.end.y,a.jump.x,a.jump.y].join()===[x*16+8,y*16+8,jump.x*16+8,jump.y*16+8].join(),'실제 출발지와 도착지');
        check(mark.join()===a.mark.join()&&foes.every(o=>!!M.worn(v,v.vu[o.id],'seam')===mark.includes(o.id)),'표식 소유자');
        if(mode==='full'){
          check(layer(0)&&layer(1)&&!!jump===big&&mark.length===4,'네 사람과 이동');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const z=burst(.24);check(z&&burst(.58)!==z,'도착점으로 감기는 시곗바늘');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=mode==='cancel'||big&&mode==='cut';
      check(a.cut===cut&&a.taps.length===(cut?mode==='cancel'?0:2:big?4:1),'끝 박자');
      if(!cut)check(a.end.hits.length===(['blocked','missing'].includes(mode)?0:duel?1:4),'끝 타격');
      if(['full','partial','cap'].includes(mode)){
        check(a.end.gains.length===(mode==='cap'?0:2),'게이지가 찬 사람');
        check(a.end.gains.every(q=>q.n===(mode==='partial'?6:big?30:20)),'실제로 찬 양');
      }
      if(mode==='sealed')check(!a.jump,'이동할 자리 없음');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      const caster=v.vu[u.id],wear=()=>M.worn(v,caster);
      check(!!wear()===!!mark.length,'활을 드는 조건');
      if(mark.length){
        const pal=m.byId[mark[0]],w=v.vu[pal.id],z=pal.st.mark;
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        const d=mode==='boss'?.5:mode==='resist'?.65:1;
        if(!duel)check(Math.abs(z.t-(big?12:10)*d)<.001&&z.p===(big?30:25),'남은 표식의 시간과 힘');
        pal.face=-side;w.hit=null;const idle=trace(),left=trace('',1),right=trace('',2);
        z.t/=2;check(trace()!==idle,'흐르는 모래');z.t*=2;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        pal.face=-side;w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        pal.face=-side;w.hit.t=.5;
        check(idle&&new Set([idle,left,right,atk,trace('hit')]).size===(v.calmN?1:5),'걷고 공격하고 맞는 모래시계');
        const dress=(pose='',step=0)=>paint(()=>{
          const cloth=wear();
          if(cloth)for(const front of [false,true])M.dress(g,cloth,caster,v,84,72,front,'',pose,step,3);
        });
        u.face=side;caster.hit=caster.lunge=null;
        const waiting=dress(),stride=dress('',1),other=dress('',2);
        u.busy=0;u.gauge=100;m.attack(u,pal);v.handle(m.drain());check(caster.lunge,'시전자 평타');
        u.face=side;caster.lunge.t=.5;const swing=dress('atk');caster.lunge=null;
        m.hurt(u,3,pal,{type:'phys'});v.handle(m.drain());check(caster.hit,'시전자 피격');
        u.face=side;caster.hit.t=.5;
        check(waiting&&new Set([waiting,stride,other,swing,dress('hit')]).size===(v.calmN?1:5),'평타, 걸음과 피격에 맞춰 움직이는 활과 바이올린');
        if(mode==='source'){u.dead=true;check(trace()&&!dress(),'시전자가 먼저 쓰러짐');}
        if(mode==='replaced')pal.st.mark={...z};
        else if(mode==='expire')z.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else pal.st={};
        check(!trace(),'표식 해제');
        if(mode==='clean'&&mark.length>1)check(dress(),'마지막 표식까지 유지');
        foes.forEach(o=>delete o.st.mark);
        check(!dress(),'활 해제');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='128,0,true','도우너 시간 이동과 모래시계, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'douner',[5,6,7,8,9,10,11,12,13,14,16,18,23],(n,labels)=>{
    if(n===23)L.assert(labels[0]==='4명 명중 · 4명 표식'&&labels[1]==='4명 · 4타씩 · 4명 표식','도감 표식 '+labels);
  });
};
