// 0.12초 첫 타와 세 번 구른 뒤의 마지막 타를 각각 확인한다. 도발, 밀침, 둔화의 상대가 다를 수 있다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),modes=['full','arena','straight','inherit','lite','low','calm','batch','early','late',
      'up','down','empty','leave','lost','boss','shield','immune','resist','strong','omit','clean','refresh','noCall',
      'steal','expiry','dead','caster','replace','reset','over','veil'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('kiyoung',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const sample=D.skillSample('cav',D.WI.kiyoung,key,mode!=='straight');
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0],dy=mode==='up'?-1:mode==='down'?1:0;
      if(dy)m.moveTo(foe,u.x,u.y+dy);
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st.slow={p:33,t:30,by:'other'};
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+(dy?0:u.face),y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.rubber,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const snare=o=>M.worn(v,v.vu[o.id],'snare'),shoe=()=>M.worn(v,w);
      check(a.big===big&&!shoe()&&!snare(foe)&&fx.length===2&&D.SKFX[id].motion,'시전 그림');
      check(Math.abs(Math.sin(a.ang)-dy)<1e-5&&a.times.length===(big?4:1),'방향과 타수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],marks=[],calls=[],push=[];
      check(first,'신발');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=48;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?10:3))u.dead=true;
        if(mode==='lost'&&i===3)foe.dead=true;
        if(mode==='leave'&&i===3)m.moveTo(foe,2,1);
        const dt=i===1&&mode==='batch'?.8:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>(mode!=='omit'||e.t!=='status')&&(mode!=='noCall'||e.t!=='taunt'));
        if(ev.some(e=>e.last)){
          if(mode==='clean')ev.push({t:'cleanse',id:foe.id});
          if(mode==='refresh')ev.push({t:'status',id:foe.id,s:'slow'});
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')hits.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='slow')marks.push(e.id);
          if(e.t==='taunt'&&e.id===u.id&&e.sk)calls.push(...e.ids);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch')check((draw()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!shoe()&&!foes.some(snare)&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!draw(),'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'시각');
        check(!!draw()===!(v.calmN&&a.end),'타격 그림');
        if(!a.end){check(!shoe()&&!foes.some(snare),'도발 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(z=>z.id).join()===push.join(),'실제 밀침');
        if(mode==='full'||mode==='arena'){
          check(snare(foe)&&snare(foe).a===a&&shoe()&&shoe().a===a,'발에 걸린 껍질과 고무신');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.51,v)),initial=tail();
            h.x+=1;check(initial&&tail()!==initial,'적이 움직인 자리');h.x-=1;
            u.veil=true;check(!tail(),'시전자 숨기기');u.veil=false;
          }
        }
      }
      const cut=['early','late'].includes(mode);
      check(cut===a.cut&&hits.length===(cut?mode==='late'&&big?3:0:big?4:1),'중단 시각');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'마무리');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===hits[j].join()),'실제 타격');
      check(a.calls.map(z=>z.id).join()===calls.join()&&!!shoe()===!!calls.length,'도발 대상');
      if(mode==='full'){
        check(hits.every(b=>b.length===5)&&calls.length===5&&push.length===(big?1:0),'다섯 명과 밀침');
        check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'2,4,6,14':'3'),'타격 시각');
      }
      if(mode==='shield'||mode==='empty')check(!hits.flat().length,'보호막과 빈 땅');
      if(mode==='lost'||mode==='leave')check(!hits.at(-1).includes(foe.id)&&!snare(foe),'대상 이탈');
      if(mode==='immune')check(!marks.length&&shoe(),'둔화 면역과 도발');
      for(const o of foes){
        const live=marks.includes(o.id)&&!(['strong','clean','refresh'].includes(mode)&&o===foe);
        check(!!snare(o)===live&&a.slow.includes(o.id)===live,'둔화 대상 '+o.id);
        if(live)check(Math.abs(o.st.slow.t-(big?7:5)*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1))<1e-5,'둔화 시간');
        if(calls.includes(o.id))check(Math.abs(o.hateT-a.end.at-(big?6:5)*(o.role==='boss'?.5:1))<1e-5,'도발 시간');
      }
      if(snare(foe)){
        const feet=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,2));
        h.t=.25;h.hit=null;const idle=feet(0);check(idle,'미끄러진 발');
        check((feet(1)===feet(2))===v.calmN,'둔화 걸음');
        h.hit={t:.5};check((feet(0)===idle)===v.calmN,'피격');h.hit=null;
        h.lunge={dx:1,dy:0,t:.5};check((feet(0)===idle)===v.calmN,'느린 적이 내딛는 발');h.lunge=null;
        foe.veil=true;check(!snare(foe),'숨기');foe.veil=false;check(snare(foe),'다시 보이기');
      }
      if(shoe()){
        const paint=(step=0,front=true)=>pixels(()=>M.dress(g,shoe(),w,v,88,72,front,'cav_6','',step,2));
        w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle&&paint(0,false),'두 짝');
        w.t=.25;check((paint(1)===paint(2))===v.calmN,'고무창 굽히기');w.t=1;
        w.hit={t:.5};check((paint()===idle)===v.calmN,'고무신 피격');w.hit=null;
        if(['full','arena','calm'].includes(mode)){
          u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const strike=paint();w.lunge=null;check((strike===paint())===v.calmN,'평타 발차기');
        }
      }
      if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='dead')foes.forEach(o=>o.dead=true);
      else if(mode==='caster'){u.dead=true;check(!shoe()&&snare(foe),'시전자 사망');delete foe.st.slow;}
      else if(mode==='replace'){foe.st.slow={...foe.st.slow};foes.forEach(o=>o.hateT+=1);}
      else if(mode==='veil')u.veil=foe.veil=true;
      else if(mode==='steal'){
        foe.hate='other';check(shoe(),'한 명만 도발 변경');
        foes.forEach(o=>o.hate='other');check(!shoe()&&snare(foe),'둔화만 남음');delete foe.st.slow;
      }else if(mode==='expiry'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=143;j++){
          m.tick(.05);m.drain();check(!!snare(foe)===!!foe.st.slow&&!!shoe()===(foe.hateT>m.t),'각각 만료 '+j);
        }
      }else{delete foe.st.slow;foes.forEach(o=>o.hate=null);}
      check(!snare(foe)&&!shoe(),'도발과 둔화 해제');
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='128,0,0,true','고무신과 껍질, 그림 예산, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kiyoung',[5,6,7,8,10,12,14,16,20,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('5명 명중 · 5명 둔화')&&labels[1].includes('5명 · 4타씩 · 1칸 밀침'),'속공 한 번과 점사 네 번');
  });
};
