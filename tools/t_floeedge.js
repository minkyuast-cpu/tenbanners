// 한 사람만 베고 뒤에 선 적까지 미는 검기. 판정 시각, 발자국, 칼과 갑옷의 틈을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('겨울','inf'),before=JSON.stringify(save),v=new D.View(cv);
    const modes=['full','inherit','calm','auto','lite','off','batch','early','late','veil','dead','clear',
      'recast','replace','expire','over','reset','empty','shield','boss','wall','vertical','low','turn'];
    let n=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of modes){
      const base=D.wiUlt('mihawk',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const sample=D.skillSample('inf',D.WI.mihawk,key,true),m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(face<0){
        m.units.forEach(z=>m.unplace(z));
        m.units.forEach(z=>{z.x=m.w-1-z.x;z.side=z.side==='ally'?'enemy':'ally';m.place(z);});
      }
      if(mode==='wall'){
        foes.forEach((z,j)=>m.moveTo(z,j+1,1));
        m.moveTo(u,face>0?m.w-2:1,4);m.moveTo(f,u.x+face,4);
      }
      if(mode==='vertical')m.moveTo(f,u.x,u.y-1);
      if(mode==='boss')f.role='boss';
      if(mode==='shield')f.buffs.shd={p:1e6,t:12};
      f.face=-face;f.hp=f.mhp=1e6;f.gauge=mode==='low'?7:mode==='empty'?0:100;
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=face;u.cd={};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:72,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='auto';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      v.calmN=mode==='calm';m.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));
      const w=v.vu[u.id],z=v.vu[f.id],wear=()=>M.worn(v,w),cut=()=>M.worn(v,z,'splinter');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,f,true),'첫 시전');
      const pos=new Map(m.units.map(o=>[o.id,[o.x,o.y]]));
      let a,c,fx,opening,beats=0,drain=0,knocks=0,hits=[],steps=[];
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const cancel=mode==='early'||mode==='late';
      for(let i=0;i<=80;i++){
        if(cancel&&i===(mode==='early'?1:big?26:14))u.dead=true;
        const dt=mode==='batch'&&i===1?1.7:.05;
        if(i){m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();}
        const ev=m.drain();
        for(const h of ev){
          if(h.t==='beat'||h.t==='ultPulse')beats++;
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.push([h.id,h.v]);
          if(h.t==='knock'){
            knocks++;
            const [x,y]=pos.get(h.id);pos.set(h.id,[h.x,h.y]);
            if(x!==h.x||y!==h.y)steps.push([h.id,(h.x-x)*16,(h.y-y)*16]);
          }
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)drain-=h.v;
        }
        if(mode==='recast'){
          const h=ev.find(h=>h.t==='buff'&&h.s==='def');if(h)ev.push({...h});
        }
        v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          c=v.skLast[u.id];a=c.motionState;fx=v.skfx.filter(p=>p.a===a);
          check(c.id===base&&D.SKFX[base].motion&&a.big===big,'등록');
          check(fx.length===(mode==='off'?0:v.calmN?1:2),'그림 수');
          opening=draw(1);check(!!opening===(mode!=='off'),'첫 그림');
          u.veil=true;check(!draw(1),'은신');u.veil=false;
        }
        check(a.taps.length===beats&&hits.join()===a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit]).join(),'타격 순서');
        check(steps.join()===a.taps.flatMap(b=>b.push.map(p=>[p.id,p.dx,p.dy])).join(),'밀린 순서');
        if(i===1&&!cancel&&opening&&mode!=='batch')check((opening===draw(1))===v.calmN,'준비 동작');
        if(!a.end)check(!wear()&&!cut(),'방어 감소 전');
        if(a.cut)check(!draw(0)&&!draw(1)&&!a.end&&!v.scenes.length&&!w.cast&&!w.skp&&!v.ultDim,'중단');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&(mode==='batch'||m.t>=a.plan.at(-1)&&m.t<a.plan.at(-1)+.051),'마지막 박자');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'){
          check(draw(1)&&draw(0),'칼날과 균열');
          f.veil=true;check(!draw(0),'숨은 적');f.veil=false;
          if(big){
            const p=v.scenes[0],old=p.t;
            const tail=t=>pixels(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            check(tail(.24)&&tail(.24)!==tail(.62),'갈라진 빙산');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'파편 절약');v[k]=false;}
          }
        }
      }
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      n++;if(cancel)continue;
      check(beats===(big?9:5)&&hits.length===(mode==='shield'?0:beats),'실제 타수');
      check(a.end.drain===drain&&drain===(!big||mode==='empty'?0:mode==='low'?7:mode==='boss'?15:30),'게이지');
      if(mode==='full'){
        check(steps.length===(big?10:4)&&new Set(steps.map(p=>p[0])).size===2&&hits.every(h=>h[0]===f.id),'뒤에 선 적');
        check(foes.slice(1).every(o=>!M.worn(v,v.vu[o.id],'splinter')),'두 번째 갑옷');
      }
      if(['boss','wall'].includes(mode))check(!steps.length,'밀리지 않는 적');
      if(mode==='wall')check(knocks===(big?5:2),'벽 앞에서도 밀기 시도');
      if(mode==='recast'){check(!wear()&&!cut(),'같은 순간 다른 기술로 교체');continue;}
      const sign=f.buffs.def;
      check(wear()&&cut()&&a.life===sign.t&&sign.t===(big?10:8)&&sign.p===Math.round((big?-30:-25)/(mode==='boss'?2:1)),'약화 수치');
      for(const t of [w,z]){
        const art=(pose='',step=0)=>pixels(()=>{const r=t===w?wear():cut();if(r)M.dress(g,r,t,v,88,72,true,'',pose,step,3);});
        t.hit=t.lunge=null;t.t=.5;const idle=art(),left=art('',1),right=art('',2);
        t.u.busy=0;t.u.gauge=100;m.attack(t.u,t===w?f:u);v.handle(m.drain());check(t.lunge,'평타');
        t.lunge.t=.5;const attack=art('atk');t.lunge=null;
        delete t.u.buffs.shd;m.hurt(t.u,3,t===w?f:u,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
        t.hit.t=.5;const hit=art('hit');t.hit=null;
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격');
        t.u.veil=true;check(!art(),'은신');t.u.veil=false;check(art()===idle,'재등장');
      }
      if(mode==='expire'){
        m.units.forEach(q=>q.busy=1e5);
        for(let j=0;j<220;j++){
          m.tick(.05);m.drain();check(!!wear()===!!f.buffs.def&&!!cut()===!!f.buffs.def,'방어가 돌아올 때');
        }
        check(!f.buffs.def,'만료');
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='dead')f.dead=true;
      else if(mode==='veil'){f.veil=true;delete f.buffs.def;}
      else if(mode==='turn'){u.dead=true;check(!wear()&&cut(),'시전자가 먼저 쓰러짐');delete f.buffs.def;}
      else if(mode==='replace')f.buffs.def={...sign};
      else delete f.buffs.def;
      check(!wear()&&!cut(),'약화 해제');
    }
    return [n,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='96,0,true','밀려난 발과 갈라진 갑옷, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'mihawk',[6,10,14,18,21,24],(n,labels)=>{
    if(n===24)L.assert(labels[0]==='5연타 · 2명 2칸 밀침'&&labels[1]==='9연타 · 2명 5칸 밀침','도감 타수와 밀림 '+labels);
  });
};
