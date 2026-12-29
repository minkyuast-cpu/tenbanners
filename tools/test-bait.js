// 도발의 무기와 둔화의 발목 효과는 각각 다르게 풀린다. 돌진과 유인, 반대편과 전당을 함께 확인한다.
'use strict';
module.exports=async(page,shot,L,cfg)=>{
  const result=await page.evaluate(({hero,state,rest,awake})=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','arena','batch','boss','shield','immune','strong','resist','early','late','lost','move','dodge','up','down','empty','reset','over','dead','replace','expire','veil','steal','omit']){
        const id=D.wiUlt(hero,big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cav',D.WI[hero],key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        const foe=foes[0],dy=mode==='up'?-1:mode==='down'?1:0;
        if(dy)foes.slice(0,3).forEach((o,i)=>m.moveTo(o,u.x,u.y+dy*(i+1)));
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
        if(mode==='resist')foe.fx={stRes:.35};
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='strong')foe.st.slow={p:70,t:40,by:'other'};
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        const aim={x:u.x+(dy?0:u.face),y:u.y+dy};
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,aim,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c[state],timing=big?awake:rest,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
        const snare=o=>M.worn(v,v.vu[o.id],'snare'),weapon=()=>M.worn(v,w);
        check(a.big===big&&!weapon()&&!snare(foe)&&fx.length===2&&D.SKFX[id].motion,'시전');
        check(Math.abs(Math.sin(a.ang)-dy)<1e-5&&a.times.length===timing.count,'방향과 타수');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render(),taps=[],marks=[],calls=[];
        check(first,'준비 동작');u.veil=true;check(!render(),'숨은 시전자');u.veil=false;
        for(let i=1;i<=54;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===9)u.dead=true;
          if(mode==='lost'&&i===9)foe.dead=true;
          if(mode==='move'&&i===9){m.moveTo(u,right?9:1,1);w.x=u.x;w.y=u.y;}
          if(mode==='dodge'&&i===9){m.moveTo(foe,5,1);h.x=h.tx=foe.x;h.y=h.ty=foe.y;}
          const dt=i===1&&mode==='batch'?1.2:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='taunt');
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')taps.at(-1).push(e.id);
            if(e.t==='status'&&e.s==='slow')marks.push(e.id);
            if(e.t==='taunt'&&e.id===u.id)calls.push(...e.ids);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===5&&mode!=='batch'&&!a.cut)check((render()===first)===v.calmN,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!weapon()&&!snare(foe)&&!v.ultDim&&!w.cast&&!v.scenes.length&&!render(),'중단');
          if(!ev.length||a.cut)continue;
          check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'연타 '+i);
          check(!!render()===!(v.calmN&&a.end),'타격 그림');
          if(!a.end){check(!weapon()&&!foes.some(snare),'마지막 타격 전');continue;}
          check(a.end===a.taps.at(-1),'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(snare(foe)&&snare(foe).a===a&&weapon()&&weapon().a===a,'무기와 발목');
            const start=render();w.x+=.8;check(start!==render(),'시전자를 따라온 무기');w.x-=.8;
            if(big){
              const p=v.scenes[0];
              check(pixels(()=>p.motion(g,p,.35,v)),'각성 뒷동작');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.35,v)),'시전자 숨기기');u.veil=false;
            }
          }
        }
        const cut=['early','late'].includes(mode);
        check(cut===a.cut&&taps.length===(cut?mode==='early'?0:timing.late:timing.count),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!render(),'마무리');
        check(a.taps.every((b,j)=>b.hits.join()===taps[j].join()),'타격 대상');
        check(a.calls.map(z=>z.id).join()===calls.join()&&!!weapon()===!!calls.length,'도발 대상');
        if(mode==='full'){
          check(taps.every(b=>b.length===5)&&calls.length===5,'다섯 명');
          check(Math.abs(a.taps[0].at-timing.first)<1e-6&&Math.abs(a.end.at-timing.last)<1e-6,'시각');
        }
        if(mode==='shield'||mode==='empty')check(taps.every(b=>!b.length),'보호막과 빈 땅');
        if(mode==='dodge')check(taps[0].includes(foe.id)&&!taps.at(-1).includes(foe.id)&&!snare(foe),'유인 피하기');
        if(mode==='immune')check(!marks.length&&weapon(),'둔화 면역과 도발');
        for(const o of foes){
          check(!!snare(o)===(marks.includes(o.id)&&!(mode==='strong'&&o===foe)),'둔화 대상 '+o.id);
          if(snare(o))check(Math.abs(o.st.slow.t-(big?7:5)*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1))<1e-5,'둔화 시간');
          if(calls.includes(o.id))check(Math.abs(o.hateT-a.end.at-(big?6:5)*(o.role==='boss'?.5:1))<1e-5,'도발 시간');
        }
        if(snare(foe)){
          const feet=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,1));
          h.hit=null;const idle=feet(0);check(idle,'발목');
          check((feet(1)===feet(2))===v.calmN,'걷기');
          h.hit={t:.5};check((feet(0)===idle)===v.calmN,'피격');h.hit=null;
          foe.veil=true;check(!snare(foe),'숨기');foe.veil=false;check(snare(foe),'다시 보이기');
        }
        if(weapon()){
          const paint=(step=0,pose='')=>pixels(()=>M.dress(g,weapon(),w,v,88,72,true,'cav_6',pose,step,2));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'손목 무기');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
          w.hit={t:.5};check((paint()===idle)===v.calmN,'무기 피격');w.hit=null;
          if(['full','arena','calm'].includes(mode)){
            u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'평타');w.lunge.t=.5;
            // 돌진으로 적을 지나치면 평타에서 돌아선다. 돌아선 뒤의 같은 방향끼리 견준다.
            const strike=paint();check(paint(0,'atk'),'평타 자세');w.lunge=null;
            check((strike===paint())===v.calmN,'평타에 맞춘 무기');
          }
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foes.forEach(o=>o.dead=true);
        else if(mode==='replace'){foe.st.slow={...foe.st.slow};foes.forEach(o=>o.hateT+=1);}
        else if(mode==='veil')u.veil=foe.veil=true;
        else if(mode==='steal'){
          foe.hate='other';check(weapon(),'한 명만 도발 변경');
          foes.forEach(o=>o.hate='other');check(!weapon()&&snare(foe),'둔화만 남음');delete foe.st.slow;
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=143;j++){
            m.tick(.05);m.drain();
            check(!!snare(foe)===!!foe.st.slow&&!!weapon()===(foe.hateT>m.t),'각각 만료 '+j);
          }
        }else{delete foe.st.slow;foes.forEach(o=>o.hate=null);}
        check(!snare(foe)&&!weapon(),'도발과 둔화 해제');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  },cfg);
  L.assert(result.join()==='112,0,true','무기, 둔화, 유인, 저장 '+result);
  await require('./skill-replay')(page,shot,L,cfg.hero,[5,7,9,11,13,14,16,18,21,24,30,42],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('5명 · '+cfg.rest.count+'타씩 · 5명 둔화')&&labels[1].includes('5명 · '+cfg.awake.count+'타씩 · 1칸 밀침'),'타수와 효과');
  });
};
