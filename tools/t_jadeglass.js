// 실제 세 번과 일곱 번을 한꺼번에 처리해도 유리가 한 조각씩만 들어간다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    D.G.save=D.newSave('한울','sha');
    const save=JSON.stringify(D.G.save);
    const modes=['full','inherit','duel','live','lite','auto','calm','off','cancel','interrupt','batch','move','resist','partial','strong','kill','break','dim','owner',
      'boss','immune','empty','healthy','shield','clean','same','switch','zero','gone','dead','win','reset','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('beida',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,f,cast,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(D.G.save,'h'),{ult:id,wiShow:'beida',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,hpk:6,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;f=side<0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(f,u.x+side*3,u.y);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,f,!inherit);
      }else{
        const r=D.skillSample('sha',D.WI.beida,key,true);
        m=r.sim;u=m.byId[m.heroId];f=m.live('enemy')[0];cast=r.cast;rows=r.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      u.face=side;u.hp=mode==='healthy'?u.mhp:Math.ceil(u.mhp*.42);
      f.face=-side;f.gauge=mode==='empty'?0:100;f.mhp=f.hp=100000;
      if(mode==='kill')f.hp=1;
      if(mode==='immune')f.fx={immune:{slow:true}};
      if(mode==='boss')f.role='boss';
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='strong'){
        if(big)f.buffs.atk={p:-55,t:20};else f.st.slow={p:1,t:20,acc:0};
      }
      if(mode==='partial')f.buffs.shd={t:20,p:175,mx:175};
      if(mode==='shield')f.buffs.shd={t:20,p:50000,mx:50000};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'||mode==='dim'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(cast(),'시전');
      const first=m.drain(),actor=v.vu[u.id],w=v.vu[f.id],table=big?'buffs':'st',prop=big?'atk':'slow',slot=big?'smudge':'snare';
      const wear=()=>M.worn(v,w,slot);
      if(mode!=='batch')v.handle(first);
      const dt=mode==='batch'?1.3:.05;
      function paint(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<data.length;j+=4)sum+=data[j]*(j%1597+1);
        return sum;
      }
      const art=a=>paint(()=>{for(const p of v.skfx)if(p.a===a)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      let beats=0,start,landed=0,blocked=0,healed=0;
      const cancelled=['cancel','interrupt','kill'].includes(mode),countHits=big?7:3;
      for(let i=1;i<=(mode==='batch'?16:62);i++){
        if(i===2&&mode==='cancel')f.dead=true;
        if(i===9&&mode==='interrupt')u.dead=true;
        if(i===12&&mode==='break'){f.buffs.shd={t:20,p:50000,mx:50000};}
        if(i===5&&mode==='move'){m.moveTo(f,f.x,f.y-1);w.y=f.y;}
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=(i===1&&mode==='batch'?first:[]).concat(m.drain()),last=events.find(e=>e.last);
        if(last&&mode==='clean'){delete f[table][prop];events.push({t:'cleanse',id:f.id});}
        if(last&&mode==='same'){
          const old=f[table][prop];f[table][prop]={...old};
          events.push({t:big?'buff':'status',s:prop,id:f.id,p:old.p});
        }
        v.handle(events);v.skFrame(dt);
        const c=v.skLast[u.id],a=c.motionState;
        if(i===1){
          check(c.id===id&&a===c.jadeglass&&a.big===big&&a.s===side&&a.target===f.id&&D.SKFX[id].motion,'지팡이와 상대');
          check(a.plan.length===countHits&&c.S.tempo.count===countHits&&Math.round(a.plan[countHits-1]*1000)===(big?626:598),'시각과 연타 수');
          check(!X.KINDS.beida_bolt&&!X.KINDS.beida_skull&&!X.KINDS.beida_shards&&!X.KINDS.beida_cloak&&!X.KINDS.wi_guest_beida,'옛 그림 제거');
          start=art(a);check(!!start===(mode!=='off'),'초록 장막');
        }
        if(i===3&&start&&!cancelled&&mode!=='batch')check((art(a)===start)===v.calmN,'동작 줄이기');
        if(!a.end)check(!wear(),'미리 남은 자국');
        if(a.cut&&i===(mode==='cancel'?2:9)){
          u.dead=false;
          check(!a.end&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length&&!art(a),'중단');
          check((!a.taps.length)===(mode==='cancel'),'준비 또는 연타 중단');
        }
        for(const e of events){
          if(e.t==='hit'&&e.id===f.id&&e.by===u.id&&e.v>0)landed++;
          if(e.t==='shd'&&e.id===f.id&&e.v>0)blocked++;
          if(e.t==='heal'&&e.id===u.id&&!e.drain&&big)healed+=e.v;
          if((e.t==='ultPulse'||e.t==='beat')&&e.qid===c.qid){
            check(e.ids.join()===String(f.id),'한 명에게 닿은 조각');
            check(e.last||e.at===a.plan[beats],'유리가 닿는 시각');beats++;
          }
        }
        check(a.taps.length===beats&&landed===a.taps.filter(q=>q.hit).length&&blocked===a.taps.filter(q=>q.block).length&&a.heal===healed,'타격, 방패와 흡수 '+[beats,landed,blocked,healed]);
        if(mode==='full'&&i===6){
          const before=art(a);check(before,'발사');w.x+=1;check(art(a)!==before,'이동하는 적 추적');w.x-=1;
          u.veil=true;check(!art(a),'숨은 시전자');u.veil=false;
        }
        if(mode==='calm'&&i===24){
          const still=art(a),now=v.gclk;
          v.gclk+=.15;check(still&&still===art(a)&&!v.shake,'동작 줄이기와 해골');v.gclk=now;
        }
        if(mode==='full'&&i===24){
          const mist=art(a);check(mist,'유리 해골');f.veil=true;check(art(a)!==mist,'숨은 표적');f.veil=false;
          const before=v.gclk;v.gclk+=.28;check(art(a)!==mist,'턱이 움직임');v.gclk=before;
        }
        if(!last)continue;
        const b=a.end,loss=events.find(h=>h.t==='gauge'&&h.id===f.id&&h.by===u.id);
        check(b&&b===a.taps[countHits-1]&&b.loss===-(loss?.v||0),'마지막 조각과 기운');
        if(mode==='full'||mode==='batch')check(landed===countHits&&!!healed===big,'연타와 흡수');
        if(!duel)check(b.loss===(mode==='empty'?0:(big?80:60)/(mode==='boss'?2:1)),'실제 기운 감소');
        if(mode==='shield'||mode==='break'){
          check(!b.hit&&b.block>0,'막은 타격');
          if(mode==='break')check(landed&&blocked,'마지막 유리만 막기');
        }
        if(mode==='healthy')check(!healed,'체력이 가득 참');
        if(['full','healthy','shield'].includes(mode)&&big){
          const p=v.scenes[0],old=p.t,tail=t=>paint(()=>{p.t=p.before+t*p.span;M.draw(v,g,1);p.t=old;});
          const one=tail(.2);check(one&&one!==tail(.6),'깨지는 유리와 되돌아오는 기운');
          const tag=w.smudge;w.smudge=null;
          check(!!tail(.4)===!!healed,'회복이 있어야 돌아오는 빛');w.smudge=tag;
          f.veil=true;check(!tail(.2),'숨은 상대');f.veil=false;
          u.dead=true;check(!art(a)&&!tail(.2)&&wear(),'쓰러져도 이미 건 약화 유지');u.dead=false;
          for(const k of ['lite','lowFx','calmN']){v[k]=true;check(!tail(.2),'절약');v[k]=false;}
        }
      }
      count++;
      const c=v.skLast[u.id],a=c.motionState;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'장막과 해골 걷기');
      if(mode==='kill')check(f.dead&&beats===1&&landed===1&&!a.end&&!wear(),'첫 조각에 쓰러진 적');
      check((beats===countHits)===!cancelled&&a.cut===cancelled,'판정 수');
      const marked=!cancelled&&!['same','clean'].includes(mode)&&(big||!['immune','strong'].includes(mode));
      check(!!wear()===marked&&!w[big?'snare':'smudge']&&m.units.every(o=>o===f||!v.vu[o.id][slot]),'오직 실제 상대만');
      if(!marked)continue;
      const state=f[table][prop];
      if(!duel)check(state.p===(big?mode==='boss'?-15:-30:0)&&state.t===(big?10:mode==='boss'?4:mode==='resist'?5.2:8),'약화와 시간');
      w.lunge=w.hit=null;
      const trace=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,92,76,'',pose,step,3));
      if(['full','duel','live','auto','lite','calm','move'].includes(mode)){
        const sig=[trace(),trace(1),trace(2)];
        f.gauge=100;f.busy=0;
        if(mode==='move'){
          check(m.step(f,f.y*m.w+f.x-side),'실제 이동');v.handle(m.drain());check(!w.t&&wear(),'이동 유지');
        }
        f.busy=0;f.gauge=100;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;sig.push(trace(0,'atk'));
        w.lunge=null;m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.5;sig.push(trace(0,'hit'));
        check(sig.every(Boolean)&&new Set(sig).size===(v.calmN?1:5),'걸음과 공격, 피격');
        f.veil=true;check(!trace(),'숨기');f.veil=false;check(trace(),'다시 나타나기');
      }
      if(mode==='owner')state.by='다른 사람';
      else if(mode==='switch')f[table][prop]={...state};
      else if(mode==='zero')state.t=0;
      else if(mode==='gone')w.gone=true;
      else if(mode==='dead')f.dead=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='win')m.result='win';
      else if(mode==='expire'){
        m.units.forEach(o=>{o.busy=1e6;});
        for(let j=0;j<210;j++){m.tick(.05);m.drain();check(!!wear()===!!f[table][prop],'상태와 함께 만료');}
      }else delete f[table][prop];
      check(!trace()&&!w[slot],'풀린 자국');
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===save];
  });
  L.assert(report.join()==='132,0,0,true','세 번과 일곱 번, 기운, 걸음과 공격, 전당과 계승 '+report);
  await require('./skill-replay')(page,shot,L,'beida',[3,5,7,9,11,14,17,21,28],(mark,labels)=>{
    if(mark===28)L.assert(labels.join()==='3연타 · 1명 둔화,7연타 · 1명 공격 약화','연타와 약화');
  });
};
