// 구두가 닿은 적, 불이 붙은 적, 한 접시 받은 사람을 각각 전투 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','cle');
    const save=JSON.stringify(D.G.save),modes=['full','arena','inherit','lite','low','calm','batch','empty','shield',
      'early','late','flee','caster','immune','strong','boss','resist','long','same','wash','omit','auto',
      'near','charged','replace','refresh','expire','reset','over','dead'];
    let n=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('sanji',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cle',D.WI.sanji,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0],team=m.units.filter(o=>o.side===u.side);
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{burn:true}});
      if(mode==='strong')foe.st.burn={t:3,p:20,by:'other'};
      if(mode==='long')foe.st.burn={t:15,p:1};
      if(mode==='resist')foe.fx={stRes:.35};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.oven,fx=v.skfx.filter(p=>p.a===a),seal=o=>M.worn(v,v.vu[o.id],'cinder');
      check(a.big===big&&a.s===(right?-1:1)&&fx.length===2&&D.SKFX[id].motion&&!foes.some(seal),'첫 불');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.getTransform().isIdentity&&g.globalAlpha===1&&g.imageSmoothingEnabled,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1471+1);
        return sum;
      }
      const draw=(layer=-1)=>pixels(()=>fx.forEach(p=>{
        if(layer===-1||p.L===layer)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      }));
      const first=draw(),taps=[],marks=[],meals=[];
      check(first,'구두와 팬');u.veil=true;check(!draw(),'숨기');u.veil=false;
      if(mode==='near'||mode==='charged')team.forEach(o=>o.gauge=mode==='near'?96:100);
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      for(let i=1;i<=67;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===8)u.dead=true;
        if(mode==='flee'&&i===8)m.moveTo(foe,1,1);
        const dt=i===1&&mode==='batch'?1.6:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status'&&e.t!=='gauge');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
          if(e.t==='hit'&&e.type==='magic'&&e.by===u.id&&e.v>0)taps.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='burn')marks.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)meals.push([e.id,e.v]);
        }
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:'burn',re:1});
          if(mode==='wash')ev.push({t:'cleanse',id:foe.id});
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&mode!=='batch'&&!a.cut&&!a.taps.length)check((first===draw())===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        if(a.cut){check(!a.end&&!draw()&&!v.ultDim&&!v.scenes.length&&!a.owner.skp&&!a.owner.cast,'중단');continue;}
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'박자');
        check(JSON.stringify(taps)===JSON.stringify(a.taps.map(t=>t.hits.map(h=>h.id))),'피해');
        check(JSON.stringify(meals)===JSON.stringify(a.meals.map(h=>[h.id,h.n])),'식사');
        if(!a.end){check(!a.burns.length&&!a.meals.length,'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&draw(0)&&draw(1),'마지막 돌려차기');
        if(mode==='full'&&big){
          const p=v.scenes[0],end=t=>pixels(()=>p.motion(g,p,t,v)),open=end(.61);
          check(open&&end(.12)!==open,'열리는 뚜껑');
          u.veil=true;check(!end(.61),'숨은 시전자');u.veil=false;
        }
        if(mode==='full'){
          const recipient=v.vu[a.meals[0].id],now=v.gclk;
          v.gclk+=.67;const start=draw(1);recipient.x+=1;
          check(start&&draw(1)!==start,'받은 사람을 따라가는 접시');recipient.x-=1;v.gclk=now;
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&(cut||taps.length===(big?11:6)),'타수 '+taps.length);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'여운 종료');
      if(mode==='full')check(taps.every(t=>t.length===5)&&marks.length===5&&meals.length,'다섯 명');
      if(mode==='empty'||mode==='shield')check(!taps.flat().length,'무피해');
      if(mode==='shield')check(marks.length===5,'보호막과 화상');
      if(mode==='flee')check(taps[0].includes(foe.id)&&!taps.at(-1).includes(foe.id)&&!seal(foe),'이탈');
      if(mode==='immune')check(!marks.length&&!a.burns.length,'화상 면역');
      if(cut||mode==='charged')check(!meals.length,'게이지 그대로');
      if(mode==='near')check(meals.length&&meals.every(h=>h[1]===4),'게이지 상한');
      for(const o of foes){
        const marked=marks.includes(o.id)&&!(o===foe&&['strong','same','wash'].includes(mode));
        check(!!seal(o)===marked&&a.burns.includes(o.id)===marked,'화상 대상');
        if(!marked)continue;
        const span=mode==='long'&&o===foe?15:(big?8:6)*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1);
        check(seal(o).a===a&&Math.abs(seal(o).full-span)<1e-5,'화상 시간');
      }
      if(seal(foe)){
        const w=v.vu[foe.id],paint=step=>pixels(()=>M.drawTraces(g,w,v,88,72,'inf_6','',step,3));
        w.t=1;w.lunge=null;const ready=paint(0);check(ready,'발목 불씨');
        const t=foe.st.burn.t;foe.st.burn.t=t*.23;check(paint(0)!==ready,'식어 가는 불씨');foe.st.burn.t=t;
        w.t=.5;check((paint(1)===paint(2))===v.calmN,'걷는 두 발');w.t=1;
        if(['full','calm','arena'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const punch=paint(0);w.lunge=null;
          check((paint(0)===punch)===v.calmN,'내지를 때의 불씨');
        }
        foe.veil=true;check(!seal(foe),'숨기');foe.veil=false;check(seal(foe),'나타나기');
        if(mode==='caster'){u.dead=true;check(seal(foe)&&paint(0),'시전자 사망');delete foe.st.burn;}
        else if(mode==='refresh')foe.st.burn.by='other';
        else if(mode==='over')m.result='win';
        else if(mode==='dead')foe.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')foe.st.burn={...foe.st.burn};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<170;j++){m.tick(.05);m.drain();check(!!seal(foe)===!!foe.st.burn,'만료 '+j);}
        }else delete foe.st.burn;
        check(!seal(foe),'불씨 해제');
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='120,0,0,true','불붙은 구두, 화상, 식사, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sanji',[5,7,9,11,14,16,18,20,22,24,27],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('6타씩')&&labels[1].includes('11타씩')&&labels.every(t=>t.includes('5명 화상')),'연타와 화상');
  });
};
