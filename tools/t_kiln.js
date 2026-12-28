// 마지막 타격, 밀린 거리, 도발과 방어는 서로 다른 사건이다. 바닥과 손목을 따로 검증한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas');
    D.G.save=D.newSave('한울','mar');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','arena','lite','low','calm','batch','early','late','dodge','move','boss','strong','empty','shield','dead','steal','replace','over','reset','veil','expire','omit','other']){
        const id=D.wiUlt('akainu',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.akainu,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='strong')u.buffs.def={p:50,t:20};
        const foe=foes[0],x=u.x,y=u.y;
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,{x,y},true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.kiln,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const grip=()=>M.worn(v,w),guard=()=>M.worn(v,w,'plate');
        check(a.big===big&&fx.length===2&&D.SKFX[id].motion&&!grip()&&!guard(),'장비 시점');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=(layer=-1)=>pixels(()=>fx.forEach(p=>{
          if(layer<0||p.L===layer)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        }));
        const first=render(),taps=[],pushed=[],calls=[];
        let plate=false,peak=0;
        check(first,'돌주먹');u.veil=true;check(!render(),'숨은 시전자');u.veil=false;
        for(let i=1;i<=80;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===12)u.dead=true;
          if(mode==='move'&&i===12){m.moveTo(u,right?9:1,1);w.x=u.x;w.y=u.y;}
          if(mode==='dodge'&&i===12){
            m.moveTo(foe,5,1);const h=v.vu[foe.id];h.x=h.tx=foe.x;h.y=h.ty=foe.y;
          }
          const dt=i===1&&mode==='batch'?2.1:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='taunt'&&e.t!=='buff');
          if(mode==='other')for(const e of ev)if(e.t==='taunt')e.g=1;
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.type==='phys'&&e.v>0)taps.at(-1).push(e.id);
            if(e.t==='knock'){
              const z=v.vu[e.id],dx=e.x-z.tx,dy=e.y-z.ty;
              if(dx||dy)pushed.push([e.id,16*dx,16*dy]);
            }
            if(e.t==='taunt'&&e.sk&&!e.g&&e.id===u.id)calls.push(...e.ids);
            if(e.t==='buff'&&e.s==='def'&&e.id===u.id)plate=true;
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===5&&mode!=='batch'&&!a.cut)check((render()===first)===v.calmN,'움직임 줄이기');
          if(mode==='full'&&a.end){
            if(Math.abs(v.gclk-a.end.at-.25)<1e-5)peak=render(0);
            if(Math.abs(v.gclk-a.end.at-1)<1e-5)check(peak&&render(0)&&peak!==render(0),'식어가는 땅');
          }
          if(a.cut&&ev.length)check(!a.end&&!grip()&&!guard()&&!v.ultDim&&!w.cast&&!v.scenes.length&&!render(),'중단');
          if(!ev.length||a.cut)continue;
          check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'연타 '+i);
          if(!a.end){check(!grip()&&!guard(),'마지막 타격 전');continue;}
          check(a.end===a.taps.at(-1),'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(render()&&grip()&&!!guard()===big,'장비 착용');
            if(big){
              const p=v.scenes[0];
              check(pixels(()=>p.motion(g,p,.45,v)),'돌이 팔에 붙는다');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.45,v)),'숨기');u.veil=false;
            }
          }
        }
        const cut=mode==='early'||mode==='late';
        check(a.cut===cut&&taps.length===(cut?mode==='early'?0:big?4:3:big?16:6),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!render(),'마무리');
        check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===taps[j].join()),'타격 대상');
        if(a.end)check(a.end.push.map(z=>[z.id,z.dx,z.dy]).join()===pushed.join(),'밀린 거리');
        check(a.calls.map(z=>z.id).join()===calls.join()&&!!grip()===calls.some(id=>m.byId[id].hateT>m.t),'도발 대상');
        check(!!guard()===plate,'방어 대상');
        if(plate)check(u.buffs.def.p===30&&u.buffs.def.t===10&&guard().buff===u.buffs.def,'원래 방어');
        if(mode==='full'){
          // 왼쪽부터 처리하므로 좌우를 바꾸면 바깥 적이 먼저 밀려 안쪽 적도 밀릴 수 있다.
          check(taps.every(b=>b.length===5)&&calls.length===5&&pushed.length===(right?5:4),'밀리는 순서');
          check(pushed.every(([,dx,dy])=>Math.abs(dx)+Math.abs(dy)===(big?32:16)),'한 칸과 두 칸');
          check(Math.abs(a.taps[0].at-(big?.05:.15))<1e-5&&Math.abs(a.end.at-(big?2:.9))<1e-5,'시각');
        }
        if(mode==='shield'||mode==='empty')check(taps.every(b=>!b.length),'보호막과 빈 땅');
        if(mode==='boss')check(!pushed.length&&foes.every(o=>Math.abs(o.hateT-a.end.at-(big?3:2.5))<1e-5),'보스');
        if(mode==='strong')check(!guard()&&grip(),'더 큰 방어');
        if(mode==='dodge')check(taps[0].includes(foe.id)&&!taps.at(-1).includes(foe.id),'피하기');
        if(mode==='move')check(a.x===x*16+8&&a.y===y*16+8&&!!taps.at(-1).length===big,'여진 위치');
        if(['full','arena','calm','lite','low'].includes(mode)){
          u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');const l=w.lunge;
          for(const r of [grip(),guard()].filter(Boolean)){
            const paint=(step=0,pose='')=>pixels(()=>M.dress(g,r,w,v,88,72,true,'mar_6',pose,step,2));
            w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'손목');
            w.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
            w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
            w.lunge=l;l.t=.5;check((paint()===idle)===v.calmN&&paint(0,'atk'),'평타 동작');
          }
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=true;
        else if(mode==='veil')u.veil=true;
        else if(mode==='replace'){
          if(big)u.buffs.def={...u.buffs.def};
          check(!guard()&&grip(),'방어 교체');foes.forEach(o=>o.hateT+=1);
        }else if(mode==='steal'){
          foe.hate='other';check(grip(),'한 명만 도발 변경');
          foes.forEach(o=>o.hate='other');check(!grip()&&!!guard()===big,'도발 교체');delete u.buffs.def;
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=205;j++){
            m.tick(.05);m.drain();
            check(!!guard()===!!u.buffs.def&&!!grip()===(foe.hateT>m.t),'각각 만료 '+j);
          }
        }else{delete u.buffs.def;foes.forEach(o=>o.hate=null);}
        check(!guard()&&!grip(),'도발과 방어 해제');
        count++;
      }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,0,true','돌주먹, 여진, 도발, 방어, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'akainu',[6,8,10,13,14,16,19,22,25,27,30,34,40],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('5명 · 6타씩 · 4명 1칸 밀침')&&labels[1].includes('5명 · 16타씩 · 4명 2칸 밀침'),'여섯 타와 열여섯 타');
  });
};
