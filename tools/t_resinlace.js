// 첫 타 이후의 끈은 빈 칸이나 뒤늦게 들어온 적에게 옮아가지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save=D.newSave('한울','sha'),before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','auto','lite','calm','off','cancel','interrupt','batch','move','miss','shield','kill',
      'boss','immune','resist','strong','same','owner','expire','dead','hide','switch','zero','gone','clean','win','reset'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('hisoka',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let m,u,f,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'hisoka',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,hpk:6,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;f=side<0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(f,u.x+side*2,u.y);
      }else{
        const s=D.skillSample('sha',D.WI.hisoka,key,true);
        m=s.sim;u=m.byId[m.heroId];f=m.live('enemy')[0];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      u.face=side;u.gauge=u.uc=100;u.busy=0;u.cd={};u.mp=u.mmp=999;
      if(inherit)u.skills=[key];
      f.face=-side;f.gauge=100;f.hp=f.mhp=1e6;
      if(mode==='kill')f.hp=1;
      if(mode==='shield')f.buffs.shd={p:1e6,mx:1e6,t:40};
      if(mode==='immune')f.fx={immune:{mark:true}};
      if(mode==='boss')f.role='boss';
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='strong')f.st.mark={p:40,t:22,by:'other'};
      if(mode==='miss')m.moveTo(f,1,1);
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,key,null,!inherit),'시전');
      const actor=v.vu[u.id],w=v.vu[f.id],wear=()=>M.worn(v,w,'seam');
      function paint(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<px.length;j+=4)sum+=px[j]*(j%1597+1);
        return sum;
      }
      const art=a=>paint(()=>v.skfx.forEach(p=>{if(p.a===a)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const trace=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,92,76,'',pose,step,3));
      const cancelled=mode==='cancel'||mode==='interrupt';
      let seen=0,hits=0,loss=0,shield=0;
      for(let i=0;i<=54;i++){
        if(i===1&&mode==='cancel'||i===9&&mode==='interrupt')u.dead=true;
        if(i===8&&['move','miss'].includes(mode)){
          const a=v.skLast[u.id].resin,z=art(a);
          m.moveTo(f,...(mode==='move'?[1,1]:[5+side,4]));w.x=w.tx=f.x;w.y=w.ty=f.y;
          check((art(a)!==z)===(mode==='move'),'첫 타에 붙은 적만 추적');
        }
        const dt=i===0?(mode==='batch'?1.35:0):.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const ev=m.drain();
        if(mode==='same'&&ev.some(h=>h.id===f.id&&h.t==='status'&&h.s==='mark'))ev.push({t:'status',s:'mark',id:f.id});
        v.handle(ev);v.skFrame(dt);
        const c=v.skLast[u.id],a=c.resin;
        check(c.id===id&&a.big===big&&a.span===(big?1.272:1.076)&&D.SKFX[id].motion,'전용 동작과 박자');
        if(!i&&mode!=='batch'){
          check(!!art(a)===(mode!=='off')&&!wear(),'첫 패');
          u.veil=true;check(!art(a),'시전자 은신');u.veil=false;
        }
        for(const e of ev){
          if(e.t==='hit'&&e.type==='magic'&&e.by===u.id&&e.v>0)hits++;
          if(e.t==='shd'&&e.id===f.id&&e.v>0)shield++;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='ultPulse'||e.t==='beat'){
            const b=a.taps[seen++];check(e.qid===c.qid&&e.ids.join()===b.ids.join(),'타격 명단');
            check(e.last||e.at===a.plan[seen-1],'패가 닿은 순간');
            check(e.ids.includes(f.id)===(mode!=='miss'&&(mode!=='kill'||seen===1)),'첫 적 유지');
          }
        }
        check(seen===a.taps.length&&hits===a.taps.reduce((n,b)=>n+b.hits.length,0),'실제 명중 수');
        check(!wear()||a.end&&big,'마지막에만 매듭');
        if(i===6){
          const first=art(a),now=v.gclk;v.gclk+=.32;
          if(mode==='full'||mode==='calm')check(first&&(art(a)===first)===v.calmN,'패 뒤집기와 동작 줄이기');
          v.gclk=now;
        }
        if(a.cut)check(!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length&&!art(a),'끈 거두기');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'그림 예산');
      }
      const c=v.skLast[u.id],a=c.resin;
      check(a.cut===cancelled&&seen===(mode==='cancel'?0:mode==='interrupt'?1:big?4:2),'판정 횟수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!art(a),'마무리');
      if(!cancelled)check(a.end===a.last&&a.end.loss===loss&&loss>0,'행동력 감소');
      if(mode==='shield')check(shield===seen&&a.taps.every(b=>b.blocked&&!b.hits.includes(f.id)),'막은 타격');
      const marked=big&&!cancelled&&!['same','strong','immune','miss','kill'].includes(mode);
      check(marked===!!wear()&&marked===a.marked.includes(f.id),'실제 표식');
      if(marked){
        const state=f.st.mark;
        check(state&&state.p===20&&state.t===(mode==='boss'?4:mode==='resist'?5.2:8),'표식 시간');
        if(['full','duel','live','auto','lite','calm'].includes(mode)){
          const sig=[trace(),trace(1),trace(2)];
          f.busy=0;f.gauge=100;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'공격');w.lunge.t=.5;sig.push(trace(0,'atk'));
          w.lunge=null;m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.5;sig.push(trace(0,'hit'));
          check(sig.every(Boolean)&&new Set(sig).size===(v.calmN?1:5),'걸음과 평타, 피격');
        }
        if(mode==='owner')state.by='other';
        else if(mode==='switch')f.st.mark={...state};
        else if(mode==='zero')state.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='win')m.result='win';
        else if(mode==='hide'){f.veil=true;check(!trace(),'은신');f.veil=false;check(trace(),'다시 나타남');delete f.st.mark;}
        else if(mode==='expire'){
          m.units.forEach(o=>{o.busy=1e6;});
          for(let j=0;j<170;j++){m.tick(.05);m.drain();check(!!wear()===!!f.st.mark,'같이 만료');}
        }else delete f.st.mark;
        check(!trace()&&!w.seam,'풀린 매듭');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='120,0,0,true','끈과 천의 박자, 표식, 계승, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'hisoka',[3,6,8,11,14,16,18,20,22,25],(t,labels)=>{
    if(t===18)L.assert(labels.join()==='5명 · 2타씩,5명 · 4타씩 · 5명 표식','마지막 당김과 표식');
  });
};
