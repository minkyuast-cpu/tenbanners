// 한 타를 모으는 동안의 펜과, 그 뒤에도 실제로 느려진 발과 공격이 약해진 손을 따로 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    D.G.save=D.newSave('한울','sha');
    const save=JSON.stringify(D.G.save);
    const modes=['full','inherit','duel','live','lite','auto','calm','off','cancel','batch','move',
      'boss','immune','empty','healthy','shield','clean','same','switch','zero','gone','dead','win','reset','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('light',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,f,cast,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(D.G.save,'h'),{ult:id,wiShow:'light',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,hpk:6,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;f=side<0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(f,u.x+side*3,u.y);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,f,!inherit);
      }else{
        const r=D.skillSample('sha',D.WI.light,key,true);
        m=r.sim;u=m.byId[m.heroId];f=m.live('enemy')[0];cast=r.cast;rows=r.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      u.face=side;u.hp=mode==='healthy'?u.mhp:Math.ceil(u.mhp*.42);
      f.face=-side;f.gauge=mode==='empty'?0:100;f.mhp=f.hp=100000;
      if(mode==='immune')f.fx={immune:{slow:true}};
      if(mode==='boss')f.role='boss';
      if(mode==='shield')f.buffs.shd={t:20,p:50000,mx:50000};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;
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
      let beats=0,start;
      for(let i=1;i<=(mode==='batch'?16:62);i++){
        if(i===4&&mode==='cancel')f.dead=true;
        if(i===4&&mode==='move'){m.moveTo(f,f.x,f.y-1);w.y=f.y;}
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
          check(c.id===id&&a.big===big&&a.s===side&&a.target===f.id&&D.SKFX[id].motion,'공책의 방향과 상대');
          check(a.span===(big?1.19:.71)&&c.S.tempo.count===1,'한 번 모으기');
          start=art(a);check(!!start===(mode!=='off'),'공책');
        }
        if(i===3&&start&&mode!=='batch')check((art(a)===start)===v.calmN,'멈춘 펜');
        if(!a.end)check(!wear(),'미리 남은 자국');
        if(a.cut&&i===4)check(!a.end&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length&&!art(a),'중단');
        if(!last)continue;
        beats++;
        const b=a.end,hit=events.find(h=>h.t==='hit'&&h.id===f.id&&h.by===u.id);
        const heal=events.find(h=>h.t==='heal'&&h.id===u.id&&!h.drain),loss=events.find(h=>h.t==='gauge'&&h.id===f.id&&h.by===u.id);
        check(b&&b.hit===(hit?.v||0)&&b.heal===(heal?.v||0)&&b.drain===-(loss?.v||0),'피해, 회복과 기운');
        if(!duel)check(b.drain===(mode==='empty'?0:(big?80:60)/(mode==='boss'?2:1)),'실제 기운 감소');
        if(mode==='shield')check(!b.hit&&b.block>0,'막은 타격');
        if(mode==='healthy')check(!b.heal,'체력이 가득 참');
        if(mode==='full'&&big){
          check(b.heal>0,'실제 회복');
          const p=v.scenes[0],old=p.t,tail=t=>paint(()=>{p.t=p.before+t*p.span;M.draw(v,g,1);p.t=old;});
          const one=tail(.2);check(one&&one!==tail(.6),'접힌 종이와 되돌아오는 기운');
          f.veil=true;check(!tail(.2),'숨은 상대');f.veil=false;
          u.dead=true;check(!art(a)&&!tail(.2)&&wear(),'쓰러져도 이미 건 약화 유지');u.dead=false;
          for(const k of ['lite','lowFx','calmN']){v[k]=true;check(!tail(.2),'절약');v[k]=false;}
        }
      }
      count++;
      const c=v.skLast[u.id],a=c.motionState;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'공책 닫기');
      check(beats===+(mode!=='cancel')&&a.cut===(mode==='cancel'),'판정 수');
      const marked=!['cancel','same','clean'].includes(mode)&&(big||mode!=='immune');
      check(!!wear()===marked&&!w[big?'snare':'smudge']&&m.units.every(o=>o===f||!v.vu[o.id][slot]),'오직 실제 상대만');
      if(!marked)continue;
      const state=f[table][prop];
      if(!duel)check(state.p===(big?mode==='boss'?-15:-30:0)&&state.t===(big?10:mode==='boss'?4:8),'약화와 시간');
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
      if(mode==='switch')f[table][prop]={...state};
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
  L.assert(report.join()==='100,0,0,true','공책과 기운, 걸음과 공격, 전당과 계승 '+report);
  await require('./skill-replay')(page,shot,L,'light',[5,8,11,13,16,18,21,24,32],(mark,labels)=>{
    if(mark===32)L.assert(labels.join()==='1명 명중 · 1명 둔화,1명 명중 · 1명 공격 약화','한 번 쓰고 약화');
  });
};
