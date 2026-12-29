// 서로 다른 손의 쌍칼, 마지막에 건 매듭, 실제로 찬 게이지와 옮겨 간 자리.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','batch','cancel','cut','blocked','boss',
      'later','immune','strong','resist','replaced','gone','expire','reset','clean','end','dead','veil','capped','sealed','partial','source'];
    const images=[new Set(),new Set(),new Set()];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('mikasa',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'mikasa',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('fly',D.WI.mikasa,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='immune')for(const o of foes)o.fx={...o.fx,immune:{mark:1}};
      if(mode==='strong')for(const o of foes)o.st.mark={t:24,p:40,by:'other'};
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      m.live(u.side).forEach(o=>o.gauge=mode==='capped'?100:mode==='partial'?96:7);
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
      const c=v.skLast[u.id],a=c.stitch,parts=v.skfx.filter(p=>p.a===a),caster=v.vu[u.id];
      const taps=[],mark=[],gifts=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'두 동작');
      check(a.plan.length===(big?20:8),'타격 수');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1),pair=mode==='full'&&side===1;
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'칼을 뽑는 손과 발밑');
      if(pair)images[0].add(first);
      if(mode==='sealed')m.pass=()=>false;
      for(let i=1;i<=50;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===6)u.dead=true;
        const dt=mode==='batch'&&i===1?1.85:.05,x=caster.x,y=caster.y;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain(),jump=ev.find(h=>h.t==='blink'&&h.id===u.id);
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'박자');
            taps.push({hits:[],blocks:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).blocks.push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)gifts.push([h.id,h.v]);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong'&&mode!=='later')mark.push(h.id);
        }
        if(mode==='later'&&ev.some(e=>e.last))foes.forEach(o=>ev.push({t:'status',s:'mark',id:o.id}));
        v.handle(ev);v.skFrame(dt);
        check(a.taps.length===taps.length&&taps.every((b,j)=>['hits','blocks'].every(k=>
          b[k].join()===a.taps[j][k].map(o=>o.id).join())),'명중과 막힘');
        if(!a.end)check(!a.jump&&!a.mark.length&&!a.gifts.length&&!M.worn(v,caster),'마지막에만 끈과 표식');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!caster.cast&&!caster.skp&&!a.end,'중단');
        if(i===5&&pair){const cut=layer(1);check(cut&&cut!==first,'두 칼 휘두르기');images[1].add(cut);}
        if(mode==='still'&&i===6){
          const prev=layer(1);v.gclk+=.017;check(layer(1)===prev&&!v.shake&&!caster.skp,'동작 줄이기');v.gclk-=.017;
        }
        if(!ev.some(e=>e.qid===c.qid&&e.last))continue;
        check(!!jump===!!a.jump&&a.end===a.taps.at(-1),'순간 이동 판정');
        if(jump)check([a.jump.x,a.jump.y,a.jump.tx,a.jump.ty].join()===[x*16+8,y*16+8,jump.x*16+8,jump.y*16+8].join(),'실제 이동');
        check(mark.join()===a.mark.join()&&foes.every(o=>!!M.worn(v,v.vu[o.id],'seam')===mark.includes(o.id)),'표식 귀속');
        check(gifts.join()===a.gifts.map(q=>[q.id,q.n]).join(),'실제 게이지');
        if(mode==='full'){
          check(layer(0)&&layer(1)&&!!jump===big&&mark.length===4,'네 적과 착지 '+[layer(0),layer(1),!!jump,big,mark.length]);
          if(pair)images[2].add(layer(1));
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,1);p.t=old;});
            const z=burst(.24);check(z&&burst(.58)!==z,'두 날을 돌려 받기');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cancel','cut'].includes(mode);
      check(a.cut===cut&&a.taps.length===(cut?mode==='cancel'?0:big?8:1:big?20:8),'끝 박자 '+a.taps.length);
      if(!cut)check(a.end.hits.length===(mode==='blocked'?0:duel?1:4),'끝 타격');
      if(['partial','capped','full'].includes(mode)){
        const got=a.gifts.filter(q=>q.id!==u.id);
        check(got.length===(mode==='capped'?0:2)&&got.every(q=>q.n===(mode==='partial'?4:big?30:20)),'동료 둘이 받은 양 '+JSON.stringify(got));
      }
      if(mode==='sealed')check(!a.jump,'이동할 자리 없음');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      const wear=()=>M.worn(v,caster);
      check(!!wear()===!!mark.length,'두 칼을 드는 조건');
      if(mark.length){
        const pal=m.byId[mark[0]],w=v.vu[pal.id],z=pal.st.mark;
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        const d=mode==='boss'?.5:mode==='resist'?.65:1;
        if(!duel)check(Math.abs(z.t-(big?12:10)*d)<.001&&z.p===(big?30:25),'남은 표식의 시간과 힘');
        const dress=(pose='',step=0)=>paint(()=>{
          const cloth=wear();
          if(cloth)for(const front of [false,true])M.dress(g,cloth,caster,v,84,72,front,'',pose,step,3);
        });
        function move(view,target,draw,sign){
          const actor=view.u;actor.face=sign;view.hit=view.lunge=null;
          const colors=new Set([draw(),draw('',1),draw('',2)]);
          actor.busy=0;actor.gauge=100;m.attack(actor,target);v.handle(m.drain());check(view.lunge,'평타');
          actor.face=sign;view.lunge.t=.5;colors.add(draw('atk'));view.lunge=null;
          delete actor.buffs.shd;m.hurt(actor,3,target,{type:'phys'});v.handle(m.drain());check(view.hit,'피격');
          actor.face=sign;view.hit.t=.5;colors.add(draw('hit'));
          check(!colors.has(0)&&colors.size===(v.calmN?1:5),'걸음, 휘두르기와 피격');
        }
        move(w,u,trace,-side);move(caster,pal,dress,side);
        if(mode==='source'){u.dead=true;check(trace()&&!dress(),'시전자가 쓰러져도 상대의 표식은 남는다');}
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
        check(!dress(),'두 칼 해제');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before,images.every(s=>s.size===2)];
  });
  L.assert(result.join()==='116,0,true,true','쌍칼과 표식, 이동, 게이지, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'mikasa',[5,6,8,10,11,12,14,16,18,21,24],(n,labels)=>{
    if(n===24)L.assert(labels[0]==='4명 · 8타씩 · 4명 표식'&&labels[1]==='4명 · 20타씩 · 4명 표식','도감 표식 '+labels);
  });
};
