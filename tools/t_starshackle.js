// 빛줄기는 매번 실제로 맞은 사람을 따라간다. 마지막에 무기를 누르는 추와 동료에게 돌아가는 조각은 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','fly');
    const save=JSON.stringify(D.G.save);
    const modes=['full','inherit','arena','lite','low','calm','off','batch','cancel','cut','shield','move',
      'boss','healthy','reach','same','replace','expire','death','dispel','reset','result','kill','rescue'];
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const base=D.wiUlt('frieza',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,right,mode,why].join(' '));};
      const s=D.skillSample('fly',D.WI.frieza,key,true);
      let m=s.sim,u=m.byId[m.heroId];
      if(mode==='arena'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=d.sim;u=right?d.B:d.A;
        m.moveTo(u,right?7:5,4);m.moveTo(right?d.A:d.B,6,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foes=m.units.filter(o=>o.side!==u.side),allies=m.units.filter(o=>o.side===u.side);
      if(mode==='healthy')allies.forEach(o=>o.hp=o.mhp);
      if(mode==='reach')m.moveTo(allies[1],1,1);
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:7});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;v.spd=v.k=1;
      v.W=cv.width=176;v.H=cv.height=144;v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.shackle,fx=v.skfx.filter(e=>e.a===a),wear=o=>M.worn(v,v.vu[o.id],'smudge');
      const chosen=foes.filter(o=>c.tiles.some(t=>o.x===t[0]&&o.y===t[1])),first=chosen[0];
      check(chosen.length===(mode==='arena'?1:4),'겨눈 적');
      check(a.big===big&&a.s===(right?-1:1)&&a.span===(big?1.38:.436)&&D.SKFX[base].motion,'길이와 방향');
      check(fx.length===(mode==='off'?0:big?2:1)&&!foes.some(wear),'손과 별');
      if(mode==='kill')first.hp=1;
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;
        for(let i=3;i<data.length;i+=4)sum+=(data[i]+data[i-1])*(i%1049+1);
        return sum;
      }
      const frame=layer=>paint(()=>{
        for(const p of fx)if(layer==null||layer===p.L)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      });
      const start=frame();check(!!start===(mode!=='off'),'준비');
      let hits=0,taps=0,ids=[],gift=[],bound=[];
      for(let i=1;i<=68;i++){
        if(i===1&&mode==='cancel'||i===6&&mode==='cut')u.dead=true;
        if(i===4&&mode==='move')m.moveTo(first,1,2);
        const dt=mode==='batch'&&i===1?1.65:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){taps++;ids=[];}
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0){hits++;ids.push(e.id);}
          if(e.t==='buff'&&e.s==='atk'&&e.p<0)bound.push(e.id);
          if(e.t==='heal'&&!e.drain&&e.v>0)gift.push(e.id);
        }
        if(mode==='same'&&ev.some(e=>e.last)){
          first.buffs.atk={...first.buffs.atk};
          ev.push({t:'buff',s:'atk',id:first.id,p:first.buffs.atk.p});
          bound=bound.filter(id=>id!==first.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        check(a.count===taps&&a.hits===hits&&(!taps||ids.join()===a.pulse.hits.join()),'사이 타격과 받은 사람 '+i);
        if(!a.end)check(!foes.some(wear)&&!a.healed.length,'마지막 전');
        if(i===4&&mode==='full'){
          check(frame()&&frame()!==start&&!frame(0),'손끝 빛줄기');
          const p=v.scenes[0],opening=()=>paint(()=>p.draw(g,p));
          check(opening(),'손끝에 모이는 별');
          u.veil=true;check(!frame()&&!opening(),'은신');u.veil=false;
          const w=v.vu[first.id],last=frame();w.x+=.75;
          check(frame()!==last,'움직인 적을 따라가는 빛');w.x-=.75;
        }
        if(i===19&&mode==='full'&&big)check(frame(0),'떨어지기 전 붉은 별');
        if(ev.some(e=>e.last)){
          check(a.end.at===v.gclk&&!!frame()===(mode!=='off'),'마지막');
          check(!allies.some(wear)&&gift.join()===a.healed.join(),'실제로 나은 동료');
          if(mode==='full'&&big){
            const p=v.scenes[0],finish=()=>paint(()=>p.motion(g,p,.42,v));
            check(frame(0)&&gift.length===2&&finish(),'폭발과 동료 둘');
            allies.filter(o=>o!==u).forEach(o=>o.veil=true);
            check(!finish(),'숨은 동료');allies.forEach(o=>o.veil=false);
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!frame(),'종료');
      if(mode==='cancel'||mode==='cut'){
        u.dead=false;
        check(a.cut&&!a.end&&!frame()&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(wear),'중단');
        check((mode==='cut')===!!hits,'첫 타 전후');continue;
      }
      check(a.end&&taps===(big?30:12),'한 타도 빠지지 않음');
      if(mode==='shield')check(!hits&&!Object.keys(a.rays).length,'막은 적');
      if(mode==='full')check(hits===4*taps&&bound.length===4,'네 사람');
      if(mode==='healthy')check(!gift.length,'건강한 동료');
      if(mode==='reach')check(!gift.includes(allies[1].id),'세 칸 밖');
      if(mode==='kill'||mode==='move'||mode==='same')check(!wear(first)&&bound.length===3,'빠진 적');
      for(const o of foes){
        const r=wear(o),half=o.role==='boss';
        check(!!r===bound.includes(o.id),'약해진 적');
        if(r)check(r.a===a&&o.buffs.atk.t===(big?10:9)&&o.buffs.atk.p===Math.round((big?-25:-20)/(half?2:1)),'공격 약화');
      }
      const o=m.byId[bound[0]],w=v.vu[o.id],sign=o.buffs.atk;
      if(['full','lite','low','calm','inherit'].includes(mode)){
        const draw=step=>paint(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
        w.t=1;w.hit=null;const idle=draw(0);w.t=.45;
        check((idle===draw(0))===v.calmN,'발걸음이 없는 비행');
        check(idle&&(draw(1)===draw(2))===v.calmN,'걸음');
        w.t=1;w.hit={t:.5};check((draw(0)===idle)===v.calmN,'피격');w.hit=null;
        o.gauge=100;m.attack(o,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const swing=draw(0);w.lunge=null;
        check((swing===draw(0))===v.calmN,'공격에 따라 흔들리는 추');
        const full=draw(0);sign.t=.2;check(draw(0)!==full,'풀리는 고리');
      }
      o.veil=true;check(!wear(o),'숨은 적');o.veil=false;check(wear(o),'은신 해제');
      if(mode==='expire'){
        m.units.forEach(e=>e.busy=1e6);
        for(let j=0;j<230;j++){
          m.tick(.05);m.drain();
          check(!!wear(o)===!!o.buffs.atk,'약화와 함께 풀림 '+j);
        }
      }else if(mode==='reset')v.skReset();
      else if(mode==='result')m.result='win';
      else if(mode==='death')o.dead=true;
      else if(mode==='replace')o.buffs.atk={...sign};
      else{
        if(mode==='rescue'){u.dead=true;check(wear(o),'시전자 사망 뒤에도 공격은 약함');}
        delete o.buffs.atk;
      }
      check(!wear(o),'해제');
      if(bound.length>1&&!['reset','result','expire'].includes(mode))check(wear(m.byId[bound[1]]),'다른 사람의 추 유지');
    }
    return [runs,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,0,true','손끝과 붉은 별, 무기와 동료, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'frieza',[5,6,8,10,12,15,17,19,21,24,27,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0]==='4명 · 12타씩 · 4명 공격 약화'&&labels[1]==='2명 회복 · 4명 공격 약화','공격 약화와 동료 회복');
  });
};
