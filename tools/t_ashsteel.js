// 네 차례의 불 고리와 한 번의 흰 칼, 피해와 별개로 남는 방어 약화를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('여름','mag'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','early','late','batch','auto','lite','calm','off',
      'shift','leave','empty','shield','boss','later','mixed','omit','slain','move','zero','expire','replace','dead','gone','end','reset'];
    let total=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('yamamoto',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('mag',D.WI.yamamoto,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:54,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);foes[0].hp=foes[0].mhp=1e6;
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const f=foes[0];
      foes.forEach(o=>o.hp=o.mhp=1e6);
      if(mode==='empty')foes.forEach((o,j)=>m.moveTo(o,1,j+1));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='boss')f.role='boss';
      if(mode==='slain')f.hp=1;
      u.face=side;f.face=-side;u.busy=0;u.uc=u.gauge=100;u.mp=u.mmp=999;u.cd={};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:42,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.ashSteel,actor=v.vu[u.id],w=v.vu[f.id];
      const wear=o=>M.worn(v,v.vu[o.id],'splinter'),taps=[],loss=[],plates=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&D.SKFX[id].own,'동작');
      check(a.times.join()===(big?'1.12':'0.227,0.454,0.681,0.908,1.135,1.362,1.589,1.816'),'타격 시각');
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'2.7':'0.438,0.438,0.438,0.876'),'마법 계수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<data.length;j++)sum+=data[j]*(j%1987+1);
        return sum;
      }
      const art=()=>pixels(()=>v.skfx.forEach(p=>{
        if(p.k==='ashBlade'&&p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      }));
      const start=art();
      check(!!start===(mode!=='off')&&!foes.some(wear),'칼을 뽑기 전');
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=85;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===22)u.dead=true;
        if(mode==='leave'&&i===16)m.moveTo(f,1,1);
        if(mode==='shift'&&i===16)m.moveTo(u,1,1);
        const dt=mode==='batch'&&i===1?1.9:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(h=>mode!=='omit'||h.t!=='buff');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            check(m.t>=a.times[taps.length]-1e-6&&m.t-a.times[taps.length]<dt+1e-6,'박자');
            taps.push({at:v.gclk,index:e.i,pulse:e.t==='ultPulse',hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.v>0&&e.type==='magic'&&e.by===u.id)taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='gauge'&&e.v<0&&e.by===u.id)loss.push(e.id);
          if(e.t==='buff'&&e.s==='def'&&e.p<0&&!(mode==='later'&&e.id===f.id))plates.push(e.id);
        }
        if(ev.some(e=>e.last)){
          if(mode==='later'){
            f.buffs.def={...f.buffs.def};ev.push({t:'buff',s:'def',id:f.id,p:f.buffs.def.p});
          }
          if(mode==='mixed'){
            const hit=ev.find(e=>e.t==='hit');
            c.readBeat(c,[{...ev[0],sk:'w_rak'},hit],0);
            check(!a.end,'다른 기술의 박자');
            ev.splice(1,0,{...hit,id:foes[1].id,series:c.qid+1});
            ev.splice(-1,0,{t:'atk',id:u.id},{t:'buff',s:'def',id:f.id,p:-27},
              {t:'hit',type:'magic',v:7,id:f.id,by:u.id});
            plates.splice(plates.indexOf(f.id),1);
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&start&&!a.cut&&!a.end)check((art()===start)===v.calmN,'들기와 동작 줄이기');
        if(a.cut)check(!art()&&!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length&&!a.end&&!v.skq.length,'중단');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&taps.every((t,j)=>{
          const b=a.taps[j];
          return b.at===t.at&&b.group===t.index&&b.main!==t.pulse&&b.hit.join()===t.hits.join()&&b.block.join()===t.blocks.join();
        }),'실제 타격과 보호막');
        if(!a.end){check(!a.cracks.length&&!foes.some(wear),'끝 박자 전');continue;}
        check(a.end===a.taps.at(-1)&&a.end.at===v.gclk,'마지막 타격');
        check(!!art()===(mode!=='off'),'칼날');
        check(foes.every(o=>!!wear(o)===plates.includes(o.id))&&a.cracks.join()===plates.join(),'방어 약화와 팔 보호대');
        check(a.drained.join()===loss.join(),'게이지');
        if(mode==='leave')check(!wear(f),'마지막 타격 전 이탈');
        if(mode==='empty'||mode==='shift')check(!plates.length&&taps.every(o=>!o.hits.length),'빈 땅');
        if(mode==='shield')check(taps.every(t=>!t.hits.length)&&plates.length>0,'피해만 막음');
        if(mode==='full'||mode==='boss'){
          const b=f.buffs.def;
          check(b&&b.p===Math.round((big?-30:-25)*(mode==='boss'?.5:1))&&b.t===(big?10:8),'방어와 시간');
          check(plates.length===5&&!!loss.length===big,'다섯 명 약화와 각성 게이지');
        }
        if(mode==='full'){
          const at=v.gclk,impact=art();v.gclk+=.16;
          check(impact&&art()!==impact,'칼 거두기');v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),open=tail(.26);
            check(open&&open!==tail(.68),'떨어지는 재');
            v.lowFx=true;check(!tail(.26),'자동 절약');
            v.lite=v.skillPreview=true;check(tail(.26)===open,'기술 구경');
            v.lowFx=v.lite=v.skillPreview=false;
          }
          u.dead=true;check(!art()&&wear(f),'시전자 사망 뒤 방어 약화');u.dead=false;
        }
      }
      const cancel=['early','late'].includes(mode)||(!big&&mode==='shift');
      const n=cancel?mode==='early'||big?0:mode==='shift'?3:4:a.times.length;
      check(a.cut===cancel&&!!a.end!==cancel&&taps.length===n,'횟수 '+taps.length);
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'장면 끝');
      if(wear(f)){
        const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
        w.hit=null;const idle=trace();check(idle,'갈라진 팔 보호대');
        if(['full','move','calm','lite'].includes(mode)){
          if(mode==='move'){
            f.gauge=100;f.busy=0;check(m.step(f,(f.y+1)*m.w+f.x),'이동');v.handle(m.drain());
            check(!w.t&&wear(f),'이동 중 유지');
          }
          w.t=.5;const left=trace(1),right=trace(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;
          const thrust=trace();w.lunge=null;
          m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,left,right,thrust,trace()]).size===(v.calmN?1:5),'두 걸음과 공격, 피격');
        }
        f.veil=true;check(!trace(),'은신');f.veil=false;check(trace(),'돌아오기');
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='zero')f.buffs.def.p=0;
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<204;j++){
            m.tick(.05);m.drain();check(!!wear(f)===!!f.buffs.def,'방어 약화 만료 '+j);
          }
        }
        else if(mode==='replace')f.buffs.def={...f.buffs.def};
        else delete f.buffs.def;
        check(!trace(),'약화 끝');
      }
      total++;
    }
    return [total,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='112,0,0,true','불칼과 방어 약화, 양쪽 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'yamamoto',[5,9,12,15,18,22,26,30],(mark,labels)=>{
    if(mark===18)L.assert(labels[0].includes('1칸 밀침')&&labels[1].includes('2칸 밀침'),'각성 한 방 먼저');
    if(mark===30)L.assert(labels[0].includes('8타씩')&&labels.every(t=>t.includes('2칸 밀침')),'기본 네 차례와 두 칸 밀침');
  });
};
